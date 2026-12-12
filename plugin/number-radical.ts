// ./plugin/number-radical.ts
//
// Pierwiastek niewymierny zapisany jako iloczyn liczb pierwszych w potęgach
// e/12 (0 < e < 12). Wspólny mianownik 12 obejmuje √ (6/12), ∛ (4/12),
// ∜ (3/12) i ich iloczyny. Postać kanoniczna: każda wartość ma jeden zapis.

import { MapStrict } from "./collections.ts";

/** Stopnie pierwiastka, które umiemy zapisać znakiem. */
export type RootDegree = 2 | 3 | 4 | 6 | 12;

export const RD_SIGN: Readonly<Record<RootDegree, string>> = {
  2: "√",
  3: "∛",
  4: "∜",
  6: "⁶√",
  12: "¹²√",
};

const DEGREES: readonly RootDegree[] = [2, 3, 4, 6, 12];

/** Znak pierwiastka → stopień (odwrotność RD_SIGN). */
export const RD_DEGREE_OF_SIGN: ReadonlyMap<string, RootDegree> = new MapStrict(
  DEGREES.map((d) => [RD_SIGN[d], d]),
);

/** Kanoniczny klucz pierwiastka, np. "2^6" = √2, "2^4.3^6" = ∛2·√3; "" = 1. */
export type RadicalKey = string & { readonly __radical: unique symbol };

export const RD_ONE_KEY = "" as RadicalKey;

type Powers = MapStrict<bigint, number>;

const factor = (n: bigint): MapStrict<bigint, bigint> => {
  const out = new MapStrict<bigint, bigint>();
  let rest = n;
  for (let p = 2n; p * p <= rest; p += p === 2n ? 1n : 2n) {
    while (rest % p === 0n) {
      out.set(p, (out.get(p) ?? 0n) + 1n);
      rest /= p;
    }
  }
  if (rest > 1n) out.set(rest, (out.get(rest) ?? 0n) + 1n);
  return out;
};

const toKey = (powers: Powers): RadicalKey =>
  [...powers]
    .filter(([, e]) => e !== 0)
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([p, e]) => `${p}^${e}`)
    .join(".") as RadicalKey;

const fromKey = (key: RadicalKey): Powers => {
  const out: Powers = new MapStrict();
  if (key === RD_ONE_KEY) return out;
  for (const part of key.split(".")) {
    const [p, e] = part.split("^");
    out.set(BigInt(p!), Number(e));
  }
  return out;
};

/**
 * Rozkłada potęgi (w dwunastych) na część całkowitą (współczynnik)
 * i resztę niewymierną (klucz).
 */
const normalize = (
  twelfths: ReadonlyMap<bigint, bigint>,
): readonly [coef: bigint, key: RadicalKey] => {
  let coef = 1n;
  const rest: Powers = new MapStrict();
  for (const [p, t] of twelfths) {
    coef *= p ** (t / 12n);
    const e = Number(t % 12n);
    if (e !== 0) rest.set(p, e);
  }
  return [coef, toKey(rest)];
};

/** ᵈ√n dla n > 0: [część całkowita wyciągnięta przed pierwiastek, klucz]. */
export const rdOf = (
  radicand: bigint,
  degree: RootDegree,
): readonly [coef: bigint, key: RadicalKey] => {
  if (radicand <= 0n) {
    throw new RangeError(
      `Pod pierwiastkiem musi być liczba > 0, jest ${radicand}`,
    );
  }
  const step = BigInt(12 / degree);
  const twelfths = new MapStrict<bigint, bigint>();
  for (const [p, e] of factor(radicand)) twelfths.set(p, e * step);
  return normalize(twelfths);
};

/** Iloczyn dwóch pierwiastków: [współczynnik całkowity, klucz]. */
export const rdMul = (
  a: RadicalKey,
  b: RadicalKey,
): readonly [coef: bigint, key: RadicalKey] => {
  const sum = new MapStrict<bigint, bigint>();
  for (const [p, e] of fromKey(a)) sum.set(p, BigInt(e));
  for (const [p, e] of fromKey(b)) sum.set(p, (sum.get(p) ?? 0n) + BigInt(e));
  return normalize(sum);
};

/** 1 / R = R' / m, gdzie m całkowite: [m, klucz R']. */
export const rdInverse = (
  key: RadicalKey,
): readonly [den: bigint, key: RadicalKey] => {
  let den = 1n;
  const inv: Powers = new MapStrict();
  for (const [p, e] of fromKey(key)) {
    den *= p;
    inv.set(p, 12 - e);
  }
  return [den, toKey(inv)];
};

/** Zapis znakiem: najmniejszy stopień, przy którym pod pierwiastkiem jest liczba całkowita. */
export const rdText = (key: RadicalKey): string => {
  if (key === RD_ONE_KEY) return "";
  const powers = fromKey(key);
  const degree = DEGREES.find((d) =>
    [...powers.values()].every((e) => (e * d) % 12 === 0)
  )!;
  let radicand = 1n;
  for (const [p, e] of powers) radicand *= p ** BigInt((e * degree) / 12);
  return `${RD_SIGN[degree]}${radicand}`;
};

/** Przybliżenie — tylko do porównań znaku i sortowania. */
export const rdApprox = (key: RadicalKey): number => {
  let value = 1;
  for (const [p, e] of fromKey(key)) value *= Number(p) ** (e / 12);
  return value;
};

/** Porządek kluczy w zapisie tekstowym (stały, by tekst był jednoznaczny). */
export const rdCompareKeys = (a: RadicalKey, b: RadicalKey): number =>
  a < b ? -1 : a > b ? 1 : 0;
