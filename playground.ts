// ./playground.ts

import { HeapKeys, HeapPoints, HeapSegments } from "$CoreHeap$/impl.ts";

const keys = new HeapKeys();
const points = new HeapPoints({ keys });
const segments = new HeapSegments({ points, keys });
/* PRZYJETA ZASADA ETYKIET
 * - wzór `🔵pZ*` oraz `🔵*z*` takż `🔵z` i :
 *   - `🔵*z*` sa rownolegle do `🔵z`
 * - wzór `🟢pY*` oraz `🟢*y*` takż `🟢y` i :
 *   - `🟢*y*` sa rownolegle do `🟢y`
 * - wzór `🔴pX*` oraz `🔴*x*` takż `🔴x` i :
 *   - `🔴*x*` sa rownolegle do `🔴x`
 * - wzór `🟨pW*` oraz `*🟨*w` takż `🟨w`:
 *   - `*🟨*w` oraz `🟨w` wychodzą z `🟨pW⁺`
 * - wzór `🟫pV*` oraz `*🟫*v` takż `🟫v`:
 *   - `*🟫*v` oraz `🟫v` wychodzą z `🟫pV⁺`
 * - wzór `⬜pU*` oraz `*⬜*u` takż `⬜u`:
 *   - `*⬜*u` oraz `⬜u` wychodzą z `⬜pU⁺`
 * - wzór `🟪pT*` oraz `*🟪*t` takż `🟪t`:
 *   - `*🟪*t` oraz `🟪t` wychodzą z `🟪pT⁺`
 */
const SKALA = 1;

// [punkt, klucz?]; więcej zmiennych — więcej parametrów:
points.add((a: number) => [
  [[0, 0, a], "🔵pZ⁺"],
  [[0, 0, -a], "🔵pZ⁻"],
  [[0, a, 0], "🟢pY⁺"],
  [[0, -a, 0], "🟢pY⁻"],
  [[a, 0, 0], "🔴pX⁺"],
  [[-a, 0, 0], "🔴pX⁻"],
  [[a, -a, -a], "🟨pW⁺"],
  [[-a, a, a], "🟨pW⁻"],
  [[-a, -a, a], "🟫pV⁺"],
  [[a, a, -a], "🟫pV⁻"],
  [[-a, a, -a], "⬜pU⁺"],
  [[a, -a, a], "⬜pU⁻"],
  [[a, a, a], "🟪pT⁺"],
  [[-a, -a, -a], "🟪pT⁻"],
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

  [[a, -a, -a], [a, -a, a], [4, 6], "🔵🟨zw"],
  [[-a, -a, -a], [-a, -a, a], [4, 6], "🔵🟫zv"],
  [[-a, a, -a], [-a, a, a], [4, 6], "🔵⬜zu"],
  [[a, a, -a], [a, a, a], [4, 6], "🔵🟪zt"],

  [[a, -a, -a], [a, a, -a], [4, 6], "🟢🟨yw"],
  [[-a, -a, a], [-a, a, a], [4, 6], "🟢🟫yv"],
  [[-a, -a, -a], [-a, a, -a], [4, 6], "🟢⬜yu"],
  [[a, -a, a], [a, a, a], [4, 6], "🟢🟪yt"],

  [[-a, -a, -a], [a, -a, -a], [4, 6], "🔴🟨xw"],
  [[-a, -a, a], [a, -a, a], [4, 6], "🔴🟫xv"],
  [[-a, a, -a], [a, a, -a], [4, 6], "🔴⬜xu"],
  [[-a, a, a], [a, a, a], [4, 6], "🔴🟪xt"],

  // NOWE
  [[0, a, -a], [0, a, a], [4, 6], "🔵🟢zy⁺"],
  [[0, -a, -a], [0, -a, a], [4, 6], "🔵🟢zy⁻"],
  [[a, 0, -a], [a, 0, a], [4, 6], "🔵🔴zx⁺"],
  [[-a, 0, -a], [-a, 0, a], [4, 6], "🔵🔴zx⁻"],

  [[0, -a, a], [0, a, a], [4, 6], "🟢🔵yz⁺"],
  [[0, -a, -a], [0, a, -a], [4, 6], "🟢🔵yz⁻"],
  [[a, -a, 0], [a, a, 0], [4, 6], "🟢🔴yx⁺"],
  [[-a, -a, 0], [-a, a, 0], [4, 6], "🟢🔴yx⁻"],

  [[-a, 0, a], [a, 0, a], [4, 6], "🔴🔵xz⁺"],
  [[-a, 0, -a], [a, 0, -a], [4, 6], "🔴🔵xz⁻"],
  [[-a, a, 0], [a, a, 0], [4, 6], "🔴🟢xy⁺"],
  [[-a, -a, 0], [a, -a, 0], [4, 6], "🔴🟢xy⁻"],
], SKALA);
segments.printHeap;
points.printHeap;
const pt = new HeapPoints({ keys: new HeapKeys() });

// [0, 0, 0] jest od startu — klucz przez addKeys; [cel, klucz], cel: id albo współrzędne:
pt.printHeap;
