"use client";
import Section from "./Section";
import type { Lp3Content } from "./types";

export default function About({ content }: { content: NonNullable<Lp3Content["about"]> }) {
  const photo = content.photo ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="lp3-about__photo"
      src={content.photo.src}
      alt={content.photo.alt}
      width={content.photo.width}
      height={content.photo.height}
      loading="lazy"
    />
  ) : null;

  return (
    <Section id="curso" tone="paper" labelledBy="curso-title">
      <div className="lp3-about">
        <div className="lp3-sec-head" data-reveal style={{ "--reveal-i": 0 } as React.CSSProperties}>
          <span className="lp3-eyebrow">{content.eyebrow}</span>
          <h2 id="curso-title" className="lp3-h2">
            {content.title}
          </h2>
        </div>
        <div className="lp3-about__body" data-reveal style={{ "--reveal-i": 1 } as React.CSSProperties}>
          {content.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {content.photo?.caption ? (
            <figure className="lp3-about__figure">
              {photo}
              <figcaption>{content.photo.caption}</figcaption>
            </figure>
          ) : (
            photo
          )}
        </div>
      </div>
    </Section>
  );
}
