// ./drafts/d3/vec3.ts
//
// Działania na wektorach liczb dokładnych — bez zaokrągleń.

import {
  type Coord,
  eAdd,
  eApprox,
  eIsZero,
  eMul,
  eScale,
  eSub,
  type Exact,
  toCoord,
  toExact,
} from "./number-exact.ts";
import { type Fraction, frAdd } from "./number-fraction.ts";

/** Współrzędne: liczby całkowite albo zapis dokładny ("-1/3", "√2/2"). */
export type Vec3XYZ = [x: Coord, y: Coord, z: Coord];
export type Vec3XYZXYZ<A extends Vec3XYZ, B extends Vec3XYZ> = A extends B
  ? never
  : [A, B];
export function vec3XYZXYZ(a: Vec3XYZ, b: Vec3XYZ): [Vec3XYZ, Vec3XYZ] {
  if (a === b) throw new Error("Points must be different");
  return [a, b];
}
export type ExactVec3 = readonly [x: Exact, y: Exact, z: Exact];

export const toExactVec = (v: Readonly<Vec3XYZ>): ExactVec3 => [
  toExact(v[0]),
  toExact(v[1]),
  toExact(v[2]),
];

export const toCoordVec = (v: ExactVec3): Readonly<Vec3XYZ> =>
  Object.freeze<Vec3XYZ>([toCoord(v[0]), toCoord(v[1]), toCoord(v[2])]);

export const sub = (a: ExactVec3, b: ExactVec3): ExactVec3 => [
  eSub(a[0], b[0]),
  eSub(a[1], b[1]),
  eSub(a[2], b[2]),
];

export const dot = (a: ExactVec3, b: ExactVec3): Exact =>
  eAdd(eAdd(eMul(a[0], b[0]), eMul(a[1], b[1])), eMul(a[2], b[2]));

export const cross = (a: ExactVec3, b: ExactVec3): ExactVec3 => [
  eSub(eMul(a[1], b[2]), eMul(a[2], b[1])),
  eSub(eMul(a[2], b[0]), eMul(a[0], b[2])),
  eSub(eMul(a[0], b[1]), eMul(a[1], b[0])),
];

export const isZero = (a: ExactVec3): boolean =>
  eIsZero(a[0]) && eIsZero(a[1]) && eIsZero(a[2]);

/** Punkt dzielący a→b w stosunku t (ułamek zwykły): a·(1−t) + b·t, dokładnie. */
export const lerp = (a: ExactVec3, b: ExactVec3, t: Fraction): ExactVec3 => {
  const s = frAdd([1n, 1n], [-t[0], t[1]]);
  const at = (i: 0 | 1 | 2): Exact => eAdd(eScale(a[i], s), eScale(b[i], t));
  return [at(0), at(1), at(2)];
};

/** Znak liczby dokładnej różnej od zera (z przybliżenia). */
export const isPositive = (a: Exact): boolean => !eIsZero(a) && eApprox(a) > 0;
