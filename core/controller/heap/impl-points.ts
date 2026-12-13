// ./core/controller/heap/impl-points.ts

import { type Exact, MapStrict, SetStrict } from "$TypeScriptExtend$";
import type { HeapSymbols } from "./impl-keys.ts";
import { HeapTrait } from "./trait.ts";
import {
  fromPointXYZ,
  type HeapPointEntry,
  ORIGIN,
  type PointSpec,
  type PointXYZ,
  showXYZ,
  toPointXYZ,
  type UniqKey,
  type UniqNum,
  type XYZ,
} from "./types.ts";

/** Stos punktów: każdy punkt jeden raz, z id i kluczami. */
export class HeapPoints extends HeapTrait<XYZ, HeapPointEntry> {
  #xyzByUniqNum = new MapStrict<UniqNum, PointXYZ>();
  #uniqNumByXYZ = new MapStrict<PointXYZ, UniqNum>();

  /**
   * `keys` — podpięty stos kluczy (obowiązkowy); jeden stos kluczy może być
   * podpięty do wielu stosów (punktów, odcinków, …).
   * Zaczyna od punktu [0, 0, 0] (id 0).
   */
  constructor({ keys }: { readonly keys: HeapSymbols }) {
    super(keys);
    this.set(ORIGIN);
  }

  set(xyz: XYZ): UniqNum {
    const key = toPointXYZ(xyz[0], xyz[1], xyz[2]);
    const owner = this.#uniqNumByXYZ.get(key);
    if (owner !== undefined) {
      throw new Error(`Punkt ${showXYZ(xyz)} już istnieje (id ${owner})`);
    }
    const id = this.newUniqNum();
    this.#xyzByUniqNum.set(id, key);
    this.#uniqNumByXYZ.set(key, id);
    return id;
  }

  has(id: UniqNum): boolean {
    return this.#xyzByUniqNum.has(id);
  }

  get count(): number {
    return this.#xyzByUniqNum.size;
  }

  protected ids(): Iterable<UniqNum> {
    return this.#xyzByUniqNum.keys();
  }

  get(id: UniqNum): HeapPointEntry {
    this.requireUniqNum(id);
    return Object.freeze({
      id,
      xyz: fromPointXYZ(this.#xyzByUniqNum.get(id)!),
      keys: this.keysOf(id),
    });
  }

  del(id: UniqNum): void {
    this.requireUniqNum(id);
    // TODO: punkt może należeć do odcinków w podpiętych stosach odcinków
    //       (HeapSegments) — zachowanie do ustalenia.
    this.dropKeysOf(id);
    const key = this.#xyzByUniqNum.get(id)!;
    this.#xyzByUniqNum.delete(id);
    this.#uniqNumByXYZ.delete(key);
  }

  /** Punkt (x, y, z), jeśli istnieje. */
  getByXyzAll(x: Exact, y: Exact, z: Exact): HeapPointEntry[] {
    const id = this.#uniqNumByXYZ.get(toPointXYZ(x, y, z));
    return id === undefined ? [] : [this.get(id)];
  }

  /**
   * Dodaje punkty z callbacka: `points.add(budowa, ...zmienne)`.
   * Callback zwraca listę `[punkt, klucz?]`, np.
   * `points.add((a: number) => [[[0, 0, a], K.pZ_p], [[0, 0, -a]]], 1)`.
   * Punkt, który już jest, albo powtórzony na liście → błąd;
   * klucz zajęty (także w innym stosie z tym samym HeapSymbols) albo powtórzony
   * na liście → błąd; wszystkie albo żaden. Zwraca ten sam stos.
   */
  add<Args extends readonly unknown[]>(
    build: (...args: Args) => Iterable<PointSpec>,
    ...args: Args
  ): this {
    const list = [...build(...args)].map(([xyz, keys]) =>
      [xyz, this.keyList(keys)] as const
    );
    const batch = new SetStrict<PointXYZ>();
    for (const [xyz] of list) {
      const key = toPointXYZ(xyz[0], xyz[1], xyz[2]);
      const owner = this.#uniqNumByXYZ.get(key);
      if (owner !== undefined) {
        throw new Error(`Punkt ${showXYZ(xyz)} już istnieje (id ${owner})`);
      }
      if (batch.has(key)) {
        throw new Error(`Punkt ${showXYZ(xyz)} powtarza się na liście`);
      }
      batch.add(key);
    }
    // nowe punkty dostaną kolejne id, zaczynając od nextUniqNum
    this.checkKeys(
      list.flatMap(([, keys], i) =>
        keys.map((k) => [this.nextUniqNum + i, k] as const)
      ),
    );
    for (const [xyz, keys] of list) {
      const id = this.set(xyz);
      for (const k of keys) this.keyByUniqNum = [id, k];
    }
    return this;
  }

  /**
   * Dodaje klucze istniejącym punktom z callbacka: `points.addKeys(budowa, ...zmienne)`.
   * Callback zwraca listę `[cel, klucz]`; cel to id punktu albo jego współrzędne,
   * np. `[[0, K.p0], [[1, 1, 1], K.pT_p]]`.
   * Brak punktu o tym id / tych współrzędnych albo klucz zajęty przez inną
   * pozycję (także w innym stosie z tym samym HeapSymbols) → błąd;
   * wszystkie albo żaden. Zwraca ten sam stos.
   */
  addKeys<Args extends readonly unknown[]>(
    build: (
      ...args: Args
    ) => Iterable<readonly [UniqNum | XYZ, UniqKey | readonly UniqKey[]]>,
    ...args: Args
  ): this {
    const pairs: (readonly [UniqNum, UniqKey])[] = [];
    for (const [target, keys] of build(...args)) {
      const id = typeof target === "number"
        ? target
        : this.#uniqNumByXYZ.get(toPointXYZ(target[0], target[1], target[2]));
      if (id === undefined || !this.has(id)) {
        throw new RangeError(
          typeof target === "number"
            ? `Nie ma punktu o id ${target}`
            : `Nie ma punktu ${showXYZ(target)}`,
        );
      }
      for (const key of this.keyList(keys)) pairs.push([id, key]);
    }
    this.checkKeys(pairs);
    for (const pair of pairs) this.keyByUniqNum = pair;
    return this;
  }
}
