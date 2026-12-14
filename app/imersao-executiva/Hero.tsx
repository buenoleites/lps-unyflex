/* eslint-disable @next/next/no-img-element */
import { handleAnchorClick } from "@/lib/lp/scroll";
import type { HeroContent } from "./content";

/* Hero da /licitaexpo-2027 (direção B), adaptado (08/12/2026). Desktop: foto
   cheia atrás, logo da Imersão, selo e formato à esquerda; a chamada (h1),
   o subtítulo, o selo de desconto e os botões à direita. Celular (theme.css):
   barra com a logo Unyflex e o botão, o bloco de texto, depois a foto. */

export default function Hero({ content, topLogo }: { content: HeroContent; topLogo: { src: string; alt: string } }) {
  return (
    <section className="lx27-hero" aria-labelledby="hero-title" id="topo">
      <figure className="lx27-hero__photo">
        <img src={content.photo.src} alt={content.photo.alt} width={1200} height={800} fetchPriority="high" />
        {content.photo.caption ? <figcaption className="lx27-hero__cap">{content.photo.caption}</figcaption> : null}
      </figure>

      <div className="lx27-wrap lx27-hero__top">
        <img className="lx27-hero__unyflex" src={topLogo.src} alt={topLogo.alt} width={748} height={116} />
        <a className="lx27-btn lx27-btn--cyan lx27-btn--sm" href={content.ctaPrimary.href} onClick={handleAnchorClick}>
          {content.ctaPrimary.label}
        </a>
      </div>

      <div className="lx27-wrap lx27-hero__main">
        <div className="lx27-hero__id">
          <img className="lx27-hero__logo" src={content.logoSrc} alt={content.name} width={4695} height={322} />
          <p className="lx27-kicker lx27-hero__badge">
            <span>{content.badge}</span>
          </p>
          <p className="lx27-hero__place">{content.place}</p>
        </div>

        <div className="lx27-hero__pitch">
          {/* O nome vai junto só para leitor de tela e buscador; na tela, a logo já diz o nome. */}
          <h1 id="hero-title" className="lx27-h1 lx27-hero__date">
            <span className="lx27-sr">{content.name}: </span>
            {content.dates}
          </h1>
          <p className="lx27-hero__sub">{content.subtitle}</p>
          <p className="lx27-hero__offer" data-virada>{content.offer}</p>
          <div className="lx27-hero__ctas">
            <a className="lx27-btn lx27-btn--cyan" href={content.ctaPrimary.href} onClick={handleAnchorClick}>
              {content.ctaPrimary.label}
            </a>
            <a className="lx27-btn lx27-btn--line" href={content.ctaSecondary.href} onClick={handleAnchorClick}>
              {content.ctaSecondary.label}
            </a>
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
