// ./plugin/collections.spec.ts

import { assert, assertEquals, assertFalse } from "@std/assert";
import {
  MapStrict,
  ReadonlyMapStrict,
  ReadonlySetStrict,
  SetStrict,
} from "./collections.ts";

// zestaw z opisu w collections.ts
const K: [string, string][] = [["1/6", "5/6"], ["1/6", "5/6"]];
const KV: [[string, string], { id: number; xyz: (number | string)[] }][] = [
  [["1/6", "5/6"], { id: 17, xyz: [0, 0, "-2/3"] }],
  [["1/6", "5/6"], { id: 17, xyz: [0, 0, "-2/3"] }],
];

// ── SetStrict ─────────────────────────────────────────────────────

Deno.test("SetStrict — powtórzona wartość zapisana raz (Set zapisuje dwa razy)", () => {
  assertEquals(new Set(K).size, 2);
  assertEquals(new SetStrict(K).size, 1);
});

Deno.test("SetStrict — has i delete porównują zawartość", () => {
  const s = new SetStrict<[string, string]>([["a", "b"]]);
  assert(s.has(["a", "b"]));
  assertFalse(s.has(["b", "a"]));
  assert(s.delete(["a", "b"]));
  assertEquals(s.size, 0);
  assertFalse(s.delete(["a", "b"]));
});

Deno.test("SetStrict — add zwraca ten sam zbiór i nie dubluje", () => {
  const s = new SetStrict<number[]>();
  assert(s.add([1]).add([1]) === s);
  assertEquals(s.size, 1);
});

Deno.test("SetStrict — zbiory jako wartości", () => {
  const s = new SetStrict([new Set([1]), new Set([2]), new Set([1])]);
  assertEquals(s.size, 2);
});

// ── MapStrict ─────────────────────────────────────────────────────

Deno.test("MapStrict — powtórzony klucz zapisany raz (Map zapisuje dwa razy)", () => {
  assertEquals(new Map(KV).size, 2);
  assertEquals(new MapStrict(KV).size, 1);
});

Deno.test("MapStrict — get, has i delete porównują zawartość klucza", () => {
  const m = new MapStrict<[string, string], number>([[["a", "b"], 1]]);
  assertEquals(m.get(["a", "b"]), 1);
  assert(m.has(["a", "b"]));
  assertFalse(m.has(["b", "a"]));
  assertEquals(m.get(["b", "a"]), undefined);
  assert(m.delete(["a", "b"]));
  assertEquals(m.size, 0);
});

Deno.test("MapStrict — klucze-zbiory", () => {
  const m = new MapStrict([[new Set(["a"]), 1], [new Set(["b"]), 2]]);
  assertEquals(m.size, 2);
  assertEquals(m.get(new Set(["b"])), 2);
});

// ── ReadonlySetStrict ─────────────────────────────────────────────

Deno.test("ReadonlySetStrict — bez powtórzeń, odczyt", () => {
  const s = new ReadonlySetStrict(K);
  assertEquals(s.size, 1);
  assert(s.has(["1/6", "5/6"]));
  assertEquals([...s], [["1/6", "5/6"]]);
});

Deno.test("ReadonlySetStrict — nie ma add / delete / clear", () => {
  const s = new ReadonlySetStrict([1]);
  assertFalse("add" in s);
  assertFalse("delete" in s);
  assertFalse("clear" in s);
});

Deno.test("ReadonlySetStrict — działania na zbiorach porównują zawartość", () => {
  const s = new ReadonlySetStrict<number[]>([[1], [2]]);
  assertEquals([...s.union(new Set([[3], [1]]))], [[1], [2], [3]]);
  assertEquals([...s.intersection(new Set([[2], [7]]))], [[2]]);
  assertEquals([...s.difference(new Set([[1]]))], [[2]]);
  assertEquals([...s.symmetricDifference(new Set([[2], [9]]))], [[1], [9]]);
  assert(s.isSubsetOf(new Set([[1], [2], [3]])));
  assert(s.isSupersetOf(new Set([[1]])));
  assert(s.isDisjointFrom(new Set([[5]])));
  assertFalse(s.isDisjointFrom(new Set([[1]])));
});

Deno.test("ReadonlySetStrict — console.log pokazuje prawdziwą nazwę", () => {
  assert(
    Deno.inspect(new ReadonlySetStrict(K)).startsWith("ReadonlySetStrict(1)"),
  );
  assertEquals(
    Deno.inspect(new ReadonlySetStrict()),
    "ReadonlySetStrict(0) {}",
  );
});

// ── ReadonlyMapStrict ─────────────────────────────────────────────

Deno.test("ReadonlyMapStrict — bez powtórzeń, odczyt", () => {
  const m = new ReadonlyMapStrict(KV);
  assertEquals(m.size, 1);
  assertEquals(m.get(["1/6", "5/6"]), { id: 17, xyz: [0, 0, "-2/3"] });
  assert(m.has(["1/6", "5/6"]));
});

Deno.test("ReadonlyMapStrict — nie ma set / delete / clear", () => {
  const m = new ReadonlyMapStrict([[1, 2]]);
  assertFalse("set" in m);
  assertFalse("delete" in m);
  assertFalse("clear" in m);
});

Deno.test("ReadonlyMapStrict — forEach przechodzi wszystkie pary", () => {
  const seen: [string, number][] = [];
  new ReadonlyMapStrict([["a", 1], ["b", 2]]).forEach((v, k) =>
    seen.push([k, v])
  );
  assertEquals(seen, [["a", 1], ["b", 2]]);
});

Deno.test("ReadonlyMapStrict — console.log pokazuje prawdziwą nazwę", () => {
  assert(
    Deno.inspect(new ReadonlyMapStrict(KV)).startsWith("ReadonlyMapStrict(1)"),
  );
  assertEquals(
    Deno.inspect(new ReadonlyMapStrict()),
    "ReadonlyMapStrict(0) {}",
  );
});
