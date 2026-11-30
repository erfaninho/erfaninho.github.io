import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { content } from "../../content";
import { projectSlug } from "../../lib/projects";
import ProjectCard from "../ProjectCard";
import Reveal from "../Reveal";

gsap.registerPlugin(useGSAP, ScrollTrigger);
const filters = ["All work", "Analytics", "Mobile", "Platforms"];

export default function ProjectsCard() {
  const [active, setActive] = useState("All work");
  const section = useRef<HTMLElement>(null);
  const projects = useMemo(() => content.projects.filter((project) => project.featured &&
    (active === "All work" || project.category === active)), [active]);
  const otherWork = content.projects.filter((project) => !project.featured);
  useGSAP(() => {
    const media = gsap.matchMedia();
    // Desktop: the featured projects sit in a row that is pinned while the page scrolls,
    // and the row slides sideways to reveal each project in turn.
    media.add("(min-width: 1024px) and (min-height: 720px) and (prefers-reduced-motion: no-preference)", () => {
      const list = section.current!.querySelector<HTMLElement>("#project-results");
      const track = list?.querySelector<HTMLElement>(".workTrack");
      if (!list || !track) return;
      const cards = gsap.utils.toArray<HTMLElement>(".workCardFrame", track);
      if (cards.length < 2) return;
      const distance = () => {
        const last = cards[cards.length - 1]!;
        return Math.max(0, last.offsetLeft + last.offsetWidth - list.clientWidth);
      };
      gsap.to(track, {
        x: () => -distance(), ease: "none",
        scrollTrigger: {
          trigger: list, start: "center center", end: () => "+=" + distance(),
          pin: list, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true,
        },
      });
    });
    return () => media.revert();
  }, { scope: section, dependencies: [active], revertOnUpdate: true });
  return (
    <section ref={section} id="projects" className="chapter workSection">
      <div className="container">
        <Reveal className="sectionHeading workHeading">
          <h2 className="sectionTitle">Selected work.</h2>
          <p>Different problems.<br />The same attention to the system.</p>
        </Reveal>
        <div className="workFilters" role="group" aria-label="Filter projects by discipline">
          {filters.map((filter) => (
            <button type="button" key={filter} className={"workFilter " + (active === filter ? "isActive" : "")}
              aria-pressed={active === filter} aria-controls="project-results" onClick={() => setActive(filter)}>{filter}</button>
          ))}
        </div>
        <p className="srOnly" role="status">{projects.length} {projects.length === 1 ? "project" : "projects"} shown.</p>
        <div id="project-results" className="workList">
          <div className="workTrack">
            {projects.map((project) => <ProjectCard key={project.name} project={project} />)}
          </div>
        </div>
        <Reveal className="otherWork">
          <h3>More work.</h3>
          <div className="workIndex">
            {otherWork.map((project) => (
              <Link className="workIndexLink" key={project.name} to={"/work/" + projectSlug(project.name)}>
                <span>{project.name}</span><span className="workIndexCategory">{project.category}</span>
                <ArrowUpRight size={22} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
