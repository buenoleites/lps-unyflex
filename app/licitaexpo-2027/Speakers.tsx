"use client";
import Section from "@/components/lp3/Section";
import type { SpeakersContent } from "./content";

/** Professores em cards de mesmo peso: nome (o maior texto), destaque, cargo e
 *  bio. Sem `highlight`, o cargo ocupa o lugar do destaque e não se repete.
 *  As fotos só aparecem quando os 6 têm foto: os cards ficam sempre iguais. */
export default function Speakers({ content }: { content: SpeakersContent }) {
  const showPhotos = content.items.every((item) => item.photoSrc);

  return (
    <Section id="professores" tone="elevated" labelledBy="professores-title">
      <div className="lp3-sec-head" data-reveal style={{ "--reveal-i": 0 } as React.CSSProperties}>
        <span className="lp3-eyebrow">{content.eyebrow}</span>
        <h2 id="professores-title" className="lp3-h2">
          {content.title}
        </h2>
        <p className="lp3-lead">{content.lead}</p>
      </div>
      <ul className="lplx27-speakers">
        {content.items.map((item, i) => (
          <li
            key={item.name}
            className="lplx27-speaker"
            data-reveal
            style={{ "--reveal-i": i + 1 } as React.CSSProperties}
          >
            {showPhotos ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                className="lplx27-speaker__photo"
                src={item.photoSrc}
                alt={item.name}
                width={640}
                height={800}
                loading="lazy"
              />
            ) : null}
            <h3 className="lplx27-speaker__name">{item.name}</h3>
            <p className="lplx27-speaker__highlight">{item.highlight ?? item.institution}</p>
            {item.highlight ? <p className="lplx27-speaker__role">{item.institution}</p> : null}
            <p className="lp3-speaker__bio">{item.bio}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
