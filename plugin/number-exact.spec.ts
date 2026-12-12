// ./plugin/number-exact.spec.ts

import {
  assert,
  assertAlmostEquals,
  assertEquals,
  assertFalse,
  assertThrows,
} from "@std/assert";
import {
  E_RAW_ZERO,
  eRawAdd,
  eRawApprox,
  eRawIntegerOf,
  eRawInv,
  eRawIsPositive,
  eRawIsZero,
  eRawMul,
  eRawNeg,
  eRawScale,
  eRawSub,
  exactFromRaw,
  exactKey,
  exactRawInt,
  exactRawParse,
  exactRawText,
  exactToRaw,
} from "./number-exact.ts";

/** Tekst → ExactRaw → tekst (postać jednoznaczna). */
const t = (text: string): string => exactRawText(exactRawParse(text));
const raw = exactRawParse;

// ═══ zapis tekstowy ══════════════════════════════════════════════════════════════════════════════

const TEXT: readonly (readonly [input: string, canonical: string])[] = [
  ["-1/3", "-1/3"],
  ["1", "1"],
  ["0", "0"],
  ["2/4", "1/2"],
  ["√8", "2√2"],
  ["√2/2", "√2/2"],
  ["2√3/5", "2√3/5"],
  ["1+√2", "1+√2"],
  ["-√2/2+1", "1-√2/2"],
  ["∛16", "2∛2"],
  ["∜4", "√2"],
  ["∛2+∛2", "2∛2"],
  ["√12-2√3", "0"],
  ["0.25", "1/4"],
  ["1e-7", "1/10000000"],
  ["-2.5√2", "-5√2/2"],
  ["⁶√32", "⁶√32"],
  [" 1 + √2 ", "1+√2"],
  ["1 − √2", "1-√2"],
];

for (const [input, canonical] of TEXT) {
  Deno.test(`exactRawParse / exactRawText — "${input}" → "${canonical}"`, () => {
    assertEquals(t(input), canonical);
  });
}

const BAD: readonly string[] = ["", "abc", "1++2", "2/0", "√0", "1/3√2"];

for (const input of BAD) {
  Deno.test(`exactRawParse — błędny zapis "${input}" → RangeError`, () => {
    assertThrows(() => exactRawParse(input), RangeError);
  });
}

// ═══ działania na ExactRaw ═══════════════════════════════════════════════════════════════════════

Deno.test("eRawAdd, eRawSub, eRawNeg", () => {
  assertEquals(exactRawText(eRawAdd(raw("1/2"), raw("√2"))), "1/2+√2");
  assertEquals(exactRawText(eRawSub(raw("√2"), raw("√8/2"))), "0");
  assertEquals(exactRawText(eRawNeg(raw("1-√2"))), "-1+√2");
});

Deno.test("eRawMul — dokładne mnożenie pierwiastków", () => {
  assertEquals(exactRawText(eRawMul(raw("√2"), raw("√2"))), "2");
  assertEquals(exactRawText(eRawMul(raw("√2"), raw("∛2"))), "⁶√32");
  assertEquals(exactRawText(eRawMul(raw("1+√2"), raw("1-√2"))), "-1");
});

Deno.test("eRawScale — mnożenie przez ułamek zwykły", () => {
  assertEquals(exactRawText(eRawScale(raw("2+√2"), [1n, 2n])), "1+√2/2");
  assertEquals(eRawScale(raw("√2"), [0n, 1n]).size, 0);
});

Deno.test("eRawInv — odwrotność liczby jednowyrazowej", () => {
  assertEquals(exactRawText(eRawInv(raw("√2"))!), "√2/2");
  assertEquals(exactRawText(eRawInv(raw("-2/3"))!), "-3/2");
  assertEquals(eRawInv(raw("1+√2")), undefined);
  assertEquals(eRawInv(E_RAW_ZERO), undefined);
});

Deno.test("eRawIsZero, E_RAW_ZERO, exactRawInt", () => {
  assertEquals(eRawIsZero(E_RAW_ZERO), true);
  assertEquals(eRawIsZero(raw("√12-2√3")), true);
  assertEquals(eRawIsZero(raw("1/3")), false);
  assertEquals(exactRawText(exactRawInt(-5n)), "-5");
  assertEquals(exactRawText(E_RAW_ZERO), "0");
});

Deno.test("eRawIntegerOf — liczba całkowita albo undefined", () => {
  assertEquals(eRawIntegerOf(raw("4/2")), 2n);
  assertEquals(eRawIntegerOf(E_RAW_ZERO), 0n);
  assertEquals(eRawIntegerOf(raw("1/3")), undefined);
  assertEquals(eRawIntegerOf(raw("√4")), 2n);
  assertEquals(eRawIntegerOf(raw("1+√2")), undefined);
});

Deno.test("eRawApprox — przybliżenie", () => {
  assertAlmostEquals(eRawApprox(raw("1+√2")), 1 + Math.SQRT2);
  assertAlmostEquals(eRawApprox(raw("-1/3")), -1 / 3);
});

Deno.test("eRawIsPositive — znak liczby", () => {
  assert(eRawIsPositive(raw("√2-1")));
  assertFalse(eRawIsPositive(raw("1-√2")));
  assertFalse(eRawIsPositive(raw("0")));
});

// ═══ Exact (dla człowieka) ↔ ExactRaw (dla komputera) ════════════════════════════════════════════

Deno.test("exactFromRaw — całkowite jako number, reszta jako tekst", () => {
  assertEquals(exactFromRaw(raw("3")), 3);
  assertEquals(exactFromRaw(E_RAW_ZERO), 0);
  assertEquals(exactFromRaw(raw("-5")), -5);
  assertEquals(exactFromRaw(raw("4/2")), 2);
  assertEquals(exactFromRaw(raw("-2/3")), "-2/3");
  assertEquals(exactFromRaw(raw("√8")), "2√2");
  assertEquals(exactFromRaw(raw("1+√2/2")), "1+√2/2");
});

Deno.test("exactFromRaw — liczba całkowita poza zakresem number zostaje tekstem", () => {
  assertEquals(exactFromRaw(exactRawInt(2n ** 60n)), "1152921504606846976");
});

Deno.test("exactToRaw — number i tekst", () => {
  assertEquals(exactRawText(exactToRaw(-3)), "-3");
  assertEquals(exactRawText(exactToRaw(0.5)), "1/2");
  assertEquals(exactRawText(exactToRaw("√8")), "2√2");
  assertThrows(() => exactToRaw(Infinity), RangeError);
  assertThrows(() => exactToRaw(NaN), RangeError);
});

Deno.test("exactKey — ten sam tekst dla tej samej liczby", () => {
  assertEquals(exactKey("2/4"), "1/2");
  assertEquals(exactKey(0.5), "1/2");
  assertEquals(exactKey(-0), "0");
  assertEquals(exactKey("√8"), exactKey("2√2"));
});
