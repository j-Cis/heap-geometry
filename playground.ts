// ./playground.ts

import { HeapPoints, HeapSegments, HeapSymbols } from "$CoreHeap$/impl.ts";

/**
 * Klucze: symbole z etykietami (etykieta = tekst w `Symbol(…)`).
 * Nazwa = etykieta bez kolorów; ⁺ → `_p`, ⁻ → `_n`, np. `K.pZ_p` = Symbol("🔵pZ⁺").
 * Szukanie po etykiecie: `segments.getByKeyOne("🔵z")` (to samo co `K.z`).
 * Pula kluczy: `keys.add({…})` w dowolnej chwili; słownik nazw: `keys.K()` (to samo co `keys.dict()`).
 */
const keys: HeapSymbols = new HeapSymbols(); // typ po dwukropku: bez niego edytor nie zna nazw z `keys.add`
keys.add({
  // punkty
  p0: Symbol("p0"),
  pZ_p: Symbol("🔵pZ⁺"),
  pZ_n: Symbol("🔵pZ⁻"),
  pY_p: Symbol("🟢pY⁺"),
  pY_n: Symbol("🟢pY⁻"),
  pX_p: Symbol("🔴pX⁺"),
  pX_n: Symbol("🔴pX⁻"),
  pW_p: Symbol("🟨pW⁺"),
  pW_n: Symbol("🟨pW⁻"),
  pV_p: Symbol("🟫pV⁺"),
  pV_n: Symbol("🟫pV⁻"),
  pU_p: Symbol("⬜pU⁺"),
  pU_n: Symbol("⬜pU⁻"),
  pT_p: Symbol("🟪pT⁺"),
  pT_n: Symbol("🟪pT⁻"),
  // odcinki
  z: Symbol("🔵z"),
  y: Symbol("🟢y"),
  x: Symbol("🔴x"),
  w: Symbol("🟨w"),
  v: Symbol("🟫v"),
  u: Symbol("⬜u"),
  t: Symbol("🟪t"),
  zw: Symbol("🔵🟨zw"),
  zv: Symbol("🔵🟫zv"),
  zu: Symbol("🔵⬜zu"),
  zt: Symbol("🔵🟪zt"),
  yw: Symbol("🟢🟨yw"),
  yv: Symbol("🟢🟫yv"),
  yu: Symbol("🟢⬜yu"),
  yt: Symbol("🟢🟪yt"),
  xw: Symbol("🔴🟨xw"),
  xv: Symbol("🔴🟫xv"),
  xu: Symbol("🔴⬜xu"),
  xt: Symbol("🔴🟪xt"),
  zy_p: Symbol("🔵🟢zy⁺"),
  zy_n: Symbol("🔵🟢zy⁻"),
  zx_p: Symbol("🔵🔴zx⁺"),
  zx_n: Symbol("🔵🔴zx⁻"),
  yz_p: Symbol("🟢🔵yz⁺"),
  yz_n: Symbol("🟢🔵yz⁻"),
  yx_p: Symbol("🟢🔴yx⁺"),
  yx_n: Symbol("🟢🔴yx⁻"),
  xz_p: Symbol("🔴🔵xz⁺"),
  xz_n: Symbol("🔴🔵xz⁻"),
  xy_p: Symbol("🔴🟢xy⁺"),
  xy_n: Symbol("🔴🟢xy⁻"),

  wz_n: Symbol("🟨🔵wz⁻"),
  vz_n: Symbol("🟫🔵vz⁻"),
  uz_p: Symbol("⬜🔵uz⁺"),
  tz_p: Symbol("🟪🔵tz⁺"),
  wy_n: Symbol("🟨🟢wy⁻"),
  vy_p: Symbol("🟫🟢vy⁺"),
  uy_n: Symbol("⬜🟢uy⁻"),
  ty_p: Symbol("🟪🟢ty⁺"),
  wx_n: Symbol("🟨🔴wx⁻"),
  vx_n: Symbol("🟫🔴vx⁻"),
  ux_p: Symbol("⬜🔴ux⁺"),
  tx_p: Symbol("🟪🔴tx⁺"),
  wz_p_rev: Symbol("🟨🔵wz⁺"),
  vz_p_rev: Symbol("🟫🔵vz⁺"),
  uz_n_rev: Symbol("⬜🔵uz⁻"),
  tz_n_rev: Symbol("🟪🔵tz⁻"),
  wy_p_rev: Symbol("🟨🟢wy⁺"),
  vy_n_rev: Symbol("🟫🟢vy⁻"),
  uy_p_rev: Symbol("⬜🟢uy⁺"),
  ty_n_rev: Symbol("🟪🟢ty⁻"),
  wx_p_rev: Symbol("🟨🔴wx⁺"),
  vx_p_rev: Symbol("🟫🔴vx⁺"),
  ux_n_rev: Symbol("⬜🔴ux⁻"),
  tx_n_rev: Symbol("🟪🔴tx⁻"),
});
const K = keys.K();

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
// deno-fmt-ignore
points.add((a: number) => [
  [[0 , 0 , a ], K.pZ_p], //Symbol("🔵pZ⁺"),
  [[0 , 0 , -a], K.pZ_n], //Symbol("🔵pZ⁻"),
  [[0 , a , 0 ], K.pY_p], //Symbol("🟢pY⁺"),
  [[0 , -a, 0 ], K.pY_n], //Symbol("🟢pY⁻"),
  [[a , 0 , 0 ], K.pX_p], //Symbol("🔴pX⁺"),
  [[-a, 0 , 0 ], K.pX_n], //Symbol("🔴pX⁻"),
  [[a , -a, -a], K.pW_p], //Symbol("🟨pW⁺"),
  [[-a, a , a ], K.pW_n], //Symbol("🟨pW⁻"),
  [[-a, -a, a ], K.pV_p], //Symbol("🟫pV⁺"),
  [[a , a , -a], K.pV_n], //Symbol("🟫pV⁻"),
  [[-a, a , -a], K.pU_p], //Symbol("⬜pU⁺"),
  [[a , -a, a ], K.pU_n], //Symbol("⬜pU⁻"),
  [[a , a , a ], K.pT_p], //Symbol("🟪pT⁺"),
  [[-a, -a, -a], K.pT_n], //Symbol("🟪pT⁻"),
], SKALA);
points.addKeys(() => [[0, K.p0]]); // pt0 (to samo: [[0, 0, 0], K.p0])
// [początek, koniec, dzielniki?, klucz?]; więcej zmiennych — więcej parametrów: (co z lambda?)
// deno-fmt-ignore
segments.add((a: number) => [
  [[0, 0, -a], [0, 0, a], [4, 6], K.z], //Symbol("🔵z"),
  [[0, -a, 0], [0, a, 0], [4, 6], K.y], //Symbol("🟢y"),
  [[-a, 0, 0], [a, 0, 0], [4, 6], K.x], //Symbol("🔴x"),

  [[-a,  a,  a], [ a, -a, -a], [4, 6], K.w], //Symbol("🟨w"),
  [[ a,  a, -a], [-a, -a,  a], [4, 6], K.v], //Symbol("🟫v"),
  [[ a, -a,  a], [-a,  a, -a], [4, 6], K.u], //Symbol("⬜u"),
  [[-a, -a, -a], [ a,  a,  a], [4, 6], K.t], //Symbol("🟪t"),

  [[ a, -a, -a], [ a, -a, a], [4, 6], K.zw], //Symbol("🔵🟨zw"),
  [[-a, -a, -a], [-a, -a, a], [4, 6], K.zv], //Symbol("🔵🟫zv"),
  [[-a,  a, -a], [-a,  a, a], [4, 6], K.zu], //Symbol("🔵⬜zu"),
  [[ a,  a, -a], [ a,  a, a], [4, 6], K.zt], //Symbol("🔵🟪zt"),

  [[ a, -a, -a], [ a, a, -a], [4, 6], K.yw], //Symbol("🟢🟨yw"),
  [[-a, -a,  a], [-a, a,  a], [4, 6], K.yv], //Symbol("🟢🟫yv"),
  [[-a, -a, -a], [-a, a, -a], [4, 6], K.yu], //Symbol("🟢⬜yu"),
  [[ a, -a,  a], [ a, a,  a], [4, 6], K.yt], //Symbol("🟢🟪yt"),

  [[-a, -a, -a], [a, -a, -a], [4, 6], K.xw], //Symbol("🔴🟨xw"),
  [[-a, -a,  a], [a, -a,  a], [4, 6], K.xv], //Symbol("🔴🟫xv"),
  [[-a,  a, -a], [a,  a, -a], [4, 6], K.xu], //Symbol("🔴⬜xu"),
  [[-a,  a,  a], [a,  a,  a], [4, 6], K.xt], //Symbol("🔴🟪xt"),

  [[ 0,  a, -a], [ 0,  a, a], [4, 6], K.zy_p], //Symbol("🔵🟢zy⁺"),
  [[ 0, -a, -a], [ 0, -a, a], [4, 6], K.zy_n], //Symbol("🔵🟢zy⁻"),
  [[ a,  0, -a], [ a,  0, a], [4, 6], K.zx_p], //Symbol("🔵🔴zx⁺"),
  [[-a,  0, -a], [-a,  0, a], [4, 6], K.zx_n], //Symbol("🔵🔴zx⁻"),

  [[0 , -a, a ], [0 , a, a ], [4, 6], K.yz_p], //Symbol("🟢🔵yz⁺"),
  [[0 , -a, -a], [0 , a, -a], [4, 6], K.yz_n], //Symbol("🟢🔵yz⁻"),
  [[a , -a, 0 ], [a , a, 0 ], [4, 6], K.yx_p], //Symbol("🟢🔴yx⁺"),
  [[-a, -a, 0 ], [-a, a, 0 ], [4, 6], K.yx_n], //Symbol("🟢🔴yx⁻"),

  [[-a,  0,  a], [a,  0,  a], [4, 6], K.xz_p], //Symbol("🔴🔵xz⁺"),
  [[-a,  0, -a], [a,  0, -a], [4, 6], K.xz_n], //Symbol("🔴🔵xz⁻"),
  [[-a,  a,  0], [a,  a,  0], [4, 6], K.xy_p], //Symbol("🔴🟢xy⁺"),
  [[-a, -a,  0], [a, -a,  0], [4, 6], K.xy_n], //Symbol("🔴🟢xy⁻"),

  [[ a, -a, -a], [-a,  a, -a], [4, 6], [K.wz_n, K.uz_n_rev] ], //Symbol("🟨🔵wz⁻"), Symbol("⬜🔵uz⁻"), //🟨⬜
  [[-a, -a, -a], [ a,  a, -a], [4, 6], [K.vz_n, K.tz_n_rev] ], //Symbol("🟫🔵vz⁻"), Symbol("🟪🔵tz⁻"), //🟫🟪
  [[-a,  a,  a], [ a, -a,  a], [4, 6], [K.uz_p, K.wz_p_rev] ], //Symbol("⬜🔵uz⁺"), Symbol("🟨🔵wz⁺"), //⬜🟨
  [[ a,  a,  a], [-a, -a,  a], [4, 6], [K.tz_p, K.vz_p_rev] ], //Symbol("🟪🔵tz⁺"), Symbol("🟫🔵vz⁺"), //🟪🟫
  
  [[ a, -a, -a], [-a, -a,  a], [4, 6], [K.wy_n, K.vy_n_rev] ], //Symbol("🟨🟢wy⁻"), Symbol("🟫🟢vy⁻"), //🟨🟫
  [[-a,  a,  a], [ a,  a, -a], [4, 6], [K.vy_p, K.wy_p_rev] ], //Symbol("🟫🟢vy⁺"), Symbol("🟨🟢wy⁺"), //🟫🟨
  [[-a, -a, -a], [ a, -a,  a], [4, 6], [K.uy_n, K.ty_n_rev] ], //Symbol("⬜🟢uy⁻"), Symbol("🟪🟢ty⁻"), //⬜🟪
  [[ a,  a,  a], [-a,  a, -a], [4, 6], [K.ty_p, K.uy_p_rev] ], //Symbol("🟪🟢ty⁺"), Symbol("⬜🟢uy⁺"), //🟪⬜
  
  [[-a, -a, -a], [-a,  a,  a], [4, 6], [K.wx_n, K.tx_n_rev] ], //Symbol("🟨🔴wx⁻"), Symbol("🟪🔴tx⁻"), //🟨🟪
  [[-a, -a,  a], [-a,  a, -a], [4, 6], [K.vx_n, K.ux_n_rev] ], //Symbol("🟫🔴vx⁻"), Symbol("⬜🔴ux⁻"), //🟫⬜
  [[ a,  a, -a], [ a, -a,  a], [4, 6], [K.ux_p, K.vx_p_rev] ], //Symbol("⬜🔴ux⁺"), Symbol("🟫🔴vx⁺"), //⬜🟫
  [[ a,  a,  a], [ a, -a, -a], [4, 6], [K.tx_p, K.wx_p_rev] ], //Symbol("🟪🔴tx⁺"), Symbol("🟨🔴wx⁺"), //🟪🟨
], SKALA);
segments.printHeap;
points.printHeap;
const pt = new HeapPoints({ keys: new HeapSymbols() });

// [0, 0, 0] jest od startu — klucz przez addKeys; [cel, klucz], cel: id albo współrzędne:
pt.printHeap;
