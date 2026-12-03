/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { CERTIFICADO, DATAS, FAIXAS, FOTOS, LEGENDA_FAIXA, MINIMO_INSCRICOES, TEMA, licitaexpo2027Content as lx } from "../content";
import { COMERCIAL, DOC } from "./apresentacao";
import "./print.css";

/* Rota de impressão da apresentação comercial (A4 em pé, 7 páginas). O PDF sai
   do Chrome headless: scripts/apresentacao-licitaexpo-2027.sh. Sem formulário,
   sem botões e sem JS próprio. Não dispara PageView (só a LP dispara). */

export const metadata: Metadata = {
  title: "LicitaExpo 2027 | Apresentação comercial",
  robots: { index: false, follow: false },
};

/** "Quarta, 14/04 · 14h às 17h · Sala 1" → partes. */
function partes(result: string) {
  const [dia, hora, sala] = result.split(" · ");
  return { dia, hora, sala };
}

const paineis = lx.modules.items.map((m, i) => ({ ...m, ...partes(m.result), desc: DOC.paineis[i] }));

// Horários: painéis no mesmo dia e hora formam um horário (2 salas = escolha).
const horarios = paineis.reduce<{ dia: string; hora: string; itens: typeof paineis }[]>((acc, p) => {
  const last = acc[acc.length - 1];
  if (last && last.dia === p.dia && last.hora === p.hora) last.itens.push(p);
  else acc.push({ dia: p.dia, hora: p.hora, itens: [p] });
  return acc;
}, []);

// Programação agrupada por dia.
const dias = paineis.reduce<{ dia: string; itens: typeof paineis }[]>((acc, p) => {
  const last = acc[acc.length - 1];
  if (last && last.dia === p.dia) last.itens.push(p);
  else acc.push({ dia: p.dia, itens: [p] });
  return acc;
}, []);

function Folio({ n, dark }: { n: number; dark?: boolean }) {
  return (
    <p className={`pp-folio${dark ? " pp-folio--d" : ""}`}>
      <span>LicitaExpo 2027 · {DATAS}</span>
      <span>{String(n).padStart(2, "0")}</span>
    </p>
  );
}

/* Fotos do evento de nov/26, as mesmas da v2 (mesmos critérios de escolha). */
function Strip({ photos }: { photos: { src: string; alt: string; position: string }[] }) {
  return (
    <figure className="pp-strip">
      <div style={{ gridTemplateColumns: `repeat(${photos.length}, 1fr)` }}>
        {photos.map((f) => (
          <img key={f.src} src={f.src} alt={f.alt} style={{ objectPosition: f.position }} />
        ))}
      </div>
      <figcaption>{LEGENDA_FAIXA}</figcaption>
    </figure>
  );
}

function Head({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <header className="pp-head">
      <p className="pp-eyebrow">{eyebrow}</p>
      <h2 className="pp-h2">{title}</h2>
    </header>
  );
}

export default function Apresentacao() {
  const { hero, speakers, procurement, lots } = lx;
  return (
    <div className="lx27-print">
      {/* 1. Capa */}
      <section className="pg pg--cover">
        <img className="pp-cover__bg" src={hero.bgSrc} alt="" />
        <div className="pp-cover__scrim" />
        <div className="pp-cover__in">
          <img className="pp-cover__unyflex" src={lx.nav.logoSrc} alt={lx.nav.logoAlt} />
          <div className="pp-cover__main">
            <p className="pp-cover__badge">{DOC.edicao}</p>
            <img className="pp-cover__logo" src={hero.logoSrc} alt={hero.name} />
            <h1 className="pp-cover__date">{DATAS}</h1>
            <p className="pp-cover__place">{hero.place}</p>
            <p className="pp-cover__theme">{TEMA}</p>
          </div>
          <p className="pp-cover__lead">{DOC.chamada}</p>
        </div>
      </section>

      {/* 2. Monte sua trilha + Para quem é */}
      <section className="pg pg--paper">
        <Head eyebrow="Como funciona" title={DOC.trilha.titulo} />
        <p className="pp-lead">{DOC.trilha.texto}</p>
        <ul className="pp-stats">
          <li>
            <strong>8</strong> painéis
          </li>
          <li>
            <strong>6</strong> horários
          </li>
          <li>
            <strong>6</strong> painéis por participante
          </li>
        </ul>
        <ol className="pp-trilha">
          {horarios.map((h) => (
            <li key={h.dia + h.hora} className={h.itens.length > 1 ? "is-choice" : ""}>
              <p className="pp-trilha__when">
                <strong>{h.dia.split(",")[0]}</strong>
                <span>{h.hora}</span>
              </p>
              <div className="pp-trilha__opts">
                {h.itens.map((p, i) => (
                  <div key={p.title} className="pp-trilha__opt">
                    {p.sala ? <span className="pp-tag">{p.sala}</span> : null}
                    <p>{p.title}</p>
                    {h.itens.length > 1 && i === 0 ? <span className="pp-or">ou</span> : null}
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ol>
        <div className="pp-forwho">
          <h3>{DOC.paraQuem.titulo}</h3>
          <p>{DOC.paraQuem.texto}</p>
        </div>
        <Folio n={2} />
      </section>

      {/* 3. Programação completa */}
      <section className="pg pg--white">
        <Head eyebrow="Programação" title={TEMA} />
        <div className="pp-prog">
          {dias.map((d) => (
            <div key={d.dia} className="pp-prog__day">
              <h3>{d.dia}</h3>
              <ul>
                {d.itens.map((p) => (
                  <li key={p.title}>
                    <p className="pp-prog__when">
                      {p.hora}
                      {p.sala ? <span className="pp-tag">{p.sala}</span> : null}
                    </p>
                    <h4>{p.title}</h4>
                    <p>{p.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Folio n={3} />
      </section>

      {/* 4. Professores */}
      <section className="pg pg--navy">
        <Head eyebrow={speakers.eyebrow} title={speakers.title} />
        <ul className="pp-profs">
          {speakers.items.map((s) => (
            <li key={s.name}>
              {s.photoSrc ? <img src={s.photoSrc} alt={s.name} /> : null}
              <h3>{s.name}</h3>
              {s.highlight ? <p className="pp-profs__hl">{s.highlight}</p> : null}
              <p className="pp-profs__inst">{s.institution}</p>
            </li>
          ))}
        </ul>
        <Folio n={4} dark />
      </section>

      {/* 5. Investimento */}
      <section className="pg pg--paper">
        <Head eyebrow={lots.eyebrow} title={lots.title} />
        <ol className="pp-lots">
          {lots.items.map((lot) => (
            <li key={lot.name}>
              <p className="pp-lots__name">{lot.name}</p>
              <p className="pp-lots__price">
                <span>R$</span>
                {lot.price.replace(/^R\$\s*/, "")}
              </p>
              <p className="pp-lots__per">{lot.period}</p>
            </li>
          ))}
        </ol>
        <p className="pp-min">{MINIMO_INSCRICOES}</p>
        <div className="pp-incl">
          <h3>{lots.included.title}</h3>
          <ul>
            {lots.included.items.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ul>
          <p className="pp-incl__foot">{lots.included.footnote}</p>
        </div>
        <p className="pp-note">{lots.note}</p>
        <p className="pp-cert">{CERTIFICADO}.</p>
        <Strip photos={FAIXAS.sala} />
        <Folio n={5} />
      </section>

      {/* 6. Como contratar */}
      <section className="pg pg--white">
        <Head eyebrow={procurement.eyebrow} title={procurement.title} />
        <p className="pp-lead">{procurement.lead}</p>
        <ol className="pp-proc">
          {procurement.items.map((it, i) => (
            <li key={it.title}>
              <span className="pp-proc__n">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3>{it.title}</h3>
                <p>{it.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <Strip photos={[FOTOS.kit, FOTOS.atencao]} />
        <Folio n={6} />
      </section>

      {/* 7. Contracapa */}
      <section className="pg pg--back">
        <div className="pp-back__in">
          <img className="pp-back__logo" src={hero.logoSrc} alt={hero.name} />
          <h2 className="pp-back__title">{DOC.fechamento.titulo}</h2>
          <p className="pp-back__text">{DOC.fechamento.texto}</p>
          <p className="pp-back__min">{MINIMO_INSCRICOES}</p>
          <dl className="pp-back__contact">
            <div>
              <dt>WhatsApp do comercial</dt>
              <dd>
                <a href={COMERCIAL.whatsapp.href}>{COMERCIAL.whatsapp.label}</a>
              </dd>
            </div>
          </dl>
        </div>
        <footer className="pp-back__foot">
          <div className="pp-back__logos">
            <img src={lx.footer.logoSrc} alt={lx.footer.logoAlt} />
            {lx.footer.partners.map((p) => (
              <img key={p.alt} src={p.src} alt={p.alt} />
            ))}
          </div>
          <p>{lx.footer.company.line}</p>
        </footer>
      </section>
    </div>
  );
}
