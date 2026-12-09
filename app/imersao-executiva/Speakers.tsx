/* eslint-disable @next/next/no-img-element */
import type { SpeakersContent } from "./content";
import { SectionHead } from "./parts";

/* Professores, como na /licitaexpo-2027 (direção B): linha de nomes que
   funciona como índice — cada nome leva ao card — e um bloco largo por
   professor, lado alternado no desktop. Fotos 4:5 do PR 73 com o alt pedido. */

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
  document.querySelectorAll(".lx27-speaker.is-picked").forEach((x) => x.classList.remove("is-picked"));
  el.classList.add("is-picked");
  history.replaceState(null, "", `#${id}`);
}

export default function Speakers({ content }: { content: SpeakersContent }) {
  return (
    <section className="lx27-sec lx27-sec--paper lx27-speakers" aria-labelledby="professores-title" id="professores">
      <div className="lx27-wrap">
        <SectionHead id="professores-title" eyebrow={content.eyebrow} title={content.title} />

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
              <img
                className="lx27-speaker__photo"
                src={s.photoSrc}
                alt={s.photoAlt}
                width={s.photoWidth}
                height={Math.round((s.photoWidth * 5) / 4)}
                style={{ maxWidth: `min(100%, 400px, ${s.photoWidth}px)` }}
                loading="lazy"
              />
              <div className="lx27-speaker__text">
                <span className="lx27-speaker__n" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="lx27-speaker__name" id={`prof-${slugify(s.name)}-name`}>
                  {s.name}
                </h3>
                {s.role ? <p className="lx27-speaker__role">{s.role}</p> : null}
                {s.bio ? <p className="lx27-speaker__bio">{s.bio}</p> : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
