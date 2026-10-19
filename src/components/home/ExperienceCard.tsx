import { content } from "../../content";
import { publicUrl } from "../../lib/publicUrl";
import { ArrowUpRight } from "lucide-react";
import Reveal from "../Reveal";
import Timeline from "../Timeline";

export default function ExperienceCard() {
  return (
    <section id="experience" className="chapter experienceSection">
      <div className="container experienceLayout">
        <Reveal className="experienceIntro">
          <h2 className="sectionTitle">Where I’ve<br />built things.</h2>
          <p>Product teams, independent projects, and a continuous thread of practical engineering.</p>
          <a className="textLink" href={publicUrl("resume.pdf")} target="_blank" rel="noreferrer">
            Read my résumé <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </Reveal>
        <Timeline items={content.workExperience} />
      </div>
    </section>
  );
}
