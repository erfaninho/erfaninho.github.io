import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { content } from "../../content";
import { publicUrl } from "../../lib/publicUrl";
import { projectSlug } from "../../lib/projects";

const previews = content.projects.filter((project) => project.featured);

export default function WorkPreview() {
  const [active, setActive] = useState(0);
  const frame = useRef<HTMLDivElement>(null);
  const project = previews[active]!;
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".previewImage", { opacity: 0.3, scale: 1.025 }, {
        opacity: 1, scale: 1, duration: 0.65, ease: "power2.out", clearProps: "transform,opacity",
      });
    });
    media.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".previewImageMotion", { yPercent: -3.5, scale: 1.08 }, {
        yPercent: 3.5, scale: 1.08, ease: "none",
        scrollTrigger: { trigger: frame.current, start: "top bottom", end: "bottom top", scrub: 0.6 },
      });
    });
    return () => media.revert();
  }, { scope: frame, dependencies: [active], revertOnUpdate: true });
  return (
    <div ref={frame} className="workPreview" role="region" aria-roledescription="carousel" aria-label="Project previews">
      <Link className="previewImageLink" to={"/work/" + projectSlug(project.name)} aria-label={"Explore " + project.name}>
        <span className="previewImageMotion"><img key={project.name} className="previewImage" src={publicUrl(project.thumbUrl)}
          alt={project.imageCaption} width={1904} height={923} {...{ fetchpriority: active === 0 ? "high" : "auto" }} /></span>
      </Link>
      <div className="previewCaption">
        <div className="previewDescription" aria-live="polite" aria-atomic="true">
          <Link className="previewTitle" to={"/work/" + projectSlug(project.name)}>
            {project.name} <ArrowUpRight size={18} aria-hidden="true" />
          </Link><p>{project.imageCaption}</p>
        </div>
        <div className="previewControls">
          <button className="iconButton" type="button" aria-label="Previous project"
            onClick={() => setActive((active + previews.length - 1) % previews.length)}>
            <ArrowLeft size={19} aria-hidden="true" />
          </button>
          <button className="iconButton" type="button" aria-label="Next project"
            onClick={() => setActive((active + 1) % previews.length)}>
            <ArrowRight size={19} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
