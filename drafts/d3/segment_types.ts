// ./drafts/d3/segment_types.ts

import { ReadonlyMapStrict , SetStrict } from "../../plugin/collections.ts";
import type { Coord, EqualDivisor, PointId, Vec3XYZ } from "./types.ts";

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
