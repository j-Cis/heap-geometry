// ./drafts/d3/exact/coord.ts

import { type Exact, exactInt, integerOf } from "$TypeScriptExtend$";
import { exactParse, exactText } from "$TypeScriptExtend$";

/**
 * Współrzędna: liczba całkowita (1) albo zapis dokładny ("1", "-1/3", "√2/2", "1+∛2").
 * Na wyjściu: całkowite jako number, reszta jako tekst.
 */
export type Coord = number | string;

/** Coord → liczba dokładna. Liczba z kropką bierze zapis dziesiętny dosłownie: 0.5 → 1/2. */
export const toExact = (c: Coord): Exact => {
  if (typeof c === "string") return exactParse(c);
  if (!Number.isFinite(c)) {
    throw new RangeError(`Współrzędna ${c} nie jest liczbą`);
  }
  return Number.isInteger(c) ? exactInt(BigInt(c)) : exactParse(String(c));
};

/** Liczba dokładna → Coord. */
export const toCoord = (a: Exact): Coord => {
  const n = integerOf(a);
  return n !== undefined && n <= BigInt(Number.MAX_SAFE_INTEGER) &&
      n >= BigInt(Number.MIN_SAFE_INTEGER)
    ? Number(n)
    : exactText(a);
};

/** Jednoznaczny tekst współrzędnej — do kluczy map. */
export const coordKey = (c: Coord): string => exactText(toExact(c));
