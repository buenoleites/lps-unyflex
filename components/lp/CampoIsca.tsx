import { CAMPO_ISCA } from "@/lib/lp/antirrobo";

/** Campo-isca (honeypot): invisível para pessoas e leitores de tela; robô que
 *  preenche tudo cai nele (lib/lp/antirrobo.ts). Sem display:none nem
 *  type=hidden, que os robôs pulam. Estilo inline: vale no lp, lp2, lp3 e nas
 *  rotas com CSS próprio. */
export default function CampoIsca() {
  return (
    <div
      aria-hidden="true"
      style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }}
    >
      <input type="text" name={CAMPO_ISCA} defaultValue="" tabIndex={-1} autoComplete="off" aria-hidden="true" />
    </div>
  );
}
