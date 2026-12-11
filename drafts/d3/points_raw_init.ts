// ./drafts/d3/points_raw_init.ts

import type { PointKey, Vec3XYZ } from "./types.ts";

export const pointsRawInit = (a: number): Vec3XYZ[] => [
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

export const pointsAddKeysByXYZ = (a: number): [Vec3XYZ, ReadonlySet<PointKey>][] => [
  [[0, 0, 0   ],new Set<PointKey>(["p0"])], // pt0
  [[0, 0, a   ],new Set<PointKey>(["pZ⁺"])], // pt1
  [[0, 0, -a  ],new Set<PointKey>(["pZ⁻"])], // pt2
  [[0, a, 0   ],new Set<PointKey>(["pY⁺"])], // pt3
  [[0, -a, 0  ],new Set<PointKey>(["pY⁻"])], // pt4
  [[a, 0, 0   ],new Set<PointKey>(["pX⁺"])], // pt5
  [[-a, 0, 0  ],new Set<PointKey>(["pX⁻"])], // pt6
  [[a, -a, -a ],new Set<PointKey>(["pW⁺"])], // pt7
  [[-a, a, a  ],new Set<PointKey>(["pW⁻"])], // pt8
  [[-a, -a, a ],new Set<PointKey>(["pV⁺"])], // pt9
  [[a, a, -a  ],new Set<PointKey>(["pV⁻"])], // pt10
  [[-a, a, -a ],new Set<PointKey>(["pU⁺"])], // pt11
  [[a, -a, a  ],new Set<PointKey>(["pU⁻"])], // pt12
  [[a, a, a   ],new Set<PointKey>(["pT⁺"])], // pt13
  [[-a, -a, -a],new Set<PointKey>(["pT⁻"])], // pt14
];