import { useEffect, useRef, useState } from "react";
import { config } from "../../config";
import type { AvatarControls, mountAvatar } from "../../lib/avatarScene";

export default function AvatarCanvas({ paused, speaking, greeting }: AvatarControls) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const controls = useRef({ paused, speaking, greeting });
  const scene = useRef<Awaited<ReturnType<typeof mountAvatar>>>();
  const [status, setStatus] = useState("loading");
  controls.current = { paused, speaking, greeting };
  useEffect(() => {
    let disposed = false;
    import("../../lib/avatarScene").then(async ({ mountAvatar }) => {
      if (disposed || !canvas.current) return;
      try {
        const mounted = mountAvatar(canvas.current, controls, () => { if (!disposed) setStatus("ready"); });
        if (disposed) mounted.dispose();
        else scene.current = mounted;
      } catch {
        if (!disposed) setStatus("fallback");
      }
    }).catch(() => { if (!disposed) setStatus("fallback"); });
    return () => { disposed = true; scene.current?.dispose(); scene.current = undefined; };
  }, []);
  useEffect(() => { scene.current?.update(); }, [paused, speaking, greeting]);
  return (
    <span className="guideAvatar" data-avatar-status={status}>
      {status !== "ready" ? <img className="guideAvatarFallback" src={config.profileImageUrl} width={460} height={460} alt="" draggable={false} /> : null}
      <canvas ref={canvas} className="guideAvatarCanvas" aria-hidden="true" />
      <span className="guideAvatarShadow" aria-hidden="true" />
    </span>
  );
}
