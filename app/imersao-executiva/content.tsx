import type { Lp3Content } from "@/components/lp3/types";
import { FOOTER_COMPANY } from "@/lib/lp/empresa";

/* TODA a copy e todos os paths de imagem desta LP vivem aqui — os componentes
   do template (components/lp3/) não têm texto próprio.

   Imersão Executiva — capacitação in company, 100% ao vivo, 22 horas,
   turma exclusiva do órgão (1 CNPJ). Rota /imersao-executiva, template lp3.
   O Paulo faz o deploy.

   FONTES (nada aqui é de autoria do agente, salvo o marcado AGENTE):
   1. Página institucional do Paulo, lida em 02/12/2026:
      https://unyflex.com.br/imersao-executiva — todo o texto, na ordem e com a
      redação da página: hero, "Por que agora", "O que é", os quatro momentos,
      as três trilhas, "Na prática", "O que o órgão recebe", corpo docente,
      investimento, "Para quem é", perguntas frequentes e a chamada final.
   2. Gustavo, 02/12/2026: formulário igual ao das outras LPs, POST no
      lp-leads-unyflex com produto = "imersao-executiva", repassando as UTMs.
   3. Certificado: a página diz "instituição certificada pelo MEC"; aqui vai
      "credenciada", pela correção de 03/11/2026 que vale para todas as peças.
      Pela mesma regra (reafirmada em 03/12/2026), a linha de fatos do hero diz
      "certificado de instituição credenciada pelo MEC".
   4. Consentimento (aviso-v1), rodapé e o título "Quem ensina" dos
      professores: a base lp3 das outras LPs.
   5. AGENTE: "Turma com até 10 participantes" como opção do campo "Plano de
      interesse" (o template exige uma lista; é o nome do único plano da
      página).
   6. 03/12/2026: "100% ao vivo" no lugar de "100% online e ao vivo" (regra do
      Bruno, já nos anúncios), inclusive na pergunta "É 100% ao vivo?".
      Uma foto do Drive ("FOTOS AGOSTO 4"), só da professora, sem plateia:
      foto de sala cheia sugere curso presencial (Gustavo). Os cards dos
      professores mostram as iniciais até o Paulo mandar foto e bio.
   7. 08/12/2026: fotos reais dos 4 professores nos cards (recorte 4:5 no rosto
      e tronco, WebP até 800 px; a do Willian veio com 540×960 e não foi
      ampliada). Alt "Nome, professor(a) da Imersão Executiva". Bio segue
      pendente.

   Ficaram de fora (a página não tem): datas fixas, bios e fotos dos
   professores. Duas frases da página não cabem nos blocos do lp3 e saíram:
   "A hora de preparar a equipe é antes de os pedidos de reequilíbrio começarem
   a chegar." e "Os pedidos de reequilíbrio vão chegar em 2027. A pergunta é se
   a sua equipe vai estar preparada para analisar — ou se vai aceitar o valor
   que a empresa pedir."

   02/12/2026 (Gustavo): a chave imersao-executiva está no n8n (ie6 e solução
   5334698264, nas duas versões); o hero fica com fundo escuro, sem foto, para
   não travar a publicação (o .lp3-hero__media está escondido em theme.css).
   PENDENTE esvaziado.

   PENDENTE (sem fonte; NÃO inventar). Enquanto a lista não estiver vazia, o
   build de produção FALHA de propósito. Para ver a página: npm run dev, ou
   IMERSAO_PREVIEW=1 npm run build (esse out/ não pode ser publicado). */

export const PENDENTE: string[] = [];

export const SLUG = "imersao-executiva";
export const TITULO = "Imersão Executiva";
export const DESCRICAO =
  "Uma turma exclusiva do seu órgão. Em 22h ao vivo, sua equipe revisa os contratos vigentes e sai com os modelos prontos para os pedidos de reequilíbrio da reforma tributária e da nova jornada.";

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

const CTA = "Solicitar proposta";
const CERTIFICADO_22H = "22 horas · certificado único de instituição credenciada pelo MEC";
const PLANO = "Turma com até 10 participantes";
const PAGAMENTO =
  "Por empenho, à vista em até 30 dias após a emissão da nota, emitida pela UNYFLEX - UNYGOV. Com empenho ainda em 2026, há 15% de desconto.";

export const imersaoExecutivaContent: Lp3Content = {
  nav: {
    logoSrc: "/logo.png",
    logoAlt: "Unyflex",
    cta: { href: "#inscricao", label: CTA },
  },

  hero: {
    badge: "Reforma tributária · CBS em 2027",
    title: TITULO,
    subtitle: DESCRICAO,
    dates: "Turma exclusiva, nas suas datas",
    place: "100% ao vivo",
    facts: [
      "In company · 100% ao vivo",
      "22 horas · certificado de instituição credenciada pelo MEC",
      "Turma exclusiva · 1 CNPJ",
    ],
    bgSrc: "", // sem foto: fundo escuro (Gustavo, 02/12)
    bgAlt: "",
    ctaPrimary: { href: "#inscricao", label: CTA },
    ctaSecondary: { href: "#planos", label: "Ver investimento" },
  },

  problem: {
    id: "por-que-agora",
    eyebrow: "Por que agora",
    title: "Duas mudanças já aprovadas mexem nos contratos do seu órgão",
    tone: "elevated",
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
    photo: {
      src: `/${SLUG}/fotos/professora.jpg`,
      alt: "Professora falando durante uma aula",
      width: 1200,
      height: 800,
      caption: "Gabriela Lira, professora da Imersão",
    },
  },

  modules: {
    eyebrow: "Como funciona",
    title: "Os quatro momentos da jornada",
    lead: `Carga horária total por participante: ${CERTIFICADO_22H}.`,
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
    tone: "paper",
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
    eyebrow: "Na prática",
    title: "Um contrato de limpeza terceirizada",
    lead: "Um pedido de reequilíbrio passa por várias áreas — e todas precisam falar a mesma língua.",
    items: [
      "A Fiscalização reúne as informações sobre escalas e execução do serviço.",
      "Finanças e Contabilidade conferem os efeitos na planilha de custos.",
      "O Jurídico e o Controle Interno avaliam a documentação e a instrução do pedido.",
      "Na oficina, as áreas trabalham juntas os instrumentos que vão orientar a análise e o encaminhamento do caso.",
    ],
  },

  outcomes: {
    id: "o-que-recebe",
    eyebrow: "O que está incluso",
    title: "O que o órgão recebe",
    tone: "dark",
    items: [
      { title: "Certificado único de 22h", text: "De instituição credenciada pelo MEC." },
      { title: "Aulas gravadas", text: "Pelo Google Meet, com 1 ano de acesso." },
      { title: "Materiais em Word, Excel e PDF", text: "Checklists, protocolos e modelos de fiscalização." },
      { title: "90 dias de apoio", text: "Por WhatsApp e e-mail, para dúvidas na aplicação." },
      { title: "Turma exclusiva, nas suas datas", text: "1 CNPJ por turma; horários escolhidos pelo órgão." },
      { title: "Consultoria aplicada", text: "Diagnóstico dos contratos e planilhas do próprio órgão." },
    ],
  },

  /* Corpo docente: fotos de 08/12 (FONTES item 7) em
     /imersao-executiva/professores/<nome>.webp, 4:5. A `bio` (2 linhas) segue
     vazia até o Paulo mandar. */
  speakers: {
    // Sem eyebrow, o template mostra "Professores"; "Quem ensina" é o título
    // das outras LPs lp3 (FONTES item 4).
    eyebrow: "Corpo docente",
    title: "Quem ensina",
    initialsFallback: true,
    items: [
      {
        name: "Marcos Vinícius Henrique",
        photoSrc: "/imersao-executiva/professores/marcos-vinicius-henrique.webp",
        photoAlt: "Marcos Vinícius Henrique, professor da Imersão Executiva",
        bio: "",
      },
      {
        name: "Willian Batista de Oliveira",
        photoSrc: "/imersao-executiva/professores/willian-batista-de-oliveira.webp",
        photoAlt: "Willian Batista de Oliveira, professor da Imersão Executiva",
        bio: "",
      },
      {
        name: "Rafael Costa Santos",
        photoSrc: "/imersao-executiva/professores/rafael-costa-santos.webp",
        photoAlt: "Rafael Costa Santos, professor da Imersão Executiva",
        bio: "",
      },
      {
        name: "Gabriela Lira",
        photoSrc: "/imersao-executiva/professores/gabriela-lira.webp",
        photoAlt: "Gabriela Lira, professora da Imersão Executiva",
        bio: "",
      },
    ],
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

  plans: {
    eyebrow: "Investimento",
    title: "O preço é por turma, não por pessoa",
    items: [
      {
        name: PLANO,
        price: "R$ 14.990,00",
        sub: "1 CNPJ por turma",
        features: [],
        ctaLabel: CTA,
      },
    ],
    paymentNote: PAGAMENTO,
  },

  form: {
    eyebrow: "Turma exclusiva do seu órgão",
    title: "Traga os contratos do seu órgão para uma imersão exclusiva.",
    formId: "lp-imersao-executiva",
    produto: SLUG,
    paginaOrigem: SLUG,
    campaignFallback: SLUG,
    planOptions: [PLANO],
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
        a: "É uma capacitação in company com consultoria aplicada aos contratos do próprio órgão, com certificado de 22h de instituição credenciada pelo MEC. Os professores trabalham os seus contratos e planilhas — não a regra geral.",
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
    partnersLabel: "Certificação",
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

  stickyCta: {
    priceAnchor: `${PLANO}: R$ 14.990,00`,
    label: CTA,
    href: "#inscricao",
  },
};
