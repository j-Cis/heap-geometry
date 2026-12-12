// ./core/types_to_delete.ts
//
// Typy z dawnego drafts, zastąpione w core/controller/heap/**:
// PointId, SegmentId → HeapId; PointEntry → HeapPointEntry;
// SegmentEntry → HeapSegmentEntry; InnerPoint → SegmentPoint;
// SegmentPair, toSegmentPair, SegmentEnds → prywatne #pair i FIRST_KEY / LAST_KEY.
// Nic ich nie używa — do usunięcia.

import {
  ReadonlyMapStrict,
  SetStrict,
  type Vec3XYZ,
} from "$TypeScriptExtend$";
import type {
  EqualDivisor,
  InnerKey,
  PointKey,
  SegmentKey,
  VectorSense,
} from "$CoreHeap$/types.ts";

export type EqualDivisors = SetStrict<EqualDivisor>;
export type PointId = number;
export type PointKeys = SetStrict<PointKey>;
export type PointEntry = {
  readonly id: PointId;
  readonly xyz: Readonly<Vec3XYZ>;
  readonly keys: readonly PointKey[];
};

export type SegmentId = number;
export type SegmentKeys = SetStrict<SegmentKey>;

/** Para końców bez zwrotu: mniejsze ID pierwsze. Klucz unikalności odcinka. */
export type SegmentPair = `${number}-${number}`;

/**
 * Końce odcinka: [pierwszy, ostatni] — punkty pod kluczami `FIRST_KEY` i `LAST_KEY`.
 * Nie zmieniają się przy zmianie zwrotu.
 */
export type SegmentEnds = readonly [first: PointId, last: PointId];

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

export const toSegmentPair = (a: PointId, b: PointId): SegmentPair =>
  a < b ? `${a}-${b}` : `${b}-${a}`;
