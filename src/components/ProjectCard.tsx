import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "../content";
import { publicUrl } from "../lib/publicUrl";
import { projectSlug } from "../lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const destination = "/work/" + projectSlug(project.name);
  return (
    <div className="workCardFrame">
    <article className="workCard" data-category={project.category} data-guide-project={projectSlug(project.name)}>
      <header className="workCardHeader">
        <h3 className="workTitle"><Link to={destination}>{project.name}</Link></h3>
        <span className="workCategory">{project.category}</span>
      </header>
      <div className="workCardBody">
        <figure className="workFigure">
          <Link className="workImageLink" to={destination} aria-label={"Read about " + project.name}>
            <img className="workImage" src={publicUrl(project.thumbUrl)} alt={project.imageCaption}
              width={1586} height={992} loading="lazy" />
          </Link><figcaption>{project.imageCaption}</figcaption>
        </figure>
        <div className="workCopy">
          <p className="workSummary">{project.summary}</p>
          <p className="workOutcome">{project.outcome}</p>
          <p className="workTechnologies">{project.tags.join(" · ")}</p>
          <div className="workActions">
            <Link className="textLink workReadLink" to={destination}>
              Explore the project <ArrowUpRight size={19} aria-hidden="true" />
            </Link>
            {project.links[0] ? <a className="textLink workVisitLink" href={project.links[0].href}
              aria-label={"Visit " + project.name + " website"} target="_blank" rel="noreferrer">
              Website <ArrowUpRight size={16} aria-hidden="true" />
            </a> : null}
          </div>
        </div>
      </div>
    </article>
    </div>
  );
}
