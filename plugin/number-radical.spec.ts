// ./plugin/number-radical.spec.ts

import { assertAlmostEquals, assertEquals, assertThrows } from "@std/assert";
import {
  type RadicalKey,
  RD_DEGREE_OF_SIGN,
  RD_ONE_KEY,
  RD_SIGN,
  rdApprox,
  rdCompareKeys,
  rdInverse,
  rdMul,
  rdOf,
  rdText,
} from "./number-radical.ts";

/** Klucz pierwiastka z rdOf, bez współczynnika. */
const key = (radicand: bigint, degree: 2 | 3 | 4 | 6 | 12): RadicalKey =>
  rdOf(radicand, degree)[1];

Deno.test("rdOf — część całkowita przed pierwiastkiem i klucz", () => {
  assertEquals<readonly [bigint, string]>(rdOf(2n, 2), [1n, "2^6"]); // √2
  assertEquals<readonly [bigint, string]>(rdOf(8n, 2), [2n, "2^6"]); // √8 = 2√2
  assertEquals<readonly [bigint, string]>(rdOf(4n, 2), [2n, ""]); // √4 = 2
  assertEquals<readonly [bigint, string]>(rdOf(4n, 4), [1n, "2^6"]); // ∜4 = √2
  assertEquals<readonly [bigint, string]>(rdOf(16n, 3), [2n, "2^4"]); // ∛16 = 2∛2
  assertEquals<readonly [bigint, string]>(rdOf(6n, 2), [1n, "2^6.3^6"]); // √6
});

Deno.test("rdOf — pod pierwiastkiem liczba ≤ 0 → błąd", () => {
  assertThrows(() => rdOf(0n, 2), RangeError);
  assertThrows(() => rdOf(-2n, 3), RangeError);
});

Deno.test("rdMul — iloczyn pierwiastków", () => {
  assertEquals<readonly [bigint, string]>(rdMul(key(2n, 2), key(2n, 2)), [
    2n,
    "",
  ]); // √2·√2 = 2
  assertEquals<readonly [bigint, string]>(rdMul(key(2n, 2), key(2n, 3)), [
    1n,
    "2^10",
  ]); // √2·∛2 = ⁶√32
  assertEquals<readonly [bigint, string]>(rdMul(key(2n, 2), key(3n, 2)), [
    1n,
    "2^6.3^6",
  ]); // √2·√3 = √6
});

Deno.test("rdInverse — 1/√2 = √2/2", () => {
  assertEquals<readonly [bigint, string]>(rdInverse(key(2n, 2)), [2n, "2^6"]);
});

Deno.test("rdText — zapis znakiem w najmniejszym stopniu", () => {
  assertEquals(rdText(RD_ONE_KEY), "");
  assertEquals(rdText(key(2n, 2)), "√2");
  assertEquals(rdText(key(2n, 3)), "∛2");
  assertEquals(rdText(key(2n, 4)), "∜2");
  assertEquals(rdText(key(6n, 2)), "√6");
  assertEquals(rdText(rdMul(key(2n, 2), key(2n, 3))[1]), "⁶√32");
});

Deno.test("rdApprox — przybliżenie", () => {
  assertAlmostEquals(rdApprox(key(2n, 2)), Math.SQRT2);
  assertAlmostEquals(rdApprox(key(2n, 3)), Math.cbrt(2));
  assertEquals(rdApprox(RD_ONE_KEY), 1);
});

Deno.test("rdCompareKeys — stały porządek, część wymierna pierwsza", () => {
  const keys = [key(3n, 2), key(2n, 2), RD_ONE_KEY].sort(rdCompareKeys);
  assertEquals<string[]>(keys, ["", "2^6", "3^6"]);
});

Deno.test("RD_DEGREE_OF_SIGN — odwrotność RD_SIGN", () => {
  for (const [degree, sign] of Object.entries(RD_SIGN)) {
    assertEquals(RD_DEGREE_OF_SIGN.get(sign), Number(degree));
  }
  assertEquals(RD_DEGREE_OF_SIGN.size, Object.keys(RD_SIGN).length);
});
