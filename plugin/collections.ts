// ./plugin/collections.ts

import { EQUAL_DEEP_CONTENT, equalDeep } from "./equal-deep.ts";
import { hashDeep } from "./hash-deep.ts";
type Inspect = (value: unknown, options: unknown) => string;

/*
 * PRZYCZYNA UTWORZENIA `SetStrict` i `MapStrict`: wbudowane Set i Map porównują tylko referencje!
 *
 * To zestaw danych do testów.
 * ```
 * const d = {
 *   k:[
 *     ["1/6", "5/6"],
 *     ["1/6", "5/6"]
 *   ],
 *   kv: [
 *   [["1/6", "5/6"], {id: 17, xyz: [ 0, 0, "-2/3" ]}],
 *   [["1/6", "5/6"], {id: 17, xyz: [ 0, 0, "-2/3" ]}]
 * ]};
 * ```
 *
 * TO `console.log(new Set(d.k));` ZWRACA BŁĘDNIE Z POWTÓRZENIEM
 * `Set(2) { [ "1/6", "5/6" ], [ "1/6", "5/6" ] }`
 * A POWINNO ZWRACAĆ
 * `Set(1) { [ "1/6", "5/6" ] }`
 * JEDNĄ WARTOŚĆ, BO `Set` MIAŁO GWARANTOWAĆ UNIKALNOŚĆ.
 * DLATEGO UTWORZYŁEM `SetStrict`, który porównuje wartości przez `equalDeep`, a nie referencje.
 * TO `console.log(new SetStrict(d.k));` ZWRACA POPRAWNIE BEZ POWTÓRZENIA
 * `SetStrict(1) [Set] { [ "1/6", "5/6" ] }`
 *
 * TO `console.log(new Map(d.kv));` ZWRACA BŁĘDNIE Z POWTÓRZENIEM
 * ```
 * Map(2) {
 *   [ "1/6", "5/6" ] => { id: 17, xyz: [ 0, 0, "-2/3" ] },
 *   [ "1/6", "5/6" ] => { id: 17, xyz: [ 0, 0, "-2/3" ] }
 * }
 * ```
 * A POWINNO ZWRACAĆ
 * ```
 * Map(1) {
 *   [ "1/6", "5/6" ] => { id: 17, xyz: [ 0, 0, "-2/3" ] }
 * }
 * ```
 * JEDNĄ WARTOŚĆ, BO `Map` MIAŁO GWARANTOWAĆ UNIKALNOŚĆ KLUCZY.
 * DLATEGO UTWORZYŁEM `MapStrict`, który porównuje klucze przez `equalDeep`, a nie referencje.
 * TO `console.log(new MapStrict(d.kv));` ZWRACA POPRAWNIE BEZ POWTÓRZENIA
 * ```
 * MapStrict(1) [Map] {
 *   [ "1/6", "5/6" ] => { id: 17, xyz: [ 0, 0, "-2/3" ] }
 * }
 * ```
 *
 * SZYBKOŚĆ: wartości proste (liczby, teksty, bigint, …) sprawdza od razu wbudowany
 * Set / Map — dla nich wynik jest taki sam jak przez `equalDeep`. Obiekty trafiają
 * do prywatnego indeksu: skrót (`hashDeep`) → obiekty z tym skrótem, więc
 * `equalDeep` porównuje tylko kilka obiektów, a nie wszystkie.
 * UWAGA: obiektu (wartości w SetStrict, klucza w MapStrict) nie wolno zmieniać
 * po dodaniu — skrót jest liczony przy dodaniu. W kodzie używane są obiekty zamrożone.
 */

/** Obiekt (nie wartość prosta): tylko takie idą przez indeks skrótów. */
const isObject = (x: unknown): x is object =>
  typeof x === "object" && x !== null;

/** Indeks: skrót → obiekty o tym skrócie. */
class HashIndex<T> {
  readonly #byHash = new Map<string, T[]>();

  /** Zapisany obiekt równy `value` (equalDeep) albo undefined. */
  find(value: T): T | undefined {
    return this.#byHash.get(hashDeep(value))?.find((s) => equalDeep(s, value));
  }

  add(value: T): void {
    const hash = hashDeep(value);
    const bucket = this.#byHash.get(hash);
    if (bucket === undefined) this.#byHash.set(hash, [value]);
    else bucket.push(value);
  }

  /** Usuwa i zwraca zapisany obiekt równy `value` albo undefined. */
  take(value: T): T | undefined {
    const hash = hashDeep(value);
    const bucket = this.#byHash.get(hash);
    const i = bucket?.findIndex((s) => equalDeep(s, value)) ?? -1;
    if (bucket === undefined || i < 0) return undefined;
    const [stored] = bucket.splice(i, 1);
    if (bucket.length === 0) this.#byHash.delete(hash);
    return stored;
  }

  clear(): void {
    this.#byHash.clear();
  }
}

export class SetStrict<T> extends Set<T> {
  readonly #index = new HashIndex<T>();

  constructor(iterable?: Iterable<T> | null) {
    super();

    if (iterable) {
      for (const value of iterable) {
        this.add(value);
      }
    }
  }

  override add(value: T): this {
    if (!isObject(value)) return super.add(value);
    if (this.#index.find(value) !== undefined) return this;
    this.#index.add(value);
    return super.add(value);
  }

  override has(value: T): boolean {
    if (!isObject(value)) return super.has(value);
    return this.#index.find(value) !== undefined;
  }

  override delete(value: T): boolean {
    if (!isObject(value)) return super.delete(value);
    const stored = this.#index.take(value);
    return stored !== undefined && super.delete(stored);
  }

  override clear(): void {
    this.#index.clear();
    super.clear();
  }
}

/** Wszystkie wartości drugiego zbioru (ReadonlySetLike ma tylko keys(), has, size). */
const valuesOf = <U>(other: ReadonlySetLike<U>): U[] => {
  const out: U[] = [];
  const it = other.keys();
  for (let r = it.next(); !r.done; r = it.next()) out.push(r.value);
  return out;
};

/**
 * Zbiór tylko do odczytu: wartości porównywane przez equalDeep (jak w SetStrict).
 * Nie ma add / delete / clear — ani w typie, ani w działaniu.
 * Działania na zbiorach (union, intersection, …) też porównują przez equalDeep
 * i zwracają nowy SetStrict.
 */
export class ReadonlySetStrict<T> implements ReadonlySet<T> {
  readonly #set: SetStrict<T>;

  constructor(iterable?: Iterable<T> | null) {
    this.#set = new SetStrict(iterable);
  }

  get size(): number {
    return this.#set.size;
  }

  has(value: T): boolean {
    return this.#set.has(value);
  }

  forEach(
    callbackfn: (value: T, value2: T, set: ReadonlySet<T>) => void,
    thisArg?: unknown,
  ): void {
    for (const value of this.#set) callbackfn.call(thisArg, value, value, this);
  }

  entries(): SetIterator<[T, T]> {
    return this.#set.entries();
  }

  keys(): SetIterator<T> {
    return this.#set.keys();
  }

  values(): SetIterator<T> {
    return this.#set.values();
  }

  [Symbol.iterator](): SetIterator<T> {
    return this.#set.values();
  }

  // ═══ działania na zbiorach (equalDeep) ═════════════════════════════════════════════════════════

  /** Czy wartość jest w drugim zbiorze (porównanie przez equalDeep). */
  #inOther<U>(other: ReadonlySetLike<U>): (value: unknown) => boolean {
    const others = new SetStrict<unknown>(valuesOf(other));
    return (value) => others.has(value);
  }

  union<U>(other: ReadonlySetLike<U>): SetStrict<T | U> {
    return new SetStrict<T | U>([...this.#set, ...valuesOf(other)]);
  }

  intersection<U>(other: ReadonlySetLike<U>): SetStrict<T & U> {
    const inOther = this.#inOther(other);
    return new SetStrict(
      [...this.#set].filter(inOther) as (T & U)[],
    );
  }

  difference<U>(other: ReadonlySetLike<U>): SetStrict<T> {
    const inOther = this.#inOther(other);
    return new SetStrict([...this.#set].filter((v) => !inOther(v)));
  }

  symmetricDifference<U>(other: ReadonlySetLike<U>): SetStrict<T | U> {
    const inOther = this.#inOther(other);
    const own = new SetStrict<unknown>(this.#set);
    return new SetStrict<T | U>([
      ...[...this.#set].filter((v) => !inOther(v)),
      ...valuesOf(other).filter((o) => !own.has(o)),
    ]);
  }

  isSubsetOf(other: ReadonlySetLike<unknown>): boolean {
    const inOther = this.#inOther(other);
    return [...this.#set].every(inOther);
  }

  isSupersetOf(other: ReadonlySetLike<unknown>): boolean {
    const own = new SetStrict<unknown>(this.#set);
    return valuesOf(other).every((o) => own.has(o));
  }

  isDisjointFrom(other: ReadonlySetLike<unknown>): boolean {
    const inOther = this.#inOther(other);
    return ![...this.#set].some(inOther);
  }

  /** Zawartość dla equalDeep (pola prywatne są dla niego niewidoczne). */
  [EQUAL_DEEP_CONTENT](): readonly T[] {
    return [...this.#set];
  }

  /** console.log w Deno: „ReadonlySetStrict(n) { … }” — prawdziwa nazwa i zawartość. */
  [Symbol.for("Deno.customInspect")](
    inspect: Inspect,
    options: unknown,
  ): string {
    return inspect(new Set(this.#set), options)
      .replace(/^Set(?=\()/, "ReadonlySetStrict");
  }
}

export class MapStrict<K, V> extends Map<K, V> {
  readonly #index = new HashIndex<K>();

  constructor(iterable?: Iterable<readonly [K, V]> | null) {
    super();

    if (iterable) {
      for (const [key, value] of iterable) {
        this.set(key, value);
      }
    }
  }

  override set(key: K, value: V): this {
    if (!isObject(key)) return super.set(key, value);
    const stored = this.#index.find(key);
    if (stored !== undefined) return super.set(stored, value);
    this.#index.add(key);
    return super.set(key, value);
  }

  override get(key: K): V | undefined {
    if (!isObject(key)) return super.get(key);
    const stored = this.#index.find(key);
    return stored === undefined ? undefined : super.get(stored);
  }

  override has(key: K): boolean {
    if (!isObject(key)) return super.has(key);
    return this.#index.find(key) !== undefined;
  }

  override delete(key: K): boolean {
    if (!isObject(key)) return super.delete(key);
    const stored = this.#index.take(key);
    return stored !== undefined && super.delete(stored);
  }

  override clear(): void {
    this.#index.clear();
    super.clear();
  }
}

/**
 * Mapa tylko do odczytu: klucze porównywane przez equalDeep (jak w MapStrict).
 * Nie ma set / delete / clear — ani w typie, ani w działaniu.
 */
export class ReadonlyMapStrict<K, V> implements ReadonlyMap<K, V> {
  readonly #map: MapStrict<K, V>;

  constructor(iterable?: Iterable<readonly [K, V]> | null) {
    this.#map = new MapStrict(iterable);
  }

  get size(): number {
    return this.#map.size;
  }

  get(key: K): V | undefined {
    return this.#map.get(key);
  }

  has(key: K): boolean {
    return this.#map.has(key);
  }

  forEach(
    callbackfn: (value: V, key: K, map: ReadonlyMap<K, V>) => void,
    thisArg?: unknown,
  ): void {
    for (const [key, value] of this.#map) {
      callbackfn.call(thisArg, value, key, this);
    }
  }

  entries(): MapIterator<[K, V]> {
    return this.#map.entries();
  }

  keys(): MapIterator<K> {
    return this.#map.keys();
  }

  values(): MapIterator<V> {
    return this.#map.values();
  }

  [Symbol.iterator](): MapIterator<[K, V]> {
    return this.#map.entries();
  }

  /** Zawartość dla equalDeep (pola prywatne są dla niego niewidoczne). */
  [EQUAL_DEEP_CONTENT](): readonly (readonly [K, V])[] {
    return [...this.#map];
  }

  /** console.log w Deno: „ReadonlyMapStrict(n) { … }” — prawdziwa nazwa i zawartość. */
  [Symbol.for("Deno.customInspect")](
    inspect: Inspect,
    options: unknown,
  ): string {
    return inspect(new Map(this.#map), options)
      .replace(/^Map(?=\()/, "ReadonlyMapStrict");
  }
}
