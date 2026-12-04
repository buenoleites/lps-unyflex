/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { DATAS, PRAZOS_LOTES, TITULO, licitaexpo2027Content as lx } from "../content";
import { DOC } from "../apresentacao/apresentacao";
import "./hall.css";

/* Imagem da TV do hall (1920×1080), pedido do Gustavo de 04/12/2026. O PNG sai
   do Chrome headless: scripts/hall-licitaexpo-2027.sh. Sem preço, sem QR, sem
   formulário e sem JS próprio; não dispara PageView. Todo o texto vem de
   ../content.tsx (o prazo do 1º lote, de PRAZOS_LOTES). */

export const metadata: Metadata = {
  title: "LicitaExpo 2027 | TV do hall",
  robots: { index: false, follow: false },
};

/** "2026-12-30" → "30/12". */
const diaMes = (iso: string) => iso.slice(5).split("-").reverse().join("/");

export default function Hall() {
  const { hero, nav, speakers, lots } = lx;
  return (
    <div className="hall">
      <section className="hall__ev">
        <img className="hall__bg" src={hero.bgSrc} alt="" />
        <div className="hall__scrim" />
        <div className="hall__in">
          <img className="hall__unyflex" src={nav.logoSrc} alt={nav.logoAlt} />
          <div className="hall__main">
            <p className="hall__badge">
              {TITULO} · {DOC.edicao}
            </p>
            <img className="hall__logo" src={hero.logoSrc} alt={hero.name} />
            <h1 className="hall__date">{DATAS}</h1>
            <p className="hall__place">{hero.place}</p>
            <p className="hall__lote">
              {lots.items[0].name} até {diaMes(PRAZOS_LOTES.lote1)}
            </p>
          </div>
        </div>
      </section>
      <section className="hall__profs">
        <p className="hall__kicker">{speakers.eyebrow}</p>
        <ul>
          {speakers.items.map((s) => (
            <li key={s.name}>
              {s.photoSrc ? <img src={s.photoSrc} alt={s.name} /> : null}
              <p>{s.name}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
