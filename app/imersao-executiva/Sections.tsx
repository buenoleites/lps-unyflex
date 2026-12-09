/* eslint-disable @next/next/no-img-element */
import type { AboutContent, AudienceContent, FaqContent, GalleryContent, MomentsContent, PointsContent } from "./content";
import { SectionHead } from "./parts";

/* Seções de texto, no visual da /licitaexpo-2027 (08/12/2026). Toda a copy
   vem de content.tsx.
   - Points: a lista numerada do "Desafio" (lx27-challenge), sem o mosaico de
     fotos do evento; serve a "Por que agora", trilhas, "Na prática" e "O que
     o órgão recebe". O número de colunas segue o de itens (theme.css).
   - Moments: a "Programação" (lx27-agenda), com a carga horária no lugar do
     dia; os quatro momentos ficam sempre abertos.
   - About, Audience e Faq: cabeçalho e listas do lx27. */

export function Points({ content }: { content: PointsContent }) {
  const dark = content.tone === "navy";
  const titleId = `${content.id}-title`;
  return (
    <section
      className={`lx27-sec lx27-sec--${content.tone} lx27-challenge lx27-points`}
      aria-labelledby={titleId}
      id={content.id}
    >
      <div className="lx27-wrap">
        <SectionHead
          id={titleId}
          eyebrow={content.eyebrow}
          title={content.title}
          lead={content.lead}
          tone={dark ? "dark" : "light"}
        />
        <ol className="lx27-challenge__list" data-n={content.items.length}>
          {content.items.map((it, i) => (
            <li key={it.title ?? it.text} data-reveal className={it.title ? undefined : "is-text"}>
              {content.numbered ? (
                <span className="lx27-challenge__n" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
              ) : null}
              {it.title ? <h3 className="lx27-challenge__title">{it.title}</h3> : null}
              <p>{it.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function About({ content }: { content: AboutContent }) {
  return (
    <section className="lx27-sec lx27-sec--paper lx27-about" aria-labelledby="o-que-e-title" id="o-que-e">
      <div className="lx27-wrap">
        <SectionHead id="o-que-e-title" eyebrow={content.eyebrow} title={content.title} />
        <div className="lx27-about__body">
          {content.paragraphs.map((p) => (
            <p key={p} data-reveal>
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Moments({ content }: { content: MomentsContent }) {
  return (
    <section className="lx27-sec lx27-sec--navy lx27-agenda" aria-labelledby="momentos-title" id="como-funciona">
      <div className="lx27-wrap">
        <SectionHead id="momentos-title" eyebrow={content.eyebrow} title={content.title} lead={content.lead} tone="dark" />
        <ol className="lx27-agenda__days">
          {content.items.map((m, i) => (
            <li className="lx27-agenda__day" key={m.title}>
              <p className="lx27-agenda__date" data-reveal>
                <span className="lx27-agenda__num">{m.result}</span>
                <span className="lx27-agenda__wd">Momento {String(i + 1).padStart(2, "0")}</span>
              </p>
              <div className="lx27-agenda__block" data-reveal>
                <h3 className="lx27-agenda__title">{m.title}</h3>
                <ul className="lx27-agenda__topics lx27-agenda__topics--one">
                  {m.topics.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Faixa de fotos de turmas (09/12/2026): 4 fotos, 2×2 no celular. */
export function Gallery({ content }: { content: GalleryContent }) {
  return (
    <section className="lx27-sec lx27-sec--paper lx27-gallery" aria-labelledby="turmas-title" id="turmas">
      <div className="lx27-wrap">
        <SectionHead id="turmas-title" eyebrow={content.eyebrow} title={content.title} lead={content.lead} />
        <ul className="lx27-gallery__grid">
          {content.items.map((it) => (
            <li key={it.src} data-reveal>
              <img src={it.src} alt={it.alt} width={it.width} height={it.height} loading="lazy" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Audience({ content }: { content: AudienceContent }) {
  return (
    <section className="lx27-sec lx27-sec--paper lx27-audience" aria-labelledby="para-quem-title" id="para-quem">
      <div className="lx27-wrap">
        <SectionHead id="para-quem-title" eyebrow={content.eyebrow} title={content.title} />
        {/* Sem a numeração 01, 02… (pedido do Gustavo, 09/12/2026). */}
        <ul className="lx27-audience__list lx27-audience__list--short lx27-audience__list--plain">
          {content.items.map((label) => (
            <li key={label} data-reveal>
              <h3 className="lx27-audience__label">{label}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Faq({ content }: { content: FaqContent }) {
  return (
    <section className="lx27-sec lx27-sec--white lx27-faq" aria-labelledby="faq-title" id="perguntas">
      <div className="lx27-wrap">
        <SectionHead id="faq-title" eyebrow={content.eyebrow} title={content.title} />
        <div className="lx27-faq__list">
          {content.items.map((it) => (
            <details key={it.q} className="lx27-faq__item">
              <summary>
                <span>{it.q}</span>
                <span className="lx27-plus" aria-hidden="true" />
              </summary>
              <p>{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
