// ./drafts/d3/heap.ts

import {
  MapStrict,
  ReadonlyMapStrict,
  SetStrict,
} from "../../plugin/collections.ts";
import { type HeapId, type HeapKey, HeapTrait } from "./heap_trait.ts";
import { toCoord, toExact } from "./exact/coord.ts";
import { eApprox, exactOf } from "$TypeScriptExtend$";
import { fr } from "$TypeScriptExtend$";
import {
  type Coord,
  FIRST_KEY,
  fromPointXYZ,
  hasKeys,
  type InnerKey,
  LAST_KEY,
  ORIGIN,
  type PointXYZ,
  type SegmentsInit,
  toPointXYZ,
  type Vec3XYZ,
  type VectorSense,
} from "./types.ts";
import { lerp, toCoordVec, toExactVec } from "./vec3.ts";

type XYZ = Readonly<Vec3XYZ>;

const showXYZ = (p: XYZ): string => `[${p[0]}, ${p[1]}, ${p[2]}]`;

// ── punkty ────────────────────────────────────────────────────────

/** Punkt: id, współrzędne, klucze. */
export type HeapPointEntry = {
  readonly id: HeapId;
  readonly xyz: XYZ;
  readonly keys: readonly HeapKey[];
};

export class HeapPoints extends HeapTrait<XYZ, HeapPointEntry> {
  #xyzByID = new MapStrict<HeapId, PointXYZ>();
  #idByXYZ = new MapStrict<PointXYZ, HeapId>();
  #nextID: HeapId = 0;

  /** Zaczyna od punktu [0, 0, 0] (id 0). */
  constructor() {
    super();
    this.set(ORIGIN);
  }

  set(xyz: XYZ): HeapId {
    const key = toPointXYZ(xyz[0], xyz[1], xyz[2]);
    const owner = this.#idByXYZ.get(key);
    if (owner !== undefined) {
      throw new Error(`Punkt ${showXYZ(xyz)} już istnieje (id ${owner})`);
    }
    const id = this.#nextID++;
    this.#xyzByID.set(id, key);
    this.#idByXYZ.set(key, id);
    return id;
  }

  has(id: HeapId): boolean {
    return this.#xyzByID.has(id);
  }

  protected ids(): Iterable<HeapId> {
    return this.#xyzByID.keys();
  }

  get(id: HeapId): HeapPointEntry {
    this.requireID(id);
    return Object.freeze({
      id,
      xyz: fromPointXYZ(this.#xyzByID.get(id)!),
      keys: this.keysOf(id),
    });
  }

  del(id: HeapId): void {
    this.requireID(id);
    // TODO: punkt może należeć do odcinków w podpiętych stosach odcinków
    //       (HeapSegments) — zachowanie do ustalenia.
    this.dropKeysOf(id);
    const key = this.#xyzByID.get(id)!;
    this.#xyzByID.delete(id);
    this.#idByXYZ.delete(key);
  }

  /** Punkt (x, y, z), jeśli istnieje. */
  getByXyzAll(x: Coord, y: Coord, z: Coord): HeapPointEntry[] {
    const id = this.#idByXYZ.get(toPointXYZ(x, y, z));
    return id === undefined ? [] : [this.get(id)];
  }
}

// ── odcinki ───────────────────────────────────────────────────────

/** Odcinek do dodania: dwa punkty. */
export type SegmentValue = readonly [XYZ, XYZ];

/** Punkt należący do odcinka. */
export type SegmentPoint = { readonly id: HeapId; readonly xyz: XYZ };

/** Odcinek: id, jego punkty ({ inc, dec } → punkt), klucze, zwrot. */
export type HeapSegmentEntry = {
  readonly id: HeapId;
  readonly inner: ReadonlyMapStrict<InnerKey, SegmentPoint>;
  readonly keys: readonly HeapKey[];
  readonly vectorSense: VectorSense;
};

export class HeapSegments extends HeapTrait<SegmentValue, HeapSegmentEntry> {
  /** Podpięty stos punktów — ustalany przy tworzeniu, nie do podmiany. */
  #points: HeapPoints;

  /** Punkty każdego odcinka: { inc, dec } → id punktu. */
  #innerByID = new MapStrict<HeapId, MapStrict<InnerKey, HeapId>>();
  #senseByID = new MapStrict<HeapId, VectorSense>();
  /** [mniejsze id punktu, większe] → id odcinka: A→B i B→A to ten sam odcinek. */
  #idByPair = new MapStrict<readonly [HeapId, HeapId], HeapId>();
  #nextID: HeapId = 0;

  /**
   * `points` — podpięty stos punktów (obowiązkowy); jeden stos punktów
   * może być podpięty do wielu stosów odcinków.
   * `init` — opcjonalnie odcinki: końce → dzielniki albo końce → [dzielniki, klucz]
   * (np. `addSegmentsWithPointsEqualDivisor(1)` z data.ts).
   * Każdy dzielnik n dzieli odcinek na n równych części i dodaje punkty podziału;
   * brakujące punkty trafiają do `points`.
   */
  constructor(
    { points, init = [] }: {
      readonly points: HeapPoints;
      readonly init?: SegmentsInit;
    },
  ) {
    super();
    this.#points = points;
    this.#addAll(init);
  }

  /** Podpięty stos punktów (tylko odczyt). */
  get points(): HeapPoints {
    return this.#points;
  }

  /**
   * Dodaje odcinki z callbacka: `segments.add(budowa, ...zmienne)`,
   * np. `segments.add(addSegmentsWithPointsEqualDivisor, 1)`.
   * Wszystkie albo żaden. Zwraca ten sam magazyn.
   */
  add<Args extends readonly unknown[]>(
    build: (...args: Args) => SegmentsInit,
    ...args: Args
  ): this {
    this.#addAll(build(...args));
    return this;
  }

  /** Najpierw sprawdza wszystkie wpisy, dopiero potem dodaje — wszystkie albo żaden. */
  #addAll(init: SegmentsInit): void {
    const entries = [...init].map(([ends, value]) => {
      const [divisors, keys] = hasKeys(value) ? value : [value, []];
      const keyList = typeof keys === "string" ? [keys] : [...keys];
      return [ends, [...divisors], keyList] as const;
    });
    const pairs = new SetStrict<readonly [PointXYZ, PointXYZ]>();
    const usedKeys = new SetStrict([...this.keyByID.values()].flat());
    const keyOwner = new MapStrict<HeapKey, number>();
    entries.forEach(([[a, b], divisors, keys], i) => {
      const name = `${showXYZ(a)}–${showXYZ(b)}`;
      const ka = toPointXYZ(a[0], a[1], a[2]);
      const kb = toPointXYZ(b[0], b[1], b[2]);
      if (ka === kb) {
        throw new Error(`Odcinek ${name} ma oba punkty w tym samym miejscu`);
      }
      const ia = this.#pointID(a);
      const ib = this.#pointID(b);
      if (
        ia !== undefined && ib !== undefined &&
        this.#idByPair.has(this.#pair(ia, ib))
      ) {
        throw new Error(`Odcinek ${name} już istnieje`);
      }
      const pair = Object.freeze(
        ka < kb ? [ka, kb] as const : [kb, ka] as const,
      );
      if (pairs.has(pair)) {
        throw new Error(`Odcinek ${name} powtarza się na liście`);
      }
      pairs.add(pair);
      for (const n of divisors) {
        if (!Number.isInteger(n) || n < 1) {
          throw new RangeError(`Dzielnik ${n} musi być liczbą całkowitą ≥ 1`);
        }
      }
      for (const key of keys) {
        if (usedKeys.has(key)) {
          throw new Error(`Klucz "${key}" jest już zajęty`);
        }
        if ((keyOwner.get(key) ?? i) !== i) {
          throw new Error(`Klucz "${key}" powtarza się na liście`);
        }
        keyOwner.set(key, i);
      }
    });
    for (const [ends, divisors, keys] of entries) {
      const id = this.set(ends);
      this.#divide(id, divisors);
      for (const key of keys) this.keyByID = [id, key];
    }
  }

  /**
   * Punkty podziału k/n (dokładnie: ułamki zwykłe, pierwiastki), zapisane
   * pod kluczem { inc: k/n, dec: (n−k)/n }; 2/4 i 3/6 to ten sam punkt.
   */
  #divide(id: HeapId, divisors: readonly number[]): void {
    const inner = this.#innerByID.get(id)!;
    const a = toExactVec(this.#points.get(inner.get(FIRST_KEY)!).xyz);
    const b = toExactVec(this.#points.get(inner.get(LAST_KEY)!).xyz);
    for (const n of divisors) {
      for (let k = 1; k < n; k++) {
        const t = fr(BigInt(k), BigInt(n));
        const key: InnerKey = Object.freeze({
          inc: toCoord(exactOf(t)),
          dec: toCoord(exactOf(fr(BigInt(n - k), BigInt(n)))),
        });
        if (inner.has(key)) continue;
        const xyz = toCoordVec(lerp(a, b, t));
        inner.set(key, this.#pointID(xyz) ?? this.#points.set(xyz));
      }
    }
    const sorted = [...inner].sort(([p], [q]) =>
      eApprox(toExact(p.inc)) - eApprox(toExact(q.inc))
    );
    this.#innerByID.set(id, new MapStrict(sorted));
  }

  #pointID(p: XYZ): HeapId | undefined {
    return this.#points.getByXyzAll(p[0], p[1], p[2])[0]?.id;
  }

  #pair(a: HeapId, b: HeapId): readonly [HeapId, HeapId] {
    return Object.freeze(a < b ? [a, b] as const : [b, a] as const);
  }

  /** Dodaje odcinek; brakujące punkty dodaje do `points`. */
  set([a, b]: SegmentValue): HeapId {
    const name = `${showXYZ(a)}–${showXYZ(b)}`;
    if (toPointXYZ(a[0], a[1], a[2]) === toPointXYZ(b[0], b[1], b[2])) {
      throw new Error(`Odcinek ${name} ma oba punkty w tym samym miejscu`);
    }
    const ia = this.#pointID(a);
    const ib = this.#pointID(b);
    if (ia !== undefined && ib !== undefined) {
      const owner = this.#idByPair.get(this.#pair(ia, ib));
      if (owner !== undefined) {
        throw new Error(`Odcinek ${name} już istnieje (id ${owner})`);
      }
    }
    const first = ia ?? this.#points.set(a);
    const last = ib ?? this.#points.set(b);
    const id = this.#nextID++;
    this.#innerByID.set(
      id,
      new MapStrict<InnerKey, HeapId>([[FIRST_KEY, first], [LAST_KEY, last]]),
    );
    this.#senseByID.set(id, "inc");
    this.#idByPair.set(this.#pair(first, last), id);
    return id;
  }

  has(id: HeapId): boolean {
    return this.#innerByID.has(id);
  }

  protected ids(): Iterable<HeapId> {
    return this.#innerByID.keys();
  }

  get(id: HeapId): HeapSegmentEntry {
    this.requireID(id);
    const inner = [...this.#innerByID.get(id)!].map(([key, pid]) =>
      [key, Object.freeze({ id: pid, xyz: this.#points.get(pid).xyz })] as const
    );
    return Object.freeze({
      id,
      inner: new ReadonlyMapStrict(inner),
      keys: this.keysOf(id),
      vectorSense: this.#senseByID.get(id)!,
    });
  }

  /** Usuwa odcinek; jego punkty zostają w `points`. */
  del(id: HeapId): void {
    this.requireID(id);
    this.dropKeysOf(id);
    const inner = this.#innerByID.get(id)!;
    const first = inner.get(FIRST_KEY)!;
    const last = inner.get(LAST_KEY)!;
    this.#idByPair.delete(this.#pair(first, last));
    this.#innerByID.delete(id);
    this.#senseByID.delete(id);
  }

  /** Wszystkie odcinki, które zawierają punkt (x, y, z). */
  getByXyzAll(x: Coord, y: Coord, z: Coord): HeapSegmentEntry[] {
    const pid = this.#pointID([x, y, z]);
    if (pid === undefined) return [];
    return [...this.#innerByID]
      .filter(([, inner]) => [...inner.values()].includes(pid))
      .map(([id]) => this.get(id));
  }
}
