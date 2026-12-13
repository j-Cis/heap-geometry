// ./core/controller/heap/impl-polygons.ts

import {
  eRawIsPositive,
  eRawIsZero,
  type Exact,
  type ExactRaw,
  type ExactRawVec3,
  MapStrict,
  SetStrict,
  vec3Cross,
  vec3Dot,
  vec3IsZero,
  vec3Sub,
  vec3ToRaw,
} from "$TypeScriptExtend$";
import type { HeapSymbols } from "./impl-keys.ts";
import type { HeapPoints } from "./impl-points.ts";
import type { HeapSegments } from "./impl-segments.ts";
import { HeapTrait } from "./trait.ts";
import {
  FIRST_KEY,
  type HeapPolygonEntry,
  LAST_KEY,
  type NormalSense,
  type PointXYZ,
  type PolygonSpec,
  type PolygonValue,
  showXYZ,
  toPointXYZ,
  type UniqNum,
  type XYZ,
} from "./types.ts";

/** Znak liczby dokładnej: −1, 0 albo 1. */
const signOf = (a: ExactRaw): -1 | 0 | 1 =>
  eRawIsZero(a) ? 0 : eRawIsPositive(a) ? 1 : -1;

/**
 * Po której stronie prostej a→b leży c, patrząc wzdłuż normalnej n:
 * 1 — po lewej, −1 — po prawej, 0 — na prostej.
 */
const sideOf = (
  n: ExactRawVec3,
  a: ExactRawVec3,
  b: ExactRawVec3,
  c: ExactRawVec3,
): -1 | 0 | 1 => signOf(vec3Dot(n, vec3Cross(vec3Sub(b, a), vec3Sub(c, a))));

/**
 * Wektor normalny płaszczyzny rogów: z pierwszych dwóch rogów i pierwszego
 * kolejnego, który nie leży z nimi na jednej prostej; wszystkie na jednej
 * prostej → undefined.
 */
const normalOf = (c: readonly ExactRawVec3[]): ExactRawVec3 | undefined => {
  for (let i = 2; i < c.length; i++) {
    const n = vec3Cross(vec3Sub(c[1]!, c[0]!), vec3Sub(c[i]!, c[0]!));
    if (!vec3IsZero(n)) return n;
  }
  return undefined;
};

/** Czy punkt p, leżący na prostej a–b, leży też na odcinku a–b (z końcami). */
const onSegment = (
  a: ExactRawVec3,
  b: ExactRawVec3,
  p: ExactRawVec3,
): boolean => signOf(vec3Dot(vec3Sub(p, a), vec3Sub(p, b))) <= 0;

/** Czy odcinki a–b i c–d (w jednej płaszczyźnie o normalnej n) mają wspólny punkt. */
const segmentsMeet = (
  n: ExactRawVec3,
  a: ExactRawVec3,
  b: ExactRawVec3,
  c: ExactRawVec3,
  d: ExactRawVec3,
): boolean => {
  const o1 = sideOf(n, a, b, c);
  const o2 = sideOf(n, a, b, d);
  const o3 = sideOf(n, c, d, a);
  const o4 = sideOf(n, c, d, b);
  if (o1 * o2 < 0 && o3 * o4 < 0) return true;
  return (o1 === 0 && onSegment(a, b, c)) ||
    (o2 === 0 && onSegment(a, b, d)) ||
    (o3 === 0 && onSegment(c, d, a)) ||
    (o4 === 0 && onSegment(c, d, b));
};

/**
 * Ten sam wielokąt niezależnie od rogu startowego i kierunku obiegu:
 * A→B→C→D, C→D→A→B i D→C→B→A dają ten sam klucz.
 */
const cycleKeyOf = (ks: readonly PointXYZ[]): readonly PointXYZ[] => {
  const n = ks.length;
  const min = ks.reduce((m, k) => (k < m ? k : m));
  const start = ks.indexOf(min);
  const forward = ks.map((_, i) => ks[(start + i) % n]!);
  const backward = ks.map((_, i) => ks[(start - i + n) % n]!);
  return Object.freeze(forward[1]! < backward[1]! ? forward : backward);
};

/**
 * Sprawdza rogi wielokąta (współrzędne dokładne); zwraca wektor normalny.
 * Błąd, gdy: mniej niż 3 rogi; rogi się powtarzają; wszystkie leżą na jednej
 * prostej; nie leżą w jednej płaszczyźnie; wielokąt nie jest wypukły
 * (także trzy kolejne rogi na jednej prostej); boki się przecinają.
 */
const checkCorners = (
  name: string,
  keys: readonly PointXYZ[],
  c: readonly ExactRawVec3[],
): ExactRawVec3 => {
  if (c.length < 3) {
    throw new RangeError(`Wielokąt ${name} ma mniej niż 3 rogi`);
  }
  if (new Set(keys).size !== keys.length) {
    throw new Error(`Wielokąt ${name} ma powtórzone rogi`);
  }
  const n = normalOf(c);
  if (n === undefined) {
    throw new Error(`Wielokąt ${name} ma wszystkie rogi na jednej prostej`);
  }
  for (const p of c) {
    if (!eRawIsZero(vec3Dot(n, vec3Sub(p, c[0]!)))) {
      throw new Error(`Wielokąt ${name} nie leży w jednej płaszczyźnie`);
    }
  }
  // TODO: na razie tylko wielokąty wypukłe; czy rozpatrywać też wklęsłe —
  //       do ustalenia (wtedy zmienić to sprawdzenie i `getByXyzAll`).
  const len = c.length;
  const turns = c.map((p, i) =>
    sideOf(n, c[(i - 1 + len) % len]!, p, c[(i + 1) % len]!)
  );
  if (turns.some((t) => t === 0)) {
    throw new Error(`Wielokąt ${name} ma trzy kolejne rogi na jednej prostej`);
  }
  if (turns.some((t) => t !== turns[0])) {
    throw new Error(`Wielokąt ${name} nie jest wypukły`);
  }
  // Boki nie mogą się przecinać. Sprawdzane, bo bok to cały odcinek między
  // dwoma kolejnymi rogami. Jeśli kiedyś bokami będą fragmenty odcinków
  // (albo nie będą) — przemyśleć to sprawdzenie na nowo.
  for (let i = 0; i < len; i++) {
    for (let j = i + 2; j < len; j++) {
      if (i === 0 && j === len - 1) continue; // sąsiednie: ostatni i pierwszy
      if (
        segmentsMeet(n, c[i]!, c[(i + 1) % len]!, c[j]!, c[(j + 1) % len]!)
      ) {
        throw new Error(`Wielokąt ${name} ma przecinające się boki`);
      }
    }
  }
  return n;
};

/**
 * Stos wielokątów płaskich: rogi leżą w podpiętym stosie punktów, boki —
 * w podpiętym stosie odcinków.
 */
export class HeapPolygons extends HeapTrait<PolygonValue, HeapPolygonEntry> {
  // TODO: blokada usuwania punktu albo odcinka, który należy do wielokąta
  //       (rogi, boki) — zachowanie do ustalenia, jak przy punktach i odcinkach.
  // TODO: dzielniki dla nowych boków (teraz dodawane bez punktów podziału) —
  //       czy potrzebne, do ustalenia.

  /** Podpięty stos punktów — ustalany przy tworzeniu, nie do podmiany. */
  #points: HeapPoints;
  /** Podpięty stos odcinków — ustalany przy tworzeniu, nie do podmiany. */
  #segments: HeapSegments;

  /** Rogi każdego wielokąta (id punktów) po kolei. */
  #cornersByUniqNum = new MapStrict<UniqNum, readonly UniqNum[]>();
  /** Boki każdego wielokąta (id odcinków) po kolei. */
  #edgesByUniqNum = new MapStrict<UniqNum, readonly UniqNum[]>();
  #senseByUniqNum = new MapStrict<UniqNum, NormalSense>();
  /** Klucz obiegu (zob. cycleKeyOf) → id: ten sam wielokąt tylko raz. */
  #uniqNumByCycle = new MapStrict<readonly PointXYZ[], UniqNum>();

  /**
   * `keys` — podpięta pula kluczy (obowiązkowa).
   * `points` — podpięty stos punktów (obowiązkowy).
   * `segments` — podpięty stos odcinków (obowiązkowy); musi mieć podpięty ten
   * sam stos punktów.
   * `init` — opcjonalnie wielokąty `[rogi, klucz?]`. Brakujące rogi trafiają
   * do `points`, brakujące boki do `segments`; istniejące boki są używane.
   */
  constructor(
    { keys, points, segments, init = [] }: {
      readonly keys: HeapSymbols;
      readonly points: HeapPoints;
      readonly segments: HeapSegments;
      readonly init?: Iterable<PolygonSpec>;
    },
  ) {
    super(keys);
    if (segments.points !== points) {
      throw new TypeError("Stos odcinków ma podpięty inny stos punktów");
    }
    this.#points = points;
    this.#segments = segments;
    this.#addAll(init);
  }

  /** Podpięty stos punktów (tylko odczyt). */
  get points(): HeapPoints {
    return this.#points;
  }

  /** Podpięty stos odcinków (tylko odczyt). */
  get segments(): HeapSegments {
    return this.#segments;
  }

  /**
   * Dodaje wielokąty z callbacka: `polygons.add(budowa, ...zmienne)`.
   * Callback zwraca listę `[rogi, klucz?]`, np.
   * `polygons.add((a: number) => [[[[a, a, a], [-a, a, a], [-a, -a, a], [a, -a, a]], K.fh1_Z_c]], 1)`.
   * Wszystkie albo żaden. Zwraca ten sam stos.
   */
  add<Args extends readonly unknown[]>(
    build: (...args: Args) => Iterable<PolygonSpec>,
    ...args: Args
  ): this {
    this.#addAll(build(...args));
    return this;
  }

  /**
   * Najpierw sprawdza wszystkie wpisy, dopiero potem dodaje — wszystkie albo
   * żaden. Zwraca id nowych wielokątów.
   */
  #addAll(init: Iterable<PolygonSpec>): UniqNum[] {
    const entries = [...init].map(([corners, keys]) =>
      [[...corners], this.keyList(keys)] as const
    );
    const cycles = new SetStrict<readonly PointXYZ[]>();
    for (const [corners] of entries) {
      const name = corners.map(showXYZ).join("–");
      const keys = corners.map((p) => toPointXYZ(p[0], p[1], p[2]));
      checkCorners(name, keys, corners.map(vec3ToRaw));
      const cycle = cycleKeyOf(keys);
      const owner = this.#uniqNumByCycle.get(cycle);
      if (owner !== undefined) {
        throw new Error(`Wielokąt ${name} już istnieje (id ${owner})`);
      }
      if (cycles.has(cycle)) {
        throw new Error(`Wielokąt ${name} powtarza się na liście`);
      }
      cycles.add(cycle);
    }
    // nowe wielokąty dostaną kolejne id, zaczynając od nextUniqNum
    this.checkKeys(
      entries.flatMap(([, keys], i) =>
        keys.map((k) => [this.nextUniqNum + i, k] as const)
      ),
    );
    return entries.map(([corners, keys]) => {
      const id = this.#store(corners);
      for (const key of keys) this.keyByUniqNum = [id, key];
      return id;
    });
  }

  #pointUniqNum(p: XYZ): UniqNum | undefined {
    return this.#points.getByXyzAll(p[0], p[1], p[2])[0]?.id;
  }

  /** Odcinek o końcach a i b (w dowolnej kolejności) albo undefined. */
  #edgeUniqNum(a: UniqNum, b: UniqNum): UniqNum | undefined {
    const [x, y, z] = this.#points.get(a).xyz;
    return this.#segments.getByXyzAll(x, y, z).find((s) => {
      const first = s.inner.get(FIRST_KEY)?.id;
      const last = s.inner.get(LAST_KEY)?.id;
      return (first === a && last === b) || (first === b && last === a);
    })?.id;
  }

  /** Zapisuje sprawdzony wielokąt: brakujące rogi i boki dodaje. */
  #store(corners: readonly XYZ[]): UniqNum {
    const cornerIds = corners.map((p) =>
      this.#pointUniqNum(p) ?? this.#points.set(p)
    );
    const edgeIds = cornerIds.map((a, i) => {
      const b = cornerIds[(i + 1) % cornerIds.length]!;
      return this.#edgeUniqNum(a, b) ??
        this.#segments.set([
          this.#points.get(a).xyz,
          this.#points.get(b).xyz,
        ]);
    });
    const id = this.newUniqNum();
    this.#cornersByUniqNum.set(id, Object.freeze(cornerIds));
    this.#edgesByUniqNum.set(id, Object.freeze(edgeIds));
    this.#senseByUniqNum.set(id, "inc");
    this.#uniqNumByCycle.set(
      cycleKeyOf(corners.map((p) => toPointXYZ(p[0], p[1], p[2]))),
      id,
    );
    return id;
  }

  /** Dodaje wielokąt (zob. `add`); brakujące rogi i boki dodaje. Zwraca id. */
  set(corners: PolygonValue): UniqNum {
    return this.#addAll([[corners]])[0]!;
  }

  has(id: UniqNum): boolean {
    return this.#cornersByUniqNum.has(id);
  }

  get count(): number {
    return this.#cornersByUniqNum.size;
  }

  protected ids(): Iterable<UniqNum> {
    return this.#cornersByUniqNum.keys();
  }

  get(id: UniqNum): HeapPolygonEntry {
    this.requireUniqNum(id);
    const corners = this.#cornersByUniqNum.get(id)!.map((pid) =>
      Object.freeze({ id: pid, xyz: this.#points.get(pid).xyz })
    );
    const entry = {
      id,
      corners: Object.freeze(corners),
      edges: this.#edgesByUniqNum.get(id)!,
      keys: this.keysOf(id),
      normalSense: this.#senseByUniqNum.get(id)!,
    } as HeapPolygonEntry;
    // getter niewidoczny w console.log (enumerable: false)
    Object.defineProperty(entry, "normalSenseReverse", {
      enumerable: false,
      get: (): HeapPolygonEntry => {
        this.requireUniqNum(id);
        const sense = this.#senseByUniqNum.get(id) === "inc" ? "dec" : "inc";
        this.#senseByUniqNum.set(id, sense);
        return this.get(id);
      },
    });
    return Object.freeze(entry);
  }

  /** Usuwa wielokąt; jego rogi zostają w `points`, boki w `segments`. */
  del(id: UniqNum): void {
    this.requireUniqNum(id);
    this.dropKeysOf(id);
    const keys = this.#cornersByUniqNum.get(id)!.map((pid) => {
      const [x, y, z] = this.#points.get(pid).xyz;
      return toPointXYZ(x, y, z);
    });
    this.#uniqNumByCycle.delete(cycleKeyOf(keys));
    this.#cornersByUniqNum.delete(id);
    this.#edgesByUniqNum.delete(id);
    this.#senseByUniqNum.delete(id);
  }

  /**
   * Wszystkie wielokąty, które zawierają punkt (x, y, z): jako róg, na boku
   * albo na powierzchni (w środku). Punkt nie musi być w stosie punktów.
   */
  getByXyzAll(x: Exact, y: Exact, z: Exact): HeapPolygonEntry[] {
    const p = vec3ToRaw([x, y, z]);
    return [...this.#cornersByUniqNum]
      .filter(([, cornerIds]) => {
        const c = cornerIds.map((pid) => vec3ToRaw(this.#points.get(pid).xyz));
        const n = normalOf(c)!;
        if (!eRawIsZero(vec3Dot(n, vec3Sub(p, c[0]!)))) return false;
        // wypukły: punkt nie leży po przeciwnej stronie żadnego boku
        const turn = sideOf(n, c[0]!, c[1]!, c[2]!);
        return c.every((a, i) => {
          const side = sideOf(n, a, c[(i + 1) % c.length]!, p);
          return side === 0 || side === turn;
        });
      })
      .map(([id]) => this.get(id));
  }
}
