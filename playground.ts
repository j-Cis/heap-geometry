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
  fh1_Z_c: Symbol("🔵fh1 Z⁺ hex"), // kwadrat-rogi: `🟨pW″⁻`, `🟫pV″⁺`, `⬜pU″⁻`, `🟪pT″⁺`; punkt-środek: `🔵pZ⁺`; krawędzie: `🟢🟫yv hex`,`🟢🟪yt hex`,`🔴🟫xv hex`,`🔴🟪xt hex`; śródfazy:
  fh2_Z_a: Symbol("🔵fh2 Z⁻ hex"), // kwadrat-rogi: `🟨pW″⁺`, `🟫pV″⁻`, `⬜pU″⁺`, `🟪pT″⁻`; punkt-środek: `🔵pZ⁻`; krawędzie: `🟢🟨yw hex`,`🟢⬜yu hex`,`🔴🟨xw hex`,`🔴⬜xu hex`; śródfazy:
  fh3_Y_c: Symbol("🟢fh3 Y⁺ hex"), // kwadrat-rogi: `🟨pW″⁻`, `⬜pU″⁺`, `🟫pV″⁻`, `🟪pT″⁺`; punkt-środek: `🟢pY⁺`; krawędzie: `🔵⬜zu hex`,`🔵🟪zt hex`,`🔴⬜xu hex`,`🔴🟪xt hex`; śródfazy:
  fh4_Y_a: Symbol("🟢fh4 Y⁻ hex"), // kwadrat-rogi: `🟨pW″⁺`, `⬜pU″⁻`, `🟫pV″⁺`, `🟪pT″⁻`; punkt-środek: `🟢pY⁻`; krawędzie: `🔵🟨zw hex`,`🔵🟫zv hex`,`🔴🟨xw hex`,`🔴🟫xv hex`; śródfazy:
  fh5_X_c: Symbol("🔴fh5 X⁺ hex"), // kwadrat-rogi: `🟨pW″⁺`, `🟫pV″⁻`, `🟪pT″⁺`, `⬜pU″⁻`; punkt-środek: `🔴pX⁺`; krawędzie: `🔵🟨zw hex`,`🔵🟪zt hex`,`🟢🟨yw hex`,`🟢🟪yt hex`; śródfazy:
  fh6_X_a: Symbol("🔴fh6 X⁻ hex"), // kwadrat-rogi: `🟨pW″⁻`, `🟫pV″⁺`, `🟪pT″⁻`, `⬜pU″⁺`; punkt-środek: `🔴pX⁻`; krawędzie: `🔵🟫zv hex`,`🔵⬜zu hex`,`🟢🟫yv hex`,`🟢⬜yu hex`; śródfazy:
  // OŚMIOŚCIAN FOREMNY: ścianki fo1–fo8
  fo1_T_c: Symbol("🟪fo1 T⁺ oct"), // trójkąt-rogi: `🔵pZ⁺`, `🟢pY⁺`, `🔴pX⁺`; punkt-naprzeciw: `🟪pT″⁺`; krawędzie: `🟪🔵🟢tzy⁺⁺⁺ oct`=`🟪🟢🔵tyz⁺⁺⁺ oct`, `🟪🟢🔴tyx⁺⁺⁺ oct`=`🟪🔴🟢txy⁺⁺⁺ oct`, `🟪🔴🔵txz⁺⁺⁺ oct`=`🟪🔵🔴tzx⁺⁺⁺ oct`;
  fo2_T_a: Symbol("🟪fo2 T⁻ oct"), // trójkąt-rogi: `🔵pZ⁻`, `🟢pY⁻`, `🔴pX⁻`; punkt-naprzeciw: `🟪pT″⁻`; krawędzie: `🟪🔵🟢tzy⁻⁻⁻ oct`=`🟪🟢🔵tyz⁻⁻⁻ oct`, `🟪🟢🔴tyx⁻⁻⁻ oct`=`🟪🔴🟢txy⁻⁻⁻ oct`, `🟪🔴🔵txz⁻⁻⁻ oct`=`🟪🔵🔴tzx⁻⁻⁻ oct`;
  fo3_U_c: Symbol("⬜fo3 U⁺ oct"), // trójkąt-rogi: `🔵pZ⁻`, `🟢pY⁺`, `🔴pX⁻`; punkt-naprzeciw: `⬜pU″⁺`; krawędzie: `⬜🔵🟢uzy⁺⁻⁺ oct`=`⬜🟢🔵uyz⁺⁺⁻ oct`, `⬜🟢🔴uyx⁺⁺⁻ oct`=`⬜🔴🟢uxy⁺⁻⁺ oct`, `⬜🔴🔵uxz⁺⁻⁻ oct`=`⬜🔵🔴uzx⁺⁻⁻ oct`;
  fo4_U_a: Symbol("⬜fo4 U⁻ oct"), // trójkąt-rogi: `🔵pZ⁺`, `🟢pY⁻`, `🔴pX⁺`; punkt-naprzeciw: `⬜pU″⁻`; krawędzie: `⬜🔵🟢uzy⁻⁺⁻ oct`=`⬜🟢🔵uyz⁻⁻⁺ oct`, `⬜🟢🔴uyx⁻⁻⁺ oct`=`⬜🔴🟢uxy⁻⁺⁻ oct`, `⬜🔴🔵uxz⁻⁺⁺ oct`=`⬜🔵🔴uzx⁻⁺⁺ oct`;
  fo5_V_c: Symbol("🟫fo5 V⁺ oct"), // trójkąt-rogi: `🔵pZ⁺`, `🟢pY⁻`, `🔴pX⁻`; punkt-naprzeciw: `🟫pV″⁺`; krawędzie: `🟫🔵🟢vzy⁺⁺⁻ oct`=`🟫🟢🔵vyz⁺⁻⁺ oct`, `🟫🟢🔴vyx⁺⁻⁻ oct`=`🟫🔴🟢vxy⁺⁻⁻ oct`, `🟫🔴🔵vxz⁺⁻⁺ oct`=`🟫🔵🔴vzx⁺⁺⁻ oct`;
  fo6_V_a: Symbol("🟫fo6 V⁻ oct"), // trójkąt-rogi: `🔵pZ⁻`, `🟢pY⁺`, `🔴pX⁺`; punkt-naprzeciw: `🟫pV″⁻`; krawędzie: `🟫🔵🟢vzy⁻⁻⁺ oct`=`🟫🟢🔵vyz⁻⁺⁻ oct`, `🟫🟢🔴vyx⁻⁺⁺ oct`=`🟫🔴🟢vxy⁻⁺⁺ oct`, `🟫🔴🔵vxz⁻⁺⁻ oct`=`🟫🔵🔴vzx⁻⁻⁺ oct`;
  fo7_W_c: Symbol("🟨fo7 W⁺ oct"), // trójkąt-rogi: `🔵pZ⁻`, `🟢pY⁻`, `🔴pX⁺`; punkt-naprzeciw: `🟨pW″⁺`; krawędzie: `🟨🔵🟢wzy⁺⁻⁻ oct`=`🟨🟢🔵wyz⁺⁻⁻ oct`, `🟨🟢🔴wyx⁺⁻⁺ oct`=`🟨🔴🟢wxy⁺⁺⁻ oct`, `🟨🔴🔵wxz⁺⁺⁻ oct`=`🟨🔵🔴wzx⁺⁻⁺ oct`;
  fo8_W_a: Symbol("🟨fo8 W⁻ oct"), // trójkąt-rogi: `🔵pZ⁺`, `🟢pY⁺`, `🔴pX⁻`; punkt-naprzeciw: `🟨pW″⁻`; krawędzie: `🟨🔵🟢wzy⁻⁺⁺ oct`=`🟨🟢🔵wyz⁻⁺⁺ oct`, `🟨🟢🔴wyx⁻⁺⁻ oct`=`🟨🔴🟢wxy⁻⁻⁺ oct`, `🟨🔴🔵wxz⁻⁻⁺ oct`=`🟨🔵🔴wzx⁻⁺⁻ oct`;
  // SZEŚCIAN FOREMNY: ROGI Z FAZAMI ffh1–ffh8
  ffh1_T_1_c: Symbol("🟪ffh1 T′⁺ faz"), // trójkąt-rogi: `🔴pE⁺`,`🟢pK⁺`,`🔵pR⁺`; punkt-róg: `🟪pT″⁺`; krawędzie-fazy: `🟪🔵tz⁺⁺ ffh`,`🟪🔴tx⁺⁺ ffh`,`🟪🟢ty⁺⁺ ffh`;
  ffh2_T_1_a: Symbol("🟪ffh2 T′⁻ faz"), // trójkąt-rogi: `🔴pE⁻`,`🟢pK⁻`,`🔵pR⁻`; punkt-róg: `🟪pT″⁻`; krawędzie-fazy: `🟪🔵tz⁻⁻ ffh`,`🟪🔴tx⁻⁻ ffh`,`🟪🟢ty⁻⁻ ffh`;
  ffh3_U_1_c: Symbol("⬜ffh3 U′⁺ faz"), // trójkąt-rogi: `🔴pF⁺`,`🟢pK⁻`,`🔵pS⁻`; punkt-róg: `⬜pU″⁺`; krawędzie-fazy: `⬜🔵uz⁺⁻ ffh`,`⬜🔴ux⁺⁻ ffh`,`⬜🟢uy⁺⁺ ffh`;
  ffh4_U_1_a: Symbol("⬜ffh4 U′⁻ faz"), // trójkąt-rogi: `🔴pF⁻`,`🟢pK⁺`,`🔵pS⁺`; punkt-róg: `⬜pU″⁻`; krawędzie-fazy: `⬜🔵uz⁻⁺ ffh`,`⬜🔴ux⁻⁺ ffh`,`⬜🟢uy⁻⁻ ffh`;
  ffh5_V_1_c: Symbol("🟫ffh5 V′⁺ faz"), // trójkąt-rogi: `🔴pF⁻`,`🟢pL⁺`,`🔵pR⁻`; punkt-róg: `🟫pV″⁺`; krawędzie-fazy: `🟫🔵vz⁺⁺ ffh`,`🟫🔴vx⁺⁻ ffh`,`🟫🟢vy⁺⁻ ffh`;
  ffh6_V_1_a: Symbol("🟫ffh6 V′⁻ faz"), // trójkąt-rogi: `🔴pF⁺`,`🟢pL⁻`,`🔵pR⁺`; punkt-róg: `🟫pV″⁻`; krawędzie-fazy: `🟫🔵vz⁻⁻ ffh`,`🟫🔴vx⁻⁺ ffh`,`🟫🟢vy⁻⁺ ffh`;
  ffh7_W_1_c: Symbol("🟨ffh7 W′⁺ faz"), // trójkąt-rogi: `🔴pE⁻`,`🟢pL⁻`,`🔵pS⁺`; punkt-róg: `🟨pW″⁺`; krawędzie-fazy: `🟨🔵wz⁺⁻ ffh`,`🟨🔴wx⁺⁺ ffh`,`🟨🟢wy⁺⁻ ffh`;
  ffh8_W_1_a: Symbol("🟨ffh8 W′⁻ faz"), // trójkąt-rogi: `🔴pE⁺`,`🟢pL⁺`,`🔵pS⁻`; punkt-róg: `🟨pW″⁻`; krawędzie-fazy: `🟨🔵wz⁻⁺ ffh`,`🟨🔴wx⁻⁻ ffh`,`🟨🟢wy⁻⁺ ffh`;
  // SYMETRALNE POWIERZCHNIE OGRANICZONE SZEŚCIANEM: fhZ, fhY, fhX (sześcian), foT, foU, foV, foW (ośmiościan i rogi z fazami)
  fhZ_Z_b: Symbol("🔵fhZ Z⁰ hex"), // symetralna `🔵fh1 Z⁺ hex` i `🔵fh2 Z⁻ hex`; kwadrat-rogi: `🔵pR⁻`, `🔵pS⁻`, `🔵pR⁺`, `🔵pS⁺`; punkt-środek: `⚫p0`; krawędzie: `🟢🔴yx⁺`,`🟢🔴yx⁻`,`🔴🟢xy⁺`,`🔴🟢xy⁻`;
  fhY_Y_b: Symbol("🟢fhY Y⁰ hex"), // symetralna `🟢fh3 Y⁺ hex` i `🟢fh4 Y⁻ hex`; kwadrat-rogi: `🟢pK⁻`, `🟢pL⁻`, `🟢pK⁺`, `🟢pL⁺`; punkt-środek: `⚫p0`; krawędzie: `🔵🔴zx⁺`,`🔵🔴zx⁻`,`🔴🔵xz⁺`,`🔴🔵xz⁻`;
  fhX_X_b: Symbol("🔴fhX X⁰ hex"), // symetralna `🔴fh5 X⁺ hex` i `🔴fh6 X⁻ hex`; kwadrat-rogi: `🔴pF⁺`, `🔴pE⁻`, `🔴pF⁻`, `🔴pE⁺`; punkt-środek: `⚫p0`; krawędzie: `🔵🟢zy⁺`,`🔵🟢zy⁻`,`🟢🔵yz⁺`,`🟢🔵yz⁻`;
  foT_T_b: Symbol("🟪foT T⁰ oct"), // symetralna `🟪fo1 T⁺ oct` i `🟪fo2 T⁻ oct` oraz `🟪ffh1 T′⁺ faz` i `🟪ffh2 T′⁻ faz`; sześciokąt-rogi: `🔵pS⁺`, `🟢pL⁻`, `🔴pF⁺`, `🔵pS⁻`, `🟢pL⁺`, `🔴pF⁻`; punkt-środek: `⚫p0`; krawędzie: `🟨🔴wx⁺⁺ ffh`,`🟫🔵vz⁻⁻ ffh`,`⬜🟢uy⁺⁺ ffh`,`🟨🔴wx⁻⁻ ffh`,`🟫🔵vz⁺⁺ ffh`,`⬜🟢uy⁻⁻ ffh`;
  foU_U_b: Symbol("⬜foU U⁰ oct"), // symetralna `⬜fo3 U⁺ oct` i `⬜fo4 U⁻ oct` oraz `⬜ffh3 U′⁺ faz` i `⬜ffh4 U′⁻ faz`; sześciokąt-rogi: `🔵pR⁺`, `🔴pE⁺`, `🟢pL⁺`, `🔵pR⁻`, `🔴pE⁻`, `🟢pL⁻`; punkt-środek: `⚫p0`; krawędzie: `🟪🟢ty⁺⁺ ffh`,`🟨🔵wz⁻⁺ ffh`,`🟫🔴vx⁺⁻ ffh`,`🟪🟢ty⁻⁻ ffh`,`🟨🔵wz⁺⁻ ffh`,`🟫🔴vx⁻⁺ ffh`;
  foV_V_b: Symbol("🟫foV V⁰ oct"), // symetralna `🟫fo5 V⁺ oct` i `🟫fo6 V⁻ oct` oraz `🟫ffh5 V′⁺ faz` i `🟫ffh6 V′⁻ faz`; sześciokąt-rogi: `🔵pS⁻`, `🟢pK⁻`, `🔴pE⁻`, `🔵pS⁺`, `🟢pK⁺`, `🔴pE⁺`; punkt-środek: `⚫p0`; krawędzie: `⬜🔴ux⁺⁻ ffh`,`🟪🔵tz⁻⁻ ffh`,`🟨🟢wy⁺⁻ ffh`,`⬜🔴ux⁻⁺ ffh`,`🟪🔵tz⁺⁺ ffh`,`🟨🟢wy⁻⁺ ffh`;
  foW_W_b: Symbol("🟨foW W⁰ oct"), // symetralna `🟨fo7 W⁺ oct` i `🟨fo8 W⁻ oct` oraz `🟨ffh7 W′⁺ faz` i `🟨ffh8 W′⁻ faz`; sześciokąt-rogi: `🔵pR⁺`, `🟢pK⁺`, `🔴pF⁻`, `🔵pR⁻`, `🟢pK⁻`, `🔴pF⁺`; punkt-środek: `⚫p0`; krawędzie: `🟪🔴tx⁺⁺ ffh`,`⬜🔵uz⁻⁺ ffh`,`🟫🟢vy⁺⁻ ffh`,`🟪🔴tx⁻⁻ ffh`,`⬜🔵uz⁺⁻ ffh`,`🟫🟢vy⁻⁺ ffh`;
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

  pK_c: Symbol("🟢pK⁺"), //dawniej:"🔵pP⁺" // między "🟪pT″⁺" a "⬜pU″⁻"; obok "🔵pZ⁺" i "🔴pX⁺";
  pK_a: Symbol("🟢pK⁻"), //dawniej:"🔵pP⁻" // między "🟪pT″⁻" a "⬜pU″⁺"; obok "🔵pZ⁻" i "🔴pX⁻";
  pF_a: Symbol("🔴pF⁻"), //dawniej:"🔵pQ⁺" // między "🟫pV″⁺" a "⬜pU″⁻"; obok "🔵pZ⁺" i "🟢pY⁻";
  pF_c: Symbol("🔴pF⁺"), //dawniej:"🔵pQ⁻" // między "🟫pV″⁻" a "⬜pU″⁺"; obok "🔵pZ⁻" i "🟢pY⁺";
  pL_a: Symbol("🟢pL⁻"), //dawniej:"🔴pJ⁺" // między "🟫pV″⁻" a "🟨pW″⁺"; obok "🔵pZ⁻" i "🔴pX⁺";
  pL_c: Symbol("🟢pL⁺"), //dawniej:"🔴pJ⁻" // między "🟫pV″⁺" a "🟨pW″⁻"; obok "🔵pZ⁺" i "🔴pX⁻";
  pE_c: Symbol("🔴pE⁺"), //dawniej:"🟢pM⁺" // między "🟪pT″⁺" a "🟨pW″⁻"; obok "🔵pZ⁺" i "🟢pY⁺";
  pE_a: Symbol("🔴pE⁻"), //dawniej:"🟢pM⁻" // między "🟪pT″⁻" a "🟨pW″⁺"; obok "🔵pZ⁻" i "🟢pY⁻";
  pS_c: Symbol("🔵pS⁺"), //dawniej:"🟢pN⁻" // między "⬜pU″⁻" a "🟨pW″⁺"; obok "🟢pY⁻" i "🔴pX⁺";
  pS_a: Symbol("🔵pS⁻"), //dawniej:"🟢pN⁺" // między "⬜pU″⁺" a "🟨pW″⁻"; obok "🟢pY⁺" i "🔴pX⁻";
  pR_c: Symbol("🔵pR⁺"), //dawniej:"🔴pI⁺" // między "🟫pV″⁻" a "🟪pT″⁺"; obok "🟢pY⁺" i "🔴pX⁺";
  pR_a: Symbol("🔵pR⁻"), //dawniej:"🔴pI⁻" // między "🟫pV″⁺" a "🟪pT″⁻"; obok "🟢pY⁻" i "🔴pX⁻";

  pW_c: Symbol("🟨pW⁺"), // środek "🟨fo7 W⁺ oct"; na "🟨w" między "⚫p0" a "🟨pW″⁺" (1/3 drogi);
  pW_a: Symbol("🟨pW⁻"), // środek "🟨fo8 W⁻ oct"; na "🟨w" między "⚫p0" a "🟨pW″⁻" (1/3 drogi);
  pW_1_c: Symbol("🟨pW′⁺"), // środek "🟨ffh7 W′⁺ faz"; na "🟨w" między "🟨pW⁺" a "🟨pW″⁺" (2/3 drogi od "⚫p0");
  pW_1_a: Symbol("🟨pW′⁻"), // środek "🟨ffh8 W′⁻ faz"; na "🟨w" między "🟨pW⁻" a "🟨pW″⁻" (2/3 drogi od "⚫p0");
  pV_c: Symbol("🟫pV⁺"), // środek "🟫fo5 V⁺ oct"; na "🟫v" między "⚫p0" a "🟫pV″⁺" (1/3 drogi);
  pV_a: Symbol("🟫pV⁻"), // środek "🟫fo6 V⁻ oct"; na "🟫v" między "⚫p0" a "🟫pV″⁻" (1/3 drogi);
  pV_1_c: Symbol("🟫pV′⁺"), // środek "🟫ffh5 V′⁺ faz"; na "🟫v" między "🟫pV⁺" a "🟫pV″⁺" (2/3 drogi od "⚫p0");
  pV_1_a: Symbol("🟫pV′⁻"), // środek "🟫ffh6 V′⁻ faz"; na "🟫v" między "🟫pV⁻" a "🟫pV″⁻" (2/3 drogi od "⚫p0");
  pU_c: Symbol("⬜pU⁺"), // środek "⬜fo3 U⁺ oct"; na "⬜u" między "⚫p0" a "⬜pU″⁺" (1/3 drogi);
  pU_a: Symbol("⬜pU⁻"), // środek "⬜fo4 U⁻ oct"; na "⬜u" między "⚫p0" a "⬜pU″⁻" (1/3 drogi);
  pU_1_c: Symbol("⬜pU′⁺"), // środek "⬜ffh3 U′⁺ faz"; na "⬜u" między "⬜pU⁺" a "⬜pU″⁺" (2/3 drogi od "⚫p0");
  pU_1_a: Symbol("⬜pU′⁻"), // środek "⬜ffh4 U′⁻ faz"; na "⬜u" między "⬜pU⁻" a "⬜pU″⁻" (2/3 drogi od "⚫p0");
  pT_c: Symbol("🟪pT⁺"), // środek "🟪fo1 T⁺ oct"; na "🟪t" między "⚫p0" a "🟪pT″⁺" (1/3 drogi);
  pT_a: Symbol("🟪pT⁻"), // środek "🟪fo2 T⁻ oct"; na "🟪t" między "⚫p0" a "🟪pT″⁻" (1/3 drogi);
  pT_1_c: Symbol("🟪pT′⁺"), // środek "🟪ffh1 T′⁺ faz"; na "🟪t" między "🟪pT⁺" a "🟪pT″⁺" (2/3 drogi od "⚫p0");
  pT_1_a: Symbol("🟪pT′⁻"), // środek "🟪ffh2 T′⁻ faz"; na "🟪t" między "🟪pT⁻" a "🟪pT″⁻" (2/3 drogi od "⚫p0");

  // środki krawędzi ośmiościanu: litera = ściana ⁺ ośmiościanu, na której krawędzi leży punkt; ˣ ʸ ᶻ = oś, na której punkt ma 0 (stąd ⁰)
  pW_x_b: Symbol("🟨pWˣ⁰"), // środek krawędzi "🔵pZ⁻"–"🟢pY⁻" ściany "🟨fo7 W⁺ oct"; w połowie drogi od "⚫p0" do "🔴pE⁻";
  pW_y_b: Symbol("🟨pWʸ⁰"), // środek krawędzi "🔵pZ⁻"–"🔴pX⁺" ściany "🟨fo7 W⁺ oct"; w połowie drogi od "⚫p0" do "🟢pL⁻";
  pW_z_b: Symbol("🟨pWᶻ⁰"), // środek krawędzi "🟢pY⁻"–"🔴pX⁺" ściany "🟨fo7 W⁺ oct"; w połowie drogi od "⚫p0" do "🔵pS⁺";
  pV_x_b: Symbol("🟫pVˣ⁰"), // środek krawędzi "🔵pZ⁺"–"🟢pY⁻" ściany "🟫fo5 V⁺ oct"; w połowie drogi od "⚫p0" do "🔴pF⁻";
  pV_y_b: Symbol("🟫pVʸ⁰"), // środek krawędzi "🔵pZ⁺"–"🔴pX⁻" ściany "🟫fo5 V⁺ oct"; w połowie drogi od "⚫p0" do "🟢pL⁺";
  pV_z_b: Symbol("🟫pVᶻ⁰"), // środek krawędzi "🟢pY⁻"–"🔴pX⁻" ściany "🟫fo5 V⁺ oct"; w połowie drogi od "⚫p0" do "🔵pR⁻";
  pU_x_b: Symbol("⬜pUˣ⁰"), // środek krawędzi "🔵pZ⁻"–"🟢pY⁺" ściany "⬜fo3 U⁺ oct"; w połowie drogi od "⚫p0" do "🔴pF⁺";
  pU_y_b: Symbol("⬜pUʸ⁰"), // środek krawędzi "🔵pZ⁻"–"🔴pX⁻" ściany "⬜fo3 U⁺ oct"; w połowie drogi od "⚫p0" do "🟢pK⁻";
  pU_z_b: Symbol("⬜pUᶻ⁰"), // środek krawędzi "🟢pY⁺"–"🔴pX⁻" ściany "⬜fo3 U⁺ oct"; w połowie drogi od "⚫p0" do "🔵pS⁻";
  pT_x_b: Symbol("🟪pTˣ⁰"), // środek krawędzi "🔵pZ⁺"–"🟢pY⁺" ściany "🟪fo1 T⁺ oct"; w połowie drogi od "⚫p0" do "🔴pE⁺";
  pT_y_b: Symbol("🟪pTʸ⁰"), // środek krawędzi "🔵pZ⁺"–"🔴pX⁺" ściany "🟪fo1 T⁺ oct"; w połowie drogi od "⚫p0" do "🟢pK⁺";
  pT_z_b: Symbol("🟪pTᶻ⁰"), // środek krawędzi "🟢pY⁺"–"🔴pX⁺" ściany "🟪fo1 T⁺ oct"; w połowie drogi od "⚫p0" do "🔵pR⁺";

  // środki krawędzi faz: kolor ścianki sześcianu; litera = oś przez punkt i ⚫p0 (🔴 A B C D, 🟢 G H I J, 🔵 M N P Q); ⁺ ⁻ = koniec osi
  pQ_c: Symbol("🔵pQ⁺"), // środek "🟨🔵wz⁺⁻ ffh" (między "🔴pE⁻" a "🟢pL⁻"); faza "🟨ffh7 W′⁺ faz"; ścianka "🔵fh2 Z⁻ hex"; w połowie drogi między "🟨pW″⁺" a "🔵pZ⁻";
  pJ_c: Symbol("🟢pJ⁺"), // środek "🟨🟢wy⁺⁻ ffh" (między "🔴pE⁻" a "🔵pS⁺"); faza "🟨ffh7 W′⁺ faz"; ścianka "🟢fh4 Y⁻ hex"; w połowie drogi między "🟨pW″⁺" a "🟢pY⁻";
  pD_c: Symbol("🔴pD⁺"), // środek "🟨🔴wx⁺⁺ ffh" (między "🟢pL⁻" a "🔵pS⁺"); faza "🟨ffh7 W′⁺ faz"; ścianka "🔴fh5 X⁺ hex"; w połowie drogi między "🟨pW″⁺" a "🔴pX⁺";
  pQ_a: Symbol("🔵pQ⁻"), // środek "🟨🔵wz⁻⁺ ffh" (między "🔴pE⁺" a "🟢pL⁺"); faza "🟨ffh8 W′⁻ faz"; ścianka "🔵fh1 Z⁺ hex"; w połowie drogi między "🟨pW″⁻" a "🔵pZ⁺";
  pJ_a: Symbol("🟢pJ⁻"), // środek "🟨🟢wy⁻⁺ ffh" (między "🔴pE⁺" a "🔵pS⁻"); faza "🟨ffh8 W′⁻ faz"; ścianka "🟢fh3 Y⁺ hex"; w połowie drogi między "🟨pW″⁻" a "🟢pY⁺";
  pD_a: Symbol("🔴pD⁻"), // środek "🟨🔴wx⁻⁻ ffh" (między "🟢pL⁺" a "🔵pS⁻"); faza "🟨ffh8 W′⁻ faz"; ścianka "🔴fh6 X⁻ hex"; w połowie drogi między "🟨pW″⁻" a "🔴pX⁻";
  pP_c: Symbol("🔵pP⁺"), // środek "🟫🔵vz⁺⁺ ffh" (między "🔴pF⁻" a "🟢pL⁺"); faza "🟫ffh5 V′⁺ faz"; ścianka "🔵fh1 Z⁺ hex"; w połowie drogi między "🟫pV″⁺" a "🔵pZ⁺";
  pI_c: Symbol("🟢pI⁺"), // środek "🟫🟢vy⁺⁻ ffh" (między "🔴pF⁻" a "🔵pR⁻"); faza "🟫ffh5 V′⁺ faz"; ścianka "🟢fh4 Y⁻ hex"; w połowie drogi między "🟫pV″⁺" a "🟢pY⁻";
  pC_c: Symbol("🔴pC⁺"), // środek "🟫🔴vx⁺⁻ ffh" (między "🟢pL⁺" a "🔵pR⁻"); faza "🟫ffh5 V′⁺ faz"; ścianka "🔴fh6 X⁻ hex"; w połowie drogi między "🟫pV″⁺" a "🔴pX⁻";
  pP_a: Symbol("🔵pP⁻"), // środek "🟫🔵vz⁻⁻ ffh" (między "🔴pF⁺" a "🟢pL⁻"); faza "🟫ffh6 V′⁻ faz"; ścianka "🔵fh2 Z⁻ hex"; w połowie drogi między "🟫pV″⁻" a "🔵pZ⁻";
  pI_a: Symbol("🟢pI⁻"), // środek "🟫🟢vy⁻⁺ ffh" (między "🔴pF⁺" a "🔵pR⁺"); faza "🟫ffh6 V′⁻ faz"; ścianka "🟢fh3 Y⁺ hex"; w połowie drogi między "🟫pV″⁻" a "🟢pY⁺";
  pC_a: Symbol("🔴pC⁻"), // środek "🟫🔴vx⁻⁺ ffh" (między "🟢pL⁻" a "🔵pR⁺"); faza "🟫ffh6 V′⁻ faz"; ścianka "🔴fh5 X⁺ hex"; w połowie drogi między "🟫pV″⁻" a "🔴pX⁺";
  pN_c: Symbol("🔵pN⁺"), // środek "⬜🔵uz⁺⁻ ffh" (między "🔴pF⁺" a "🟢pK⁻"); faza "⬜ffh3 U′⁺ faz"; ścianka "🔵fh2 Z⁻ hex"; w połowie drogi między "⬜pU″⁺" a "🔵pZ⁻";
  pH_c: Symbol("🟢pH⁺"), // środek "⬜🟢uy⁺⁺ ffh" (między "🔴pF⁺" a "🔵pS⁻"); faza "⬜ffh3 U′⁺ faz"; ścianka "🟢fh3 Y⁺ hex"; w połowie drogi między "⬜pU″⁺" a "🟢pY⁺";
  pB_c: Symbol("🔴pB⁺"), // środek "⬜🔴ux⁺⁻ ffh" (między "🟢pK⁻" a "🔵pS⁻"); faza "⬜ffh3 U′⁺ faz"; ścianka "🔴fh6 X⁻ hex"; w połowie drogi między "⬜pU″⁺" a "🔴pX⁻";
  pN_a: Symbol("🔵pN⁻"), // środek "⬜🔵uz⁻⁺ ffh" (między "🔴pF⁻" a "🟢pK⁺"); faza "⬜ffh4 U′⁻ faz"; ścianka "🔵fh1 Z⁺ hex"; w połowie drogi między "⬜pU″⁻" a "🔵pZ⁺";
  pH_a: Symbol("🟢pH⁻"), // środek "⬜🟢uy⁻⁻ ffh" (między "🔴pF⁻" a "🔵pS⁺"); faza "⬜ffh4 U′⁻ faz"; ścianka "🟢fh4 Y⁻ hex"; w połowie drogi między "⬜pU″⁻" a "🟢pY⁻";
  pB_a: Symbol("🔴pB⁻"), // środek "⬜🔴ux⁻⁺ ffh" (między "🟢pK⁺" a "🔵pS⁺"); faza "⬜ffh4 U′⁻ faz"; ścianka "🔴fh5 X⁺ hex"; w połowie drogi między "⬜pU″⁻" a "🔴pX⁺";
  pM_c: Symbol("🔵pM⁺"), // środek "🟪🔵tz⁺⁺ ffh" (między "🔴pE⁺" a "🟢pK⁺"); faza "🟪ffh1 T′⁺ faz"; ścianka "🔵fh1 Z⁺ hex"; w połowie drogi między "🟪pT″⁺" a "🔵pZ⁺";
  pG_c: Symbol("🟢pG⁺"), // środek "🟪🟢ty⁺⁺ ffh" (między "🔴pE⁺" a "🔵pR⁺"); faza "🟪ffh1 T′⁺ faz"; ścianka "🟢fh3 Y⁺ hex"; w połowie drogi między "🟪pT″⁺" a "🟢pY⁺";
  pA_c: Symbol("🔴pA⁺"), // środek "🟪🔴tx⁺⁺ ffh" (między "🟢pK⁺" a "🔵pR⁺"); faza "🟪ffh1 T′⁺ faz"; ścianka "🔴fh5 X⁺ hex"; w połowie drogi między "🟪pT″⁺" a "🔴pX⁺";
  pM_a: Symbol("🔵pM⁻"), // środek "🟪🔵tz⁻⁻ ffh" (między "🔴pE⁻" a "🟢pK⁻"); faza "🟪ffh2 T′⁻ faz"; ścianka "🔵fh2 Z⁻ hex"; w połowie drogi między "🟪pT″⁻" a "🔵pZ⁻";
  pG_a: Symbol("🟢pG⁻"), // środek "🟪🟢ty⁻⁻ ffh" (między "🔴pE⁻" a "🔵pR⁻"); faza "🟪ffh2 T′⁻ faz"; ścianka "🟢fh4 Y⁻ hex"; w połowie drogi między "🟪pT″⁻" a "🟢pY⁻";
  pA_a: Symbol("🔴pA⁻"), // środek "🟪🔴tx⁻⁻ ffh" (między "🟢pK⁻" a "🔵pR⁻"); faza "🟪ffh2 T′⁻ faz"; ścianka "🔴fh6 X⁻ hex"; w połowie drogi między "🟪pT″⁻" a "🔴pX⁻";

  // odcinki
  z: Symbol("🔵z"),
  y: Symbol("🟢y"),
  x: Symbol("🔴x"),
  w: Symbol("🟨w"),
  v: Symbol("🟫v"),
  u: Symbol("⬜u"),
  t: Symbol("🟪t"),
  // osie przez ⚫p0: środki krawędzi faz (🔴 a b c d, 🟢 g h i j, 🔵 m n p q) i środki krawędzi sześcianu (🔴 e f, 🟢 k l, 🔵 r s)
  a: Symbol("🔴a"), // oś przez "🔴pA⁻", "⚫p0", "🔴pA⁺";
  b: Symbol("🔴b"), // oś przez "🔴pB⁻", "⚫p0", "🔴pB⁺";
  c: Symbol("🔴c"), // oś przez "🔴pC⁻", "⚫p0", "🔴pC⁺";
  d: Symbol("🔴d"), // oś przez "🔴pD⁻", "⚫p0", "🔴pD⁺";
  e: Symbol("🔴e"), // oś przez "🔴pE⁻", "⚫p0", "🔴pE⁺";
  f: Symbol("🔴f"), // oś przez "🔴pF⁻", "⚫p0", "🔴pF⁺";
  g: Symbol("🟢g"), // oś przez "🟢pG⁻", "⚫p0", "🟢pG⁺";
  h: Symbol("🟢h"), // oś przez "🟢pH⁻", "⚫p0", "🟢pH⁺";
  i: Symbol("🟢i"), // oś przez "🟢pI⁻", "⚫p0", "🟢pI⁺";
  j: Symbol("🟢j"), // oś przez "🟢pJ⁻", "⚫p0", "🟢pJ⁺";
  k: Symbol("🟢k"), // oś przez "🟢pK⁻", "⚫p0", "🟢pK⁺";
  l: Symbol("🟢l"), // oś przez "🟢pL⁻", "⚫p0", "🟢pL⁺";
  m: Symbol("🔵m"), // oś przez "🔵pM⁻", "⚫p0", "🔵pM⁺";
  n: Symbol("🔵n"), // oś przez "🔵pN⁻", "⚫p0", "🔵pN⁺";
  p: Symbol("🔵p"), // oś przez "🔵pP⁻", "⚫p0", "🔵pP⁺";
  q: Symbol("🔵q"), // oś przez "🔵pQ⁻", "⚫p0", "🔵pQ⁺";
  r: Symbol("🔵r"), // oś przez "🔵pR⁻", "⚫p0", "🔵pR⁺";
  s: Symbol("🔵s"), // oś przez "🔵pS⁻", "⚫p0", "🔵pS⁺";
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

  wzy_acc_oct: Symbol("🟨🔵🟢wzy⁻⁺⁺ oct"),
  vzy_cca_oct: Symbol("🟫🔵🟢vzy⁺⁺⁻ oct"),
  vzy_aac_oct: Symbol("🟫🔵🟢vzy⁻⁻⁺ oct"),
  wzy_caa_oct: Symbol("🟨🔵🟢wzy⁺⁻⁻ oct"),
  tyx_ccc_oct: Symbol("🟪🟢🔴tyx⁺⁺⁺ oct"),
  wyx_aca_oct: Symbol("🟨🟢🔴wyx⁻⁺⁻ oct"),
  uyx_aac_oct: Symbol("⬜🟢🔴uyx⁻⁻⁺ oct"),
  vyx_caa_oct: Symbol("🟫🟢🔴vyx⁺⁻⁻ oct"),
  uxz_acc_oct: Symbol("⬜🔴🔵uxz⁻⁺⁺ oct"),
  wxz_aac_oct: Symbol("🟨🔴🔵wxz⁻⁻⁺ oct"),
  wxz_cca_oct: Symbol("🟨🔴🔵wxz⁺⁺⁻ oct"),
  uxz_caa_oct: Symbol("⬜🔴🔵uxz⁺⁻⁻ oct"),

  tzy_ccc_oct: Symbol("🟪🔵🟢tzy⁺⁺⁺ oct"),
  uzy_aca_oct: Symbol("⬜🔵🟢uzy⁻⁺⁻ oct"),
  uzy_cac_oct: Symbol("⬜🔵🟢uzy⁺⁻⁺ oct"),
  tzy_aaa_oct: Symbol("🟪🔵🟢tzy⁻⁻⁻ oct"),
  vyx_acc_oct: Symbol("🟫🟢🔴vyx⁻⁺⁺ oct"),
  uyx_cca_oct: Symbol("⬜🟢🔴uyx⁺⁺⁻ oct"),
  wyx_cac_oct: Symbol("🟨🟢🔴wyx⁺⁻⁺ oct"),
  tyx_aaa_oct: Symbol("🟪🟢🔴tyx⁻⁻⁻ oct"),
  txz_ccc_oct: Symbol("🟪🔴🔵txz⁺⁺⁺ oct"),
  vxz_cac_oct: Symbol("🟫🔴🔵vxz⁺⁻⁺ oct"),
  vxz_aca_oct: Symbol("🟫🔴🔵vxz⁻⁺⁻ oct"),
  txz_aaa_oct: Symbol("🟪🔴🔵txz⁻⁻⁻ oct"),

  wyz_acc_oct_rev: Symbol("🟨🟢🔵wyz⁻⁺⁺ oct"),
  vyz_cac_oct_rev: Symbol("🟫🟢🔵vyz⁺⁻⁺ oct"),
  vyz_aca_oct_rev: Symbol("🟫🟢🔵vyz⁻⁺⁻ oct"),
  wyz_caa_oct_rev: Symbol("🟨🟢🔵wyz⁺⁻⁻ oct"),
  txy_ccc_oct_rev: Symbol("🟪🔴🟢txy⁺⁺⁺ oct"),
  wxy_aac_oct_rev: Symbol("🟨🔴🟢wxy⁻⁻⁺ oct"),
  uxy_aca_oct_rev: Symbol("⬜🔴🟢uxy⁻⁺⁻ oct"),
  vxy_caa_oct_rev: Symbol("🟫🔴🟢vxy⁺⁻⁻ oct"),
  uzx_acc_oct_rev: Symbol("⬜🔵🔴uzx⁻⁺⁺ oct"),
  wzx_aca_oct_rev: Symbol("🟨🔵🔴wzx⁻⁺⁻ oct"),
  wzx_cac_oct_rev: Symbol("🟨🔵🔴wzx⁺⁻⁺ oct"),
  uzx_caa_oct_rev: Symbol("⬜🔵🔴uzx⁺⁻⁻ oct"),

  tyz_ccc_oct_rev: Symbol("🟪🟢🔵tyz⁺⁺⁺ oct"),
  uyz_aac_oct_rev: Symbol("⬜🟢🔵uyz⁻⁻⁺ oct"),
  uyz_cca_oct_rev: Symbol("⬜🟢🔵uyz⁺⁺⁻ oct"),
  tyz_aaa_oct_rev: Symbol("🟪🟢🔵tyz⁻⁻⁻ oct"),
  vxy_acc_oct_rev: Symbol("🟫🔴🟢vxy⁻⁺⁺ oct"),
  uxy_cac_oct_rev: Symbol("⬜🔴🟢uxy⁺⁻⁺ oct"),
  wxy_cca_oct_rev: Symbol("🟨🔴🟢wxy⁺⁺⁻ oct"),
  txy_aaa_oct_rev: Symbol("🟪🔴🟢txy⁻⁻⁻ oct"),
  tzx_ccc_oct_rev: Symbol("🟪🔵🔴tzx⁺⁺⁺ oct"),
  vzx_cca_oct_rev: Symbol("🟫🔵🔴vzx⁺⁺⁻ oct"),
  vzx_aac_oct_rev: Symbol("🟫🔵🔴vzx⁻⁻⁺ oct"),
  tzx_aaa_oct_rev: Symbol("🟪🔵🔴tzx⁻⁻⁻ oct"),

  tz_cc_ffh: Symbol("🟪🔵tz⁺⁺ ffh"),
  tx_cc_ffh: Symbol("🟪🔴tx⁺⁺ ffh"),
  ty_cc_ffh: Symbol("🟪🟢ty⁺⁺ ffh"),
  tz_aa_ffh: Symbol("🟪🔵tz⁻⁻ ffh"),
  tx_aa_ffh: Symbol("🟪🔴tx⁻⁻ ffh"),
  ty_aa_ffh: Symbol("🟪🟢ty⁻⁻ ffh"),
  uz_ca_ffh: Symbol("⬜🔵uz⁺⁻ ffh"),
  ux_ca_ffh: Symbol("⬜🔴ux⁺⁻ ffh"),
  uy_cc_ffh: Symbol("⬜🟢uy⁺⁺ ffh"),
  uz_ac_ffh: Symbol("⬜🔵uz⁻⁺ ffh"),
  ux_ac_ffh: Symbol("⬜🔴ux⁻⁺ ffh"),
  uy_aa_ffh: Symbol("⬜🟢uy⁻⁻ ffh"),
  vz_cc_ffh: Symbol("🟫🔵vz⁺⁺ ffh"),
  vx_ca_ffh: Symbol("🟫🔴vx⁺⁻ ffh"),
  vy_ca_ffh: Symbol("🟫🟢vy⁺⁻ ffh"),
  vz_aa_ffh: Symbol("🟫🔵vz⁻⁻ ffh"),
  vx_ac_ffh: Symbol("🟫🔴vx⁻⁺ ffh"),
  vy_ac_ffh: Symbol("🟫🟢vy⁻⁺ ffh"),
  wz_ca_ffh: Symbol("🟨🔵wz⁺⁻ ffh"),
  wx_cc_ffh: Symbol("🟨🔴wx⁺⁺ ffh"),
  wy_ca_ffh: Symbol("🟨🟢wy⁺⁻ ffh"),
  wz_ac_ffh: Symbol("🟨🔵wz⁻⁺ ffh"),
  wx_aa_ffh: Symbol("🟨🔴wx⁻⁻ ffh"),
  wy_ac_ffh: Symbol("🟨🟢wy⁻⁺ ffh"),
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
  [[λ , -λ, -λ], K.pW_2_c], //Symbol("🟨pW″⁺"),
  [[-λ, λ , λ ], K.pW_2_a], //Symbol("🟨pW″⁻"),
  [[-λ, -λ, λ ], K.pV_2_c], //Symbol("🟫pV″⁺"),
  [[λ , λ , -λ], K.pV_2_a], //Symbol("🟫pV″⁻"),
  [[-λ, λ , -λ], K.pU_2_c], //Symbol("⬜pU″⁺"),
  [[λ , -λ, λ ], K.pU_2_a], //Symbol("⬜pU″⁻"),
  [[λ , λ , λ ], K.pT_2_c], //Symbol("🟪pT″⁺"),
  [[-λ, -λ, -λ], K.pT_2_a], //Symbol("🟪pT″⁻"),
  [[0 , λ , λ ], K.pE_c], //Symbol("🔴pE⁺"),
  [[0 , -λ, -λ], K.pE_a], //Symbol("🔴pE⁻"),
  [[0 , λ , -λ], K.pF_c], //Symbol("🔴pF⁺"),
  [[0 , -λ, λ ], K.pF_a], //Symbol("🔴pF⁻"),
  [[λ , 0 , λ ], K.pK_c], //Symbol("🟢pK⁺"),
  [[-λ, 0 , -λ], K.pK_a], //Symbol("🟢pK⁻"),
  [[-λ, 0 , λ ], K.pL_c], //Symbol("🟢pL⁺"),
  [[λ , 0 , -λ], K.pL_a], //Symbol("🟢pL⁻"),
  [[λ , λ , 0 ], K.pR_c], //Symbol("🔵pR⁺"),
  [[-λ, -λ, 0 ], K.pR_a], //Symbol("🔵pR⁻"),
  [[λ, -λ, 0], K.pS_c], //Symbol("🔵pS⁺"),
  [[-λ, λ , 0 ], K.pS_a], //Symbol("🔵pS⁻"),
  [[`${λ}/3`   , `-${λ}/3`  , `-${λ}/3`  ], K.pW_c], //Symbol("🟨pW⁺"),
  [[`-${λ}/3`  , `${λ}/3`   , `${λ}/3`   ], K.pW_a], //Symbol("🟨pW⁻"),
  [[`${2*λ}/3` , `-${2*λ}/3`, `-${2*λ}/3`], K.pW_1_c], //Symbol("🟨pW′⁺"),
  [[`-${2*λ}/3`, `${2*λ}/3` , `${2*λ}/3` ], K.pW_1_a], //Symbol("🟨pW′⁻"),
  [[`-${λ}/3`  , `-${λ}/3`  , `${λ}/3`   ], K.pV_c], //Symbol("🟫pV⁺"),
  [[`${λ}/3`   , `${λ}/3`   , `-${λ}/3`  ], K.pV_a], //Symbol("🟫pV⁻"),
  [[`-${2*λ}/3`, `-${2*λ}/3`, `${2*λ}/3` ], K.pV_1_c], //Symbol("🟫pV′⁺"),
  [[`${2*λ}/3` , `${2*λ}/3` , `-${2*λ}/3`], K.pV_1_a], //Symbol("🟫pV′⁻"),
  [[`-${λ}/3`  , `${λ}/3`   , `-${λ}/3`  ], K.pU_c], //Symbol("⬜pU⁺"),
  [[`${λ}/3`   , `-${λ}/3`  , `${λ}/3`   ], K.pU_a], //Symbol("⬜pU⁻"),
  [[`-${2*λ}/3`, `${2*λ}/3` , `-${2*λ}/3`], K.pU_1_c], //Symbol("⬜pU′⁺"),
  [[`${2*λ}/3` , `-${2*λ}/3`, `${2*λ}/3` ], K.pU_1_a], //Symbol("⬜pU′⁻"),
  [[`${λ}/3`   , `${λ}/3`   , `${λ}/3`   ], K.pT_c], //Symbol("🟪pT⁺"),
  [[`-${λ}/3`  , `-${λ}/3`  , `-${λ}/3`  ], K.pT_a], //Symbol("🟪pT⁻"),
  [[`${2*λ}/3` , `${2*λ}/3` , `${2*λ}/3` ], K.pT_1_c], //Symbol("🟪pT′⁺"),
  [[`-${2*λ}/3`, `-${2*λ}/3`, `-${2*λ}/3`], K.pT_1_a], //Symbol("🟪pT′⁻"),
  [[0         , `-${λ}/2` , `-${λ}/2` ], K.pW_x_b], //Symbol("🟨pWˣ⁰"),
  [[`${λ}/2`  , 0         , `-${λ}/2` ], K.pW_y_b], //Symbol("🟨pWʸ⁰"),
  [[`${λ}/2`  , `-${λ}/2` , 0         ], K.pW_z_b], //Symbol("🟨pWᶻ⁰"),
  [[0         , `-${λ}/2` , `${λ}/2`  ], K.pV_x_b], //Symbol("🟫pVˣ⁰"),
  [[`-${λ}/2` , 0         , `${λ}/2`  ], K.pV_y_b], //Symbol("🟫pVʸ⁰"),
  [[`-${λ}/2` , `-${λ}/2` , 0         ], K.pV_z_b], //Symbol("🟫pVᶻ⁰"),
  [[0         , `${λ}/2`  , `-${λ}/2` ], K.pU_x_b], //Symbol("⬜pUˣ⁰"),
  [[`-${λ}/2` , 0         , `-${λ}/2` ], K.pU_y_b], //Symbol("⬜pUʸ⁰"),
  [[`-${λ}/2` , `${λ}/2`  , 0         ], K.pU_z_b], //Symbol("⬜pUᶻ⁰"),
  [[0         , `${λ}/2`  , `${λ}/2`  ], K.pT_x_b], //Symbol("🟪pTˣ⁰"),
  [[`${λ}/2`  , 0         , `${λ}/2`  ], K.pT_y_b], //Symbol("🟪pTʸ⁰"),
  [[`${λ}/2`  , `${λ}/2`  , 0         ], K.pT_z_b], //Symbol("🟪pTᶻ⁰"),
  [[`${λ}/2`  , `-${λ}/2` , -λ        ], K.pQ_c], //Symbol("🔵pQ⁺"),
  [[`${λ}/2`  , -λ        , `-${λ}/2` ], K.pJ_c], //Symbol("🟢pJ⁺"),
  [[λ         , `-${λ}/2` , `-${λ}/2` ], K.pD_c], //Symbol("🔴pD⁺"),
  [[`-${λ}/2` , `${λ}/2`  , λ         ], K.pQ_a], //Symbol("🔵pQ⁻"),
  [[`-${λ}/2` , λ         , `${λ}/2`  ], K.pJ_a], //Symbol("🟢pJ⁻"),
  [[-λ        , `${λ}/2`  , `${λ}/2`  ], K.pD_a], //Symbol("🔴pD⁻"),
  [[`-${λ}/2` , `-${λ}/2` , λ         ], K.pP_c], //Symbol("🔵pP⁺"),
  [[`-${λ}/2` , -λ        , `${λ}/2`  ], K.pI_c], //Symbol("🟢pI⁺"),
  [[-λ        , `-${λ}/2` , `${λ}/2`  ], K.pC_c], //Symbol("🔴pC⁺"),
  [[`${λ}/2`  , `${λ}/2`  , -λ        ], K.pP_a], //Symbol("🔵pP⁻"),
  [[`${λ}/2`  , λ         , `-${λ}/2` ], K.pI_a], //Symbol("🟢pI⁻"),
  [[λ         , `${λ}/2`  , `-${λ}/2` ], K.pC_a], //Symbol("🔴pC⁻"),
  [[`-${λ}/2` , `${λ}/2`  , -λ        ], K.pN_c], //Symbol("🔵pN⁺"),
  [[`-${λ}/2` , λ         , `-${λ}/2` ], K.pH_c], //Symbol("🟢pH⁺"),
  [[-λ        , `${λ}/2`  , `-${λ}/2` ], K.pB_c], //Symbol("🔴pB⁺"),
  [[`${λ}/2`  , `-${λ}/2` , λ         ], K.pN_a], //Symbol("🔵pN⁻"),
  [[`${λ}/2`  , -λ        , `${λ}/2`  ], K.pH_a], //Symbol("🟢pH⁻"),
  [[λ         , `-${λ}/2` , `${λ}/2`  ], K.pB_a], //Symbol("🔴pB⁻"),
  [[`${λ}/2`  , `${λ}/2`  , λ         ], K.pM_c], //Symbol("🔵pM⁺"),
  [[`${λ}/2`  , λ         , `${λ}/2`  ], K.pG_c], //Symbol("🟢pG⁺"),
  [[λ         , `${λ}/2`  , `${λ}/2`  ], K.pA_c], //Symbol("🔴pA⁺"),
  [[`-${λ}/2` , `-${λ}/2` , -λ        ], K.pM_a], //Symbol("🔵pM⁻"),
  [[`-${λ}/2` , -λ        , `-${λ}/2` ], K.pG_a], //Symbol("🟢pG⁻"),
  [[-λ        , `-${λ}/2` , `-${λ}/2` ], K.pA_a], //Symbol("🔴pA⁻"),
], SKALA);
points.addKeys(() => [[0, K.p0]]); // ⚫p0 (to samo: [[0, 0, 0], K.p0])
// [początek, koniec, dzielniki?, klucz?]; więcej zmiennych — więcej parametrów:
// deno-fmt-ignore
segments.add((λ: number) => [
  [[0, 0, -λ], [0, 0, λ], [4, 6], K.z], //Symbol("🔵z"),
  [[0, -λ, 0], [0, λ, 0], [4, 6], K.y], //Symbol("🟢y"),
  [[-λ, 0, 0], [λ, 0, 0], [4, 6], K.x], //Symbol("🔴x"),

  [[-λ,  λ,  λ], [ λ, -λ, -λ], [4, 6], K.w], //Symbol("🟨w"),
  [[ λ,  λ, -λ], [-λ, -λ,  λ], [4, 6], K.v], //Symbol("🟫v"),
  [[ λ, -λ,  λ], [-λ,  λ, -λ], [4, 6], K.u], //Symbol("⬜u"),
  [[-λ, -λ, -λ], [ λ,  λ,  λ], [4, 6], K.t], //Symbol("🟪t"),

  [[-λ       , `-${λ}/2`, `-${λ}/2`], [λ        , `${λ}/2` , `${λ}/2` ], [4, 6], K.a], //Symbol("🔴a"),
  [[λ        , `-${λ}/2`, `${λ}/2` ], [-λ       , `${λ}/2` , `-${λ}/2`], [4, 6], K.b], //Symbol("🔴b"),
  [[λ        , `${λ}/2` , `-${λ}/2`], [-λ       , `-${λ}/2`, `${λ}/2` ], [4, 6], K.c], //Symbol("🔴c"),
  [[-λ       , `${λ}/2` , `${λ}/2` ], [λ        , `-${λ}/2`, `-${λ}/2`], [4, 6], K.d], //Symbol("🔴d"),
  [[0        , -λ       , -λ       ], [0        , λ        , λ        ], [4, 6], K.e], //Symbol("🔴e"),
  [[0        , -λ       , λ        ], [0        , λ        , -λ       ], [4, 6], K.f], //Symbol("🔴f"),
  [[`-${λ}/2`, -λ       , `-${λ}/2`], [`${λ}/2` , λ        , `${λ}/2` ], [4, 6], K.g], //Symbol("🟢g"),
  [[`${λ}/2` , -λ       , `${λ}/2` ], [`-${λ}/2`, λ        , `-${λ}/2`], [4, 6], K.h], //Symbol("🟢h"),
  [[`${λ}/2` , λ        , `-${λ}/2`], [`-${λ}/2`, -λ       , `${λ}/2` ], [4, 6], K.i], //Symbol("🟢i"),
  [[`-${λ}/2`, λ        , `${λ}/2` ], [`${λ}/2` , -λ       , `-${λ}/2`], [4, 6], K.j], //Symbol("🟢j"),
  [[-λ       , 0        , -λ       ], [λ        , 0        , λ        ], [4, 6], K.k], //Symbol("🟢k"),
  [[λ        , 0        , -λ       ], [-λ       , 0        , λ        ], [4, 6], K.l], //Symbol("🟢l"),
  [[`-${λ}/2`, `-${λ}/2`, -λ       ], [`${λ}/2` , `${λ}/2` , λ        ], [4, 6], K.m], //Symbol("🔵m"),
  [[`${λ}/2` , `-${λ}/2`, λ        ], [`-${λ}/2`, `${λ}/2` , -λ       ], [4, 6], K.n], //Symbol("🔵n"),
  [[`${λ}/2` , `${λ}/2` , -λ       ], [`-${λ}/2`, `-${λ}/2`, λ        ], [4, 6], K.p], //Symbol("🔵p"),
  [[`-${λ}/2`, `${λ}/2` , λ        ], [`${λ}/2` , `-${λ}/2`, -λ       ], [4, 6], K.q], //Symbol("🔵q"),
  [[-λ       , -λ       , 0        ], [λ        , λ        , 0        ], [4, 6], K.r], //Symbol("🔵r"),
  [[-λ       , λ        , 0        ], [λ        , -λ       , 0        ], [4, 6], K.s], //Symbol("🔵s"),

  [[ λ, -λ, -λ], [ λ, -λ, λ], [4, 6], K.zw_hex], //Symbol("🔵🟨zw hex"),
  [[-λ, -λ, -λ], [-λ, -λ, λ], [4, 6], K.zv_hex], //Symbol("🔵🟫zv hex"),
  [[-λ,  λ, -λ], [-λ,  λ, λ], [4, 6], K.zu_hex], //Symbol("🔵⬜zu hex"),
  [[ λ,  λ, -λ], [ λ,  λ, λ], [4, 6], K.zt_hex], //Symbol("🔵🟪zt hex"),
  [[ λ, -λ, -λ], [ λ, λ, -λ], [4, 6], K.yw_hex], //Symbol("🟢🟨yw hex"),
  [[-λ, -λ,  λ], [-λ, λ,  λ], [4, 6], K.yv_hex], //Symbol("🟢🟫yv hex"),
  [[-λ, -λ, -λ], [-λ, λ, -λ], [4, 6], K.yu_hex], //Symbol("🟢⬜yu hex"),
  [[ λ, -λ,  λ], [ λ, λ,  λ], [4, 6], K.yt_hex], //Symbol("🟢🟪yt hex"),
  [[-λ, -λ, -λ], [λ, -λ, -λ], [4, 6], K.xw_hex], //Symbol("🔴🟨xw hex"),
  [[-λ, -λ,  λ], [λ, -λ,  λ], [4, 6], K.xv_hex], //Symbol("🔴🟫xv hex"),
  [[-λ,  λ, -λ], [λ,  λ, -λ], [4, 6], K.xu_hex], //Symbol("🔴⬜xu hex"),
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

  [[ λ, -λ, -λ], [-λ,  λ, -λ], [4, 6], [K.wz_a, K.uz_a_rev] ], //Symbol("🟨🔵wz⁻"), Symbol("⬜🔵uz⁻"), //🟨⬜
  [[-λ, -λ, -λ], [ λ,  λ, -λ], [4, 6], [K.vz_a, K.tz_a_rev] ], //Symbol("🟫🔵vz⁻"), Symbol("🟪🔵tz⁻"), //🟫🟪
  [[-λ,  λ,  λ], [ λ, -λ,  λ], [4, 6], [K.uz_c, K.wz_c_rev] ], //Symbol("⬜🔵uz⁺"), Symbol("🟨🔵wz⁺"), //⬜🟨
  [[ λ,  λ,  λ], [-λ, -λ,  λ], [4, 6], [K.tz_c, K.vz_c_rev] ], //Symbol("🟪🔵tz⁺"), Symbol("🟫🔵vz⁺"), //🟪🟫
  
  [[ λ, -λ, -λ], [-λ, -λ,  λ], [4, 6], [K.wy_a, K.vy_a_rev] ], //Symbol("🟨🟢wy⁻"), Symbol("🟫🟢vy⁻"), //🟨🟫
  [[-λ,  λ,  λ], [ λ,  λ, -λ], [4, 6], [K.vy_c, K.wy_c_rev] ], //Symbol("🟫🟢vy⁺"), Symbol("🟨🟢wy⁺"), //🟫🟨
  [[-λ, -λ, -λ], [ λ, -λ,  λ], [4, 6], [K.uy_a, K.ty_a_rev] ], //Symbol("⬜🟢uy⁻"), Symbol("🟪🟢ty⁻"), //⬜🟪
  [[ λ,  λ,  λ], [-λ,  λ, -λ], [4, 6], [K.ty_c, K.uy_c_rev] ], //Symbol("🟪🟢ty⁺"), Symbol("⬜🟢uy⁺"), //🟪⬜
  
  [[-λ, -λ, -λ], [-λ,  λ,  λ], [4, 6], [K.wx_a, K.tx_a_rev] ], //Symbol("🟨🔴wx⁻"), Symbol("🟪🔴tx⁻"), //🟨🟪
  [[-λ, -λ,  λ], [-λ,  λ, -λ], [4, 6], [K.vx_a, K.ux_a_rev] ], //Symbol("🟫🔴vx⁻"), Symbol("⬜🔴ux⁻"), //🟫⬜
  [[ λ,  λ, -λ], [ λ, -λ,  λ], [4, 6], [K.ux_c, K.vx_c_rev] ], //Symbol("⬜🔴ux⁺"), Symbol("🟫🔴vx⁺"), //⬜🟫
  [[ λ,  λ,  λ], [ λ, -λ, -λ], [4, 6], [K.tx_c, K.wx_c_rev] ], //Symbol("🟪🔴tx⁺"), Symbol("🟨🔴wx⁺"), //🟪🟨

  [[ 0,  0,  λ], [ 0,  λ,  0], [4, 6], [K.wzy_acc_oct, K.tzy_ccc_oct, K.wyz_acc_oct_rev, K.tyz_ccc_oct_rev] ], //Symbol("🟨🔵🟢wzy⁻⁺⁺ oct"), Symbol("🟪🔵🟢tzy⁺⁺⁺ oct"), Symbol("🟨🟢🔵wyz⁻⁺⁺ oct"), Symbol("🟪🟢🔵tyz⁺⁺⁺ oct"),
  [[ 0,  0,  λ], [ 0, -λ,  0], [4, 6], [K.vzy_cca_oct, K.uzy_aca_oct, K.vyz_cac_oct_rev, K.uyz_aac_oct_rev] ], //Symbol("🟫🔵🟢vzy⁺⁺⁻ oct"), Symbol("⬜🔵🟢uzy⁻⁺⁻ oct"), Symbol("🟫🟢🔵vyz⁺⁻⁺ oct"), Symbol("⬜🟢🔵uyz⁻⁻⁺ oct"),
  [[ 0,  0, -λ], [ 0,  λ,  0], [4, 6], [K.vzy_aac_oct, K.uzy_cac_oct, K.vyz_aca_oct_rev, K.uyz_cca_oct_rev] ], //Symbol("🟫🔵🟢vzy⁻⁻⁺ oct"), Symbol("⬜🔵🟢uzy⁺⁻⁺ oct"), Symbol("🟫🟢🔵vyz⁻⁺⁻ oct"), Symbol("⬜🟢🔵uyz⁺⁺⁻ oct"),
  [[ 0,  0, -λ], [ 0, -λ,  0], [4, 6], [K.wzy_caa_oct, K.tzy_aaa_oct, K.wyz_caa_oct_rev, K.tyz_aaa_oct_rev] ], //Symbol("🟨🔵🟢wzy⁺⁻⁻ oct"), Symbol("🟪🔵🟢tzy⁻⁻⁻ oct"), Symbol("🟨🟢🔵wyz⁺⁻⁻ oct"), Symbol("🟪🟢🔵tyz⁻⁻⁻ oct"),
  [[ 0,  λ,  0], [ λ,  0,  0], [4, 6], [K.tyx_ccc_oct, K.vyx_acc_oct, K.txy_ccc_oct_rev, K.vxy_acc_oct_rev] ], //Symbol("🟪🟢🔴tyx⁺⁺⁺ oct"), Symbol("🟫🟢🔴vyx⁻⁺⁺ oct"), Symbol("🟪🔴🟢txy⁺⁺⁺ oct"), Symbol("🟫🔴🟢vxy⁻⁺⁺ oct"),
  [[ 0,  λ,  0], [-λ,  0,  0], [4, 6], [K.wyx_aca_oct, K.uyx_cca_oct, K.wxy_aac_oct_rev, K.uxy_cac_oct_rev] ], //Symbol("🟨🟢🔴wyx⁻⁺⁻ oct"), Symbol("⬜🟢🔴uyx⁺⁺⁻ oct"), Symbol("🟨🔴🟢wxy⁻⁻⁺ oct"), Symbol("⬜🔴🟢uxy⁺⁻⁺ oct"),
  [[ 0, -λ,  0], [ λ,  0,  0], [4, 6], [K.uyx_aac_oct, K.wyx_cac_oct, K.uxy_aca_oct_rev, K.wxy_cca_oct_rev] ], //Symbol("⬜🟢🔴uyx⁻⁻⁺ oct"), Symbol("🟨🟢🔴wyx⁺⁻⁺ oct"), Symbol("⬜🔴🟢uxy⁻⁺⁻ oct"), Symbol("🟨🔴🟢wxy⁺⁺⁻ oct"),
  [[ 0, -λ,  0], [-λ,  0,  0], [4, 6], [K.vyx_caa_oct, K.tyx_aaa_oct, K.vxy_caa_oct_rev, K.txy_aaa_oct_rev] ], //Symbol("🟫🟢🔴vyx⁺⁻⁻ oct"), Symbol("🟪🟢🔴tyx⁻⁻⁻ oct"), Symbol("🟫🔴🟢vxy⁺⁻⁻ oct"), Symbol("🟪🔴🟢txy⁻⁻⁻ oct"),
  [[ λ,  0,  0], [ 0,  0,  λ], [4, 6], [K.uxz_acc_oct, K.txz_ccc_oct, K.uzx_acc_oct_rev, K.tzx_ccc_oct_rev] ], //Symbol("⬜🔴🔵uxz⁻⁺⁺ oct"), Symbol("🟪🔴🔵txz⁺⁺⁺ oct"), Symbol("⬜🔵🔴uzx⁻⁺⁺ oct"), Symbol("🟪🔵🔴tzx⁺⁺⁺ oct"),
  [[-λ,  0,  0], [ 0,  0,  λ], [4, 6], [K.wxz_aac_oct, K.vxz_cac_oct, K.wzx_aca_oct_rev, K.vzx_cca_oct_rev] ], //Symbol("🟨🔴🔵wxz⁻⁻⁺ oct"), Symbol("🟫🔴🔵vxz⁺⁻⁺ oct"), Symbol("🟨🔵🔴wzx⁻⁺⁻ oct"), Symbol("🟫🔵🔴vzx⁺⁺⁻ oct"),
  [[ λ,  0,  0], [ 0,  0, -λ], [4, 6], [K.wxz_cca_oct, K.vxz_aca_oct, K.wzx_cac_oct_rev, K.vzx_aac_oct_rev] ], //Symbol("🟨🔴🔵wxz⁺⁺⁻ oct"), Symbol("🟫🔴🔵vxz⁻⁺⁻ oct"), Symbol("🟨🔵🔴wzx⁺⁻⁺ oct"), Symbol("🟫🔵🔴vzx⁻⁻⁺ oct"),
  [[-λ,  0,  0], [ 0,  0, -λ], [4, 6], [K.uxz_caa_oct, K.txz_aaa_oct, K.uzx_caa_oct_rev, K.tzx_aaa_oct_rev] ], //Symbol("⬜🔴🔵uxz⁺⁻⁻ oct"), Symbol("🟪🔴🔵txz⁻⁻⁻ oct"), Symbol("⬜🔵🔴uzx⁺⁻⁻ oct"), Symbol("🟪🔵🔴tzx⁻⁻⁻ oct"),

    [[ 0,  λ,  λ], [ λ,  0,  λ], [4, 6], K.tz_cc_ffh], //Symbol("🟪🔵tz⁺⁺ ffh"),
  [[ λ,  0,  λ], [ λ,  λ,  0], [4, 6], K.tx_cc_ffh], //Symbol("🟪🔴tx⁺⁺ ffh"),
  [[ λ,  λ,  0], [ 0,  λ,  λ], [4, 6], K.ty_cc_ffh], //Symbol("🟪🟢ty⁺⁺ ffh"),
  [[ 0, -λ, -λ], [-λ,  0, -λ], [4, 6], K.tz_aa_ffh], //Symbol("🟪🔵tz⁻⁻ ffh"),
  [[-λ,  0, -λ], [-λ, -λ,  0], [4, 6], K.tx_aa_ffh], //Symbol("🟪🔴tx⁻⁻ ffh"),
  [[-λ, -λ,  0], [ 0, -λ, -λ], [4, 6], K.ty_aa_ffh], //Symbol("🟪🟢ty⁻⁻ ffh"),

  [[ 0,  λ, -λ], [-λ,  0, -λ], [4, 6], K.uz_ca_ffh], //Symbol("⬜🔵uz⁺⁻ ffh"),
  [[-λ,  0, -λ], [-λ,  λ,  0], [4, 6], K.ux_ca_ffh], //Symbol("⬜🔴ux⁺⁻ ffh"),
  [[-λ,  λ,  0], [ 0,  λ, -λ], [4, 6], K.uy_cc_ffh], //Symbol("⬜🟢uy⁺⁺ ffh"),
  [[ 0, -λ,  λ], [ λ,  0,  λ], [4, 6], K.uz_ac_ffh], //Symbol("⬜🔵uz⁻⁺ ffh"),
  [[ λ,  0,  λ], [ λ, -λ,  0], [4, 6], K.ux_ac_ffh], //Symbol("⬜🔴ux⁻⁺ ffh"),
  [[ λ, -λ,  0], [ 0, -λ,  λ], [4, 6], K.uy_aa_ffh], //Symbol("⬜🟢uy⁻⁻ ffh"),

  [[ 0, -λ,  λ], [-λ,  0,  λ], [4, 6], K.vz_cc_ffh], //Symbol("🟫🔵vz⁺⁺ ffh"),
  [[-λ,  0,  λ], [-λ, -λ,  0], [4, 6], K.vx_ca_ffh], //Symbol("🟫🔴vx⁺⁻ ffh"),
  [[-λ, -λ,  0], [ 0, -λ,  λ], [4, 6], K.vy_ca_ffh], //Symbol("🟫🟢vy⁺⁻ ffh"),
  [[ 0,  λ, -λ], [ λ,  0, -λ], [4, 6], K.vz_aa_ffh], //Symbol("🟫🔵vz⁻⁻ ffh"),
  [[ λ,  0, -λ], [ λ,  λ,  0], [4, 6], K.vx_ac_ffh], //Symbol("🟫🔴vx⁻⁺ ffh"),
  [[ λ,  λ,  0], [ 0,  λ, -λ], [4, 6], K.vy_ac_ffh], //Symbol("🟫🟢vy⁻⁺ ffh"),

  [[ 0, -λ, -λ], [ λ,  0, -λ], [4, 6], K.wz_ca_ffh], //Symbol("🟨🔵wz⁺⁻ ffh"),
  [[ λ,  0, -λ], [ λ, -λ,  0], [4, 6], K.wx_cc_ffh], //Symbol("🟨🔴wx⁺⁺ ffh"),
  [[ λ, -λ,  0], [ 0, -λ, -λ], [4, 6], K.wy_ca_ffh], //Symbol("🟨🟢wy⁺⁻ ffh"),
  [[ 0,  λ,  λ], [-λ,  0,  λ], [4, 6], K.wz_ac_ffh], //Symbol("🟨🔵wz⁻⁺ ffh"),
  [[-λ,  0,  λ], [-λ,  λ,  0], [4, 6], K.wx_aa_ffh], //Symbol("🟨🔴wx⁻⁻ ffh"),
  [[-λ,  λ,  0], [ 0,  λ,  λ], [4, 6], K.wy_ac_ffh], //Symbol("🟨🟢wy⁻⁺ ffh"),
], SKALA);
// ─── PROBLEM W CZTERECH ŚCIANKACH SZEŚCIANU: fh3–fh6 ───
// Rogi wielokąta w `polygons.add` muszą iść po obwodzie: róg po rogu, wzdłuż boków.
// Stos wielokątów sprawdza to przy dodawaniu: wielokąt musi być wypukły i jego boki nie mogą się przecinać.
//
// W komentarzach kluczy ścianek sześcianu rogi były wypisane zawsze w kolejności liter W″, V″, U″, T″.
// W "🔵fh1 Z⁺ hex" i "🔵fh2 Z⁻ hex" ta kolejność przypadkiem idzie po obwodzie.
// W "🟢fh3 Y⁺ hex", "🟢fh4 Y⁻ hex", "🔴fh5 X⁺ hex" i "🔴fh6 X⁻ hex" — nie idzie.
// Wielokąt w tej kolejności miałby dwa boki będące przekątnymi kwadratu ("kokardka"),
// które przecinają się w punkcie-środku ścianki ("🟢pY⁺", "🟢pY⁻", "🔴pX⁺", "🔴pX⁻"), więc stos zgłosiłby błąd.
//
// W wierszach `polygons.add` użyto kolejności po obwodzie, z tym samym pierwszym rogiem.
// Kolejność w komentarzach kluczy fh3–fh6 poprawiono tak samo:
//   ścianka          dawniej (W″, V″, U″, T″)          teraz (po obwodzie)
//   "🟢fh3 Y⁺ hex"   🟨pW″⁻, 🟫pV″⁻, ⬜pU″⁺, 🟪pT″⁺   →   🟨pW″⁻, ⬜pU″⁺, 🟫pV″⁻, 🟪pT″⁺   (zamienione 🟫pV″⁻ i ⬜pU″⁺)
//   "🟢fh4 Y⁻ hex"   🟨pW″⁺, 🟫pV″⁺, ⬜pU″⁻, 🟪pT″⁻   →   🟨pW″⁺, ⬜pU″⁻, 🟫pV″⁺, 🟪pT″⁻   (zamienione 🟫pV″⁺ i ⬜pU″⁻)
//   "🔴fh5 X⁺ hex"   🟨pW″⁺, 🟫pV″⁻, ⬜pU″⁻, 🟪pT″⁺   →   🟨pW″⁺, 🟫pV″⁻, 🟪pT″⁺, ⬜pU″⁻   (zamienione ⬜pU″⁻ i 🟪pT″⁺)
//   "🔴fh6 X⁻ hex"   🟨pW″⁻, 🟫pV″⁺, ⬜pU″⁺, 🟪pT″⁻   →   🟨pW″⁻, 🟫pV″⁺, 🟪pT″⁻, ⬜pU″⁺   (zamienione ⬜pU″⁺ i 🟪pT″⁻)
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
  [[[ 0,  0, -λ], [ 0,  λ,  0], [-λ,  0,  0]], K.fo3_U_c], //Symbol("⬜fo3 U⁺ oct"),
  [[[ 0,  0,  λ], [ 0, -λ,  0], [ λ,  0,  0]], K.fo4_U_a], //Symbol("⬜fo4 U⁻ oct"),
  [[[ 0,  0,  λ], [ 0, -λ,  0], [-λ,  0,  0]], K.fo5_V_c], //Symbol("🟫fo5 V⁺ oct"),
  [[[ 0,  0, -λ], [ 0,  λ,  0], [ λ,  0,  0]], K.fo6_V_a], //Symbol("🟫fo6 V⁻ oct"),
  [[[ 0,  0, -λ], [ 0, -λ,  0], [ λ,  0,  0]], K.fo7_W_c], //Symbol("🟨fo7 W⁺ oct"),
  [[[ 0,  0,  λ], [ 0,  λ,  0], [-λ,  0,  0]], K.fo8_W_a], //Symbol("🟨fo8 W⁻ oct"),

  [[[ 0,  λ,  λ], [ λ,  0,  λ], [ λ,  λ,  0]], K.ffh1_T_1_c], //Symbol("🟪ffh1 T′⁺ faz"),
  [[[ 0, -λ, -λ], [-λ,  0, -λ], [-λ, -λ,  0]], K.ffh2_T_1_a], //Symbol("🟪ffh2 T′⁻ faz"),
  [[[ 0,  λ, -λ], [-λ,  0, -λ], [-λ,  λ,  0]], K.ffh3_U_1_c], //Symbol("⬜ffh3 U′⁺ faz"),
  [[[ 0, -λ,  λ], [ λ,  0,  λ], [ λ, -λ,  0]], K.ffh4_U_1_a], //Symbol("⬜ffh4 U′⁻ faz"),
  [[[ 0, -λ,  λ], [-λ,  0,  λ], [-λ, -λ,  0]], K.ffh5_V_1_c], //Symbol("🟫ffh5 V′⁺ faz"),
  [[[ 0,  λ, -λ], [ λ,  0, -λ], [ λ,  λ,  0]], K.ffh6_V_1_a], //Symbol("🟫ffh6 V′⁻ faz"),
  [[[ 0, -λ, -λ], [ λ,  0, -λ], [ λ, -λ,  0]], K.ffh7_W_1_c], //Symbol("🟨ffh7 W′⁺ faz"),
  [[[ 0,  λ,  λ], [-λ,  0,  λ], [-λ,  λ,  0]], K.ffh8_W_1_a], //Symbol("🟨ffh8 W′⁻ faz"),

  [[[-λ, -λ,  0], [-λ,  λ,  0], [ λ,  λ,  0], [ λ, -λ,  0]], K.fhZ_Z_b], //Symbol("🔵fhZ Z⁰ hex"),
  [[[-λ,  0, -λ], [ λ,  0, -λ], [ λ,  0,  λ], [-λ,  0,  λ]], K.fhY_Y_b], //Symbol("🟢fhY Y⁰ hex"),
  [[[ 0,  λ, -λ], [ 0, -λ, -λ], [ 0, -λ,  λ], [ 0,  λ,  λ]], K.fhX_X_b], //Symbol("🔴fhX X⁰ hex"),

  [[[ λ, -λ,  0], [ λ,  0, -λ], [ 0,  λ, -λ], [-λ,  λ,  0], [-λ,  0,  λ], [ 0, -λ,  λ]], K.foT_T_b], //Symbol("🟪foT T⁰ oct"),
  [[[ λ,  λ,  0], [ 0,  λ,  λ], [-λ,  0,  λ], [-λ, -λ,  0], [ 0, -λ, -λ], [ λ,  0, -λ]], K.foU_U_b], //Symbol("⬜foU U⁰ oct"),
  [[[-λ,  λ,  0], [-λ,  0, -λ], [ 0, -λ, -λ], [ λ, -λ,  0], [ λ,  0,  λ], [ 0,  λ,  λ]], K.foV_V_b], //Symbol("🟫foV V⁰ oct"),
  [[[ λ,  λ,  0], [ λ,  0,  λ], [ 0, -λ,  λ], [-λ, -λ,  0], [-λ,  0, -λ], [ 0,  λ, -λ]], K.foW_W_b], //Symbol("🟨foW W⁰ oct"),
], SKALA);
// wypisywanie tylko przy uruchomieniu tego pliku (nie przy imporcie, np. z out-gener.ts)
if (import.meta.main) {
  polygons.printHeap.printCount;
  segments.printHeap.printCount;
  points.printHeap.printCount;
  keys.printCount;
}
// const pt = new HeapPoints({ keys: new HeapSymbols() });

// [0, 0, 0] jest od startu — klucz przez addKeys; [cel, klucz], cel: id albo współrzędne:
// pt.printHeap;
