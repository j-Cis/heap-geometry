// ./drafts/d3/vec3.ts
//
// Działania na wektorach liczb dokładnych — bez zaokrągleń.

import {
  eRawAdd,
  eRawApprox,
  eRawIsZero,
  eRawMul,
  eRawScale,
  eRawSub,
  type Exact,
  exactFromRaw,
  type ExactRaw,
  exactToRaw,
} from "./number-exact.ts";
import { type Fraction, frAdd } from "./number-fraction.ts";

/** Współrzędne: liczby całkowite albo zapis dokładny ("-1/3", "√2/2"). */
export type Vec3XYZ = [x: Exact, y: Exact, z: Exact];
export type Vec3XYZXYZ<A extends Vec3XYZ, B extends Vec3XYZ> = A extends B
  ? never
  : [A, B];
export function vec3XYZXYZ(a: Vec3XYZ, b: Vec3XYZ): [Vec3XYZ, Vec3XYZ] {
  if (a === b) throw new Error("Points must be different");
  return [a, b];
}
export type ExactRawVec3 = readonly [x: ExactRaw, y: ExactRaw, z: ExactRaw];

export const vec3ToRaw = (v: Readonly<Vec3XYZ>): ExactRawVec3 => [
  exactToRaw(v[0]),
  exactToRaw(v[1]),
  exactToRaw(v[2]),
];

export const vec3FromRaw = (v: ExactRawVec3): Readonly<Vec3XYZ> =>
  Object.freeze<Vec3XYZ>([
    exactFromRaw(v[0]),
    exactFromRaw(v[1]),
    exactFromRaw(v[2]),
  ]);

export const sub = (a: ExactRawVec3, b: ExactRawVec3): ExactRawVec3 => [
  eRawSub(a[0], b[0]),
  eRawSub(a[1], b[1]),
  eRawSub(a[2], b[2]),
];

export const dot = (a: ExactRawVec3, b: ExactRawVec3): ExactRaw =>
  eRawAdd(
    eRawAdd(eRawMul(a[0], b[0]), eRawMul(a[1], b[1])),
    eRawMul(a[2], b[2]),
  );

export const cross = (a: ExactRawVec3, b: ExactRawVec3): ExactRawVec3 => [
  eRawSub(eRawMul(a[1], b[2]), eRawMul(a[2], b[1])),
  eRawSub(eRawMul(a[2], b[0]), eRawMul(a[0], b[2])),
  eRawSub(eRawMul(a[0], b[1]), eRawMul(a[1], b[0])),
];

export const isZero = (a: ExactRawVec3): boolean =>
  eRawIsZero(a[0]) && eRawIsZero(a[1]) && eRawIsZero(a[2]);

/** Punkt dzielący a→b w stosunku t (ułamek zwykły): a·(1−t) + b·t, dokładnie. */
export const lerp = (
  a: ExactRawVec3,
  b: ExactRawVec3,
  t: Fraction,
): ExactRawVec3 => {
  const s = frAdd([1n, 1n], [-t[0], t[1]]);
  const at = (i: 0 | 1 | 2): ExactRaw =>
    eRawAdd(eRawScale(a[i], s), eRawScale(b[i], t));
  return [at(0), at(1), at(2)];
};

/** Znak liczby dokładnej różnej od zera (z przybliżenia). */
export const isPositive = (a: ExactRaw): boolean =>
  !eRawIsZero(a) && eRawApprox(a) > 0;
