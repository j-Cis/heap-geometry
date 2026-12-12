// ./drafts/d3/exact/exact_text.ts
//
// Zapis tekstowy liczby dokładnej, np. "-1/3", "√2", "2√3/5", "1+√2/2", "∛4".
// Ten sam zapis służy do wczytania i do wypisania; wypisany jest jednoznaczny.

import { addE, E_ZERO, type Exact, exactOf } from "./exact.ts";
import { mulR, rat, type Rational } from "./rational.ts";
import {
  compareKeys,
  ONE_KEY,
  radicalOf,
  radicalText,
  type RootDegree,
} from "./radical.ts";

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
const decimalToRational = (text: string): Rational => {
  const [mantissa, exp = "0"] = text.toLowerCase().split("e");
  const [whole, frac = ""] = mantissa!.split(".");
  const shift = Number(exp) - frac.length;
  const digits = BigInt(whole! + frac);
  return shift >= 0
    ? rat(digits * 10n ** BigInt(shift))
    : rat(digits, 10n ** BigInt(-shift));
};

/** Wczytuje zapis tekstowy. Błędny zapis → RangeError. */
export const parseExact = (input: string): Exact => {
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
    let q = coef === undefined ? rat(1n) : decimalToRational(coef);
    if (sign === "-") q = [-q[0], q[1]];
    if (den !== undefined) q = mulR(q, rat(1n, BigInt(den)));
    if (root === undefined) {
      result = addE(result, exactOf(q));
    } else {
      const [outside, key] = radicalOf(BigInt(radicand!), SIGN_DEGREE[root]!);
      result = addE(result, exactOf(mulR(q, rat(outside)), key));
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
      const rad = radicalText(key);
      const n = absB(num);
      const body = (key === ONE_KEY ? `${n}` : `${n === 1n ? "" : n}${rad}`) +
        (den === 1n ? "" : `/${den}`);
      if (num < 0n) return `-${body}`;
      return i === 0 ? body : `+${body}`;
    })
    .join("");
};
