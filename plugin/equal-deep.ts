// ./plugin/equal-deep.ts

/**
 * Klucz metody, przez którą obiekt pokazuje `equalDeep` swoją zawartość.
 *
 * Pola prywatne (`#…`) są niewidoczne dla `Reflect.ownKeys`, więc dwa obiekty
 * klasy, która trzyma dane tylko w polach prywatnych, wyglądałyby na równe.
 * Taka klasa podaje zawartość tą metodą (np. `ReadonlyMapStrict`,
 * `ReadonlySetStrict`). Metoda zwraca listę elementów; kolejność nie ma
 * znaczenia (jak w Set i Map).
 */
export const EQUAL_DEEP_CONTENT: unique symbol = Symbol("equalDeep.content");

/** Obiekt, który sam podaje swoją zawartość do porównania. */
export type EqualDeepContent = {
  readonly [EQUAL_DEEP_CONTENT]: () => readonly unknown[];
};

/** Czy obiekt podaje swoją zawartość przez `EQUAL_DEEP_CONTENT`. */
export const hasEqualDeepContent = (x: object): x is EqualDeepContent =>
  typeof (x as Partial<EqualDeepContent>)[EQUAL_DEEP_CONTENT] === "function";

/**
 * Czy każdemu elementowi `a` odpowiada osobny element `b` (kolejność bez znaczenia).
 * Do porównywania zawartości Set, Map i obiektów z `EQUAL_DEEP_CONTENT`.
 */
function matchAll<T>(
  a: readonly T[],
  b: readonly T[],
  same: (x: T, y: T) => boolean,
): boolean {
  if (a.length !== b.length) return false;
  const used = new Array<boolean>(b.length).fill(false);
  return a.every((x) => {
    const i = b.findIndex((y, j) => !used[j] && same(x, y));
    if (i < 0) return false;
    used[i] = true;
    return true;
  });
}

/**
 * Porównanie przez zawartość, nie przez referencje.
 *
 * Do dalszych zmian:
 * - Gettery (właściwości z akcesorem) są na razie pomijane: `equalDeep` ich
 *   nie wywołuje, bo getter może zmieniać stan (np. `vectorSenseReverse`
 *   w `HeapSegments`). Sprawdzane jest tylko to, że oba obiekty mają taką
 *   właściwość jako getter. Do ustalenia: czy i jak porównywać ich wartości.
 * - Pola prywatne (`#…`) są niewidoczne. Klasa, która trzyma w nich dane,
 *   musi podać zawartość przez `EQUAL_DEEP_CONTENT`; inaczej dwa jej obiekty
 *   są „równe” (np. dwa różne `HeapPoints`).
 */
export function equalDeep(
  a: unknown,
  b: unknown,
  seen: WeakMap<object, WeakSet<object>> = new WeakMap(),
): boolean {
  if (a === b) return true;

  if (
    typeof a !== "object" || a === null ||
    typeof b !== "object" || b === null
  ) {
    return Number.isNaN(a) && Number.isNaN(b);
  }

  if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) {
    return false;
  }

  let paired = seen.get(a);

  if (paired?.has(b)) return true;

  if (!paired) {
    paired = new WeakSet<object>();
    seen.set(a, paired);
  }

  paired.add(b);

  const result = sameContent(a, b, seen) && sameOwnKeys(a, b, seen);

  // nieudane porównanie nie może zostać zapamiętane jako „równe”
  if (!result) paired.delete(b);

  return result;
}

/**
 * Zawartość trzymana wewnętrznie (nie we własnych polach): Date, Set, Map
 * i obiekty z `EQUAL_DEEP_CONTENT`.
 */
function sameContent(
  a: object,
  b: object,
  seen: WeakMap<object, WeakSet<object>>,
): boolean {
  if (a instanceof Date && b instanceof Date) {
    const ta = a.getTime();
    const tb = b.getTime();
    return ta === tb || (Number.isNaN(ta) && Number.isNaN(tb));
  }

  if (hasEqualDeepContent(a) && hasEqualDeepContent(b)) {
    return matchAll(
      a[EQUAL_DEEP_CONTENT](),
      b[EQUAL_DEEP_CONTENT](),
      (x, y) => equalDeep(x, y, seen),
    );
  }

  if (a instanceof Set && b instanceof Set) {
    return matchAll([...a], [...b], (x, y) => equalDeep(x, y, seen));
  }

  if (a instanceof Map && b instanceof Map) {
    return matchAll(
      [...a],
      [...b],
      ([ka, va], [kb, vb]) =>
        equalDeep(ka, kb, seen) && equalDeep(va, vb, seen),
    );
  }

  return true;
}

/**
 * Własne pola obiektu (dla tablic: indeksy i length).
 * Gettery nie są wywoływane — zob. opis `equalDeep`.
 */
function sameOwnKeys(
  a: object,
  b: object,
  seen: WeakMap<object, WeakSet<object>>,
): boolean {
  const keysA = Reflect.ownKeys(a);
  const keysB = Reflect.ownKeys(b);

  if (keysA.length !== keysB.length) return false;

  return keysA.every((key) => {
    const da = Reflect.getOwnPropertyDescriptor(a, key);
    const db = Reflect.getOwnPropertyDescriptor(b, key);
    if (da === undefined || db === undefined) return false;
    const dataA = "value" in da;
    if (dataA !== "value" in db) return false;
    // getter po obu stronach: na razie bez porównania wartości
    if (!dataA) return true;
    return equalDeep(da.value, db.value, seen);
  });
}
