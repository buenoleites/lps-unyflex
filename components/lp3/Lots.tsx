"use client";
import { handleAnchorClick } from "@/lib/lp/scroll";
import type { Lot } from "@/lib/lp/lots";
import Arrow from "./Arrow";
import Section from "./Section";

export interface LotsContent {
  eyebrow: string;
  title: string;
  items: Lot[];
  currentLabel: string;
  endedLabel: string;
  /** O que o preço inclui, igual em todos os lotes. */
  included?: { title: string; items: string[]; footnote?: string };
  /** Condição do preço, entre os cards e o botão. */
  note?: string;
  cta: { href: string; label: string };
}

/** Preço único em lotes por data. Todos os valores e prazos ficam visíveis;
 *  `current` (useCurrentLot) destaca o vigente e marca os encerrados. Com
 *  `null` (HTML estático, sem JS) a lista fica neutra. O estilo dos cards
 *  (.lp3-lots, .lp3-lot) vive no theme.css da rota. */
export default function Lots({ content, current }: { content: LotsContent; current: number | null }) {
  return (
    <Section id="lotes" tone="dark" labelledBy="lotes-title">
      <div className="lp3-sec-head" data-reveal style={{ "--reveal-i": 0 } as React.CSSProperties}>
        <span className="lp3-eyebrow">{content.eyebrow}</span>
        <h2 id="lotes-title" className="lp3-h2">
          {content.title}
        </h2>
      </div>
      <ul className="lp3-lots" data-reveal style={{ "--reveal-i": 1 } as React.CSSProperties}>
        {content.items.map((lot, i) => {
          const isCurrent = current === i;
          const ended = current !== null && i < current;
          return (
            <li
              key={lot.name}
              className={`lp3-lot${isCurrent ? " is-current" : ""}${ended ? " is-ended" : ""}`}
              aria-current={isCurrent ? "true" : undefined}
            >
              <div className="lp3-lot__head">
                <h3 className="lp3-plan__name">{lot.name}</h3>
                {isCurrent ? <span className="lp3-lot__status">{content.currentLabel}</span> : null}
                {ended ? <span className="lp3-lot__status">{content.endedLabel}</span> : null}
              </div>
              <p className="lp3-plan__price">{lot.price}</p>
              <p className="lp3-lot__period">{lot.period}</p>
            </li>
          );
        })}
      </ul>
      {content.included ? (
        <div className="lp3-lots__incl" data-reveal style={{ "--reveal-i": 2 } as React.CSSProperties}>
          <h3 className="lp3-lots__incl-title">{content.included.title}</h3>
          <ul>
            {content.included.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {content.included.footnote ? (
            <p className="lp3-lots__incl-foot">{content.included.footnote}</p>
          ) : null}
        </div>
      ) : null}
      {content.note ? (
        <p className="lp3-lots__note" data-reveal style={{ "--reveal-i": 2 } as React.CSSProperties}>
          {content.note}
        </p>
      ) : null}
      <div className="lp3-lots__cta" data-reveal style={{ "--reveal-i": 2 } as React.CSSProperties}>
        <a className="lp3-btn lp3-btn--primary lp3-btn--lg" href={content.cta.href} onClick={handleAnchorClick}>
          {content.cta.label}
          <Arrow />
        </a>
      </div>
    </Section>
  );
}
