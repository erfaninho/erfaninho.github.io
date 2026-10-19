import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { config } from "../config";
import { scrollToSectionSoon } from "../hooks/useScrollToSection";
import { publicUrl } from "../lib/publicUrl";
import ThemeToggle from "./ThemeToggle";

const sections = [
  { id: "projects", label: "Work" },
  { id: "overview", label: "Profile" },
  { id: "experience", label: "Experience" },
];

export default function Header() {
  return (
    <header className="header">
      <a className="skipLink" href="#main-content" onClick={(event) => {
        event.preventDefault();
        const main = document.getElementById("main-content");
        main?.focus();
        main?.scrollIntoView({ behavior: "auto" });
      }}>Skip to content</a>
      <div className="container headerInner">
        <Link to="/?s=top" className="brand" aria-label={config.title + ", home"}
          onClick={() => scrollToSectionSoon("top")}>
          <span className="brandMark" aria-hidden="true">ee.</span><span>{config.title}</span>
        </Link>
        <nav className="nav" aria-label="Primary">
          {sections.map((section) => (
            <Link key={section.id} className="navLink" to={"/?s=" + section.id}
              onClick={() => scrollToSectionSoon(section.id)}>{section.label}</Link>
          ))}
          <NavLink className="navLink" to="/contact">Contact</NavLink>
        </nav>
        <div className="headerActions">
          <a className="headerResume" href={publicUrl("resume.pdf")} target="_blank" rel="noreferrer">
            Résumé <ArrowUpRight size={16} aria-hidden="true" />
          </a><ThemeToggle />
        </div>
      </div>
    </header>
  );
}
