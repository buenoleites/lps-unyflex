import type { ReactNode } from "react";
import { FOOTER_COMPANY } from "@/lib/lp/empresa";

/* TODA a copy e todos os paths de imagem desta LP vivem aqui.

   Imersão Executiva — capacitação in company, 100% ao vivo, 22 horas,
   turma exclusiva do órgão (1 CNPJ). Rota /imersao-executiva.
   O Paulo faz o deploy.

   LAYOUT (08/12/2026): o da /licitaexpo-2027 v2 — componentes próprios desta
   rota (Hero, Sections, Speakers, Investment, Form, Footer, parts), copiados
   dos de app/licitaexpo-2027 e adaptados; CSS em theme.css, cópia do da
   /licitaexpo-2027 (prefixo lx27-, escopo .lx27) mais um bloco final só da
   Imersão. Nada de components/lp3.

   FONTES (nada aqui é de autoria do agente, salvo o marcado AGENTE):
   1. Página institucional do Paulo, lida em 02/12/2026:
      https://unyflex.com.br/imersao-executiva — todo o texto, na ordem e com a
      redação da página: hero, "Por que agora", "O que é", os quatro momentos,
      as três trilhas, "Na prática", "O que o órgão recebe", corpo docente,
      investimento, "Para quem é", perguntas frequentes e a chamada final.
   2. Gustavo, 02/12/2026: formulário igual ao das outras LPs, POST no
      lp-leads-unyflex com produto = "imersao-executiva", repassando as UTMs.
   3. Certificado: texto padrão de 03/11/2026, "Certificado emitido pela
      Faculdade Unypública, instituição credenciada pelo MEC", em todos os
      lugares (pedido de 08/12/2026).
   4. Consentimento (aviso-v2), rodapé e o título "Quem ensina" dos
      professores: a base das outras LPs.
   5. (08/12/2026) O campo "Plano de interesse" saiu do formulário.
   6. 03/12/2026: "100% ao vivo" no lugar de "100% online e ao vivo" (regra do
      Bruno, já nos anúncios), inclusive na pergunta "É 100% ao vivo?". A
      palavra "online" não aparece na página (reafirmado em 08/12).
      Uma foto do Drive ("FOTOS AGOSTO 4"), só da professora, sem plateia:
      foto de sala cheia sugere curso presencial (Gustavo).
   7. 08/12/2026: fotos reais dos 4 professores (recorte 4:5 no rosto e
      tronco, WebP até 800 px; a do Willian veio com 540×960 e não foi
      ampliada). Alt "Nome, professor(a) da Imersão Executiva". Bio segue
      pendente.
   8. 08/12/2026 (pedido do layout novo):
      - logo oficial da Imersão (SVG do Gustavo, sem alteração): a versão de
        fundo escuro no topo, no lugar da logo do LicitaExpo; a logo Unyflex
        fica na barra do topo e no rodapé, como na /licitaexpo-2027 (Gustavo
        decidiu manter as duas, mesmo com o UNYFLEX dentro do lockup). A
        versão de fundo claro fica em public/ para uso: o único fundo claro
        com logo, o rodapé, é ciano, onde a metade ciano do símbolo some;
        ali vai o nome em texto, como o "LicitaExpo".
      - topo: sem "e da nova jornada" no subtítulo e sem 6x1/escala; selo
        "15% de desconto com empenho ainda em 2026" junto do botão. O bloco
        da jornada continua em "Por que agora".
      - formulário: sem Município e sem Plano de interesse (ver Form.tsx).
      - a foto da professora vai para o topo (WebP); a legenda dela vai junto.

   9. 09/12/2026 (Gustavo, revisão da LP):
      - topo: foto de turma em sala no lugar da professora (galeria 2026 do
        site, unyflex.com.br/galeria/2026, álbum 470); chamada com o gancho do
        AD4 ("Quem do seu órgão vai conferir...") e o público nomeado no
        subtítulo.
      - mais fotos: faixa "Nossas turmas" com 4 fotos da galeria 2026
        (álbuns 470, 482 e 483). Uso de imagem coberto pelo contrato dos
        alunos.
      - seção nova "Por que a Imersão": o que um curso aberto não entrega
        (estudo de concorrentes de 09/12: 9+ anunciantes de reforma
        tributária nos contratos; nenhum nome de concorrente na página).
      - professores: cargo e bio resumidos do "Currículo completo" de
        unyflex.com.br/professores (lido em 09/12).
      - preço por servidor (pedido do Bruno): POR_SERVIDOR, valor confirmado
        pelo Gustavo.
      - "Para quem é" sem a numeração 01, 02...

   Ficaram de fora (a página não tem): datas fixas e bios dos professores.
   Duas frases da página não cabem nos blocos e saíram: "A hora de preparar a
   equipe é antes de os pedidos de reequilíbrio começarem a chegar." e "Os
   pedidos de reequilíbrio vão chegar em 2027. A pergunta é se a sua equipe
   vai estar preparada para analisar — ou se vai aceitar o valor que a
   empresa pedir."

   02/12/2026 (Gustavo): a chave imersao-executiva está no n8n (ie6 e solução
   5334698264, nas duas versões).

   PENDENTE (sem fonte; NÃO inventar). Enquanto a lista não estiver vazia, o
   build de produção FALHA de propósito. Para ver a página: npm run dev, ou
   IMERSAO_PREVIEW=1 npm run build (esse out/ não pode ser publicado). */

export const PENDENTE: string[] = [];

export const SLUG = "imersao-executiva";
export const TITULO = "Imersão Executiva";
export const DESCRICAO =
  "Para prefeituras, câmaras e autarquias: em 22 h ao vivo, até 10 servidores do seu órgão revisam com os professores os contratos vigentes e saem com os modelos prontos para os pedidos de reequilíbrio da reforma tributária.";

// `typeof window`: este módulo também vai para o bundle do navegador, onde a
// variável de preview não existe.
if (
  typeof window === "undefined" &&
  PENDENTE.length > 0 &&
  process.env.IMERSAO_PREVIEW !== "1" &&
  process.env.NODE_ENV === "production"
) {
  throw new Error(
    `app/${SLUG}/content.tsx tem ${PENDENTE.length} itens PENDENTES (sem fonte). Preencha e esvazie PENDENTE, ou use IMERSAO_PREVIEW=1 só para pré-visualizar.\n- ${PENDENTE.join("\n- ")}`,
  );
}

/* ---------- tipos (só desta rota) ---------- */

export interface HeroContent {
  badge: string;
  /** Nome do produto: alt da logo. */
  name: string;
  logoSrc: string;
  /** Chamada principal (h1). */
  dates: string;
  place: string;
  subtitle: string;
  /** Selo logo abaixo do subtítulo, junto do botão. */
  offer: string;
  facts: string[];
  photo: { src: string; alt: string; caption: string };
  ctaPrimary: { href: string; label: string };
  ctaSecondary: { href: string; label: string };
}

export interface PointsContent {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  tone: "white" | "paper" | "navy";
  /** Lista numerada (01, 02…) ou só com título. */
  numbered?: boolean;
  items: { title?: string; text: string }[];
}

export interface AboutContent {
  eyebrow: string;
  title: string;
  paragraphs: string[];
}

export interface MomentsContent {
  eyebrow: string;
  title: string;
  lead: string;
  /** `result` = carga horária do momento ("2h"). */
  items: { title: string; result: string; topics: string[] }[];
}

export interface SpeakersContent {
  eyebrow: string;
  title: string;
  /** `photoWidth` = largura do arquivo: o retrato nunca passa dela (a foto
   *  do Willian tem 389 px e não é ampliada). */
  items: {
    name: string;
    /** Cargo atual, uma linha. */
    role: string;
    photoSrc: string;
    photoAlt: string;
    photoWidth: number;
    bio: string;
  }[];
}

export interface InvestmentContent {
  eyebrow: string;
  title: string;
  plan: { name: string; price: string; sub: string };
  note: string;
  cta: { href: string; label: string };
}

export interface GalleryContent {
  eyebrow: string;
  title: string;
  lead: string;
  items: { src: string; alt: string; width: number; height: number }[];
}

export interface AudienceContent {
  eyebrow: string;
  title: string;
  items: string[];
}

export interface FaqContent {
  eyebrow: string;
  title: string;
  items: { q: string; a: string }[];
}

export interface FormContent {
  eyebrow: string;
  title: string;
  formId: string;
  produto: string;
  paginaOrigem: string;
  campaignFallback: string;
  orgaoPlaceholder: string;
  /** Filtro de servidor: rótulo do Sim/Não e mensagem para o "Não". */
  servidor: { label: string; naoMessage: string };
  submitLabel: string;
  consent: { label: ReactNode; value: string; mode: "notice" };
  thankYou: { url: string; withPii: false };
}

export interface FooterContent {
  logoSrc: string;
  logoAlt: string;
  partners: { src: string; alt: string }[];
  legal: { href: string; label: string }[];
  social: { kind: "linkedin" | "instagram" | "youtube"; href: string }[];
  copyright: string;
  company: typeof FOOTER_COMPANY;
}

type ImersaoExecutivaContent = {
  nav: { logoSrc: string; logoAlt: string };
  hero: HeroContent;
  problem: PointsContent;
  about: AboutContent;
  why: PointsContent;
  gallery: GalleryContent;
  modules: MomentsContent;
  procurement: PointsContent;
  highlight: PointsContent;
  outcomes: PointsContent;
  speakers: SpeakersContent;
  plans: InvestmentContent;
  audience: AudienceContent;
  form: FormContent;
  faq: FaqContent;
  footer: FooterContent;
  stickyCta: { priceAnchor: string; sub: string; label: string; href: string };
};

/* ---------- textos ---------- */

const CTA = "Solicitar proposta";
const CERTIFICADO = "Ensino de Extensão Universitária · Certificado da Faculdade Unypública, credenciada pelo MEC";
const PLANO = "Turma com até 10 participantes";
const PRECO = "R$ 14.990,00";
/** Preço por servidor numa turma cheia (10). Pedido do Bruno, 09/12/2026;
 *  valor confirmado pelo Gustavo. */
const POR_SERVIDOR = "R$ 1.499";
const DESCONTO = "15% de desconto com empenho ainda em 2026";
const PAGAMENTO_BASE =
  "Por empenho, à vista em até 30 dias após a emissão da nota, emitida pela UNYFLEX - UNYGOV.";
const PAGAMENTO = `${PAGAMENTO_BASE} Com empenho ainda em 2026, há 15% de desconto.`;

/* Virada de ano sem deploy (Gustavo, 14/12/2026): a partir deste instante o
   desconto sai do topo, do investimento e do FAQ (conteudoNaData, no fim do
   arquivo). */
export const FIM_DO_DESCONTO = "2027-01-01T00:00:00-03:00";
const SELO_SEM_DESCONTO = "Turma do seu órgão nas datas que a equipe puder";

export const imersaoExecutivaContent: ImersaoExecutivaContent = {
  nav: {
    logoSrc: `/${SLUG}/logo-unyflex.png`, // o mesmo da /licitaexpo-2027
    logoAlt: "Unyflex",
  },

  hero: {
    badge: "Reforma tributária · CBS em 2027",
    name: TITULO,
    logoSrc: `/${SLUG}/logo-imersao-fundo-escuro.svg`,
    dates: "Quem do seu órgão vai conferir os pedidos de reequilíbrio da CBS?",
    place: "100% ao vivo",
    subtitle: DESCRICAO,
    offer: DESCONTO,
    facts: [
      "Turma exclusiva · até 10 servidores · 100% ao vivo",
      `22 horas · ${CERTIFICADO}`,
      `${POR_SERVIDOR} por servidor`,
    ],
    photo: {
      src: `/${SLUG}/fotos/turma-em-aula.webp`,
      alt: "Professor apresenta para uma turma de servidores sentados às mesas",
      // Sem legenda: na faixa de baixo do topo ela colidia com os selos.
      caption: "",
    },
    ctaPrimary: { href: "#inscricao", label: CTA },
    ctaSecondary: { href: "#investimento", label: "Ver investimento" },
  },

  problem: {
    id: "por-que-agora",
    eyebrow: "Por que agora",
    title: "Duas mudanças já aprovadas mexem nos contratos do seu órgão",
    tone: "white",
    numbered: true,
    items: [
      {
        title: "Reforma tributária: a CBS entra em vigor em 2027",
        text: "A LC 214/2025 garante o reequilíbrio dos contratos quando a carga tributária muda. Os pedidos devem chegar em onda já na virada do ano — e vale para os dois lados: quando a carga cai, o contrato pode ficar mais barato.",
      },
      {
        title: "Jornada de trabalho: fim da escala 6x1",
        text: "A EC 141/2026, promulgada em 16/10/2026, instituiu a escala 5x2. As prestadoras de serviço ao poder público têm 12 meses para se adequar — e contratos de limpeza, vigilância e portaria vão mudar de custo.",
      },
    ],
  },

  about: {
    eyebrow: "O que é",
    title: "Uma capacitação in company com consultoria aplicada aos seus contratos",
    paragraphs: [
      "Não é curso aberto sobre a regra geral. Os professores trabalham os contratos vigentes do próprio órgão e a equipe sai com planilhas revisadas e modelos prontos. Turma exclusiva, nas suas datas e horários.",
    ],
  },

  why: {
    id: "por-que",
    eyebrow: "Por que a Imersão",
    title: "O que um curso aberto não entrega",
    tone: "white",
    items: [
      {
        title: "Os contratos do seu órgão na mesa",
        text: "Nada de caso genérico: os professores analisam com a equipe as planilhas e os contratos vigentes do próprio órgão.",
      },
      {
        title: "Professores que vivem o setor público",
        text: "Procurador-chefe da PGE-PR, auditor fiscal de tributos da Prefeitura de Curitiba, analista de finanças e parecerista em licitações.",
      },
      {
        title: "Todas as áreas na mesma turma",
        text: "Governança, Finanças e Contratações aprendem juntas, porque o pedido de reequilíbrio passa pelas três.",
      },
      {
        title: `${POR_SERVIDOR} por servidor`,
        text: `Turma de até 10 servidores por ${PRECO}, com 22 horas e 90 dias de apoio. ${CERTIFICADO}.`,
      },
    ],
  },

  gallery: {
    eyebrow: "Nossas turmas",
    title: "Servidores em sala, com professores do setor público",
    lead: "Turmas da Unyflex em 2026.",
    items: [
      {
        src: `/${SLUG}/fotos/servidores-atentos.webp`,
        alt: "Servidoras acompanham a aula sentadas às mesas",
        width: 1000,
        height: 750,
      },
      {
        src: `/${SLUG}/fotos/professor-em-sala.webp`,
        alt: "Professor apresenta gráfico na tela para a turma",
        width: 1000,
        height: 750,
      },
      {
        src: `/${SLUG}/fotos/turma-mesa.webp`,
        alt: "Turma pequena em mesa em U, com o professor de pé",
        width: 1000,
        height: 567,
      },
      {
        src: `/${SLUG}/fotos/turma-reunida.webp`,
        alt: "Turma reunida em frente à tela ao fim da aula",
        width: 1000,
        height: 750,
      },
    ],
  },

  modules: {
    eyebrow: "Como funciona",
    title: "Os quatro momentos da jornada",
    lead: `Carga horária total por participante: 22 horas. ${CERTIFICADO}.`,
    items: [
      {
        title: "Conhecer",
        result: "2h",
        topics: ["Encontro ao vivo com todas as áreas. Pode ser presencial na Unyflex, em Curitiba, se o órgão preferir."],
      },
      {
        title: "Diagnosticar",
        result: "9h",
        topics: ["O professor analisa ao vivo os contratos e as planilhas do órgão."],
      },
      {
        title: "Lapidar",
        result: "9h",
        topics: ["Uma oficina prática de 3h por trilha: Governança, Finanças e Contratações."],
      },
      {
        title: "Aplicar",
        result: "2h",
        topics: ["Aplicação dos instrumentos e início do apoio pós-curso."],
      },
    ],
  },

  procurement: {
    id: "trilhas",
    eyebrow: "Quem colocar na turma",
    title: "Três trilhas, uma turma só do órgão",
    tone: "white",
    numbered: true,
    items: [
      {
        title: "Governança e conformidade",
        text: "Secretário de Administração, Jurídico e Controle Interno.",
      },
      {
        title: "Finanças, orçamento e contabilidade",
        text: "Secretário de Finanças ou Fazenda, Diretor de Tributos, contador e tesoureiro.",
      },
      {
        title: "Contratações e fiscalização",
        text: "Gestores e fiscais de contratos, Compras e Licitações.",
      },
    ],
  },

  highlight: {
    id: "na-pratica",
    eyebrow: "Na prática",
    title: "Um contrato de limpeza terceirizada",
    lead: "Um pedido de reequilíbrio passa por várias áreas — e todas precisam falar a mesma língua.",
    tone: "paper",
    numbered: true,
    items: [
      { text: "A Fiscalização reúne as informações sobre escalas e execução do serviço." },
      { text: "Finanças e Contabilidade conferem os efeitos na planilha de custos." },
      { text: "O Jurídico e o Controle Interno avaliam a documentação e a instrução do pedido." },
      {
        text: "Na oficina, as áreas trabalham juntas os instrumentos que vão orientar a análise e o encaminhamento do caso.",
      },
    ],
  },

  outcomes: {
    id: "o-que-recebe",
    eyebrow: "O que está incluso",
    title: "O que o órgão recebe",
    tone: "navy",
    items: [
      { title: "Certificado único de 22h", text: `${CERTIFICADO}.` },
      { title: "Aulas gravadas", text: "Pelo Google Meet, com 1 ano de acesso." },
      { title: "Materiais em Word, Excel e PDF", text: "Checklists, protocolos e modelos de fiscalização." },
      { title: "90 dias de apoio", text: "Por WhatsApp e e-mail, para dúvidas na aplicação." },
      { title: "Turma exclusiva, nas suas datas", text: "1 CNPJ por turma; horários escolhidos pelo órgão." },
      { title: "Consultoria aplicada", text: "Diagnóstico dos contratos e planilhas do próprio órgão." },
    ],
  },

  /* Corpo docente: fotos de 08/12 (FONTES item 7) em
     /imersao-executiva/professores/<nome>.webp, 4:5. Cargo e bio (09/12):
     resumo do "Currículo completo" de cada um em unyflex.com.br/professores. */
  speakers: {
    eyebrow: "Corpo docente",
    title: "Quem ensina",
    items: [
      {
        name: "Marcos Vinícius Henrique",
        role: "Analista de Finanças da Fundação de Ação Social de Curitiba",
        photoSrc: `/${SLUG}/professores/marcos-vinicius-henrique.webp`,
        photoWidth: 800,
        photoAlt: "Marcos Vinícius Henrique, professor da Imersão Executiva",
        bio: "Mestre em Desenvolvimento Econômico pela UFPR e especialista em Licitações e Contratos. Atua em contratos e orçamento, com ampla experiência em fiscalização de contratos e capacitação de servidores.",
      },
      {
        name: "Willian Batista de Oliveira",
        role: "Auditor Fiscal de Tributos Municipais na Prefeitura de Curitiba",
        photoSrc: `/${SLUG}/professores/willian-batista-de-oliveira.webp`,
        photoWidth: 389,
        photoAlt: "Willian Batista de Oliveira, professor da Imersão Executiva",
        bio: "Gerente de Fiscalização do Departamento de Rendas Mobiliárias (ISS), membro do Conselho Municipal de Contribuintes e suplente na Câmara Técnica Permanente da ABRASF.",
      },
      {
        name: "Rafael Costa Santos",
        role: "Procurador-Chefe na Procuradoria-Geral do Estado do Paraná",
        photoSrc: `/${SLUG}/professores/rafael-costa-santos.webp`,
        photoWidth: 800,
        photoAlt: "Rafael Costa Santos, professor da Imersão Executiva",
        bio: "Chefia a Procuradoria Consultiva de Obras e Serviços de Engenharia. Doutorando e Mestre em Direito pela UFPR, presidiu os grupos que elaboraram o regulamento paranaense da Lei 14.133/2021 para obras e serviços de engenharia.",
      },
      {
        name: "Gabriela Lira",
        role: "Consultora jurídica e parecerista",
        photoSrc: `/${SLUG}/professores/gabriela-lira.webp`,
        photoWidth: 800,
        photoAlt: "Gabriela Lira, professora da Imersão Executiva",
        bio: "Mestre em Governança e Planejamento Público pela UTFPR e especialista em Direito Constitucional e Tributário, com experiência em licitações, contratos e como Procuradora do Estado do Acre.",
      },
    ],
  },

  plans: {
    eyebrow: "Investimento",
    title: `${POR_SERVIDOR} por servidor, numa turma só do seu órgão`,
    plan: { name: PLANO, price: PRECO, sub: `1 CNPJ por turma · ${POR_SERVIDOR} por servidor` },
    note: PAGAMENTO,
    cta: { href: "#inscricao", label: CTA },
  },

  audience: {
    eyebrow: "Para quem é",
    title: "Qualquer órgão com contratos vigentes",
    items: [
      "Prefeituras",
      "Câmaras municipais",
      "Autarquias",
      "Fundos municipais com CNPJ próprio",
      "Consórcios intermunicipais",
      "Institutos de previdência",
    ],
  },

  form: {
    eyebrow: "Turma exclusiva do seu órgão",
    title: "Traga os contratos do seu órgão para uma imersão exclusiva.",
    formId: "lp-imersao-executiva",
    produto: SLUG,
    paginaOrigem: SLUG,
    campaignFallback: SLUG,
    orgaoPlaceholder: "Prefeitura, Câmara...", // o da /licitaexpo-2027
    servidor: {
      label: "Você trabalha em prefeitura, câmara ou outro órgão público?",
      naoMessage: "Esta proposta é para órgãos públicos. Obrigado pelo interesse!",
    },
    submitLabel: CTA,
    consent: {
      label: (
        <>
          Ao enviar, você autoriza a Unyflex a entrar em contato sobre este curso e outras
          capacitações por WhatsApp, telefone e e-mail, conforme a{" "}
          <a href="https://unyflex.com.br/lgpd" target="_blank" rel="noopener noreferrer">
            política de privacidade
          </a>
          . Você pode sair quando quiser.
        </>
      ),
      value: "aviso-v2",
      mode: "notice",
    },
    thankYou: { url: "/obrigado", withPii: false },
  },

  faq: {
    eyebrow: "Dúvidas",
    title: "Perguntas frequentes",
    items: [
      {
        q: "É curso ou consultoria?",
        a: `É uma capacitação in company com consultoria aplicada aos contratos do próprio órgão, com certificado de 22h. ${CERTIFICADO}. Os professores trabalham os seus contratos e planilhas — não a regra geral.`,
      },
      {
        q: "Precisa de quantos participantes?",
        a: "Não há mínimo. O valor de turma cobre até 10 participantes; a partir do 11º, R$ 500,00 por pessoa. A mesma pessoa pode participar de mais de uma trilha, e uma turma só de Finanças já é válida.",
      },
      {
        q: "Quando começa e quanto dura?",
        a: "Começa a partir de 1 semana após o fechamento, nas datas e horários que o órgão escolher — tudo em uma semana ou um encontro por semana, em até cerca de um mês e meio. São 22 horas no total.",
      },
      { q: "Como funciona o pagamento?", a: PAGAMENTO },
      {
        q: "E a modalidade de contratação?",
        a: "Quem decide é o órgão. Se precisar de documentos para inexigibilidade, o atestado de capacidade técnica, os currículos dos docentes e o kit de habilitação já estão prontos.",
      },
      {
        q: "É 100% ao vivo?",
        a: "Sim, pelo Google Meet e ao vivo, com tudo gravado e 1 ano de acesso. O encontro de abertura pode ser presencial na Unyflex, em Curitiba, se o órgão preferir.",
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

  // Barra fixa: o preço por servidor (pedido do Bruno, 09/12) e a turma.
  stickyCta: {
    priceAnchor: `${POR_SERVIDOR} por servidor`,
    sub: `Turma de até 10: ${PRECO}`,
    label: CTA,
    href: "#inscricao",
  },
};

/** O conteúdo na data do visitante: com ou sem o desconto de 2026, e o ano do
 *  rodapé. */
export function conteudoNaData(comDesconto: boolean, ano: number): ImersaoExecutivaContent {
  const c = imersaoExecutivaContent;
  const footer = { ...c.footer, copyright: `© Unyflex ${ano}` };
  if (comDesconto) return { ...c, footer };
  return {
    ...c,
    footer,
    hero: { ...c.hero, offer: SELO_SEM_DESCONTO },
    plans: { ...c.plans, note: PAGAMENTO_BASE },
    faq: { ...c.faq, items: c.faq.items.map((it) => (it.a === PAGAMENTO ? { ...it, a: PAGAMENTO_BASE } : it)) },
  };
}
