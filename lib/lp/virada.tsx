/* Troca de texto por data, parte do servidor (layout da rota). O site é
   estático: o HTML sai com o texto da data do BUILD e o navegador corrige na
   hidratação (lib/lp/relogio.tsx). Entre um e outro, quem abre a página depois
   de uma virada veria o texto vencido por alguns instantes; este script roda
   antes do primeiro paint e deixa invisíveis os trechos com `data-virada`
   nesse caso. O <Relogio> tira a classe quando o texto já está certo.

   Sem "use client" de propósito: o layout (server) precisa do valor. */

export const CLASSE_VIROU = "lp-virou";

/** `viradas`: instantes ISO (com fuso) em que o texto muda. */
export function AntesDaHidratacao({ build, viradas }: { build: number; viradas: string[] }) {
  // A leitura de ?simular= repete a de relogio.tsx: mudou lá, mude aqui.
  const js = `(function(){try{var m=/^(\\d{4}-\\d{2}-\\d{2})(T\\d{2}:\\d{2})?$/.exec(new URLSearchParams(location.search).get("simular")||""),n=(m&&Date.parse(m[1]+(m[2]||"T00:00")+":00-03:00"))||Date.now(),b=${build};if(${JSON.stringify(
    viradas.map((v) => Date.parse(v)),
  )}.some(function(v){return(b>=v)!==(n>=v)}))document.documentElement.classList.add("${CLASSE_VIROU}")}catch(e){}})();`;
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `.${CLASSE_VIROU} [data-virada]{visibility:hidden}` }} />
      <script dangerouslySetInnerHTML={{ __html: js }} />
    </>
  );
}
