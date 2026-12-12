// ./drafts/d3/vec3.ts
//
// Działania na wektorach liczb dokładnych — bez zaokrągleń.

import { toCoord, toExact } from "./exact/coord.ts";
import {
  addE,
  approxE,
  type Exact,
  isZeroE,
  mulE,
  scaleE,
  subE,
} from "./exact/exact.ts";
import { addR, type Rational } from "./exact/rational.ts";
import type { Vec3XYZ } from "./types.ts";

export type ExactVec3 = readonly [x: Exact, y: Exact, z: Exact];

export const toExactVec = (v: Readonly<Vec3XYZ>): ExactVec3 => [
  toExact(v[0]),
  toExact(v[1]),
  toExact(v[2]),
];

export const toCoordVec = (v: ExactVec3): Readonly<Vec3XYZ> =>
  Object.freeze<Vec3XYZ>([toCoord(v[0]), toCoord(v[1]), toCoord(v[2])]);

export const sub = (a: ExactVec3, b: ExactVec3): ExactVec3 => [
  subE(a[0], b[0]),
  subE(a[1], b[1]),
  subE(a[2], b[2]),
];

export const dot = (a: ExactVec3, b: ExactVec3): Exact =>
  addE(addE(mulE(a[0], b[0]), mulE(a[1], b[1])), mulE(a[2], b[2]));

export const cross = (a: ExactVec3, b: ExactVec3): ExactVec3 => [
  subE(mulE(a[1], b[2]), mulE(a[2], b[1])),
  subE(mulE(a[2], b[0]), mulE(a[0], b[2])),
  subE(mulE(a[0], b[1]), mulE(a[1], b[0])),
];

export const isZero = (a: ExactVec3): boolean =>
  isZeroE(a[0]) && isZeroE(a[1]) && isZeroE(a[2]);

/** Punkt dzielący a→b w stosunku t (ułamek zwykły): a·(1−t) + b·t, dokładnie. */
export const lerp = (a: ExactVec3, b: ExactVec3, t: Rational): ExactVec3 => {
  const s = addR([1n, 1n], [-t[0], t[1]]);
  const at = (i: 0 | 1 | 2): Exact => addE(scaleE(a[i], s), scaleE(b[i], t));
  return [at(0), at(1), at(2)];
};

/** Znak liczby dokładnej różnej od zera (z przybliżenia). */
export const isPositive = (a: Exact): boolean => !isZeroE(a) && approxE(a) > 0;
