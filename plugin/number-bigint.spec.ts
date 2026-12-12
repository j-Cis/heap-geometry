// ./plugin/number-bigint.spec.ts

import { assertEquals } from "@std/assert";
import { bigAbs, bigGcd } from "./number-bigint.ts";

Deno.test("bigAbs — wartość bezwzględna", () => {
  assertEquals(bigAbs(-5n), 5n);
  assertEquals(bigAbs(5n), 5n);
  assertEquals(bigAbs(0n), 0n);
});

Deno.test("bigGcd — największy wspólny dzielnik", () => {
  assertEquals(bigGcd(12n, 18n), 6n);
  assertEquals(bigGcd(-12n, 18n), 6n);
  assertEquals(bigGcd(7n, 0n), 7n);
});
