import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { content } from "../../content";
import { scrollToSectionSoon } from "../../hooks/useScrollToSection";
import WorkPreview from "./WorkPreview";

export default function HeroCard() {
  const hero = useRef<HTMLElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .fromTo("[data-hero-word]", { yPercent: 115 }, {
          yPercent: 0, stagger: 0.12, duration: 1.15, clearProps: "transform",
        })
        .fromTo("[data-hero-reveal]", { y: 30, opacity: 0 }, {
          y: 0, opacity: 1, stagger: 0.1, duration: 0.8, clearProps: "transform,opacity",
        }, 0.35)
        .fromTo(".heroMedia", { clipPath: "inset(28% 6% 28% 6%)", y: 44, opacity: 0.25 }, {
          clipPath: "inset(0% 0% 0% 0%)", y: 0, opacity: 1, duration: 1.15,
          clearProps: "clipPath,transform,opacity",
        }, 0.5);
    });
    return () => media.revert();
  }, { scope: hero });
  return (
    <section ref={hero} className="hero" aria-label="Introduction">
      <div className="container heroCopy">
        <h1 className="heroTitle max-w-6xl">
          {content.hero.headline.split(" ").map((word, index, words) => (
            <span key={word}><span className="heroWordMask"><span className="heroWord" data-hero-word>{word}</span></span>{index < words.length - 1 ? " " : ""}</span>
          ))}
        </h1>
        <p className="heroRole" data-hero-reveal aria-label={content.hero.role}>
          {content.hero.roleParts.map((part, index, parts) => (
            <span key={part} className="heroRoleGroup" aria-hidden="true">
              <span className={"heroRolePill" + (index === parts.length - 1 ? " heroRolePillAccent" : "")}>{part}</span>
              {index < parts.length - 1 ? <span className="heroRoleJoin">+</span> : null}
            </span>
          ))}
        </p>
        <p className="heroLead" data-hero-reveal>{content.hero.overview}</p>
        <div className="heroActions" data-hero-reveal>
          <Link className="button" to="/?s=projects" onClick={() => scrollToSectionSoon("projects")}>
            Explore my work <ArrowDownRight size={18} aria-hidden="true" />
          </Link>
          <Link className="button buttonSecondary" to="/contact">
            Get in touch <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="container heroMedia"><WorkPreview /></div>
    </section>
  );
}
