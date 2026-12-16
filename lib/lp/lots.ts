import { useNoRelogio } from "./relogio";

/* Lotes de preço com virada automática por data. O site é estático: o HTML
   sai com o lote da data do build e o navegador recalcula (lib/lp/relogio.tsx).
   Depende do relógio do visitante, então vale só para exibição. */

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

/** Índice do lote vigente. No HTML estático e na hidratação, o da data do build
 *  (lib/lp/relogio.tsx). */
export function useCurrentLot(lots: readonly Lot[]): number {
  return useNoRelogio((ms) => getCurrentLot(lots, ms));
}
