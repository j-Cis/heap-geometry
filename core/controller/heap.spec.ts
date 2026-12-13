// ./core/controller/heap.spec.ts

import { assert, assertEquals, assertFalse, assertThrows } from "@std/assert";
import { equalDeep, SetStrict } from "$TypeScriptExtend$";
import {
  FIRST_KEY,
  HeapPoints,
  HeapPolygons,
  HeapSegments,
  HeapSymbols,
  LAST_KEY,
  type PointSpec,
  type PolygonValue,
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

/** Klucze do testów: symbole z etykietami (stosy w testach mają osobne HeapSymbols). */
const K = {
  pZ_p: Symbol("pZ⁺"),
  pZ_n: Symbol("pZ⁻"),
  pY_p: Symbol("pY⁺"),
  pY_n: Symbol("pY⁻"),
  pX_p: Symbol("pX⁺"),
  pX_n: Symbol("pX⁻"),
  pW_p: Symbol("pW⁺"),
  pW_n: Symbol("pW⁻"),
  pV_p: Symbol("pV⁺"),
  pV_n: Symbol("pV⁻"),
  pU_p: Symbol("pU⁺"),
  pU_n: Symbol("pU⁻"),
  pT_p: Symbol("pT⁺"),
  pT_n: Symbol("pT⁻"),
  z: Symbol("🔵z"),
  y: Symbol("🟢y"),
  x: Symbol("🔴x"),
  w: Symbol("🟡w"),
  v: Symbol("🟤v"),
  u: Symbol("⚪u"),
  t: Symbol("🟣t"),
  k1: Symbol("k1"),
  k2: Symbol("k2"),
  zajety: Symbol("zajęty"),
  k: Symbol("k"),
  p0: Symbol("p0"),
  pT_p_bis: Symbol("pT⁺bis"),
  extra: Symbol("x"),
  a: Symbol("a"),
  b: Symbol("b"),
  o: Symbol("o"),
  c: Symbol("c"),
  brak: Symbol("brak"),
  p: Symbol("p"),
  nowy: Symbol("nowy"),
} as const;

/** Nowy stos punktów z własną pulą kluczy. */
const newPoints = (): HeapPoints => new HeapPoints({ keys: new HeapSymbols() });

/** Nowy stos odcinków; pula kluczy ta sama co w stosie punktów. */
const newSegments = (points: HeapPoints = newPoints()): HeapSegments =>
  new HeapSegments({ points, keys: points.keys });

// dane z playground.ts
const points14 = (a: number): PointSpec[] => [
  [[0, 0, a], K.pZ_p],
  [[0, 0, -a], K.pZ_n],
  [[0, a, 0], K.pY_p],
  [[0, -a, 0], K.pY_n],
  [[a, 0, 0], K.pX_p],
  [[-a, 0, 0], K.pX_n],
  [[a, -a, -a], K.pW_p],
  [[-a, a, a], K.pW_n],
  [[-a, -a, a], K.pV_p],
  [[a, a, -a], K.pV_n],
  [[-a, a, -a], K.pU_p],
  [[a, -a, a], K.pU_n],
  [[a, a, a], K.pT_p],
  [[-a, -a, -a], K.pT_n],
];

const segments7 = (a: number): SegmentSpec[] => [
  [[0, 0, -a], [0, 0, a], [4, 6], K.z],
  [[0, -a, 0], [0, a, 0], [4, 6], K.y],
  [[-a, 0, 0], [a, 0, 0], [4, 6], K.x],
  [[-a, a, a], [a, -a, -a], [4, 6], K.w],
  [[a, a, -a], [-a, -a, a], [4, 6], K.v],
  [[a, -a, a], [-a, a, -a], [4, 6], K.u],
  [[-a, -a, -a], [a, a, a], [4, 6], K.t],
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
  assertEquals(p.getByKeyOne(K.pZ_p).xyz, [0, 0, 1]);
  assertEquals(p.getByKeyOne(K.pT_n).id, 14);
});

Deno.test("HeapPoints.add — klucz opcjonalny, kilka kluczy, kilka zmiennych", () => {
  const p = newPoints().add(
    (a: number, b: number) => [[[a, 0, 0]], [[0, b, 0], [K.k1, K.k2]]],
    1,
    2,
  );
  assertEquals(p.get(1), { id: 1, xyz: [1, 0, 0], keys: [] });
  assertEquals(p.get(2), { id: 2, xyz: [0, 2, 0], keys: [K.k1, K.k2] });
});

Deno.test("HeapPoints.add — wszystkie albo żaden", () => {
  const p = newPoints().add(() => [[[1, 1, 1], K.zajety]]);
  // punkt już jest
  assertThrows(() => p.add(() => [[[5, 5, 5]], [[0, 0, 0]]]), Error);
  // punkt powtórzony na liście (także zapisany inaczej)
  assertThrows(() => p.add(() => [[["1/2", 0, 0]], [[0.5, 0, 0]]]), Error);
  // klucz zajęty
  assertThrows(() => p.add(() => [[[5, 5, 5], K.zajety]]), Error);
  // klucz powtórzony na liście
  assertThrows(() => p.add(() => [[[5, 5, 5], K.k], [[6, 6, 6], K.k]]), Error);
  assertEquals(p.getByXyzAll(5, 5, 5), []);
  assertEquals(p.getByXyzAll(6, 6, 6), []);
  assertFalse(p.has(2));
});

Deno.test("HeapPoints.addKeys — klucze dla istniejących punktów", () => {
  const p = newPoints().add(points14, 1).addKeys(
    (a: number) => [[[0, 0, 0], K.p0], [[a, a, a], [K.pT_p_bis, K.extra]]],
    1,
  );
  assertEquals(p.get(0).keys, [K.p0]);
  assertEquals(p.get(13).keys, [K.pT_p, K.pT_p_bis, K.extra]);
});

Deno.test("HeapPoints.addKeys — po id albo po współrzędnych, w jednej liście", () => {
  const p = newPoints().add(points14, 1).addKeys(
    () => [[0, K.p0], [13, K.pT_p_bis], [[1, 1, 1], K.extra]],
  );
  assertEquals(p.get(0).keys, [K.p0]);
  assertEquals(p.get(13).keys, [K.pT_p, K.pT_p_bis, K.extra]);
});

Deno.test("HeapPoints.addKeys — brak punktu → błąd, nic nie dodane", () => {
  const p = newPoints();
  assertThrows(
    () => p.addKeys(() => [[[0, 0, 0], K.p0], [[7, 7, 7], K.extra]]),
    RangeError,
  );
  assertThrows(() => p.addKeys(() => [[0, K.p0], [9, K.extra]]), RangeError);
  assertEquals([...p.keyByUniqNum], []);
});

// ═══ klucze (HeapTrait) ══════════════════════════════════════════════════════════════════════════

Deno.test("keyByUniqNum — setter dodaje, getter zwraca id → klucze", () => {
  const p = newPoints();
  p.set([1, 0, 0]);
  p.keyByUniqNum = [1, K.a];
  p.keyByUniqNum = [1, K.b];
  p.keyByUniqNum = [0, K.o];
  assertEquals([...p.keyByUniqNum], [[1, [K.a, K.b]], [0, [K.o]]]);
  assertEquals(p.get(1).keys, [K.a, K.b]);
});

Deno.test("keyByUniqNum — klucz zajęty przez inne id albo brak id → błąd", () => {
  const p = newPoints();
  p.set([1, 0, 0]);
  p.keyByUniqNum = [0, K.a];
  assertThrows(() => (p.keyByUniqNum = [1, K.a]), Error);
  assertThrows(() => (p.keyByUniqNum = [9, K.b]), RangeError);
});

Deno.test("delKeys i delKeysByUniqNum", () => {
  const p = newPoints();
  p.set([1, 0, 0]);
  p.keyByUniqNum = [0, K.a];
  p.keyByUniqNum = [0, K.b];
  p.keyByUniqNum = [1, K.c];
  p.delKeys([K.a, K.brak]);
  assertEquals(p.get(0).keys, [K.b]);
  p.delKeysByUniqNum(1);
  assertEquals(p.get(1).keys, []);
  assertThrows(() => p.delKeysByUniqNum(9), RangeError);
});

Deno.test("getByKeyOne — brak klucza → błąd", () => {
  assertThrows(() => newPoints().getByKeyOne(K.brak), RangeError);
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
  const keys = new HeapSymbols();
  const points = new HeapPoints({ keys });
  const s = new HeapSegments({ points, keys });
  assert(points.keys === keys);
  assert(s.keys === keys);
  // @ts-expect-error: keys jest tylko do odczytu
  assertThrows(() => (s.keys = new HeapSymbols()), TypeError);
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
  assertEquals(s.getByKeyOne(K.w).id, 3);
});

Deno.test("HeapSegments.add — to samo co init, przez callback", () => {
  const s = newSegments().add(segments7, 1);
  assertEquals(s.get(0).keys, [K.z]);
  assertEquals(s.getByXyzAll(0, 0, 0).length, 7);
});

Deno.test("HeapSegments.add — dzielniki i klucz opcjonalne; kilka zmiennych", () => {
  const s = newSegments().add(
    (a: number, b: number) => [
      [[0, 0, 0], [a, 0, 0]],
      [[0, 0, 0], [0, b, 0], [2], [K.k1, K.k2]],
    ],
    1,
    2,
  );
  assertEquals(s.get(0).inner.size, 2);
  assertEquals(s.get(1).keys, [K.k1, K.k2]);
  assertEquals(s.get(1).inner.get({ inc: "1/2", dec: "1/2" })?.xyz, [0, 1, 0]);
});

Deno.test("HeapSegments.get — inner: { inc, dec } → punkt, od pierwszego do ostatniego", () => {
  const s = newSegments().add(segments7, 1);
  const inner = s.getByKeyOne(K.w).inner;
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
  assertThrows(() => s.add(() => [[[5, 5, 5], [6, 6, 6], [2], K.z]]), Error);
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
  s.keyByUniqNum = [0, K.k];
  s.del(0);
  assertFalse(s.has(0));
  assert(points.has(1));
  assertThrows(() => s.getByKeyOne(K.k), RangeError);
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

// ═══ wspólna pula kluczy (HeapSymbols) ═══════════════════════════════════════════════════════════

Deno.test("HeapSymbols — klucz unikalny w punktach i odcinkach z tym samym HeapSymbols", () => {
  const keys = new HeapSymbols();
  const points = new HeapPoints({ keys });
  const s = new HeapSegments({ points, keys });
  points.keyByUniqNum = [0, K.a];
  s.set([[0, 0, 0], [1, 0, 0]]);
  assertThrows(() => (s.keyByUniqNum = [0, K.a]), Error);
  assertThrows(() => s.add(() => [[[2, 0, 0], [3, 0, 0], [], K.a]]), Error);
  assertThrows(() => points.add(() => [[[5, 5, 5], K.a]]), Error);
  // nic nie dodane
  assertFalse(s.has(1));
  assertEquals(points.getByXyzAll(5, 5, 5), []);
  assertEquals([...s.keyByUniqNum], []);
});

Deno.test("HeapSymbols — różne HeapSymbols: ten sam klucz dozwolony", () => {
  const a = newPoints();
  const b = newPoints();
  a.keyByUniqNum = [0, K.k];
  b.keyByUniqNum = [0, K.k];
  assertEquals(a.getByKeyOne(K.k).id, 0);
  assertEquals(b.getByKeyOne(K.k).id, 0);
});

Deno.test("getByKeyOne — klucz z innego stosu (ten sam HeapSymbols) → błąd", () => {
  const points = newPoints();
  const s = newSegments(points);
  points.keyByUniqNum = [0, K.p];
  assertThrows(() => s.getByKeyOne(K.p), RangeError);
});

Deno.test("delKeys — nie usuwa kluczy innego stosu", () => {
  const points = newPoints();
  const s = newSegments(points);
  points.keyByUniqNum = [0, K.p];
  s.delKeys(K.p);
  assertEquals(points.get(0).keys, [K.p]);
});

Deno.test("del — klucz usuniętej pozycji znowu wolny", () => {
  const points = newPoints();
  const s = newSegments(points);
  s.set([[0, 0, 0], [1, 0, 0]]);
  s.keyByUniqNum = [0, K.k];
  s.del(0);
  points.keyByUniqNum = [1, K.k];
  assertEquals(points.getByKeyOne(K.k).id, 1);
});

// ═══ uzupełnienia ════════════════════════════════════════════════════════════════════════════════

Deno.test("HeapPoints.addKeys — klucz innego punktu → błąd, nic nie dodane", () => {
  const p = newPoints().add(() => [[[1, 1, 1], K.zajety]]);
  assertThrows(() => p.addKeys(() => [[0, K.nowy], [0, K.zajety]]), Error);
  assertEquals(p.get(0).keys, []);
  assertThrows(() => p.addKeys(() => [[0, K.k], [1, K.k]]), Error);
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

// ═══ klucze-symbole i etykiety ═══════════════════════════════════════════════════════════════════

Deno.test("klucz bez etykiety (także pustej) → błąd, nic nie dodane", () => {
  const p = newPoints();
  assertThrows(() => (p.keyByUniqNum = [0, Symbol()]), TypeError);
  assertThrows(() => (p.keyByUniqNum = [0, Symbol("")]), TypeError);
  assertThrows(() => p.add(() => [[[1, 1, 1], Symbol()]]), TypeError);
  assertFalse(p.has(1));
  assertEquals(p.get(0).keys, []);
});

Deno.test("ta sama etykieta, inny symbol → błąd (także w innym stosie z tym samym HeapSymbols)", () => {
  const points = newPoints();
  const s = newSegments(points);
  s.set([[0, 0, 0], [1, 0, 0]]);
  points.keyByUniqNum = [0, K.a];
  assertThrows(() => (points.keyByUniqNum = [0, Symbol("a")]), Error);
  assertThrows(() => (s.keyByUniqNum = [0, Symbol("a")]), Error);
  assertEquals(points.get(0).keys, [K.a]);
  assertEquals(s.get(0).keys, []);
});

Deno.test("ta sama etykieta dla różnych symboli na jednej liście → błąd, nic nie dodane", () => {
  const p = newPoints();
  assertThrows(
    () => p.add(() => [[[1, 1, 1], Symbol("q")], [[2, 2, 2], Symbol("q")]]),
    Error,
  );
  assertFalse(p.has(1));
  assertEquals([...p.keyByUniqNum], []);
});

Deno.test("getByKeyOne — po etykiecie, tak samo jak po symbolu", () => {
  const s = newSegments().add(segments7, 1);
  assertEquals(s.getByKeyOne("🟡w").id, s.getByKeyOne(K.w).id);
  assertThrows(() => s.getByKeyOne("brak"), RangeError);
});

Deno.test("po odpięciu klucz zostaje w puli: etykieta zajęta, ten sam klucz można przypiąć", () => {
  const points = newPoints();
  const s = newSegments(points);
  points.keyByUniqNum = [0, K.a];
  points.delKeys(K.a);
  assertThrows(() => (points.keyByUniqNum = [0, Symbol("a")]), Error);
  points.keyByUniqNum = [0, K.a];
  assertEquals(points.getByKeyOne("a").keys, [K.a]);
  s.set([[0, 0, 0], [1, 0, 0]]);
  s.keyByUniqNum = [0, K.b];
  s.del(0);
  assertThrows(() => (points.keyByUniqNum = [1, Symbol("b")]), Error);
  points.keyByUniqNum = [1, K.b];
  assertEquals(points.getByKeyOne("b").id, 1);
});

// ═══ pula kluczy (HeapSymbols: add, dict, K, del) ════════════════════════════════════════════════

Deno.test("HeapSymbols.add — słownik nazw: dict() i K(), całość albo wybrane nazwy", () => {
  const k: HeapSymbols = new HeapSymbols();
  const z = Symbol("🔵z");
  const y = Symbol("🟢y");
  k.add({ z, y });
  const x = Symbol("🔴x");
  k.add({ x });
  assertEquals(k.dict(), { z, y, x });
  assertEquals(k.K(), { z, y, x });
  assertEquals(k.dict(["z", "x"]), { z, x });
  assertEquals(k.K(new SetStrict(["y"] as const)), { y });
  assertEquals(k.byLabel("🔴x"), x);
});

Deno.test("HeapSymbols.add — błędy, nic nie dodane", () => {
  const k: HeapSymbols = new HeapSymbols();
  const a = Symbol("a");
  k.add({ a });
  // nazwa zajęta (wyłapuje też edytor)
  // @ts-expect-error nazwa "a" jest już w słowniku
  assertThrows(() => k.add({ a: Symbol("a2") }), Error);
  // bez etykiety
  assertThrows(() => k.add({ b: Symbol() }), TypeError);
  // klucz już w puli
  assertThrows(() => k.add({ b: a }), Error);
  // etykieta innego klucza
  assertThrows(() => k.add({ b: Symbol("a") }), Error);
  // klucz albo etykieta dwa razy w jednym słowniku
  const c = Symbol("c");
  assertThrows(() => k.add({ b: c, d: c }), Error);
  assertThrows(() => k.add({ b: Symbol("e"), d: Symbol("e") }), Error);
  // wszystkie albo żaden
  assertThrows(() => k.add({ b: Symbol("b"), d: Symbol() }), TypeError);
  assertEquals(k.dict(), { a });
  assertEquals(k.byLabel("b"), undefined);
});

Deno.test("HeapSymbols — nowy klucz w stosie trafia do puli bez nazwy; po odpięciu zostaje", () => {
  const k: HeapSymbols = new HeapSymbols();
  const points = new HeapPoints({ keys: k });
  const s = new HeapSegments({ points, keys: k });
  const nowy = Symbol("nowy");
  points.add(() => [[[1, 1, 1], nowy]]);
  assertEquals(k.byLabel("nowy"), nowy);
  assertEquals(k.dict(), {});
  points.delKeys(nowy);
  assertEquals(k.byLabel("nowy"), nowy);
  assertThrows(() => (points.keyByUniqNum = [0, Symbol("nowy")]), Error);
  s.set([[0, 0, 0], [1, 0, 0]]);
  s.keyByUniqNum = [0, nowy];
  assertEquals(s.getByKeyOne("nowy").id, 0);
});

Deno.test("HeapSymbols.del — usuwa z puli razem z nazwą; etykieta znowu wolna", () => {
  const k: HeapSymbols = new HeapSymbols();
  const points = new HeapPoints({ keys: k });
  k.add({ a: Symbol("a"), b: Symbol("b") });
  const K1 = k.K();
  k.del(K1.a);
  assertEquals(Object.entries(k.dict()), [["b", K1.b]]);
  assertEquals(k.byLabel("a"), undefined);
  assertThrows(() => k.dict(["a"]), RangeError);
  points.keyByUniqNum = [0, Symbol("a")];
  assertEquals(points.getByKeyOne("a").id, 0);
});

Deno.test("HeapSymbols.del — klucz przypięty albo spoza puli → błąd, nic nie usunięte", () => {
  const k: HeapSymbols = new HeapSymbols();
  const points = new HeapPoints({ keys: k });
  k.add({ a: Symbol("a"), b: Symbol("b") });
  const K1 = k.K();
  points.keyByUniqNum = [0, K1.b];
  assertThrows(() => k.del([K1.a, K1.b]), Error);
  assertThrows(() => k.del([K1.a, Symbol("x")]), RangeError);
  assertEquals(k.dict(), K1);
  // odpięty — można usunąć
  points.delKeys(K1.b);
  k.del([K1.a, K1.b]);
  assertEquals(Object.keys(k.dict()), []);
});

// ═══ count ═══════════════════════════════════════════════════════════════════════════════════════

Deno.test("count — punkty: [0, 0, 0] od startu, dodawanie i usuwanie", () => {
  const p = newPoints();
  assertEquals(p.count, 1);
  p.add(() => [[[1, 1, 1]], [[2, 2, 2]]]);
  assertEquals(p.count, 3);
  p.del(1);
  assertEquals(p.count, 2);
});

Deno.test("count — odcinki: punkty podziału liczą się w punktach, nie w odcinkach", () => {
  const points = newPoints();
  const s = newSegments(points);
  assertEquals(s.count, 0);
  s.add(() => [[[0, 0, 0], [4, 0, 0], [4]]]);
  assertEquals(s.count, 1);
  assertEquals(points.count, 5);
  s.del(0);
  assertEquals(s.count, 0);
  assertEquals(points.count, 5);
});

Deno.test("count — pula kluczy: z nazwą i bez; odpięcie nie zmienia, del zmniejsza", () => {
  const k: HeapSymbols = new HeapSymbols();
  const points = new HeapPoints({ keys: k });
  assertEquals(k.count, 0);
  k.add({ a: Symbol("a"), b: Symbol("b") });
  const nowy = Symbol("nowy");
  points.keyByUniqNum = [0, nowy];
  assertEquals(k.count, 3);
  points.delKeys(nowy);
  assertEquals(k.count, 3);
  k.del(nowy);
  assertEquals(k.count, 2);
});

Deno.test("printCount — wypisuje count i zwraca ten sam stos (punkty, odcinki, pula)", () => {
  const k: HeapSymbols = new HeapSymbols();
  const points = new HeapPoints({ keys: k });
  const s = new HeapSegments({ points, keys: k });
  s.add(() => [[[0, 0, 0], [2, 0, 0], [2], K.x]]);
  let back: [HeapPoints, HeapSegments, HeapSymbols] | undefined;
  const out = captureLog(() => {
    back = [points.printCount, s.printCount, k.printCount];
  });
  assert(back?.[0] === points && back[1] === s && back[2] === k);
  assertEquals(out, [[3], [1], [1]]);
});

// ═══ HeapPolygons ════════════════════════════════════════════════════════════════════════════════

/** Nowy stos wielokątów z własnymi punktami i odcinkami (wspólna pula kluczy). */
const newPolygons = (): HeapPolygons => {
  const points = newPoints();
  const segments = newSegments(points);
  return new HeapPolygons({ keys: points.keys, points, segments });
};

/** Kwadrat na z = 1, rogi po kolei. */
const square: PolygonValue = [[1, 1, 1], [-1, 1, 1], [-1, -1, 1], [1, -1, 1]];

Deno.test("HeapPolygons.set — dodaje brakujące rogi i boki; zwrot normalnej inc", () => {
  const pg = newPolygons();
  const id = pg.set(square);
  assertEquals(pg.count, 1);
  assertEquals(pg.points.count, 5);
  assertEquals(pg.segments.count, 4);
  const e = pg.get(id);
  assertEquals(e.corners.map((c) => c.xyz), square);
  assertEquals(e.edges.length, 4);
  e.edges.forEach((sid, i) => {
    const s = pg.segments.get(sid);
    const ends = [s.inner.get(FIRST_KEY)?.id, s.inner.get(LAST_KEY)?.id];
    const want = [e.corners[i]!.id, e.corners[(i + 1) % 4]!.id];
    assert(equalDeep(ends, want) || equalDeep(ends, want.toReversed()));
  });
  assertEquals(e.normalSense, "inc");
  assertEquals(e.keys, []);
});

Deno.test("HeapPolygons — używa istniejących boków (także odwróconych)", () => {
  const pg = newPolygons();
  const s0 = pg.segments.set([[-1, 1, 1], [1, 1, 1]]);
  const e = pg.get(pg.set(square));
  assertEquals(e.edges[0], s0);
  assertEquals(pg.segments.count, 4);
  // drugi wielokąt ze wspólnym bokiem [1, 1, 1]–[-1, 1, 1]
  pg.set([[1, 1, 1], [-1, 1, 1], [-1, 1, -1], [1, 1, -1]]);
  assertEquals(pg.segments.count, 7);
});

Deno.test("HeapPolygons — ten sam wielokąt (inny róg startowy, odwrotny obieg) → błąd", () => {
  const pg = newPolygons();
  pg.set(square);
  const [a, b, c, d] = square;
  assertThrows(() => pg.set([c!, d!, a!, b!]), Error);
  assertThrows(() => pg.set([d!, c!, b!, a!]), Error);
  // na jednej liście
  const pg2 = newPolygons();
  assertThrows(() => pg2.add(() => [[square], [[b!, a!, d!, c!]]]), Error);
  assertEquals(pg2.count, 0);
});

Deno.test("HeapPolygons — błędne rogi → błąd, nic nie dodane", () => {
  const pg = newPolygons();
  // mniej niż 3 rogi
  assertThrows(() => pg.set([[0, 0, 0], [1, 0, 0]]), RangeError);
  // powtórzony róg (także zapisany inaczej)
  assertThrows(() => pg.set([[0, 0, 0], [1, 0, 0], ["0", 0, 0]]), Error);
  // wszystkie na jednej prostej
  assertThrows(() => pg.set([[0, 0, 0], [1, 0, 0], [2, 0, 0]]), Error);
  // nie w jednej płaszczyźnie
  assertThrows(
    () => pg.set([[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 1]]),
    Error,
    "płaszczyźnie",
  );
  // wklęsły
  assertThrows(
    () => pg.set([[0, 0, 0], [4, 0, 0], [4, 4, 0], [2, 1, 0], [0, 4, 0]]),
    Error,
    "wypukły",
  );
  // trzy kolejne rogi na jednej prostej
  assertThrows(
    () => pg.set([[0, 0, 0], [1, 0, 0], [2, 0, 0], [2, 2, 0]]),
    Error,
    "trzy kolejne",
  );
  // przecinające się boki (gwiazda: wszystkie skręty w tę samą stronę)
  assertThrows(
    () => pg.set([[0, 0, 0], [3, 2, 0], [-1, 2, 0], [2, 0, 0], [1, 3, 0]]),
    Error,
    "przecinające",
  );
  assertEquals(pg.count, 0);
  assertEquals(pg.points.count, 1);
  assertEquals(pg.segments.count, 0);
});

Deno.test("HeapPolygons.getByXyzAll — róg, bok, środek, powierzchnia; poza → nic", () => {
  const pg = newPolygons();
  const a = pg.set(square);
  const b = pg.set([[1, 1, 1], [-1, 1, 1], [-1, 1, -1], [1, 1, -1]]);
  const ids = (x: number | string, y: number | string, z: number | string) =>
    pg.getByXyzAll(x, y, z).map((e) => e.id);
  assertEquals(ids(1, 1, 1), [a, b]); // wspólny róg
  assertEquals(ids(0, 1, 1), [a, b]); // wspólny bok
  assertEquals(ids(0, 0, 1), [a]); // środek
  assertEquals(ids("1/2", "-1/2", 1), [a]); // powierzchnia
  assertEquals(ids(2, 0, 1), []); // w płaszczyźnie, poza wielokątem
  assertEquals(ids(2, 1, 1), []); // na przedłużeniu boku
  assertEquals(ids(0, 0, 0), []); // poza płaszczyzną
});

Deno.test("HeapPolygons — normalSenseReverse, del, klucze", () => {
  const pg = newPolygons();
  const id = pg.set(square);
  assertEquals(pg.get(id).normalSenseReverse.normalSense, "dec");
  assertEquals(pg.get(id).normalSense, "dec");
  pg.keyByUniqNum = [id, K.a];
  assertEquals(pg.getByKeyOne(K.a).id, id);
  pg.del(id);
  assertEquals(pg.count, 0);
  assertEquals(pg.points.count, 5); // rogi zostają
  assertEquals(pg.segments.count, 4); // boki zostają
  const again = pg.add(() => [[square, K.a]]);
  assertEquals(again.count, 1);
  assertEquals(pg.segments.count, 4); // boki użyte ponownie
});

Deno.test("HeapPolygons — stos odcinków z innym stosem punktów → błąd", () => {
  const points = newPoints();
  assertThrows(
    () =>
      new HeapPolygons({ keys: points.keys, points, segments: newSegments() }),
    TypeError,
  );
});
