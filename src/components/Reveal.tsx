import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { createElement, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type RevealProps<T extends ElementType> = {
  as?: T; className?: string; threshold?: number; requireScroll?: boolean; children?: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

export default function Reveal<T extends ElementType = "div">({
  as, className, children, threshold: _threshold, requireScroll: _requireScroll, ...rest
}: RevealProps<T>) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      if (!ref.current) return;
      gsap.fromTo(ref.current, { y: 22, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.7, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 94%", once: true },
        clearProps: "transform,opacity",
      });
    });
    return () => media.revert();
  }, { scope: ref });
  return createElement(as ?? "div", {
    ...rest, ref, className: ["reveal", className].filter(Boolean).join(" "),
  }, children);
}
