import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { content } from "../content";
import { config } from "../config";
import { projectSlug } from "../lib/projects";
import { publicUrl } from "../lib/publicUrl";
import Reveal from "../components/Reveal";

export default function Project() {
  const { slug } = useParams();
  const project = content.projects.find((project) => projectSlug(project.name) === slug);
  useEffect(() => {
    document.title = project ? project.name + " — " + config.title : "Project not found — " + config.title;
    return () => { document.title = config.title; };
  }, [project]);
  if (!project) return (
    <main id="main-content" tabIndex={-1} className="container page">
      <h1 className="pageTitle">Project not found.</h1><Link className="button" to="/?s=projects">See my work</Link>
    </main>
  );
  const next = content.projects[(content.projects.indexOf(project) + 1) % content.projects.length]!;
  return (
    <main id="main-content" tabIndex={-1} className="projectPage overflow-x-hidden w-full max-w-full" data-category={project.category} data-project={slug}>
      <div className="container projectIntro">
        <div className="projectTopLine">
          <Link className="textLink" to="/?s=projects"><ArrowLeft size={17} aria-hidden="true" /> All work</Link>
          {project.links.map((link) => <a className="textLink" key={link.href} href={link.href} target="_blank" rel="noreferrer">
            {link.label} <ArrowUpRight size={17} aria-hidden="true" />
          </a>)}
        </div>
        <Reveal className="projectIntroGrid">
          <h1 className="pageTitle">{project.name}</h1><p className="projectLead">{project.summary}</p>
        </Reveal>
        <Reveal as="figure" className="projectCover">
          {project.videoUrl ? (
            /(youtube\.com|youtu\.be|vimeo\.com)/.test(project.videoUrl) ? (
              <iframe src={project.videoUrl} title={project.name + " walkthrough video"} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen loading="lazy" />
            ) : (
              <video src={publicUrl(project.videoUrl)} poster={publicUrl(project.thumbUrl)} controls preload="metadata" playsInline aria-label={project.name + " walkthrough video"} />
            )
          ) : (
            <img src={publicUrl(project.thumbUrl)} alt={project.imageCaption} width={1586} height={992} {...{ fetchpriority: "high" }} />
          )}
          <figcaption>{project.imageCaption}</figcaption>
        </Reveal>
      </div>
      <section className="chapter projectDetails">
        <div className="container projectDetailGrid">
          <Reveal className="projectFacts"><h2>My role.</h2><p>{project.role}</p>
            <h2>Built with.</h2><p>{project.tags.join(", ")}</p>
          </Reveal>
          <Reveal className="projectImplementation"><h2>Inside the project.</h2>
            <ul>{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
            {project.name === "Teknik" ? <p className="integrationNote">AIMOCAP provides the analysis. My work focused on the mobile application and backend integration.</p> : null}
            <h2>What it enables.</h2><p>{project.outcome}</p>
          </Reveal>
        </div>
      </section>
      <section className="projectNext"><div className="container">
        <p>Keep exploring.</p>
        <Link to={"/work/" + projectSlug(next.name)}>{next.name}<ArrowUpRight aria-hidden="true" /></Link>
        <Link className="textLink" to="/contact">Talk about a role <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </div></section>
    </main>
  );
}
