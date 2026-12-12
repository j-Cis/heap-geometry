// ./plugin/collections.ts

import { deepEqual } from "./equal-deep.ts";
type Inspect = (value: unknown, options: unknown) => string;

/*
 * PRZYCZYNA Uyworzenia `SetStrict` i `MapStrict`: wbudowane Set i Map porównują tylko referencje!
 *
 * to zsestaw danych do testów.
 * ```
 * const b = {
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
 * DLATEGO UTWORZYŁEM `SetStrict` porównujE wartości przez `deepEqual`, a nie referencje.
 * TO `console.log(new SetStrict(d.k));` ZWRACA POPRAWNIE BEZ POWTÓRZENIEM
 * `SetStrict(1) [Set] { [ "1/6", "5/6" ] }`
 *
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
 * DLATEGO UTWORZYŁEM `MapStrict` porównujE wartości przez `deepEqual`, a nie referencje.
 * TO `console.log(new MapStrict(d.kv));` ZWRACA POPRAWNIE BEZ POWTÓRZENIEM
 * ```
 * MapStrict(1) [Map] {
 *   [ "1/6", "5/6" ] => { id: 17, xyz: [ 0, 0, "-2/3" ] }
 * }```
 */

export class SetStrict<T> extends Set<T> {
  constructor(iterable?: Iterable<T> | null) {
    super();

    if (iterable) {
      for (const value of iterable) {
        this.add(value);
      }
    }
  }

  override add(value: T): this {
    for (const storedValue of super.values()) {
      if (deepEqual(storedValue, value)) {
        return this;
      }
    }

    super.add(value);
    return this;
  }

  override has(value: T): boolean {
    for (const storedValue of super.values()) {
      if (deepEqual(storedValue, value)) {
        return true;
      }
    }

    return false;
  }

  override delete(value: T): boolean {
    for (const storedValue of super.values()) {
      if (deepEqual(storedValue, value)) {
        return super.delete(storedValue);
      }
    }

    return false;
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
 * Zbiór tylko do odczytu: wartości porównywane przez deepEqual (jak w SetStrict).
 * Nie ma add / delete / clear — ani w typie, ani w działaniu.
 * Działania na zbiorach (union, intersection, …) też porównują przez deepEqual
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

  // ── działania na zbiorach (deepEqual) ───────────────────────────

  #inOther<U>(other: ReadonlySetLike<U>): (value: T) => boolean {
    const others = valuesOf(other);
    return (value) => others.some((o) => deepEqual(o, value));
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
    const onlyOther = valuesOf(other).filter((o) =>
      ![...this.#set].some((v) => deepEqual(v, o))
    );
    return new SetStrict<T | U>([
      ...[...this.#set].filter((v) => !inOther(v)),
      ...onlyOther,
    ]);
  }

  isSubsetOf(other: ReadonlySetLike<unknown>): boolean {
    const inOther = this.#inOther(other);
    return [...this.#set].every(inOther);
  }

  isSupersetOf(other: ReadonlySetLike<unknown>): boolean {
    return valuesOf(other).every((o) =>
      [...this.#set].some((v) => deepEqual(v, o))
    );
  }

  isDisjointFrom(other: ReadonlySetLike<unknown>): boolean {
    const inOther = this.#inOther(other);
    return ![...this.#set].some(inOther);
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
  constructor(iterable?: Iterable<readonly [K, V]> | null) {
    super();

    if (iterable) {
      for (const [key, value] of iterable) {
        this.set(key, value);
      }
    }
  }

  override set(key: K, value: V): this {
    for (const storedKey of super.keys()) {
      if (deepEqual(storedKey, key)) {
        super.set(storedKey, value);
        return this;
      }
    }

    super.set(key, value);
    return this;
  }

  override get(key: K): V | undefined {
    for (const [storedKey, value] of super.entries()) {
      if (deepEqual(storedKey, key)) {
        return value;
      }
    }

    return undefined;
  }

  override has(key: K): boolean {
    for (const storedKey of super.keys()) {
      if (deepEqual(storedKey, key)) {
        return true;
      }
    }

    return false;
  }

  override delete(key: K): boolean {
    for (const storedKey of super.keys()) {
      if (deepEqual(storedKey, key)) {
        return super.delete(storedKey);
      }
    }

    return false;
  }
}


/**
 * Mapa tylko do odczytu: klucze porównywane przez deepEqual (jak w MapStrict).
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

  /** console.log w Deno: „ReadonlyMapStrict(n) { … }” — prawdziwa nazwa i zawartość. */
  [Symbol.for("Deno.customInspect")](
    inspect: Inspect,
    options: unknown,
  ): string {
    return inspect(new Map(this.#map), options)
      .replace(/^Map(?=\()/, "ReadonlyMapStrict");
  }
}
