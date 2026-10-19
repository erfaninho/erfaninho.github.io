import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { config } from "../config";
import { publicUrl } from "../lib/publicUrl";
import { scrollToSectionSoon } from "../hooks/useScrollToSection";
import Reveal from "./Reveal";

export default function Footer() {
  const { pathname } = useLocation();
  const year = new Date().getFullYear();
  return (
    <footer className={"footer " + (pathname === "/" ? "footerHome" : "")}>
      {pathname === "/" ? (
        <div className="container footerInvitation">
          <Reveal><h2>Have a role<br />in mind?</h2></Reveal>
          <Reveal className="footerInvitationCopy">
            <p>Looking for a Python or full-stack developer? Let’s talk about your team and the systems you’re building.</p>
            <Link className="button buttonLight" to="/contact">Get in touch <ArrowUpRight size={19} aria-hidden="true" /></Link>
          </Reveal>
        </div>
      ) : null}
      <div className="container footerBottom">
        <div className="footerIdentity"><span>{config.title}</span><p>Software, with thought behind it.</p></div>
        <nav className="footerLinks" aria-label="Footer">
          {config.githubProfileUrl ? <a href={config.githubProfileUrl} target="_blank" rel="noreferrer">GitHub</a> : null}
          {config.linkedinUrl ? <a href={config.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn</a> : null}
          <a href={publicUrl("resume.pdf")} target="_blank" rel="noreferrer">Résumé</a>
          {config.githubRepoUrl ? <a href={config.githubRepoUrl} target="_blank" rel="noreferrer">Source</a> : null}
          <Link to="/?s=top" onClick={() => scrollToSectionSoon("top")}>Back to top</Link>
        </nav>
        <p className="copyright">© {year}</p>
      </div>
    </footer>
  );
}
