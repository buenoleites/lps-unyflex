/* eslint-disable @next/next/no-img-element */
import type { SpeakersContent } from "./content";
import { PhotoSlot, SectionHead } from "./parts";

/* Professores (direção B): linha de nomes que funciona como índice — cada nome
   leva ao card — e retratos 2 por linha, desencontrados. O card recebe o foco
   (tabIndex -1) para quem navega por teclado ou leitor de tela. */

export function slugify(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function goTo(event: React.MouseEvent<HTMLAnchorElement>) {
  const id = event.currentTarget.getAttribute("href")?.slice(1);
  const el = id ? document.getElementById(id) : null;
  if (!el) return;
  event.preventDefault();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  el.focus({ preventScroll: true });
  // replaceState não atualiza :target; a classe marca o card escolhido.
  document.querySelectorAll(".lx27-speaker.is-picked").forEach((x) => x.classList.remove("is-picked"));
  el.classList.add("is-picked");
  history.replaceState(null, "", `#${id}`);
}

export default function Speakers({ content }: { content: SpeakersContent }) {
  return (
    <section className="lx27-sec lx27-sec--paper lx27-speakers" aria-labelledby="professores-title" id="professores">
      <div className="lx27-wrap">
        <SectionHead id="professores-title" eyebrow={content.eyebrow} title={content.title} lead={content.lead} />

        <nav className="lx27-names" aria-label="Professores">
          <ul>
            {content.items.map((s) => (
              <li key={s.name}>
                <a href={`#prof-${slugify(s.name)}`} onClick={goTo}>
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* 6 grandes nomes (Bruno, 02/12): um bloco largo por professor, com o
            nome em tamanho de título e o rosto maior; o lado alterna no desktop. */}
        <div className="lx27-greats">
          {content.items.map((s, i) => (
            <article
              key={s.name}
              id={`prof-${slugify(s.name)}`}
              className="lx27-speaker"
              tabIndex={-1}
              aria-labelledby={`prof-${slugify(s.name)}-name`}
              data-reveal
            >
              {s.photoSrc ? (
                <img className="lx27-speaker__photo" src={s.photoSrc} alt={s.name} loading="lazy" />
              ) : (
                <PhotoSlot kind="face" className="lx27-speaker__photo" />
              )}
              <div className="lx27-speaker__text">
                <span className="lx27-speaker__n" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="lx27-speaker__name" id={`prof-${slugify(s.name)}-name`}>
                  {s.name}
                </h3>
                <p className="lx27-speaker__hl">{s.highlight ?? s.institution}</p>
                {s.highlight ? <p className="lx27-speaker__inst">{s.institution}</p> : null}
                <p className="lx27-speaker__bio">{s.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
