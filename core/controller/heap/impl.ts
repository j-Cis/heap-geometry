// ./core/controller/heap/impl.ts

import {
  eRawApprox,
  type Exact,
  exactFromRaw,
  exactRawOf,
  exactToRaw,
  fr,
  lerp,
  MapStrict,
  ReadonlyMapStrict,
  SetStrict,
  vec3FromRaw,
  vec3ToRaw,
  type Vec3XYZ,
} from "$TypeScriptExtend$";

import { type HeapId, type HeapKey, HeapTrait } from "../heap/trait.ts";

import {
  FIRST_KEY,
  fromPointXYZ,
  type InnerKey,
  LAST_KEY,
  ORIGIN,
  type PointKey,
  type PointSpec,
  type PointXYZ,
  type SegmentSpec,
  toPointXYZ,
  vec3XYZXYZ,
  type VectorSense,
} from "../heap/types.ts";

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
  getByXyzAll(x: Exact, y: Exact, z: Exact): HeapPointEntry[] {
    const id = this.#idByXYZ.get(toPointXYZ(x, y, z));
    return id === undefined ? [] : [this.get(id)];
  }

  /**
   * Dodaje punkty z callbacka: `points.add(budowa, ...zmienne)`.
   * Callback zwraca listę `[punkt, klucz?]`, np.
   * `points.add((a: number) => [[[0, 0, a], "pZ⁺"], [[0, 0, -a]]], 1)`.
   * Punkt, który już jest, albo powtórzony na liście → błąd;
   * klucz zajęty albo powtórzony na liście → błąd; wszystkie albo żaden.
   * Zwraca ten sam magazyn.
   */
  add<Args extends readonly unknown[]>(
    build: (...args: Args) => Iterable<PointSpec>,
    ...args: Args
  ): this {
    const list = [...build(...args)].map(([xyz, keys = []]) =>
      [xyz, typeof keys === "string" ? [keys] : [...keys]] as const
    );
    const batch = new SetStrict<PointXYZ>();
    const usedKeys = new SetStrict([...this.keyByID.values()].flat());
    const keyOwner = new MapStrict<HeapKey, number>();
    list.forEach(([xyz, keys], i) => {
      const key = toPointXYZ(xyz[0], xyz[1], xyz[2]);
      const owner = this.#idByXYZ.get(key);
      if (owner !== undefined) {
        throw new Error(`Punkt ${showXYZ(xyz)} już istnieje (id ${owner})`);
      }
      if (batch.has(key)) {
        throw new Error(`Punkt ${showXYZ(xyz)} powtarza się na liście`);
      }
      batch.add(key);
      for (const k of keys) {
        if (usedKeys.has(k)) throw new Error(`Klucz "${k}" jest już zajęty`);
        if ((keyOwner.get(k) ?? i) !== i) {
          throw new Error(`Klucz "${k}" powtarza się na liście`);
        }
        keyOwner.set(k, i);
      }
    });
    for (const [xyz, keys] of list) {
      const id = this.set(xyz);
      for (const k of keys) this.keyByID = [id, k];
    }
    return this;
  }

  /**
   * Dodaje klucze istniejącym punktom z callbacka: `points.addKeys(budowa, ...zmienne)`.
   * Callback zwraca listę `[cel, klucz]`; cel to id punktu albo jego współrzędne,
   * np. `[[0, "p0"], [[1, 1, 1], "pT⁺"]]`.
   * Brak punktu o tym id / tych współrzędnych albo klucz zajęty przez inny
   * punkt → błąd; wszystkie albo żaden. Zwraca ten sam magazyn.
   */
  addKeys<Args extends readonly unknown[]>(
    build: (
      ...args: Args
    ) => Iterable<readonly [HeapId | XYZ, PointKey | readonly PointKey[]]>,
    ...args: Args
  ): this {
    const owners = new MapStrict<HeapKey, HeapId>();
    for (const [id, keys] of this.keyByID) {
      for (const key of keys) owners.set(key, id);
    }
    const pairs: [HeapId, HeapKey][] = [];
    for (const [target, keys] of build(...args)) {
      const id = typeof target === "number"
        ? target
        : this.#idByXYZ.get(toPointXYZ(target[0], target[1], target[2]));
      if (id === undefined || !this.has(id)) {
        throw new RangeError(
          typeof target === "number"
            ? `Nie ma punktu o id ${target}`
            : `Nie ma punktu ${showXYZ(target)}`,
        );
      }
      for (const key of typeof keys === "string" ? [keys] : keys) {
        const owner = owners.get(key);
        if (owner !== undefined && owner !== id) {
          throw new Error(`Klucz "${key}" ma już punkt o id ${owner}`);
        }
        owners.set(key, id);
        pairs.push([id, key]);
      }
    }
    for (const pair of pairs) this.keyByID = pair;
    return this;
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
  /**
   * Odwraca zwrot tego odcinka w stosie ("inc" ↔ "dec") i zwraca odcinek
   * już ze zmienionym zwrotem: `segments.get(id).vectorSenseReverse`.
   */
  readonly vectorSenseReverse: HeapSegmentEntry;
};

export class HeapSegments extends HeapTrait<SegmentValue, HeapSegmentEntry> {
  // TODO (niski priorytet): dodawanie / odłączanie punktu na istniejącym
  //       odcinku (dawne setInnerByID, delInnerByID) — zastanowić się.
  // TODO: prosta nośna odcinka (dawne getLineByID) — zastanowić się.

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
   * `init` — opcjonalnie odcinki `[początek, koniec, dzielniki?, klucz?]`.
   * Każdy dzielnik n dzieli odcinek na n równych części i dodaje punkty podziału;
   * brakujące punkty trafiają do `points`.
   */
  constructor(
    { points, init = [] }: {
      readonly points: HeapPoints;
      readonly init?: Iterable<SegmentSpec>;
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
   * Dodaje odcinki z callbacka: `segments.add(budowa, ...zmienne)`.
   * Callback zwraca listę `[początek, koniec, dzielniki?, klucz?]`, np.
   * `segments.add((a: number) => [[[0, 0, -a], [0, 0, a], [4, 6], "🔵z"]], 1)`.
   * Wszystkie albo żaden. Zwraca ten sam magazyn.
   */
  add<Args extends readonly unknown[]>(
    build: (...args: Args) => Iterable<SegmentSpec>,
    ...args: Args
  ): this {
    this.#addAll(build(...args));
    return this;
  }

  /** Najpierw sprawdza wszystkie wpisy, dopiero potem dodaje — wszystkie albo żaden. */
  #addAll(init: Iterable<SegmentSpec>): void {
    const entries = [...init].map(([start, end, divisors = [], keys = []]) =>
      [
        vec3XYZXYZ(start, end),
        [...divisors],
        typeof keys === "string" ? [keys] : [...keys],
      ] as const
    );
    const pairs = new SetStrict<readonly [PointXYZ, PointXYZ]>();
    const usedKeys = new SetStrict([...this.keyByID.values()].flat());
    const keyOwner = new MapStrict<HeapKey, number>();
    entries.forEach(([[a, b], divisors, keys], i) => {
      const name = `${showXYZ(a)}–${showXYZ(b)}`;
      const ka = toPointXYZ(a[0], a[1], a[2]);
      const kb = toPointXYZ(b[0], b[1], b[2]);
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
    const a = vec3ToRaw(this.#points.get(inner.get(FIRST_KEY)!).xyz);
    const b = vec3ToRaw(this.#points.get(inner.get(LAST_KEY)!).xyz);
    for (const n of divisors) {
      for (let k = 1; k < n; k++) {
        const t = fr(BigInt(k), BigInt(n));
        const key: InnerKey = Object.freeze({
          inc: exactFromRaw(exactRawOf(t)),
          dec: exactFromRaw(exactRawOf(fr(BigInt(n - k), BigInt(n)))),
        });
        if (inner.has(key)) continue;
        const xyz = vec3FromRaw(lerp(a, b, t));
        inner.set(key, this.#pointID(xyz) ?? this.#points.set(xyz));
      }
    }
    const sorted = [...inner].sort(([p], [q]) =>
      eRawApprox(exactToRaw(p.inc)) - eRawApprox(exactToRaw(q.inc))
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
  set(ends: SegmentValue): HeapId {
    const [a, b] = vec3XYZXYZ(ends[0], ends[1]);
    const name = `${showXYZ(a)}–${showXYZ(b)}`;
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
    const entry = {
      id,
      inner: new ReadonlyMapStrict(inner),
      keys: this.keysOf(id),
      vectorSense: this.#senseByID.get(id)!,
    } as HeapSegmentEntry;
    // getter niewidoczny w console.log (enumerable: false)
    Object.defineProperty(entry, "vectorSenseReverse", {
      enumerable: false,
      get: (): HeapSegmentEntry => {
        this.requireID(id);
        const sense = this.#senseByID.get(id) === "inc" ? "dec" : "inc";
        this.#senseByID.set(id, sense);
        return this.get(id);
      },
    });
    return Object.freeze(entry);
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
  getByXyzAll(x: Exact, y: Exact, z: Exact): HeapSegmentEntry[] {
    const pid = this.#pointID([x, y, z]);
    if (pid === undefined) return [];
    return [...this.#innerByID]
      .filter(([, inner]) => [...inner.values()].includes(pid))
      .map(([id]) => this.get(id));
  }
}
