import type { CSSProperties, PropsWithChildren, ReactNode } from "react";
import Reveal from "./Reveal";
type Props = PropsWithChildren<{ id: string; title: string; subtitle?: string; icon?: ReactNode; className?: string; style?: CSSProperties }>;
export default function HomeCard({ id, title, subtitle, className, style, children }: Props) {
  return (
    <section id={id} className={["chapter", className].filter(Boolean).join(" ")} style={style}>
      <div className="container">
        <Reveal className="sectionHeading"><h2 className="sectionTitle">{title}</h2>{subtitle ? <p>{subtitle}</p> : null}</Reveal>
        {children}
      </div>
    </section>
  );
}
