// ./drafts/d3/types.ts

export type Vec3XYZ = [x: number, y: number, z: number];
export type PointId = number;
export type PointXYZ = `${number},${number},${number}`;
export type PointKey = string;
export type PointKeys = Set<PointKey>;
export type PointEntry = {
  readonly id: PointId;
  readonly xyz: Readonly<Vec3XYZ>;
  readonly keys: readonly PointKey[];
};

export const toPointXYZ = (x: number, y: number, z: number): PointXYZ =>
  `${x},${y},${z}`;

export const fromPointXYZ = (xyz: PointXYZ): Vec3XYZ => {
  const [x, y, z] = xyz.split(",").map(Number);
  return [x!, y!, z!];
};
