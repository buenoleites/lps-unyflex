/* eslint-disable @next/next/no-img-element */
import type { FooterContent } from "./content";

const SOCIAL_LABEL = { linkedin: "LinkedIn", instagram: "Instagram", youtube: "YouTube" } as const;

/* Rodapé da /licitaexpo-2027: claro (ciano), com o nome gigante cortado na
   borda (decorativo). */
export default function Footer({ content, wordmark }: { content: FooterContent; wordmark: string }) {
  return (
    <footer className="lx27-footer">
      <div className="lx27-wrap">
        <div className="lx27-footer__top">
          <img className="lx27-footer__logo" src={content.logoSrc} alt={content.logoAlt} loading="lazy" />
          <ul className="lx27-footer__partners">
            {content.partners.map((p) => (
              <li key={p.alt}>
                <img src={p.src} alt={p.alt} loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
        <div className="lx27-footer__row">
          <p className="lx27-footer__company">{content.company.line}</p>
          <ul className="lx27-footer__links">
            <li>
              <a href={content.company.whatsapp.href} target="_blank" rel="noopener noreferrer">
                {content.company.whatsapp.label}
              </a>
            </li>
            {content.legal.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.label}
                </a>
              </li>
            ))}
            {content.social.map((s) => (
              <li key={s.kind}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {SOCIAL_LABEL[s.kind]}
                </a>
              </li>
            ))}
          </ul>
          <p className="lx27-footer__copy">{content.copyright}</p>
        </div>
      </div>
      <p className="lx27-footer__wordmark" aria-hidden="true">
        {wordmark}
      </p>
    </footer>
  );
}
