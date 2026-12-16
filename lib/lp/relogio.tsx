"use client";
import { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import { CLASSE_VIROU } from "./virada";

/* Troca de texto por data no navegador, pelo horário de Brasília, sem deploy.
   Uso: o layout da rota põe <AntesDaHidratacao> (virada.tsx) e <Relogio>; a
   página lê o estado com useNoRelogio. Depende do relógio do visitante, então
   vale só para exibição. */

/** Agora, em ms. `?simular=AAAA-MM-DD` (ou `AAAA-MM-DDTHH:MM`, horário de
 *  Brasília) troca a data só na tela: não é gravado nem usado no envio do lead.
 *  A mesma leitura está no script de virada.tsx. */
function agora(): number {
  const m = /^(\d{4}-\d{2}-\d{2})(T\d{2}:\d{2})?$/.exec(
    new URLSearchParams(window.location.search).get("simular") ?? "",
  );
  // Brasília é -03:00 o ano todo (sem horário de verão desde 2019).
  return (m && Date.parse(`${m[1]}${m[2] ?? "T00:00"}:00-03:00`)) || Date.now();
}

const Build = createContext<number | null>(null);

/** `build`: hora do build, vinda do layout (server). O HTML e a hidratação usam
 *  o mesmo valor, então não há divergência. */
export function Relogio({ build, children }: { build: number; children: React.ReactNode }) {
  useEffect(() => document.documentElement.classList.remove(CLASSE_VIROU), []);
  return <Build.Provider value={build}>{children}</Build.Provider>;
}

// Recalcula quando a aba volta a ficar visível e a cada 30 s (aba aberta na virada).
function subscribe(onChange: () => void): () => void {
  document.addEventListener("visibilitychange", onChange);
  const timer = window.setInterval(onChange, 30_000);
  return () => {
    document.removeEventListener("visibilitychange", onChange);
    window.clearInterval(timer);
  };
}

/** `fn(ms)` na data do build (HTML e hidratação) e, depois, na data de agora.
 *  `fn` precisa devolver um valor primitivo. */
export function useNoRelogio<T extends string | number | boolean>(fn: (ms: number) => T): T {
  const build = useContext(Build);
  if (build === null) throw new Error("useNoRelogio precisa do <Relogio> no layout da rota.");
  return useSyncExternalStore(
    subscribe,
    () => fn(agora()),
    () => fn(build),
  );
}

const ANO = new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", year: "numeric" });
/** Ano corrente em Brasília. */
export const anoEmBrasilia = (ms: number): number => Number(ANO.format(ms));
