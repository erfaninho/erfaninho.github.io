import type { WorkExperience } from "../content";
import Reveal from "./Reveal";

export default function Timeline({ items }: { items: WorkExperience[] }) {
  return (
    <ol className="experienceList" aria-label="Work experience">
      {items.map((item) => (
        <Reveal as="li" key={item.company + item.period} className="experienceEntry">
          <div className="experienceTop">
            <h3>{item.company}</h3>{item.period ? <span className="experiencePeriod">{item.period}</span> : null}
          </div>
          <p className="experienceRole">{item.title}{item.location ? <span>{item.location}</span> : null}</p>
          <p className="experienceSummary">{item.summary}</p>
        </Reveal>
      ))}
    </ol>
  );
}
