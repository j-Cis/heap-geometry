// ./core/controller/heap/trait.ts

import type { Exact, ReadonlyMapStrict } from "$TypeScriptExtend$";
import type { HeapKeys } from "./impl-keys.ts";
import type { UniqKey, UniqNum } from "./types.ts";

/**
 * Wspólny wzór stosu pozycji (punktów, odcinków, …).
 * `Value` — co podajemy do `set`, `Entry` — co zwraca `get`.
 * Klucze pozycji trzyma podpięty stos kluczy (HeapKeys): klucz jest unikalny
 * we wszystkich stosach, które mają podpięty ten sam HeapKeys.
 */
export abstract class HeapTrait<Value, Entry> {
  // TODO: wersje zbiorcze (lista zamiast jednej wartości) w get / del itp.,
  //       w tym wszystkie pozycje jako lista danych (dawne getPoints /
  //       getSegments; printHeap tylko wypisuje) — zastanowić się nad potrzebą.
  // TODO: blokada usuwania punktu, który należy do odcinka w podpiętym stosie
  //       odcinków (dawne addDelGuard) — zachowanie do ustalenia.

  /** Podpięty stos kluczy — ustalany przy tworzeniu, nie do podmiany. */
  readonly #keys: HeapKeys;
  #nextUniqNum: UniqNum = 0;

  constructor(keys: HeapKeys) {
    this.#keys = keys;
  }

  /** Podpięty stos kluczy (tylko odczyt). */
  get keys(): HeapKeys {
    return this.#keys;
  }

  /** Dodaje pozycję; gdy taka już jest → błąd. Zwraca jej id. */
  abstract set(value: Value): UniqNum;

  /** Czy istnieje pozycja o tym id. */
  abstract has(id: UniqNum): boolean;

  /** Pozycja o tym id; gdy takiej nie ma → błąd. */
  abstract get(id: UniqNum): Entry;

  /** Usuwa pozycję o tym id; gdy takiej nie ma → błąd. */
  abstract del(id: UniqNum): void;

  /** Wszystkie pozycje zawierające punkt (x, y, z). */
  abstract getByXyzAll(x: Exact, y: Exact, z: Exact): Entry[];

  /** Wszystkie istniejące id (dla `printHeap`). */
  protected abstract ids(): Iterable<UniqNum>;

  /** Wypisuje wszystkie pozycje i zwraca ten sam stos: `points.printHeap`. */
  get printHeap(): this {
    console.log([...this.ids()].map((id) => this.get(id)));
    return this;
  }

  /** Nowe id: kolejne, nie wraca po usunięciu pozycji. */
  protected newUniqNum(): UniqNum {
    return this.#nextUniqNum++;
  }

  /** Id, które dostanie następna nowa pozycja (do sprawdzeń przed zapisem). */
  protected get nextUniqNum(): UniqNum {
    return this.#nextUniqNum;
  }

  /** Błąd, gdy nie ma pozycji o tym id. */
  protected requireUniqNum(id: UniqNum): void {
    if (!this.has(id)) throw new RangeError(`Nie ma pozycji o id ${id}`);
  }

  /** Klucz albo kilka kluczy → lista kluczy. */
  protected keyList(
    keys: UniqKey | readonly UniqKey[] = [],
  ): readonly UniqKey[] {
    return typeof keys === "string" ? [keys] : [...keys];
  }

  /** Dodaje klucz do id: `heap.keyByUniqNum = [id, klucz]`. Klucz zajęty → błąd. */
  set keyByUniqNum([id, key]: readonly [id: UniqNum, key: UniqKey]) {
    this.requireUniqNum(id);
    this.#keys.set(this, id, key);
  }

  /** Klucze wszystkich id tego stosu, które je mają: id → klucze. */
  get keyByUniqNum(): ReadonlyMapStrict<UniqNum, readonly UniqKey[]> {
    return this.#keys.byHeap(this);
  }

  /** Klucze jednego id (do budowania `Entry`). */
  protected keysOf(id: UniqNum): readonly UniqKey[] {
    return this.#keys.keysOf(this, id);
  }

  /** Sprawdza przydziały [id, klucz] przed zapisem — wszystkie albo żaden. */
  protected checkKeys(
    pairs: Iterable<readonly [id: UniqNum, key: UniqKey]>,
  ): void {
    this.#keys.check(this, pairs);
  }

  /** Usuwa wszystkie klucze danego id; gdy nie ma takiego id → błąd. */
  delKeysByUniqNum(id: UniqNum): void {
    this.requireUniqNum(id);
    this.dropKeysOf(id);
  }

  /** Usuwa podane klucze tego stosu (klucz, którego ten stos nie ma, jest pomijany). */
  delKeys(keys: UniqKey | readonly UniqKey[]): void {
    for (const key of this.keyList(keys)) this.#keys.del(this, key);
  }

  /** Pozycja o danym kluczu; gdy w tym stosie nikt nie ma tego klucza → błąd. */
  getByKeyOne(key: UniqKey): Entry {
    const owner = this.#keys.ownerOf(key);
    if (owner === undefined || owner[0] !== this) {
      throw new RangeError(`Nie ma pozycji z kluczem "${key}" w tym stosie`);
    }
    return this.get(owner[1]);
  }

  /** Dla `del` w klasach pochodnych: usuwa klucze bez sprawdzania id. */
  protected dropKeysOf(id: UniqNum): void {
    this.#keys.delAllOf(this, id);
  }
}
