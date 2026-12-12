// ./plugin/number-fraction.spec.ts

import { assertEquals, assertThrows } from "@std/assert";
import {
  fr,
  FR_ZERO,
  frAdd,
  frApprox,
  frIsZero,
  frMul,
  frNeg,
  gcdB,
} from "./number-fraction.ts";

Deno.test("gcdB — największy wspólny dzielnik", () => {
  assertEquals(gcdB(12n, 18n), 6n);
  assertEquals(gcdB(-12n, 18n), 6n);
  assertEquals(gcdB(7n, 0n), 7n);
});

Deno.test("fr — ułamek zawsze skrócony, mianownik > 0", () => {
  assertEquals(fr(2n, 4n), [1n, 2n]);
  assertEquals(fr(1n, -2n), [-1n, 2n]);
  assertEquals(fr(-6n, -9n), [2n, 3n]);
  assertEquals(fr(5n), [5n, 1n]);
  assertEquals(fr(0n, 7n), [0n, 1n]);
});

Deno.test("fr — mianownik 0 → błąd", () => {
  assertThrows(() => fr(1n, 0n), RangeError);
});

Deno.test("frAdd, frMul, frNeg", () => {
  assertEquals(frAdd(fr(1n, 2n), fr(1n, 3n)), [5n, 6n]);
  assertEquals(frAdd(fr(1n, 2n), fr(-1n, 2n)), [0n, 1n]);
  assertEquals(frMul(fr(2n, 3n), fr(3n, 4n)), [1n, 2n]);
  assertEquals(frNeg(fr(1n, 3n)), [-1n, 3n]);
});

Deno.test("frIsZero, FR_ZERO", () => {
  assertEquals(frIsZero(FR_ZERO), true);
  assertEquals(frIsZero(fr(1n, 3n)), false);
});

Deno.test("frApprox — przybliżenie", () => {
  assertEquals(frApprox(fr(1n, 4n)), 0.25);
  assertEquals(frApprox(fr(-3n, 2n)), -1.5);
});
