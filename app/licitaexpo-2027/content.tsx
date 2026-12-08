import type { ReactNode } from "react";
import { FOOTER_COMPANY } from "@/lib/lp/empresa";
import type { Lot } from "@/lib/lp/lots";

/* v2 (layout editorial, 02/12/2026): mesmo texto e mesmos dados da v1; só os
   tipos passaram a ser desta rota (sem components/lp3). */

/* TODA a copy e todos os paths de imagem desta LP vivem aqui.

   LicitaExpo 2027 — seminário presencial, Curitiba, 13 a 16/04/2027.

   COPY: método StoryBrand (SB7), para dois leitores: quem participa e quem
   autoriza a despesa. Aprovada pelo Gustavo em 01/12/2026, em três rodadas (a
   2ª aplica lições da /patrimonio: situações concretas, conteúdo detalhado,
   proposta e FAQ; a 3ª, as respostas do item 7). Mudou o texto? Precisa de
   nova aprovação.

   FONTES:
   1. Briefing do Gustavo de 30/11/2026: nome, slug, datas, cidade, formato
      presencial e lotes (valores e prazos). "4 dias" é a contagem das datas.
      Preço único, sem planos, e virada automática por data. A LP é exceção à
      regra de preço (01/12).
   2. Pedido e rascunho aprovados em 01/12/2026: números da Unyflex (49 mil+
      alunos, 1.200+ órgãos, 5,0 no Google), que NÃO são do LicitaExpo;
      desafio, "Quem autoriza", destaques dos professores, "Como contratar"
      (Lei 14.133/2021, arts. 72 e 74, III, "f") e fechamento.
   3. Outras LPs: "Para quem" (base da /licitaexpo), CTA, 2 primeiros passos de
      "Como funciona", aviso de consentimento (aviso-v1), lista do kit (base da
      /tesouraria-nov26, sem DFD) e rodapé.
   4. Respostas de 30/11/2026: cargos e bios em trechos literais; certificado com o texto padrão de 03/11/2026. Carga
      horária e vagas ficam fora até ele confirmar. Os itens inclusos nos lotes
      vieram em 03/12/2026 (ver `lots.included`).
   5. Edilson Liberal: texto do card idêntico ao da /licitaexpo, sem destaque
      novo. NÃO citar o TCE-PR no card dele (pedido dele em 08/10/2026,
      reafirmado pelo Gustavo em 30/11/2026), mesmo que a fonte traga.

   6. Programação oficial (PDF "LicitaExpo 2027 - Programação pedagógica", de
      01/12/2026): 6ª edição, tema, blocos, horários, salas e tópicos. Não
      expandir a sigla SICX. Com as salas simultâneas, cada pessoa acompanha 6
      dos 8 blocos: não anunciar "8 temas". "Tribunais de Contas" aparece em 2
      tópicos oficiais, sem relação com o card do Edilson.

   7. Respostas do Gustavo de 01/12/2026: garantia do preço do lote (frase
      literal), pagamento, faturamento em duas notas, kit SEM modelo de DFD e
      foto do hero (JAQ_5298). A inscrição é outra etapa: enviar o formulário
      NÃO garante o preço; por isso, a etiqueta dele é "Proposta". Não dizer
      qual é essa etapa nem o que entra em cada nota: não há fonte.

   8. Logo do LicitaExpo: zip enviado pelo Gustavo em 01/12/2026. O hero usa o
      SVG branco. O logo não traz o ano, que aparece na data.

   9. Decisão do Gustavo de 01/12/2026: as fotos dos professores não travam a
      publicação. Elas entram numa atualização posterior, quando houver as 6.

   10. "6ª edição" é oficial: está no PDF da programação (item 6), e o Gustavo
      confirmou em 01/12/2026.

   FORA até a Emily responder: escolha e limite das salas, carga horária (a
   soma dos horários dá 17 horas) e professor de cada bloco. Não escrever "o
   empenho substitui o contrato" (o art. 95 não permite generalizar).
   Exceção: `alt` de imagem é acessibilidade, não copy.

   NÃO reaproveitar da edição de novembro sem confirmação: programação, tema
   "Blindagem…", gancho, 20 horas, 75 vagas, itens inclusos (só os de `lots.included`) e prova social.

   LEAD: o n8n preenche `lp_slug` a partir de `produto`, que tem de ser
   exatamente "licitaexpo-2027" (SLUG).

   PENDENTE (sem fonte; NÃO inventar). Enquanto a lista não estiver vazia, o
   build de produção FALHA de propósito. Para pré-visualizar: npm run dev, ou
   LICITAEXPO2027_PREVIEW=1 npm run build (esse out/ não pode ser publicado).

   02/12/2026: teste do slug licitaexpo-2027 no n8n aprovado (confirmado pelo
   Gustavo); o item saiu de PENDENTE. */

export const PENDENTE: string[] = [];

export const SLUG = "licitaexpo-2027";
export const TITULO = "LicitaExpo 2027";
export const TEMA = "Impactos das reformas com oficinas práticas";
export const DATAS = "13 a 16 de abril de 2027";
export const CERTIFICADO =
  "Certificado emitido pela Faculdade Unypública, instituição credenciada pelo MEC";
// Fotos de nov/26 (fotógrafo do evento), sem nome legível em crachá.
// `position` é o object-position do recorte. Em 08/12 o Gustavo trocou as
// fotos de para quem, plateia, kit e atenção (e o topo e três faixas) por
// fotos do fotógrafo sem funcionários da Unyflex, em WebP: JAQ_5194 (recorte
// acima do crachá), 5272, 5196 e 5067. A sala (formulário) continua a de
// antes, JAQ_5174.
export const FOTOS = {
  paraQuem: { src: `/${SLUG}/evento-para-quem.webp`, alt: "Participante de cabelo grisalho preso, com a mão no queixo, acompanha a palestra", position: "50% 45%" },
  plateia: { src: `/${SLUG}/evento-plateia.webp`, alt: "Professor de terno fala ao microfone e aponta para a turma, diante do telão", position: "50% 30%" },
  kit: { src: `/${SLUG}/evento-kit.webp`, alt: "Participante de braços cruzados e colega ao lado acompanham a palestra", position: "50% 30%" },
  atencao: { src: `/${SLUG}/evento-atencao.webp`, alt: "Dois participantes leem o material na mesa, ao lado do kit do evento", position: "50% 40%" },
  sala: { src: `/${SLUG}/evento-sala.jpg`, alt: "", position: "55% 42%" },
};

// Faixas de fotos, só no computador (pedido do Paulo, 03/12/2026): quem usa o
// PC é a maioria do público. Mesmo acervo de nov/26; nada de nome legível.
const faixa = (n: string, alt: string, ext = "jpg") => ({ src: `/${SLUG}/faixa-${n}.${ext}`, alt, position: "50% 30%" });
export const LEGENDA_FAIXA = "LicitaExpo, novembro de 2026";
export const FAIXAS = {
  // JAQ_5185, 5263 e 5536 (fotógrafo, sem funcionários da Unyflex; 08/12)
  sala: [
    faixa("atenta", "Participante de cabelo loiro trabalha no notebook, com colegas de boné ao lado", "webp"),
    faixa("fala", "Participante de camisa xadrez sorri e gesticula durante a aula", "webp"),
    faixa("ouvindo", "Professor aponta para a turma sentada nas mesas da sala", "webp"),
  ],
  // JAQ_5290, 5036, 5545 e 5308 (as duas últimas do fotógrafo, 08/12)
  evento: [
    faixa("coffee", "Mesa do coffee break com frutas e petiscos"),
    faixa("kits", "Participante abre o kit do evento"),
    faixa("aula", "Professor de terno fala ao microfone para a turma sentada nas mesas", "webp"),
    faixa("turma", "Participante de cabelo escuro, com as mãos entrelaçadas, acompanha a aula entre colegas", "webp"),
  ],
};

/* PRAZOS DOS LOTES: o ÚNICO lugar das datas (podem mudar por causa do recesso,
   03/12/2026). Último dia de cada lote, que vale até as 23h59 de Brasília. Daqui
   saem o prazo exibido nos lotes, a chamada do hero, o JSON-LD do layout e a
   apresentação em PDF (apresentacao/). */
export const PRAZOS_LOTES = {
  lote1: "2026-12-30",
  lote2: "2027-01-30",
} as const;

const brData = (iso: string) => iso.split("-").reverse().join("/");
/** Meia-noite seguinte ao último dia, em -03:00. */
const viraEm = (iso: string) => {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return `${d.toISOString().slice(0, 10)}T00:00:00-03:00`;
};
/** Janela de um lote entre o fim do anterior e o seu último dia. */
function janela(depoisDe: string | undefined, ate: string | undefined) {
  return {
    period: ate ? `Até ${brData(ate)}` : `Após ${brData(depoisDe!)}`,
    ...(depoisDe ? { validFrom: viraEm(depoisDe) } : {}),
    ...(ate ? { endsAt: viraEm(ate) } : {}),
  };
}

/* Doc do Bruno "LicitaExpo 2027 - Apresentação comercial" ("a partir de 3
   matrículas"), na redação do Gustavo de 03/12/2026. Só no PDF da apresentação:
   saiu da LP em 07/12/2026 (Paulo: quem vem do anúncio costuma vir sozinho). */
export const MINIMO_INSCRICOES = "Inscrições a partir de 3 servidores por órgão";

export const DESCRICAO = `${TEMA}. Seminário presencial em Curitiba, de ${DATAS}.`;

// `typeof window`: este módulo também vai para o bundle do navegador, onde a
// variável de preview não existe.
if (
  typeof window === "undefined" &&
  PENDENTE.length > 0 &&
  process.env.LICITAEXPO2027_PREVIEW !== "1" &&
  process.env.NODE_ENV === "production"
) {
  throw new Error(
    `app/${SLUG}/content.tsx tem ${PENDENTE.length} itens PENDENTES (sem fonte). Preencha e esvazie PENDENTE, ou use LICITAEXPO2027_PREVIEW=1 só para pré-visualizar.\n- ${PENDENTE.join("\n- ")}`,
  );
}

export interface HeroContent {
  badge: string;
  /** Nome do evento: alt do logo ou, sem `logoSrc`, texto comum. */
  name: string;
  logoSrc?: string;
  dates: string;
  theme: string;
  place: string;
  subtitle: string;
  facts: string[];
  bgSrc: string;
  bgAlt: string;
  ctaPrimary: { href: string; label: string };
  ctaSecondary: { href: string; label: string };
  /** Linha curta abaixo dos botões. */
  note: string;
}

export interface NumbersContent {
  title: string;
  items: { value: string; label: string }[];
}

export interface SpeakersContent {
  eyebrow: string;
  title: string;
  lead: string;
  /** Sem `highlight`, o cargo (`institution`) ocupa o lugar do destaque. */
  items: { highlight?: string; name: string; institution: string; photoSrc?: string; bio: string }[];
}

export interface ProcurementContent {
  eyebrow: string;
  title: string;
  lead: string;
  items: { title: string; text: string }[];
  cta: { href: string; label: string };
}

export interface ChallengeContent {
  id: string;
  tone: string;
  eyebrow: string;
  title: string;
  items: { title: string; text: string }[];
}

export interface AudienceContent {
  eyebrow: string;
  title: string;
  items: { label: string; description: string }[];
  note: string;
}

export interface ModulesContent {
  eyebrow: string;
  title: string;
  lead: string;
  items: { title: string; result: string; topics: string[] }[];
}

export interface LotsContent {
  eyebrow: string;
  title: string;
  items: Lot[];
  currentLabel: string;
  endedLabel: string;
  /** O que o preço inclui, igual em todos os lotes. */
  included: { title: string; items: string[]; footnote: string };
  note: string;
  cta: { href: string; label: string };
}

export interface FaqContent {
  title: string;
  items: { q: string; a: string }[];
}

export interface FormContent {
  eyebrow: string;
  title: string;
  meta: string;
  steps: { title: string; items: string[] };
  formId: string;
  produto: string;
  paginaOrigem: string;
  campaignFallback: string;
  orgaoPlaceholder: string;
  /** Filtro de servidor (04/12): rótulo do Sim/Não e mensagem para o "Não". */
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

type Licitaexpo2027Content = {
  /** `symbolSrc`: símbolo U (não usado na v2; mantido com os dados da v1). */
  nav: { logoSrc: string; logoAlt: string; symbolSrc: string; cta: { href: string; label: string } };
  hero: HeroContent;
  numbers: NumbersContent;
  challenge: ChallengeContent;
  audience: AudienceContent;
  modules: ModulesContent;
  speakers: SpeakersContent;
  procurement: ProcurementContent;
  lots: LotsContent;
  faq: FaqContent;
  form: FormContent;
  footer: FooterContent;
  stickyCta: { priceAnchor: string; label: string; href: string };
};

/** O mesmo texto aparece em "Como contratar" e no FAQ. */
const KIT =
  "Declaração de notória especialização e singularidade, atestados de capacidade técnica, comprovante de CNPJ, certidões de regularidade fiscal e trabalhista, roteiro do processo e escopos de ETP e Termo de Referência. O kit apoia a instrução do processo; as peças e as decisões são do órgão.";

// FONTES item 7.
const EMPENHO =
  "Fale com o consultor antes da emissão para alinhar a proposta e os dados da contratação.";
const PAGAMENTO =
  "Pagamento em até 7 dias após o evento. Faturamento em duas notas: NFS-e e NF-e.";
const GARANTIA_LOTE = "O preço do lote fica garantido pela inscrição feita até a data do lote.";

export const licitaexpo2027Content: Licitaexpo2027Content = {
  nav: {
    logoSrc: `/${SLUG}/logo-unyflex.png`, // recorte do /logo.png, sem o slogan
    symbolSrc: `/${SLUG}/simbolo-u.svg`, // arquivo do Gustavo, sem alteração
    logoAlt: "Unyflex",
    cta: { href: "#inscricao", label: "Receber proposta" },
  },

  hero: {
    badge: "6ª edição · Inscrições abertas",
    name: TITULO,
    logoSrc: `/${SLUG}/logo-licitaexpo.svg`, // versão branca do Design, sem alteração e sem o ano
    dates: DATAS,
    theme: TEMA,
    place: "Presencial em Curitiba",
    subtitle:
      "Reforma Tributária nos contratos, fase interna, SICX e fiscalização, com oficinas práticas. Para quem autoriza a despesa, documentos de apoio à contratação.",
    facts: ["4 dias", "6 professores", CERTIFICADO],
    bgSrc: `/${SLUG}/hero-nov26.webp`,
    bgAlt: "Professor de costas, ao microfone, diante da turma sentada nas mesas da LicitaExpo de novembro de 2026",
    ctaPrimary: { href: "#inscricao", label: "Receber proposta" },
    ctaSecondary: { href: "#como-contratar", label: "Veja como contratar" },
    note: "Aceitamos nota de empenho.",
  },

  // Números da Unyflex, não do LicitaExpo (FONTES item 2).
  numbers: {
    title: "A Unyflex em números",
    items: [
      { value: "49 mil+", label: "alunos" },
      { value: "1.200+", label: "órgãos" },
      { value: "5,0", label: "no Google" },
    ],
  },

  // Situações tiradas da programação. Sem aspas: não são depoimentos.
  challenge: {
    id: "desafio",
    tone: "dark",
    eyebrow: "O desafio",
    title: "Toda contratação pede decisões. E toda decisão pede fundamento.",
    items: [
      {
        title: "O pedido de reequilíbrio chegou.",
        text: "É preciso analisar o impacto da Reforma Tributária naquele contrato e as evidências apresentadas.",
      },
      {
        title: "As cotações não são comparáveis.",
        text: "A cesta de preços precisa de critério, e cada exclusão precisa de justificativa.",
      },
      {
        title: "O fornecedor atrasou.",
        text: "Sem o registro das ocorrências, fica mais difícil notificar e decidir o próximo passo.",
      },
      {
        title: "Para quem autoriza",
        text: "Investir na equipe também exige um processo bem instruído. Na contratação direta, ele inclui a demanda, a razão da escolha, a justificativa de preço e a previsão de recursos, entre outros itens do art. 72 da Lei 14.133/2021.",
      },
    ],
  },

  // `\n`: o theme.css respeita a quebra de linha (pre-line). `\u00a0` antes
  // do "·": nenhuma linha começa com o ponto.
  // Cargos: base da /licitaexpo. "Quem autoriza" e "Na programação": 01/12.
  audience: {
    eyebrow: "Para quem",
    title: "Para quem participa e para quem autoriza.",
    items: [
      {
        label: "Quem conduz",
        description: "agente de contratação\u00a0· pregoeiro\u00a0· equipe de apoio\u00a0· comissão de contratação\nNa programação: fase interna, ETP, TR e cesta de preços.",
      },
      {
        label: "Quem fiscaliza",
        description: "gestor e fiscal de contrato\u00a0· controle interno\u00a0· auditoria\nNa programação: registro de ocorrências, aditivos, sanções e recebimento do objeto.",
      },
      {
        label: "Quem respalda",
        description: "assessor e procurador jurídico\u00a0· contador\nNa programação: contratação direta, justificativa da inexigibilidade e pedidos de reequilíbrio.",
      },
      {
        label: "Quem autoriza",
        description: "ordenador de despesas\u00a0· autoridade competente",
      },
      {
        label: "Legislativo",
        description: "servidores e agentes de Câmaras Municipais que licitam e contratam",
      },
    ],
    note: "Servidores das esferas municipal, estadual e federal.",
  },

  /* Títulos, horários, salas e tópicos literais do PDF (FONTES item 6); as datas
     vêm do briefing. O PDF não liga professor a bloco: não inventar. */
  modules: {
    eyebrow: "Programação",
    title: TEMA,
    lead: "De terça, 13/04, a sexta, 16/04. Na quarta e na quinta à tarde, há duas salas no mesmo horário.",
    items: [
      {
        title: "Abertura — Impactos da Reforma Tributária nas Licitações e nos Contratos",
        result: "Terça, 13/04 · 14h às 17h",
        topics: [
          "Mudanças tributárias e seus reflexos nas contratações públicas",
          "Transição tributária e identificação dos contratos afetados",
          "Reflexos na estimativa de preços e na composição das propostas",
          "Condições contratuais e análise de pedidos de reequilíbrio",
          "Evidências para demonstrar o impacto no contrato",
          "Estudo de caso e roteiro de análise para a equipe",
        ],
      },
      {
        title: "Simplificação de Processos e Governo Digital",
        result: "Quarta, 14/04 · 9h às 12h",
        topics: [
          "Mapeamento da fase preparatória e identificação de retrabalho",
          "Eliminação de etapas repetitivas e documentos redundantes",
          "Uso do Portal Nacional de Contratações Públicas (PNCP)",
          "Padronização de Estudos Técnicos Preliminares (ETPs)",
          "Padronização de Termos de Referência (TRs) para demandas recorrentes",
          "Laboratório de Demandas das 11h15 às 12h — Registro de problemas reais para as oficinas",
        ],
      },
      {
        title: "10 erros a evitar na fase interna",
        result: "Quarta, 14/04 · 14h às 17h · Sala 1",
        topics: [
          "Erros 1 e 2 — Demanda mal definida e ETP com justificativa genérica",
          "Erros 3 e 4 — Especificação direcionada e exigências restritivas no TR",
          "Erros 5 e 6 — Cotações incomparáveis e tratamento inadequado de preços discrepantes",
          "Erros 7 e 8 — Escolha inadequada da hipótese de contratação direta e fracionamento indevido",
          "Erros 9 e 10 — Justificativa insuficiente da inexigibilidade e registro incompleto das decisões",
          "Análise de um processo com correções orientadas por apontamentos dos Tribunais de Contas",
        ],
      },
      {
        title: "Sistema SICX na prática",
        result: "Quarta, 14/04 · 14h às 17h · Sala 2",
        topics: [
          "Contexto do SICX no fluxo de contratação pública",
          "Preparação das informações para o exercício",
          "Demonstração guiada do sistema",
          "Aplicação do SICX a um caso prático",
          "Conferência das informações e dos registros do exercício",
          "Discussão de dúvidas e síntese dos aprendizados",
        ],
      },
      {
        title: "Gestão e Fiscalização Contratual",
        result: "Quinta, 15/04 · 9h às 12h",
        topics: [
          "Responsabilidades do gestor, do fiscal técnico e do fiscal administrativo",
          "Registro de ocorrências e evidências da execução",
          "Aditivos, prorrogações, reajustes e pedidos de reequilíbrio",
          "Notificação do fornecedor, direito de defesa e sanções",
          "Recebimento do objeto e encerramento do contrato",
          "Estudo de caso sob a perspectiva dos Tribunais de Contas",
        ],
      },
      {
        title: "Oficina de ETP, TR e Cesta de Preços",
        result: "Quinta, 15/04 · 14h às 17h · Sala 1",
        topics: [
          "Apresentação da demanda e leitura dos documentos do caso",
          "Identificação de lacunas e inconsistências no ETP",
          "Reescrita de trechos críticos do ETP e do TR",
          "Desafio da Cesta de Preços com envelopes de cotações",
          "Comparação das propostas e justificativa de exclusões",
          "Apresentação da cesta de preços e revisão das soluções",
        ],
      },
      {
        title: "Oficina de Fiscalização Contratual",
        result: "Quinta, 15/04 · 14h às 17h · Sala 2",
        topics: [
          "Leitura do caso e identificação das obrigações contratuais",
          "Tratamento de atrasos e documentação de ocorrências",
          "Análise de pedidos de reequilíbrio econômico-financeiro",
          "Encaminhamentos em situações de inexecução",
          "Montagem do fluxo com responsáveis, registros e pontos de decisão",
          "Apresentação do fluxo e discussão das soluções em turma",
        ],
      },
      {
        title: "Abril Verde — Saúde Mental e Valorização do Servidor",
        result: "Sexta, 16/04 · 9h às 11h",
        topics: [
          "Pressão por prazos e medo de responsabilização nas compras públicas",
          "Reconhecimento de sinais de sobrecarga e prevenção do burnout",
          "Organização da rotina e distribuição de tarefas em equipes enxutas",
          "Comunicação Não Violenta entre áreas requisitantes, licitação e fiscalização",
          "Simulação de conversa diante de uma demanda urgente",
          "Valorização do servidor e impacto das contratações nos serviços públicos",
        ],
      },
    ],
  },

  // FONTES itens 4 e 5. Fotos: pasta do Drive de 03/12, um arquivo por nome.
  speakers: {
    eyebrow: "Professores",
    title: "6 professores. Do pregão à advocacia pública.",
    lead: "Para quem participa, a experiência de quem atua com contratações públicas. Para quem autoriza, currículos para consultar ao analisar a contratação.",
    items: [
      {
        // \u2060: não quebra a linha no hífen.
        highlight: "Ex-pregoeiro e ex-\u2060diretor geral de licitações e compras",
        name: "Antônio Lima",
        photoSrc: `/${SLUG}/prof-antonio-lima.jpg`,
        institution: "Especialista e Podcaster no CONLICITAÇÃO",
        bio: "Servidor Público efetivo desde 2010 até 2024, atuando desde o início da vida pública no departamento de licitações e compras, com atuações como Pregoeiro e Diretor Geral do Departamento de Licitações e compras. Graduado em Engenharia de Produção e pós-graduando em licitações e contratos. Membro da Rede Governança Brasil.",
      },
      {
        highlight: "20 anos de atuação",
        name: "Raphael Ícaro",
        photoSrc: `/${SLUG}/prof-raphael-icaro.jpg`,
        institution: "Executivo e consultor sênior em contratações públicas",
        bio: "Graduado em Gestão Pública, com 20 anos de atuação. Histórico de mais de R$\u00a01\u00a0bilhão em faturamento suportado em projetos de licitações públicas. Professor e mentor em pós-graduação (UNYBOSS e UNEED), com mais de 5.000 alunos capacitados em todo o Brasil.",
      },
      {
        highlight: "Pregoeira por 9 anos",
        name: "Nadia Aparecida Dall Agnol",
        photoSrc: `/${SLUG}/prof-nadia-dall-agnol.jpg`,
        institution: "Consultora na área de Compras Públicas no SEBRAE/PR",
        bio: "Pregoeira por 9 anos, especialista em Direito Administrativo e Municipal, com tópicos especiais em licitações compliance e eleitoral pela Universidade Paranaense – UNIPAR. Membro e coordenadora do Subcomitê Seleção do Fornecedor da Rede Governança Brasil – RGB. Coautora da obra \"A Nova Lei de Licitações e Contratos: Onde estamos? E para onde vamos?\" (CONSULTRE, 2021).",
      },
      {
        // NÃO citar o TCE-PR neste card (FONTES item 5).
        name: "Edilson Liberal",
        photoSrc: `/${SLUG}/prof-edilson-liberal.jpg`,
        institution: "Mestre em Direito Público · Especialista em Licitações e Contratos",
        bio: "Mestre em Direito Público pela FGV-SP, bacharel em Direito, pós-graduado em Gestão Pública e especialista em licitações e contratos. Foi diretor de escola de gestão pública e supervisor de licitações e contratos.",
      },
      {
        highlight: "Mais de 16 anos na Administração Pública",
        name: "Jamil Manasfi da Cruz",
        photoSrc: `/${SLUG}/prof-jamil-manasfi.jpg`,
        institution: "Pregoeiro do Conselho Regional de Administração de Rondônia (CRA-RO)",
        bio: "Bacharel em Direito pela Faculdade de Rondônia FARO, Bacharel em Administração Pública pelo Centro Universitário São Lucas - UniSL. MBA em Licitações e Contratos pelas Faculdades Integradas Aparício Carvalho - FIMCA. Atua há mais de 16 anos na Administração Pública.",
      },
      {
        highlight: "Procurador, engenheiro civil e autor",
        name: "Hamilton Bonatto",
        photoSrc: `/${SLUG}/prof-hamilton-bonatto.jpg`,
        institution: "Procurador do Estado do Paraná",
        bio: "Mestre em Planejamento e Governança; Engenheiro Civil; Especialista em Direito Constitucional; Especialista em Advocacia Pública; Especialista em Construção de Obras Públicas. Autor do livro \"Licitações e Contratos de Obras e Serviços de Engenharia\", Editora Fórum.",
      },
    ],
  },

  // Texto conservador: quem decide o enquadramento é o órgão. Sem link para
  // /certidoes até alguém conferir a validade das certidões.
  procurement: {
    eyebrow: "Contratação",
    title: "Como contratar",
    lead: "Para quem autoriza a despesa e para quem instrui o processo.",
    items: [
      {
        title: "Inexigibilidade",
        text: "A contratação pode ser feita por inexigibilidade, com base no art. 74, III, “f”, da Lei 14.133/2021 (treinamento e aperfeiçoamento de pessoal), quando o processo demonstra os requisitos legais, como a inviabilidade de competição e a notória especialização. O enquadramento cabe ao órgão.",
      },
      {
        title: "Kit de documentos",
        text: KIT,
      },
      {
        title: "Empenho, pagamento e notas",
        text: `Aceitamos nota de empenho. ${EMPENHO} ${PAGAMENTO}`,
      },
    ],
    cta: { href: "#inscricao", label: "Receber proposta e documentos" },
  },

  // Prazos: PRAZOS_LOTES, no topo do arquivo (o único lugar das datas).
  lots: {
    eyebrow: "Investimento",
    title: "Preço único por lote, sem planos.",
    items: [
      { name: "1º lote", price: "R$ 2.490", priceValue: "2490", ...janela(undefined, PRAZOS_LOTES.lote1) },
      { name: "2º lote", price: "R$ 2.990", priceValue: "2990", ...janela(PRAZOS_LOTES.lote1, PRAZOS_LOTES.lote2) },
      { name: "Padrão", price: "R$ 3.490", priceValue: "3490", ...janela(PRAZOS_LOTES.lote2, undefined) },
    ],
    currentLabel: "Lote atual",
    endedLabel: "Encerrado",
    /* Pedido do Paulo, alinhado com o Bruno (03/12/2026): texto literal, sem
       datas e sem a mochila de couro. Vale para os três lotes. */
    included: {
      title: "Incluso em todos os lotes",
      items: [
        "Acesso aos 4 dias",
        "Certificado",
        "Kit escolar exclusivo",
        "5 coffee-breaks gourmet",
        "Coquetel de networking e jantar no Madalosso",
        "Voucher churrascaria",
        "Assinatura Premium",
        "Semestre de graduação",
        "Bolsa de pós-graduação",
      ],
      /* Ressalva aprovada pelo Gustavo (03/12/2026), igual à da v1. */
      footnote: "Benefícios são concedidos na confirmação da matrícula e não são convertidos em desconto.",
    },
    note: GARANTIA_LOTE,
    cta: { href: "#inscricao", label: "Receber proposta" },
  },

  // Só respostas com fonte. Sem DFD nem link de certidões.
  faq: {
    title: "Perguntas frequentes",
    items: [
      {
        q: "O órgão pode pagar por nota de empenho?",
        a: `Sim. ${EMPENHO}`,
      },
      {
        q: "Qual é o prazo de pagamento e como é o faturamento?",
        a: PAGAMENTO,
      },
      {
        q: "O que garante o preço do lote?",
        a: GARANTIA_LOTE,
      },
      {
        q: "Quais documentos a Unyflex envia para a contratação?",
        a: KIT,
      },
      {
        q: "O LicitaExpo 2027 terá transmissão online?",
        a: "Não. O seminário é presencial, em Curitiba.",
      },
      {
        q: "Quais são as atividades práticas?",
        a: "Na quarta à tarde, a Sala 2 recebe o Sistema SICX na prática. Na quinta à tarde, há duas oficinas no mesmo horário: ETP, TR e Cesta de Preços (Sala 1) e Fiscalização Contratual (Sala 2). Outros blocos têm estudo de caso ou análise de processo.",
      },
      {
        q: "O certificado é reconhecido?",
        a: "O certificado é emitido pela Faculdade Unypública, instituição credenciada pelo MEC.",
      },
    ],
  },

  form: {
    eyebrow: "Proposta",
    title: "Participe. Ou leve a proposta para quem autoriza.",
    // Dois parágrafos: o theme.css respeita a quebra de linha (pre-line).
    meta: `São 4 dias presenciais, 6 professores e certificado emitido pela Faculdade Unypública, instituição credenciada pelo MEC. Para o órgão, proposta e documentos de apoio à contratação.\n\n${DATAS} · presencial em Curitiba`,
    steps: {
      title: "Como funciona",
      items: [
        "Você envia seus dados.",
        "Recebe nossa mensagem no WhatsApp, e um consultor monta a proposta com a documentação para a contratação.",
        "O órgão analisa, conclui o processo e, se aprovar, emite a nota de empenho.",
      ],
    },
    formId: "lp-licitaexpo-2027",
    produto: SLUG,
    paginaOrigem: SLUG,
    campaignFallback: SLUG,
    orgaoPlaceholder: "Prefeitura, Câmara...",
    servidor: {
      label: "Você trabalha em prefeitura, câmara ou outro órgão público?",
      naoMessage: "Esta proposta é para órgãos públicos. Obrigado pelo interesse!",
    },
    submitLabel: "Receber proposta",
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
    partners: [
      { src: `/${SLUG}/parceiros/unyboss.png`, alt: "Unyboss" },
      { src: `/${SLUG}/parceiros/faculdade-unypublica.png`, alt: "Faculdade Unypública" },
    ],
    legal: [{ href: "https://unyflex.com.br/lgpd", label: "Política de privacidade" }],
    social: [
      { kind: "linkedin", href: "https://linkedin.com/company/unyflex" },
      { kind: "instagram", href: "https://instagram.com/unyflex" },
      { kind: "youtube", href: "https://youtube.com/@unyflex" },
    ],
    copyright: "© Unyflex 2026",
    company: FOOTER_COMPANY,
  },

  // v2: a barra fixa do celular mostra só a data. Preço só no Investimento.
  stickyCta: {
    priceAnchor: "13 a 16/04/2027",
    label: "Receber proposta",
    href: "#inscricao",
  },
};
