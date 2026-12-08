import type { ReactNode } from "react";

/* Contrato de conteúdo do template lp3 (visual novo, piloto na
   /tesouraria-nov26). Cada componente recebe UMA prop `content`, fatiada
   daqui — nenhum componente carrega texto próprio. Tudo que é opcional liga
   pela presença da chave (mesmo padrão do lp2). */

export interface Lp3Plan {
  name: string;
  /** Valor enviado como `plano_interesse` (e o value no select do form) quando
   *  difere do nome exibido; sem isso, vai o próprio `name`. */
  value?: string;
  price: string;
  sub?: string;
  highlighted?: boolean;
  highlightLabel?: string;
  features: { label: string; included: boolean }[];
  ctaLabel: string;
}

export interface Lp3Outcomes {
  eyebrow?: string;
  title: string;
  items: { title: string; text: string }[];
  /** Âncora da seção (padrão "o-que-muda"). */
  id?: string;
  /** Tom de fundo (padrão "elevated"). */
  tone?: "dark" | "elevated" | "paper";
  cta?: { label: string; href: string };
}

export interface Lp3Content {
  nav: {
    logoSrc: string;
    logoAlt: string;
    cta: { href: string; label: string };
  };

  hero: {
    badge: string;
    /** Frase de promessa acima do título (o que a pessoa ganha). */
    promise?: string;
    title: string;
    /** Opcional: sem texto com fonte, nada é renderizado. */
    subtitle?: string;
    /** Selo de prazo logo acima da data, ex. "Inscrições abertas". Opcional. */
    datesBadge?: string;
    /** Linha de data em destaque, ex. "10 a 13 de novembro". */
    dates: string;
    /** Local, em accent, ex. "Curitiba-PR". */
    place: string;
    /** Linha de fatos "4 dias · 20 horas · 6 painéis · certificado". */
    facts: string[];
    /** Foto real de turma, escurecida pelo scrim. */
    bgSrc: string;
    bgAlt: string;
    ctaPrimary: { href: string; label: string };
    ctaSecondary?: { href: string; label: string };
  };

  /** Faixa de prova social (números CONFIRMADOS pelo cliente), repetida no
   *  hero e ao lado do formulário. */
  proof?: {
    items: string[];
  };

  /** Faixa de aviso logo abaixo do hero (ex.: remarketing de turma anterior).
   *  Opcional: sem a chave, nada é renderizado. */
  banner?: { text: string };

  /** Ficha do curso: lista rótulo → valor, com filetes (sem cards). Opcional:
   *  a /tesouraria-nov26 levou a ficha para a linha de fatos do hero. */
  facts?: {
    items: { label: string; value: string }[];
  };

  /** Descrição do curso (fundo claro). Opcional (ver `outcomes`). */
  about?: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    /** Foto abaixo do texto. Opcional (/imersao-executiva). */
    photo?: { src: string; alt: string; width: number; height: number; caption?: string };
  };

  /** "O que muda": 4 resultados concretos (título + frase), lista com filete. */
  outcomes?: Lp3Outcomes;

  /** Mesmo layout de "O que muda" (título + frase, filete), para a seção de
   *  desafios do Portal. Migração do `problem` do lp2. */
  problem?: Lp3Outcomes;

  /** Mesmo layout, com botão opcional: "Como seu órgão contrata". */
  procurement?: Lp3Outcomes;

  /** Professores: nome, linha de instituição, foto 4:5 e bio. Sem nota. */
  speakers?: {
    eyebrow?: string;
    title: string;
    items: { name: string; institution?: string; photoSrc?: string; photoAlt?: string; bio: string }[];
    /** `photoAlt` substitui o alt da foto (padrão: o nome). Sem `photoSrc`, mostra as iniciais no quadro da foto (opt-in). */
    initialsFallback?: boolean;
  };

  /** Galeria de fotos reais da sala de aula. */
  gallery?: {
    eyebrow?: string;
    title: string;
    photos: { src: string; alt: string; width: number; height: number }[];
  };

  /** Depoimentos públicos (texto integral e nomes como publicados). */
  reviews?: {
    eyebrow?: string;
    rating: string;
    volume: string;
    sourceLabel: string;
    photo?: { src: string; alt: string; width: number; height: number };
    items: { text: string; author: string }[];
  };

  /** Programação em acordeão numerado. */
  modules: {
    eyebrow: string;
    title: string;
    lead?: string;
    /** `result`: frase de resultado visível com o acordeão fechado. */
    items: { title: string; result?: string; topics: string[] }[];
  };

  /** Bloco de destaque em accent, com itens numerados. */
  highlight?: {
    eyebrow: string;
    title: string;
    lead?: string;
    items: string[];
  };

  /** Público-alvo (opcional). */
  audience?: {
    eyebrow: string;
    title: string;
    /** Texto simples, ou rótulo + descrição (Portal). */
    items: (string | { label: string; description: string })[];
    note?: string;
  };

  plans: {
    eyebrow: string;
    title: string;
    lead?: string;
    items: Lp3Plan[];
    /** Selo de prazo logo acima dos cards, ex. "Inscrições abertas". Opcional. */
    badge?: string;
    /** 4 cards lado a lado no desktop (2×2 abaixo de 1200px). Opt-in: a /licitaexpo
     *  tem 4 cards e segue no 3+1 de sempre. */
    fourColumns?: boolean;
    featured?: {
      highlightLabel: string;
      title: string;
      desc: string;
      chips: string[];
      priceLabel: string;
      price: string;
      priceNote?: string;
      /** Plano que o botão primário seleciona no formulário. */
      plan: string;
      ctaPrimary: string;
      ctaSecondary?: string;
    };
    comparison?: {
      itemsLabel: string;
      columns: { name: string; price: string; sub?: string; highlighted?: boolean }[];
      rows: { label: string; cells: (boolean | string)[] }[];
    };
    paymentNote?: string;
    footnote?: string;
  };

  form: {
    eyebrow: string;
    title: string;
    meta?: string;
    formId: string;
    produto?: string;
    paginaOrigem?: string;
    tituloProduto?: string;
    /** Slug enviado como `c` quando a URL não traz `?c=`. */
    campaignFallback: string;
    /** String = valor e rótulo iguais; objeto separa o rótulo exibido do valor
     *  enviado ao n8n (ex. rótulo "Ao vivo", valor "Online ao vivo").
     *  Sem a chave (preço único, /licitaexpo-2027): sem select e sem
     *  `plano_interesse` no payload. */
    planOptions?: (string | { value: string; label: string })[];
    /** Campo opcional (toggle obrigatório → `Modalidade_Preferida`). */
    modalidade?: {
      label: string;
      /** Valores enviados no payload (`Modalidade_Preferida`). */
      options: [string, string];
      /** Rótulos exibidos nos botões; sem isso, mostra o próprio valor. */
      labels?: [string, string];
    };
    /** Select "Seu vínculo" (opt-in, mesmo shape do lp2). Quando presente
     *  SUBSTITUI o toggle "É servidor público?": o payload manda `vinculo` e
     *  não manda Orgao_Publico (lib/lp/lead.ts decide pela presença da chave;
     *  o n8n fechava como "Perdido" quem marcava "Não" no toggle). */
    vinculo?: { label: string; options: { value: string; label: string }[] };
    /** Filtro de servidor (opt-in, 04/12): troca o rótulo do toggle Sim/Não e,
     *  no "Não", envia o lead com `servidor: "nao"` mas mostra `naoMessage` no
     *  lugar do formulário, sem ir ao /obrigado (sem Lead no Pixel). */
    servidor?: { label: string; naoMessage: string };
    /** Exemplo do campo Órgão. Sem a chave, vale o texto padrão do Form. */
    orgaoPlaceholder?: string;
    submitLabel: string;
    /** "Como funciona": passos numerados na coluna ao lado do formulário. */
    steps?: { title: string; items: string[] };
    /** `mode: "notice"`: aviso acima do botão, sem caixa para marcar, e
     *  `consentimento` vai sempre com `value` (ex. "aviso-v1"). Sem `mode`,
     *  checkbox obrigatório (só a /licitaexpo, até a parte 2 do UX-C). */
    consent: { label: ReactNode; value: string; mode?: "checkbox" | "notice" };
    thankYou: { url: string; withPii: false };
  };

  /** Perguntas frequentes em acordeão (depois do formulário). */
  faq?: {
    eyebrow?: string;
    title: string;
    items: { q: string; a: ReactNode }[];
  };

  footer: {
    logoSrc: string;
    logoAlt: string;
    partnersLabel?: string;
    partners: { src: string; alt: string }[];
    legal: { href: string; label: string }[];
    social: {
      kind: "google" | "linkedin" | "instagram" | "youtube";
      href: string;
      label?: string;
    }[];
    copyright: string;
    /** Nome/CNPJ/endereço e WhatsApp do comercial (lib/lp/empresa.ts). */
    company?: { line: string; whatsapp: { href: string; label: string } };
  };

  stickyCta: {
    priceAnchor: string;
    label: string;
    href: string;
  };
}
