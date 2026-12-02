"use client";
import Section from "@/components/lp3/Section";
import type { NumbersContent } from "./content";

/** Números da Unyflex (não do LicitaExpo), com o título sempre visível. Mesmo
 *  fundo do hero, sem faixa separada. */
export default function Numbers({ content }: { content: NumbersContent }) {
  return (
    <Section id="numeros" tone="dark" labelledBy="numeros-title" className="lplx27-numbers">
      <h2 id="numeros-title" className="lp3-eyebrow">
        {content.title}
      </h2>
      <ul className="lplx27-numbers__list">
        {content.items.map((item) => (
          <li key={item.label}>
            <strong>{item.value}</strong> <span>{item.label}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
