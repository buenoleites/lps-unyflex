import { useSyncExternalStore } from "react";

/* Lotes de preço com virada automática por data. O site é estático: o lote
   vigente é calculado no navegador, nunca gravado no HTML do build. Depende do
   relógio do visitante, então vale só para exibição. */

export interface Lot {
  name: string;
  price: string;
  /** Valor numérico para o JSON-LD, ex. "2490". */
  priceValue: string;
  /** Prazo exibido, ex. "Até 30/12/2026". */
  period: string;
  /** Primeiro instante do lote (ISO com fuso). */
  validFrom?: string;
  /** Primeiro instante DEPOIS do lote (ISO com fuso). Sem a chave, não vence. */
  endsAt?: string;
}

/** Índice do lote vigente em `now` (ms). Os lotes vêm em ordem cronológica. */
export function getCurrentLot(lots: readonly Lot[], now: number): number {
  const i = lots.findIndex((lot) => !lot.endsAt || now < Date.parse(lot.endsAt));
  return i === -1 ? lots.length - 1 : i;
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

/** Índice do lote vigente; `null` no HTML estático e na hidratação. */
export function useCurrentLot(lots: readonly Lot[]): number | null {
  return useSyncExternalStore<number | null>(
    subscribe,
    () => getCurrentLot(lots, Date.now()),
    () => null,
  );
}
