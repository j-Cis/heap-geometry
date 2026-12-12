// ./drafts/d3/exact/exact.ts
//
// Liczba dokładna: suma wyrazów (ułamek zwykły) · (pierwiastek).
// Np. 1 + √2/2 → { "" : 1/1, "2^6" : 1/2 }. Zero = pusta mapa.

import { MapStrict, SetStrict } from "./collections.ts";
import {
  fr,
  type Fraction,
  frAdd,
  frApprox,
  frIsZero,
  frMul,
  frNeg,
} from "./number-fraction.ts";

import {
  compareKeys,
  type RadicalKey,
  RD_ONE_KEY,
  rdApprox,
  rdInverse,
  rdMul,
  rdOf,
  rdText,
  type RootDegree,
} from "./number-radical.ts";

export type Exact = ReadonlyMap<RadicalKey, Fraction>;

export const E_ZERO: Exact = new MapStrict();

export const exactOf = (q: Fraction, key: RadicalKey = RD_ONE_KEY): Exact =>
  frIsZero(q) ? E_ZERO : new MapStrict([[key, q]]);

export const exactInt = (n: bigint): Exact => exactOf(fr(n));

const put = (
  out: MapStrict<RadicalKey, Fraction>,
  key: RadicalKey,
  q: Fraction,
) => {
  const sum = frAdd(out.get(key) ?? [0n, 1n], q);
  if (frIsZero(sum)) out.delete(key);
  else out.set(key, sum);
};

export const eAdd = (a: Exact, b: Exact): Exact => {
  const out = new MapStrict(a);
  for (const [key, q] of b) put(out, key, q);
  return out;
};

export const eNeg = (a: Exact): Exact =>
  new MapStrict([...a].map(([key, q]) => [key, frNeg(q)]));

export const eSub = (a: Exact, b: Exact): Exact => eAdd(a, eNeg(b));

/** Mnożenie przez ułamek zwykły. */
export const eScale = (a: Exact, q: Fraction): Exact => {
  if (frIsZero(q)) return E_ZERO;
  return new MapStrict([...a].map(([key, c]) => [key, frMul(c, q)]));
};

export const eMul = (a: Exact, b: Exact): Exact => {
  const out = new MapStrict<RadicalKey, Fraction>();
  for (const [ka, qa] of a) {
    for (const [kb, qb] of b) {
      const [coef, key] = rdMul(ka, kb);
      put(out, key, frMul(frMul(qa, qb), fr(coef)));
    }
  }
  return out;
};

/** Odwrotność liczby jednowyrazowej (q·R); dla sumy wyrazów → undefined. */
export const eInv = (a: Exact): Exact | undefined => {
  if (a.size !== 1) return undefined;
  const [[key, [num, den]]] = [...a] as [[RadicalKey, Fraction]];
  if (num === 0n) return undefined;
  const [m, invKey] = rdInverse(key);
  return exactOf(fr(den, num * m), invKey);
};

export const eIsZero = (a: Exact): boolean => a.size === 0;

/** Przybliżenie — tylko do porównań znaku i sortowania, nie do przechowywania. */
export const eApprox = (a: Exact): number => {
  let value = 0;
  for (const [key, q] of a) value += frApprox(q) * rdApprox(key);
  return value;
};

/** Liczba całkowita (bez pierwiastków i ułamka) albo undefined. */
export const integerOf = (a: Exact): bigint | undefined => {
  if (a.size === 0) return 0n;
  if (a.size !== 1) return undefined;
  const q = a.get(RD_ONE_KEY);
  return q !== undefined && q[1] === 1n ? q[0] : undefined;
};

//--------------------------------------------------------------------------------------------------------------------
// ./drafts/d3/exact/exact_text.ts
//
// Zapis tekstowy liczby dokładnej, np. "-1/3", "√2", "2√3/5", "1+√2/2", "∛4".
// Ten sam zapis służy do wczytania i do wypisania; wypisany jest jednoznaczny.

const SIGN_DEGREE: Readonly<Record<string, RootDegree>> = {
  "√": 2,
  "∛": 3,
  "∜": 4,
  "⁶√": 6,
  "¹²√": 12,
};

/** [znak][współczynnik][pierwiastek liczba][/mianownik] */
const TERM =
  /([+-])?(\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)?(?:(¹²√|⁶√|√|∛|∜)(\d+))?(?:\/(\d+))?/y;

const absB = (a: bigint): bigint => a < 0n ? -a : a;

/** "0.25" → 1/4, "1e-7" → 1/10000000 — dokładnie tak, jak zapisano. */
const decimalToFraction = (text: string): Fraction => {
  const [mantissa, exp = "0"] = text.toLowerCase().split("e");
  const [whole, frac = ""] = mantissa!.split(".");
  const shift = Number(exp) - frac.length;
  const digits = BigInt(whole! + frac);
  return shift >= 0
    ? fr(digits * 10n ** BigInt(shift))
    : fr(digits, 10n ** BigInt(-shift));
};

/** Wczytuje zapis tekstowy. Błędny zapis → RangeError. */
export const exactParse = (input: string): Exact => {
  const text = input.replace(/\s+/g, "").replaceAll("−", "-");
  if (text === "") throw new RangeError("Pusty zapis liczby");
  let result = E_ZERO;
  let pos = 0;
  while (pos < text.length) {
    TERM.lastIndex = pos;
    const m = TERM.exec(text);
    const [all = "", sign, coef, root, radicand, den] = m ?? [];
    const needsSign = pos > 0 && sign === undefined;
    if (all === "" || (coef === undefined && root === undefined) || needsSign) {
      throw new RangeError(
        `Nie rozumiem zapisu "${input}" od miejsca ${pos + 1}`,
      );
    }
    let q = coef === undefined ? fr(1n) : decimalToFraction(coef);
    if (sign === "-") q = [-q[0], q[1]];
    if (den !== undefined) q = frMul(q, fr(1n, BigInt(den)));
    if (root === undefined) {
      result = eAdd(result, exactOf(q));
    } else {
      const [outside, key] = rdOf(BigInt(radicand!), SIGN_DEGREE[root]!);
      result = eAdd(result, exactOf(frMul(q, fr(outside)), key));
    }
    pos += all.length;
  }
  return result;
};

/** Zapis jednoznaczny: najpierw część wymierna, potem pierwiastki w stałej kolejności. */
export const exactText = (a: Exact): string => {
  if (a.size === 0) return "0";
  const terms = [...a].sort(([x], [y]) => compareKeys(x, y));
  return terms
    .map(([key, [num, den]], i) => {
      const rad = rdText(key);
      const n = absB(num);
      const body =
        (key === RD_ONE_KEY ? `${n}` : `${n === 1n ? "" : n}${rad}`) +
        (den === 1n ? "" : `/${den}`);
      if (num < 0n) return `-${body}`;
      return i === 0 ? body : `+${body}`;
    })
    .join("");
};

//--------------------------------------------------------------------------------------------------------------------

// ./drafts/d3/exact/coord.ts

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
