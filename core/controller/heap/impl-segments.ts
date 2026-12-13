// ./core/controller/heap/impl-segments.ts

import {
  eRawApprox,
  type Exact,
  exactFromRaw,
  exactRawOf,
  exactToRaw,
  fr,
  MapStrict,
  ReadonlyMapStrict,
  SetStrict,
  vec3FromRaw,
  vec3Lerp,
  vec3ToRaw,
} from "$TypeScriptExtend$";
import type { HeapSymbols } from "./impl-keys.ts";
import type { HeapPoints } from "./impl-points.ts";
import { HeapTrait } from "./trait.ts";
import {
  FIRST_KEY,
  type HeapSegmentEntry,
  type InnerKey,
  LAST_KEY,
  type PointXYZ,
  type SegmentSpec,
  type SegmentValue,
  showXYZ,
  toPointXYZ,
  type UniqNum,
  vec3XYZXYZ,
  type VectorSense,
  type XYZ,
} from "./types.ts";

/** Stos odcinków: końce i punkty podziału leżą w podpiętym stosie punktów. */
export class HeapSegments extends HeapTrait<SegmentValue, HeapSegmentEntry> {
  // TODO (niski priorytet): dodawanie / odłączanie punktu na istniejącym
  //       odcinku (dawne setInnerByID, delInnerByID) — zastanowić się.
  //       Uwaga: położenie (InnerKey) liczone ze współrzędnych takiego punktu
  //       może wymagać przybliżenia (number), gdy każda współrzędna kierunku
  //       jest sumą kilku wyrazów (np. 1+√2).
  // TODO: prosta nośna odcinka (dawne getLineByID) — zastanowić się.

  /** Podpięty stos punktów — ustalany przy tworzeniu, nie do podmiany. */
  #points: HeapPoints;

  /** Punkty każdego odcinka: { inc, dec } → id punktu. */
  #innerByUniqNum = new MapStrict<UniqNum, MapStrict<InnerKey, UniqNum>>();
  #senseByUniqNum = new MapStrict<UniqNum, VectorSense>();
  /** [mniejsze id punktu, większe] → id odcinka: A→B i B→A to ten sam odcinek. */
  #uniqNumByPair = new MapStrict<readonly [UniqNum, UniqNum], UniqNum>();

  /**
   * `points` — podpięty stos punktów (obowiązkowy); jeden stos punktów
   * może być podpięty do wielu stosów odcinków.
   * `keys` — podpięty stos kluczy (obowiązkowy); klucze są unikalne we
   * wszystkich stosach z tym samym HeapSymbols (np. w punktach i odcinkach).
   * `init` — opcjonalnie odcinki `[początek, koniec, dzielniki?, klucz?]`.
   * Każdy dzielnik n dzieli odcinek na n równych części i dodaje punkty podziału;
   * brakujące punkty trafiają do `points`.
   */
  constructor(
    { points, keys, init = [] }: {
      readonly points: HeapPoints;
      readonly keys: HeapSymbols;
      readonly init?: Iterable<SegmentSpec>;
    },
  ) {
    super(keys);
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
   * `segments.add((a: number) => [[[0, 0, -a], [0, 0, a], [4, 6], K.z]], 1)`.
   * Wszystkie albo żaden. Zwraca ten sam stos.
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
    const entries = [...init].map(([start, end, divisors = [], keys]) =>
      [
        vec3XYZXYZ(start, end),
        [...divisors],
        this.keyList(keys),
      ] as const
    );
    const pairs = new SetStrict<readonly [PointXYZ, PointXYZ]>();
    for (const [[a, b], divisors] of entries) {
      const name = `${showXYZ(a)}–${showXYZ(b)}`;
      const ka = toPointXYZ(a[0], a[1], a[2]);
      const kb = toPointXYZ(b[0], b[1], b[2]);
      const ia = this.#pointUniqNum(a);
      const ib = this.#pointUniqNum(b);
      if (
        ia !== undefined && ib !== undefined &&
        this.#uniqNumByPair.has(this.#pair(ia, ib))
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
    }
    // nowe odcinki dostaną kolejne id, zaczynając od nextUniqNum
    this.checkKeys(
      entries.flatMap(([, , keys], i) =>
        keys.map((k) => [this.nextUniqNum + i, k] as const)
      ),
    );
    for (const [ends, divisors, keys] of entries) {
      const id = this.set(ends);
      this.#divide(id, divisors);
      for (const key of keys) this.keyByUniqNum = [id, key];
    }
  }

  /**
   * Punkty podziału k/n (dokładnie: ułamki zwykłe, pierwiastki), zapisane
   * pod kluczem { inc: k/n, dec: (n−k)/n }; 2/4 i 3/6 to ten sam punkt.
   */
  #divide(id: UniqNum, divisors: readonly number[]): void {
    const inner = this.#innerByUniqNum.get(id)!;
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
        const xyz = vec3FromRaw(vec3Lerp(a, b, t));
        inner.set(key, this.#pointUniqNum(xyz) ?? this.#points.set(xyz));
      }
    }
    const sorted = [...inner].sort(([p], [q]) =>
      eRawApprox(exactToRaw(p.inc)) - eRawApprox(exactToRaw(q.inc))
    );
    this.#innerByUniqNum.set(id, new MapStrict(sorted));
  }

  #pointUniqNum(p: XYZ): UniqNum | undefined {
    return this.#points.getByXyzAll(p[0], p[1], p[2])[0]?.id;
  }

  #pair(a: UniqNum, b: UniqNum): readonly [UniqNum, UniqNum] {
    return Object.freeze(a < b ? [a, b] as const : [b, a] as const);
  }

  /** Dodaje odcinek; brakujące punkty dodaje do `points`. */
  set(ends: SegmentValue): UniqNum {
    const [a, b] = vec3XYZXYZ(ends[0], ends[1]);
    const name = `${showXYZ(a)}–${showXYZ(b)}`;
    const ia = this.#pointUniqNum(a);
    const ib = this.#pointUniqNum(b);
    if (ia !== undefined && ib !== undefined) {
      const owner = this.#uniqNumByPair.get(this.#pair(ia, ib));
      if (owner !== undefined) {
        throw new Error(`Odcinek ${name} już istnieje (id ${owner})`);
      }
    }
    const first = ia ?? this.#points.set(a);
    const last = ib ?? this.#points.set(b);
    const id = this.newUniqNum();
    this.#innerByUniqNum.set(
      id,
      new MapStrict<InnerKey, UniqNum>([[FIRST_KEY, first], [LAST_KEY, last]]),
    );
    this.#senseByUniqNum.set(id, "inc");
    this.#uniqNumByPair.set(this.#pair(first, last), id);
    return id;
  }

  has(id: UniqNum): boolean {
    return this.#innerByUniqNum.has(id);
  }

  get count(): number {
    return this.#innerByUniqNum.size;
  }

  protected ids(): Iterable<UniqNum> {
    return this.#innerByUniqNum.keys();
  }

  get(id: UniqNum): HeapSegmentEntry {
    this.requireUniqNum(id);
    const inner = [...this.#innerByUniqNum.get(id)!].map(([key, pid]) =>
      [key, Object.freeze({ id: pid, xyz: this.#points.get(pid).xyz })] as const
    );
    const entry = {
      id,
      inner: new ReadonlyMapStrict(inner),
      keys: this.keysOf(id),
      vectorSense: this.#senseByUniqNum.get(id)!,
    } as HeapSegmentEntry;
    // getter niewidoczny w console.log (enumerable: false)
    Object.defineProperty(entry, "vectorSenseReverse", {
      enumerable: false,
      get: (): HeapSegmentEntry => {
        this.requireUniqNum(id);
        const sense = this.#senseByUniqNum.get(id) === "inc" ? "dec" : "inc";
        this.#senseByUniqNum.set(id, sense);
        return this.get(id);
      },
    });
    return Object.freeze(entry);
  }

  /** Usuwa odcinek; jego punkty zostają w `points`. */
  del(id: UniqNum): void {
    this.requireUniqNum(id);
    this.dropKeysOf(id);
    const inner = this.#innerByUniqNum.get(id)!;
    const first = inner.get(FIRST_KEY)!;
    const last = inner.get(LAST_KEY)!;
    this.#uniqNumByPair.delete(this.#pair(first, last));
    this.#innerByUniqNum.delete(id);
    this.#senseByUniqNum.delete(id);
  }

  /** Wszystkie odcinki, które zawierają punkt (x, y, z). */
  getByXyzAll(x: Exact, y: Exact, z: Exact): HeapSegmentEntry[] {
    const pid = this.#pointUniqNum([x, y, z]);
    if (pid === undefined) return [];
    return [...this.#innerByUniqNum]
      .filter(([, inner]) => [...inner.values()].includes(pid))
      .map(([id]) => this.get(id));
  }
}
