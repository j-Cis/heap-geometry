// ./plugin/equal-deep.ts

/**
 * Czy każdemu elementowi `a` odpowiada osobny element `b` (kolejność bez znaczenia).
 * Do porównywania zawartości Set i Map.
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

/** Zawartość trzymana wewnętrznie (nie we własnych polach): Date, Set, Map. */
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

/** Własne pola obiektu (dla tablic: indeksy i length). */
function sameOwnKeys(
  a: object,
  b: object,
  seen: WeakMap<object, WeakSet<object>>,
): boolean {
  const keysA = Reflect.ownKeys(a);
  const keysB = Reflect.ownKeys(b);

  if (keysA.length !== keysB.length) return false;

  return keysA.every((key) =>
    keysB.includes(key) &&
    equalDeep(Reflect.get(a, key), Reflect.get(b, key), seen)
  );
}
