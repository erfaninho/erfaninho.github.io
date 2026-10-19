import { content } from "../../content";
import Reveal from "../Reveal";

export default function StudiesCard() {
  return (
    <section id="studies" className="chapter studiesSection">
      <div className="container">
        <Reveal className="sectionHeading"><h2 className="sectionTitle">Beyond the code.</h2>
          <p>Engineering foundations.<br />An interest in human perception.</p>
        </Reveal>
        <div className="studiesGrid">
          {content.studies.map((study) => (
            <Reveal as="article" className="study" key={study.title}>
              <h3>{study.title}</h3><p className="studyPlace">{study.place}</p>
              <p className="studyPeriod">{study.period}</p>
              <p>{study.details}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
