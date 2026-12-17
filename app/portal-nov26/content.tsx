import type { Lp3Content } from "@/components/lp3/types";
import { FOOTER_COMPANY } from "@/lib/lp/empresa";

/* TODA a copy e todos os paths de imagem desta LP vivem aqui — os componentes
   do template (components/lp3/) não têm texto próprio.

   Portal, LGPD, e-SIC e Ouvidoria — turma de 01 a 04/12/2026 (/portal-nov26).
   CLONE da /portal (turma 20–23/10, lp3 turquesa) em 07/10/2026, a pedido do
   Gustavo, com os dados da Gestão: datas, 4 professores (bios curtas, só
   profissionais, nas palavras dele), planos padrão das lp3 presenciais,
   formId próprio e c=portal-nov26. Módulos, "Para quem", desafios, galeria,
   depoimentos, "Como seu órgão contrata" e FAQ são os da /portal, VERBATIM.

   Decisões de 07/10:
   - os 6 módulos foram conferidos com a ficha da turma de 01/12 (enviada em
     07/10): 1–5 idênticos à /portal; o Módulo 6 (IA) recebeu os 13 tópicos da
     ficha no lugar da lista de ferramentas Google herdada da /licitacao;
   - carga horária: 20 horas (decisão da Gestão, 07/10; a ficha diz 17);
   - a linha "Áreas:" da ficha NÃO vira público-alvo ("Para quem" = /portal);
   - h1 mantido ("Publicar ou proteger?…"); "Guia atualizado para municípios"
     fica no <title>, description e OG;
   - saem a faixa "Não deu em setembro?" e a 1ª pergunta do FAQ (eram da turma
     de outubro).

   TODO (sem dado confirmado):
   - n8n: cadastrar `produto` "portal-nov26" e formId "lp-portal-nov26" antes de
     rodar mídia, senão o lead entra como "Curso não identificado". */

/* Os 12 itens dos planos, na ordem do briefing. Os três vetores dizem o que
   cada plano inclui. */
const PLANO_ITENS = [
  "Capacitação prática em 3 dias",
  "Capacitação prática em 4 dias",
  "6 Coffee Breaks Gourmet",
  "Ensino de Extensão Universitária · Certificado da Faculdade Unypública, credenciada pelo MEC",
  "Desconto em pós-graduação",
  "Mentoria exclusiva VIP",
  "Kit exclusivo UNYFLEX",
  "Tour Linha Turismo Curitiba",
  "Almoço no Restaurante Madalosso",
  "3 meses de Assinatura Premium",
  "1 semestre de graduação",
  "UNYPOINTS para troca na UNY store",
];
const BASIC = [true, false, true, true, false, false, false, false, false, false, false, false];
const MASTER = [false, true, true, true, true, false, false, false, false, false, false, false];
const PREMIUM = [false, true, true, true, true, true, true, true, true, true, true, true];
/* `rotulos` troca o texto de um item só neste card; `omitir` tira índices do
   card ("3 dias" não aparece como não incluso no Master e no Premium). */
function planoFeatures(inclui: boolean[], rotulos: Record<number, string> = {}, omitir: number[] = []) {
  return PLANO_ITENS.map((label, i) => ({ label: rotulos[i] ?? label, included: inclui[i] })).filter(
    (_, i) => !omitir.includes(i),
  );
}

export const SLUG = "portal-nov26";

export const portalNov26Content: Lp3Content = {
  nav: {
    logoSrc: "/logo.png",
    logoAlt: "Unyflex",
    cta: { href: "#inscricao", label: "Receber proposta" },
  },

  hero: {
    badge: "Inscrições abertas",
    promise: "Portal, LGPD, e-SIC e Ouvidoria",
    title: "Publicar ou proteger? Quem decide é você.",
    subtitle:
      "Portal da Transparência, e-SIC, Ouvidoria e LGPD em um curso só, com o módulo de IA aplicada ao setor público.",
    dates: "1, 2, 3 e 4 de dezembro",
    place: "Curitiba-PR · presencial ou ● ao vivo",
    facts: [
      "4 dias",
      "20 horas",
      "certificado de Ensino de Extensão Universitária emitido pela Faculdade Unypública, credenciada pelo MEC",
    ],
    bgSrc: "/portal-nov26/hero.jpg",
    bgAlt: "Turma em sala de aula da Unyflex em Curitiba",
    ctaPrimary: { href: "#inscricao", label: "Receber a programação" },
  },

  /* Os números do topo da versão lp2 (ticker), como estavam. */
  proof: {
    items: [
      "49.000+ alunos formados",
      "1.200+ órgãos atendidos",
      "5,0 no Google · +450 avaliações",
    ],
  },

  audience: {
    eyebrow: "Para quem",
    title: "Este curso é para quem responde pela transparência — e pelos dados",
    items: [
      {
        label: "Ouvidores e equipe da Ouvidoria",
        description:
          "Quem recebe, trata e responde manifestações e opera o e-SIC com o prazo da LAI correndo.",
      },
      {
        label: "Controle interno e controladoria",
        description:
          "Quem responde pelos indicadores de transparência e pelo que o portal publica — ou deixa de publicar.",
      },
      {
        label: "Encarregado de dados (DPO)",
        description:
          "Quem assina a adequação à LGPD: inventário de dados, RIPD, políticas internas e resposta ao titular.",
      },
      {
        label: "TI e gestão da informação",
        description:
          "Quem sustenta o portal, o e-SIC e a segurança da informação por trás dos dois.",
      },
      {
        label: "Gestores de transparência",
        description:
          "Quem decide o que é divulgação obrigatória, dado aberto e boa prática de publicação.",
      },
      {
        label: "Câmaras Municipais",
        description:
          "Mesas diretoras, controladores e servidores do Legislativo: as mesmas obrigações de portal, e-SIC e LGPD do Executivo — com equipe menor.",
      },
    ],
    note: "Serve também para quem responde só por uma das pontas — só e-SIC, só portal, só LGPD. O curso é modular: cada painel fecha um tema.",
  },

  problem: {
    id: "problema",
    tone: "elevated",
    eyebrow: "Desafios",
    title: "A linha entre publicar e proteger passa pela sua mesa",
    items: [
      {
        title: "Transparência de um lado, LGPD do outro",
        text: "Publicar demais expõe dados pessoais e vira incidente; publicar de menos derruba o índice de transparência e vira apontamento. Ninguém disse ao município onde passa a linha.",
      },
      {
        title: "O e-SIC com o prazo correndo — e a licitação no portal",
        text: "Pedido de acesso acumulado, prazo da LAI vencendo, e ninguém sabe o que pode ir para o portal quando o documento de licitação tem dado pessoal.",
      },
      {
        title: "A ouvidoria como enxugadeira de gelo",
        text: "Manifestação entrando por todo canal, sem fluxo definido, sem registro central e sem resposta padronizada.",
      },
      {
        title: "A adequação que não saiu do papel",
        text: "Encarregado nomeado no Diário, e só: sem mapeamento de processos, sem inventário de dados, sem RIPD, sem política interna.",
      },
      {
        title: "Equipe pequena, obrigação grande",
        text: "No município — e na Câmara — as exigências são as mesmas dos grandes órgãos, com duas ou três pessoas para dar conta de tudo.",
      },
    ],
  },

  modules: {
    eyebrow: "Programação",
    title: "Em 20 horas, do marco legal à prática — Ouvidoria, Portal, LGPD e IA",
    items: [
      {
        title: "Ouvidoria: Canal de Controle e Cidadania",
        result:
          "Da base legal ao Conselho de Usuários: estruturação da ouvidoria, atendimento, e-SIC e prazos de resposta",
        topics: [
          "Base Legal e Normativa",
          "Finalidades e Competências",
          "Estruturação e Princípios de Funcionamento",
          "O Papel da Ouvidoria Pública",
          "Atendimento Presencial",
          "Ferramenta e-SIC:",
          "a) Promover transparência passiva",
          "b) Facilitar participação cidadã",
          "c) Centralizar e gerenciar manifestações",
          "d) Organizar procedimentos",
          "e) Proporcionar acompanhamento pelo manifestante",
          "Prazos e Fluxos de Resposta",
          "Recursos e Reclamações sobre o Atendimento",
          "Conselho Municipal de Usuários",
        ],
      },
      {
        title: "Todos de Olho: O Monitoramento do Portal",
        result:
          "LAI, transparência ativa e passiva e o que o portal é obrigado a publicar — com indicadores e boas práticas",
        topics: [
          "Princípios Constitucionais",
          "Lei de Acesso à Informação (LAI)",
          "Transparência Ativa e Passiva",
          "Obrigatoriedade do Portal da Transparência",
          "Informações de Divulgação Obrigatória",
          "Responsabilidades na Gestão da Informação",
          "Dados Abertos",
          "Indicadores de Transparência",
          "Boas Práticas na Publicação",
        ],
      },
      {
        title: "Intersecções e Conflitos: Portal, LGPD e Ouvidoria",
        result:
          "Onde transparência e proteção de dados colidem: denunciante, anonimato, dados pessoais no portal e incidentes de segurança",
        topics: [
          "Transparência vs. Proteção de Dados",
          "Hierarquia de Normas",
          "Tratamento de Dados na Ouvidoria",
          "Proteção ao Denunciante de Boa-fé",
          "Anonimato nas Manifestações",
          "Dados Pessoais no Portal da Transparência",
          "Controle Social e a LGPD",
          "Comitê Gestor Integrado",
          "Gestão de Incidentes de Segurança",
        ],
      },
      {
        title: "Proteção de Dados: Orientações Pontuais",
        result:
          "Mapeamento, inventário, RIPD, políticas internas, treinamento e auditoria: o roteiro da adequação na prática",
        topics: [
          "Mapeamento de Processos",
          "Inventário de Dados",
          "Relatório de Impacto à Proteção de Dados (RIPD)",
          "Segurança da Informação e Boas Práticas",
          "Criação de Políticas e Normas Internas",
          "Treinamento e Conscientização Continuada",
          "Canal de Comunicação com o Titular",
          "Gestão Documental",
          "Monitoramento e Auditoria",
        ],
      },
      {
        title: "LGPD no Setor Público",
        result:
          "A Lei nº 13.709/2018 aplicada ao ente público: bases legais, direitos do titular, ANPD, sanções e adequações municipais",
        topics: [
          "Contexto e Objetivos da LGPD (Lei nº 13.709/2018)",
          "Definições Chave",
          "Princípios do Tratamento de Dados",
          "Bases Legais para o Setor Público",
          "Direitos do Titular dos Dados",
          "A Autoridade Nacional de Proteção de Dados (ANPD)",
          "Agentes de Tratamento",
          "Penalidades e Sanções",
          "Adequações Municipais",
        ],
      },
      {
        // Título, result (montado só com expressões da ficha) e os 13 tópicos
        // vêm da ficha da turma de 01/12 (07/10).
        title: "Inteligência Artificial no Setor Público",
        result:
          "Fundamentos, IA generativa, agentes e automação de processos: potencial e limites da IA na Administração Pública",
        topics: [
          "Fundamentos da IA e machine learning",
          "Assistentes virtuais e chatbots",
          "Potencial e limites da IA na Administração Pública",
          "Avaliação de impacto regulatório com IA",
          "Segurança Jurídica e Normatização da IA na Administração Pública",
          "Ferramentas de IA generativa",
          "Engenharia de Prompts",
          "Agentes e Assistentes personalizados",
          "Detecção e prevenção de danos (irregularidades, desvios, fraudes, etc.)",
          "Automação de processos internos",
          "Sistemas inteligentes de atendimento e comunicação",
          "Análise preditiva de gestão estratégica setorial",
          "Segurança e ética no uso da IA",
        ],
      },
    ],
  },

  /* 4 professores, na ordem e com as bios enviadas pelo Gustavo em 07/10 (só
     profissionais, encurtadas da ficha). Sem Hélio. */
  speakers: {
    title: "Quem ensina responde por isso na prática",
    items: [
      {
        name: "Solange Gonçalves",
        institution: "CONTROLE INTERNO · CÂMARA MUNICIPAL DE PORTO AMAZONAS",
        photoSrc: "/portal-nov26/palestrantes/solange-goncalves.jpg",
        bio: "Administração; pós em Gestão Pública Municipal (UEPG); Controle Interno na Câmara Municipal de Porto Amazonas.",
      },
      {
        name: "Nilson Francisco Tognato",
        institution: "CONTADOR PÚBLICO · 33 ANOS",
        photoSrc: "/portal-nov26/palestrantes/nilson-francisco-tognato.jpg",
        bio: "Contador público por 33 anos; MBA em Gestão Pública e Inovação (Unicentro); professor na Unyflex desde 2020.",
      },
      {
        name: "Mayara Magda da Silva Pastor",
        institution: "ESPECIALISTA EM LGPD · ADVOGADA",
        photoSrc: "/portal-nov26/palestrantes/mayara-magda-da-silva-pastor.jpg",
        bio: "Advogada; especialista em LGPD (ESMAFE-PR); Lead Implementer ISO 27701; membro do comitê de privacidade da ABNT.",
      },
      {
        name: "Marcus Gualberto Ganter",
        institution: "CÂMARA MUNICIPAL DE CURITIBA · IA APLICADA",
        photoSrc: "/portal-nov26/palestrantes/marcus-gualberto-ganter.jpg",
        bio: "Engenheiro pelo ITA; mestre em Políticas Públicas (UFPR) e em Administração Pública (LSE); chefe de gabinete na Câmara Municipal de Curitiba.",
      },
    ],
  },

  gallery: {
    title: "A experiência presencial",
    photos: [
      {
        src: "/portal-nov26/galeria/aula-01.jpg",
        alt: "Plateia durante a palestra",
        width: 1000,
        height: 750,
      },
      {
        src: "/portal-nov26/galeria/professor-01.jpg",
        alt: "Palestrante durante a aula",
        width: 1000,
        height: 750,
      },
      {
        src: "/portal-nov26/galeria/debate-01.jpg",
        alt: "Participantes em debate durante o curso",
        width: 1000,
        height: 750,
      },
      /* As 9 abaixo entraram em 16/09/2026 (pedido do Bruno: mais fotos da
         sede) — fotos reais da sala de aula já no repositório, reprocessadas
         a 1000px, sem repetir as 3 acima (aula-01 e professor-01 são as mesmas
         sala-01 e professor-02 da /engenharia-nov26). */
      {
        src: "/portal-nov26/galeria/turma-01.jpg",
        alt: "Turma posada em pé na sala de aula da Unyflex, em Curitiba, ao fim de um curso presencial.",
        width: 1000,
        height: 750,
      },
      {
        src: "/portal-nov26/galeria/professor-02.jpg",
        alt: "Professora à frente da sala, explicando o conteúdo para a turma.",
        width: 1000,
        height: 750,
      },
      {
        src: "/portal-nov26/galeria/alunos-01.jpg",
        alt: "Duas alunas acompanhando a aula, com notebook e material sobre a mesa.",
        width: 1000,
        height: 750,
      },
      {
        src: "/portal-nov26/galeria/alunos-02.jpg",
        alt: "Alunos em aula na sala clara da Unyflex, com copos e o kit do curso sobre as mesas.",
        width: 1000,
        height: 750,
      },
      {
        src: "/portal-nov26/galeria/turma-02.jpg",
        alt: "Grupo de alunos posando diante da TV com a marca Unyflex, na sala de aula.",
        width: 1000,
        height: 750,
      },
      {
        src: "/portal-nov26/galeria/sala-02.jpg",
        alt: "Professor com microfone de cabeça conduzindo a aula para uma turma pequena.",
        width: 1000,
        height: 750,
      },
      {
        src: "/portal-nov26/galeria/sala-03.jpg",
        alt: "Sala de aula em perspectiva lateral, com o professor à esquerda e o kit do curso sobre a mesa.",
        width: 1000,
        height: 750,
      },
      {
        src: "/portal-nov26/galeria/alunos-03.jpg",
        alt: "Três alunos em mesa em L acompanhando a aula, com copos e crachás.",
        width: 1000,
        height: 750,
      },
      {
        src: "/portal-nov26/galeria/sala-04.jpg",
        alt: "Sala de aula vista do corredor central, com o professor ao fundo junto à TV.",
        width: 1000,
        height: 666,
      },
    ],
  },

  reviews: {
    rating: "5,0",
    volume: "+450 avaliações",
    sourceLabel: "Google",
    photo: {
      src: "/portal-nov26/turma.jpg",
      alt: "Turma em aula presencial da Unyflex: professor à frente, com microfone, e alunos acompanhando a apresentação.",
      width: 1280,
      height: 720,
    },
    items: [
      {
        text: "“Conteúdo prático, atualizado e muito aplicável na rotina. A didática dos professores é excelente e alinhada com entendimento da legislação e parecer dos tribunais.”",
        author: "Miriã Munhós",
      },
      {
        text: "“Os professores demonstram alto nível de preparo. Destaco a qualidade do conteúdo, sempre atualizado e alinhado com a realidade da administração pública.”",
        author: "Luiz Felipe Barros",
      },
      {
        text: "“Atendimento excepcional, professores capacitados, ambiente acolhedor. Conteúdo atualizado e condizente com a realidade da administração pública.”",
        author: "Andréa Munhoz",
      },
    ],
  },

  plans: {
    eyebrow: "Planos e Preços",
    // Título, abertura e âncora da barra fixa: Gestão, 14/10 (4 planos com o online).
    title: "Quatro formas de participar",
    lead: "O mesmo curso, do ao vivo à experiência Premium. O PremiumClass é o plano recomendado: capacitação em 4 dias e a agenda completa fora da sala de aula.",
    fourColumns: true,
    items: [
      /* Online ao vivo: a Gestão confirmou em 14/10/2026 que o online segue
         visível nas LPs. Copy só com fonte: nome, preço e linha verbatim do
         card `online` da /licitacao-out26 lp2; sem lista de itens. */
      {
        name: "Ao vivo",
        // Valor do plano_interesse no n8n inalterado (12/11: só o rótulo muda).
        value: "Online ao vivo",
        sub: "Mesmas aulas, transmitidas em tempo real.",
        price: "R$ 2.000,00",
        features: [],
        ctaLabel: "Quero o ao vivo",
      },
      {
        name: "BasicClass",
        sub: "Investimento por aluno",
        price: "R$ 3.200,00",
        features: planoFeatures(BASIC, {
          0: "Capacitação prática em 3 dias: terça a quinta (01 a 03/12) ou quarta a sexta (02 a 04/12)",
        }),
        ctaLabel: "Quero o BasicClass",
      },
      {
        name: "MasterClass",
        sub: "Investimento por aluno",
        price: "R$ 3.500,00",
        features: planoFeatures(MASTER, {}, [0]),
        ctaLabel: "Quero o MasterClass",
      },
      {
        name: "PremiumClass",
        sub: "Investimento por aluno",
        price: "R$ 4.280,00",
        highlighted: true,
        highlightLabel: "Recomendado",
        features: planoFeatures(PREMIUM, {}, [0]),
        ctaLabel: "Quero o PremiumClass",
      },
    ],
    paymentNote:
      "Aceitamos nota de empenho, com prazo de pagamento de 7 dias após a finalização do curso. Fornecemos toda a documentação necessária para a contratação pelo seu órgão. Pessoa física pode se inscrever por qualquer forma de pagamento.",
    footnote:
      "Valores por aluno. Benefícios do PremiumClass (tour, almoço, assinatura premium, semestre de graduação, kit exclusivo e UNYPOINTS) são concedidos na confirmação da matrícula e não são convertidos em desconto.",
  },

  procurement: {
    id: "como-contratar",
    tone: "paper",
    eyebrow: "Contratação",
    title: "Como seu órgão contrata",
    items: [
      {
        title: "Proposta formal",
        text: "Em nome do seu órgão, com valores, condições e prazo — feita sob medida pelo consultor.",
      },
      {
        title: "Nota de empenho",
        text: "Pagamento em até 7 dias após a conclusão do curso.",
      },
      {
        title: "Documentação para contratação direta",
        text: "CNPJ, declaração de notória especialização e singularidade (art. 74, III, “f”, da Lei 14.133), escopo de Termo de Referência para inexigibilidade e atestado de capacidade técnica — enviados no primeiro contato.",
      },
      {
        title: "Extensão universitária",
        text: "Ensino de Extensão Universitária, com certificado da Faculdade Unypública, credenciada pelo MEC.",
      },
    ],
    cta: { label: "Quero receber a proposta", href: "#inscricao" },
  },

  form: {
    eyebrow: "Inscrição",
    title: "Garanta sua participação",
    meta: "Turma de 01 a 04/12 · Curitiba-PR · presencial ou ● ao vivo · Empenho leva tempo no seu órgão — comece o processo agora.",
    steps: {
      title: "Como funciona",
      items: [
        "Você envia seus dados.",
        "Recebe nossa mensagem no WhatsApp, e um consultor monta a proposta com a documentação para a contratação.",
        "O órgão emite a nota de empenho e a vaga está garantida.",
      ],
    },
    // formId e produto próprios desta turma (pedido de 07/10); ambos precisam
    // ser cadastrados no n8n.
    formId: "lp-portal-nov26",
    produto: SLUG,
    paginaOrigem: SLUG,
    campaignFallback: SLUG,
    planOptions: [{ value: "Online ao vivo", label: "Ao vivo" }, "BasicClass", "MasterClass", "PremiumClass"],
    modalidade: {
      label: "Modalidade preferida",
      // Valores vão no payload (Modalidade_Preferida) e não mudam; só o rótulo.
      options: ["Presencial em Curitiba", "Online ao vivo"],
      labels: ["Presencial em Curitiba", "Ao vivo"],
    },
    submitLabel: "Receber proposta",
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
        q: "Só preciso da parte de e-SIC e Portal. Vale a pena?",
        a: "Vale — são dois painéis inteiros. E os demais respondem à pergunta que sempre aparece depois: o que pode ou não ir para o portal quando há dado pessoal.",
      },
      {
        q: "Meu setor de compras pediu o programa e a documentação da empresa para a inexigibilidade. Vocês mandam?",
        a: "Sim, no primeiro contato: programação completa, CNPJ, declaração de notória especialização (art. 74, III, \"f\", da Lei 14.133), escopo de TR e atestado de capacidade técnica. A proposta vem sob medida pelo consultor.",
      },
      {
        q: "É curso jurídico? Preciso ser da área do Direito?",
        a: "Não. O curso é operacional, para quem executa: portal, e-SIC, ouvidoria e adequação à LGPD. A base legal (LAI, Lei nº 13.709) é ensinada a partir da rotina do órgão, não do contencioso.",
      },
      {
        q: "Serve para quem está começando a adequação à LGPD do zero?",
        a: "Sim. O Módulo 4 é o roteiro completo da adequação: mapeamento de processos, inventário de dados, RIPD, políticas internas, treinamento e auditoria — nessa ordem.",
      },
      {
        q: "Vale para Câmara Municipal ou só para Prefeitura?",
        a: "Vale. Portal da transparência, e-SIC, ouvidoria e LGPD são obrigações do Legislativo tanto quanto do Executivo, e a turma atende os dois. A diferença costuma ser a equipe menor — e é exatamente por isso que estruturar fluxos importa mais na Câmara.",
      },
      {
        q: "O curso trata do conflito entre publicar no portal e proteger dados pessoais?",
        a: "Sim — é o Módulo 3 inteiro: hierarquia de normas, tratamento de dados na ouvidoria, proteção ao denunciante, anonimato nas manifestações, dados pessoais no portal e gestão de incidentes de segurança.",
      },
      {
        // Veto do briefing: não citar guia nem órgão como fonte.
        q: "A LGPD revogou a LAI? O que ainda sou obrigado a publicar?",
        a: "Não — as duas leis convivem e se complementam. O Módulo 2 cobre o que é de divulgação obrigatória no portal, e o Módulo 3 ensina a decidir, caso a caso, o que se publica e o que se protege.",
      },
      {
        q: "Como tratar denúncia anônima e dado sensível sem descumprir a LGPD?",
        a: "É tópico explícito do Módulo 3: tratamento de dados na ouvidoria, proteção ao denunciante de boa-fé e anonimato nas manifestações — com a gestão de incidentes de segurança fechando o fluxo.",
      },
      {
        q: "Quem deve ser o Encarregado (DPO) no município?",
        a: "Os agentes de tratamento e o papel do encarregado são tópicos do Módulo 5, incluindo como o DPO se articula com a ouvidoria e o e-SIC na rotina do órgão.",
      },
      {
        q: "Serve para município pequeno, com equipe enxuta?",
        a: "Sim. As adequações municipais são tópico explícito do Módulo 5, e a estruturação da ouvidoria e dos fluxos de resposta do Módulo 1 é dimensionável ao tamanho do órgão.",
      },
      {
        q: "Posso pagar com nota de empenho? E como pessoa física?",
        a: "Sim. Aceitamos nota de empenho, com prazo de pagamento de 7 dias após a finalização do curso, e fornecemos toda a documentação necessária para a contratação pelo seu órgão. Pessoa física pode se inscrever por qualquer forma de pagamento.",
      },
      {
        q: "Onde é o curso?",
        a: "Na sede da Unyflex: R. Voluntários da Pátria, 547, Centro, Curitiba-PR.",
      },
    ],
  },

  footer: {
    logoSrc: "/portal-nov26/logo-escura.png", // recorte do /logo-escura.png (que tem margens enormes)
    logoAlt: "Unyflex",
    partnersLabel: "Certificação",
    partners: [{ src: "/portal-nov26/faculdade-unypublica.png", alt: "Faculdade Unypública" }],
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
    company: FOOTER_COMPANY,
  },

  stickyCta: {
    priceAnchor: "Presencial a partir de R$\u00a03.200\u00a0· ao vivo\u00a0R$\u00a02.000",
    label: "Receber proposta",
    href: "#inscricao",
  },
};
