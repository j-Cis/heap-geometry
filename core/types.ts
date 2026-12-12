// ./core/types.ts
//
// Typy domeny, nieużywane (jeszcze) przez core/controller/heap/**.

import type { Vec3XYZ } from "$TypeScriptExtend$";
import type { HeapId } from "$CoreHeap$/trait.ts";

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
