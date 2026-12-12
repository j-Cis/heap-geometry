// ./drafts/d3_segments.ts

import { HeapPoints, HeapSegments } from "./d3/heap.ts";
import { MapStrict, SetStrict } from "../plugin/collections.ts";
import {
  type EqualDivisor,
  type PointKey,
  type SegmentKey,
  type Vec3XYZ,
  vec3XYZXYZ,
} from "./d3/types.ts";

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
