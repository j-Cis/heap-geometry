// ./plugin/hash-deep.ts
//
// Skrót wartości do indeksu w SetStrict i MapStrict.
// Zasada: gdy equalDeep(a, b), to hashDeep(a) === hashDeep(b).
// Odwrotnie nie musi być: różne wartości mogą mieć ten sam skrót (wtedy
// rozstrzyga equalDeep), więc skrót bierze tylko część informacji.

import { EQUAL_DEEP_CONTENT, hasEqualDeepContent } from "./equal-deep.ts";

/** Głębokość, do której skrót schodzi w obiekty (chroni też przed cyklami). */
const HASH_DEPTH = 3;

/** Skróty elementów bez kolejności (jak porównanie zawartości w equalDeep). */
const bag = (hashes: readonly string[]): string => [...hashes].sort().join(",");

export const hashDeep = (
  value: unknown,
  depth: number = HASH_DEPTH,
): string => {
  switch (typeof value) {
    case "number":
      return `n${value}`; // -0 → "n0", NaN → "nNaN" (jak equalDeep)
    case "bigint":
      return `b${value}`;
    case "string":
      return `s${value}`;
    case "boolean":
      return value ? "t" : "f";
    case "undefined":
      return "u";
    case "symbol":
      return `y${value.description ?? ""}`;
    case "function":
      return "F";
  }
  if (value === null || typeof value !== "object") return "0";
  if (depth === 0) return "o";
  const d = depth - 1;
  if (value instanceof Date) return `d${value.getTime()}`;

  let content = "";
  if (hasEqualDeepContent(value)) {
    content = bag(value[EQUAL_DEEP_CONTENT]().map((x) => hashDeep(x, d)));
  } else if (value instanceof Set) {
    content = bag([...value].map((x) => hashDeep(x, d)));
  } else if (value instanceof Map) {
    content = bag(
      [...value].map(([k, v]) => `${hashDeep(k, d)}>${hashDeep(v, d)}`),
    );
  }

  // własne pola z nazwą tekstową (także niewyliczalne, np. length tablicy);
  // gettery bez wywołania — jak w equalDeep
  const fields = Object.getOwnPropertyNames(value).sort().map((key) => {
    const desc = Object.getOwnPropertyDescriptor(value, key)!;
    return "value" in desc ? `${key}:${hashDeep(desc.value, d)}` : `${key}:g`;
  });

  return `{${content}|${fields.join(",")}}`;
};
