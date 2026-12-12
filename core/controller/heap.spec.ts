// ./core/controller/heap.spec.ts

import { assert, assertEquals, assertFalse, assertThrows } from "@std/assert";
import { equalDeep } from "$TypeScriptExtend$";
import {
  HeapKeys,
  HeapPoints,
  HeapSegments,
  type PointSpec,
  type SegmentSpec,
} from "./heap.ts";

/** Wywołuje f z wyciszonym console.log i zwraca to, co zostało wypisane. */
const captureLog = (f: () => void): unknown[][] => {
  const original = console.log;
  const out: unknown[][] = [];
  console.log = (...args: unknown[]) => void out.push(args);
  try {
    f();
  } finally {
    console.log = original;
  }
  return out;
};

/** Nowy stos punktów z własnym stosem kluczy. */
const newPoints = (): HeapPoints => new HeapPoints({ keys: new HeapKeys() });

/** Nowy stos odcinków; stos kluczy ten sam co w stosie punktów. */
const newSegments = (points: HeapPoints = newPoints()): HeapSegments =>
  new HeapSegments({ points, keys: points.keys });

// dane z playground.ts
const points14 = (a: number): PointSpec[] => [
  [[0, 0, a], "pZ⁺"],
  [[0, 0, -a], "pZ⁻"],
  [[0, a, 0], "pY⁺"],
  [[0, -a, 0], "pY⁻"],
  [[a, 0, 0], "pX⁺"],
  [[-a, 0, 0], "pX⁻"],
  [[a, -a, -a], "pW⁺"],
  [[-a, a, a], "pW⁻"],
  [[-a, -a, a], "pV⁺"],
  [[a, a, -a], "pV⁻"],
  [[-a, a, -a], "pU⁺"],
  [[a, -a, a], "pU⁻"],
  [[a, a, a], "pT⁺"],
  [[-a, -a, -a], "pT⁻"],
];

const segments7 = (a: number): SegmentSpec[] => [
  [[0, 0, -a], [0, 0, a], [4, 6], "🔵z"],
  [[0, -a, 0], [0, a, 0], [4, 6], "🟢y"],
  [[-a, 0, 0], [a, 0, 0], [4, 6], "🔴x"],
  [[-a, a, a], [a, -a, -a], [4, 6], "🟡w"],
  [[a, a, -a], [-a, -a, a], [4, 6], "🟤v"],
  [[a, -a, a], [-a, a, -a], [4, 6], "⚪u"],
  [[-a, -a, -a], [a, a, a], [4, 6], "🟣t"],
];

// ═══ HeapPoints ══════════════════════════════════════════════════════════════════════════════════

Deno.test("HeapPoints — na start punkt [0, 0, 0] o id 0", () => {
  const p = newPoints();
  assertEquals(p.get(0), { id: 0, xyz: [0, 0, 0], keys: [] });
  assertFalse(p.has(1));
});

Deno.test("HeapPoints.set — nowy punkt dostaje kolejne id", () => {
  const p = newPoints();
  assertEquals(p.set([1, 2, 3]), 1);
  assertEquals(p.set(["1/3", "√2", 0]), 2);
  assertEquals(p.get(2).xyz, ["1/3", "√2", 0]);
});

Deno.test("HeapPoints.set — punkt, który już jest → błąd (także zapisany inaczej)", () => {
  const p = newPoints();
  p.set(["1/2", 0, 0]);
  assertThrows(() => p.set(["1/2", 0, 0]), Error);
  assertThrows(() => p.set(["2/4", 0, 0]), Error);
  assertThrows(() => p.set([0.5, 0, 0]), Error);
  assertThrows(() => p.set([0, 0, 0]), Error);
});

Deno.test("HeapPoints.get / del — brak id → błąd", () => {
  const p = newPoints();
  assertThrows(() => p.get(9), RangeError);
  assertThrows(() => p.del(9), RangeError);
});

Deno.test("HeapPoints.del — usuwa punkt; id nie wraca", () => {
  const p = newPoints();
  const id = p.set([1, 1, 1]);
  p.del(id);
  assertFalse(p.has(id));
  assertEquals(p.getByXyzAll(1, 1, 1), []);
  assertEquals(p.set([1, 1, 1]), id + 1);
});

Deno.test("HeapPoints.get — wynik zamrożony", () => {
  const e = newPoints().get(0);
  assert(Object.isFrozen(e));
  assert(Object.isFrozen(e.xyz));
});

Deno.test("HeapPoints.getByXyzAll — punkt albo pusta lista", () => {
  const p = newPoints();
  p.set(["1/2", "-1/3", "√2"]);
  assertEquals(p.getByXyzAll("2/4", "-1/3", "√2").map((e) => e.id), [1]);
  assertEquals(p.getByXyzAll(0.5, "-1/3", "√2").map((e) => e.id), [1]);
  assertEquals(p.getByXyzAll(9, 9, 9), []);
});

Deno.test("HeapPoints.add — punkty z kluczami z callbacka", () => {
  const p = newPoints().add(points14, 1);
  assert(p.has(14));
  assertFalse(p.has(15));
  assertEquals(p.get(13).xyz, [1, 1, 1]);
  assertEquals(p.getByKeyOne("pZ⁺").xyz, [0, 0, 1]);
  assertEquals(p.getByKeyOne("pT⁻").id, 14);
});

Deno.test("HeapPoints.add — klucz opcjonalny, kilka kluczy, kilka zmiennych", () => {
  const p = newPoints().add(
    (a: number, b: number) => [[[a, 0, 0]], [[0, b, 0], ["k1", "k2"]]],
    1,
    2,
  );
  assertEquals(p.get(1), { id: 1, xyz: [1, 0, 0], keys: [] });
  assertEquals(p.get(2), { id: 2, xyz: [0, 2, 0], keys: ["k1", "k2"] });
});

Deno.test("HeapPoints.add — wszystkie albo żaden", () => {
  const p = newPoints().add(() => [[[1, 1, 1], "zajęty"]]);
  // punkt już jest
  assertThrows(() => p.add(() => [[[5, 5, 5]], [[0, 0, 0]]]), Error);
  // punkt powtórzony na liście (także zapisany inaczej)
  assertThrows(() => p.add(() => [[["1/2", 0, 0]], [[0.5, 0, 0]]]), Error);
  // klucz zajęty
  assertThrows(() => p.add(() => [[[5, 5, 5], "zajęty"]]), Error);
  // klucz powtórzony na liście
  assertThrows(() => p.add(() => [[[5, 5, 5], "k"], [[6, 6, 6], "k"]]), Error);
  assertEquals(p.getByXyzAll(5, 5, 5), []);
  assertEquals(p.getByXyzAll(6, 6, 6), []);
  assertFalse(p.has(2));
});

Deno.test("HeapPoints.addKeys — klucze dla istniejących punktów", () => {
  const p = newPoints().add(points14, 1).addKeys(
    (a: number) => [[[0, 0, 0], "p0"], [[a, a, a], ["pT⁺bis", "x"]]],
    1,
  );
  assertEquals(p.get(0).keys, ["p0"]);
  assertEquals(p.get(13).keys, ["pT⁺", "pT⁺bis", "x"]);
});

Deno.test("HeapPoints.addKeys — po id albo po współrzędnych, w jednej liście", () => {
  const p = newPoints().add(points14, 1).addKeys(
    () => [[0, "p0"], [13, "pT⁺bis"], [[1, 1, 1], "x"]],
  );
  assertEquals(p.get(0).keys, ["p0"]);
  assertEquals(p.get(13).keys, ["pT⁺", "pT⁺bis", "x"]);
});

Deno.test("HeapPoints.addKeys — brak punktu → błąd, nic nie dodane", () => {
  const p = newPoints();
  assertThrows(
    () => p.addKeys(() => [[[0, 0, 0], "p0"], [[7, 7, 7], "x"]]),
    RangeError,
  );
  assertThrows(() => p.addKeys(() => [[0, "p0"], [9, "x"]]), RangeError);
  assertEquals([...p.keyByUniqNum], []);
});

// ═══ klucze (HeapTrait) ══════════════════════════════════════════════════════════════════════════

Deno.test("keyByUniqNum — setter dodaje, getter zwraca id → klucze", () => {
  const p = newPoints();
  p.set([1, 0, 0]);
  p.keyByUniqNum = [1, "a"];
  p.keyByUniqNum = [1, "b"];
  p.keyByUniqNum = [0, "o"];
  assertEquals([...p.keyByUniqNum], [[1, ["a", "b"]], [0, ["o"]]]);
  assertEquals(p.get(1).keys, ["a", "b"]);
});

Deno.test("keyByUniqNum — klucz zajęty przez inne id albo brak id → błąd", () => {
  const p = newPoints();
  p.set([1, 0, 0]);
  p.keyByUniqNum = [0, "a"];
  assertThrows(() => (p.keyByUniqNum = [1, "a"]), Error);
  assertThrows(() => (p.keyByUniqNum = [9, "b"]), RangeError);
});

Deno.test("delKeys i delKeysByUniqNum", () => {
  const p = newPoints();
  p.set([1, 0, 0]);
  p.keyByUniqNum = [0, "a"];
  p.keyByUniqNum = [0, "b"];
  p.keyByUniqNum = [1, "c"];
  p.delKeys(["a", "brak"]);
  assertEquals(p.get(0).keys, ["b"]);
  p.delKeysByUniqNum(1);
  assertEquals(p.get(1).keys, []);
  assertThrows(() => p.delKeysByUniqNum(9), RangeError);
});

Deno.test("getByKeyOne — brak klucza → błąd", () => {
  assertThrows(() => newPoints().getByKeyOne("brak"), RangeError);
});

Deno.test("printHeap — wypisuje wszystkie pozycje i zwraca ten sam stos", () => {
  const p = newPoints();
  p.set([1, 1, 1]);
  let back: HeapPoints | undefined;
  const out = captureLog(() => {
    back = p.printHeap;
  });
  assert(back === p);
  assertEquals(out, [[[p.get(0), p.get(1)]]]);
});

// ═══ HeapSegments ════════════════════════════════════════════════════════════════════════════════

Deno.test("HeapSegments — stos punktów podpięty na stałe", () => {
  const points = newPoints();
  const s = newSegments(points);
  assert(s.points === points);
  // @ts-expect-error: points jest tylko do odczytu
  assertThrows(() => (s.points = newPoints()), TypeError);
});

Deno.test("keys — stos kluczy podpięty na stałe, ten sam w punktach i odcinkach", () => {
  const keys = new HeapKeys();
  const points = new HeapPoints({ keys });
  const s = new HeapSegments({ points, keys });
  assert(points.keys === keys);
  assert(s.keys === keys);
  // @ts-expect-error: keys jest tylko do odczytu
  assertThrows(() => (s.keys = new HeapKeys()), TypeError);
});

Deno.test("HeapSegments.set — końce trafiają do podpiętego stosu punktów", () => {
  const points = newPoints();
  const s = newSegments(points);
  assertEquals(s.set([[0, 0, 0], [2, 0, 0]]), 0);
  assertEquals(points.getByXyzAll(2, 0, 0).map((e) => e.id), [1]);
  const e = s.get(0);
  assertEquals([...e.inner], [
    [{ inc: 0, dec: 1 }, { id: 0, xyz: [0, 0, 0] }],
    [{ inc: 1, dec: 0 }, { id: 1, xyz: [2, 0, 0] }],
  ]);
  assertEquals(e.vectorSense, "inc");
  assertEquals(e.keys, []);
});

Deno.test("HeapSegments.set — A→B i B→A to ten sam odcinek; punkty w jednym miejscu → błąd", () => {
  const s = newSegments();
  s.set([[0, 0, 0], ["1/2", 0, 0]]);
  assertThrows(() => s.set([["1/2", 0, 0], [0, 0, 0]]), Error);
  assertThrows(() => s.set([[0, 0, 0], ["2/4", 0, 0]]), Error);
  assertThrows(() => s.set([[1, 2, 3], [1, 2, 3]]), Error);
});

Deno.test("HeapSegments — init: dzielniki 4 i 6, klucze", () => {
  const points = newPoints();
  const s = new HeapSegments({ points, keys: points.keys, init: segments7(1) });
  assert(s.has(6));
  assertFalse(s.has(7));
  // 1 + 14 końców + 7 odcinków × 6 punktów podziału (środek to [0, 0, 0])
  assert(points.has(56));
  assertFalse(points.has(57));
  assertEquals(s.getByKeyOne("🟡w").id, 3);
});

Deno.test("HeapSegments.add — to samo co init, przez callback", () => {
  const s = newSegments().add(segments7, 1);
  assertEquals(s.get(0).keys, ["🔵z"]);
  assertEquals(s.getByXyzAll(0, 0, 0).length, 7);
});

Deno.test("HeapSegments.add — dzielniki i klucz opcjonalne; kilka zmiennych", () => {
  const s = newSegments().add(
    (a: number, b: number) => [
      [[0, 0, 0], [a, 0, 0]],
      [[0, 0, 0], [0, b, 0], [2], ["k1", "k2"]],
    ],
    1,
    2,
  );
  assertEquals(s.get(0).inner.size, 2);
  assertEquals(s.get(1).keys, ["k1", "k2"]);
  assertEquals(s.get(1).inner.get({ inc: "1/2", dec: "1/2" })?.xyz, [0, 1, 0]);
});

Deno.test("HeapSegments.get — inner: { inc, dec } → punkt, od pierwszego do ostatniego", () => {
  const s = newSegments().add(segments7, 1);
  const inner = s.getByKeyOne("🟡w").inner;
  assertEquals([...inner.keys()], [
    { inc: 0, dec: 1 },
    { inc: "1/6", dec: "5/6" },
    { inc: "1/4", dec: "3/4" },
    { inc: "1/3", dec: "2/3" },
    { inc: "1/2", dec: "1/2" },
    { inc: "2/3", dec: "1/3" },
    { inc: "3/4", dec: "1/4" },
    { inc: "5/6", dec: "1/6" },
    { inc: 1, dec: 0 },
  ]);
  assertEquals([...inner.values()].map((p) => p.xyz), [
    [-1, 1, 1],
    ["-2/3", "2/3", "2/3"],
    ["-1/2", "1/2", "1/2"],
    ["-1/3", "1/3", "1/3"],
    [0, 0, 0],
    ["1/3", "-1/3", "-1/3"],
    ["1/2", "-1/2", "-1/2"],
    ["2/3", "-2/3", "-2/3"],
    [1, -1, -1],
  ]);
  assertEquals(inner.get({ inc: "1/3", dec: "2/3" })?.xyz, [
    "-1/3",
    "1/3",
    "1/3",
  ]);
});

Deno.test("HeapSegments.add — wszystkie albo żaden", () => {
  const points = newPoints();
  const s = newSegments(points).add(segments7, 1);
  // zajęty klucz
  assertThrows(() => s.add(() => [[[5, 5, 5], [6, 6, 6], [2], "🔵z"]]), Error);
  // zły dzielnik
  assertThrows(() => s.add(() => [[[5, 5, 5], [6, 6, 6], [2.5]]]), RangeError);
  // odcinek powtórzony na liście
  assertThrows(
    () =>
      s.add(() => [
        [[5, 5, 5], [6, 6, 6], [2]],
        [[6, 6, 6], [5, 5, 5], [2]],
      ]),
    Error,
  );
  // oba punkty w tym samym miejscu (także zapisane inaczej)
  assertThrows(() => s.add(() => [[["1/2", 0, 0], [0.5, 0, 0]]]), Error);
  assertFalse(s.has(7));
  assertEquals(points.getByXyzAll(5, 5, 5), []);
});

Deno.test("HeapSegments.getByXyzAll — wszystkie odcinki zawierające punkt", () => {
  const s = newSegments().add(segments7, 1);
  assertEquals(s.getByXyzAll(0, 0, 0).map((e) => e.id), [0, 1, 2, 3, 4, 5, 6]);
  assertEquals(s.getByXyzAll("-1/3", "1/3", "1/3").map((e) => e.id), [3]);
  assertEquals(s.getByXyzAll(9, 9, 9), []);
});

Deno.test("HeapSegments — vectorSenseReverse na odcinku z get", () => {
  const s = newSegments().add(segments7, 1);
  const before = s.get(3);
  assertEquals(before.vectorSenseReverse.vectorSense, "dec");
  assertEquals(s.get(3).vectorSense, "dec");
  assertEquals(before.vectorSense, "inc"); // wcześniejszy wynik get to migawka
  assertEquals(s.get(3).vectorSenseReverse.vectorSense, "inc");
  // klucze i kolejność punktów bez zmian
  assertEquals([...s.get(3).inner.keys()][0], { inc: 0, dec: 1 });
});

Deno.test("HeapSegments — vectorSenseReverse niewidoczny w console.log", () => {
  const s = newSegments();
  s.set([[0, 0, 0], [1, 0, 0]]);
  assertFalse(Object.keys(s.get(0)).includes("vectorSenseReverse"));
  assertFalse(Deno.inspect(s.get(0)).includes("vectorSenseReverse"));
});

Deno.test("HeapSegments.del — usuwa odcinek, punkty zostają; id nie wraca", () => {
  const points = newPoints();
  const s = newSegments(points);
  s.set([[0, 0, 0], [1, 0, 0]]);
  s.keyByUniqNum = [0, "k"];
  s.del(0);
  assertFalse(s.has(0));
  assert(points.has(1));
  assertThrows(() => s.getByKeyOne("k"), RangeError);
  assertEquals(s.set([[0, 0, 0], [1, 0, 0]]), 1);
});

Deno.test("HeapSegments — jeden stos punktów, wiele stosów odcinków", () => {
  const points = newPoints();
  const a = newSegments(points);
  const b = newSegments(points);
  a.set([[0, 0, 0], [1, 0, 0]]);
  b.set([[1, 0, 0], [2, 0, 0]]);
  assertEquals(b.get(0).inner.get({ inc: 0, dec: 1 })?.id, 1);
  assert(points.has(2));
  assertFalse(points.has(3));
});

// ═══ wspólny stos kluczy (HeapKeys) ══════════════════════════════════════════════════════════════

Deno.test("HeapKeys — klucz unikalny w punktach i odcinkach z tym samym HeapKeys", () => {
  const keys = new HeapKeys();
  const points = new HeapPoints({ keys });
  const s = new HeapSegments({ points, keys });
  points.keyByUniqNum = [0, "a"];
  s.set([[0, 0, 0], [1, 0, 0]]);
  assertThrows(() => (s.keyByUniqNum = [0, "a"]), Error);
  assertThrows(() => s.add(() => [[[2, 0, 0], [3, 0, 0], [], "a"]]), Error);
  assertThrows(() => points.add(() => [[[5, 5, 5], "a"]]), Error);
  // nic nie dodane
  assertFalse(s.has(1));
  assertEquals(points.getByXyzAll(5, 5, 5), []);
  assertEquals([...s.keyByUniqNum], []);
});

Deno.test("HeapKeys — różne HeapKeys: ten sam klucz dozwolony", () => {
  const a = newPoints();
  const b = newPoints();
  a.keyByUniqNum = [0, "k"];
  b.keyByUniqNum = [0, "k"];
  assertEquals(a.getByKeyOne("k").id, 0);
  assertEquals(b.getByKeyOne("k").id, 0);
});

Deno.test("getByKeyOne — klucz z innego stosu (ten sam HeapKeys) → błąd", () => {
  const points = newPoints();
  const s = newSegments(points);
  points.keyByUniqNum = [0, "p"];
  assertThrows(() => s.getByKeyOne("p"), RangeError);
});

Deno.test("delKeys — nie usuwa kluczy innego stosu", () => {
  const points = newPoints();
  const s = newSegments(points);
  points.keyByUniqNum = [0, "p"];
  s.delKeys("p");
  assertEquals(points.get(0).keys, ["p"]);
});

Deno.test("del — klucz usuniętej pozycji znowu wolny", () => {
  const points = newPoints();
  const s = newSegments(points);
  s.set([[0, 0, 0], [1, 0, 0]]);
  s.keyByUniqNum = [0, "k"];
  s.del(0);
  points.keyByUniqNum = [1, "k"];
  assertEquals(points.getByKeyOne("k").id, 1);
});

// ═══ uzupełnienia ════════════════════════════════════════════════════════════════════════════════

Deno.test("HeapPoints.addKeys — klucz innego punktu → błąd, nic nie dodane", () => {
  const p = newPoints().add(() => [[[1, 1, 1], "zajęty"]]);
  assertThrows(() => p.addKeys(() => [[0, "nowy"], [0, "zajęty"]]), Error);
  assertEquals(p.get(0).keys, []);
  assertThrows(() => p.addKeys(() => [[0, "k"], [1, "k"]]), Error);
  assertEquals(p.get(0).keys, []);
});

Deno.test("HeapSegments.add — odcinek, który już jest w stosie → błąd", () => {
  const s = newSegments();
  s.set([[0, 0, 0], [1, 0, 0]]);
  assertThrows(() => s.add(() => [[[1, 0, 0], [0, 0, 0]]]), Error);
  assertFalse(s.has(1));
});

Deno.test("equalDeep — odcinek porównany sam ze sobą; zwrot bez zmian", () => {
  const s = newSegments().add(segments7, 1);
  assert(equalDeep(s.get(3), s.get(3)));
  assertEquals(s.get(3).vectorSense, "inc");
  assertFalse(equalDeep(s.get(3), s.get(4)));
});
