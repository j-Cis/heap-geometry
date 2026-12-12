// ./drafts/d3/types.ts

import { SetStrict } from "../../plugin/collections.ts";
import { type Coord, coordKey, toCoord } from "./exact/coord.ts";
import { parseExact } from "./exact/exact_text.ts";

export type { Coord };

export type EqualDivisors = SetStrict<EqualDivisor>;
export type EqualDivisor = number;
/** Współrzędne: liczby całkowite albo zapis dokładny ("-1/3", "√2/2"). */
export type Vec3XYZ = [x: Coord, y: Coord, z: Coord];
export type Vec3XYZXYZ<A extends Vec3XYZ, B extends Vec3XYZ> =
  A extends B ? never : [A, B];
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
  const [x, y, z] = xyz.split(",").map((t) => toCoord(parseExact(t)));
  return Object.freeze<Vec3XYZ>([x!, y!, z!]);
};

/** Początek układu: punkt [0, 0, 0], tworzony w każdym magazynie punktów. */
export const ORIGIN: Readonly<Vec3XYZ> = Object.freeze<Vec3XYZ>([0, 0, 0]);

/** Zwraca powód, dla którego punktu nie wolno usunąć, albo undefined. */
export type PointDelGuard = (id: PointId) => string | undefined;
