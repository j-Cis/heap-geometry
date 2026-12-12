// ./drafts/d3/exact/exact.ts
//
// Liczba dokładna: suma wyrazów (ułamek zwykły) · (pierwiastek).
// Np. 1 + √2/2 → { "" : 1/1, "2^6" : 1/2 }. Zero = pusta mapa.


import { MapStrict , SetStrict } from "../../../plugin/collections.ts";
import {
  addR,
  approxR,
  isZeroR,
  mulR,
  negR,
  rat,
  type Rational,
} from "./rational.ts";
import {
  approxRadical,
  inverseRadical,
  mulRadical,
  ONE_KEY,
  type RadicalKey,
} from "./radical.ts";

export type Exact = ReadonlyMap<RadicalKey, Rational>;

export const E_ZERO: Exact = new MapStrict();

export const exactOf = (q: Rational, key: RadicalKey = ONE_KEY): Exact =>
  isZeroR(q) ? E_ZERO : new MapStrict([[key, q]]);

export const exactInt = (n: bigint): Exact => exactOf(rat(n));

const put = (out: MapStrict<RadicalKey, Rational>, key: RadicalKey, q: Rational) => {
  const sum = addR(out.get(key) ?? [0n, 1n], q);
  if (isZeroR(sum)) out.delete(key);
  else out.set(key, sum);
};

export const addE = (a: Exact, b: Exact): Exact => {
  const out = new MapStrict(a);
  for (const [key, q] of b) put(out, key, q);
  return out;
};

export const negE = (a: Exact): Exact =>
  new MapStrict([...a].map(([key, q]) => [key, negR(q)]));

export const subE = (a: Exact, b: Exact): Exact => addE(a, negE(b));

/** Mnożenie przez ułamek zwykły. */
export const scaleE = (a: Exact, q: Rational): Exact => {
  if (isZeroR(q)) return E_ZERO;
  return new MapStrict([...a].map(([key, c]) => [key, mulR(c, q)]));
};

export const mulE = (a: Exact, b: Exact): Exact => {
  const out = new MapStrict<RadicalKey, Rational>();
  for (const [ka, qa] of a) {
    for (const [kb, qb] of b) {
      const [coef, key] = mulRadical(ka, kb);
      put(out, key, mulR(mulR(qa, qb), rat(coef)));
    }
  }
  return out;
};

/** Odwrotność liczby jednowyrazowej (q·R); dla sumy wyrazów → undefined. */
export const invE = (a: Exact): Exact | undefined => {
  if (a.size !== 1) return undefined;
  const [[key, [num, den]]] = [...a] as [[RadicalKey, Rational]];
  if (num === 0n) return undefined;
  const [m, invKey] = inverseRadical(key);
  return exactOf(rat(den, num * m), invKey);
};

export const isZeroE = (a: Exact): boolean => a.size === 0;

/** Przybliżenie — tylko do porównań znaku i sortowania, nie do przechowywania. */
export const approxE = (a: Exact): number => {
  let value = 0;
  for (const [key, q] of a) value += approxR(q) * approxRadical(key);
  return value;
};

/** Liczba całkowita (bez pierwiastków i ułamka) albo undefined. */
export const integerOf = (a: Exact): bigint | undefined => {
  if (a.size === 0) return 0n;
  if (a.size !== 1) return undefined;
  const q = a.get(ONE_KEY);
  return q !== undefined && q[1] === 1n ? q[0] : undefined;
};
