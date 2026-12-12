// ./core/controller/heap/types.ts
//
// Typy używane przez core/controller/heap/**.

import {
  type Exact,
  exactFromRaw,
  exactKey,
  exactRawParse,
  type Vec3XYZ,
} from "$TypeScriptExtend$";

// ── punkty ────────────────────────────────────────────────────────

/** Klucz punktu: jednoznaczne zapisy trzech współrzędnych, np. "0,-1/3,√2". */
export type PointXYZ = `${string},${string},${string}`;
export type PointKey = string;

export const toPointXYZ = (x: Exact, y: Exact, z: Exact): PointXYZ =>
  `${exactKey(x)},${exactKey(y)},${exactKey(z)}`;

/** Zwraca zamrożoną kopię: zapis do niej rzuca błąd. */
export const fromPointXYZ = (xyz: PointXYZ): Readonly<Vec3XYZ> => {
  const [x, y, z] = xyz.split(",").map((t) => exactFromRaw(exactRawParse(t)));
  return Object.freeze<Vec3XYZ>([x!, y!, z!]);
};

/** Początek układu: punkt [0, 0, 0], tworzony w każdym magazynie punktów. */
export const ORIGIN: Readonly<Vec3XYZ> = Object.freeze<Vec3XYZ>([0, 0, 0]);

// ── odcinki ───────────────────────────────────────────────────────

export type EqualDivisor = number;
export type SegmentKey = string;

/**
 * Zwrot wektora odcinka:
 * "inc" — od pierwszego do ostatniego, "dec" — od ostatniego do pierwszego.
 */
export type VectorSense = "inc" | "dec";

/** Końce podane współrzędnymi. */
export type SegmentXYZ = readonly [
  start: Readonly<Vec3XYZ>,
  end: Readonly<Vec3XYZ>,
];

/**
 * Położenie punktu na osi odcinka, liczone z obu stron:
 * `inc` — od pierwszego punktu (rośnie od 0 do 1),
 * `dec` — od ostatniego punktu (maleje od 1 do 0).
 * Np. { inc: "1/6", dec: "5/6" }. Stałe — nie zależą od zwrotu.
 * Dokładne, chyba że każda współrzędna kierunku jest sumą kilku wyrazów
 * (np. 1+√2) — wtedy przybliżone (number).
 */
export type InnerKey = { readonly inc: Exact; readonly dec: Exact };

/** Klucz pierwszego punktu odcinka. */
export const FIRST_KEY: InnerKey = Object.freeze({ inc: 0, dec: 1 });

/** Klucz ostatniego punktu odcinka. */
export const LAST_KEY: InnerKey = Object.freeze({ inc: 1, dec: 0 });

/** Dzielniki z etykietą (jedną albo kilkoma): [dzielniki, etykiety]. */
export type DivisorsWithKeys = readonly [
  divisors: Iterable<EqualDivisor>,
  keys: SegmentKey | Iterable<SegmentKey>,
];

/**
 * Odcinki do utworzenia, np. `map`: końce → dzielniki
 * albo końce → [dzielniki, etykieta].
 * Każdy dzielnik n dzieli odcinek na n równych części i dodaje punkty podziału.
 */
export type SegmentsInit = Iterable<
  readonly [ends: SegmentXYZ, value: Iterable<EqualDivisor> | DivisorsWithKeys]
>;

/** Czy wartość to [dzielniki, etykiety] (a nie same dzielniki)? */
export const hasKeys = (
  value: Iterable<EqualDivisor> | DivisorsWithKeys,
): value is DivisorsWithKeys =>
  Array.isArray(value) && value.length === 2 && typeof value[0] !== "number";
