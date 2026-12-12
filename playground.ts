// ./drafts/d3_segments.ts

import { HeapPoints, HeapSegments } from "$CoreHeap$/impl.ts";
import { MapStrict, SetStrict, type Vec3XYZ } from "$TypeScriptExtend$";
import { vec3XYZXYZ } from "@/core/types.ts";
import { type EqualDivisor, type PointKey, type SegmentKey } from "$CoreHeap$";

const points = new HeapPoints();
const segments = new HeapSegments({ points });
// więcej zmiennych — dowolny callback, także lambda:
segments.add(
  (a: number) =>
    new MapStrict<[Vec3XYZ, Vec3XYZ], [SetStrict<EqualDivisor>, SegmentKey]>([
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
    ]),
  1,
);
segments.printHeap;
points.printHeap;

const SKALA = 1;
const pt = new HeapPoints();
pt.add((a: number) =>
  new SetStrict<Vec3XYZ>([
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
  ]), SKALA);
pt.addKeys((a: number) =>
  new SetStrict<[Vec3XYZ, SetStrict<PointKey>]>([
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
  ]), SKALA);
pt.printHeap;
