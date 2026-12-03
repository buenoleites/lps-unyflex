import { handleAnchorClick } from "@/lib/lp/scroll";
import type { LotsContent } from "./content";
import { SectionHead } from "./parts";

/* Investimento (direção C, sem preço riscado): grade de 3 colunas, preço como
   protagonista e o lote vigente em bloco azul-marinho. O lote vigente vem do
   relógio do visitante (lib/lp/lots.ts): `current` é null no HTML estático, e
   aí nenhum lote é marcado. ÚNICA seção da página com preço. */

function splitPrice(price: string) {
  const m = price.match(/^(R\$)\s*(.+)$/);
  return m ? { currency: m[1], value: m[2] } : { currency: "", value: price };
}

export default function Lots({ content, current }: { content: LotsContent; current: number | null }) {
  return (
    <section className="lx27-sec lx27-sec--paper lx27-lots" aria-labelledby="investimento-title" id="investimento">
      <div className="lx27-wrap">
        <SectionHead id="investimento-title" eyebrow={content.eyebrow} title={content.title} />
        <ol className="lx27-lots__grid">
          {content.items.map((lot, i) => {
            const state = current === null ? "" : i < current ? "is-ended" : i === current ? "is-current" : "is-next";
            const { currency, value } = splitPrice(lot.price);
            return (
              <li key={lot.name} className={`lx27-lot ${state}`} data-reveal>
                <p className="lx27-lot__head">
                  <span className="lx27-lot__name">{lot.name}</span>
                  {state === "is-current" ? <span className="lx27-lot__tag">{content.currentLabel}</span> : null}
                  {state === "is-ended" ? <span className="lx27-lot__tag lx27-lot__tag--ended">{content.endedLabel}</span> : null}
                </p>
                <p className="lx27-lot__price">
                  {currency ? <span className="lx27-lot__cur">{currency}</span> : null}
                  {value}
                </p>
                <p className="lx27-lot__per">{lot.period}</p>
              </li>
            );
          })}
        </ol>
        <p className="lx27-lots__min" data-reveal>
          {content.minimum}
        </p>
        <div className="lx27-lots__incl" data-reveal>
          <h3>{content.included.title}</h3>
          <ul>
            {content.included.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="lx27-lots__incl-foot">{content.included.footnote}</p>
        </div>
        <div className="lx27-lots__foot">
          <p className="lx27-lots__note">{content.note}</p>
          <a className="lx27-btn lx27-btn--navy" href={content.cta.href} onClick={handleAnchorClick}>
            {content.cta.label}
          </a>
        </div>
      </div>
    </section>
  );
}
