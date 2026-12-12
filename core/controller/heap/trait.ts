// ./core/controller/heap/trait.ts

import {
  type Exact,
  MapStrict,
  ReadonlyMapStrict,
  SetStrict,
} from "$TypeScriptExtend$";

export type HeapId = number;
export type HeapKey = string;

/**
 * Wspólny wzór magazynu pozycji (punktów albo odcinków).
 * `Value` — co podajemy do `set`, `Entry` — co zwraca `get`.
 */
export abstract class HeapTrait<Value, Entry> {
  // TODO: wersje zbiorcze (lista zamiast jednej wartości) w get / del itp.,
  //       w tym wszystkie pozycje jako lista danych (dawne getPoints /
  //       getSegments; printHeap tylko wypisuje) — zastanowić się nad potrzebą.
  // TODO: blokada usuwania punktu, który należy do odcinka w podpiętym stosie
  //       odcinków (dawne addDelGuard) — zachowanie do ustalenia.

  #idByKey = new MapStrict<HeapKey, HeapId>();
  #keyByID = new MapStrict<HeapId, SetStrict<HeapKey>>();

  /** Dodaje pozycję; gdy taka już jest → błąd. Zwraca jej id. */
  abstract set(value: Value): HeapId;

  /** Czy istnieje pozycja o tym id. */
  abstract has(id: HeapId): boolean;

  /** Pozycja o tym id; gdy takiej nie ma → błąd. */
  abstract get(id: HeapId): Entry;

  /** Usuwa pozycję o tym id; gdy takiej nie ma → błąd. */
  abstract del(id: HeapId): void;

  /** Wszystkie pozycje zawierające punkt (x, y, z). */
  abstract getByXyzAll(x: Exact, y: Exact, z: Exact): Entry[];

  /** Wszystkie istniejące id (dla `printHeap`). */
  protected abstract ids(): Iterable<HeapId>;

  /** Wypisuje wszystkie pozycje i zwraca ten sam magazyn: `points.printHeap`. */
  get printHeap(): this {
    console.log([...this.ids()].map((id) => this.get(id)));
    return this;
  }

  /** Błąd, gdy nie ma pozycji o tym id. */
  protected requireID(id: HeapId): void {
    if (!this.has(id)) throw new RangeError(`Nie ma pozycji o id ${id}`);
  }

  /** Dodaje klucz do id: `heap.keyByID = [id, klucz]`. Klucz zajęty przez inne id → błąd. */
  set keyByID([id, key]: readonly [id: HeapId, key: HeapKey]) {
    this.requireID(id);
    const owner = this.#idByKey.get(key);
    if (owner !== undefined && owner !== id) {
      throw new Error(`Klucz "${key}" ma już pozycja o id ${owner}`);
    }
    let keys = this.#keyByID.get(id);
    if (keys === undefined) {
      keys = new SetStrict<HeapKey>();
      this.#keyByID.set(id, keys);
    }
    keys.add(key);
    this.#idByKey.set(key, id);
  }

  /** Klucze wszystkich id, które je mają: id → klucze. */
  get keyByID(): ReadonlyMapStrict<HeapId, readonly HeapKey[]> {
    return new ReadonlyMapStrict(
      [...this.#keyByID].map(([id, keys]) => [id, Object.freeze([...keys])]),
    );
  }

  /** Klucze jednego id (do budowania `Entry`). */
  protected keysOf(id: HeapId): readonly HeapKey[] {
    return Object.freeze([...(this.#keyByID.get(id) ?? [])]);
  }

  /** Usuwa wszystkie klucze danego id; gdy nie ma takiego id → błąd. */
  delKeysById(id: HeapId): void {
    this.requireID(id);
    this.dropKeysOf(id);
  }

  /** Usuwa podane klucze (klucz, którego nikt nie ma, jest pomijany). */
  delKeys(keys: HeapKey | readonly HeapKey[]): void {
    for (const key of typeof keys === "string" ? [keys] : keys) {
      const id = this.#idByKey.get(key);
      if (id === undefined) continue;
      this.#idByKey.delete(key);
      const own = this.#keyByID.get(id);
      own?.delete(key);
      if (own?.size === 0) this.#keyByID.delete(id);
    }
  }

  /** Pozycja o danym kluczu; gdy nikt nie ma tego klucza → błąd. */
  getByKeyOne(key: HeapKey): Entry {
    const id = this.#idByKey.get(key);
    if (id === undefined) {
      throw new RangeError(`Nie ma pozycji z kluczem "${key}"`);
    }
    return this.get(id);
  }

  /** Dla `del` w klasach pochodnych: usuwa klucze bez sprawdzania id. */
  protected dropKeysOf(id: HeapId): void {
    for (const key of this.#keyByID.get(id) ?? []) this.#idByKey.delete(key);
    this.#keyByID.delete(id);
  }
}
