/* Antirrobô dos formulários (pedido do Sistemas, 14/12/2026). Quem parece robô
   vê a mesma tela de sucesso, mas não vai ao n8n nem dispara o Lead. Nada disto
   entra no payload (lib/lp/lead.ts não muda).

   O nome do campo-isca não pode lembrar "empresa", "organização", "e-mail"...:
   o preenchimento automático do navegador reconhece essas palavras e
   preencheria a isca de uma pessoa real, que seria descartada em silêncio. */
export const CAMPO_ISCA = "website";

/** Marca do /obrigado que não dispara o Lead (ver app/obrigado/layout.tsx). No
 *  hash, e não na sessão: recarregar a página também não dispara, e nada sobra
 *  para um envio real seguinte. */
export const HASH_SEM_LEAD = "#sem-lead";

const TEMPO_MINIMO_MS = 3000;

// Este módulo roda quando o JS da página carrega; antes disso o formulário nem
// responde. performance.now() não muda se o relógio do aparelho for ajustado.
const CARREGOU_EM = performance.now();

/** Isca preenchida, ou envio menos de 3 s depois de a página carregar. Chamar
 *  antes de qualquer `await` do submit. */
export function pareceRobo(form: HTMLFormElement): boolean {
  const isca = new FormData(form).get(CAMPO_ISCA);
  return Boolean(isca) || performance.now() - CARREGOU_EM < TEMPO_MINIMO_MS;
}

export function irParaObrigadoSemLead(url = "/obrigado"): void {
  window.location.href = `${url}${HASH_SEM_LEAD}`;
}
