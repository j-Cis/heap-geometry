// ./core/controller/heap/trait.ts

import type { Exact, ReadonlyMapStrict } from "$TypeScriptExtend$";
import type { HeapSymbols } from "./impl-keys.ts";
import type { UniqKey, UniqLabel, UniqNum } from "./types.ts";

/**
 * Wspólny wzór stosu pozycji (punktów, odcinków, …).
 * `Value` — co podajemy do `set`, `Entry` — co zwraca `get`.
 * Klucze pozycji trzyma podpięta pula kluczy (HeapSymbols): klucz jest unikalny
 * we wszystkich stosach, które mają podpiętą tę samą pulę.
 */
export abstract class HeapTrait<Value, Entry> {
  // TODO: wersje zbiorcze (lista zamiast jednej wartości) w get / del itp.,
  //       w tym wszystkie pozycje jako lista danych (dawne getPoints /
  //       getSegments; printHeap tylko wypisuje) — zastanowić się nad potrzebą.
  // TODO: blokada usuwania punktu, który należy do odcinka w podpiętym stosie
  //       odcinków (dawne addDelGuard) — zachowanie do ustalenia.

  /** Podpięta pula kluczy — ustalana przy tworzeniu, nie do podmiany. */
  readonly #keys: HeapSymbols;
  #nextUniqNum: UniqNum = 0;

  constructor(keys: HeapSymbols) {
    this.#keys = keys;
  }

  /** Podpięta pula kluczy (tylko odczyt). */
  get keys(): HeapSymbols {
    return this.#keys;
  }

  /** Dodaje pozycję; gdy taka już jest → błąd. Zwraca jej id. */
  abstract set(value: Value): UniqNum;

  /** Czy istnieje pozycja o tym id. */
  abstract has(id: UniqNum): boolean;

  /** Liczba pozycji w stosie: `points.count`. */
  abstract get count(): number;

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

  /** Wypisuje liczbę pozycji i zwraca ten sam stos: `points.printCount`. */
  get printCount(): this {
    console.log(this.count);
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
    return typeof keys === "symbol" ? [keys] : [...keys];
  }

  /** Przypina klucz do id: `heap.keyByUniqNum = [id, klucz]`. Klucz zajęty → błąd. */
  set keyByUniqNum([id, key]: readonly [id: UniqNum, key: UniqKey]) {
    this.requireUniqNum(id);
    this.#keys.attach(this, id, key);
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

  /** Odpina wszystkie klucze danego id (zostają w puli); gdy nie ma takiego id → błąd. */
  delKeysByUniqNum(id: UniqNum): void {
    this.requireUniqNum(id);
    this.dropKeysOf(id);
  }

  /** Odpina podane klucze od tego stosu (zostają w puli; klucz, którego ten stos nie ma, jest pomijany). */
  delKeys(keys: UniqKey | readonly UniqKey[]): void {
    for (const key of this.keyList(keys)) this.#keys.detach(this, key);
  }

  /**
   * Pozycja o danym kluczu — podanym jako symbol albo jego etykieta
   * (np. `K.z` albo "🔵z"); gdy w tym stosie nikt nie ma tego klucza → błąd.
   */
  getByKeyOne(key: UniqKey | UniqLabel): Entry {
    const sym = typeof key === "symbol" ? key : this.#keys.byLabel(key);
    const owner = sym === undefined ? undefined : this.#keys.ownerOf(sym);
    if (owner === undefined || owner[0] !== this) {
      const label = typeof key === "symbol" ? key.description : key;
      throw new RangeError(`Nie ma pozycji z kluczem "${label}" w tym stosie`);
    }
    return this.get(owner[1]);
  }

  /** Dla `del` w klasach pochodnych: odpina klucze bez sprawdzania id. */
  protected dropKeysOf(id: UniqNum): void {
    this.#keys.detachAllOf(this, id);
  }
}
