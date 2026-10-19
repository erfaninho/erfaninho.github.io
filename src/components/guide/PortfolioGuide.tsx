import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent, type PointerEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, CornerDownLeft, MessageCircle, Move, Pause, Play, RotateCcw, X } from "lucide-react";
import { config } from "../../config";
import usePortfolioContext from "../../hooks/usePortfolioContext";
import { answerPortfolioQuestion, type GuideAction, type GuideReply } from "../../lib/portfolioGuide";
import { publicUrl } from "../../lib/publicUrl";
import AvatarCanvas from "./AvatarCanvas";
import "./guide.css";

type Message = { id: number; role: "visitor" | "guide"; text: string; actions?: GuideAction[] };
type Offset = { x: number; y: number };
type Drag = { x: number; y: number; offset: Offset; moved: boolean; minX: number; maxX: number; minY: number; maxY: number };

function Action({ action, onNavigate }: { action: GuideAction; onNavigate: () => void }) {
  const label = <>{action.label}<ArrowUpRight size={14} aria-hidden="true" /></>;
  return action.to ? <Link className="guideAnswerLink" to={action.to} onClick={onNavigate}>{label}</Link>
    : <a className="guideAnswerLink" href={action.file ? publicUrl(action.file) : action.href}
      target={action.file || action.href?.startsWith("https:") ? "_blank" : undefined} rel="noreferrer">{label}</a>;
}

export default function PortfolioGuide() {
  const context = usePortfolioContext();
  const [mode, setMode] = useState<"teaser" | "chat" | "minimized">("teaser");
  const [paused, setPaused] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState("");
  const [speaking, setSpeaking] = useState(0);
  const [greeting, setGreeting] = useState(0);
  const [offset, setOffset] = useState<Offset>({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [viewportHeight, setViewportHeight] = useState(window.visualViewport?.height ?? window.innerHeight);
  const root = useRef<HTMLElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const drag = useRef<Drag>();
  const lastTopic = useRef<string>();
  const nextMessage = useRef(1);
  const justDragged = useRef(false);

  useEffect(() => { setSpeaking((value) => value + 1); lastTopic.current = undefined; }, [context.id]);
  useEffect(() => {
    const viewport = window.visualViewport;
    const update = () => setViewportHeight(viewport?.height ?? window.innerHeight);
    viewport?.addEventListener("resize", update);
    window.addEventListener("resize", update);
    return () => { viewport?.removeEventListener("resize", update); window.removeEventListener("resize", update); };
  }, []);
  useLayoutEffect(() => {
    if (mode !== "chat") return;
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, mode]);
  useEffect(() => {
    if (mode !== "chat") return;
    const onEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") { setMode("teaser"); window.requestAnimationFrame(() => opener.current?.focus()); }
    };
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [mode]);
  useLayoutEffect(() => {
    if (mode === "minimized") return;
    const clampPosition = () => {
      const rect = root.current?.getBoundingClientRect();
      if (!rect) return;
      const dx = rect.left < 12 ? 12 - rect.left : rect.right > window.innerWidth - 12 ? window.innerWidth - 12 - rect.right : 0;
      const dy = rect.top < 100 ? 100 - rect.top : rect.bottom > window.innerHeight - 12 ? window.innerHeight - 12 - rect.bottom : 0;
      if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) setOffset((position) => ({ x: position.x + dx, y: position.y + dy }));
    };
    clampPosition();
    const observer = new ResizeObserver(clampPosition);
    if (root.current) observer.observe(root.current);
    window.addEventListener("resize", clampPosition);
    return () => { observer.disconnect(); window.removeEventListener("resize", clampPosition); };
  }, [mode, context.id]);

  function openChat() {
    if (justDragged.current) { justDragged.current = false; return; }
    setOffset({ x: 0, y: 0 });
    setMode("chat");
    setGreeting((value) => value + 1);
    if (!messages.length) setMessages([{ id: nextMessage.current++, role: "guide", text: "Hi! I’m the guide to Erfan’s portfolio. Ask me about his work, his contribution to a project, or what you’re looking at now." }]);
    // Avoid opening the phone keyboard before the visitor has chosen to type.
    if (window.matchMedia("(min-width: 720px) and (pointer: fine)").matches) window.requestAnimationFrame(() => input.current?.focus());
  }
  function closeChat() { setMode("teaser"); window.requestAnimationFrame(() => opener.current?.focus()); }
  function ask(text: string) {
    const clean = text.trim().slice(0, 500);
    if (!clean) return;
    const answer: GuideReply = answerPortfolioQuestion(clean, context.id, lastTopic.current, config.contactEmail);
    lastTopic.current = answer.topic;
    setMessages((previous) => [...previous, { id: nextMessage.current++, role: "visitor", text: clean },
      { id: nextMessage.current++, role: "guide", text: answer.text, actions: answer.actions }]);
    setQuestion("");
    setSpeaking((value) => value + 1);
  }
  function submit(event: FormEvent) { event.preventDefault(); ask(question); }
  function beginDrag(event: PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0) return;
    const rect = root.current?.getBoundingClientRect();
    if (!rect) return;
    justDragged.current = false;
    drag.current = { x: event.clientX, y: event.clientY, offset, moved: false,
      minX: 12 - rect.left + offset.x, maxX: window.innerWidth - 12 - rect.right + offset.x,
      minY: 100 - rect.top + offset.y, maxY: window.innerHeight - 12 - rect.bottom + offset.y };
    event.currentTarget.setPointerCapture(event.pointerId);
  }
  function moveDrag(event: PointerEvent<HTMLButtonElement>) {
    const current = drag.current;
    if (!current) return;
    const dx = event.clientX - current.x;
    const dy = event.clientY - current.y;
    if (!current.moved && Math.hypot(dx, dy) < 6) return;
    current.moved = true;
    justDragged.current = true;
    setDragging(true);
    setOffset({ x: Math.min(current.maxX, Math.max(current.minX, current.offset.x + dx)),
      y: Math.min(current.maxY, Math.max(current.minY, current.offset.y + dy)) });
  }
  function endDrag(event: PointerEvent<HTMLButtonElement>) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    drag.current = undefined;
    setDragging(false);
  }
  function moveWithKeyboard(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "Home") { event.preventDefault(); setOffset({ x: 0, y: 0 }); return; }
    const steps: Record<string, Offset> = { ArrowLeft: { x: -18, y: 0 }, ArrowRight: { x: 18, y: 0 }, ArrowUp: { x: 0, y: -18 }, ArrowDown: { x: 0, y: 18 } };
    const step = steps[event.key];
    if (!step) return;
    event.preventDefault();
    const rect = root.current!.getBoundingClientRect();
    setOffset((position) => ({
      x: position.x + Math.min(window.innerWidth - 12 - rect.right, Math.max(12 - rect.left, step.x)),
      y: position.y + Math.min(window.innerHeight - 12 - rect.bottom, Math.max(100 - rect.top, step.y)),
    }));
  }
  const animationControl = <button type="button" className="guideIconButton" onClick={() => setPaused((value) => !value)}
    aria-label={paused ? "Resume avatar animation" : "Pause avatar animation"} title={paused ? "Resume animation" : "Pause animation"}>
    {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
  </button>;

  if (mode === "minimized") return <aside className="portfolioGuide portfolioGuideMinimized" aria-label="Portfolio guide">
    <button type="button" className="guideRestore" onClick={openChat}><MessageCircle size={18} aria-hidden="true" /> Guide</button>
  </aside>;
  return (
    <aside ref={root} className={"portfolioGuide " + (dragging ? "isDragging" : "")} data-mode={mode} data-guide-context={context.id} data-compact-height={viewportHeight < 650 || undefined}
      aria-label="Erfan’s interactive portfolio guide" style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`, "--guide-viewport": viewportHeight + "px",
        "--guide-keyboard-inset": Math.max(0, window.innerHeight - viewportHeight - (window.visualViewport?.offsetTop ?? 0)) + "px" } as CSSProperties}>
      {mode === "teaser" ? <div className="guideBubble">
        <div className="guideBubbleTop"><span>{context.label}</span><div>{animationControl}
          <button type="button" className="guideIconButton" aria-label="Minimize portfolio guide" title="Minimize guide" onClick={() => { setMode("minimized"); setOffset({ x: 0, y: 0 }); }}><X size={16} aria-hidden="true" /></button>
        </div></div>
        <p key={context.id} className="guideContextText">{context.text}</p>
        <button type="button" className="guideStart" onClick={openChat}>Ask me about this <ArrowUpRight size={16} aria-hidden="true" /></button>
      </div> : <section className="guidePanel" aria-labelledby="guide-title" aria-describedby="guide-description">
        <header className="guideHeader"><div><h2 id="guide-title">A little help exploring.</h2><p id="guide-description">Erfan’s portfolio guide</p></div>
          <div className="guideToolbar">{animationControl}<button type="button" className="guideIconButton" aria-label="Close conversation" title="Close conversation" onClick={closeChat}><X size={18} aria-hidden="true" /></button></div>
        </header>
        <div className="guideCurrentContext" aria-live="polite" aria-atomic="true"><span>Viewing {context.label}</span><p>{context.text}</p></div>
        <div ref={log} className="guideLog" role="log" aria-label="Conversation with the portfolio guide" aria-live="polite" aria-relevant="additions" tabIndex={0}>
          {messages.map((message) => <div key={message.id} className={"guideMessage guideMessage--" + message.role}>
            <span className="srOnly">{message.role === "visitor" ? "You: " : "Guide: "}</span>
            <p>{message.text}</p>
            {message.actions?.length ? <div className="guideAnswerActions">{message.actions.map((action) => <Action key={action.label} action={action} onNavigate={() => {
              if (window.innerWidth < 720) setMode("teaser");
            }} />)}</div> : null}
          </div>)}
        </div>
        <div className="guideSuggestions" aria-label={"Questions about " + context.label}>
          {context.suggestions.map((suggestion) => <button key={suggestion.question} type="button" onClick={() => ask(suggestion.question)}>{suggestion.label}<ArrowUpRight size={13} aria-hidden="true" /></button>)}
        </div>
        <form className="guideForm" onSubmit={submit}>
          <label className="srOnly" htmlFor="guide-question">Ask a question about Erfan’s work</label>
          <input ref={input} id="guide-question" value={question} onChange={(event) => setQuestion(event.target.value)} maxLength={500} autoComplete="off" placeholder="Ask about his work…" />
          <button type="submit" aria-label="Send question" disabled={!question.trim()}><CornerDownLeft size={18} aria-hidden="true" /></button>
        </form>
        <footer className="guideNote"><span>Portfolio answers. Your chat stays here.</span>
          <button type="button" aria-label="Clear conversation" title="Clear conversation" onClick={() => { setMessages([]); lastTopic.current = undefined; }}><RotateCcw size={13} aria-hidden="true" /></button>
        </footer>
      </section>}
      <div className="guidePortraitDock">
        <button ref={opener} type="button" className="guideAvatarButton" aria-label="Chat with Erfan’s portfolio guide"
          aria-expanded={mode === "chat"} aria-describedby="guide-move-help" onClick={openChat} onPointerDown={beginDrag}
          onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag} onKeyDown={moveWithKeyboard}>
          <AvatarCanvas paused={paused} speaking={speaking} greeting={greeting} />
        </button>
        <span className="guideMoveHint" aria-hidden="true"><Move size={11} /> Drag me</span>
        <p id="guide-move-help" className="srOnly">Drag to move the guide. Arrow keys move it; Home resets its position. Enter opens the conversation.</p>
      </div>
    </aside>
  );
}
