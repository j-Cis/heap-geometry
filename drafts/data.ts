// ./drafts/data.ts

import type { EqualDivisor, PointKey, Vec3XYZ } from "./d3/types.ts";
import { vec3XYZXYZ } from "./d3/types.ts";
import type { SegmentKey } from "./d3/types.ts";
import { MapStrict, SetStrict } from "../plugin/collections.ts";

export const addPointsXYZ = (a: number): Vec3XYZ[] => [
  [0, 0, a], // pt1
  [0, 0, -a], // pt2
  [0, a, 0], // pt3
  [0, -a, 0], // pt4
  [a, 0, 0], // pt5
  [-a, 0, 0], // pt6
  [a, -a, -a], // pt7
  [-a, a, a], // pt8
  [-a, -a, a], // pt9
  [a, a, -a], // pt10
  [-a, a, -a], // pt11
  [a, -a, a], // pt12
  [a, a, a], // pt13
  [-a, -a, -a], // pt14
];

export const addPointsKeyByXYZ = (
  a: number,
): [Vec3XYZ, ReadonlySet<PointKey>][] => [
  [[0, 0, 0], new SetStrict<PointKey>(["p0"])], // pt0
  [[0, 0, a], new SetStrict<PointKey>(["pZ⁺"])], // pt1
  [[0, 0, -a], new SetStrict<PointKey>(["pZ⁻"])], // pt2
  [[0, a, 0], new SetStrict<PointKey>(["pY⁺"])], // pt3
  [[0, -a, 0], new SetStrict<PointKey>(["pY⁻"])], // pt4
  [[a, 0, 0], new SetStrict<PointKey>(["pX⁺"])], // pt5
  [[-a, 0, 0], new SetStrict<PointKey>(["pX⁻"])], // pt6

  [[a, -a, -a], new SetStrict<PointKey>(["pW⁺"])], // pt7
  [[-a, a, a], new SetStrict<PointKey>(["pW⁻"])], // pt8
  [[-a, -a, a], new SetStrict<PointKey>(["pV⁺"])], // pt9
  [[a, a, -a], new SetStrict<PointKey>(["pV⁻"])], // pt10
  [[-a, a, -a], new SetStrict<PointKey>(["pU⁺"])], // pt11
  [[a, -a, a], new SetStrict<PointKey>(["pU⁻"])], // pt12
  [[a, a, a], new SetStrict<PointKey>(["pT⁺"])], // pt13
  [[-a, -a, -a], new SetStrict<PointKey>(["pT⁻"])], // pt14
];

export const addSegmentsWithPointsEqualDivisor = (
  a: number,
): MapStrict<[Vec3XYZ, Vec3XYZ], [SetStrict<EqualDivisor>, SegmentKey]> => {
  return new MapStrict<
    [Vec3XYZ, Vec3XYZ],
    [SetStrict<EqualDivisor>, SegmentKey]
  >([
    [vec3XYZXYZ([0, 0, -a], [0, 0, a]), [
      new SetStrict<EqualDivisor>([4, 6]),
      "🔵z",
    ]],
    [vec3XYZXYZ([0, -a, 0], [0, a, 0]), [
      new SetStrict<EqualDivisor>([4, 6]),
      "🟢y",
    ]],
    [vec3XYZXYZ([-a, 0, 0], [a, 0, 0]), [
      new SetStrict<EqualDivisor>([4, 6]),
      "🔴x",
    ]],
    [vec3XYZXYZ([-a, a, a], [a, -a, -a]), [
      new SetStrict<EqualDivisor>([4, 6]),
      "🟡w",
    ]],
    [vec3XYZXYZ([a, a, -a], [-a, -a, a]), [
      new SetStrict<EqualDivisor>([4, 6]),
      "🟤v",
    ]],
    [vec3XYZXYZ([a, -a, a], [-a, a, -a]), [
      new SetStrict<EqualDivisor>([4, 6]),
      "⚪u",
    ]],
    [vec3XYZXYZ([-a, -a, -a], [a, a, a]), [
      new SetStrict<EqualDivisor>([4, 6]),
      "🟣t",
    ]],
  ]);
};
// [-a, a, a], [-2*a/3, 2*a/3, 2*a/3], [-a/2, a/2, a/2],  [-a/3, a/3, a/3],  [0, 0, 0], [a/3, -a/3, -a/3], [a/2, -a/2, -a/2], [2*a/3, -2*a/3, -2*a/3], [a, -a, -a]
// pomiędzy punktami
