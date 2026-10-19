import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { contextForViewport, getGuideContext, type ViewRegion } from "../lib/portfolioGuide";

export default function usePortfolioContext() {
  const { pathname } = useLocation();
  const [id, setId] = useState("top");
  useEffect(() => {
    if (pathname.startsWith("/work/")) { setId("project:" + pathname.split("/")[2]); return; }
    if (pathname === "/contact") { setId("contact"); return; }
    let frame = 0;
    let timer = 0;
    let candidate = "";
    let disposed = false;
    const region = (element: Element, key: string): ViewRegion => {
      const bounds = element.getBoundingClientRect();
      return { id: key, top: bounds.top, bottom: bounds.bottom };
    };
    const measure = () => {
      frame = 0;
      const regions: ViewRegion[] = [];
      const hero = document.querySelector(".hero");
      if (hero) regions.push(region(hero, "top"));
      for (const key of ["overview", "projects", "experience", "studies", "skills"]) {
        const element = document.getElementById(key);
        if (element) regions.push(region(element, key));
      }
      const footer = document.querySelector(".footer");
      if (footer) regions.push(region(footer, "contact"));
      const cards = Array.from(document.querySelectorAll<HTMLElement>(".workCard[data-guide-project]"))
        .map((element) => region(element, element.dataset.guideProject!));
      const next = contextForViewport(window.innerHeight, regions, cards);
      if (candidate === next) return;
      candidate = next;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => { if (!disposed) setId(next); }, 140);
    };
    const queue = () => { if (!frame) frame = window.requestAnimationFrame(measure); };
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    const observer = new ResizeObserver(queue);
    const main = document.querySelector("main");
    if (main) observer.observe(main);
    queue();
    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      observer.disconnect();
    };
  }, [pathname]);
  return getGuideContext(id);
}
