import type {
  AudienceContent,
  ChallengeContent,
  FaqContent,
  ModulesContent,
  NumbersContent,
  ProcurementContent,
} from "./content";
import { FOTOS } from "./content";
import { useState } from "react";
import { handleAnchorClick } from "@/lib/lp/scroll";
import { keepTogether, PhotoSlot, SectionHead } from "./parts";

/* Seções de texto da v2, na ordem da página. Toda a copy vem de content.tsx. */

export function Numbers({ content }: { content: NumbersContent }) {
  return (
    <section className="lx27-numbers" aria-labelledby="numeros-title">
      <div className="lx27-wrap lx27-numbers__inner">
        <h2 id="numeros-title" className="lx27-numbers__title">
          {content.title}
        </h2>
        <ul className="lx27-numbers__list">
          {content.items.map((n) => (
            <li key={n.label}>
              <span className="lx27-numbers__value">{n.value}</span>
              <span className="lx27-numbers__label">{n.label}</span>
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
        <div className="lx27-audience__grid">
          <ol className="lx27-audience__list">
            {content.items.map((it, i) => {
              const [roles, ...rest] = it.description.split("\n");
              return (
                <li key={it.label} data-reveal>
                  <span className="lx27-index" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="lx27-audience__label">{it.label}</h3>
                  <div>
                    <p className="lx27-audience__roles">{roles}</p>
                    {rest.length ? <p className="lx27-audience__more">{rest.join(" ")}</p> : null}
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="lx27-audience__aside">
            <PhotoSlot photo={FOTOS.paraQuem} className="lx27-audience__photo" />
            <p className="lx27-audience__note">{content.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Challenge({ content }: { content: ChallengeContent }) {
  return (
    <section className="lx27-sec lx27-sec--white lx27-challenge" aria-labelledby="desafio-title" id={content.id}>
      <div className="lx27-wrap">
        <SectionHead id="desafio-title" eyebrow={content.eyebrow} title={content.title} />
        <div className="lx27-mosaic">
          <PhotoSlot photo={FOTOS.plateia} className="lx27-mosaic__a" />
          <PhotoSlot photo={FOTOS.kit} className="lx27-mosaic__b" />
          <PhotoSlot photo={FOTOS.atencao} className="lx27-mosaic__c" />
        </div>
        <ol className="lx27-challenge__list">
          {content.items.map((it, i) => (
            <li key={it.title} data-reveal className={i === content.items.length - 1 ? "is-authorizer" : undefined}>
              <span className="lx27-challenge__n" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="lx27-challenge__title">{it.title}</h3>
              <p>{it.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** "Quarta, 14/04 · 14h às 17h · Sala 1" → dia 14, "Quarta", "14h às 17h · Sala 1". */
function parseSlot(result: string) {
  const m = result.match(/^([^,]+),\s*(\d{2})\/\d{2}\s*·\s*(.+)$/);
  return m ? { weekday: m[1], day: m[2], time: m[3] } : { weekday: "", day: "", time: result };
}

export function Agenda({ content }: { content: ModulesContent }) {
  const days: { day: string; weekday: string; items: (ModulesContent["items"][number] & { time: string })[] }[] = [];
  for (const it of content.items) {
    const s = parseSlot(it.result);
    let d = days.find((x) => x.day === s.day);
    if (!d) {
      d = { day: s.day, weekday: s.weekday, items: [] };
      days.push(d);
    }
    d.items.push({ ...it, time: s.time });
  }

  return (
    <section className="lx27-sec lx27-sec--navy lx27-agenda" aria-labelledby="programacao-title" id="programacao">
      <div className="lx27-wrap">
        <SectionHead id="programacao-title" eyebrow={content.eyebrow} title={content.title} lead={content.lead} tone="dark" />
        <div className="lx27-agenda__days">
          {days.map((d) => (
            <div className="lx27-agenda__day" key={d.day}>
              <p className="lx27-agenda__date" data-reveal>
                <span className="lx27-agenda__num">{d.day}</span>
                <span className="lx27-agenda__wd">{d.weekday} · abril</span>
              </p>
              <ul className="lx27-agenda__blocks">
                {/* Temas abertos, sem clique (Bruno, 02/12: mais peso à programação).
                    No celular, só o 1º bloco do dia fica aberto (Gustavo, 02/12). */}
                {d.items.map((b, i) => (
                  <AgendaBlock key={b.title} id={`prog-${d.day}-${i}`} first={i === 0} time={b.time} title={b.title} topics={b.topics} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Bloco da programação. Os temas ficam sempre no DOM; abaixo de 800px o CSS
   esconde os dos blocos que não são o 1º do dia até o clique no botão. Acima
   disso o botão some e tudo aparece aberto. */
function AgendaBlock({
  id,
  first,
  time,
  title,
  topics,
}: {
  id: string;
  first: boolean;
  time: string;
  title: string;
  topics: string[];
}) {
  const [open, setOpen] = useState(false);
  return (
    // Estado em data-open, não em className: o IntersectionObserver põe "is-in"
    // via classList, e um className recalculado pelo React apagaria a classe.
    <li className={`lx27-agenda__block${first ? "" : " is-collapsible"}`} data-open={open ? "" : undefined} data-reveal>
      <p className="lx27-agenda__time">{time}</p>
      <h3 className="lx27-agenda__title">{title}</h3>
      {first ? null : (
        <button
          type="button"
          className="lx27-agenda__toggle"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Ocultar temas" : "Ver temas"}
        </button>
      )}
      <ul className="lx27-agenda__topics" id={id}>
        {topics.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </li>
  );
}

export function Procurement({ content }: { content: ProcurementContent }) {
  return (
    <section className="lx27-sec lx27-sec--navy lx27-procurement" aria-labelledby="como-contratar-title" id="como-contratar">
      <div className="lx27-wrap">
        <SectionHead id="como-contratar-title" eyebrow={content.eyebrow} title={content.title} lead={content.lead} tone="dark" />
        <ol className="lx27-procurement__list">
          {content.items.map((it, i) => (
            <li key={it.title} data-reveal>
              <span className="lx27-procurement__n" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3>{it.title}</h3>
              <p>{keepTogether(it.text)}</p>
            </li>
          ))}
        </ol>
        <a className="lx27-btn lx27-btn--cyan" href={content.cta.href} onClick={handleAnchorClick}>
          {content.cta.label}
        </a>
      </div>
    </section>
  );
}

export function Faq({ content }: { content: FaqContent }) {
  return (
    <section className="lx27-sec lx27-sec--white lx27-faq" aria-labelledby="faq-title" id="perguntas">
      <div className="lx27-wrap">
        <SectionHead id="faq-title" title={content.title} />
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
