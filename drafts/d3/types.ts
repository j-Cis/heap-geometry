// ./drafts/d3/types.ts

import { ReadonlyMapStrict, SetStrict } from "../../plugin/collections.ts";
import { type Coord, coordKey, toCoord } from "./exact/coord.ts";
import { exactParse } from "$TypeScriptExtend$";

export type { Coord };

export type EqualDivisors = SetStrict<EqualDivisor>;
export type EqualDivisor = number;
/** Współrzędne: liczby całkowite albo zapis dokładny ("-1/3", "√2/2"). */
export type Vec3XYZ = [x: Coord, y: Coord, z: Coord];
export type Vec3XYZXYZ<A extends Vec3XYZ, B extends Vec3XYZ> = A extends B
  ? never
  : [A, B];
export function vec3XYZXYZ(a: Vec3XYZ, b: Vec3XYZ): [Vec3XYZ, Vec3XYZ] {
  if (a === b) throw new Error("Points must be different");
  return [a, b];
}
export type PointId = number;
/** Klucz punktu: jednoznaczne zapisy trzech współrzędnych, np. "0,-1/3,√2". */
export type PointXYZ = `${string},${string},${string}`;
export type PointKey = string;
export type PointKeys = SetStrict<PointKey>;
export type PointEntry = {
  readonly id: PointId;
  readonly xyz: Readonly<Vec3XYZ>;
  readonly keys: readonly PointKey[];
};

export const toPointXYZ = (x: Coord, y: Coord, z: Coord): PointXYZ =>
  `${coordKey(x)},${coordKey(y)},${coordKey(z)}`;

/** Zwraca zamrożoną kopię: zapis do niej rzuca błąd. */
export const fromPointXYZ = (xyz: PointXYZ): Readonly<Vec3XYZ> => {
  const [x, y, z] = xyz.split(",").map((t) => toCoord(exactParse(t)));
  return Object.freeze<Vec3XYZ>([x!, y!, z!]);
};

/** Początek układu: punkt [0, 0, 0], tworzony w każdym magazynie punktów. */
export const ORIGIN: Readonly<Vec3XYZ> = Object.freeze<Vec3XYZ>([0, 0, 0]);

/** Zwraca powód, dla którego punktu nie wolno usunąć, albo undefined. */
export type PointDelGuard = (id: PointId) => string | undefined;

//------------------

// ./drafts/d3/segment_types.ts

export type SegmentId = number;
export type SegmentKey = string;
export type SegmentKeys = SetStrict<SegmentKey>;

/** Para końców bez zwrotu: mniejsze ID pierwsze. Klucz unikalności odcinka. */
export type SegmentPair = `${number}-${number}`;

/**
 * Końce odcinka: [pierwszy, ostatni] — punkty pod kluczami `FIRST_KEY` i `LAST_KEY`.
 * Nie zmieniają się przy zmianie zwrotu.
 */
export type SegmentEnds = readonly [first: PointId, last: PointId];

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

/** Prosta nośna odcinka: punkt początkowy i wektor kierunku (end − start). */
export type SegmentLine = readonly [
  origin: Readonly<Vec3XYZ>,
  direction: Readonly<Vec3XYZ>,
];

/**
 * Położenie punktu na osi odcinka, liczone z obu stron:
 * `inc` — od pierwszego punktu (rośnie od 0 do 1),
 * `dec` — od ostatniego punktu (maleje od 1 do 0).
 * Np. { inc: "1/6", dec: "5/6" }. Stałe — nie zależą od zwrotu.
 * Dokładne, chyba że każda współrzędna kierunku jest sumą kilku wyrazów
 * (np. 1+√2) — wtedy przybliżone (number).
 */
export type InnerKey = { readonly inc: Coord; readonly dec: Coord };

/** Klucz pierwszego punktu odcinka. */
export const FIRST_KEY: InnerKey = Object.freeze({ inc: 0, dec: 1 });

/** Klucz ostatniego punktu odcinka. */
export const LAST_KEY: InnerKey = Object.freeze({ inc: 1, dec: 0 });

/** Punkt leżący na odcinku. */
export type InnerPoint = {
  readonly id: PointId;
  readonly xyz: Readonly<Vec3XYZ>;
};

/** Wszystkie punkty odcinka razem z końcami: { inc, dec } → punkt, od pierwszego do ostatniego. */
export type InnerPoints = ReadonlyMapStrict<InnerKey, InnerPoint>;

export type SegmentEntry = {
  readonly id: SegmentId;
  readonly inner: InnerPoints;
  readonly keys: readonly SegmentKey[];
  readonly vectorSense: VectorSense;
};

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

export const toSegmentPair = (a: PointId, b: PointId): SegmentPair =>
  a < b ? `${a}-${b}` : `${b}-${a}`;
