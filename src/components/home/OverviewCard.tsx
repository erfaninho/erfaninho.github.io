import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { config } from "../../config";
import { content } from "../../content";
import { publicUrl } from "../../lib/publicUrl";
import Reveal from "../Reveal";

const statement = "From backend architecture to human perception, I’m interested in how complex systems work, and how to make them useful.";

export default function OverviewCard() {
  const section = useRef<HTMLElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".statementWord", { opacity: 0.1 }, {
        opacity: 1, stagger: 0.07, ease: "none",
        scrollTrigger: { trigger: ".profileStatement", start: "top 87%", end: "bottom 66%", scrub: true },
      });
    });
    return () => media.revert();
  }, { scope: section });
  return (
    <section ref={section} id="overview" className="chapter profileSection">
      <div className="container">
        <Reveal className="sectionHeading profileHeading">
          <h2 className="sectionTitle">A systems <span className="inlinePortrait" aria-hidden="true">
            <img src={config.profileImageUrl} alt="" width={460} height={460} loading="lazy" />
          </span> thinker.</h2>
          <p className="profileStatement">
            {statement.split(" ").map((word, index) => <span className="statementWord" key={word + index}>{word}{" "}</span>)}
          </p>
        </Reveal>
        <div className="profileBento grid-flow-dense">
          <Reveal as="figure" className="profilePortrait">
            <img src={config.profileImageUrl} alt={"Pixel art portrait of " + config.title} width={460} height={460} loading="lazy" />
            <figcaption>{config.title}<span>Software developer</span></figcaption>
          </Reveal>
          <Reveal as="article" className="profileBackend">
            <h3>Backend first.</h3><p>{content.about.bullets[0]}</p>
            <a className="textLink" href={publicUrl("resume.pdf")} target="_blank" rel="noreferrer">
              Read my résumé <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </Reveal>
          <Reveal as="article" className="profileDelivery">
            <h3>Built for real use.</h3>
            <p>Commerce, bookings, secure access, and analytical interfaces. Work that supports everyday operations.</p>
          </Reveal>
          <Reveal as="article" className="profileResearch">
            <h3>A research mindset.</h3>
            <p>A master’s in cognitive neuroimaging and data science brings experimentation and technical rigor to my work.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
