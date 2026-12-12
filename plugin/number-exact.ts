// ./plugin/number-exact.ts
//
// Dwie postacie liczby dokładnej:
// - Exact    — dla człowieka: liczba całkowita albo tekst ("-1/3", "√2/2", "1+∛2").
// - ExactRaw — dla komputera, do liczenia: mapa pierwiastek → ułamek zwykły,
//   np. 1 + √2/2 → { "" => [1n, 1n], "2^6" => [1n, 2n] }. Zero = pusta mapa.

import { MapStrict } from "./collections.ts";
import { bigAbs } from "./number-bigint.ts";
import {
  fr,
  FR_ZERO,
  type Fraction,
  frAdd,
  frApprox,
  frIsZero,
  frMul,
  frNeg,
} from "./number-fraction.ts";

import {
  type RadicalKey,
  RD_DEGREE_OF_SIGN,
  RD_ONE_KEY,
  rdApprox,
  rdCompareKeys,
  rdInverse,
  rdMul,
  rdOf,
  rdText,
} from "./number-radical.ts";

/** Liczba dokładna dla komputera (do liczenia): pierwiastek → ułamek zwykły. */
export type ExactRaw = ReadonlyMap<RadicalKey, Fraction>;

export const E_RAW_ZERO: ExactRaw = new MapStrict();

export const exactRawOf = (
  q: Fraction,
  key: RadicalKey = RD_ONE_KEY,
): ExactRaw => frIsZero(q) ? E_RAW_ZERO : new MapStrict([[key, q]]);

export const exactRawInt = (n: bigint): ExactRaw => exactRawOf(fr(n));

const put = (
  out: MapStrict<RadicalKey, Fraction>,
  key: RadicalKey,
  q: Fraction,
) => {
  const sum = frAdd(out.get(key) ?? FR_ZERO, q);
  if (frIsZero(sum)) out.delete(key);
  else out.set(key, sum);
};

export const eRawAdd = (a: ExactRaw, b: ExactRaw): ExactRaw => {
  const out = new MapStrict(a);
  for (const [key, q] of b) put(out, key, q);
  return out;
};

export const eRawNeg = (a: ExactRaw): ExactRaw =>
  new MapStrict([...a].map(([key, q]) => [key, frNeg(q)]));

export const eRawSub = (a: ExactRaw, b: ExactRaw): ExactRaw =>
  eRawAdd(a, eRawNeg(b));

/** Mnożenie przez ułamek zwykły. */
export const eRawScale = (a: ExactRaw, q: Fraction): ExactRaw => {
  if (frIsZero(q)) return E_RAW_ZERO;
  return new MapStrict([...a].map(([key, c]) => [key, frMul(c, q)]));
};

export const eRawMul = (a: ExactRaw, b: ExactRaw): ExactRaw => {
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
export const eRawInv = (a: ExactRaw): ExactRaw | undefined => {
  if (a.size !== 1) return undefined;
  const [[key, [num, den]]] = [...a] as [[RadicalKey, Fraction]];
  if (num === 0n) return undefined;
  const [m, invKey] = rdInverse(key);
  return exactRawOf(fr(den, num * m), invKey);
};

export const eRawIsZero = (a: ExactRaw): boolean => a.size === 0;

/** Przybliżenie — tylko do porównań znaku i sortowania, nie do przechowywania. */
export const eRawApprox = (a: ExactRaw): number => {
  let value = 0;
  for (const [key, q] of a) value += frApprox(q) * rdApprox(key);
  return value;
};

/** Czy liczba jest dodatnia (różna od zera; znak z przybliżenia). */
export const eRawIsPositive = (a: ExactRaw): boolean =>
  !eRawIsZero(a) && eRawApprox(a) > 0;

/** Liczba całkowita (bez pierwiastków i ułamka) albo undefined. */
export const eRawIntegerOf = (a: ExactRaw): bigint | undefined => {
  if (a.size === 0) return 0n;
  if (a.size !== 1) return undefined;
  const q = a.get(RD_ONE_KEY);
  return q !== undefined && q[1] === 1n ? q[0] : undefined;
};

// ═══ zapis tekstowy ExactRaw ═════════════════════════════════════════════════════════════════════
//
// Zapis tekstowy liczby dokładnej, np. "-1/3", "√2", "2√3/5", "1+√2/2", "∛4".
// Ten sam zapis służy do wczytania i do wypisania; wypisany jest jednoznaczny.

/** Znaki pierwiastków (z RD_SIGN), najdłuższe najpierw: ¹²√ przed √. */
const SIGNS = [...RD_DEGREE_OF_SIGN.keys()]
  .sort((a, b) => b.length - a.length)
  .join("|");

/** [znak][współczynnik][pierwiastek liczba][/mianownik] */
const TERM = new RegExp(
  `([+-])?(\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?)?(?:(${SIGNS})(\\d+))?(?:\\/(\\d+))?`,
  "y",
);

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
export const exactRawParse = (input: string): ExactRaw => {
  const text = input.replace(/\s+/g, "").replaceAll("−", "-");
  if (text === "") throw new RangeError("Pusty zapis liczby");
  let result = E_RAW_ZERO;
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
      result = eRawAdd(result, exactRawOf(q));
    } else {
      const [outside, key] = rdOf(
        BigInt(radicand!),
        RD_DEGREE_OF_SIGN.get(root)!,
      );
      result = eRawAdd(result, exactRawOf(frMul(q, fr(outside)), key));
    }
    pos += all.length;
  }
  return result;
};

/** Zapis jednoznaczny: najpierw część wymierna, potem pierwiastki w stałej kolejności. */
export const exactRawText = (a: ExactRaw): string => {
  if (a.size === 0) return "0";
  const terms = [...a].sort(([x], [y]) => rdCompareKeys(x, y));
  return terms
    .map(([key, [num, den]], i) => {
      const rad = rdText(key);
      const n = bigAbs(num);
      const body =
        (key === RD_ONE_KEY ? `${n}` : `${n === 1n ? "" : n}${rad}`) +
        (den === 1n ? "" : `/${den}`);
      if (num < 0n) return `-${body}`;
      return i === 0 ? body : `+${body}`;
    })
    .join("");
};

// ═══ Exact (dla człowieka) ↔ ExactRaw (dla komputera) ════════════════════════════════════════════

/**
 * Liczba dokładna dla człowieka: liczba całkowita (1) albo tekst
 * ("1", "-1/3", "√2/2", "1+∛2"). Na wyjściu: całkowite jako number, reszta jako tekst.
 */
export type Exact = number | string;

/** Exact → ExactRaw. Liczba z kropką bierze zapis dziesiętny dosłownie: 0.5 → 1/2. */
export const exactToRaw = (c: Exact): ExactRaw => {
  if (typeof c === "string") return exactRawParse(c);
  if (!Number.isFinite(c)) {
    throw new RangeError(`Wartość ${c} nie jest liczbą skończoną`);
  }
  return Number.isInteger(c)
    ? exactRawInt(BigInt(c))
    : exactRawParse(String(c));
};

/** ExactRaw → Exact. */
export const exactFromRaw = (a: ExactRaw): Exact => {
  const n = eRawIntegerOf(a);
  return n !== undefined && n <= BigInt(Number.MAX_SAFE_INTEGER) &&
      n >= BigInt(Number.MIN_SAFE_INTEGER)
    ? Number(n)
    : exactRawText(a);
};

/** Jednoznaczny tekst liczby Exact — do kluczy map ("2/4" i "1/2" → "1/2"). */
export const exactKey = (c: Exact): string => exactRawText(exactToRaw(c));
