"use client";
import Arrow from "@/components/lp3/Arrow";
import { handleAnchorClick } from "@/lib/lp/scroll";
import type { HeroContent } from "./content";

/** Hero da rota: a data é a maior chamada. O h1 junta o nome do evento (logo
 *  ou, sem arquivo, texto comum) e a data, que nunca quebra entre "de" e o
 *  ano. */
export default function Hero({ content }: { content: HeroContent }) {
  return (
    <section id="topo" className="lp3-hero lplx27-hero" aria-labelledby="hero-title">
      <div
        className="lp3-hero__media"
        role="img"
        aria-label={content.bgAlt}
        style={{ "--media-bg": `url(${content.bgSrc})` } as React.CSSProperties}
      />
      <div className="lp3-hero__scrim" aria-hidden="true" />
      <div className="lp3-container">
        <div className="lp3-hero__inner">
          <span className="lp3-hero__badge">{content.badge}</span>
          <h1 id="hero-title" className="lplx27-hero__title">
            {content.logoSrc ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="lplx27-hero__logo" src={content.logoSrc} alt={content.name} />
            ) : (
              <span className="lplx27-hero__name">{content.name}</span>
            )}{" "}
            <span className="lplx27-hero__dates">{content.dates.replace(/ de (\d{4})$/, " de\u00a0$1")}</span>
          </h1>
          <p className="lplx27-hero__theme">{content.theme}</p>
          <p className="lp3-hero__place">{content.place}</p>
          <p className="lp3-hero__subtitle">{content.subtitle}</p>
          <ul className="lp3-hero__facts" aria-label="Resumo do seminário">
            {content.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
          <div className="lp3-hero__ctas">
            <a
              className="lp3-btn lp3-btn--primary lp3-btn--lg"
              href={content.ctaPrimary.href}
              onClick={handleAnchorClick}
            >
              {content.ctaPrimary.label}
              <Arrow />
            </a>
            <a className="lp3-btn lp3-btn--ghost" href={content.ctaSecondary.href} onClick={handleAnchorClick}>
              {content.ctaSecondary.label}
            </a>
          </div>
          <p className="lplx27-hero__note">{content.note}</p>
        </div>
      </div>
    </section>
  );
}
