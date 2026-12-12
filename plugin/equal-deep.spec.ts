// ./plugin/equal-deep.spec.ts

import { assertEquals } from "@std/assert";
import { ReadonlyMapStrict, ReadonlySetStrict } from "./collections.ts";
import { equalDeep } from "./equal-deep.ts";

const cycle = (): unknown[] => {
  const a: unknown[] = [1];
  a.push(a);
  return a;
};

const CASES:
  readonly (readonly [name: string, a: unknown, b: unknown, equal: boolean])[] =
    [
      ["tekst: te same", ["a", "b"], ["a", "b"], true],
      ["tekst: inna wartość", ["a", "b"], ["a", "c"], false],
      ["tekst: inna kolejność", ["a", "b"], ["b", "a"], false],
      ["tekst: inna długość", ["a"], ["a", "b"], false],
      ["liczby: te same", [1, 2], [1, 2], true],
      ["liczby: inna wartość", [1, 2], [1, 3], false],
      ["liczby: NaN = NaN", [NaN], [NaN], true],
      ["liczby: 0 i -0", [0], [-0], true],
      ["liczby: Infinity", [Infinity], [Infinity], true],
      ["liczba i tekst", [1], ["1"], false],
      ["boolean: te same", [true, false], [true, false], true],
      ["boolean: inna wartość", [true], [false], false],
      ["true i 1", [true], [1], false],
      ["mieszane: te same", ["a", 1, true, null, undefined], [
        "a",
        1,
        true,
        null,
        undefined,
      ], true],
      ["null i undefined", [null], [undefined], false],
      // deno-lint-ignore no-sparse-arrays
      ["pusta pozycja i undefined", [, 1], [undefined, 1], false],
      ["bigint", [1n], [1n], true],
      ["bigint i liczba", [1n], [1], false],
      ["symbol ten sam", [Symbol.for("s")], [Symbol.for("s")], true],
      ["symbol dwa osobne", [Symbol("s")], [Symbol("s")], false],
      ["tablica w tablicy", [[1, "a"]], [[1, "b"]], false],
      ["obiekt w tablicy: te same", [{ x: 1 }], [{ x: 1 }], true],
      ["obiekt w tablicy: inne", [{ x: 1 }], [{ x: 2 }], false],
      ["funkcja w tablicy", [() => 1], [() => 2], false],
      ["Set: ta sama zawartość", new Set([1, 2]), new Set([1, 2]), true],
      ["Set: inna kolejność", new Set([1, 2]), new Set([2, 1]), true],
      ["Set: inna zawartość", new Set([1]), new Set([2]), false],
      ["Set: inny rozmiar", new Set([1]), new Set([1, 2]), false],
      ["Set tablic: te same", new Set([[1], [2]]), new Set([[2], [1]]), true],
      [
        "Set tablic: [1],[1] i [1],[2]",
        new Set([[1], [1]]),
        new Set([[1], [2]]),
        false,
      ],
      ["Set w tablicy: inne", [new Set([1])], [new Set([2])], false],
      [
        "Map: ta sama",
        new Map([[1, "a"], [2, "b"]]),
        new Map([[2, "b"], [1, "a"]]),
        true,
      ],
      ["Map: inna wartość", new Map([[1, "a"]]), new Map([[1, "b"]]), false],
      ["Map: inny klucz", new Map([[1, 1]]), new Map([[2, 1]]), false],
      [
        "Map z kluczem-tablicą",
        new Map([[[1, 2], "a"]]),
        new Map([[[1, 2], "a"]]),
        true,
      ],
      ["Map w tablicy: inne", [new Map([[1, 1]])], [new Map([[2, 2]])], false],
      ["Date: ta sama", new Date(5), new Date(5), true],
      ["Date: inna", new Date(0), new Date(1), false],
      ["Date w tablicy: inne", [new Date(0)], [new Date(1)], false],
      ["Date: obie błędne", new Date(NaN), new Date(NaN), true],
      ["Set i Map", new Set(), new Map(), false],
      ["obiekt zawierający sam siebie", cycle(), cycle(), true],
      [
        "ReadonlyMapStrict: ta sama zawartość",
        new ReadonlyMapStrict([[1, "a"], [2, "b"]]),
        new ReadonlyMapStrict([[2, "b"], [1, "a"]]),
        true,
      ],
      [
        "ReadonlyMapStrict: inna zawartość",
        new ReadonlyMapStrict([[1, 2]]),
        new ReadonlyMapStrict([[3, 4]]),
        false,
      ],
      [
        "ReadonlySetStrict: ta sama zawartość",
        new ReadonlySetStrict([[1], [2]]),
        new ReadonlySetStrict([[2], [1]]),
        true,
      ],
      [
        "ReadonlySetStrict: inna zawartość",
        new ReadonlySetStrict([1]),
        new ReadonlySetStrict([2]),
        false,
      ],
    ];

for (const [name, a, b, equal] of CASES) {
  Deno.test(`equalDeep — ${name}`, () => {
    assertEquals(equalDeep(a, b), equal);
  });
}

/** Obiekt z polem `x` i getterem `g`, który liczy swoje wywołania. */
const withGetter = (x: number, calls: { n: number }): object =>
  Object.defineProperty({ x }, "g", {
    enumerable: false,
    get: () => ++calls.n,
  });

Deno.test("equalDeep — gettery nie są wywoływane", () => {
  const calls = { n: 0 };
  assertEquals(equalDeep(withGetter(1, calls), withGetter(1, calls)), true);
  assertEquals(equalDeep(withGetter(1, calls), withGetter(2, calls)), false);
  assertEquals(calls.n, 0);
});

Deno.test("equalDeep — getter i zwykłe pole o tej samej nazwie są różne", () => {
  const calls = { n: 0 };
  assertEquals(equalDeep(withGetter(1, calls), { x: 1, g: 0 }), false);
});
