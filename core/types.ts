// ./core/types.ts
//
// Typy domeny, nieużywane (jeszcze) przez core/controller/heap/**.

import type { Vec3XYZ } from "$TypeScriptExtend$";
import type { HeapId } from "$CoreHeap$/trait.ts";

/** Para dwóch różnych punktów (np. końce odcinka). */
export type Vec3XYZXYZ<A extends Vec3XYZ, B extends Vec3XYZ> = A extends B
  ? never
  : [A, B];

export function vec3XYZXYZ(a: Vec3XYZ, b: Vec3XYZ): [Vec3XYZ, Vec3XYZ] {
  if (a === b) throw new Error("Points must be different");
  return [a, b];
}

/**
 * Zwraca powód, dla którego punktu nie wolno usunąć, albo undefined.
 * Do TODO w HeapTrait: blokada usuwania punktu należącego do odcinka.
 */
export type PointDelGuard = (id: HeapId) => string | undefined;

/**
 * Prosta nośna odcinka: punkt początkowy i wektor kierunku (end − start).
 * Do TODO w HeapSegments: prosta nośna odcinka.
 */
export type SegmentLine = readonly [
  origin: Readonly<Vec3XYZ>,
  direction: Readonly<Vec3XYZ>,
];
