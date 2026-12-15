// ./playground.ts

import {
  HeapPoints,
  HeapPolygons,
  HeapSegments,
  HeapSymbols,
} from "$CoreHeap$/impl.ts";

/**
 * Klucze: symbole z etykietami (etykieta = tekst w `Symbol(…)`).
 * Nazwa = etykieta bez kolorów; ⁺ → `_c`, ⁻ → `_a`, ⁰ → `_b`, ˣ ʸ ᶻ → `_x` `_y` `_z`, ′ → `_1`, ″ → `_2`, np. `K.pZ_c` = Symbol("🔵pZ⁺").
 * Szukanie po etykiecie: `segments.getByKeyOne("🔵z")` (to samo co `K.z`).
 * Pula kluczy: `keys.add({…})` w dowolnej chwili; słownik nazw: `keys.K()` (to samo co `keys.dict()`).
 */
export const keys: HeapSymbols = new HeapSymbols(); // typ po dwukropku: bez niego edytor nie zna nazw z `keys.add`
keys.add({
  // ścianki
  // SZEŚCIAN FOREMNY: ścianki fh1–fh6
  fh1_Z_c: Symbol("🔵fh1 Z⁺ hex"), // kwadrat-rogi: `⬜pU″⁻`, `🟨pW″⁺`, `🟫pV″⁻`, `🟪pT″⁺`; punkt-środek: `🔵pZ⁺`; krawędzie: `🟢🟨yw hex`,`🟢🟪yt hex`,`🔴🟨xw hex`,`🔴🟪xt hex`; śródfazy:
  fh2_Z_a: Symbol("🔵fh2 Z⁻ hex"), // kwadrat-rogi: `⬜pU″⁺`, `🟨pW″⁻`, `🟫pV″⁺`, `🟪pT″⁻`; punkt-środek: `🔵pZ⁻`; krawędzie: `🟢⬜yu hex`,`🟢🟫yv hex`,`🔴⬜xu hex`,`🔴🟫xv hex`; śródfazy:
  fh3_Y_c: Symbol("🟢fh3 Y⁺ hex"), // kwadrat-rogi: `⬜pU″⁻`, `🟫pV″⁺`, `🟨pW″⁻`, `🟪pT″⁺`; punkt-środek: `🟢pY⁺`; krawędzie: `🔵🟫zv hex`,`🔵🟪zt hex`,`🔴🟫xv hex`,`🔴🟪xt hex`; śródfazy:
  fh4_Y_a: Symbol("🟢fh4 Y⁻ hex"), // kwadrat-rogi: `⬜pU″⁺`, `🟫pV″⁻`, `🟨pW″⁺`, `🟪pT″⁻`; punkt-środek: `🟢pY⁻`; krawędzie: `🔵⬜zu hex`,`🔵🟨zw hex`,`🔴⬜xu hex`,`🔴🟨xw hex`; śródfazy:
  fh5_X_c: Symbol("🔴fh5 X⁺ hex"), // kwadrat-rogi: `⬜pU″⁺`, `🟨pW″⁻`, `🟪pT″⁺`, `🟫pV″⁻`; punkt-środek: `🔴pX⁺`; krawędzie: `🔵⬜zu hex`,`🔵🟪zt hex`,`🟢⬜yu hex`,`🟢🟪yt hex`; śródfazy:
  fh6_X_a: Symbol("🔴fh6 X⁻ hex"), // kwadrat-rogi: `⬜pU″⁻`, `🟨pW″⁺`, `🟪pT″⁻`, `🟫pV″⁺`; punkt-środek: `🔴pX⁻`; krawędzie: `🔵🟨zw hex`,`🔵🟫zv hex`,`🟢🟨yw hex`,`🟢🟫yv hex`; śródfazy:
  // OŚMIOŚCIAN FOREMNY: ścianki fo1–fo8
  fo1_T_c: Symbol("🟪fo1 T⁺ oct"), // trójkąt-rogi: `🔵pZ⁺`, `🟢pY⁺`, `🔴pX⁺`; punkt-naprzeciw: `🟪pT″⁺`; krawędzie: `🟪🔵🟢tzy⁺⁺⁺ oct`=`🟪🟢🔵tyz⁺⁺⁺ oct`, `🟪🟢🔴tyx⁺⁺⁺ oct`=`🟪🔴🟢txy⁺⁺⁺ oct`, `🟪🔴🔵txz⁺⁺⁺ oct`=`🟪🔵🔴tzx⁺⁺⁺ oct`;
  fo2_T_a: Symbol("🟪fo2 T⁻ oct"), // trójkąt-rogi: `🔵pZ⁻`, `🟢pY⁻`, `🔴pX⁻`; punkt-naprzeciw: `🟪pT″⁻`; krawędzie: `🟪🔵🟢tzy⁻⁻⁻ oct`=`🟪🟢🔵tyz⁻⁻⁻ oct`, `🟪🟢🔴tyx⁻⁻⁻ oct`=`🟪🔴🟢txy⁻⁻⁻ oct`, `🟪🔴🔵txz⁻⁻⁻ oct`=`🟪🔵🔴tzx⁻⁻⁻ oct`;
  fo3_V_c: Symbol("🟫fo3 V⁺ oct"), // trójkąt-rogi: `🔵pZ⁻`, `🟢pY⁺`, `🔴pX⁻`; punkt-naprzeciw: `🟫pV″⁺`; krawędzie: `🟫🔵🟢vzy⁺⁻⁺ oct`=`🟫🟢🔵vyz⁺⁺⁻ oct`, `🟫🟢🔴vyx⁺⁺⁻ oct`=`🟫🔴🟢vxy⁺⁻⁺ oct`, `🟫🔴🔵vxz⁺⁻⁻ oct`=`🟫🔵🔴vzx⁺⁻⁻ oct`;
  fo4_V_a: Symbol("🟫fo4 V⁻ oct"), // trójkąt-rogi: `🔵pZ⁺`, `🟢pY⁻`, `🔴pX⁺`; punkt-naprzeciw: `🟫pV″⁻`; krawędzie: `🟫🔵🟢vzy⁻⁺⁻ oct`=`🟫🟢🔵vyz⁻⁻⁺ oct`, `🟫🟢🔴vyx⁻⁻⁺ oct`=`🟫🔴🟢vxy⁻⁺⁻ oct`, `🟫🔴🔵vxz⁻⁺⁺ oct`=`🟫🔵🔴vzx⁻⁺⁺ oct`;
  fo5_W_c: Symbol("🟨fo5 W⁺ oct"), // trójkąt-rogi: `🔵pZ⁺`, `🟢pY⁻`, `🔴pX⁻`; punkt-naprzeciw: `🟨pW″⁺`; krawędzie: `🟨🔵🟢wzy⁺⁺⁻ oct`=`🟨🟢🔵wyz⁺⁻⁺ oct`, `🟨🟢🔴wyx⁺⁻⁻ oct`=`🟨🔴🟢wxy⁺⁻⁻ oct`, `🟨🔴🔵wxz⁺⁻⁺ oct`=`🟨🔵🔴wzx⁺⁺⁻ oct`;
  fo6_W_a: Symbol("🟨fo6 W⁻ oct"), // trójkąt-rogi: `🔵pZ⁻`, `🟢pY⁺`, `🔴pX⁺`; punkt-naprzeciw: `🟨pW″⁻`; krawędzie: `🟨🔵🟢wzy⁻⁻⁺ oct`=`🟨🟢🔵wyz⁻⁺⁻ oct`, `🟨🟢🔴wyx⁻⁺⁺ oct`=`🟨🔴🟢wxy⁻⁺⁺ oct`, `🟨🔴🔵wxz⁻⁺⁻ oct`=`🟨🔵🔴wzx⁻⁻⁺ oct`;
  fo7_U_c: Symbol("⬜fo7 U⁺ oct"), // trójkąt-rogi: `🔵pZ⁻`, `🟢pY⁻`, `🔴pX⁺`; punkt-naprzeciw: `⬜pU″⁺`; krawędzie: `⬜🔵🟢uzy⁺⁻⁻ oct`=`⬜🟢🔵uyz⁺⁻⁻ oct`, `⬜🟢🔴uyx⁺⁻⁺ oct`=`⬜🔴🟢uxy⁺⁺⁻ oct`, `⬜🔴🔵uxz⁺⁺⁻ oct`=`⬜🔵🔴uzx⁺⁻⁺ oct`;
  fo8_U_a: Symbol("⬜fo8 U⁻ oct"), // trójkąt-rogi: `🔵pZ⁺`, `🟢pY⁺`, `🔴pX⁻`; punkt-naprzeciw: `⬜pU″⁻`; krawędzie: `⬜🔵🟢uzy⁻⁺⁺ oct`=`⬜🟢🔵uyz⁻⁺⁺ oct`, `⬜🟢🔴uyx⁻⁺⁻ oct`=`⬜🔴🟢uxy⁻⁻⁺ oct`, `⬜🔴🔵uxz⁻⁻⁺ oct`=`⬜🔵🔴uzx⁻⁺⁻ oct`;
  // SZEŚCIAN FOREMNY: ROGI Z FAZAMI ffh1–ffh8
  ffh1_T_1_c: Symbol("🟪ffh1 T′⁺ faz"), // trójkąt-rogi: `🔴pE′⁺`,`🟢pK′⁺`,`🔵pR′⁺`; punkt-róg: `🟪pT″⁺`; krawędzie-fazy: `🟪🔵tz⁺⁺ ffh`,`🟪🔴tx⁺⁺ ffh`,`🟪🟢ty⁺⁺ ffh`;
  ffh2_T_1_a: Symbol("🟪ffh2 T′⁻ faz"), // trójkąt-rogi: `🔴pE′⁻`,`🟢pK′⁻`,`🔵pR′⁻`; punkt-róg: `🟪pT″⁻`; krawędzie-fazy: `🟪🔵tz⁻⁻ ffh`,`🟪🔴tx⁻⁻ ffh`,`🟪🟢ty⁻⁻ ffh`;
  ffh3_V_1_c: Symbol("🟫ffh3 V′⁺ faz"), // trójkąt-rogi: `🔴pF′⁺`,`🟢pK′⁻`,`🔵pS′⁻`; punkt-róg: `🟫pV″⁺`; krawędzie-fazy: `🟫🔵vz⁺⁻ ffh`,`🟫🔴vx⁺⁻ ffh`,`🟫🟢vy⁺⁺ ffh`;
  ffh4_V_1_a: Symbol("🟫ffh4 V′⁻ faz"), // trójkąt-rogi: `🔴pF′⁻`,`🟢pK′⁺`,`🔵pS′⁺`; punkt-róg: `🟫pV″⁻`; krawędzie-fazy: `🟫🔵vz⁻⁺ ffh`,`🟫🔴vx⁻⁺ ffh`,`🟫🟢vy⁻⁻ ffh`;
  ffh5_W_1_c: Symbol("🟨ffh5 W′⁺ faz"), // trójkąt-rogi: `🔴pF′⁻`,`🟢pL′⁺`,`🔵pR′⁻`; punkt-róg: `🟨pW″⁺`; krawędzie-fazy: `🟨🔵wz⁺⁺ ffh`,`🟨🔴wx⁺⁻ ffh`,`🟨🟢wy⁺⁻ ffh`;
  ffh6_W_1_a: Symbol("🟨ffh6 W′⁻ faz"), // trójkąt-rogi: `🔴pF′⁺`,`🟢pL′⁻`,`🔵pR′⁺`; punkt-róg: `🟨pW″⁻`; krawędzie-fazy: `🟨🔵wz⁻⁻ ffh`,`🟨🔴wx⁻⁺ ffh`,`🟨🟢wy⁻⁺ ffh`;
  ffh7_U_1_c: Symbol("⬜ffh7 U′⁺ faz"), // trójkąt-rogi: `🔴pE′⁻`,`🟢pL′⁻`,`🔵pS′⁺`; punkt-róg: `⬜pU″⁺`; krawędzie-fazy: `⬜🔵uz⁺⁻ ffh`,`⬜🔴ux⁺⁺ ffh`,`⬜🟢uy⁺⁻ ffh`;
  ffh8_U_1_a: Symbol("⬜ffh8 U′⁻ faz"), // trójkąt-rogi: `🔴pE′⁺`,`🟢pL′⁺`,`🔵pS′⁻`; punkt-róg: `⬜pU″⁻`; krawędzie-fazy: `⬜🔵uz⁻⁺ ffh`,`⬜🔴ux⁻⁻ ffh`,`⬜🟢uy⁻⁺ ffh`;
  // TRÓJKĄTY W ROGACH SZEŚCIANU: róg sześcianu i dwa środki krawędzi fazy tego rogu; kolor z rogu, litery ze środków krawędzi (zapis wspak po "=")
  AG_a: Symbol("🟪AG⁻"), // = "🟪GA⁻"; trójkąt-rogi: `🟪pT″⁻`, `🔴pA′⁻`, `🟢pG′⁻`; punkt-środek: `🟪pAG⁻`;
  GM_a: Symbol("🟪GM⁻"), // = "🟪MG⁻"; trójkąt-rogi: `🟪pT″⁻`, `🟢pG′⁻`, `🔵pM′⁻`; punkt-środek: `🟪pGM⁻`;
  MA_a: Symbol("🟪MA⁻"), // = "🟪AM⁻"; trójkąt-rogi: `🟪pT″⁻`, `🔵pM′⁻`, `🔴pA′⁻`; punkt-środek: `🟪pMA⁻`;
  BH_a: Symbol("⬜BH⁻"), // = "⬜HB⁻"; trójkąt-rogi: `⬜pU″⁻`, `🔴pB′⁻`, `🟢pH′⁻`; punkt-środek: `⬜pBH⁻`;
  HN_a: Symbol("⬜HN⁻"), // = "⬜NH⁻"; trójkąt-rogi: `⬜pU″⁻`, `🟢pH′⁻`, `🔵pN′⁻`; punkt-środek: `⬜pHN⁻`;
  NB_a: Symbol("⬜NB⁻"), // = "⬜BN⁻"; trójkąt-rogi: `⬜pU″⁻`, `🔵pN′⁻`, `🔴pB′⁻`; punkt-środek: `⬜pNB⁻`;
  CI_a: Symbol("🟫CI⁻"), // = "🟫IC⁻"; trójkąt-rogi: `🟫pV″⁻`, `🔴pC′⁻`, `🟢pI′⁻`; punkt-środek: `🟫pCI⁻`;
  IP_a: Symbol("🟫IP⁻"), // = "🟫PI⁻"; trójkąt-rogi: `🟫pV″⁻`, `🟢pI′⁻`, `🔵pP′⁻`; punkt-środek: `🟫pIP⁻`;
  PC_a: Symbol("🟫PC⁻"), // = "🟫CP⁻"; trójkąt-rogi: `🟫pV″⁻`, `🔵pP′⁻`, `🔴pC′⁻`; punkt-środek: `🟫pPC⁻`;
  DJ_a: Symbol("🟨DJ⁻"), // = "🟨JD⁻"; trójkąt-rogi: `🟨pW″⁻`, `🔴pD′⁻`, `🟢pJ′⁻`; punkt-środek: `🟨pDJ⁻`;
  JQ_a: Symbol("🟨JQ⁻"), // = "🟨QJ⁻"; trójkąt-rogi: `🟨pW″⁻`, `🟢pJ′⁻`, `🔵pQ′⁻`; punkt-środek: `🟨pJQ⁻`;
  QD_a: Symbol("🟨QD⁻"), // = "🟨DQ⁻"; trójkąt-rogi: `🟨pW″⁻`, `🔵pQ′⁻`, `🔴pD′⁻`; punkt-środek: `🟨pQD⁻`;
  AG_c: Symbol("🟪AG⁺"), // = "🟪GA⁺"; trójkąt-rogi: `🟪pT″⁺`, `🔴pA′⁺`, `🟢pG′⁺`; punkt-środek: `🟪pAG⁺`;
  GM_c: Symbol("🟪GM⁺"), // = "🟪MG⁺"; trójkąt-rogi: `🟪pT″⁺`, `🟢pG′⁺`, `🔵pM′⁺`; punkt-środek: `🟪pGM⁺`;
  MA_c: Symbol("🟪MA⁺"), // = "🟪AM⁺"; trójkąt-rogi: `🟪pT″⁺`, `🔵pM′⁺`, `🔴pA′⁺`; punkt-środek: `🟪pMA⁺`;
  BH_c: Symbol("⬜BH⁺"), // = "⬜HB⁺"; trójkąt-rogi: `⬜pU″⁺`, `🔴pB′⁺`, `🟢pH′⁺`; punkt-środek: `⬜pBH⁺`;
  HN_c: Symbol("⬜HN⁺"), // = "⬜NH⁺"; trójkąt-rogi: `⬜pU″⁺`, `🟢pH′⁺`, `🔵pN′⁺`; punkt-środek: `⬜pHN⁺`;
  NB_c: Symbol("⬜NB⁺"), // = "⬜BN⁺"; trójkąt-rogi: `⬜pU″⁺`, `🔵pN′⁺`, `🔴pB′⁺`; punkt-środek: `⬜pNB⁺`;
  CI_c: Symbol("🟫CI⁺"), // = "🟫IC⁺"; trójkąt-rogi: `🟫pV″⁺`, `🔴pC′⁺`, `🟢pI′⁺`; punkt-środek: `🟫pCI⁺`;
  IP_c: Symbol("🟫IP⁺"), // = "🟫PI⁺"; trójkąt-rogi: `🟫pV″⁺`, `🟢pI′⁺`, `🔵pP′⁺`; punkt-środek: `🟫pIP⁺`;
  PC_c: Symbol("🟫PC⁺"), // = "🟫CP⁺"; trójkąt-rogi: `🟫pV″⁺`, `🔵pP′⁺`, `🔴pC′⁺`; punkt-środek: `🟫pPC⁺`;
  DJ_c: Symbol("🟨DJ⁺"), // = "🟨JD⁺"; trójkąt-rogi: `🟨pW″⁺`, `🔴pD′⁺`, `🟢pJ′⁺`; punkt-środek: `🟨pDJ⁺`;
  JQ_c: Symbol("🟨JQ⁺"), // = "🟨QJ⁺"; trójkąt-rogi: `🟨pW″⁺`, `🟢pJ′⁺`, `🔵pQ′⁺`; punkt-środek: `🟨pJQ⁺`;
  QD_c: Symbol("🟨QD⁺"), // = "🟨DQ⁺"; trójkąt-rogi: `🟨pW″⁺`, `🔵pQ′⁺`, `🔴pD′⁺`; punkt-środek: `🟨pQD⁺`;
  // SYMETRALNE POWIERZCHNIE OGRANICZONE SZEŚCIANEM: fhZ, fhY, fhX (sześcian), foT, foU, foV, foW (ośmiościan i rogi z fazami)
  fhZ_Z_b: Symbol("🔵fhZ Z⁰ hex"), // symetralna `🔵fh1 Z⁺ hex` i `🔵fh2 Z⁻ hex`; kwadrat-rogi: `🔵pR′⁻`, `🔵pS′⁻`, `🔵pR′⁺`, `🔵pS′⁺`; punkt-środek: `⚫p0`; krawędzie: `🟢🔴yx⁺`,`🟢🔴yx⁻`,`🔴🟢xy⁺`,`🔴🟢xy⁻`;
  fhY_Y_b: Symbol("🟢fhY Y⁰ hex"), // symetralna `🟢fh3 Y⁺ hex` i `🟢fh4 Y⁻ hex`; kwadrat-rogi: `🟢pK′⁻`, `🟢pL′⁻`, `🟢pK′⁺`, `🟢pL′⁺`; punkt-środek: `⚫p0`; krawędzie: `🔵🔴zx⁺`,`🔵🔴zx⁻`,`🔴🔵xz⁺`,`🔴🔵xz⁻`;
  fhX_X_b: Symbol("🔴fhX X⁰ hex"), // symetralna `🔴fh5 X⁺ hex` i `🔴fh6 X⁻ hex`; kwadrat-rogi: `🔴pF′⁺`, `🔴pE′⁻`, `🔴pF′⁻`, `🔴pE′⁺`; punkt-środek: `⚫p0`; krawędzie: `🔵🟢zy⁺`,`🔵🟢zy⁻`,`🟢🔵yz⁺`,`🟢🔵yz⁻`;
  foT_T_b: Symbol("🟪foT T⁰ oct"), // symetralna `🟪fo1 T⁺ oct` i `🟪fo2 T⁻ oct` oraz `🟪ffh1 T′⁺ faz` i `🟪ffh2 T′⁻ faz`; sześciokąt-rogi: `🔵pS′⁺`, `🟢pL′⁻`, `🔴pF′⁺`, `🔵pS′⁻`, `🟢pL′⁺`, `🔴pF′⁻`; punkt-środek: `⚫p0`; krawędzie: `⬜🔴ux⁺⁺ ffh`,`🟨🔵wz⁻⁻ ffh`,`🟫🟢vy⁺⁺ ffh`,`⬜🔴ux⁻⁻ ffh`,`🟨🔵wz⁺⁺ ffh`,`🟫🟢vy⁻⁻ ffh`;
  foV_V_b: Symbol("🟫foV V⁰ oct"), // symetralna `🟫fo3 V⁺ oct` i `🟫fo4 V⁻ oct` oraz `🟫ffh3 V′⁺ faz` i `🟫ffh4 V′⁻ faz`; sześciokąt-rogi: `🔵pR′⁺`, `🔴pE′⁺`, `🟢pL′⁺`, `🔵pR′⁻`, `🔴pE′⁻`, `🟢pL′⁻`; punkt-środek: `⚫p0`; krawędzie: `🟪🟢ty⁺⁺ ffh`,`⬜🔵uz⁻⁺ ffh`,`🟨🔴wx⁺⁻ ffh`,`🟪🟢ty⁻⁻ ffh`,`⬜🔵uz⁺⁻ ffh`,`🟨🔴wx⁻⁺ ffh`;
  foW_W_b: Symbol("🟨foW W⁰ oct"), // symetralna `🟨fo5 W⁺ oct` i `🟨fo6 W⁻ oct` oraz `🟨ffh5 W′⁺ faz` i `🟨ffh6 W′⁻ faz`; sześciokąt-rogi: `🔵pS′⁻`, `🟢pK′⁻`, `🔴pE′⁻`, `🔵pS′⁺`, `🟢pK′⁺`, `🔴pE′⁺`; punkt-środek: `⚫p0`; krawędzie: `🟫🔴vx⁺⁻ ffh`,`🟪🔵tz⁻⁻ ffh`,`⬜🟢uy⁺⁻ ffh`,`🟫🔴vx⁻⁺ ffh`,`🟪🔵tz⁺⁺ ffh`,`⬜🟢uy⁻⁺ ffh`;
  foU_U_b: Symbol("⬜foU U⁰ oct"), // symetralna `⬜fo7 U⁺ oct` i `⬜fo8 U⁻ oct` oraz `⬜ffh7 U′⁺ faz` i `⬜ffh8 U′⁻ faz`; sześciokąt-rogi: `🔵pR′⁺`, `🟢pK′⁺`, `🔴pF′⁻`, `🔵pR′⁻`, `🟢pK′⁻`, `🔴pF′⁺`; punkt-środek: `⚫p0`; krawędzie: `🟪🔴tx⁺⁺ ffh`,`🟫🔵vz⁻⁺ ffh`,`🟨🟢wy⁺⁻ ffh`,`🟪🔴tx⁻⁻ ffh`,`🟫🔵vz⁺⁻ ffh`,`🟨🟢wy⁻⁺ ffh`;
  // punkty
  p0: Symbol("⚫p0"),
  pZ_c: Symbol("🔵pZ⁺"),
  pZ_a: Symbol("🔵pZ⁻"),
  pY_c: Symbol("🟢pY⁺"),
  pY_a: Symbol("🟢pY⁻"),
  pX_c: Symbol("🔴pX⁺"),
  pX_a: Symbol("🔴pX⁻"),
  pW_2_c: Symbol("🟨pW″⁺"),
  pW_2_a: Symbol("🟨pW″⁻"),
  pV_2_c: Symbol("🟫pV″⁺"),
  pV_2_a: Symbol("🟫pV″⁻"),
  pU_2_c: Symbol("⬜pU″⁺"),
  pU_2_a: Symbol("⬜pU″⁻"),
  pT_2_c: Symbol("🟪pT″⁺"),
  pT_2_a: Symbol("🟪pT″⁻"),

  pK_1_c: Symbol("🟢pK′⁺"), //dawniej:"🔵pP⁺" // między "🟪pT″⁺" a "🟫pV″⁻"; obok "🔵pZ⁺" i "🔴pX⁺";
  pK_1_a: Symbol("🟢pK′⁻"), //dawniej:"🔵pP⁻" // między "🟪pT″⁻" a "🟫pV″⁺"; obok "🔵pZ⁻" i "🔴pX⁻";
  pF_1_a: Symbol("🔴pF′⁻"), //dawniej:"🔵pQ⁺" // między "🟨pW″⁺" a "🟫pV″⁻"; obok "🔵pZ⁺" i "🟢pY⁻";
  pF_1_c: Symbol("🔴pF′⁺"), //dawniej:"🔵pQ⁻" // między "🟨pW″⁻" a "🟫pV″⁺"; obok "🔵pZ⁻" i "🟢pY⁺";
  pL_1_a: Symbol("🟢pL′⁻"), //dawniej:"🔴pJ⁺" // między "🟨pW″⁻" a "⬜pU″⁺"; obok "🔵pZ⁻" i "🔴pX⁺";
  pL_1_c: Symbol("🟢pL′⁺"), //dawniej:"🔴pJ⁻" // między "🟨pW″⁺" a "⬜pU″⁻"; obok "🔵pZ⁺" i "🔴pX⁻";
  pE_1_c: Symbol("🔴pE′⁺"), //dawniej:"🟢pM⁺" // między "🟪pT″⁺" a "⬜pU″⁻"; obok "🔵pZ⁺" i "🟢pY⁺";
  pE_1_a: Symbol("🔴pE′⁻"), //dawniej:"🟢pM⁻" // między "🟪pT″⁻" a "⬜pU″⁺"; obok "🔵pZ⁻" i "🟢pY⁻";
  pS_1_c: Symbol("🔵pS′⁺"), //dawniej:"🟢pN⁻" // między "🟫pV″⁻" a "⬜pU″⁺"; obok "🟢pY⁻" i "🔴pX⁺";
  pS_1_a: Symbol("🔵pS′⁻"), //dawniej:"🟢pN⁺" // między "🟫pV″⁺" a "⬜pU″⁻"; obok "🟢pY⁺" i "🔴pX⁻";
  pR_1_c: Symbol("🔵pR′⁺"), //dawniej:"🔴pI⁺" // między "🟨pW″⁻" a "🟪pT″⁺"; obok "🟢pY⁺" i "🔴pX⁺";
  pR_1_a: Symbol("🔵pR′⁻"), //dawniej:"🔴pI⁻" // między "🟨pW″⁺" a "🟪pT″⁻"; obok "🟢pY⁻" i "🔴pX⁻";

  pW_c: Symbol("🟨pW⁺"), // środek "🟨fo5 W⁺ oct"; na "🟨w" między "⚫p0" a "🟨pW″⁺" (1/3 drogi);
  pW_a: Symbol("🟨pW⁻"), // środek "🟨fo6 W⁻ oct"; na "🟨w" między "⚫p0" a "🟨pW″⁻" (1/3 drogi);
  pW_1_c: Symbol("🟨pW′⁺"), // środek "🟨ffh5 W′⁺ faz"; na "🟨w" między "🟨pW⁺" a "🟨pW″⁺" (2/3 drogi od "⚫p0");
  pW_1_a: Symbol("🟨pW′⁻"), // środek "🟨ffh6 W′⁻ faz"; na "🟨w" między "🟨pW⁻" a "🟨pW″⁻" (2/3 drogi od "⚫p0");
  pV_c: Symbol("🟫pV⁺"), // środek "🟫fo3 V⁺ oct"; na "🟫v" między "⚫p0" a "🟫pV″⁺" (1/3 drogi);
  pV_a: Symbol("🟫pV⁻"), // środek "🟫fo4 V⁻ oct"; na "🟫v" między "⚫p0" a "🟫pV″⁻" (1/3 drogi);
  pV_1_c: Symbol("🟫pV′⁺"), // środek "🟫ffh3 V′⁺ faz"; na "🟫v" między "🟫pV⁺" a "🟫pV″⁺" (2/3 drogi od "⚫p0");
  pV_1_a: Symbol("🟫pV′⁻"), // środek "🟫ffh4 V′⁻ faz"; na "🟫v" między "🟫pV⁻" a "🟫pV″⁻" (2/3 drogi od "⚫p0");
  pU_c: Symbol("⬜pU⁺"), // środek "⬜fo7 U⁺ oct"; na "⬜u" między "⚫p0" a "⬜pU″⁺" (1/3 drogi);
  pU_a: Symbol("⬜pU⁻"), // środek "⬜fo8 U⁻ oct"; na "⬜u" między "⚫p0" a "⬜pU″⁻" (1/3 drogi);
  pU_1_c: Symbol("⬜pU′⁺"), // środek "⬜ffh7 U′⁺ faz"; na "⬜u" między "⬜pU⁺" a "⬜pU″⁺" (2/3 drogi od "⚫p0");
  pU_1_a: Symbol("⬜pU′⁻"), // środek "⬜ffh8 U′⁻ faz"; na "⬜u" między "⬜pU⁻" a "⬜pU″⁻" (2/3 drogi od "⚫p0");
  pT_c: Symbol("🟪pT⁺"), // środek "🟪fo1 T⁺ oct"; na "🟪t" między "⚫p0" a "🟪pT″⁺" (1/3 drogi);
  pT_a: Symbol("🟪pT⁻"), // środek "🟪fo2 T⁻ oct"; na "🟪t" między "⚫p0" a "🟪pT″⁻" (1/3 drogi);
  pT_1_c: Symbol("🟪pT′⁺"), // środek "🟪ffh1 T′⁺ faz"; na "🟪t" między "🟪pT⁺" a "🟪pT″⁺" (2/3 drogi od "⚫p0");
  pT_1_a: Symbol("🟪pT′⁻"), // środek "🟪ffh2 T′⁻ faz"; na "🟪t" między "🟪pT⁻" a "🟪pT″⁻" (2/3 drogi od "⚫p0");

  // środki krawędzi ośmiościanu: litera i kolor = oś przez "⚫p0", na której leży punkt (🔴 e f, 🟢 k l, 🔵 r s); bez primu — w połowie drogi od "⚫p0" do środka krawędzi sześcianu (z primem ′)
  pE_c: Symbol("🔴pE⁺"), // środek krawędzi "🔵pZ⁺"–"🟢pY⁺" ścian "🟪fo1 T⁺ oct" i "⬜fo8 U⁻ oct"; w połowie drogi od "⚫p0" do "🔴pE′⁺";
  pE_a: Symbol("🔴pE⁻"), // środek krawędzi "🔵pZ⁻"–"🟢pY⁻" ścian "🟪fo2 T⁻ oct" i "⬜fo7 U⁺ oct"; w połowie drogi od "⚫p0" do "🔴pE′⁻";
  pF_c: Symbol("🔴pF⁺"), // środek krawędzi "🔵pZ⁻"–"🟢pY⁺" ścian "🟫fo3 V⁺ oct" i "🟨fo6 W⁻ oct"; w połowie drogi od "⚫p0" do "🔴pF′⁺";
  pF_a: Symbol("🔴pF⁻"), // środek krawędzi "🔵pZ⁺"–"🟢pY⁻" ścian "🟫fo4 V⁻ oct" i "🟨fo5 W⁺ oct"; w połowie drogi od "⚫p0" do "🔴pF′⁻";
  pK_c: Symbol("🟢pK⁺"), // środek krawędzi "🔵pZ⁺"–"🔴pX⁺" ścian "🟪fo1 T⁺ oct" i "🟫fo4 V⁻ oct"; w połowie drogi od "⚫p0" do "🟢pK′⁺";
  pK_a: Symbol("🟢pK⁻"), // środek krawędzi "🔵pZ⁻"–"🔴pX⁻" ścian "🟪fo2 T⁻ oct" i "🟫fo3 V⁺ oct"; w połowie drogi od "⚫p0" do "🟢pK′⁻";
  pL_c: Symbol("🟢pL⁺"), // środek krawędzi "🔵pZ⁺"–"🔴pX⁻" ścian "🟨fo5 W⁺ oct" i "⬜fo8 U⁻ oct"; w połowie drogi od "⚫p0" do "🟢pL′⁺";
  pL_a: Symbol("🟢pL⁻"), // środek krawędzi "🔵pZ⁻"–"🔴pX⁺" ścian "🟨fo6 W⁻ oct" i "⬜fo7 U⁺ oct"; w połowie drogi od "⚫p0" do "🟢pL′⁻";
  pR_c: Symbol("🔵pR⁺"), // środek krawędzi "🟢pY⁺"–"🔴pX⁺" ścian "🟪fo1 T⁺ oct" i "🟨fo6 W⁻ oct"; w połowie drogi od "⚫p0" do "🔵pR′⁺";
  pR_a: Symbol("🔵pR⁻"), // środek krawędzi "🟢pY⁻"–"🔴pX⁻" ścian "🟪fo2 T⁻ oct" i "🟨fo5 W⁺ oct"; w połowie drogi od "⚫p0" do "🔵pR′⁻";
  pS_c: Symbol("🔵pS⁺"), // środek krawędzi "🟢pY⁻"–"🔴pX⁺" ścian "🟫fo4 V⁻ oct" i "⬜fo7 U⁺ oct"; w połowie drogi od "⚫p0" do "🔵pS′⁺";
  pS_a: Symbol("🔵pS⁻"), // środek krawędzi "🟢pY⁺"–"🔴pX⁻" ścian "🟫fo3 V⁺ oct" i "⬜fo8 U⁻ oct"; w połowie drogi od "⚫p0" do "🔵pS′⁻";

  // punkty w połowie drogi od ⚫p0 do środków krawędzi faz (bez primu): litera i kolor = oś przez punkt i ⚫p0; każdy leży na ścianie ośmiościanu, w połowie drogi między dwoma środkami jej krawędzi
  pA_c: Symbol("🔴pA⁺"), // między "🟢pK⁺" a "🔵pR⁺"; na ścianie "🟪fo1 T⁺ oct"; w połowie drogi od "⚫p0" do "🔴pA′⁺";
  pA_a: Symbol("🔴pA⁻"), // między "🟢pK⁻" a "🔵pR⁻"; na ścianie "🟪fo2 T⁻ oct"; w połowie drogi od "⚫p0" do "🔴pA′⁻";
  pB_c: Symbol("🔴pB⁺"), // między "🟢pL⁻" a "🔵pS⁺"; na ścianie "⬜fo7 U⁺ oct"; w połowie drogi od "⚫p0" do "🔴pB′⁺";
  pB_a: Symbol("🔴pB⁻"), // między "🟢pL⁺" a "🔵pS⁻"; na ścianie "⬜fo8 U⁻ oct"; w połowie drogi od "⚫p0" do "🔴pB′⁻";
  pC_c: Symbol("🔴pC⁺"), // między "🟢pK⁻" a "🔵pS⁻"; na ścianie "🟫fo3 V⁺ oct"; w połowie drogi od "⚫p0" do "🔴pC′⁺";
  pC_a: Symbol("🔴pC⁻"), // między "🟢pK⁺" a "🔵pS⁺"; na ścianie "🟫fo4 V⁻ oct"; w połowie drogi od "⚫p0" do "🔴pC′⁻";
  pD_c: Symbol("🔴pD⁺"), // między "🟢pL⁺" a "🔵pR⁻"; na ścianie "🟨fo5 W⁺ oct"; w połowie drogi od "⚫p0" do "🔴pD′⁺";
  pD_a: Symbol("🔴pD⁻"), // między "🟢pL⁻" a "🔵pR⁺"; na ścianie "🟨fo6 W⁻ oct"; w połowie drogi od "⚫p0" do "🔴pD′⁻";
  pG_c: Symbol("🟢pG⁺"), // między "🔴pE⁺" a "🔵pR⁺"; na ścianie "🟪fo1 T⁺ oct"; w połowie drogi od "⚫p0" do "🟢pG′⁺";
  pG_a: Symbol("🟢pG⁻"), // między "🔴pE⁻" a "🔵pR⁻"; na ścianie "🟪fo2 T⁻ oct"; w połowie drogi od "⚫p0" do "🟢pG′⁻";
  pH_c: Symbol("🟢pH⁺"), // między "🔴pE⁻" a "🔵pS⁺"; na ścianie "⬜fo7 U⁺ oct"; w połowie drogi od "⚫p0" do "🟢pH′⁺";
  pH_a: Symbol("🟢pH⁻"), // między "🔴pE⁺" a "🔵pS⁻"; na ścianie "⬜fo8 U⁻ oct"; w połowie drogi od "⚫p0" do "🟢pH′⁻";
  pI_c: Symbol("🟢pI⁺"), // między "🔴pF⁺" a "🔵pS⁻"; na ścianie "🟫fo3 V⁺ oct"; w połowie drogi od "⚫p0" do "🟢pI′⁺";
  pI_a: Symbol("🟢pI⁻"), // między "🔴pF⁻" a "🔵pS⁺"; na ścianie "🟫fo4 V⁻ oct"; w połowie drogi od "⚫p0" do "🟢pI′⁻";
  pJ_c: Symbol("🟢pJ⁺"), // między "🔴pF⁻" a "🔵pR⁻"; na ścianie "🟨fo5 W⁺ oct"; w połowie drogi od "⚫p0" do "🟢pJ′⁺";
  pJ_a: Symbol("🟢pJ⁻"), // między "🔴pF⁺" a "🔵pR⁺"; na ścianie "🟨fo6 W⁻ oct"; w połowie drogi od "⚫p0" do "🟢pJ′⁻";
  pM_c: Symbol("🔵pM⁺"), // między "🔴pE⁺" a "🟢pK⁺"; na ścianie "🟪fo1 T⁺ oct"; w połowie drogi od "⚫p0" do "🔵pM′⁺";
  pM_a: Symbol("🔵pM⁻"), // między "🔴pE⁻" a "🟢pK⁻"; na ścianie "🟪fo2 T⁻ oct"; w połowie drogi od "⚫p0" do "🔵pM′⁻";
  pN_c: Symbol("🔵pN⁺"), // między "🔴pE⁻" a "🟢pL⁻"; na ścianie "⬜fo7 U⁺ oct"; w połowie drogi od "⚫p0" do "🔵pN′⁺";
  pN_a: Symbol("🔵pN⁻"), // między "🔴pE⁺" a "🟢pL⁺"; na ścianie "⬜fo8 U⁻ oct"; w połowie drogi od "⚫p0" do "🔵pN′⁻";
  pP_c: Symbol("🔵pP⁺"), // między "🔴pF⁺" a "🟢pK⁻"; na ścianie "🟫fo3 V⁺ oct"; w połowie drogi od "⚫p0" do "🔵pP′⁺";
  pP_a: Symbol("🔵pP⁻"), // między "🔴pF⁻" a "🟢pK⁺"; na ścianie "🟫fo4 V⁻ oct"; w połowie drogi od "⚫p0" do "🔵pP′⁻";
  pQ_c: Symbol("🔵pQ⁺"), // między "🔴pF⁻" a "🟢pL⁺"; na ścianie "🟨fo5 W⁺ oct"; w połowie drogi od "⚫p0" do "🔵pQ′⁺";
  pQ_a: Symbol("🔵pQ⁻"), // między "🔴pF⁺" a "🟢pL⁻"; na ścianie "🟨fo6 W⁻ oct"; w połowie drogi od "⚫p0" do "🔵pQ′⁻";
  // środki krawędzi faz (z primem ′): kolor ścianki sześcianu; litera = oś przez punkt i ⚫p0 (🔴 A B C D, 🟢 G H I J, 🔵 M N P Q); ⁺ ⁻ = koniec osi
  pQ_1_c: Symbol("🔵pQ′⁺"), // środek "🟨🔵wz⁺⁺ ffh" (między "🔴pF′⁻" a "🟢pL′⁺"); faza "🟨ffh5 W′⁺ faz"; ścianka "🔵fh1 Z⁺ hex"; w połowie drogi między "🟨pW″⁺" a "🔵pZ⁺";
  pJ_1_c: Symbol("🟢pJ′⁺"), // środek "🟨🟢wy⁺⁻ ffh" (między "🔴pF′⁻" a "🔵pR′⁻"); faza "🟨ffh5 W′⁺ faz"; ścianka "🟢fh4 Y⁻ hex"; w połowie drogi między "🟨pW″⁺" a "🟢pY⁻";
  pD_1_c: Symbol("🔴pD′⁺"), // środek "🟨🔴wx⁺⁻ ffh" (między "🟢pL′⁺" a "🔵pR′⁻"); faza "🟨ffh5 W′⁺ faz"; ścianka "🔴fh6 X⁻ hex"; w połowie drogi między "🟨pW″⁺" a "🔴pX⁻";
  pQ_1_a: Symbol("🔵pQ′⁻"), // środek "🟨🔵wz⁻⁻ ffh" (między "🔴pF′⁺" a "🟢pL′⁻"); faza "🟨ffh6 W′⁻ faz"; ścianka "🔵fh2 Z⁻ hex"; w połowie drogi między "🟨pW″⁻" a "🔵pZ⁻";
  pJ_1_a: Symbol("🟢pJ′⁻"), // środek "🟨🟢wy⁻⁺ ffh" (między "🔴pF′⁺" a "🔵pR′⁺"); faza "🟨ffh6 W′⁻ faz"; ścianka "🟢fh3 Y⁺ hex"; w połowie drogi między "🟨pW″⁻" a "🟢pY⁺";
  pD_1_a: Symbol("🔴pD′⁻"), // środek "🟨🔴wx⁻⁺ ffh" (między "🟢pL′⁻" a "🔵pR′⁺"); faza "🟨ffh6 W′⁻ faz"; ścianka "🔴fh5 X⁺ hex"; w połowie drogi między "🟨pW″⁻" a "🔴pX⁺";
  pP_1_c: Symbol("🔵pP′⁺"), // środek "🟫🔵vz⁺⁻ ffh" (między "🔴pF′⁺" a "🟢pK′⁻"); faza "🟫ffh3 V′⁺ faz"; ścianka "🔵fh2 Z⁻ hex"; w połowie drogi między "🟫pV″⁺" a "🔵pZ⁻";
  pI_1_c: Symbol("🟢pI′⁺"), // środek "🟫🟢vy⁺⁺ ffh" (między "🔴pF′⁺" a "🔵pS′⁻"); faza "🟫ffh3 V′⁺ faz"; ścianka "🟢fh3 Y⁺ hex"; w połowie drogi między "🟫pV″⁺" a "🟢pY⁺";
  pC_1_c: Symbol("🔴pC′⁺"), // środek "🟫🔴vx⁺⁻ ffh" (między "🟢pK′⁻" a "🔵pS′⁻"); faza "🟫ffh3 V′⁺ faz"; ścianka "🔴fh6 X⁻ hex"; w połowie drogi między "🟫pV″⁺" a "🔴pX⁻";
  pP_1_a: Symbol("🔵pP′⁻"), // środek "🟫🔵vz⁻⁺ ffh" (między "🔴pF′⁻" a "🟢pK′⁺"); faza "🟫ffh4 V′⁻ faz"; ścianka "🔵fh1 Z⁺ hex"; w połowie drogi między "🟫pV″⁻" a "🔵pZ⁺";
  pI_1_a: Symbol("🟢pI′⁻"), // środek "🟫🟢vy⁻⁻ ffh" (między "🔴pF′⁻" a "🔵pS′⁺"); faza "🟫ffh4 V′⁻ faz"; ścianka "🟢fh4 Y⁻ hex"; w połowie drogi między "🟫pV″⁻" a "🟢pY⁻";
  pC_1_a: Symbol("🔴pC′⁻"), // środek "🟫🔴vx⁻⁺ ffh" (między "🟢pK′⁺" a "🔵pS′⁺"); faza "🟫ffh4 V′⁻ faz"; ścianka "🔴fh5 X⁺ hex"; w połowie drogi między "🟫pV″⁻" a "🔴pX⁺";
  pN_1_c: Symbol("🔵pN′⁺"), // środek "⬜🔵uz⁺⁻ ffh" (między "🔴pE′⁻" a "🟢pL′⁻"); faza "⬜ffh7 U′⁺ faz"; ścianka "🔵fh2 Z⁻ hex"; w połowie drogi między "⬜pU″⁺" a "🔵pZ⁻";
  pH_1_c: Symbol("🟢pH′⁺"), // środek "⬜🟢uy⁺⁻ ffh" (między "🔴pE′⁻" a "🔵pS′⁺"); faza "⬜ffh7 U′⁺ faz"; ścianka "🟢fh4 Y⁻ hex"; w połowie drogi między "⬜pU″⁺" a "🟢pY⁻";
  pB_1_c: Symbol("🔴pB′⁺"), // środek "⬜🔴ux⁺⁺ ffh" (między "🟢pL′⁻" a "🔵pS′⁺"); faza "⬜ffh7 U′⁺ faz"; ścianka "🔴fh5 X⁺ hex"; w połowie drogi między "⬜pU″⁺" a "🔴pX⁺";
  pN_1_a: Symbol("🔵pN′⁻"), // środek "⬜🔵uz⁻⁺ ffh" (między "🔴pE′⁺" a "🟢pL′⁺"); faza "⬜ffh8 U′⁻ faz"; ścianka "🔵fh1 Z⁺ hex"; w połowie drogi między "⬜pU″⁻" a "🔵pZ⁺";
  pH_1_a: Symbol("🟢pH′⁻"), // środek "⬜🟢uy⁻⁺ ffh" (między "🔴pE′⁺" a "🔵pS′⁻"); faza "⬜ffh8 U′⁻ faz"; ścianka "🟢fh3 Y⁺ hex"; w połowie drogi między "⬜pU″⁻" a "🟢pY⁺";
  pB_1_a: Symbol("🔴pB′⁻"), // środek "⬜🔴ux⁻⁻ ffh" (między "🟢pL′⁺" a "🔵pS′⁻"); faza "⬜ffh8 U′⁻ faz"; ścianka "🔴fh6 X⁻ hex"; w połowie drogi między "⬜pU″⁻" a "🔴pX⁻";
  pM_1_c: Symbol("🔵pM′⁺"), // środek "🟪🔵tz⁺⁺ ffh" (między "🔴pE′⁺" a "🟢pK′⁺"); faza "🟪ffh1 T′⁺ faz"; ścianka "🔵fh1 Z⁺ hex"; w połowie drogi między "🟪pT″⁺" a "🔵pZ⁺";
  pG_1_c: Symbol("🟢pG′⁺"), // środek "🟪🟢ty⁺⁺ ffh" (między "🔴pE′⁺" a "🔵pR′⁺"); faza "🟪ffh1 T′⁺ faz"; ścianka "🟢fh3 Y⁺ hex"; w połowie drogi między "🟪pT″⁺" a "🟢pY⁺";
  pA_1_c: Symbol("🔴pA′⁺"), // środek "🟪🔴tx⁺⁺ ffh" (między "🟢pK′⁺" a "🔵pR′⁺"); faza "🟪ffh1 T′⁺ faz"; ścianka "🔴fh5 X⁺ hex"; w połowie drogi między "🟪pT″⁺" a "🔴pX⁺";
  pM_1_a: Symbol("🔵pM′⁻"), // środek "🟪🔵tz⁻⁻ ffh" (między "🔴pE′⁻" a "🟢pK′⁻"); faza "🟪ffh2 T′⁻ faz"; ścianka "🔵fh2 Z⁻ hex"; w połowie drogi między "🟪pT″⁻" a "🔵pZ⁻";
  pG_1_a: Symbol("🟢pG′⁻"), // środek "🟪🟢ty⁻⁻ ffh" (między "🔴pE′⁻" a "🔵pR′⁻"); faza "🟪ffh2 T′⁻ faz"; ścianka "🟢fh4 Y⁻ hex"; w połowie drogi między "🟪pT″⁻" a "🟢pY⁻";
  pA_1_a: Symbol("🔴pA′⁻"), // środek "🟪🔴tx⁻⁻ ffh" (między "🟢pK′⁻" a "🔵pR′⁻"); faza "🟪ffh2 T′⁻ faz"; ścianka "🔴fh6 X⁻ hex"; w połowie drogi między "🟪pT″⁻" a "🔴pX⁻";

  // środki trójkątów w rogach sześcianu: kolor i litery jak trójkąt; leżą na osiach przez ⚫p0 (zapis wspak po "=")
  pAG_a: Symbol("🟪pAG⁻"), // = "🟪pGA⁻"; środek "🟪AG⁻" na "🟪ag";
  pGM_a: Symbol("🟪pGM⁻"), // = "🟪pMG⁻"; środek "🟪GM⁻" na "🟪gm";
  pMA_a: Symbol("🟪pMA⁻"), // = "🟪pAM⁻"; środek "🟪MA⁻" na "🟪ma";
  pBH_a: Symbol("⬜pBH⁻"), // = "⬜pHB⁻"; środek "⬜BH⁻" na "⬜bh";
  pHN_a: Symbol("⬜pHN⁻"), // = "⬜pNH⁻"; środek "⬜HN⁻" na "⬜hn";
  pNB_a: Symbol("⬜pNB⁻"), // = "⬜pBN⁻"; środek "⬜NB⁻" na "⬜nb";
  pCI_a: Symbol("🟫pCI⁻"), // = "🟫pIC⁻"; środek "🟫CI⁻" na "🟫ci";
  pIP_a: Symbol("🟫pIP⁻"), // = "🟫pPI⁻"; środek "🟫IP⁻" na "🟫ip";
  pPC_a: Symbol("🟫pPC⁻"), // = "🟫pCP⁻"; środek "🟫PC⁻" na "🟫pc";
  pDJ_a: Symbol("🟨pDJ⁻"), // = "🟨pJD⁻"; środek "🟨DJ⁻" na "🟨dj";
  pJQ_a: Symbol("🟨pJQ⁻"), // = "🟨pQJ⁻"; środek "🟨JQ⁻" na "🟨jq";
  pQD_a: Symbol("🟨pQD⁻"), // = "🟨pDQ⁻"; środek "🟨QD⁻" na "🟨qd";
  pAG_c: Symbol("🟪pAG⁺"), // = "🟪pGA⁺"; środek "🟪AG⁺" na "🟪ag";
  pGM_c: Symbol("🟪pGM⁺"), // = "🟪pMG⁺"; środek "🟪GM⁺" na "🟪gm";
  pMA_c: Symbol("🟪pMA⁺"), // = "🟪pAM⁺"; środek "🟪MA⁺" na "🟪ma";
  pBH_c: Symbol("⬜pBH⁺"), // = "⬜pHB⁺"; środek "⬜BH⁺" na "⬜bh";
  pHN_c: Symbol("⬜pHN⁺"), // = "⬜pNH⁺"; środek "⬜HN⁺" na "⬜hn";
  pNB_c: Symbol("⬜pNB⁺"), // = "⬜pBN⁺"; środek "⬜NB⁺" na "⬜nb";
  pCI_c: Symbol("🟫pCI⁺"), // = "🟫pIC⁺"; środek "🟫CI⁺" na "🟫ci";
  pIP_c: Symbol("🟫pIP⁺"), // = "🟫pPI⁺"; środek "🟫IP⁺" na "🟫ip";
  pPC_c: Symbol("🟫pPC⁺"), // = "🟫pCP⁺"; środek "🟫PC⁺" na "🟫pc";
  pDJ_c: Symbol("🟨pDJ⁺"), // = "🟨pJD⁺"; środek "🟨DJ⁺" na "🟨dj";
  pJQ_c: Symbol("🟨pJQ⁺"), // = "🟨pQJ⁺"; środek "🟨JQ⁺" na "🟨jq";
  pQD_c: Symbol("🟨pQD⁺"), // = "🟨pDQ⁺"; środek "🟨QD⁺" na "🟨qd";
  // odcinki
  z: Symbol("🔵z"),
  y: Symbol("🟢y"),
  x: Symbol("🔴x"),
  w: Symbol("🟨w"),
  v: Symbol("🟫v"),
  u: Symbol("⬜u"),
  t: Symbol("🟪t"),
  // osie przez ⚫p0: środki krawędzi faz i punkty w połowie drogi do nich (🔴 a b c d, 🟢 g h i j, 🔵 m n p q) oraz środki krawędzi ośmiościanu i sześcianu (🔴 e f, 🟢 k l, 🔵 r s)
  a: Symbol("🔴a"), // oś przez "🔴pA′⁻", "🔴pA⁻", "⚫p0", "🔴pA⁺", "🔴pA′⁺";
  b: Symbol("🔴b"), // oś przez "🔴pB′⁻", "🔴pB⁻", "⚫p0", "🔴pB⁺", "🔴pB′⁺";
  c: Symbol("🔴c"), // oś przez "🔴pC′⁻", "🔴pC⁻", "⚫p0", "🔴pC⁺", "🔴pC′⁺";
  d: Symbol("🔴d"), // oś przez "🔴pD′⁻", "🔴pD⁻", "⚫p0", "🔴pD⁺", "🔴pD′⁺";
  e: Symbol("🔴e"), // oś przez "🔴pE′⁻", "🔴pE⁻", "⚫p0", "🔴pE⁺", "🔴pE′⁺";
  f: Symbol("🔴f"), // oś przez "🔴pF′⁻", "🔴pF⁻", "⚫p0", "🔴pF⁺", "🔴pF′⁺";
  g: Symbol("🟢g"), // oś przez "🟢pG′⁻", "🟢pG⁻", "⚫p0", "🟢pG⁺", "🟢pG′⁺";
  h: Symbol("🟢h"), // oś przez "🟢pH′⁻", "🟢pH⁻", "⚫p0", "🟢pH⁺", "🟢pH′⁺";
  i: Symbol("🟢i"), // oś przez "🟢pI′⁻", "🟢pI⁻", "⚫p0", "🟢pI⁺", "🟢pI′⁺";
  j: Symbol("🟢j"), // oś przez "🟢pJ′⁻", "🟢pJ⁻", "⚫p0", "🟢pJ⁺", "🟢pJ′⁺";
  k: Symbol("🟢k"), // oś przez "🟢pK′⁻", "🟢pK⁻", "⚫p0", "🟢pK⁺", "🟢pK′⁺";
  l: Symbol("🟢l"), // oś przez "🟢pL′⁻", "🟢pL⁻", "⚫p0", "🟢pL⁺", "🟢pL′⁺";
  m: Symbol("🔵m"), // oś przez "🔵pM′⁻", "🔵pM⁻", "⚫p0", "🔵pM⁺", "🔵pM′⁺";
  n: Symbol("🔵n"), // oś przez "🔵pN′⁻", "🔵pN⁻", "⚫p0", "🔵pN⁺", "🔵pN′⁺";
  p: Symbol("🔵p"), // oś przez "🔵pP′⁻", "🔵pP⁻", "⚫p0", "🔵pP⁺", "🔵pP′⁺";
  q: Symbol("🔵q"), // oś przez "🔵pQ′⁻", "🔵pQ⁻", "⚫p0", "🔵pQ⁺", "🔵pQ′⁺";
  r: Symbol("🔵r"), // oś przez "🔵pR′⁻", "🔵pR⁻", "⚫p0", "🔵pR⁺", "🔵pR′⁺";
  s: Symbol("🔵s"), // oś przez "🔵pS′⁻", "🔵pS⁻", "⚫p0", "🔵pS⁺", "🔵pS′⁺";
  // osie przez ⚫p0 i środki trójkątów w rogach sześcianu: kolor rogu, litery trójkąta (zapis wspak po "=")
  ag: Symbol("🟪ag"), // = "🟪ga"; oś przez "🟪pAG⁻", "⚫p0", "🟪pAG⁺";
  gm: Symbol("🟪gm"), // = "🟪mg"; oś przez "🟪pGM⁻", "⚫p0", "🟪pGM⁺";
  ma: Symbol("🟪ma"), // = "🟪am"; oś przez "🟪pMA⁻", "⚫p0", "🟪pMA⁺";
  bh: Symbol("⬜bh"), // = "⬜hb"; oś przez "⬜pBH⁻", "⚫p0", "⬜pBH⁺";
  hn: Symbol("⬜hn"), // = "⬜nh"; oś przez "⬜pHN⁻", "⚫p0", "⬜pHN⁺";
  nb: Symbol("⬜nb"), // = "⬜bn"; oś przez "⬜pNB⁻", "⚫p0", "⬜pNB⁺";
  ci: Symbol("🟫ci"), // = "🟫ic"; oś przez "🟫pCI⁻", "⚫p0", "🟫pCI⁺";
  ip: Symbol("🟫ip"), // = "🟫pi"; oś przez "🟫pIP⁻", "⚫p0", "🟫pIP⁺";
  pc: Symbol("🟫pc"), // = "🟫cp"; oś przez "🟫pPC⁻", "⚫p0", "🟫pPC⁺";
  dj: Symbol("🟨dj"), // = "🟨jd"; oś przez "🟨pDJ⁻", "⚫p0", "🟨pDJ⁺";
  jq: Symbol("🟨jq"), // = "🟨qj"; oś przez "🟨pJQ⁻", "⚫p0", "🟨pJQ⁺";
  qd: Symbol("🟨qd"), // = "🟨dq"; oś przez "🟨pQD⁻", "⚫p0", "🟨pQD⁺";
  zu_hex: Symbol("🔵⬜zu hex"),
  zw_hex: Symbol("🔵🟨zw hex"),
  zv_hex: Symbol("🔵🟫zv hex"),
  zt_hex: Symbol("🔵🟪zt hex"),
  yu_hex: Symbol("🟢⬜yu hex"),
  yw_hex: Symbol("🟢🟨yw hex"),
  yv_hex: Symbol("🟢🟫yv hex"),
  yt_hex: Symbol("🟢🟪yt hex"),
  xu_hex: Symbol("🔴⬜xu hex"),
  xw_hex: Symbol("🔴🟨xw hex"),
  xv_hex: Symbol("🔴🟫xv hex"),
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

  uz_a: Symbol("⬜🔵uz⁻"),
  wz_a: Symbol("🟨🔵wz⁻"),
  vz_c: Symbol("🟫🔵vz⁺"),
  tz_c: Symbol("🟪🔵tz⁺"),
  uy_a: Symbol("⬜🟢uy⁻"),
  wy_c: Symbol("🟨🟢wy⁺"),
  vy_a: Symbol("🟫🟢vy⁻"),
  ty_c: Symbol("🟪🟢ty⁺"),
  ux_a: Symbol("⬜🔴ux⁻"),
  wx_a: Symbol("🟨🔴wx⁻"),
  vx_c: Symbol("🟫🔴vx⁺"),
  tx_c: Symbol("🟪🔴tx⁺"),
  uz_c_rev: Symbol("⬜🔵uz⁺"),
  wz_c_rev: Symbol("🟨🔵wz⁺"),
  vz_a_rev: Symbol("🟫🔵vz⁻"),
  tz_a_rev: Symbol("🟪🔵tz⁻"),
  uy_c_rev: Symbol("⬜🟢uy⁺"),
  wy_a_rev: Symbol("🟨🟢wy⁻"),
  vy_c_rev: Symbol("🟫🟢vy⁺"),
  ty_a_rev: Symbol("🟪🟢ty⁻"),
  ux_c_rev: Symbol("⬜🔴ux⁺"),
  wx_c_rev: Symbol("🟨🔴wx⁺"),
  vx_a_rev: Symbol("🟫🔴vx⁻"),
  tx_a_rev: Symbol("🟪🔴tx⁻"),

  uzy_acc_oct: Symbol("⬜🔵🟢uzy⁻⁺⁺ oct"),
  wzy_cca_oct: Symbol("🟨🔵🟢wzy⁺⁺⁻ oct"),
  wzy_aac_oct: Symbol("🟨🔵🟢wzy⁻⁻⁺ oct"),
  uzy_caa_oct: Symbol("⬜🔵🟢uzy⁺⁻⁻ oct"),
  tyx_ccc_oct: Symbol("🟪🟢🔴tyx⁺⁺⁺ oct"),
  uyx_aca_oct: Symbol("⬜🟢🔴uyx⁻⁺⁻ oct"),
  vyx_aac_oct: Symbol("🟫🟢🔴vyx⁻⁻⁺ oct"),
  wyx_caa_oct: Symbol("🟨🟢🔴wyx⁺⁻⁻ oct"),
  vxz_acc_oct: Symbol("🟫🔴🔵vxz⁻⁺⁺ oct"),
  uxz_aac_oct: Symbol("⬜🔴🔵uxz⁻⁻⁺ oct"),
  uxz_cca_oct: Symbol("⬜🔴🔵uxz⁺⁺⁻ oct"),
  vxz_caa_oct: Symbol("🟫🔴🔵vxz⁺⁻⁻ oct"),

  tzy_ccc_oct: Symbol("🟪🔵🟢tzy⁺⁺⁺ oct"),
  vzy_aca_oct: Symbol("🟫🔵🟢vzy⁻⁺⁻ oct"),
  vzy_cac_oct: Symbol("🟫🔵🟢vzy⁺⁻⁺ oct"),
  tzy_aaa_oct: Symbol("🟪🔵🟢tzy⁻⁻⁻ oct"),
  wyx_acc_oct: Symbol("🟨🟢🔴wyx⁻⁺⁺ oct"),
  vyx_cca_oct: Symbol("🟫🟢🔴vyx⁺⁺⁻ oct"),
  uyx_cac_oct: Symbol("⬜🟢🔴uyx⁺⁻⁺ oct"),
  tyx_aaa_oct: Symbol("🟪🟢🔴tyx⁻⁻⁻ oct"),
  txz_ccc_oct: Symbol("🟪🔴🔵txz⁺⁺⁺ oct"),
  wxz_cac_oct: Symbol("🟨🔴🔵wxz⁺⁻⁺ oct"),
  wxz_aca_oct: Symbol("🟨🔴🔵wxz⁻⁺⁻ oct"),
  txz_aaa_oct: Symbol("🟪🔴🔵txz⁻⁻⁻ oct"),

  uyz_acc_oct_rev: Symbol("⬜🟢🔵uyz⁻⁺⁺ oct"),
  wyz_cac_oct_rev: Symbol("🟨🟢🔵wyz⁺⁻⁺ oct"),
  wyz_aca_oct_rev: Symbol("🟨🟢🔵wyz⁻⁺⁻ oct"),
  uyz_caa_oct_rev: Symbol("⬜🟢🔵uyz⁺⁻⁻ oct"),
  txy_ccc_oct_rev: Symbol("🟪🔴🟢txy⁺⁺⁺ oct"),
  uxy_aac_oct_rev: Symbol("⬜🔴🟢uxy⁻⁻⁺ oct"),
  vxy_aca_oct_rev: Symbol("🟫🔴🟢vxy⁻⁺⁻ oct"),
  wxy_caa_oct_rev: Symbol("🟨🔴🟢wxy⁺⁻⁻ oct"),
  vzx_acc_oct_rev: Symbol("🟫🔵🔴vzx⁻⁺⁺ oct"),
  uzx_aca_oct_rev: Symbol("⬜🔵🔴uzx⁻⁺⁻ oct"),
  uzx_cac_oct_rev: Symbol("⬜🔵🔴uzx⁺⁻⁺ oct"),
  vzx_caa_oct_rev: Symbol("🟫🔵🔴vzx⁺⁻⁻ oct"),

  tyz_ccc_oct_rev: Symbol("🟪🟢🔵tyz⁺⁺⁺ oct"),
  vyz_aac_oct_rev: Symbol("🟫🟢🔵vyz⁻⁻⁺ oct"),
  vyz_cca_oct_rev: Symbol("🟫🟢🔵vyz⁺⁺⁻ oct"),
  tyz_aaa_oct_rev: Symbol("🟪🟢🔵tyz⁻⁻⁻ oct"),
  wxy_acc_oct_rev: Symbol("🟨🔴🟢wxy⁻⁺⁺ oct"),
  vxy_cac_oct_rev: Symbol("🟫🔴🟢vxy⁺⁻⁺ oct"),
  uxy_cca_oct_rev: Symbol("⬜🔴🟢uxy⁺⁺⁻ oct"),
  txy_aaa_oct_rev: Symbol("🟪🔴🟢txy⁻⁻⁻ oct"),
  tzx_ccc_oct_rev: Symbol("🟪🔵🔴tzx⁺⁺⁺ oct"),
  wzx_cca_oct_rev: Symbol("🟨🔵🔴wzx⁺⁺⁻ oct"),
  wzx_aac_oct_rev: Symbol("🟨🔵🔴wzx⁻⁻⁺ oct"),
  tzx_aaa_oct_rev: Symbol("🟪🔵🔴tzx⁻⁻⁻ oct"),

  tz_cc_ffh: Symbol("🟪🔵tz⁺⁺ ffh"),
  tx_cc_ffh: Symbol("🟪🔴tx⁺⁺ ffh"),
  ty_cc_ffh: Symbol("🟪🟢ty⁺⁺ ffh"),
  tz_aa_ffh: Symbol("🟪🔵tz⁻⁻ ffh"),
  tx_aa_ffh: Symbol("🟪🔴tx⁻⁻ ffh"),
  ty_aa_ffh: Symbol("🟪🟢ty⁻⁻ ffh"),
  vz_ca_ffh: Symbol("🟫🔵vz⁺⁻ ffh"),
  vx_ca_ffh: Symbol("🟫🔴vx⁺⁻ ffh"),
  vy_cc_ffh: Symbol("🟫🟢vy⁺⁺ ffh"),
  vz_ac_ffh: Symbol("🟫🔵vz⁻⁺ ffh"),
  vx_ac_ffh: Symbol("🟫🔴vx⁻⁺ ffh"),
  vy_aa_ffh: Symbol("🟫🟢vy⁻⁻ ffh"),
  wz_cc_ffh: Symbol("🟨🔵wz⁺⁺ ffh"),
  wx_ca_ffh: Symbol("🟨🔴wx⁺⁻ ffh"),
  wy_ca_ffh: Symbol("🟨🟢wy⁺⁻ ffh"),
  wz_aa_ffh: Symbol("🟨🔵wz⁻⁻ ffh"),
  wx_ac_ffh: Symbol("🟨🔴wx⁻⁺ ffh"),
  wy_ac_ffh: Symbol("🟨🟢wy⁻⁺ ffh"),
  uz_ca_ffh: Symbol("⬜🔵uz⁺⁻ ffh"),
  ux_cc_ffh: Symbol("⬜🔴ux⁺⁺ ffh"),
  uy_ca_ffh: Symbol("⬜🟢uy⁺⁻ ffh"),
  uz_ac_ffh: Symbol("⬜🔵uz⁻⁺ ffh"),
  ux_aa_ffh: Symbol("⬜🔴ux⁻⁻ ffh"),
  uy_ac_ffh: Symbol("⬜🟢uy⁻⁺ ffh"),
});
export const K = keys.K();

export const points = new HeapPoints({ keys });
export const segments = new HeapSegments({ points, keys });
export const polygons = new HeapPolygons({ keys, points, segments });

const SKALA = 1;

// [punkt, klucz?]; więcej zmiennych — więcej parametrów:
// deno-fmt-ignore
points.add((λ: number) => [
  [[0 , 0 , λ ], K.pZ_c], //Symbol("🔵pZ⁺"),
  [[0 , 0 , -λ], K.pZ_a], //Symbol("🔵pZ⁻"),
  [[0 , λ , 0 ], K.pY_c], //Symbol("🟢pY⁺"),
  [[0 , -λ, 0 ], K.pY_a], //Symbol("🟢pY⁻"),
  [[λ , 0 , 0 ], K.pX_c], //Symbol("🔴pX⁺"),
  [[-λ, 0 , 0 ], K.pX_a], //Symbol("🔴pX⁻"),
  [[-λ, -λ, λ ], K.pW_2_c], //Symbol("🟨pW″⁺"),
  [[λ , λ , -λ], K.pW_2_a], //Symbol("🟨pW″⁻"),
  [[-λ, λ , -λ], K.pV_2_c], //Symbol("🟫pV″⁺"),
  [[λ , -λ, λ ], K.pV_2_a], //Symbol("🟫pV″⁻"),
  [[λ , -λ, -λ], K.pU_2_c], //Symbol("⬜pU″⁺"),
  [[-λ, λ , λ ], K.pU_2_a], //Symbol("⬜pU″⁻"),
  [[λ , λ , λ ], K.pT_2_c], //Symbol("🟪pT″⁺"),
  [[-λ, -λ, -λ], K.pT_2_a], //Symbol("🟪pT″⁻"),
  [[0 , λ , λ ], K.pE_1_c], //Symbol("🔴pE′⁺"),
  [[0 , -λ, -λ], K.pE_1_a], //Symbol("🔴pE′⁻"),
  [[0 , λ , -λ], K.pF_1_c], //Symbol("🔴pF′⁺"),
  [[0 , -λ, λ ], K.pF_1_a], //Symbol("🔴pF′⁻"),
  [[λ , 0 , λ ], K.pK_1_c], //Symbol("🟢pK′⁺"),
  [[-λ, 0 , -λ], K.pK_1_a], //Symbol("🟢pK′⁻"),
  [[-λ, 0 , λ ], K.pL_1_c], //Symbol("🟢pL′⁺"),
  [[λ , 0 , -λ], K.pL_1_a], //Symbol("🟢pL′⁻"),
  [[λ , λ , 0 ], K.pR_1_c], //Symbol("🔵pR′⁺"),
  [[-λ, -λ, 0 ], K.pR_1_a], //Symbol("🔵pR′⁻"),
  [[λ, -λ, 0], K.pS_1_c], //Symbol("🔵pS′⁺"),
  [[-λ, λ , 0 ], K.pS_1_a], //Symbol("🔵pS′⁻"),
  [[`-${λ}/3`  , `-${λ}/3`  , `${λ}/3`   ], K.pW_c], //Symbol("🟨pW⁺"),
  [[`${λ}/3`   , `${λ}/3`   , `-${λ}/3`  ], K.pW_a], //Symbol("🟨pW⁻"),
  [[`-${2*λ}/3`, `-${2*λ}/3`, `${2*λ}/3` ], K.pW_1_c], //Symbol("🟨pW′⁺"),
  [[`${2*λ}/3` , `${2*λ}/3` , `-${2*λ}/3`], K.pW_1_a], //Symbol("🟨pW′⁻"),
  [[`-${λ}/3`  , `${λ}/3`   , `-${λ}/3`  ], K.pV_c], //Symbol("🟫pV⁺"),
  [[`${λ}/3`   , `-${λ}/3`  , `${λ}/3`   ], K.pV_a], //Symbol("🟫pV⁻"),
  [[`-${2*λ}/3`, `${2*λ}/3` , `-${2*λ}/3`], K.pV_1_c], //Symbol("🟫pV′⁺"),
  [[`${2*λ}/3` , `-${2*λ}/3`, `${2*λ}/3` ], K.pV_1_a], //Symbol("🟫pV′⁻"),
  [[`${λ}/3`   , `-${λ}/3`  , `-${λ}/3`  ], K.pU_c], //Symbol("⬜pU⁺"),
  [[`-${λ}/3`  , `${λ}/3`   , `${λ}/3`   ], K.pU_a], //Symbol("⬜pU⁻"),
  [[`${2*λ}/3` , `-${2*λ}/3`, `-${2*λ}/3`], K.pU_1_c], //Symbol("⬜pU′⁺"),
  [[`-${2*λ}/3`, `${2*λ}/3` , `${2*λ}/3` ], K.pU_1_a], //Symbol("⬜pU′⁻"),
  [[`${λ}/3`   , `${λ}/3`   , `${λ}/3`   ], K.pT_c], //Symbol("🟪pT⁺"),
  [[`-${λ}/3`  , `-${λ}/3`  , `-${λ}/3`  ], K.pT_a], //Symbol("🟪pT⁻"),
  [[`${2*λ}/3` , `${2*λ}/3` , `${2*λ}/3` ], K.pT_1_c], //Symbol("🟪pT′⁺"),
  [[`-${2*λ}/3`, `-${2*λ}/3`, `-${2*λ}/3`], K.pT_1_a], //Symbol("🟪pT′⁻"),
  [[0         , `${λ}/2`  , `${λ}/2`  ], K.pE_c], //Symbol("🔴pE⁺"),
  [[0         , `-${λ}/2` , `-${λ}/2` ], K.pE_a], //Symbol("🔴pE⁻"),
  [[0         , `${λ}/2`  , `-${λ}/2` ], K.pF_c], //Symbol("🔴pF⁺"),
  [[0         , `-${λ}/2` , `${λ}/2`  ], K.pF_a], //Symbol("🔴pF⁻"),
  [[`${λ}/2`  , 0         , `${λ}/2`  ], K.pK_c], //Symbol("🟢pK⁺"),
  [[`-${λ}/2` , 0         , `-${λ}/2` ], K.pK_a], //Symbol("🟢pK⁻"),
  [[`-${λ}/2` , 0         , `${λ}/2`  ], K.pL_c], //Symbol("🟢pL⁺"),
  [[`${λ}/2`  , 0         , `-${λ}/2` ], K.pL_a], //Symbol("🟢pL⁻"),
  [[`${λ}/2`  , `${λ}/2`  , 0         ], K.pR_c], //Symbol("🔵pR⁺"),
  [[`-${λ}/2` , `-${λ}/2` , 0         ], K.pR_a], //Symbol("🔵pR⁻"),
  [[`${λ}/2`  , `-${λ}/2` , 0         ], K.pS_c], //Symbol("🔵pS⁺"),
  [[`-${λ}/2` , `${λ}/2`  , 0         ], K.pS_a], //Symbol("🔵pS⁻"),
  [[`${λ}/2`  , `${λ}/4`  , `${λ}/4`  ], K.pA_c], //Symbol("🔴pA⁺"),
  [[`-${λ}/2` , `-${λ}/4` , `-${λ}/4` ], K.pA_a], //Symbol("🔴pA⁻"),
  [[`${λ}/2`  , `-${λ}/4` , `-${λ}/4` ], K.pB_c], //Symbol("🔴pB⁺"),
  [[`-${λ}/2` , `${λ}/4`  , `${λ}/4`  ], K.pB_a], //Symbol("🔴pB⁻"),
  [[`-${λ}/2` , `${λ}/4`  , `-${λ}/4` ], K.pC_c], //Symbol("🔴pC⁺"),
  [[`${λ}/2`  , `-${λ}/4` , `${λ}/4`  ], K.pC_a], //Symbol("🔴pC⁻"),
  [[`-${λ}/2` , `-${λ}/4` , `${λ}/4`  ], K.pD_c], //Symbol("🔴pD⁺"),
  [[`${λ}/2`  , `${λ}/4`  , `-${λ}/4` ], K.pD_a], //Symbol("🔴pD⁻"),
  [[`${λ}/4`  , `${λ}/2`  , `${λ}/4`  ], K.pG_c], //Symbol("🟢pG⁺"),
  [[`-${λ}/4` , `-${λ}/2` , `-${λ}/4` ], K.pG_a], //Symbol("🟢pG⁻"),
  [[`${λ}/4`  , `-${λ}/2` , `-${λ}/4` ], K.pH_c], //Symbol("🟢pH⁺"),
  [[`-${λ}/4` , `${λ}/2`  , `${λ}/4`  ], K.pH_a], //Symbol("🟢pH⁻"),
  [[`-${λ}/4` , `${λ}/2`  , `-${λ}/4` ], K.pI_c], //Symbol("🟢pI⁺"),
  [[`${λ}/4`  , `-${λ}/2` , `${λ}/4`  ], K.pI_a], //Symbol("🟢pI⁻"),
  [[`-${λ}/4` , `-${λ}/2` , `${λ}/4`  ], K.pJ_c], //Symbol("🟢pJ⁺"),
  [[`${λ}/4`  , `${λ}/2`  , `-${λ}/4` ], K.pJ_a], //Symbol("🟢pJ⁻"),
  [[`${λ}/4`  , `${λ}/4`  , `${λ}/2`  ], K.pM_c], //Symbol("🔵pM⁺"),
  [[`-${λ}/4` , `-${λ}/4` , `-${λ}/2` ], K.pM_a], //Symbol("🔵pM⁻"),
  [[`${λ}/4`  , `-${λ}/4` , `-${λ}/2` ], K.pN_c], //Symbol("🔵pN⁺"),
  [[`-${λ}/4` , `${λ}/4`  , `${λ}/2`  ], K.pN_a], //Symbol("🔵pN⁻"),
  [[`-${λ}/4` , `${λ}/4`  , `-${λ}/2` ], K.pP_c], //Symbol("🔵pP⁺"),
  [[`${λ}/4`  , `-${λ}/4` , `${λ}/2`  ], K.pP_a], //Symbol("🔵pP⁻"),
  [[`-${λ}/4` , `-${λ}/4` , `${λ}/2`  ], K.pQ_c], //Symbol("🔵pQ⁺"),
  [[`${λ}/4`  , `${λ}/4`  , `-${λ}/2` ], K.pQ_a], //Symbol("🔵pQ⁻"),
  [[`-${λ}/2` , `-${λ}/2` , λ         ], K.pQ_1_c], //Symbol("🔵pQ′⁺"),
  [[`-${λ}/2` , -λ        , `${λ}/2`  ], K.pJ_1_c], //Symbol("🟢pJ′⁺"),
  [[-λ        , `-${λ}/2` , `${λ}/2`  ], K.pD_1_c], //Symbol("🔴pD′⁺"),
  [[`${λ}/2`  , `${λ}/2`  , -λ        ], K.pQ_1_a], //Symbol("🔵pQ′⁻"),
  [[`${λ}/2`  , λ         , `-${λ}/2` ], K.pJ_1_a], //Symbol("🟢pJ′⁻"),
  [[λ         , `${λ}/2`  , `-${λ}/2` ], K.pD_1_a], //Symbol("🔴pD′⁻"),
  [[`-${λ}/2` , `${λ}/2`  , -λ        ], K.pP_1_c], //Symbol("🔵pP′⁺"),
  [[`-${λ}/2` , λ         , `-${λ}/2` ], K.pI_1_c], //Symbol("🟢pI′⁺"),
  [[-λ        , `${λ}/2`  , `-${λ}/2` ], K.pC_1_c], //Symbol("🔴pC′⁺"),
  [[`${λ}/2`  , `-${λ}/2` , λ         ], K.pP_1_a], //Symbol("🔵pP′⁻"),
  [[`${λ}/2`  , -λ        , `${λ}/2`  ], K.pI_1_a], //Symbol("🟢pI′⁻"),
  [[λ         , `-${λ}/2` , `${λ}/2`  ], K.pC_1_a], //Symbol("🔴pC′⁻"),
  [[`${λ}/2`  , `-${λ}/2` , -λ        ], K.pN_1_c], //Symbol("🔵pN′⁺"),
  [[`${λ}/2`  , -λ        , `-${λ}/2` ], K.pH_1_c], //Symbol("🟢pH′⁺"),
  [[λ         , `-${λ}/2` , `-${λ}/2` ], K.pB_1_c], //Symbol("🔴pB′⁺"),
  [[`-${λ}/2` , `${λ}/2`  , λ         ], K.pN_1_a], //Symbol("🔵pN′⁻"),
  [[`-${λ}/2` , λ         , `${λ}/2`  ], K.pH_1_a], //Symbol("🟢pH′⁻"),
  [[-λ        , `${λ}/2`  , `${λ}/2`  ], K.pB_1_a], //Symbol("🔴pB′⁻"),
  [[`${λ}/2`  , `${λ}/2`  , λ         ], K.pM_1_c], //Symbol("🔵pM′⁺"),
  [[`${λ}/2`  , λ         , `${λ}/2`  ], K.pG_1_c], //Symbol("🟢pG′⁺"),
  [[λ         , `${λ}/2`  , `${λ}/2`  ], K.pA_1_c], //Symbol("🔴pA′⁺"),
  [[`-${λ}/2` , `-${λ}/2` , -λ        ], K.pM_1_a], //Symbol("🔵pM′⁻"),
  [[`-${λ}/2` , -λ        , `-${λ}/2` ], K.pG_1_a], //Symbol("🟢pG′⁻"),
  [[-λ        , `-${λ}/2` , `-${λ}/2` ], K.pA_1_a], //Symbol("🔴pA′⁻"),
  [[`-${5*λ}/6` , `-${5*λ}/6` , `-${2*λ}/3` ], K.pAG_a], //Symbol("🟪pAG⁻"),
  [[`-${2*λ}/3` , `-${5*λ}/6` , `-${5*λ}/6` ], K.pGM_a], //Symbol("🟪pGM⁻"),
  [[`-${5*λ}/6` , `-${2*λ}/3` , `-${5*λ}/6` ], K.pMA_a], //Symbol("🟪pMA⁻"),
  [[`-${5*λ}/6` , `${5*λ}/6`  , `${2*λ}/3`  ], K.pBH_a], //Symbol("⬜pBH⁻"),
  [[`-${2*λ}/3` , `${5*λ}/6`  , `${5*λ}/6`  ], K.pHN_a], //Symbol("⬜pHN⁻"),
  [[`-${5*λ}/6` , `${2*λ}/3`  , `${5*λ}/6`  ], K.pNB_a], //Symbol("⬜pNB⁻"),
  [[`${5*λ}/6`  , `-${5*λ}/6` , `${2*λ}/3`  ], K.pCI_a], //Symbol("🟫pCI⁻"),
  [[`${2*λ}/3`  , `-${5*λ}/6` , `${5*λ}/6`  ], K.pIP_a], //Symbol("🟫pIP⁻"),
  [[`${5*λ}/6`  , `-${2*λ}/3` , `${5*λ}/6`  ], K.pPC_a], //Symbol("🟫pPC⁻"),
  [[`${5*λ}/6`  , `${5*λ}/6`  , `-${2*λ}/3` ], K.pDJ_a], //Symbol("🟨pDJ⁻"),
  [[`${2*λ}/3`  , `${5*λ}/6`  , `-${5*λ}/6` ], K.pJQ_a], //Symbol("🟨pJQ⁻"),
  [[`${5*λ}/6`  , `${2*λ}/3`  , `-${5*λ}/6` ], K.pQD_a], //Symbol("🟨pQD⁻"),
  [[`${5*λ}/6`  , `${5*λ}/6`  , `${2*λ}/3`  ], K.pAG_c], //Symbol("🟪pAG⁺"),
  [[`${2*λ}/3`  , `${5*λ}/6`  , `${5*λ}/6`  ], K.pGM_c], //Symbol("🟪pGM⁺"),
  [[`${5*λ}/6`  , `${2*λ}/3`  , `${5*λ}/6`  ], K.pMA_c], //Symbol("🟪pMA⁺"),
  [[`${5*λ}/6`  , `-${5*λ}/6` , `-${2*λ}/3` ], K.pBH_c], //Symbol("⬜pBH⁺"),
  [[`${2*λ}/3`  , `-${5*λ}/6` , `-${5*λ}/6` ], K.pHN_c], //Symbol("⬜pHN⁺"),
  [[`${5*λ}/6`  , `-${2*λ}/3` , `-${5*λ}/6` ], K.pNB_c], //Symbol("⬜pNB⁺"),
  [[`-${5*λ}/6` , `${5*λ}/6`  , `-${2*λ}/3` ], K.pCI_c], //Symbol("🟫pCI⁺"),
  [[`-${2*λ}/3` , `${5*λ}/6`  , `-${5*λ}/6` ], K.pIP_c], //Symbol("🟫pIP⁺"),
  [[`-${5*λ}/6` , `${2*λ}/3`  , `-${5*λ}/6` ], K.pPC_c], //Symbol("🟫pPC⁺"),
  [[`-${5*λ}/6` , `-${5*λ}/6` , `${2*λ}/3`  ], K.pDJ_c], //Symbol("🟨pDJ⁺"),
  [[`-${2*λ}/3` , `-${5*λ}/6` , `${5*λ}/6`  ], K.pJQ_c], //Symbol("🟨pJQ⁺"),
  [[`-${5*λ}/6` , `-${2*λ}/3` , `${5*λ}/6`  ], K.pQD_c], //Symbol("🟨pQD⁺"),
], SKALA);
points.addKeys(() => [[0, K.p0]]); // ⚫p0 (to samo: [[0, 0, 0], K.p0])
// [początek, koniec, dzielniki?, klucz?]; więcej zmiennych — więcej parametrów:
// deno-fmt-ignore
segments.add((λ: number) => [
  [[0, 0, -λ], [0, 0, λ], [4, 6], K.z], //Symbol("🔵z"),
  [[0, -λ, 0], [0, λ, 0], [4, 6], K.y], //Symbol("🟢y"),
  [[-λ, 0, 0], [λ, 0, 0], [4, 6], K.x], //Symbol("🔴x"),

  [[ λ,  λ, -λ], [-λ, -λ,  λ], [4, 6], K.w], //Symbol("🟨w"),
  [[ λ, -λ,  λ], [-λ,  λ, -λ], [4, 6], K.v], //Symbol("🟫v"),
  [[-λ,  λ,  λ], [ λ, -λ, -λ], [4, 6], K.u], //Symbol("⬜u"),
  [[-λ, -λ, -λ], [ λ,  λ,  λ], [4, 6], K.t], //Symbol("🟪t"),

  [[-λ       , `-${λ}/2`, `-${λ}/2`], [λ        , `${λ}/2` , `${λ}/2` ], [4, 6], K.a], //Symbol("🔴a"),
  [[-λ       , `${λ}/2` , `${λ}/2` ], [λ        , `-${λ}/2`, `-${λ}/2`], [4, 6], K.b], //Symbol("🔴b"),
  [[λ        , `-${λ}/2`, `${λ}/2` ], [-λ       , `${λ}/2` , `-${λ}/2`], [4, 6], K.c], //Symbol("🔴c"),
  [[λ        , `${λ}/2` , `-${λ}/2`], [-λ       , `-${λ}/2`, `${λ}/2` ], [4, 6], K.d], //Symbol("🔴d"),
  [[0        , -λ       , -λ       ], [0        , λ        , λ        ], [4, 6], K.e], //Symbol("🔴e"),
  [[0        , -λ       , λ        ], [0        , λ        , -λ       ], [4, 6], K.f], //Symbol("🔴f"),
  [[`-${λ}/2`, -λ       , `-${λ}/2`], [`${λ}/2` , λ        , `${λ}/2` ], [4, 6], K.g], //Symbol("🟢g"),
  [[`-${λ}/2`, λ        , `${λ}/2` ], [`${λ}/2` , -λ       , `-${λ}/2`], [4, 6], K.h], //Symbol("🟢h"),
  [[`${λ}/2` , -λ       , `${λ}/2` ], [`-${λ}/2`, λ        , `-${λ}/2`], [4, 6], K.i], //Symbol("🟢i"),
  [[`${λ}/2` , λ        , `-${λ}/2`], [`-${λ}/2`, -λ       , `${λ}/2` ], [4, 6], K.j], //Symbol("🟢j"),
  [[-λ       , 0        , -λ       ], [λ        , 0        , λ        ], [4, 6], K.k], //Symbol("🟢k"),
  [[λ        , 0        , -λ       ], [-λ       , 0        , λ        ], [4, 6], K.l], //Symbol("🟢l"),
  [[`-${λ}/2`, `-${λ}/2`, -λ       ], [`${λ}/2` , `${λ}/2` , λ        ], [4, 6], K.m], //Symbol("🔵m"),
  [[`-${λ}/2`, `${λ}/2` , λ        ], [`${λ}/2` , `-${λ}/2`, -λ       ], [4, 6], K.n], //Symbol("🔵n"),
  [[`${λ}/2` , `-${λ}/2`, λ        ], [`-${λ}/2`, `${λ}/2` , -λ       ], [4, 6], K.p], //Symbol("🔵p"),
  [[`${λ}/2` , `${λ}/2` , -λ       ], [`-${λ}/2`, `-${λ}/2`, λ        ], [4, 6], K.q], //Symbol("🔵q"),
  [[-λ       , -λ       , 0        ], [λ        , λ        , 0        ], [4, 6], K.r], //Symbol("🔵r"),
  [[-λ       , λ        , 0        ], [λ        , -λ       , 0        ], [4, 6], K.s], //Symbol("🔵s"),
  [[`-${5*λ}/6` , `-${5*λ}/6` , `-${2*λ}/3` ], [`${5*λ}/6`  , `${5*λ}/6`  , `${2*λ}/3`  ], [4, 6], K.ag], //Symbol("🟪ag"),
  [[`-${2*λ}/3` , `-${5*λ}/6` , `-${5*λ}/6` ], [`${2*λ}/3`  , `${5*λ}/6`  , `${5*λ}/6`  ], [4, 6], K.gm], //Symbol("🟪gm"),
  [[`-${5*λ}/6` , `-${2*λ}/3` , `-${5*λ}/6` ], [`${5*λ}/6`  , `${2*λ}/3`  , `${5*λ}/6`  ], [4, 6], K.ma], //Symbol("🟪ma"),
  [[`-${5*λ}/6` , `${5*λ}/6`  , `${2*λ}/3`  ], [`${5*λ}/6`  , `-${5*λ}/6` , `-${2*λ}/3` ], [4, 6], K.bh], //Symbol("⬜bh"),
  [[`-${2*λ}/3` , `${5*λ}/6`  , `${5*λ}/6`  ], [`${2*λ}/3`  , `-${5*λ}/6` , `-${5*λ}/6` ], [4, 6], K.hn], //Symbol("⬜hn"),
  [[`-${5*λ}/6` , `${2*λ}/3`  , `${5*λ}/6`  ], [`${5*λ}/6`  , `-${2*λ}/3` , `-${5*λ}/6` ], [4, 6], K.nb], //Symbol("⬜nb"),
  [[`${5*λ}/6`  , `-${5*λ}/6` , `${2*λ}/3`  ], [`-${5*λ}/6` , `${5*λ}/6`  , `-${2*λ}/3` ], [4, 6], K.ci], //Symbol("🟫ci"),
  [[`${2*λ}/3`  , `-${5*λ}/6` , `${5*λ}/6`  ], [`-${2*λ}/3` , `${5*λ}/6`  , `-${5*λ}/6` ], [4, 6], K.ip], //Symbol("🟫ip"),
  [[`${5*λ}/6`  , `-${2*λ}/3` , `${5*λ}/6`  ], [`-${5*λ}/6` , `${2*λ}/3`  , `-${5*λ}/6` ], [4, 6], K.pc], //Symbol("🟫pc"),
  [[`${5*λ}/6`  , `${5*λ}/6`  , `-${2*λ}/3` ], [`-${5*λ}/6` , `-${5*λ}/6` , `${2*λ}/3`  ], [4, 6], K.dj], //Symbol("🟨dj"),
  [[`${2*λ}/3`  , `${5*λ}/6`  , `-${5*λ}/6` ], [`-${2*λ}/3` , `-${5*λ}/6` , `${5*λ}/6`  ], [4, 6], K.jq], //Symbol("🟨jq"),
  [[`${5*λ}/6`  , `${2*λ}/3`  , `-${5*λ}/6` ], [`-${5*λ}/6` , `-${2*λ}/3` , `${5*λ}/6`  ], [4, 6], K.qd], //Symbol("🟨qd"),

  [[ λ, -λ, -λ], [ λ, -λ, λ], [4, 6], K.zu_hex], //Symbol("🔵⬜zu hex"),
  [[-λ, -λ, -λ], [-λ, -λ, λ], [4, 6], K.zw_hex], //Symbol("🔵🟨zw hex"),
  [[-λ,  λ, -λ], [-λ,  λ, λ], [4, 6], K.zv_hex], //Symbol("🔵🟫zv hex"),
  [[ λ,  λ, -λ], [ λ,  λ, λ], [4, 6], K.zt_hex], //Symbol("🔵🟪zt hex"),
  [[ λ, -λ, -λ], [ λ, λ, -λ], [4, 6], K.yu_hex], //Symbol("🟢⬜yu hex"),
  [[-λ, -λ,  λ], [-λ, λ,  λ], [4, 6], K.yw_hex], //Symbol("🟢🟨yw hex"),
  [[-λ, -λ, -λ], [-λ, λ, -λ], [4, 6], K.yv_hex], //Symbol("🟢🟫yv hex"),
  [[ λ, -λ,  λ], [ λ, λ,  λ], [4, 6], K.yt_hex], //Symbol("🟢🟪yt hex"),
  [[-λ, -λ, -λ], [λ, -λ, -λ], [4, 6], K.xu_hex], //Symbol("🔴⬜xu hex"),
  [[-λ, -λ,  λ], [λ, -λ,  λ], [4, 6], K.xw_hex], //Symbol("🔴🟨xw hex"),
  [[-λ,  λ, -λ], [λ,  λ, -λ], [4, 6], K.xv_hex], //Symbol("🔴🟫xv hex"),
  [[-λ,  λ,  λ], [λ,  λ,  λ], [4, 6], K.xt_hex], //Symbol("🔴🟪xt hex"),

  [[ 0,  λ, -λ], [ 0,  λ, λ], [4, 6], K.zy_c], //Symbol("🔵🟢zy⁺"),
  [[ 0, -λ, -λ], [ 0, -λ, λ], [4, 6], K.zy_a], //Symbol("🔵🟢zy⁻"),
  [[ λ,  0, -λ], [ λ,  0, λ], [4, 6], K.zx_c], //Symbol("🔵🔴zx⁺"),
  [[-λ,  0, -λ], [-λ,  0, λ], [4, 6], K.zx_a], //Symbol("🔵🔴zx⁻"),

  [[0 , -λ, λ ], [0 , λ, λ ], [4, 6], K.yz_c], //Symbol("🟢🔵yz⁺"),
  [[0 , -λ, -λ], [0 , λ, -λ], [4, 6], K.yz_a], //Symbol("🟢🔵yz⁻"),
  [[λ , -λ, 0 ], [λ , λ, 0 ], [4, 6], K.yx_c], //Symbol("🟢🔴yx⁺"),
  [[-λ, -λ, 0 ], [-λ, λ, 0 ], [4, 6], K.yx_a], //Symbol("🟢🔴yx⁻"),

  [[-λ,  0,  λ], [λ,  0,  λ], [4, 6], K.xz_c], //Symbol("🔴🔵xz⁺"),
  [[-λ,  0, -λ], [λ,  0, -λ], [4, 6], K.xz_a], //Symbol("🔴🔵xz⁻"),
  [[-λ,  λ,  0], [λ,  λ,  0], [4, 6], K.xy_c], //Symbol("🔴🟢xy⁺"),
  [[-λ, -λ,  0], [λ, -λ,  0], [4, 6], K.xy_a], //Symbol("🔴🟢xy⁻"),

  [[ λ, -λ, -λ], [-λ,  λ, -λ], [4, 6], [K.uz_a, K.vz_a_rev] ], //Symbol("⬜🔵uz⁻"), Symbol("🟫🔵vz⁻"), //⬜⬜
  [[-λ, -λ, -λ], [ λ,  λ, -λ], [4, 6], [K.wz_a, K.tz_a_rev] ], //Symbol("🟨🔵wz⁻"), Symbol("🟪🔵tz⁻"), //🟨🟪
  [[-λ,  λ,  λ], [ λ, -λ,  λ], [4, 6], [K.vz_c, K.uz_c_rev] ], //Symbol("🟫🔵vz⁺"), Symbol("⬜🔵uz⁺"), //🟫🟨
  [[ λ,  λ,  λ], [-λ, -λ,  λ], [4, 6], [K.tz_c, K.wz_c_rev] ], //Symbol("🟪🔵tz⁺"), Symbol("🟨🔵wz⁺"), //🟪🟫
  
  [[ λ, -λ, -λ], [-λ, -λ,  λ], [4, 6], [K.uy_a, K.wy_a_rev] ], //Symbol("⬜🟢uy⁻"), Symbol("🟨🟢wy⁻"), //⬜🟫
  [[-λ,  λ,  λ], [ λ,  λ, -λ], [4, 6], [K.wy_c, K.uy_c_rev] ], //Symbol("🟨🟢wy⁺"), Symbol("⬜🟢uy⁺"), //🟨🟨
  [[-λ, -λ, -λ], [ λ, -λ,  λ], [4, 6], [K.vy_a, K.ty_a_rev] ], //Symbol("🟫🟢vy⁻"), Symbol("🟪🟢ty⁻"), //🟫🟪
  [[ λ,  λ,  λ], [-λ,  λ, -λ], [4, 6], [K.ty_c, K.vy_c_rev] ], //Symbol("🟪🟢ty⁺"), Symbol("🟫🟢vy⁺"), //🟪⬜
  
  [[-λ, -λ, -λ], [-λ,  λ,  λ], [4, 6], [K.ux_a, K.tx_a_rev] ], //Symbol("⬜🔴ux⁻"), Symbol("🟪🔴tx⁻"), //⬜🟪
  [[-λ, -λ,  λ], [-λ,  λ, -λ], [4, 6], [K.wx_a, K.vx_a_rev] ], //Symbol("🟨🔴wx⁻"), Symbol("🟫🔴vx⁻"), //🟨⬜
  [[ λ,  λ, -λ], [ λ, -λ,  λ], [4, 6], [K.vx_c, K.wx_c_rev] ], //Symbol("🟫🔴vx⁺"), Symbol("🟨🔴wx⁺"), //🟫🟫
  [[ λ,  λ,  λ], [ λ, -λ, -λ], [4, 6], [K.tx_c, K.ux_c_rev] ], //Symbol("🟪🔴tx⁺"), Symbol("⬜🔴ux⁺"), //🟪🟨

  [[ 0,  0,  λ], [ 0,  λ,  0], [4, 6], [K.uzy_acc_oct, K.tzy_ccc_oct, K.uyz_acc_oct_rev, K.tyz_ccc_oct_rev] ], //Symbol("⬜🔵🟢uzy⁻⁺⁺ oct"), Symbol("🟪🔵🟢tzy⁺⁺⁺ oct"), Symbol("⬜🟢🔵uyz⁻⁺⁺ oct"), Symbol("🟪🟢🔵tyz⁺⁺⁺ oct"),
  [[ 0,  0,  λ], [ 0, -λ,  0], [4, 6], [K.wzy_cca_oct, K.vzy_aca_oct, K.wyz_cac_oct_rev, K.vyz_aac_oct_rev] ], //Symbol("🟨🔵🟢wzy⁺⁺⁻ oct"), Symbol("🟫🔵🟢vzy⁻⁺⁻ oct"), Symbol("🟨🟢🔵wyz⁺⁻⁺ oct"), Symbol("🟫🟢🔵vyz⁻⁻⁺ oct"),
  [[ 0,  0, -λ], [ 0,  λ,  0], [4, 6], [K.wzy_aac_oct, K.vzy_cac_oct, K.wyz_aca_oct_rev, K.vyz_cca_oct_rev] ], //Symbol("🟨🔵🟢wzy⁻⁻⁺ oct"), Symbol("🟫🔵🟢vzy⁺⁻⁺ oct"), Symbol("🟨🟢🔵wyz⁻⁺⁻ oct"), Symbol("🟫🟢🔵vyz⁺⁺⁻ oct"),
  [[ 0,  0, -λ], [ 0, -λ,  0], [4, 6], [K.uzy_caa_oct, K.tzy_aaa_oct, K.uyz_caa_oct_rev, K.tyz_aaa_oct_rev] ], //Symbol("⬜🔵🟢uzy⁺⁻⁻ oct"), Symbol("🟪🔵🟢tzy⁻⁻⁻ oct"), Symbol("⬜🟢🔵uyz⁺⁻⁻ oct"), Symbol("🟪🟢🔵tyz⁻⁻⁻ oct"),
  [[ 0,  λ,  0], [ λ,  0,  0], [4, 6], [K.tyx_ccc_oct, K.wyx_acc_oct, K.txy_ccc_oct_rev, K.wxy_acc_oct_rev] ], //Symbol("🟪🟢🔴tyx⁺⁺⁺ oct"), Symbol("🟨🟢🔴wyx⁻⁺⁺ oct"), Symbol("🟪🔴🟢txy⁺⁺⁺ oct"), Symbol("🟨🔴🟢wxy⁻⁺⁺ oct"),
  [[ 0,  λ,  0], [-λ,  0,  0], [4, 6], [K.uyx_aca_oct, K.vyx_cca_oct, K.uxy_aac_oct_rev, K.vxy_cac_oct_rev] ], //Symbol("⬜🟢🔴uyx⁻⁺⁻ oct"), Symbol("🟫🟢🔴vyx⁺⁺⁻ oct"), Symbol("⬜🔴🟢uxy⁻⁻⁺ oct"), Symbol("🟫🔴🟢vxy⁺⁻⁺ oct"),
  [[ 0, -λ,  0], [ λ,  0,  0], [4, 6], [K.vyx_aac_oct, K.uyx_cac_oct, K.vxy_aca_oct_rev, K.uxy_cca_oct_rev] ], //Symbol("🟫🟢🔴vyx⁻⁻⁺ oct"), Symbol("⬜🟢🔴uyx⁺⁻⁺ oct"), Symbol("🟫🔴🟢vxy⁻⁺⁻ oct"), Symbol("⬜🔴🟢uxy⁺⁺⁻ oct"),
  [[ 0, -λ,  0], [-λ,  0,  0], [4, 6], [K.wyx_caa_oct, K.tyx_aaa_oct, K.wxy_caa_oct_rev, K.txy_aaa_oct_rev] ], //Symbol("🟨🟢🔴wyx⁺⁻⁻ oct"), Symbol("🟪🟢🔴tyx⁻⁻⁻ oct"), Symbol("🟨🔴🟢wxy⁺⁻⁻ oct"), Symbol("🟪🔴🟢txy⁻⁻⁻ oct"),
  [[ λ,  0,  0], [ 0,  0,  λ], [4, 6], [K.vxz_acc_oct, K.txz_ccc_oct, K.vzx_acc_oct_rev, K.tzx_ccc_oct_rev] ], //Symbol("🟫🔴🔵vxz⁻⁺⁺ oct"), Symbol("🟪🔴🔵txz⁺⁺⁺ oct"), Symbol("🟫🔵🔴vzx⁻⁺⁺ oct"), Symbol("🟪🔵🔴tzx⁺⁺⁺ oct"),
  [[-λ,  0,  0], [ 0,  0,  λ], [4, 6], [K.uxz_aac_oct, K.wxz_cac_oct, K.uzx_aca_oct_rev, K.wzx_cca_oct_rev] ], //Symbol("⬜🔴🔵uxz⁻⁻⁺ oct"), Symbol("🟨🔴🔵wxz⁺⁻⁺ oct"), Symbol("⬜🔵🔴uzx⁻⁺⁻ oct"), Symbol("🟨🔵🔴wzx⁺⁺⁻ oct"),
  [[ λ,  0,  0], [ 0,  0, -λ], [4, 6], [K.uxz_cca_oct, K.wxz_aca_oct, K.uzx_cac_oct_rev, K.wzx_aac_oct_rev] ], //Symbol("⬜🔴🔵uxz⁺⁺⁻ oct"), Symbol("🟨🔴🔵wxz⁻⁺⁻ oct"), Symbol("⬜🔵🔴uzx⁺⁻⁺ oct"), Symbol("🟨🔵🔴wzx⁻⁻⁺ oct"),
  [[-λ,  0,  0], [ 0,  0, -λ], [4, 6], [K.vxz_caa_oct, K.txz_aaa_oct, K.vzx_caa_oct_rev, K.tzx_aaa_oct_rev] ], //Symbol("🟫🔴🔵vxz⁺⁻⁻ oct"), Symbol("🟪🔴🔵txz⁻⁻⁻ oct"), Symbol("🟫🔵🔴vzx⁺⁻⁻ oct"), Symbol("🟪🔵🔴tzx⁻⁻⁻ oct"),

    [[ 0,  λ,  λ], [ λ,  0,  λ], [4, 6], K.tz_cc_ffh], //Symbol("🟪🔵tz⁺⁺ ffh"),
  [[ λ,  0,  λ], [ λ,  λ,  0], [4, 6], K.tx_cc_ffh], //Symbol("🟪🔴tx⁺⁺ ffh"),
  [[ λ,  λ,  0], [ 0,  λ,  λ], [4, 6], K.ty_cc_ffh], //Symbol("🟪🟢ty⁺⁺ ffh"),
  [[ 0, -λ, -λ], [-λ,  0, -λ], [4, 6], K.tz_aa_ffh], //Symbol("🟪🔵tz⁻⁻ ffh"),
  [[-λ,  0, -λ], [-λ, -λ,  0], [4, 6], K.tx_aa_ffh], //Symbol("🟪🔴tx⁻⁻ ffh"),
  [[-λ, -λ,  0], [ 0, -λ, -λ], [4, 6], K.ty_aa_ffh], //Symbol("🟪🟢ty⁻⁻ ffh"),

  [[ 0,  λ, -λ], [-λ,  0, -λ], [4, 6], K.vz_ca_ffh], //Symbol("🟫🔵vz⁺⁻ ffh"),
  [[-λ,  0, -λ], [-λ,  λ,  0], [4, 6], K.vx_ca_ffh], //Symbol("🟫🔴vx⁺⁻ ffh"),
  [[-λ,  λ,  0], [ 0,  λ, -λ], [4, 6], K.vy_cc_ffh], //Symbol("🟫🟢vy⁺⁺ ffh"),
  [[ 0, -λ,  λ], [ λ,  0,  λ], [4, 6], K.vz_ac_ffh], //Symbol("🟫🔵vz⁻⁺ ffh"),
  [[ λ,  0,  λ], [ λ, -λ,  0], [4, 6], K.vx_ac_ffh], //Symbol("🟫🔴vx⁻⁺ ffh"),
  [[ λ, -λ,  0], [ 0, -λ,  λ], [4, 6], K.vy_aa_ffh], //Symbol("🟫🟢vy⁻⁻ ffh"),

  [[ 0, -λ,  λ], [-λ,  0,  λ], [4, 6], K.wz_cc_ffh], //Symbol("🟨🔵wz⁺⁺ ffh"),
  [[-λ,  0,  λ], [-λ, -λ,  0], [4, 6], K.wx_ca_ffh], //Symbol("🟨🔴wx⁺⁻ ffh"),
  [[-λ, -λ,  0], [ 0, -λ,  λ], [4, 6], K.wy_ca_ffh], //Symbol("🟨🟢wy⁺⁻ ffh"),
  [[ 0,  λ, -λ], [ λ,  0, -λ], [4, 6], K.wz_aa_ffh], //Symbol("🟨🔵wz⁻⁻ ffh"),
  [[ λ,  0, -λ], [ λ,  λ,  0], [4, 6], K.wx_ac_ffh], //Symbol("🟨🔴wx⁻⁺ ffh"),
  [[ λ,  λ,  0], [ 0,  λ, -λ], [4, 6], K.wy_ac_ffh], //Symbol("🟨🟢wy⁻⁺ ffh"),

  [[ 0, -λ, -λ], [ λ,  0, -λ], [4, 6], K.uz_ca_ffh], //Symbol("⬜🔵uz⁺⁻ ffh"),
  [[ λ,  0, -λ], [ λ, -λ,  0], [4, 6], K.ux_cc_ffh], //Symbol("⬜🔴ux⁺⁺ ffh"),
  [[ λ, -λ,  0], [ 0, -λ, -λ], [4, 6], K.uy_ca_ffh], //Symbol("⬜🟢uy⁺⁻ ffh"),
  [[ 0,  λ,  λ], [-λ,  0,  λ], [4, 6], K.uz_ac_ffh], //Symbol("⬜🔵uz⁻⁺ ffh"),
  [[-λ,  0,  λ], [-λ,  λ,  0], [4, 6], K.ux_aa_ffh], //Symbol("⬜🔴ux⁻⁻ ffh"),
  [[-λ,  λ,  0], [ 0,  λ,  λ], [4, 6], K.uy_ac_ffh], //Symbol("⬜🟢uy⁻⁺ ffh"),
], SKALA);
// ─── PROBLEM W CZTERECH ŚCIANKACH SZEŚCIANU: fh3–fh6 ───
// Rogi wielokąta w `polygons.add` muszą iść po obwodzie: róg po rogu, wzdłuż boków.
// Stos wielokątów sprawdza to przy dodawaniu: wielokąt musi być wypukły i jego boki nie mogą się przecinać.
//
// W komentarzach kluczy ścianek sześcianu rogi były wypisane zawsze w kolejności liter U″, W″, V″, T″.
// W "🔵fh1 Z⁺ hex" i "🔵fh2 Z⁻ hex" ta kolejność przypadkiem idzie po obwodzie.
// W "🟢fh3 Y⁺ hex", "🟢fh4 Y⁻ hex", "🔴fh5 X⁺ hex" i "🔴fh6 X⁻ hex" — nie idzie.
// Wielokąt w tej kolejności miałby dwa boki będące przekątnymi kwadratu ("kokardka"),
// które przecinają się w punkcie-środku ścianki ("🟢pY⁺", "🟢pY⁻", "🔴pX⁺", "🔴pX⁻"), więc stos zgłosiłby błąd.
//
// W wierszach `polygons.add` użyto kolejności po obwodzie, z tym samym pierwszym rogiem.
// Kolejność w komentarzach kluczy fh3–fh6 poprawiono tak samo:
//   ścianka          dawniej (U″, W″, V″, T″)          teraz (po obwodzie)
//   "🟢fh3 Y⁺ hex"   ⬜pU″⁻, 🟨pW″⁻, 🟫pV″⁺, 🟪pT″⁺   →   ⬜pU″⁻, 🟫pV″⁺, 🟨pW″⁻, 🟪pT″⁺   (zamienione 🟨pW″⁻ i 🟫pV″⁺)
//   "🟢fh4 Y⁻ hex"   ⬜pU″⁺, 🟨pW″⁺, 🟫pV″⁻, 🟪pT″⁻   →   ⬜pU″⁺, 🟫pV″⁻, 🟨pW″⁺, 🟪pT″⁻   (zamienione 🟨pW″⁺ i 🟫pV″⁻)
//   "🔴fh5 X⁺ hex"   ⬜pU″⁺, 🟨pW″⁻, 🟫pV″⁻, 🟪pT″⁺   →   ⬜pU″⁺, 🟨pW″⁻, 🟪pT″⁺, 🟫pV″⁻   (zamienione 🟫pV″⁻ i 🟪pT″⁺)
//   "🔴fh6 X⁻ hex"   ⬜pU″⁻, 🟨pW″⁺, 🟫pV″⁺, 🟪pT″⁻   →   ⬜pU″⁻, 🟨pW″⁺, 🟪pT″⁻, 🟫pV″⁺   (zamienione 🟫pV″⁺ i 🟪pT″⁻)
// [rogi po obwodzie, klucz?]; więcej zmiennych — więcej parametrów:
// deno-fmt-ignore
polygons.add((λ: number) => [
  [[[-λ,  λ,  λ], [-λ, -λ,  λ], [ λ, -λ,  λ], [ λ,  λ,  λ]], K.fh1_Z_c], //Symbol("🔵fh1 Z⁺ hex"),
  [[[ λ, -λ, -λ], [ λ,  λ, -λ], [-λ,  λ, -λ], [-λ, -λ, -λ]], K.fh2_Z_a], //Symbol("🔵fh2 Z⁻ hex"),
  [[[-λ,  λ,  λ], [-λ,  λ, -λ], [ λ,  λ, -λ], [ λ,  λ,  λ]], K.fh3_Y_c], //Symbol("🟢fh3 Y⁺ hex"),
  [[[ λ, -λ, -λ], [ λ, -λ,  λ], [-λ, -λ,  λ], [-λ, -λ, -λ]], K.fh4_Y_a], //Symbol("🟢fh4 Y⁻ hex"),
  [[[ λ, -λ, -λ], [ λ,  λ, -λ], [ λ,  λ,  λ], [ λ, -λ,  λ]], K.fh5_X_c], //Symbol("🔴fh5 X⁺ hex"),
  [[[-λ,  λ,  λ], [-λ, -λ,  λ], [-λ, -λ, -λ], [-λ,  λ, -λ]], K.fh6_X_a], //Symbol("🔴fh6 X⁻ hex"),

  [[[ 0,  0,  λ], [ 0,  λ,  0], [ λ,  0,  0]], K.fo1_T_c], //Symbol("🟪fo1 T⁺ oct"),
  [[[ 0,  0, -λ], [ 0, -λ,  0], [-λ,  0,  0]], K.fo2_T_a], //Symbol("🟪fo2 T⁻ oct"),
  [[[ 0,  0, -λ], [ 0,  λ,  0], [-λ,  0,  0]], K.fo3_V_c], //Symbol("🟫fo3 V⁺ oct"),
  [[[ 0,  0,  λ], [ 0, -λ,  0], [ λ,  0,  0]], K.fo4_V_a], //Symbol("🟫fo4 V⁻ oct"),
  [[[ 0,  0,  λ], [ 0, -λ,  0], [-λ,  0,  0]], K.fo5_W_c], //Symbol("🟨fo5 W⁺ oct"),
  [[[ 0,  0, -λ], [ 0,  λ,  0], [ λ,  0,  0]], K.fo6_W_a], //Symbol("🟨fo6 W⁻ oct"),
  [[[ 0,  0, -λ], [ 0, -λ,  0], [ λ,  0,  0]], K.fo7_U_c], //Symbol("⬜fo7 U⁺ oct"),
  [[[ 0,  0,  λ], [ 0,  λ,  0], [-λ,  0,  0]], K.fo8_U_a], //Symbol("⬜fo8 U⁻ oct"),

  [[[ 0,  λ,  λ], [ λ,  0,  λ], [ λ,  λ,  0]], K.ffh1_T_1_c], //Symbol("🟪ffh1 T′⁺ faz"),
  [[[ 0, -λ, -λ], [-λ,  0, -λ], [-λ, -λ,  0]], K.ffh2_T_1_a], //Symbol("🟪ffh2 T′⁻ faz"),
  [[[ 0,  λ, -λ], [-λ,  0, -λ], [-λ,  λ,  0]], K.ffh3_V_1_c], //Symbol("🟫ffh3 V′⁺ faz"),
  [[[ 0, -λ,  λ], [ λ,  0,  λ], [ λ, -λ,  0]], K.ffh4_V_1_a], //Symbol("🟫ffh4 V′⁻ faz"),
  [[[ 0, -λ,  λ], [-λ,  0,  λ], [-λ, -λ,  0]], K.ffh5_W_1_c], //Symbol("🟨ffh5 W′⁺ faz"),
  [[[ 0,  λ, -λ], [ λ,  0, -λ], [ λ,  λ,  0]], K.ffh6_W_1_a], //Symbol("🟨ffh6 W′⁻ faz"),
  [[[ 0, -λ, -λ], [ λ,  0, -λ], [ λ, -λ,  0]], K.ffh7_U_1_c], //Symbol("⬜ffh7 U′⁺ faz"),
  [[[ 0,  λ,  λ], [-λ,  0,  λ], [-λ,  λ,  0]], K.ffh8_U_1_a], //Symbol("⬜ffh8 U′⁻ faz"),

  [[[-λ       , -λ       , -λ       ], [-λ       , `-${λ}/2`, `-${λ}/2`], [`-${λ}/2`, -λ       , `-${λ}/2`]], K.AG_a], //Symbol("🟪AG⁻"),
  [[[-λ       , -λ       , -λ       ], [`-${λ}/2`, -λ       , `-${λ}/2`], [`-${λ}/2`, `-${λ}/2`, -λ       ]], K.GM_a], //Symbol("🟪GM⁻"),
  [[[-λ       , -λ       , -λ       ], [`-${λ}/2`, `-${λ}/2`, -λ       ], [-λ       , `-${λ}/2`, `-${λ}/2`]], K.MA_a], //Symbol("🟪MA⁻"),
  [[[-λ       , λ        , λ        ], [-λ       , `${λ}/2` , `${λ}/2` ], [`-${λ}/2`, λ        , `${λ}/2` ]], K.BH_a], //Symbol("⬜BH⁻"),
  [[[-λ       , λ        , λ        ], [`-${λ}/2`, λ        , `${λ}/2` ], [`-${λ}/2`, `${λ}/2` , λ        ]], K.HN_a], //Symbol("⬜HN⁻"),
  [[[-λ       , λ        , λ        ], [`-${λ}/2`, `${λ}/2` , λ        ], [-λ       , `${λ}/2` , `${λ}/2` ]], K.NB_a], //Symbol("⬜NB⁻"),
  [[[λ        , -λ       , λ        ], [λ        , `-${λ}/2`, `${λ}/2` ], [`${λ}/2` , -λ       , `${λ}/2` ]], K.CI_a], //Symbol("🟫CI⁻"),
  [[[λ        , -λ       , λ        ], [`${λ}/2` , -λ       , `${λ}/2` ], [`${λ}/2` , `-${λ}/2`, λ        ]], K.IP_a], //Symbol("🟫IP⁻"),
  [[[λ        , -λ       , λ        ], [`${λ}/2` , `-${λ}/2`, λ        ], [λ        , `-${λ}/2`, `${λ}/2` ]], K.PC_a], //Symbol("🟫PC⁻"),
  [[[λ        , λ        , -λ       ], [λ        , `${λ}/2` , `-${λ}/2`], [`${λ}/2` , λ        , `-${λ}/2`]], K.DJ_a], //Symbol("🟨DJ⁻"),
  [[[λ        , λ        , -λ       ], [`${λ}/2` , λ        , `-${λ}/2`], [`${λ}/2` , `${λ}/2` , -λ       ]], K.JQ_a], //Symbol("🟨JQ⁻"),
  [[[λ        , λ        , -λ       ], [`${λ}/2` , `${λ}/2` , -λ       ], [λ        , `${λ}/2` , `-${λ}/2`]], K.QD_a], //Symbol("🟨QD⁻"),
  [[[λ        , λ        , λ        ], [λ        , `${λ}/2` , `${λ}/2` ], [`${λ}/2` , λ        , `${λ}/2` ]], K.AG_c], //Symbol("🟪AG⁺"),
  [[[λ        , λ        , λ        ], [`${λ}/2` , λ        , `${λ}/2` ], [`${λ}/2` , `${λ}/2` , λ        ]], K.GM_c], //Symbol("🟪GM⁺"),
  [[[λ        , λ        , λ        ], [`${λ}/2` , `${λ}/2` , λ        ], [λ        , `${λ}/2` , `${λ}/2` ]], K.MA_c], //Symbol("🟪MA⁺"),
  [[[λ        , -λ       , -λ       ], [λ        , `-${λ}/2`, `-${λ}/2`], [`${λ}/2` , -λ       , `-${λ}/2`]], K.BH_c], //Symbol("⬜BH⁺"),
  [[[λ        , -λ       , -λ       ], [`${λ}/2` , -λ       , `-${λ}/2`], [`${λ}/2` , `-${λ}/2`, -λ       ]], K.HN_c], //Symbol("⬜HN⁺"),
  [[[λ        , -λ       , -λ       ], [`${λ}/2` , `-${λ}/2`, -λ       ], [λ        , `-${λ}/2`, `-${λ}/2`]], K.NB_c], //Symbol("⬜NB⁺"),
  [[[-λ       , λ        , -λ       ], [-λ       , `${λ}/2` , `-${λ}/2`], [`-${λ}/2`, λ        , `-${λ}/2`]], K.CI_c], //Symbol("🟫CI⁺"),
  [[[-λ       , λ        , -λ       ], [`-${λ}/2`, λ        , `-${λ}/2`], [`-${λ}/2`, `${λ}/2` , -λ       ]], K.IP_c], //Symbol("🟫IP⁺"),
  [[[-λ       , λ        , -λ       ], [`-${λ}/2`, `${λ}/2` , -λ       ], [-λ       , `${λ}/2` , `-${λ}/2`]], K.PC_c], //Symbol("🟫PC⁺"),
  [[[-λ       , -λ       , λ        ], [-λ       , `-${λ}/2`, `${λ}/2` ], [`-${λ}/2`, -λ       , `${λ}/2` ]], K.DJ_c], //Symbol("🟨DJ⁺"),
  [[[-λ       , -λ       , λ        ], [`-${λ}/2`, -λ       , `${λ}/2` ], [`-${λ}/2`, `-${λ}/2`, λ        ]], K.JQ_c], //Symbol("🟨JQ⁺"),
  [[[-λ       , -λ       , λ        ], [`-${λ}/2`, `-${λ}/2`, λ        ], [-λ       , `-${λ}/2`, `${λ}/2` ]], K.QD_c], //Symbol("🟨QD⁺"),

  [[[-λ, -λ,  0], [-λ,  λ,  0], [ λ,  λ,  0], [ λ, -λ,  0]], K.fhZ_Z_b], //Symbol("🔵fhZ Z⁰ hex"),
  [[[-λ,  0, -λ], [ λ,  0, -λ], [ λ,  0,  λ], [-λ,  0,  λ]], K.fhY_Y_b], //Symbol("🟢fhY Y⁰ hex"),
  [[[ 0,  λ, -λ], [ 0, -λ, -λ], [ 0, -λ,  λ], [ 0,  λ,  λ]], K.fhX_X_b], //Symbol("🔴fhX X⁰ hex"),

  [[[ λ, -λ,  0], [ λ,  0, -λ], [ 0,  λ, -λ], [-λ,  λ,  0], [-λ,  0,  λ], [ 0, -λ,  λ]], K.foT_T_b], //Symbol("🟪foT T⁰ oct"),
  [[[ λ,  λ,  0], [ 0,  λ,  λ], [-λ,  0,  λ], [-λ, -λ,  0], [ 0, -λ, -λ], [ λ,  0, -λ]], K.foV_V_b], //Symbol("🟫foV V⁰ oct"),
  [[[-λ,  λ,  0], [-λ,  0, -λ], [ 0, -λ, -λ], [ λ, -λ,  0], [ λ,  0,  λ], [ 0,  λ,  λ]], K.foW_W_b], //Symbol("🟨foW W⁰ oct"),
  [[[ λ,  λ,  0], [ λ,  0,  λ], [ 0, -λ,  λ], [-λ, -λ,  0], [-λ,  0, -λ], [ 0,  λ, -λ]], K.foU_U_b], //Symbol("⬜foU U⁰ oct"),
], SKALA);
// wypisywanie tylko przy uruchomieniu tego pliku (nie przy imporcie, np. z out-gener.ts)
if (import.meta.main) {
  polygons.printCount;
  segments.printCount;
  points.printCount;
  keys.printCount;
}
// const pt = new HeapPoints({ keys: new HeapSymbols() });

// [0, 0, 0] jest od startu — klucz przez addKeys; [cel, klucz], cel: id albo współrzędne:
// pt.printHeap;
