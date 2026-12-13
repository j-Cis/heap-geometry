// ./playground.ts

import { HeapPoints, HeapSegments, HeapSymbols } from "$CoreHeap$/impl.ts";

/**
 * Klucze: symbole z etykietami (etykieta = tekst w `Symbol(…)`).
 * Nazwa = etykieta bez kolorów; ⁺ → `_c`, ⁻ → `_a`, np. `K.pZ_c` = Symbol("🔵pZ⁺").
 * Szukanie po etykiecie: `segments.getByKeyOne("🔵z")` (to samo co `K.z`).
 * Pula kluczy: `keys.add({…})` w dowolnej chwili; słownik nazw: `keys.K()` (to samo co `keys.dict()`).
 */
const keys: HeapSymbols = new HeapSymbols(); // typ po dwukropku: bez niego edytor nie zna nazw z `keys.add`
keys.add({
  // punkty
  p0: Symbol("p0"),
  pZ_c: Symbol("🔵pZ⁺"),
  pZ_a: Symbol("🔵pZ⁻"),
  pY_c: Symbol("🟢pY⁺"),
  pY_a: Symbol("🟢pY⁻"),
  pX_c: Symbol("🔴pX⁺"),
  pX_a: Symbol("🔴pX⁻"),
  pW_c: Symbol("🟨pW⁺"),
  pW_a: Symbol("🟨pW⁻"),
  pV_c: Symbol("🟫pV⁺"),
  pV_a: Symbol("🟫pV⁻"),
  pU_c: Symbol("⬜pU⁺"),
  pU_a: Symbol("⬜pU⁻"),
  pT_c: Symbol("🟪pT⁺"),
  pT_a: Symbol("🟪pT⁻"),
  // odcinki
  z: Symbol("🔵z"),
  y: Symbol("🟢y"),
  x: Symbol("🔴x"),
  w: Symbol("🟨w"),
  v: Symbol("🟫v"),
  u: Symbol("⬜u"),
  t: Symbol("🟪t"),
  zw_hex: Symbol("🔵🟨zw hex"),
  zv_hex: Symbol("🔵🟫zv hex"),
  zu_hex: Symbol("🔵⬜zu hex"),
  zt_hex: Symbol("🔵🟪zt hex"),
  yw_hex: Symbol("🟢🟨yw hex"),
  yv_hex: Symbol("🟢🟫yv hex"),
  yu_hex: Symbol("🟢⬜yu hex"),
  yt_hex: Symbol("🟢🟪yt hex"),
  xw_hex: Symbol("🔴🟨xw hex"),
  xv_hex: Symbol("🔴🟫xv hex"),
  xu_hex: Symbol("🔴⬜xu hex"),
  xt_hex: Symbol("🔴🟪xt hex"),
  zy_c: Symbol("🔵🟢zy⁺"),
  zy_a: Symbol("🔵🟢zy⁻"),
  zx_c: Symbol("🔵🔴zx⁺"),
  zx_a: Symbol("🔵🔴zx⁻"),
  yz_c: Symbol("🟢🔵yz⁺"),
  yz_a: Symbol("🟢🔵yz⁻"),
  yx_c: Symbol("🟢🔴yx⁺"),
  yx_a: Symbol("🟢🔴yx⁻"),
  xz_c: Symbol("🔴🔵xz⁺"),
  xz_a: Symbol("🔴🔵xz⁻"),
  xy_c: Symbol("🔴🟢xy⁺"),
  xy_a: Symbol("🔴🟢xy⁻"),

  wz_a: Symbol("🟨🔵wz⁻"),
  vz_a: Symbol("🟫🔵vz⁻"),
  uz_c: Symbol("⬜🔵uz⁺"),
  tz_c: Symbol("🟪🔵tz⁺"),
  wy_a: Symbol("🟨🟢wy⁻"),
  vy_c: Symbol("🟫🟢vy⁺"),
  uy_a: Symbol("⬜🟢uy⁻"),
  ty_c: Symbol("🟪🟢ty⁺"),
  wx_a: Symbol("🟨🔴wx⁻"),
  vx_a: Symbol("🟫🔴vx⁻"),
  ux_c: Symbol("⬜🔴ux⁺"),
  tx_c: Symbol("🟪🔴tx⁺"),
  wz_c_rev: Symbol("🟨🔵wz⁺"),
  vz_c_rev: Symbol("🟫🔵vz⁺"),
  uz_a_rev: Symbol("⬜🔵uz⁻"),
  tz_a_rev: Symbol("🟪🔵tz⁻"),
  wy_c_rev: Symbol("🟨🟢wy⁺"),
  vy_a_rev: Symbol("🟫🟢vy⁻"),
  uy_c_rev: Symbol("⬜🟢uy⁺"),
  ty_a_rev: Symbol("🟪🟢ty⁻"),
  wx_c_rev: Symbol("🟨🔴wx⁺"),
  vx_c_rev: Symbol("🟫🔴vx⁺"),
  ux_a_rev: Symbol("⬜🔴ux⁻"),
  tx_a_rev: Symbol("🟪🔴tx⁻"),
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
  [[0 , 0 , a ], K.pZ_c], //Symbol("🔵pZ⁺"),
  [[0 , 0 , -a], K.pZ_a], //Symbol("🔵pZ⁻"),
  [[0 , a , 0 ], K.pY_c], //Symbol("🟢pY⁺"),
  [[0 , -a, 0 ], K.pY_a], //Symbol("🟢pY⁻"),
  [[a , 0 , 0 ], K.pX_c], //Symbol("🔴pX⁺"),
  [[-a, 0 , 0 ], K.pX_a], //Symbol("🔴pX⁻"),
  [[a , -a, -a], K.pW_c], //Symbol("🟨pW⁺"),
  [[-a, a , a ], K.pW_a], //Symbol("🟨pW⁻"),
  [[-a, -a, a ], K.pV_c], //Symbol("🟫pV⁺"),
  [[a , a , -a], K.pV_a], //Symbol("🟫pV⁻"),
  [[-a, a , -a], K.pU_c], //Symbol("⬜pU⁺"),
  [[a , -a, a ], K.pU_a], //Symbol("⬜pU⁻"),
  [[a , a , a ], K.pT_c], //Symbol("🟪pT⁺"),
  [[-a, -a, -a], K.pT_a], //Symbol("🟪pT⁻"),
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

  [[ a, -a, -a], [ a, -a, a], [4, 6], K.zw_hex], //Symbol("🔵🟨zw hex"),
  [[-a, -a, -a], [-a, -a, a], [4, 6], K.zv_hex], //Symbol("🔵🟫zv hex"),
  [[-a,  a, -a], [-a,  a, a], [4, 6], K.zu_hex], //Symbol("🔵⬜zu hex"),
  [[ a,  a, -a], [ a,  a, a], [4, 6], K.zt_hex], //Symbol("🔵🟪zt hex"),
  [[ a, -a, -a], [ a, a, -a], [4, 6], K.yw_hex], //Symbol("🟢🟨yw hex"),
  [[-a, -a,  a], [-a, a,  a], [4, 6], K.yv_hex], //Symbol("🟢🟫yv hex"),
  [[-a, -a, -a], [-a, a, -a], [4, 6], K.yu_hex], //Symbol("🟢⬜yu hex"),
  [[ a, -a,  a], [ a, a,  a], [4, 6], K.yt_hex], //Symbol("🟢🟪yt hex"),
  [[-a, -a, -a], [a, -a, -a], [4, 6], K.xw_hex], //Symbol("🔴🟨xw hex"),
  [[-a, -a,  a], [a, -a,  a], [4, 6], K.xv_hex], //Symbol("🔴🟫xv hex"),
  [[-a,  a, -a], [a,  a, -a], [4, 6], K.xu_hex], //Symbol("🔴⬜xu hex"),
  [[-a,  a,  a], [a,  a,  a], [4, 6], K.xt_hex], //Symbol("🔴🟪xt hex"),

  [[ 0,  a, -a], [ 0,  a, a], [4, 6], K.zy_c], //Symbol("🔵🟢zy⁺"),
  [[ 0, -a, -a], [ 0, -a, a], [4, 6], K.zy_a], //Symbol("🔵🟢zy⁻"),
  [[ a,  0, -a], [ a,  0, a], [4, 6], K.zx_c], //Symbol("🔵🔴zx⁺"),
  [[-a,  0, -a], [-a,  0, a], [4, 6], K.zx_a], //Symbol("🔵🔴zx⁻"),

  [[0 , -a, a ], [0 , a, a ], [4, 6], K.yz_c], //Symbol("🟢🔵yz⁺"),
  [[0 , -a, -a], [0 , a, -a], [4, 6], K.yz_a], //Symbol("🟢🔵yz⁻"),
  [[a , -a, 0 ], [a , a, 0 ], [4, 6], K.yx_c], //Symbol("🟢🔴yx⁺"),
  [[-a, -a, 0 ], [-a, a, 0 ], [4, 6], K.yx_a], //Symbol("🟢🔴yx⁻"),

  [[-a,  0,  a], [a,  0,  a], [4, 6], K.xz_c], //Symbol("🔴🔵xz⁺"),
  [[-a,  0, -a], [a,  0, -a], [4, 6], K.xz_a], //Symbol("🔴🔵xz⁻"),
  [[-a,  a,  0], [a,  a,  0], [4, 6], K.xy_c], //Symbol("🔴🟢xy⁺"),
  [[-a, -a,  0], [a, -a,  0], [4, 6], K.xy_a], //Symbol("🔴🟢xy⁻"),

  [[ a, -a, -a], [-a,  a, -a], [4, 6], [K.wz_a, K.uz_a_rev] ], //Symbol("🟨🔵wz⁻"), Symbol("⬜🔵uz⁻"), //🟨⬜
  [[-a, -a, -a], [ a,  a, -a], [4, 6], [K.vz_a, K.tz_a_rev] ], //Symbol("🟫🔵vz⁻"), Symbol("🟪🔵tz⁻"), //🟫🟪
  [[-a,  a,  a], [ a, -a,  a], [4, 6], [K.uz_c, K.wz_c_rev] ], //Symbol("⬜🔵uz⁺"), Symbol("🟨🔵wz⁺"), //⬜🟨
  [[ a,  a,  a], [-a, -a,  a], [4, 6], [K.tz_c, K.vz_c_rev] ], //Symbol("🟪🔵tz⁺"), Symbol("🟫🔵vz⁺"), //🟪🟫
  
  [[ a, -a, -a], [-a, -a,  a], [4, 6], [K.wy_a, K.vy_a_rev] ], //Symbol("🟨🟢wy⁻"), Symbol("🟫🟢vy⁻"), //🟨🟫
  [[-a,  a,  a], [ a,  a, -a], [4, 6], [K.vy_c, K.wy_c_rev] ], //Symbol("🟫🟢vy⁺"), Symbol("🟨🟢wy⁺"), //🟫🟨
  [[-a, -a, -a], [ a, -a,  a], [4, 6], [K.uy_a, K.ty_a_rev] ], //Symbol("⬜🟢uy⁻"), Symbol("🟪🟢ty⁻"), //⬜🟪
  [[ a,  a,  a], [-a,  a, -a], [4, 6], [K.ty_c, K.uy_c_rev] ], //Symbol("🟪🟢ty⁺"), Symbol("⬜🟢uy⁺"), //🟪⬜
  
  [[-a, -a, -a], [-a,  a,  a], [4, 6], [K.wx_a, K.tx_a_rev] ], //Symbol("🟨🔴wx⁻"), Symbol("🟪🔴tx⁻"), //🟨🟪
  [[-a, -a,  a], [-a,  a, -a], [4, 6], [K.vx_a, K.ux_a_rev] ], //Symbol("🟫🔴vx⁻"), Symbol("⬜🔴ux⁻"), //🟫⬜
  [[ a,  a, -a], [ a, -a,  a], [4, 6], [K.ux_c, K.vx_c_rev] ], //Symbol("⬜🔴ux⁺"), Symbol("🟫🔴vx⁺"), //⬜🟫
  [[ a,  a,  a], [ a, -a, -a], [4, 6], [K.tx_c, K.wx_c_rev] ], //Symbol("🟪🔴tx⁺"), Symbol("🟨🔴wx⁺"), //🟪🟨


  //// propozycja
  // [[ 0,  0,  a], [ 0,  a,  0], [4, 6], [K.oZ_pY_c, K.oY_pZ_c_rev] ], //Symbol("🔵🟢Z⁺Y⁺ oct"), Symbol("🟢🔵Y⁺Z⁺ oct"), //🔵🟢
  // [[ 0,  0,  a], [ 0, -a,  0], [4, 6], [K.oZ_pY_a, K.oY_nZ_c_rev] ], //Symbol("🔵🟢Z⁺Y⁻ oct"), Symbol("🟢🔵Y⁻Z⁺ oct"), //🔵🟢
  // [[ 0,  0, -a], [ 0,  a,  0], [4, 6], [K.oZ_nY_c, K.oY_pZ_a_rev] ], //Symbol("🔵🟢Z⁻Y⁺ oct"), Symbol("🟢🔵Y⁺Z⁻ oct"), //🔵🟢
  // [[ 0,  0, -a], [ 0, -a,  0], [4, 6], [K.oZ_nY_a, K.oY_nZ_a_rev] ], //Symbol("🔵🟢Z⁻Y⁻ oct"), Symbol("🟢🔵Y⁻Z⁻ oct"), //🔵🟢
  // [[ 0,  a,  0], [ a,  0,  0], [4, 6], [K.oY_pX_c, K.oX_pY_c_rev] ], //Symbol("🟢🔴Y⁺X⁺ oct"), Symbol("🔴🟢X⁺Y⁺ oct"), //🟢🔴
  // [[ 0,  a,  0], [-a,  0,  0], [4, 6], [K.oY_pX_a, K.oX_nY_c_rev] ], //Symbol("🟢🔴Y⁺X⁻ oct"), Symbol("🔴🟢X⁻Y⁺ oct"), //🟢🔴
  // [[ 0, -a,  0], [ a,  0,  0], [4, 6], [K.oY_nX_c, K.oX_pY_a_rev] ], //Symbol("🟢🔴Y⁻X⁺ oct"), Symbol("🔴🟢X⁺Y⁻ oct"), //🟢🔴
  // [[ 0, -a,  0], [-a,  0,  0], [4, 6], [K.oY_nX_a, K.oX_nY_a_rev] ], //Symbol("🟢🔴Y⁻X⁻ oct"), Symbol("🔴🟢X⁻Y⁻ oct"), //🟢🔴
  // [[ a,  0,  0], [ 0,  0,  a], [4, 6], [K.oX_pZ_c, K.oZ_pX_c_rev] ], //Symbol("🔴🔵X⁺Z⁺ oct"), Symbol("🔵🔴Z⁺X⁺ oct"), //🔴🔵
  // [[ a,  0,  0], [ 0,  0, -a], [4, 6], [K.oX_pZ_a, K.oZ_nX_c_rev] ], //Symbol("🔴🔵X⁺Z⁻ oct"), Symbol("🔵🔴Z⁻X⁺ oct"), //🔴🔵
  // [[-a,  0,  0], [ 0,  0,  a], [4, 6], [K.oX_nZ_c, K.oZ_pX_a_rev] ], //Symbol("🔴🔵X⁻Z⁺ oct"), Symbol("🔵🔴Z⁺X⁻ oct"), //🔴🔵
  // [[-a,  0,  0], [ 0,  0, -a], [4, 6], [K.oX_nZ_a, K.oZ_nX_a_rev] ], //Symbol("🔴🔵X⁻Z⁻ oct"), Symbol("🔵🔴Z⁻X⁻ oct"), //🔴🔵

  //// propozycja
  // [[ 0,  a,  a], [ a,  0,  a], [4, 6], K.oY_pX_pz_p], //Symbol("🟢🔴🔵oY⁺X⁺z⁺"),
  // [[ 0,  a,  a], [-a,  0,  a], [4, 6], K.oY_pX_nz_p], //Symbol("🟢🔴🔵oY⁺X⁻z⁺"),
  // [[ 0, -a,  a], [ a,  0,  a], [4, 6], K.oY_nX_pz_p], //Symbol("🟢🔴🔵oY⁻X⁺z⁺"),
  // [[ 0, -a,  a], [-a,  0,  a], [4, 6], K.oY_nX_nz_p], //Symbol("🟢🔴🔵oY⁻X⁻z⁺"),
  // [[ 0,  a, -a], [ a,  0, -a], [4, 6], K.oY_pX_pz_n], //Symbol("🟢🔴🔵oY⁺X⁺z⁻"),
  // [[ 0,  a, -a], [-a,  0, -a], [4, 6], K.oY_pX_nz_n], //Symbol("🟢🔴🔵oY⁺X⁻z⁻"),
  // [[ 0, -a, -a], [ a,  0, -a], [4, 6], K.oY_nX_pz_n], //Symbol("🟢🔴🔵oY⁻X⁺z⁻"),
  // [[ 0, -a, -a], [-a,  0, -a], [4, 6], K.oY_nX_nz_n], //Symbol("🟢🔴🔵oY⁻X⁻z⁻"),
  // [[ a,  a,  0], [ 0,  a,  a], [4, 6], K.oX_pZ_py_p], //Symbol("🔴🔵🟢oX⁺Z⁺y⁺"),
  // [[ a,  a,  0], [ 0,  a, -a], [4, 6], K.oX_pZ_ny_p], //Symbol("🔴🔵🟢oX⁺Z⁻y⁺"),
  // [[-a,  a,  0], [ 0,  a,  a], [4, 6], K.oX_nZ_py_p], //Symbol("🔴🔵🟢oX⁻Z⁺y⁺"),
  // [[-a,  a,  0], [ 0,  a, -a], [4, 6], K.oX_nZ_ny_p], //Symbol("🔴🔵🟢oX⁻Z⁻y⁺"),
  // [[ a, -a,  0], [ 0, -a,  a], [4, 6], K.oX_pZ_py_n], //Symbol("🔴🔵🟢oX⁺Z⁺y⁻"),
  // [[ a, -a,  0], [ 0, -a, -a], [4, 6], K.oX_pZ_ny_n], //Symbol("🔴🔵🟢oX⁺Z⁻y⁻"),
  // [[-a, -a,  0], [ 0, -a,  a], [4, 6], K.oX_nZ_py_n], //Symbol("🔴🔵🟢oX⁻Z⁺y⁻"),
  // [[-a, -a,  0], [ 0, -a, -a], [4, 6], K.oX_nZ_ny_n], //Symbol("🔴🔵🟢oX⁻Z⁻y⁻"),
  // [[ a,  0,  a], [ a,  a,  0], [4, 6], K.oZ_pY_px_p], //Symbol("🔵🟢🔴oZ⁺Y⁺x⁺"),
  // [[ a,  0,  a], [ a, -a,  0], [4, 6], K.oZ_pY_nx_p], //Symbol("🔵🟢🔴oZ⁺Y⁻x⁺"),
  // [[ a,  0, -a], [ a,  a,  0], [4, 6], K.oZ_nY_px_p], //Symbol("🔵🟢🔴oZ⁻Y⁺x⁺"),
  // [[ a,  0, -a], [ a, -a,  0], [4, 6], K.oZ_nY_nx_p], //Symbol("🔵🟢🔴oZ⁻Y⁻x⁺"),
  // [[-a,  0,  a], [-a,  a,  0], [4, 6], K.oZ_pY_px_n], //Symbol("🔵🟢🔴oZ⁺Y⁺x⁻"),
  // [[-a,  0,  a], [-a, -a,  0], [4, 6], K.oZ_pY_nx_n], //Symbol("🔵🟢🔴oZ⁺Y⁻x⁻"),
  // [[-a,  0, -a], [-a,  a,  0], [4, 6], K.oZ_nY_px_n], //Symbol("🔵🟢🔴oZ⁻Y⁺x⁻"),
  // [[-a,  0, -a], [-a, -a,  0], [4, 6], K.oZ_nY_nx_n], //Symbol("🔵🟢🔴oZ⁻Y⁻x⁻"),
], SKALA);
segments.printHeap;
points.printHeap;
const pt = new HeapPoints({ keys: new HeapSymbols() });

// [0, 0, 0] jest od startu — klucz przez addKeys; [cel, klucz], cel: id albo współrzędne:
pt.printHeap;
