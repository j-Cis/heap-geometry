// ./core/controller/heap/impl-keys.ts

import { MapStrict, ReadonlyMapStrict, SetStrict } from "$TypeScriptExtend$";
import type { HeapTrait } from "./trait.ts";
import type { UniqKey, UniqKeyDict, UniqLabel, UniqNum } from "./types.ts";

/** Stos, do którego należy klucz (punktów, odcinków, …). */
type KeyHeap = HeapTrait<unknown, unknown>;

/** Właściciel klucza: stos i id pozycji w nim. */
type KeyOwner = readonly [heap: KeyHeap, id: UniqNum];

/** Etykieta klucza; brak etykiety (także pusta) → błąd. */
const labelOf = (key: UniqKey): UniqLabel => {
  const label = key.description;
  if (label === undefined || label === "") {
    throw new TypeError('Klucz bez etykiety — użyj Symbol("etykieta")');
  }
  return label;
};

/**
 * Pula kluczy (symboli z etykietami) dla stosów punktów, odcinków, …,
 * które mają ją podpiętą.
 * - Klucz i jego etykieta są w puli unikalne.
 * - Klucze z nazwami dodajesz w dowolnej chwili: `k.add({ z: Symbol("🔵z") })`;
 *   słownik nazw: `k.dict()` albo krócej `k.K()`.
 * - Klucz podany stosowi, którego nie ma w puli, trafia do niej sam (bez nazwy).
 * - Przypięty klucz należy do jednej pozycji: [stos, id]. Odpięcie (usunięcie
 *   pozycji, `delKeys`) zostawia klucz w puli; z puli usuwa go dopiero `del`.
 *
 * Nazwy z `add` zna edytor tylko wtedy, gdy zmienna ma typ po dwukropku:
 * `const k: HeapSymbols = new HeapSymbols();`
 */
export class HeapSymbols<Names extends UniqKeyDict = Record<never, never>> {
  /** etykieta → klucz: cała pula (jedna etykieta, jeden klucz) */
  readonly #keyByLabel = new MapStrict<UniqLabel, UniqKey>();

  /** nazwa → klucz: klucze dodane przez `add` */
  readonly #keyByName = new MapStrict<string, UniqKey>();

  /** klucz → nazwa (żeby `del` usunął też nazwę) */
  readonly #nameByKey = new MapStrict<UniqKey, string>();

  /** klucz → [stos, id]: klucze przypięte */
  readonly #ownerByKey = new MapStrict<UniqKey, KeyOwner>();

  /**
   * stos → id → klucze. Zwykły Map, nie MapStrict: stosy rozróżniamy po
   * referencji (equalDeep nie widzi pól prywatnych, więc dwa stosy byłyby „równe”).
   */
  readonly #keysByHeap = new Map<
    KeyHeap,
    MapStrict<UniqNum, SetStrict<UniqKey>>
  >();

  // ═══ pula ══════════════════════════════════════════════════════════════════════════════════════

  /**
   * Dodaje klucze z nazwami do puli: `k.add({ nazwa: Symbol("etykieta"), … })`.
   * Błąd, gdy: klucz bez etykiety, nazwa zajęta (wyłapie też edytor), klucz
   * już jest w puli albo powtarza się w słowniku, etykieta należy do innego
   * klucza — wszystkie albo żaden.
   */
  add<New extends UniqKeyDict>(
    dict: New & { readonly [N in keyof New & keyof Names]: never },
  ): asserts this is HeapSymbols<Names & New> {
    const entries: [string, UniqKey][] = Object.entries<UniqKey>(dict);
    const listed = new MapStrict<UniqLabel, UniqKey>();
    for (const [name, key] of entries) {
      const label = labelOf(key);
      if (this.#keyByName.has(name)) {
        throw new Error(`Nazwa "${name}" jest już w puli`);
      }
      if (this.#keyByLabel.get(label) === key) {
        throw new Error(`Klucz "${label}" jest już w puli`);
      }
      if (listed.get(label) === key) {
        throw new Error(`Klucz "${label}" powtarza się w słowniku`);
      }
      if (this.#keyByLabel.has(label) || listed.has(label)) {
        throw new Error(`Etykieta "${label}" należy już do innego klucza`);
      }
      listed.set(label, key);
    }
    for (const [name, key] of entries) {
      this.#keyByLabel.set(labelOf(key), key);
      this.#keyByName.set(name, key);
      this.#nameByKey.set(key, name);
    }
  }

  /**
   * Słownik nazw: cały (`k.dict()`) albo tylko podane nazwy
   * (`k.dict(["z", "y"])` — lista albo zbiór). Nazwy nie ma w puli → błąd.
   */
  dict(): Names;
  dict<N extends keyof Names & string>(names: Iterable<N>): Pick<Names, N>;
  dict(names?: Iterable<string>): UniqKeyDict {
    return this.#dict(names);
  }

  /** To samo co `dict`, krócej: `k.K()`, `k.K(["z", "y"])`. */
  K(): Names;
  K<N extends keyof Names & string>(names: Iterable<N>): Pick<Names, N>;
  K(names?: Iterable<string>): UniqKeyDict {
    return this.#dict(names);
  }

  /**
   * Usuwa klucze z puli (razem z nazwą); ich etykiety stają się wolne.
   * Klucza nie ma w puli albo jest przypięty → błąd; wszystkie albo żaden.
   */
  del(keys: UniqKey | readonly UniqKey[]): void {
    const list = typeof keys === "symbol" ? [keys] : [...keys];
    for (const key of list) {
      if (!this.#has(key)) {
        throw new RangeError(`Nie ma klucza "${key.description}" w puli`);
      }
      const owner = this.#ownerByKey.get(key);
      if (owner !== undefined) {
        throw new Error(
          `Klucz "${key.description}" jest przypięty (${
            owner[0].constructor.name
          }, id ${owner[1]})`,
        );
      }
    }
    for (const key of list) {
      this.#keyByLabel.delete(labelOf(key));
      const name = this.#nameByKey.get(key);
      if (name === undefined) continue;
      this.#keyByName.delete(name);
      this.#nameByKey.delete(key);
    }
  }

  /** Liczba kluczy w puli (z nazwą i bez): `keys.count`. */
  get count(): number {
    return this.#keyByLabel.size;
  }

  /** Wypisuje liczbę kluczy w puli i zwraca tę samą pulę: `keys.printCount`. */
  get printCount(): this {
    console.log(this.count);
    return this;
  }

  /** Klucz o tej etykiecie (z puli) albo undefined. */
  byLabel(label: UniqLabel): UniqKey | undefined {
    return this.#keyByLabel.get(label);
  }

  // ═══ przypinanie do pozycji (dla stosów) ═══════════════════════════════════════════════════════

  /** Właściciel klucza: [stos, id] albo undefined (klucz nieprzypięty). */
  ownerOf(key: UniqKey): KeyOwner | undefined {
    return this.#ownerByKey.get(key);
  }

  /** Klucze jednej pozycji. */
  keysOf(heap: KeyHeap, id: UniqNum): readonly UniqKey[] {
    return Object.freeze([...(this.#keysByHeap.get(heap)?.get(id) ?? [])]);
  }

  /** Klucze wszystkich pozycji stosu, które je mają: id → klucze. */
  byHeap(heap: KeyHeap): ReadonlyMapStrict<UniqNum, readonly UniqKey[]> {
    return new ReadonlyMapStrict(
      [...(this.#keysByHeap.get(heap) ?? [])].map((
        [id, keys],
      ) => [id, Object.freeze([...keys])]),
    );
  }

  /**
   * Sprawdza przydziały [id, klucz] dla stosu — przed zapisem, wszystkie albo żaden.
   * Błąd, gdy:
   * - klucz nie ma etykiety;
   * - etykietę ma już inny klucz (w puli albo na tej samej liście);
   * - klucz jest przypięty do innej pozycji (także w innym stosie);
   * - klucz powtarza się na liście dla różnych id.
   */
  check(
    heap: KeyHeap,
    pairs: Iterable<readonly [id: UniqNum, key: UniqKey]>,
  ): void {
    const listedId = new MapStrict<UniqKey, UniqNum>();
    const listedKey = new MapStrict<UniqLabel, UniqKey>();
    for (const [id, key] of pairs) {
      const label = labelOf(key);
      const other = this.#keyByLabel.get(label) ?? listedKey.get(label);
      if (other !== undefined && other !== key) {
        throw new Error(`Etykieta "${label}" należy już do innego klucza`);
      }
      const owner = this.#ownerByKey.get(key);
      if (owner !== undefined && (owner[0] !== heap || owner[1] !== id)) {
        throw new Error(
          `Klucz "${label}" jest już zajęty (${owner[0].constructor.name}, id ${
            owner[1]
          })`,
        );
      }
      if ((listedId.get(key) ?? id) !== id) {
        throw new Error(`Klucz "${label}" powtarza się na liście`);
      }
      listedId.set(key, id);
      listedKey.set(label, key);
    }
  }

  /**
   * Przypina klucz do pozycji [stos, id]; klucza nie ma w puli → trafia do niej
   * (bez nazwy). Zob. `check`.
   */
  attach(heap: KeyHeap, id: UniqNum, key: UniqKey): void {
    this.check(heap, [[id, key]]);
    this.#keyByLabel.set(labelOf(key), key);
    this.#ownerByKey.set(key, Object.freeze([heap, id] as const));
    let byId = this.#keysByHeap.get(heap);
    if (byId === undefined) {
      byId = new MapStrict<UniqNum, SetStrict<UniqKey>>();
      this.#keysByHeap.set(heap, byId);
    }
    let keys = byId.get(id);
    if (keys === undefined) {
      keys = new SetStrict<UniqKey>();
      byId.set(id, keys);
    }
    keys.add(key);
  }

  /** Odpina klucz, jeśli jest przypięty w tym stosie; inaczej nic nie robi. Klucz zostaje w puli. */
  detach(heap: KeyHeap, key: UniqKey): void {
    const owner = this.#ownerByKey.get(key);
    if (owner === undefined || owner[0] !== heap) return;
    this.#ownerByKey.delete(key);
    const byId = this.#keysByHeap.get(heap);
    const keys = byId?.get(owner[1]);
    keys?.delete(key);
    if (keys?.size === 0) byId?.delete(owner[1]);
  }

  /** Odpina wszystkie klucze pozycji [stos, id]. Klucze zostają w puli. */
  detachAllOf(heap: KeyHeap, id: UniqNum): void {
    const byId = this.#keysByHeap.get(heap);
    for (const key of byId?.get(id) ?? []) this.#ownerByKey.delete(key);
    byId?.delete(id);
  }

  // ═══ pomocnicze ════════════════════════════════════════════════════════════════════════════════

  /** Czy klucz jest w puli. */
  #has(key: UniqKey): boolean {
    const label = key.description;
    return label !== undefined && this.#keyByLabel.get(label) === key;
  }

  /** Słownik z podanych nazw (domyślnie wszystkich); nazwy nie ma → błąd. */
  #dict(names: Iterable<string> = [...this.#keyByName.keys()]): UniqKeyDict {
    const out: Record<string, UniqKey> = {};
    for (const name of names) {
      const key = this.#keyByName.get(name);
      if (key === undefined) {
        throw new RangeError(`Nie ma nazwy "${name}" w puli`);
      }
      out[name] = key;
    }
    return Object.freeze(out);
  }
}
