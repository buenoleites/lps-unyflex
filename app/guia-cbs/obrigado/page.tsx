/* eslint-disable @next/next/no-img-element */
import { ARQUIVOS, guiaCbsContent as content } from "../content";
import Downloads from "../Downloads";

/* Página de obrigado do guia (só para quem respondeu "Sim"): os dois
   downloads e o próximo passo. Sem PII na URL. */
export default function GuiaCbsObrigadoPage() {
  return (
    <main id="conteudo-principal" className="lx27-sec lx27-sec--navy gc-thanks">
      <div className="lx27-wrap gc-thanks__grid">
        <div>
          <img className="gc-hero__logo" src={content.hero.logoSrc} alt={content.hero.logoAlt} width={748} height={116} />
          <p className="lx27-kicker gc-thanks__kicker">
            <span>Guia gratuito</span>
          </p>
          <h1 className="lx27-h2 gc-thanks__title">Seu guia está pronto.</h1>
          <p className="gc-hero__sub">Baixe agora. Também mandamos o link para o seu e-mail.</p>
          <Downloads files={ARQUIVOS} />
          <div className="gc-thanks__next">
            <h2>Quer aplicar nos contratos do seu órgão?</h2>
            <p>
              A Imersão Executiva leva a sua equipe, em turma exclusiva ao vivo, a revisar os contratos vigentes
              com os professores.
            </p>
            <a className="lx27-btn lx27-btn--line lx27-btn--sm" href="/imersao-executiva">
              Conhecer a Imersão Executiva
            </a>
          </div>
        </div>
        <figure className="gc-hero__cover gc-thanks__cover">
          <img src={content.hero.cover.src} alt={content.hero.cover.alt} width={content.hero.cover.width} height={content.hero.cover.height} />
        </figure>
      </div>
    </main>
  );
}
