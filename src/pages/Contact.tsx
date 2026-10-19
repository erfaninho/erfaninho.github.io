import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Copy } from "lucide-react";
import { config } from "../config";
import { copyText } from "../lib/copy";
import Reveal from "../components/Reveal";

function buildMailto(to: string, subject: string, body: string) {
  const params = new URLSearchParams({ subject, body });
  return "mailto:" + encodeURIComponent(to) + "?" + params.toString();
}

export default function Contact() {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState("");
  const [copyState, setCopyState] = useState("");
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const mailto = useMemo(() => buildMailto(config.contactEmail,
    "Website message from " + (name || "someone"),
    ["From: " + (from || "(not provided)"), "", message || "(no message)"].join("\n")), [from, message, name]);
  function onSubmit(event: FormEvent) {
    event.preventDefault();
    window.location.href = mailto;
  }
  async function onCopyEmail() {
    const copied = await copyText(config.contactEmail);
    setCopyState(copied ? "Email copied." : "Select and copy the email address above.");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopyState(""), 3000);
  }
  return (
    <main id="main-content" tabIndex={-1} className="container page contactPage">
      <Link className="textLink backLink" to="/"><ArrowLeft size={17} aria-hidden="true" /> Back home</Link>
      <div className="contactLayout">
        <Reveal className="contactIntro">
          <h1 className="pageTitle">Let’s talk.</h1>
          <p>Tell me about the role, project, or technical problem you have in mind.</p>
          <a className="contactEmail" href={"mailto:" + config.contactEmail}>{config.contactEmail}</a>
          <button className="textLink copyEmail" type="button" onClick={onCopyEmail}>
            <Copy size={16} aria-hidden="true" /> Copy email
          </button>
          <p className="copyStatus" role="status">{copyState}</p>
          <div className="contactSocial">
            {config.githubProfileUrl ? <a className="textLink" href={config.githubProfileUrl} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} aria-hidden="true" /></a> : null}
            {config.linkedinUrl ? <a className="textLink" href={config.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a> : null}
          </div>
        </Reveal>
        <Reveal as="form" className="contactForm form" onSubmit={onSubmit}>
          <label className="field"><span className="label">Your name</span>
            <input className="input" value={name} onChange={(event) => setName(event.target.value)}
              placeholder="Your name" autoComplete="name" />
          </label>
          <label className="field"><span className="label">Your email</span>
            <input className="input" type="email" value={from} onChange={(event) => setFrom(event.target.value)}
              placeholder="you@company.com" autoComplete="email" inputMode="email" />
          </label>
          <label className="field"><span className="label">Your message</span>
            <textarea className="textarea" value={message} onChange={(event) => setMessage(event.target.value)}
              placeholder="A little about what you’re working on…" rows={5} required />
          </label>
          <button className="button" type="submit">Open email draft <ArrowUpRight size={18} aria-hidden="true" /></button>
          <p className="formNote">This opens a draft in your email app.</p>
        </Reveal>
      </div>
    </main>
  );
}
