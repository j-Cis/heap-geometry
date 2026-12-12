// ./drafts/d3/segment_types.ts

import { ReadonlyMapStrict , SetStrict } from "../../plugin/collections.ts";
import type { Coord, EqualDivisor, PointId, Vec3XYZ } from "./types.ts";

export type SegmentId = number;
export type SegmentKey = string;
export type SegmentKeys = SetStrict<SegmentKey>;

/** Para końców bez zwrotu: mniejsze ID pierwsze. Klucz unikalności odcinka. */
export type SegmentPair = `${number}-${number}`;

/** Końce ze zwrotem: od `start` do `end`. */
export type SegmentEnds = readonly [start: PointId, end: PointId];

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
 * Położenie punktu na odcinku wg zwrotu: [część od początku, część od końca],
 * np. ["1/6", "5/6"]. Dokładne, chyba że każda współrzędna kierunku jest sumą
 * kilku wyrazów (np. 1+√2) — wtedy przybliżone (number).
 */
export type InnerKey = readonly [fromStart: Coord, fromEnd: Coord];

/** Punkt leżący na odcinku. */
export type InnerPoint = {
  readonly id: PointId;
  readonly xyz: Readonly<Vec3XYZ>;
};

/** Punkty na odcinku: położenie → punkt, w kolejności od początku odcinka. */
export type InnerPoints = ReadonlyMapStrict<InnerKey, InnerPoint>;

export type SegmentEntry = {
  readonly id: SegmentId;
  readonly ends: SegmentXYZ;
  readonly endIDs: SegmentEnds;
  readonly inner: InnerPoints;
  readonly keys: readonly SegmentKey[];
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
