import { handleAnchorClick } from "@/lib/lp/scroll";
import type { InvestmentContent } from "./content";
import { SectionHead } from "./parts";

/* Investimento, no visual do "Lotes" da /licitaexpo-2027: um card só (o da
   turma), em azul-marinho como o lote vigente, e a condição de pagamento ao
   lado. */

function splitPrice(price: string) {
  const m = price.match(/^(R\$)\s*(.+)$/);
  return m ? { currency: m[1], value: m[2] } : { currency: "", value: price };
}

export default function Investment({ content }: { content: InvestmentContent }) {
  const { currency, value } = splitPrice(content.plan.price);
  return (
    <section className="lx27-sec lx27-sec--white lx27-lots" aria-labelledby="investimento-title" id="investimento">
      <div className="lx27-wrap">
        <SectionHead id="investimento-title" eyebrow={content.eyebrow} title={content.title} />
        <div className="lx27-lots__grid lx27-lots__grid--one">
          <div className="lx27-lot is-current" data-reveal>
            <p className="lx27-lot__head">
              <span className="lx27-lot__name">{content.plan.name}</span>
            </p>
            <p className="lx27-lot__price">
              {currency ? <span className="lx27-lot__cur">{currency}</span> : null}
              {value}
            </p>
            <p className="lx27-lot__per">{content.plan.sub}</p>
          </div>
          <div className="lx27-lots__side" data-reveal>
            <p className="lx27-lots__note" data-virada>{content.note}</p>
            <a className="lx27-btn lx27-btn--navy" href={content.cta.href} onClick={handleAnchorClick}>
              {content.cta.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
