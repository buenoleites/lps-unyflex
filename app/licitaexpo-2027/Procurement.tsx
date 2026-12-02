"use client";
import Arrow from "@/components/lp3/Arrow";
import Section from "@/components/lp3/Section";
import { handleAnchorClick } from "@/lib/lp/scroll";
import type { ProcurementContent } from "./content";

/** "Como contratar": base legal, kit de documentos e empenho. */
export default function Procurement({ content }: { content: ProcurementContent }) {
  return (
    <Section id="como-contratar" tone="paper" labelledBy="como-contratar-title">
      <div className="lp3-sec-head" data-reveal style={{ "--reveal-i": 0 } as React.CSSProperties}>
        <span className="lp3-eyebrow">{content.eyebrow}</span>
        <h2 id="como-contratar-title" className="lp3-h2">
          {content.title}
        </h2>
        <p className="lp3-lead">{content.lead}</p>
      </div>
      <ol className="lplx27-procurement">
        {content.items.map((item, i) => (
          <li key={item.title} data-reveal style={{ "--reveal-i": i + 1 } as React.CSSProperties}>
            <h3 className="lp3-outcomes__title">{item.title}</h3>
            <p className="lp3-outcomes__text">{item.text}</p>
          </li>
        ))}
      </ol>
      <p className="lp3-outcomes__cta">
        <a className="lp3-btn lp3-btn--primary lp3-btn--lg" href={content.cta.href} onClick={handleAnchorClick}>
          {content.cta.label}
          <Arrow />
        </a>
      </p>
    </Section>
  );
}
