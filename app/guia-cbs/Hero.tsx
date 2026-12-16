/* eslint-disable @next/next/no-img-element */
import { handleAnchorClick } from "@/lib/lp/scroll";
import type { HeroContent } from "./content";

/* Topo do guia (10/12/2026): fundo azul-marinho da identidade v2, texto à
   esquerda e a capa do PDF à direita (no celular, a capa vem depois do
   botão). Sem foto de fundo: a capa é a imagem. */
export default function Hero({ content }: { content: HeroContent }) {
  return (
    <section className="lx27-sec lx27-sec--navy gc-hero" aria-labelledby="hero-title" id="topo">
      <div className="lx27-wrap gc-hero__top">
        <img className="gc-hero__logo" src={content.logoSrc} alt={content.logoAlt} width={748} height={116} />
      </div>
      <div className="lx27-wrap gc-hero__grid">
        <div className="gc-hero__text">
          <p className="lx27-kicker">
            <span>{content.badge}</span>
          </p>
          <h1 id="hero-title" className="lx27-h1 gc-hero__title">
            {content.title}
          </h1>
          <p className="gc-hero__sub">{content.subtitle}</p>
          <ul className="gc-hero__bullets">
            {content.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <a className="lx27-btn lx27-btn--cyan gc-hero__cta" href={content.cta.href} onClick={handleAnchorClick}>
            {content.cta.label}
          </a>
        </div>
        <figure className="gc-hero__cover">
          <img
            src={content.cover.src}
            alt={content.cover.alt}
            width={content.cover.width}
            height={content.cover.height}
            fetchPriority="high"
          />
        </figure>
      </div>
    </section>
  );
}
