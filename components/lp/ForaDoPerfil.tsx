"use client";
import { useEffect, useRef } from "react";
import { SEJA_FORNECEDOR_URL } from "@/lib/lp/empresa";

/* Mensagem para quem responde "Não" no filtro de servidor
   (/licitaexpo-2027 e /imersao-executiva). Aparece no lugar do formulário, sem
   ir ao /obrigado: é lá que o Pixel dispara o Lead, então o "Não" nunca o
   dispara. O lead é enviado ao webhook antes, como no "Sim". O link do Seja
   Fornecedor só aparece quando SEJA_FORNECEDOR_URL (lib/lp/empresa.ts) for
   preenchido. */
export default function ForaDoPerfil({ message, className }: { message: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: "center" });
  }, []);

  return (
    <div ref={ref} className={className} role="status" tabIndex={-1}>
      <p>{message}</p>
      {SEJA_FORNECEDOR_URL ? (
        <p>
          <a href={SEJA_FORNECEDOR_URL}>Seja Fornecedor</a>
        </p>
      ) : null}
    </div>
  );
}
