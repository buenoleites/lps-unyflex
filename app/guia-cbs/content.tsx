import type { ReactNode } from "react";
import { FOOTER_COMPANY } from "@/lib/lp/empresa";
import type { AudienceContent, FaqContent, FooterContent, PointsContent } from "../imersao-executiva/content";

/* TODA a copy e todos os paths desta LP vivem aqui.

   Guia gratuito "CBS nos contratos da prefeitura" (isca de lead), rota
   /guia-cbs. Ação 4 do estudo de concorrentes (09/12/2026).

   LAYOUT: o da /licitaexpo-2027 v2 (identidade v2), pelo theme.css da
   /imersao-executiva (prefixo lx27-, escopo .lx27) e pelos componentes de
   seção dela (Points, Audience, Faq, Footer). Topo e formulário são desta
   rota (Hero.tsx, Form.tsx) e o CSS a mais fica em guia.css (prefixo gc-).

   FONTES:
   1. O próprio guia (PDF em public/guia-cbs/, gerado em 10/12/2026): toda a
      copy de "O que tem no guia", os números (CBS ≈6,3% nas compras do
      município, 90 dias, 7 modelos, 20 perguntas) e as fontes citadas.
   2. Gustavo, 10/12/2026:
      - WhatsApp OPCIONAL nesta LP;
      - quem responde "Não" PODE baixar o guia, mas vai para uma lista
        separada no E-goi (o n8n separa pelo campo `servidor`);
      - oportunidade no OMIE só para "Sim" dos setores de contratos, compras
        e jurídico (regra no n8n, pelo campo `setor`).
   3. Filtro de servidor de 04/12 (memória filtro-servidor-anuncios): o
      "Não" não vai ao /obrigado, então não dispara Lead no Pixel.
   4. Consentimento aviso-v2, rodapé e selo da faculdade: os da Imersão.

   ANTES DE RECEBER TRÁFEGO: o produto `guia-cbs` precisa estar no mapa do
   n8n, e o PDF definitivo (com o nome do revisor na capa) tem de substituir
   o de public/guia-cbs/. */

export const SLUG = "guia-cbs";
export const TITULO = "Guia CBS nos contratos";
export const DESCRICAO =
  "Guia gratuito para servidores municipais: o que fazer com cada contrato, ata e licitação a partir de 1º de janeiro de 2027, quando a CBS substitui o PIS e a Cofins. Roteiro de reequilíbrio, revisão de ofício, exemplos de cálculo e modelos prontos.";

export const ARQUIVOS = {
  pdf: { href: `/${SLUG}/guia-cbs-contratos-prefeitura-2027.pdf`, label: "Baixar o guia (PDF, 24 páginas)" },
  planilha: { href: `/${SLUG}/planilha-reequilibrio-cbs-2027.xlsx`, label: "Baixar a planilha de cálculo (Excel)" },
};

export interface HeroContent {
  badge: string;
  title: ReactNode;
  subtitle: string;
  bullets: string[];
  cta: { href: string; label: string };
  cover: { src: string; alt: string; width: number; height: number };
  logoSrc: string;
  logoAlt: string;
}

export interface FormContent {
  eyebrow: string;
  title: string;
  lead: string;
  formId: string;
  produto: string;
  paginaOrigem: string;
  campaignFallback: string;
  orgaoPlaceholder: string;
  setores: string[];
  servidor: { label: string; naoMessage: string };
  submitLabel: string;
  consent: { label: ReactNode; value: string };
  thankYouUrl: string;
}

type GuiaCbsContent = {
  hero: HeroContent;
  inside: PointsContent;
  trust: PointsContent;
  audience: AudienceContent;
  form: FormContent;
  faq: FaqContent;
  footer: FooterContent;
};

export const guiaCbsContent: GuiaCbsContent = {
  hero: {
    badge: "Guia gratuito · atualizado em 10/12/2026",
    title: (
      <>
        CBS nos contratos <em>da prefeitura</em>
      </>
    ),
    subtitle:
      "O que fazer com cada contrato, ata e licitação a partir de 1º de janeiro, quando a CBS substitui o PIS e a Cofins. Para quem cuida de compras, contratos, fiscalização, jurídico e controle interno.",
    bullets: [
      "Atualizado com o Acórdão TCU 3.290/2026 e a alíquota aprovada pelo Senado",
      "Roteiro de reequilíbrio, exemplos de cálculo e 7 modelos prontos",
      "Bônus: planilha que calcula o novo preço do contrato",
    ],
    cta: { href: "#inscricao", label: "Quero o guia grátis" },
    cover: {
      src: `/${SLUG}/capa-guia.webp`,
      alt: "Capa do guia CBS nos contratos da prefeitura",
      width: 720,
      height: 1019,
    },
    logoSrc: `/${SLUG}/logo-unyflex.png`,
    logoAlt: "Unyflex",
  },

  inside: {
    id: "o-que-tem",
    eyebrow: "O que tem no guia",
    title: "Tudo o que a sua equipe precisa decidir até março",
    lead: "24 páginas práticas, com a lei, o TCU e a PGFN traduzidos para o dia a dia da prefeitura.",
    tone: "white",
    numbered: true,
    items: [
      {
        title: "Quem tem direito a quê",
        text: "A regra que vale para cada contrato, conforme a data da proposta: LC 214 ou art. 134 da Lei 14.133.",
      },
      {
        title: "Roteiro do reequilíbrio",
        text: "10 passos para analisar o pedido da empresa em até 90 dias, com a lista de documentos e os 8 erros mais comuns.",
      },
      {
        title: "Revisão de ofício",
        text: "Quando a lei obriga a reduzir o preço, como priorizar a carteira e como notificar a empresa.",
      },
      {
        title: "Exemplos de cálculo",
        text: "Limpeza, TI, material e Simples, com a CBS de 2027 (cerca de 6,3% nas compras do município).",
      },
      {
        title: "7 modelos prontos",
        text: "Cláusula de edital e de contrato, ofício, roteiro de parecer, termo aditivo e estrutura de decreto municipal.",
      },
      {
        title: "Checklists e perguntas",
        text: "Um checklist para cada setor e 20 perguntas frequentes. E a planilha de cálculo de bônus.",
      },
    ],
  },

  trust: {
    id: "fontes",
    eyebrow: "Base do guia",
    title: "Nada de opinião solta: fonte em cada página",
    tone: "navy",
    items: [
      { title: "Lei", text: "LC 214/2025 (com a LC 227/2026), EC 132/2023 e Lei 14.133/2021." },
      { title: "Controle", text: "Acórdão TCU 3.290/2026-Plenário, de 02/12/2026." },
      { title: "União", text: "Parecer PGFN/MF 46/2026 e guias da SEGES de novembro de 2026." },
      { title: "Municípios", text: "Nota técnica da Abrasf sobre as compras governamentais." },
    ],
  },

  audience: {
    eyebrow: "Para quem é",
    title: "Para quem vai lidar com os contratos em 2027",
    items: [
      "Compras e licitações",
      "Gestão de contratos",
      "Fiscais de contrato",
      "Procuradoria e jurídico",
      "Controle interno",
      "Finanças e tesouraria",
    ],
  },

  form: {
    eyebrow: "Guia gratuito",
    title: "Receba o guia e a planilha agora.",
    lead: "Preencha e baixe na hora. Também mandamos o link por e-mail.",
    formId: "lp-guia-cbs",
    produto: SLUG,
    paginaOrigem: SLUG,
    campaignFallback: SLUG,
    orgaoPlaceholder: "Prefeitura, Câmara...",
    // Mesmos valores do campo "setor" proposto para a lista 7 do E-goi.
    setores: [
      "Compras e licitações",
      "Contratos e fiscalização",
      "Jurídico / procuradoria",
      "Controle interno",
      "Finanças, contabilidade e tesouraria",
      "Tributação",
      "Gestão / gabinete",
      "Outro",
    ],
    servidor: {
      label: "Você trabalha em prefeitura, câmara ou outro órgão público?",
      naoMessage: "Este guia foi feito para servidores públicos, mas pode baixar à vontade:",
    },
    submitLabel: "Quero o guia grátis",
    consent: {
      label: (
        <>
          Ao enviar, você autoriza a Unyflex a entrar em contato sobre este material e outras
          capacitações por e-mail, WhatsApp e telefone, conforme a{" "}
          <a href="https://unyflex.com.br/lgpd" target="_blank" rel="noopener noreferrer">
            política de privacidade
          </a>
          . Você pode sair quando quiser.
        </>
      ),
      value: "aviso-v2",
    },
    thankYouUrl: `/${SLUG}/obrigado`,
  },

  faq: {
    eyebrow: "Dúvidas",
    title: "Perguntas frequentes",
    items: [
      {
        q: "O guia é gratuito mesmo?",
        a: "Sim. Você preenche o formulário e baixa o PDF e a planilha na hora.",
      },
      {
        q: "Serve para câmara, autarquia e fundação?",
        a: "Serve. O redutor da CBS e as regras de reequilíbrio valem para a administração direta, autarquias e fundações públicas, inclusive câmaras municipais.",
      },
      {
        q: "E se a alíquota mudar?",
        a: "O guia marca o que ainda depende de publicação. Quem baixar recebe a versão atualizada por e-mail.",
      },
      {
        q: "Substitui o parecer do meu órgão?",
        a: "Não. É material informativo para orientar a equipe. Cada caso deve passar pela análise jurídica, contábil e técnica do órgão.",
      },
    ],
  },

  footer: {
    logoSrc: `/${SLUG}/logo-escura.png`,
    logoAlt: "Unyflex",
    partners: [{ src: `/${SLUG}/faculdade-unypublica.png`, alt: "Faculdade Unypública" }],
    legal: [{ href: "https://unyflex.com.br/lgpd", label: "Política de privacidade" }],
    social: [
      { kind: "linkedin", href: "https://linkedin.com/company/unyflex" },
      { kind: "instagram", href: "https://instagram.com/unyflex" },
      { kind: "youtube", href: "https://youtube.com/@unyflex" },
    ],
    copyright: "© Unyflex 2026",
    company: FOOTER_COMPANY,
  },
};
