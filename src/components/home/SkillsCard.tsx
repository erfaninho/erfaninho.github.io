import { useState } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { content } from "../../content";
import Reveal from "../Reveal";

export default function SkillsCard() {
  const [active, setActive] = useState(0);
  return (
    <section id="skills" className="chapter skillsSection">
      <div className="container">
        <Reveal className="sectionHeading"><h2 className="sectionTitle">Tools with purpose.</h2>
          <p>The stack follows the problem.</p>
        </Reveal>
        <div className="capabilities">
          {content.skills.map((group, index) => (
            <article key={group.name} className={"capability " + (active === index ? "isOpen" : "")}
              onMouseEnter={() => {
                if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) setActive(index);
              }}>
              <h3>
                <button type="button" id={"capability-trigger-" + index} className="capabilityTrigger"
                  aria-expanded={active === index} aria-controls={"capability-panel-" + index}
                  onFocus={() => setActive(index)} onClick={() => setActive(index)}
                  onKeyDown={(event) => {
                    let next = index;
                    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % content.skills.length;
                    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index + content.skills.length - 1) % content.skills.length;
                    else if (event.key === "Home") next = 0;
                    else if (event.key === "End") next = content.skills.length - 1;
                    else return;
                    event.preventDefault();
                    setActive(next);
                    document.getElementById("capability-trigger-" + next)?.focus();
                  }}>
                  {group.name}{active === index ? <ArrowDownRight size={22} aria-hidden="true" /> : <ArrowUpRight size={22} aria-hidden="true" />}
                </button>
              </h3>
              <div id={"capability-panel-" + index} className="capabilityContent" hidden={active !== index}
                role="region" aria-labelledby={"capability-trigger-" + index}>
                <p>{group.description}</p>
                <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
