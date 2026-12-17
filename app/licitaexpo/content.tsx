import type { Lp3Content } from "@/components/lp3/types";

/* TODA a copy e todos os paths de imagem desta LP vivem aqui — os componentes
   do template (components/lp3/) não têm texto próprio.

   LicitaExpo · Blindagem nas Licitações e Contratos — seminário presencial,
   Curitiba-PR, 24 a 27/11/2026 (4 dias · 20 horas). Migração da página inline
   (template antigo, app/lp.css) para o lp3 em 06/10/2026.

   FONTES (nada aqui é de autoria do agente):
   1. Grade oficial de 06/10/2026 (Gustavo): nome oficial, datas, carga horária,
      lista e ordem dos 7 professores, programação por dia/horário, texto do
      certificado, formato "presencial ou ● ao vivo" (superado
      pelo item 6).
   2. A própria LP anterior (app/licitaexpo/page.tsx até 06/10): título e
      subtítulo do topo, "Para quem", as 8 falhas (viram os tópicos da
      programação), prova social (270 inscrições / edições / 98 municípios),
      metodologia, planos e itens, bios de Everson, Rafael, Marcio e Gabriela,
      parceiros. (A bio do Igor saiu em 06/11: ele deixou o evento.)
   3. Das LPs lp3 (/comunicacao-nov26): consentimento, rodapé, link da política.
   4. Briefings do Gustavo de 08/10/2026: Edilson Liberal (painel do Dia 3 14h,
      foto); bio é o texto exato do 2º briefing. A linha de cargo é "Mestre em
      Direito Público · Especialista em Licitações e Contratos" (a pedido do
      professor, sem citar o órgão). Decisão da Gestão em 06/11: manter assim;
      TCE-PR só se a Emily confirmar autorização.
   Jarbas Renê não estava na LP anterior: a bio é a enviada pelo Gustavo em
   06/10; a instituição resume a bio. Caroline de Souza saiu (grade de 06/10).
   Texto do certificado: o exato enviado em 06/10.
   5. Briefing do Gustavo de 13/10/2026: "75 vagas" na faixa de fatos do hero e
      acima do formulário (sem "vagas limitadas", sem contador); "270 inscritos"
      vira "270 inscrições" — a base tem 229 pessoas em 5 edições, então o 271
      conta inscrições, não pessoas.
   6. Decisão do Bruno de 14/10/2026: os seminários passam a ser só presenciais.
      Sai o plano online (card e opção do formulário); toda menção a "ao vivo"
      vira "presencial em Curitiba"; a âncora da barra fixa passa ao BasicClass.
   7. Decisão da Gestão de 15/10/2026: a LicitaExpo segue a tabela de seminário.
      Basic R$ 3.300 (sem mudança), Master R$ 3.600, Premium R$ 3.900. Itens dos
      planos e "20 horas" ficam como estavam.
   8. Decisão da Gestão de 15/10/2026: o selo do MasterClass passa de "Mais
      escolhido" a "Recomendado" (não há dado de venda que sustente "mais
      escolhido").
   9. Decisão da Gestão de 06/11/2026: o LicitaExpo não tem mais preço por data; o preço
      atual continua. Saem os selos de prazo (hero e planos) e o aviso de
      reajuste; valores, planos e benefícios não mudam. */

/* Itens dos planos presenciais, na ordem da LP anterior. "6 painéis" saiu do
   primeiro item (decisão de 06/10: a grade tem 8 painéis em 7 blocos). */
const PLANO_ITENS = [
  "Acesso aos 4 dias",
  "Certificado",
  "Kit escolar exclusivo",
  "5 coffee-breaks gourmet",
  "Coquetel de networking (24/11) e jantar no Madalosso (26/11)",
  "Voucher churrascaria",
  "Assinatura Premium",
  "Semestre de graduação",
  "Mochila de couro",
  "Mentoria exclusiva",
  "Bolsa de pós-graduação",
];
const BASIC = [true, true, true, true, true, false, false, false, false, false, false];
const MASTER = [true, true, true, true, true, true, true, true, false, false, true];
const PREMIUM = [true, true, true, true, true, true, true, true, true, true, true];
function planoFeatures(inclui: boolean[]) {
  return PLANO_ITENS.map((label, i) => ({ label, included: inclui[i] }));
}

export const SLUG = "licitaexpo";
export const TITULO = "LicitaExpo";
export const SUBTITULO = "Blindagem nas Licitações e Contratos";
export const NOME_OFICIAL = `${TITULO} · ${SUBTITULO}`;
export const GANCHO = "Todo erro no processo tem um nome no papel. Geralmente é o seu.";
export const DESCRICAO =
  "Os pontos onde o certame e a execução contratual travam — pesquisa de preços, ETP, TR, edital, parecer jurídico, julgamento de propostas, prorrogação e segregação de funções — mapeados para você decidir com respaldo, não no escuro.";

export const licitaexpoContent: Lp3Content = {
  nav: {
    logoSrc: "/logo.png",
    logoAlt: "Unyflex",
    cta: { href: "#inscricao", label: "Garanta sua vaga" },
  },

  hero: {
    badge: "Inscrições abertas",
    // Nome oficial repartido: "Blindagem…" na linha de promessa (accent) e
    // "LicitaExpo" no título — o nome inteiro no h1 dava 4 linhas a 1440px
    // (regra do topo: até 2 de título, 3 de subtítulo, CTA dentro da dobra).
    // Subtítulo = o gancho da LP anterior + a frase da descrição sem a lista
    // de temas (eles estão na programação).
    promise: SUBTITULO,
    title: TITULO,
    subtitle: `${GANCHO} Os pontos onde o certame e a execução contratual travam, mapeados para você decidir com respaldo, não no escuro.`,
    dates: "24 a 27 de novembro de 2026",
    place: "Presencial em Curitiba",
    facts: ["Seminário presencial", "4 dias", "20 horas", "75 vagas", "Ensino de Extensão Universitária · Certificado da Faculdade Unypública, credenciada pelo MEC"],
    bgSrc: `/${SLUG}/hero.jpg`,
    bgAlt: "Plenário do LicitaExpo em Curitiba",
    ctaPrimary: { href: "#inscricao", label: "Garanta sua vaga" },
  },

  /* Números já publicados na LP anterior (nenhum novo). */
  proof: {
    items: [
      "Mais de 270 inscrições",
      "Edições em 2023, 2024, 2025 e 2026",
      "98 municípios do Paraná e de Santa Catarina",
    ],
  },

  audience: {
    eyebrow: "Para quem",
    title: "Feito para quem assina, decide ou fiscaliza a contratação.",
    items: [
      {
        label: "Quem conduz",
        description: "agente de contratação · pregoeiro · equipe de apoio · comissão de contratação",
      },
      {
        label: "Quem fiscaliza",
        description: "gestor e fiscal de contrato · controle interno · auditoria",
      },
      {
        label: "Quem respalda",
        description: "assessor e procurador jurídico · contador · ordenador de despesas",
      },
      {
        label: "Legislativo",
        description: "servidores e agentes de Câmaras Municipais que licitam e contratam",
      },
    ],
    note: "Se o seu nome aparece no processo, o risco é seu. Servidores das esferas municipal, estadual e federal.",
  },

  /* Programação da planilha confirmada da Emily (05/11): um item por painel, na ordem dos dias.
     `result` = dia · data · horário · professor; `topics` = a frase do card de
     falhas da LP anterior correspondente ao painel. */
  modules: {
    eyebrow: "Programação",
    title: "As falhas que mais geram apontamento — uma a uma.",
    lead: "4 dias · 20 horas · 24 a 27 de novembro de 2026",
    items: [
      {
        title: "As ciladas da execução contratual",
        result: "Dia 1 · 24/11 · 14h–15h30 · Jarbas Renê",
        topics: ["Os pontos nevrálgicos da gestão e fiscalização que mais viram responsabilização."],
      },
      {
        title: "Cesta de preços",
        result: "Dia 1 · 24/11 · 15h45–17h · Jarbas Renê",
        topics: ["Como estruturar pesquisa de preços sem sobrepreço nem inexequibilidade."],
      },
      {
        title: "Prorrogação contratual",
        result: "Dia 2 · 25/11 · 9h–12h · Gabriela Lira",
        topics: ["O que o controle exige que você demonstre."],
      },
      {
        title: "ETP, TR e edital",
        result: "Dia 2 · 25/11 · 14h–17h · Rafael Costa",
        topics: ["Elaborar com segurança técnica e jurídica."],
      },
      {
        title: "O certame é um campo minado",
        result: "Dia 3 · 26/11 · 9h–12h · Marcio Assumpção",
        topics: ["Pontos críticos, deficiências, restrições e direcionamento na fase interna e externa."],
      },
      {
        title: "Licitações e contratos sob a ótica dos Tribunais de Contas",
        result: "Dia 3 · 26/11 · 14h–17h · Edilson Liberal",
        topics: ["Fiscalização, controle e responsabilização: o que o Tribunal olha no seu processo."],
      },
      {
        title: "O poder condicionado do parecer jurídico",
        result: "Dia 4 · 27/11 · 9h–10h · Everson Biazon",
        topics: ["Onde termina a função consultiva e começa a sua responsabilidade."],
      },
      {
        title: "Nuances da excelência profissional no setor público",
        result: "Dia 4 · 27/11 · 10h–11h · Prof. Jonias Oliveira",
        topics: ["Evolua! Conquiste! Brilhe! O que diferencia o servidor que decide com segurança e cresce na carreira."],
      },
    ],
  },

  /* Metodologia da LP anterior, a frase repartida em itens. */
  highlight: {
    eyebrow: "Metodologia",
    title: "Não é aula sobre a lei. É como o Tribunal lê a sua decisão.",
    items: [
      "Exposição dialogada",
      "Análise de casos concretos",
      "Interpretação de decisões dos órgãos de controle",
      "Dinâmicas de fixação nos módulos de ETP/TR/edital e cesta de preços",
    ],
  },

  /* Ordem da grade de 06/10. Bios: as da LP anterior; Jarbas = linha da grade.
     06/11: Igor Pires saiu do evento (confirmado pela Emily) e o Prof. Jonias
     Oliveira entrou como último card. */
  speakers: {
    eyebrow: "Palestrantes",
    title: "Quem vai te ensinar já esteve onde você está.",
    items: [
      {
        name: "Jarbas Renê",
        institution: "Analista Judiciário · Contabilidade · TRT da 24ª Região",
        photoSrc: "/licitaexpo/palestrantes/jarbas-rene.jpg",
        bio: "Graduado em Ciências Contábeis pela Universidade de Santo Amaro. Analista Judiciário, especialidade Contabilidade, no Tribunal Regional do Trabalho da 24ª Região (MS).",
      },
      {
        name: "Everson da Silva Biazon",
        institution: "Procurador do Estado do Paraná",
        photoSrc: `/${SLUG}/palestrantes/everson-da-silva-biazon.jpg`,
        bio: "Procurador do Estado do Paraná, ex-Procurador-Chefe da Consultiva junto à Governadoria. Pós-graduado em Direito do Estado (UEL). Coautor de Direito Administrativo Sancionador nas Estatais. Professor de pós-graduação.",
      },
      {
        name: "Rafael Costa Santos",
        institution: "Procurador-Chefe PGE/PR",
        photoSrc: `/${SLUG}/palestrantes/rafael-costa-santos.jpg`,
        bio: "Procurador-Chefe da Procuradoria de Obras e Serviços de Engenharia da PGE/PR. Doutorando e Mestre em Direito (UFPR). Presidiu os grupos que regulamentaram a Lei 14.133/21 no Paraná. Autor pela Editora Fórum.",
      },
      {
        name: "Marcio José Assumpção",
        institution: "Tribunal de Contas do Estado do Paraná",
        photoSrc: `/${SLUG}/palestrantes/marcio-jose-assumpcao.jpg`,
        bio: "Auditor do TCE/PR. Mestre em Administração e Finanças (Universidad de Extremadura). Contador público, ex-professor da Universidade Positivo, especialista em contabilidade aplicada ao setor público e auditoria.",
      },
      {
        name: "Edilson Liberal",
        institution: "Mestre em Direito Público · Especialista em Licitações e Contratos",
        photoSrc: `/${SLUG}/palestrantes/edilson-liberal.jpg`,
        bio: "Mestre em Direito Público pela FGV-SP, bacharel em Direito, pós-graduado em Gestão Pública e especialista em licitações e contratos. Foi diretor de escola de gestão pública e supervisor de licitações e contratos.",
      },
      {
        name: "Gabriela Lira Borges",
        institution: "Consultora Jurídica e Parecerista",
        photoSrc: `/${SLUG}/palestrantes/gabriela-lira-borges.jpg`,
        bio: "Mestre em Governança e Planejamento Público (UTFPR). Ex-Procuradora do Estado do Acre e ex-consultora da Zênite. Coautora de Horizontes e Perspectivas da Lei nº 14.133/2021 (Lumen Juris).",
      },
      {
        // Prof. Jonias Oliveira (professor, pai do Bruno) — NÃO é o "jonIAs" do comercial.
        name: "Prof. Jonias Oliveira",
        institution: "Diretor e Professor da Faculdade Unypública",
        photoSrc: `/${SLUG}/palestrantes/jonias-oliveira.jpg`,
        bio: "Advogado (OAB/PR desde 1999), especialista em Direito Constitucional e em Docência no Ensino Superior. 33 anos de experiência técnica e jurídica no setor governamental, em gestão estratégica e consultoria jurídica a Executivo, Legislativo, consórcios e fundos. Professor universitário desde 2003 e no ensino de servidores públicos desde 2006, com mais de 1.600 temas de aula ministrados.",
      },
    ],
  },

  /* Planos: Basic, Master, Premium (o Online Ao Vivo saiu em 14/10, decisão do
     Bruno). Preços da tabela de seminário (Gestão, 15/10; ver FONTES item 7).
     MasterClass "Recomendado": Gestão, 15/10 (FONTES item 8). */
  plans: {
    eyebrow: "Planos",
    title: "Escolha como quer viver o LicitaExpo.",
    lead: "Todos os planos dão acesso aos 4 dias e ao certificado. A diferença está no que você leva além do conteúdo. O que protege sua decisão é o conteúdo — e ele é o mesmo em todos os planos. O restante é o que torna os quatro dias mais leves: alimentação, materiais e, nos planos superiores, formação que continua depois do evento.",
    items: [
      {
        name: "BasicClass",
        sub: "Presencial",
        price: "R$ 3.300",
        features: planoFeatures(BASIC),
        ctaLabel: "Quero o BasicClass",
      },
      {
        name: "MasterClass",
        sub: "Presencial",
        price: "R$ 3.600",
        highlighted: true,
        highlightLabel: "Recomendado",
        features: planoFeatures(MASTER),
        ctaLabel: "Quero o MasterClass",
      },
      {
        name: "PremiumClass",
        sub: "Presencial",
        price: "R$ 3.900",
        features: planoFeatures(PREMIUM),
        ctaLabel: "Quero o PremiumClass",
      },
    ],
    footnote: "Últimas vagas.",
  },

  form: {
    eyebrow: "Inscrição",
    title: "Garanta sua vaga",
    meta: "24 a 27 de novembro de 2026 · presencial em Curitiba · 75 vagas",
    // Mesmo formId da LP anterior: é por ele que o n8n identifica a origem.
    // Sem `produto`/`paginaOrigem` (decisão de 06/10: nenhum cadastro novo no n8n).
    formId: "lp-licitaexpo",
    // `c` do payload quando a URL não traz ?c=; também cobre utm_campaign ausente.
    campaignFallback: SLUG,
    planOptions: ["BasicClass", "MasterClass", "PremiumClass"],
    submitLabel: "Garanta sua vaga",
    consent: {
      label: (
        <>
          Ao enviar, você autoriza a Unyflex a entrar em contato sobre este seminário e outras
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

  footer: {
    logoSrc: `/${SLUG}/logo-escura.png`,
    logoAlt: "Unyflex",
    partnersLabel: "Uma iniciativa Unyflex, com Unyboss e Faculdade Unypública.",
    partners: [
      { src: `/${SLUG}/parceiros/unyboss.png`, alt: "Unyboss" },
      { src: `/${SLUG}/parceiros/faculdade-unypublica.png`, alt: "Faculdade Unypública" },
    ],
    legal: [{ href: "https://unyflex.com.br/lgpd", label: "Política de privacidade" }],
    social: [
      {
        kind: "google",
        href: "https://www.google.com/search?q=Unyflex",
        label: "5,0 no Google · +450 avaliações",
      },
      { kind: "linkedin", href: "https://linkedin.com/company/unyflex" },
      { kind: "instagram", href: "https://instagram.com/unyflex" },
      { kind: "youtube", href: "https://youtube.com/@unyflex" },
    ],
    copyright: "© Unyflex 2026",
  },

  stickyCta: {
    priceAnchor: "a partir de R$ 3.300",
    label: "Garanta sua vaga",
    href: "#inscricao",
  },
};
