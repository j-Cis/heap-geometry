// ./plugin/hash-deep.spec.ts

import { assertEquals } from "@std/assert";
import { ReadonlyMapStrict, ReadonlySetStrict } from "./collections.ts";
import { equalDeep } from "./equal-deep.ts";
import { hashDeep } from "./hash-deep.ts";

const cycle = (): unknown[] => {
  const a: unknown[] = [1];
  a.push(a);
  return a;
};

/** Pary równe według equalDeep — muszą mieć ten sam skrót. */
const EQUAL: readonly (readonly [name: string, a: unknown, b: unknown])[] = [
  ["0 i -0", 0, -0],
  ["NaN", NaN, NaN],
  ["tablice", [1, "a", [2n]], [1, "a", [2n]]],
  ["obiekt: inna kolejność pól", { x: 1, y: 2 }, { y: 2, x: 1 }],
  ["Set: inna kolejność", new Set([[1], [2]]), new Set([[2], [1]])],
  [
    "Map: inna kolejność",
    new Map([[1, "a"], [2, "b"]]),
    new Map([[2, "b"], [1, "a"]]),
  ],
  ["Date", new Date(5), new Date(5)],
  [
    "ReadonlyMapStrict",
    new ReadonlyMapStrict([[1, "a"], [2, "b"]]),
    new ReadonlyMapStrict([[2, "b"], [1, "a"]]),
  ],
  [
    "ReadonlySetStrict",
    new ReadonlySetStrict([1, 2]),
    new ReadonlySetStrict([2, 1]),
  ],
  ["obiekt zawierający sam siebie", cycle(), cycle()],
];

for (const [name, a, b] of EQUAL) {
  Deno.test(`hashDeep — równe wartości, ten sam skrót: ${name}`, () => {
    assertEquals(equalDeep(a, b), true);
    assertEquals(hashDeep(a), hashDeep(b));
  });
}

Deno.test("hashDeep — getter nie jest wywoływany", () => {
  let calls = 0;
  const o = Object.defineProperty({}, "g", {
    enumerable: false,
    get: () => ++calls,
  });
  hashDeep(o);
  assertEquals(calls, 0);
});
