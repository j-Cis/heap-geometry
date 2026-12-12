// ./playground.ts

import { HeapKeys, HeapPoints, HeapSegments } from "$CoreHeap$/impl.ts";

const keys = new HeapKeys();
const points = new HeapPoints({ keys });
const segments = new HeapSegments({ points, keys });

const SKALA = 1;

// [punkt, klucz?]; więcej zmiennych — więcej parametrów:
points.add((a: number) => [
  [[0, 0, a], "🔵pZ⁺"], // pt1
  [[0, 0, -a], "🔵pZ⁻"], // pt2
  [[0, a, 0], "🟢pY⁺"], // pt3
  [[0, -a, 0], "🟢pY⁻"], // pt4
  [[a, 0, 0], "🔴pX⁺"], // pt5
  [[-a, 0, 0], "🔴pX⁻"], // pt6
  [[a, -a, -a], "🟨pW⁺"], // pt7
  [[-a, a, a], "🟨pW⁻"], // pt8
  [[-a, -a, a], "🟫pV⁺"], // pt9
  [[a, a, -a], "🟫pV⁻"], // pt10
  [[-a, a, -a], "⬜pU⁺"], // pt11
  [[a, -a, a], "⬜pU⁻"], // pt12
  [[a, a, a], "🟪pT⁺"], // pt13
  [[-a, -a, -a], "🟪pT⁻"], // pt14
], SKALA);
points.addKeys(() => [[0, "p0"]]); // pt0 (to samo: [[0, 0, 0], "p0"])
// [początek, koniec, dzielniki?, klucz?]; więcej zmiennych — więcej parametrów: (co z lambda?)
segments.add((a: number) => [
  [[0, 0, -a], [0, 0, a], [4, 6], "🔵z"],
  [[0, -a, 0], [0, a, 0], [4, 6], "🟢y"],
  [[-a, 0, 0], [a, 0, 0], [4, 6], "🔴x"],

  [[-a, a, a], [a, -a, -a], [4, 6], "🟨w"],
  [[a, a, -a], [-a, -a, a], [4, 6], "🟫v"],
  [[a, -a, a], [-a, a, -a], [4, 6], "⬜u"],
  [[-a, -a, -a], [a, a, a], [4, 6], "🟪t"],

  // wszystkie `🔵*z*` sa rownolegle do `🔵z`
  [[a, -a, -a], [a, -a, a], [4, 6], "🔵🟨zw"],
  [[-a, -a, -a], [-a, -a, a], [4, 6], "🔵🟫zv"],
  [[-a, a, -a], [-a, a, a], [4, 6], "🔵⬜zu"],
  [[a, a, -a], [a, a, a], [4, 6], "🔵🟪zt"],

  // wszystkie `🟢*y*` sa rownolegle do `🟢y
  [[a, -a, -a], [a, a, -a], [4, 6], "🟢🟨yw"],
  [[-a, -a, a], [-a, a, a], [4, 6], "🟢🟫yv"],
  [[-a, -a, -a], [-a, a, -a], [4, 6], "🟢⬜yu"],
  [[a, -a, a], [a, a, a], [4, 6], "🟢🟪yt"],

  // wszystkie `🔴*x*` sa rownolegle do `🔴x`
  [[-a, -a, -a], [a, -a, -a], [4, 6], "🔴🟨xw"],
  [[-a, -a, a], [a, -a, a], [4, 6], "🔴🟫xv"],
  [[-a, a, -a], [a, a, -a], [4, 6], "🔴⬜xu"],
  [[-a, a, a], [a, a, a], [4, 6], "🔴🟪xt"],
], SKALA);
segments.printHeap;
points.printHeap;
const pt = new HeapPoints({ keys: new HeapKeys() });

// [0, 0, 0] jest od startu — klucz przez addKeys; [cel, klucz], cel: id albo współrzędne:
pt.printHeap;
