import { WHATSAPP_COMERCIAL } from "@/lib/lp/empresa";

/* Apresentação comercial do LicitaExpo 2027 (PDF A4 para o comercial).

   FONTE do texto: doc do Bruno "LicitaExpo 2027 - Apresentação comercial"
   (Google Docs 13Jx_YMPkY12BswHywd06-tti9X84_z8gsI1eJRvfXCM, lido em
   03/12/2026), copiado literalmente. Pedido do Gustavo de 03/12/2026.

   O resto (datas, lotes, professores, como contratar, certificado, mínimo de
   inscrições) vem de ../content.tsx: nada repetido aqui. As datas dos lotes
   ficam SÓ em PRAZOS_LOTES, lá. */

export const DOC = {
  edicao: "6ª edição",
  chamada:
    "Traga um desafio real da sua equipe. Em 4 dias, você vai trabalhar com casos de contratação pública, revisar documentos e praticar decisões que fazem parte da rotina de quem planeja, licita, gere e fiscaliza contratos.",
  trilha: {
    titulo: "Monte sua trilha de aprendizagem",
    texto:
      "São oito painéis distribuídos em seis horários. Na quarta e na quinta à tarde, escolha um painel prático de imersão entre duas opções simultâneas. Cada participante acompanha seis painéis ao longo do evento.",
  },
  paraQuem: {
    titulo: "Para quem é o LicitaExpo",
    texto:
      "Equipes de compras e licitações, áreas requisitantes, gestores e fiscais de contratos, assessorias jurídicas, controle interno e lideranças de órgãos públicos.",
  },
  /** Na ordem de `modules.items` do content.tsx (mesmos 8 painéis). */
  paineis: [
    "Analise um caso de contratação e identifique quais impactos da reforma precisam ser apurados e documentados.",
    "Identifique retrabalho na fase preparatória e traga um problema da sua equipe para o Laboratório de Demandas.",
    "Identifique dez falhas em um processo simulado e proponha correções antes de avançar com a contratação.",
    "Acompanhe uma demonstração guiada do SICX e aplique o sistema a um caso prático de contratação pública.",
    "Defina quem deve agir diante de uma ocorrência contratual, quais registros produzir e como fundamentar as decisões.",
    "Reescreva trechos de um ETP ou TR e monte uma cesta de preços a partir das cotações do exercício.",
    "Monte o fluxo de ação para lidar com atraso, pedido de reequilíbrio ou inexecução, com responsáveis e registros por etapa.",
    "Pratique a comunicação e a distribuição de tarefas em situações de urgência e pressão entre setores.",
  ],
  fechamento: {
    titulo: "Leve sua equipe ao LicitaExpo 2027",
    texto:
      "Solicite uma proposta de participação para o seu órgão e escolha as oficinas mais alinhadas aos desafios da equipe.",
  },
};

/* CONTATO DO COMERCIAL (Gustavo, 03/12/2026): só o WhatsApp, o mesmo do
   rodapé das LPs. O link vem de lib/lp/empresa.ts (fonte única); o rótulo é o
   número como deve aparecer no PDF. Sem e-mail: não há um confirmado. */
export const COMERCIAL = {
  whatsapp: { label: "(41) 99758-7226", href: WHATSAPP_COMERCIAL.href },
};
