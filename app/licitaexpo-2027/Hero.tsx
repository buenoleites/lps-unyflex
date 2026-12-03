/* eslint-disable @next/next/no-img-element */
import { handleAnchorClick } from "@/lib/lp/scroll";
import type { HeroContent } from "./content";

/* Hero da direção B. Desktop: foto cheia atrás, logo e local à esquerda, a data
   (h1) e o tema à direita. Celular (theme.css): o bloco azul-marinho com logo,
   data, tema e botão vem primeiro, e a foto depois. */

const ACCENT = "reformas";

function Theme({ text }: { text: string }) {
  const i = text.indexOf(ACCENT);
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <em>{ACCENT}</em>
      {text.slice(i + ACCENT.length)}
    </>
  );
}

export default function Hero({
  content,
  topLogo,
  lotCall,
}: {
  content: HeroContent;
  topLogo: { src: string; alt: string };
  /** "1º lote até 30/12": só depois da hidratação (o lote é do relógio do visitante). */
  lotCall: string | null;
}) {
  return (
    <section className="lx27-hero" aria-labelledby="hero-title" id="topo">
      <div className="lx27-hero__photo">
        <img src={content.bgSrc} alt={content.bgAlt} fetchPriority="high" />
      </div>

      <div className="lx27-wrap lx27-hero__top">
        <img className="lx27-hero__unyflex" src={topLogo.src} alt={topLogo.alt} width={748} height={116} />
        <a className="lx27-btn lx27-btn--cyan lx27-btn--sm" href={content.ctaPrimary.href} onClick={handleAnchorClick}>
          {content.ctaPrimary.label}
        </a>
      </div>

      <div className="lx27-wrap lx27-hero__main">
        <div className="lx27-hero__id">
          {content.logoSrc ? (
            <img className="lx27-hero__logo" src={content.logoSrc} alt={content.name} />
          ) : (
            <p className="lx27-hero__logo-text">{content.name}</p>
          )}
          <p className="lx27-kicker lx27-hero__badge">
            <span>{content.badge}</span>
          </p>
          <p className="lx27-hero__place">{content.place}</p>
        </div>

        <div className="lx27-hero__pitch">
          {/* Chamada principal = a data (Bruno, 02/12). O nome vai junto só para
              leitor de tela e buscador; na tela, o logo já diz o nome. */}
          <h1 id="hero-title" className="lx27-h1 lx27-hero__date">
            <span className="lx27-sr">{content.name}, </span>
            {content.dates}
          </h1>
          <p className="lx27-hero__theme">
            <Theme text={content.theme} />
          </p>
          <p className="lx27-hero__sub">{content.subtitle}</p>
          <div className="lx27-hero__ctas">
            <a className="lx27-btn lx27-btn--cyan" href={content.ctaPrimary.href} onClick={handleAnchorClick}>
              {content.ctaPrimary.label}
            </a>
            <a className="lx27-btn lx27-btn--line" href={content.ctaSecondary.href} onClick={handleAnchorClick}>
              {content.ctaSecondary.label}
            </a>
          </div>
          <div className="lx27-hero__meta">
            <p className="lx27-hero__note">{content.note}</p>
            {/* Lote: informação secundária, sem preço. */}
            <p className="lx27-hero__lot" aria-live="polite">
              {lotCall}
            </p>
          </div>
        </div>
      </div>

      <ul className="lx27-wrap lx27-hero__facts">
        {content.facts.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
    </section>
  );
}
