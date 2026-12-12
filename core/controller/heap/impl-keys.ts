// ./core/controller/heap/impl-keys.ts

import { MapStrict, ReadonlyMapStrict, SetStrict } from "$TypeScriptExtend$";
import type { HeapTrait } from "./trait.ts";
import type { UniqKey, UniqNum } from "./types.ts";

/** Stos, do którego należy klucz (punktów, odcinków, …). */
type KeyHeap = HeapTrait<unknown, unknown>;

/** Właściciel klucza: stos i id pozycji w nim. */
type KeyOwner = readonly [heap: KeyHeap, id: UniqNum];

/**
 * Stos kluczy: pilnuje, by klucz był unikalny we wszystkich stosach
 * (punktów, odcinków, …), które mają podpięty ten sam HeapKeys.
 * Każdy klucz należy do jednej pozycji: [stos, id].
 */
export class HeapKeys {
  /** klucz → [stos, id] */
  readonly #ownerByKey = new MapStrict<UniqKey, KeyOwner>();

  /**
   * stos → id → klucze. Zwykły Map, nie MapStrict: stosy rozróżniamy po
   * referencji (equalDeep nie widzi pól prywatnych, więc dwa stosy byłyby „równe”).
   */
  readonly #keysByHeap = new Map<
    KeyHeap,
    MapStrict<UniqNum, SetStrict<UniqKey>>
  >();

  /** Właściciel klucza: [stos, id] albo undefined. */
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
   * Klucz należący do innej pozycji (także w innym stosie) albo powtórzony
   * na liście dla różnych id → błąd.
   */
  check(
    heap: KeyHeap,
    pairs: Iterable<readonly [id: UniqNum, key: UniqKey]>,
  ): void {
    const listed = new MapStrict<UniqKey, UniqNum>();
    for (const [id, key] of pairs) {
      const owner = this.#ownerByKey.get(key);
      if (owner !== undefined && (owner[0] !== heap || owner[1] !== id)) {
        throw new Error(
          `Klucz "${key}" jest już zajęty (${owner[0].constructor.name}, id ${
            owner[1]
          })`,
        );
      }
      if ((listed.get(key) ?? id) !== id) {
        throw new Error(`Klucz "${key}" powtarza się na liście`);
      }
      listed.set(key, id);
    }
  }

  /** Dodaje klucz do pozycji [stos, id]; klucz zajęty przez inną pozycję → błąd. */
  set(heap: KeyHeap, id: UniqNum, key: UniqKey): void {
    this.check(heap, [[id, key]]);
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

  /** Usuwa klucz, jeśli należy do tego stosu (inaczej nic nie robi). */
  del(heap: KeyHeap, key: UniqKey): void {
    const owner = this.#ownerByKey.get(key);
    if (owner === undefined || owner[0] !== heap) return;
    this.#ownerByKey.delete(key);
    const byId = this.#keysByHeap.get(heap);
    const keys = byId?.get(owner[1]);
    keys?.delete(key);
    if (keys?.size === 0) byId?.delete(owner[1]);
  }

  /** Usuwa wszystkie klucze pozycji [stos, id]. */
  delAllOf(heap: KeyHeap, id: UniqNum): void {
    const byId = this.#keysByHeap.get(heap);
    for (const key of byId?.get(id) ?? []) this.#ownerByKey.delete(key);
    byId?.delete(id);
  }
}
