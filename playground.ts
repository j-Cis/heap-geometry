// ./playground.ts

import { HeapPoints, HeapSegments, HeapSymbols } from "$CoreHeap$/impl.ts";

/**
 * Klucze: symbole z etykietami (etykieta = tekst w `Symbol(…)`).
 * Nazwa = etykieta bez kolorów; ⁺ → `_c`, ⁻ → `_a`, ⁰ → `_b`, np. `K.pZ_c` = Symbol("🔵pZ⁺").
 * Szukanie po etykiecie: `segments.getByKeyOne("🔵z")` (to samo co `K.z`).
 * Pula kluczy: `keys.add({…})` w dowolnej chwili; słownik nazw: `keys.K()` (to samo co `keys.dict()`).
 */
const keys: HeapSymbols = new HeapSymbols(); // typ po dwukropku: bez niego edytor nie zna nazw z `keys.add`
keys.add({
  // ścianki
  // SZEŚCIAN FOREMNY: ścianki fh1–fh6
  fh1_Z_c: Symbol("🔵fh1 Z⁺ hex"), // kwadrat-rogi: `🟨pW⁻`, `🟫pV⁺`, `⬜pU⁻`, `🟪pT⁺`; punkt-środek: `🔵pZ⁺`; krawędzie: `🟢🟫yv hex`,`🟢🟪yt hex`,`🔴🟫xv hex`,`🔴🟪xt hex`; śródfazy:
  fh2_Z_a: Symbol("🔵fh2 Z⁻ hex"), // kwadrat-rogi: `🟨pW⁺`, `🟫pV⁻`, `⬜pU⁺`, `🟪pT⁻`; punkt-środek: `🔵pZ⁻`; krawędzie: `🟢🟨yw hex`,`🟢⬜yu hex`,`🔴🟨xw hex`,`🔴⬜xu hex`; śródfazy:
  fh3_Y_c: Symbol("🟢fh3 Y⁺ hex"), // kwadrat-rogi: `🟨pW⁻`, `🟫pV⁻`, `⬜pU⁺`, `🟪pT⁺`; punkt-środek: `🟢pY⁺`; krawędzie: `🔵⬜zu hex`,`🔵🟪zt hex`,`🔴⬜xu hex`,`🔴🟪xt hex`; śródfazy:
  fh4_Y_a: Symbol("🟢fh4 Y⁻ hex"), // kwadrat-rogi: `🟨pW⁺`, `🟫pV⁺`, `⬜pU⁻`, `🟪pT⁻`; punkt-środek: `🟢pY⁻`; krawędzie: `🔵🟨zw hex`,`🔵🟫zv hex`,`🔴🟨xw hex`,`🔴🟫xv hex`; śródfazy:
  fh5_X_c: Symbol("🔴fh5 X⁺ hex"), // kwadrat-rogi: `🟨pW⁺`, `🟫pV⁻`, `⬜pU⁻`, `🟪pT⁺`; punkt-środek: `🔴pX⁺`; krawędzie: `🔵🟨zw hex`,`🔵🟪zt hex`,`🟢🟨yw hex`,`🟢🟪yt hex`; śródfazy:
  fh6_X_a: Symbol("🔴fh6 X⁻ hex"), // kwadrat-rogi: `🟨pW⁻`, `🟫pV⁺`, `⬜pU⁺`, `🟪pT⁻`; punkt-środek: `🔴pX⁻`; krawędzie: `🔵🟫zv hex`,`🔵⬜zu hex`,`🟢🟫yv hex`,`🟢⬜yu hex`; śródfazy:
  // OŚMIOŚCIAN FOREMNY: ścianki fo1–fo8
  fo1_T_c: Symbol("🟪fo1 T⁺ oct"), // trójkąt-rogi: `🔵pZ⁺`, `🟢pY⁺`, `🔴pX⁺`; punkt-naprzeciw: `🟪pT⁺`; krawędzie: `🟪🔵🟢tzy⁺⁺⁺ oct`=`🟪🟢🔵tyz⁺⁺⁺ oct`, `🟪🟢🔴tyx⁺⁺⁺ oct`=`🟪🔴🟢txy⁺⁺⁺ oct`, `🟪🔴🔵txz⁺⁺⁺ oct`=`🟪🔵🔴tzx⁺⁺⁺ oct`;
  fo2_T_a: Symbol("🟪fo2 T⁻ oct"), // trójkąt-rogi: `🔵pZ⁻`, `🟢pY⁻`, `🔴pX⁻`; punkt-naprzeciw: `🟪pT⁻`; krawędzie: `🟪🔵🟢tzy⁻⁻⁻ oct`=`🟪🟢🔵tyz⁻⁻⁻ oct`, `🟪🟢🔴tyx⁻⁻⁻ oct`=`🟪🔴🟢txy⁻⁻⁻ oct`, `🟪🔴🔵txz⁻⁻⁻ oct`=`🟪🔵🔴tzx⁻⁻⁻ oct`;
  fo3_U_c: Symbol("⬜fo3 U⁺ oct"), // trójkąt-rogi: `🔵pZ⁻`, `🟢pY⁺`, `🔴pX⁻`; punkt-naprzeciw: `⬜pU⁺`; krawędzie: `⬜🔵🟢uzy⁺⁻⁺ oct`=`⬜🟢🔵uyz⁺⁺⁻ oct`, `⬜🟢🔴uyx⁺⁺⁻ oct`=`⬜🔴🟢uxy⁺⁻⁺ oct`, `⬜🔴🔵uxz⁺⁻⁻ oct`=`⬜🔵🔴uzx⁺⁻⁻ oct`;
  fo4_U_a: Symbol("⬜fo4 U⁻ oct"), // trójkąt-rogi: `🔵pZ⁺`, `🟢pY⁻`, `🔴pX⁺`; punkt-naprzeciw: `⬜pU⁻`; krawędzie: `⬜🔵🟢uzy⁻⁺⁻ oct`=`⬜🟢🔵uyz⁻⁻⁺ oct`, `⬜🟢🔴uyx⁻⁻⁺ oct`=`⬜🔴🟢uxy⁻⁺⁻ oct`, `⬜🔴🔵uxz⁻⁺⁺ oct`=`⬜🔵🔴uzx⁻⁺⁺ oct`;
  fo5_V_c: Symbol("🟫fo5 V⁺ oct"), // trójkąt-rogi: `🔵pZ⁺`, `🟢pY⁻`, `🔴pX⁻`; punkt-naprzeciw: `🟫pV⁺`; krawędzie: `🟫🔵🟢vzy⁺⁺⁻ oct`=`🟫🟢🔵vyz⁺⁻⁺ oct`, `🟫🟢🔴vyx⁺⁻⁻ oct`=`🟫🔴🟢vxy⁺⁻⁻ oct`, `🟫🔴🔵vxz⁺⁻⁺ oct`=`🟫🔵🔴vzx⁺⁺⁻ oct`;
  fo6_V_a: Symbol("🟫fo6 V⁻ oct"), // trójkąt-rogi: `🔵pZ⁻`, `🟢pY⁺`, `🔴pX⁺`; punkt-naprzeciw: `🟫pV⁻`; krawędzie: `🟫🔵🟢vzy⁻⁻⁺ oct`=`🟫🟢🔵vyz⁻⁺⁻ oct`, `🟫🟢🔴vyx⁻⁺⁺ oct`=`🟫🔴🟢vxy⁻⁺⁺ oct`, `🟫🔴🔵vxz⁻⁺⁻ oct`=`🟫🔵🔴vzx⁻⁻⁺ oct`;
  fo7_W_c: Symbol("🟨fo7 W⁺ oct"), // trójkąt-rogi: `🔵pZ⁻`, `🟢pY⁻`, `🔴pX⁺`; punkt-naprzeciw: `🟨pW⁺`; krawędzie: `🟨🔵🟢wzy⁺⁻⁻ oct`=`🟨🟢🔵wyz⁺⁻⁻ oct`, `🟨🟢🔴wyx⁺⁻⁺ oct`=`🟨🔴🟢wxy⁺⁺⁻ oct`, `🟨🔴🔵wxz⁺⁺⁻ oct`=`🟨🔵🔴wzx⁺⁻⁺ oct`;
  fo8_W_a: Symbol("🟨fo8 W⁻ oct"), // trójkąt-rogi: `🔵pZ⁺`, `🟢pY⁺`, `🔴pX⁻`; punkt-naprzeciw: `🟨pW⁻`; krawędzie: `🟨🔵🟢wzy⁻⁺⁺ oct`=`🟨🟢🔵wyz⁻⁺⁺ oct`, `🟨🟢🔴wyx⁻⁺⁻ oct`=`🟨🔴🟢wxy⁻⁻⁺ oct`, `🟨🔴🔵wxz⁻⁻⁺ oct`=`🟨🔵🔴wzx⁻⁺⁻ oct`;
  // SZEŚCIAN FOREMNY: ROGI Z FAZAMI ffh1–ffh8
  ffh1_T_c: Symbol("🟪ffh1 T⁺ ..."), // trójkąt-rogi: `🔴pI⁺`,`🟢pN⁺`,`🔵pP⁺`; punkt-róg: `🟪pT⁺`; krawędzie-fazy: `🟪🔵tz⁺⁺ ffh`,`🟪🔴tx⁺⁺ ffh`,`🟪🟢ty⁺⁺ ffh`;
  ffh2_T_a: Symbol("🟪ffh2 T⁻ ..."), // trójkąt-rogi: `🔴pI⁻`,`🟢pN⁻`,`🔵pP⁻`; punkt-róg: `🟪pT⁻`; krawędzie-fazy: `🟪🔵tz⁻⁻ ffh`,`🟪🔴tx⁻⁻ ffh`,`🟪🟢ty⁻⁻ ffh`;
  ffh3_U_c: Symbol("⬜ffh3 U⁺ ..."), // trójkąt-rogi: `🔴pJ⁺`,`🟢pN⁻`,`🔵pQ⁺`; punkt-róg: `⬜pU⁺`; krawędzie-fazy: `⬜🔵uz⁺⁻ ffh`,`⬜🔴ux⁺⁻ ffh`,`⬜🟢uy⁺⁺ ffh`;
  ffh4_U_a: Symbol("⬜ffh4 U⁻ ..."), // trójkąt-rogi: `🔴pJ⁻`,`🟢pN⁺`,`🔵pQ⁻`; punkt-róg: `⬜pU⁻`; krawędzie-fazy: `⬜🔵uz⁻⁺ ffh`,`⬜🔴ux⁻⁺ ffh`,`⬜🟢uy⁻⁻ ffh`;
  ffh5_V_c: Symbol("🟫ffh5 V⁺ ..."), // trójkąt-rogi: `🔴pJ⁻`,`🟢pM⁺`,`🔵pP⁻`; punkt-róg: `🟫pV⁺`; krawędzie-fazy: `🟫🔵vz⁺⁺ ffh`,`🟫🔴vx⁺⁻ ffh`,`🟫🟢vy⁺⁻ ffh`;
  ffh6_V_a: Symbol("🟫ffh6 V⁻ ..."), // trójkąt-rogi: `🔴pJ⁺`,`🟢pM⁻`,`🔵pP⁺`; punkt-róg: `🟫pV⁻`; krawędzie-fazy: `🟫🔵vz⁻⁻ ffh`,`🟫🔴vx⁻⁺ ffh`,`🟫🟢vy⁻⁺ ffh`;
  ffh7_W_c: Symbol("🟨ffh7 W⁺ ..."), // trójkąt-rogi: `🔴pI⁻`,`🟢pM⁻`,`🔵pQ⁻`; punkt-róg: `🟨pW⁺`; krawędzie-fazy: `🟨🔵wz⁺⁻ ffh`,`🟨🔴wx⁺⁺ ffh`,`🟨🟢wy⁺⁻ ffh`;
  ffh8_W_a: Symbol("🟨ffh8 W⁻ ..."), // trójkąt-rogi: `🔴pI⁺`,`🟢pM⁺`,`🔵pQ⁺`; punkt-róg: `🟨pW⁻`; krawędzie-fazy: `🟨🔵wz⁻⁺ ffh`,`🟨🔴wx⁻⁻ ffh`,`🟨🟢wy⁻⁺ ffh`;
  // SYMETRALNE POWIERZCHNIE OGRANICZONE SZEŚCIANEM: fhZ, fhY, fhX (sześcian), foT, foU, foV, foW (ośmiościan i rogi z fazami)
  fhZ_Z_b: Symbol("🔵fhZ Z⁰ hex"), // symetralna `🔵fh1 Z⁺ hex` i `🔵fh2 Z⁻ hex`; kwadrat-rogi: `🔵pP⁻`, `🔵pQ⁺`, `🔵pP⁺`, `🔵pQ⁻`; punkt-środek: `p0`; krawędzie: `🟢🔴yx⁺`,`🟢🔴yx⁻`,`🔴🟢xy⁺`,`🔴🟢xy⁻`;
  fhY_Y_b: Symbol("🟢fhY Y⁰ hex"), // symetralna `🟢fh3 Y⁺ hex` i `🟢fh4 Y⁻ hex`; kwadrat-rogi: `🟢pN⁻`, `🟢pM⁻`, `🟢pN⁺`, `🟢pM⁺`; punkt-środek: `p0`; krawędzie: `🔵🔴zx⁺`,`🔵🔴zx⁻`,`🔴🔵xz⁺`,`🔴🔵xz⁻`;
  fhX_X_b: Symbol("🔴fhX X⁰ hex"), // symetralna `🔴fh5 X⁺ hex` i `🔴fh6 X⁻ hex`; kwadrat-rogi: `🔴pJ⁺`, `🔴pI⁻`, `🔴pJ⁻`, `🔴pI⁺`; punkt-środek: `p0`; krawędzie: `🔵🟢zy⁺`,`🔵🟢zy⁻`,`🟢🔵yz⁺`,`🟢🔵yz⁻`;
  foT_T_b: Symbol("🟪foT T⁰ oct"), // symetralna `🟪fo1 T⁺ oct` i `🟪fo2 T⁻ oct` oraz `🟪ffh1 T⁺ ...` i `🟪ffh2 T⁻ ...`; sześciokąt-rogi: `🔵pQ⁻`, `🟢pM⁻`, `🔴pJ⁺`, `🔵pQ⁺`, `🟢pM⁺`, `🔴pJ⁻`; punkt-środek: `p0`; krawędzie: `🟨🔴wx⁺⁺ ffh`,`🟫🔵vz⁻⁻ ffh`,`⬜🟢uy⁺⁺ ffh`,`🟨🔴wx⁻⁻ ffh`,`🟫🔵vz⁺⁺ ffh`,`⬜🟢uy⁻⁻ ffh`;
  foU_U_b: Symbol("⬜foU U⁰ oct"), // symetralna `⬜fo3 U⁺ oct` i `⬜fo4 U⁻ oct` oraz `⬜ffh3 U⁺ ...` i `⬜ffh4 U⁻ ...`; sześciokąt-rogi: `🔵pP⁺`, `🔴pI⁺`, `🟢pM⁺`, `🔵pP⁻`, `🔴pI⁻`, `🟢pM⁻`; punkt-środek: `p0`; krawędzie: `🟪🟢ty⁺⁺ ffh`,`🟨🔵wz⁻⁺ ffh`,`🟫🔴vx⁺⁻ ffh`,`🟪🟢ty⁻⁻ ffh`,`🟨🔵wz⁺⁻ ffh`,`🟫🔴vx⁻⁺ ffh`;
  foV_V_b: Symbol("🟫foV V⁰ oct"), // symetralna `🟫fo5 V⁺ oct` i `🟫fo6 V⁻ oct` oraz `🟫ffh5 V⁺ ...` i `🟫ffh6 V⁻ ...`; sześciokąt-rogi: `🔵pQ⁺`, `🟢pN⁻`, `🔴pI⁻`, `🔵pQ⁻`, `🟢pN⁺`, `🔴pI⁺`; punkt-środek: `p0`; krawędzie: `⬜🔴ux⁺⁻ ffh`,`🟪🔵tz⁻⁻ ffh`,`🟨🟢wy⁺⁻ ffh`,`⬜🔴ux⁻⁺ ffh`,`🟪🔵tz⁺⁺ ffh`,`🟨🟢wy⁻⁺ ffh`;
  foW_W_b: Symbol("🟨foW W⁰ oct"), // symetralna `🟨fo7 W⁺ oct` i `🟨fo8 W⁻ oct` oraz `🟨ffh7 W⁺ ...` i `🟨ffh8 W⁻ ...`; sześciokąt-rogi: `🔵pP⁺`, `🟢pN⁺`, `🔴pJ⁻`, `🔵pP⁻`, `🟢pN⁻`, `🔴pJ⁺`; punkt-środek: `p0`; krawędzie: `🟪🔴tx⁺⁺ ffh`,`⬜🔵uz⁻⁺ ffh`,`🟫🟢vy⁺⁻ ffh`,`🟪🔴tx⁻⁻ ffh`,`⬜🔵uz⁺⁻ ffh`,`🟫🟢vy⁻⁺ ffh`;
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

  pN_c: Symbol("🟢pN⁺"), //dawniej:"🔵pP⁺" // między "🟪pT⁺" a "⬜pU⁻"; obok "🔵pZ⁺" i "🔴pX⁺";
  pN_a: Symbol("🟢pN⁻"), //dawniej:"🔵pP⁻" // między "🟪pT⁻" a "⬜pU⁺"; obok "🔵pZ⁻" i "🔴pX⁻";
  pJ_a: Symbol("🔴pJ⁻"), //dawniej:"🔵pQ⁺" // między "🟫pV⁺" a "⬜pU⁻"; obok "🔵pZ⁺" i "🟢pY⁻";
  pJ_c: Symbol("🔴pJ⁺"), //dawniej:"🔵pQ⁻" // między "🟫pV⁻" a "⬜pU⁺"; obok "🔵pZ⁻" i "🟢pY⁺";
  pM_a: Symbol("🟢pM⁻"), //dawniej:"🔴pJ⁺" // między "🟫pV⁻" a "🟨pW⁺"; obok "🔵pZ⁻" i "🔴pX⁺";
  pM_c: Symbol("🟢pM⁺"), //dawniej:"🔴pJ⁻" // między "🟫pV⁺" a "🟨pW⁻"; obok "🔵pZ⁺" i "🔴pX⁻";
  pI_c: Symbol("🔴pI⁺"), //dawniej:"🟢pM⁺" // między "🟪pT⁺" a "🟨pW⁻"; obok "🔵pZ⁺" i "🟢pY⁺";
  pI_a: Symbol("🔴pI⁻"), //dawniej:"🟢pM⁻" // między "🟪pT⁻" a "🟨pW⁺"; obok "🔵pZ⁻" i "🟢pY⁻";
  pQ_c: Symbol("🔵pQ⁺"), //dawniej:"🟢pN⁺" // między "⬜pU⁺" a "🟨pW⁻"; obok "🟢pY⁺" i "🔴pX⁻";
  pQ_a: Symbol("🔵pQ⁻"), //dawniej:"🟢pN⁻" // między "⬜pU⁻" a "🟨pW⁺"; obok "🟢pY⁻" i "🔴pX⁺";
  pP_c: Symbol("🔵pP⁺"), //dawniej:"🔴pI⁺" // między "🟫pV⁻" a "🟪pT⁺"; obok "🟢pY⁺" i "🔴pX⁺";
  pP_a: Symbol("🔵pP⁻"), //dawniej:"🔴pI⁻" // między "🟫pV⁺" a "🟪pT⁻"; obok "🟢pY⁻" i "🔴pX⁻";

  pR_c: Symbol("🟨pR⁺"), // środek "🟨fo7 W⁺ oct"; na "🟨w" między "p0" a "🟨pW⁺" (1/3 drogi);
  pR_a: Symbol("🟨pR⁻"), // środek "🟨fo8 W⁻ oct"; na "🟨w" między "p0" a "🟨pW⁻" (1/3 drogi);
  pS_c: Symbol("🟨pS⁺"), // środek "🟨ffh7 W⁺ ..."; na "🟨w" między "🟨pR⁺" a "🟨pW⁺" (2/3 drogi od "p0");
  pS_a: Symbol("🟨pS⁻"), // środek "🟨ffh8 W⁻ ..."; na "🟨w" między "🟨pR⁻" a "🟨pW⁻" (2/3 drogi od "p0");
  pK_c: Symbol("🟫pK⁺"), // środek "🟫fo5 V⁺ oct"; na "🟫v" między "p0" a "🟫pV⁺" (1/3 drogi);
  pK_a: Symbol("🟫pK⁻"), // środek "🟫fo6 V⁻ oct"; na "🟫v" między "p0" a "🟫pV⁻" (1/3 drogi);
  pL_c: Symbol("🟫pL⁺"), // środek "🟫ffh5 V⁺ ..."; na "🟫v" między "🟫pK⁺" a "🟫pV⁺" (2/3 drogi od "p0");
  pL_a: Symbol("🟫pL⁻"), // środek "🟫ffh6 V⁻ ..."; na "🟫v" między "🟫pK⁻" a "🟫pV⁻" (2/3 drogi od "p0");
  pG_c: Symbol("⬜pG⁺"), // środek "⬜fo3 U⁺ oct"; na "⬜u" między "p0" a "⬜pU⁺" (1/3 drogi);
  pG_a: Symbol("⬜pG⁻"), // środek "⬜fo4 U⁻ oct"; na "⬜u" między "p0" a "⬜pU⁻" (1/3 drogi);
  pH_c: Symbol("⬜pH⁺"), // środek "⬜ffh3 U⁺ ..."; na "⬜u" między "⬜pG⁺" a "⬜pU⁺" (2/3 drogi od "p0");
  pH_a: Symbol("⬜pH⁻"), // środek "⬜ffh4 U⁻ ..."; na "⬜u" między "⬜pG⁻" a "⬜pU⁻" (2/3 drogi od "p0");
  pE_c: Symbol("🟪pE⁺"), // środek "🟪fo1 T⁺ oct"; na "🟪t" między "p0" a "🟪pT⁺" (1/3 drogi);
  pE_a: Symbol("🟪pE⁻"), // środek "🟪fo2 T⁻ oct"; na "🟪t" między "p0" a "🟪pT⁻" (1/3 drogi);
  pF_c: Symbol("🟪pF⁺"), // środek "🟪ffh1 T⁺ ..."; na "🟪t" między "🟪pE⁺" a "🟪pT⁺" (2/3 drogi od "p0");
  pF_a: Symbol("🟪pF⁻"), // środek "🟪ffh2 T⁻ ..."; na "🟪t" między "🟪pE⁻" a "🟪pT⁻" (2/3 drogi od "p0");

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
  [[0 , a , a ], K.pI_c], //Symbol("🔴pI⁺"),
  [[0 , -a, -a], K.pI_a], //Symbol("🔴pI⁻"),
  [[0 , a , -a], K.pJ_c], //Symbol("🔴pJ⁺"),
  [[0 , -a, a ], K.pJ_a], //Symbol("🔴pJ⁻"),
  [[-a, 0 , a ], K.pM_c], //Symbol("🟢pM⁺"),
  [[a , 0 , -a], K.pM_a], //Symbol("🟢pM⁻"),
  [[a , 0 , a ], K.pN_c], //Symbol("🟢pN⁺"),
  [[-a, 0 , -a], K.pN_a], //Symbol("🟢pN⁻"),
  [[a , a , 0 ], K.pP_c], //Symbol("🔵pP⁺"),
  [[-a, -a, 0 ], K.pP_a], //Symbol("🔵pP⁻"),
  [[-a, a , 0 ], K.pQ_c], //Symbol("🔵pQ⁺"),
  [[a, -a, 0], K.pQ_a], //Symbol("🔵pQ⁻"),
  [[`${a}/3`   , `-${a}/3`  , `-${a}/3`  ], K.pR_c], //Symbol("🟨pR⁺"),
  [[`-${a}/3`  , `${a}/3`   , `${a}/3`   ], K.pR_a], //Symbol("🟨pR⁻"),
  [[`${2*a}/3` , `-${2*a}/3`, `-${2*a}/3`], K.pS_c], //Symbol("🟨pS⁺"),
  [[`-${2*a}/3`, `${2*a}/3` , `${2*a}/3` ], K.pS_a], //Symbol("🟨pS⁻"),
  [[`-${a}/3`  , `-${a}/3`  , `${a}/3`   ], K.pK_c], //Symbol("🟫pK⁺"),
  [[`${a}/3`   , `${a}/3`   , `-${a}/3`  ], K.pK_a], //Symbol("🟫pK⁻"),
  [[`-${2*a}/3`, `-${2*a}/3`, `${2*a}/3` ], K.pL_c], //Symbol("🟫pL⁺"),
  [[`${2*a}/3` , `${2*a}/3` , `-${2*a}/3`], K.pL_a], //Symbol("🟫pL⁻"),
  [[`-${a}/3`  , `${a}/3`   , `-${a}/3`  ], K.pG_c], //Symbol("⬜pG⁺"),
  [[`${a}/3`   , `-${a}/3`  , `${a}/3`   ], K.pG_a], //Symbol("⬜pG⁻"),
  [[`-${2*a}/3`, `${2*a}/3` , `-${2*a}/3`], K.pH_c], //Symbol("⬜pH⁺"),
  [[`${2*a}/3` , `-${2*a}/3`, `${2*a}/3` ], K.pH_a], //Symbol("⬜pH⁻"),
  [[`${a}/3`   , `${a}/3`   , `${a}/3`   ], K.pE_c], //Symbol("🟪pE⁺"),
  [[`-${a}/3`  , `-${a}/3`  , `-${a}/3`  ], K.pE_a], //Symbol("🟪pE⁻"),
  [[`${2*a}/3` , `${2*a}/3` , `${2*a}/3` ], K.pF_c], //Symbol("🟪pF⁺"),
  [[`-${2*a}/3`, `-${2*a}/3`, `-${2*a}/3`], K.pF_a], //Symbol("🟪pF⁻"),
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

  [[ 0,  0,  a], [ 0,  a,  0], [4, 6], [K.wzy_acc_oct, K.tzy_ccc_oct, K.wyz_acc_oct_rev, K.tyz_ccc_oct_rev] ], //Symbol("🟨🔵🟢wzy⁻⁺⁺ oct"), Symbol("🟪🔵🟢tzy⁺⁺⁺ oct"), Symbol("🟨🟢🔵wyz⁻⁺⁺ oct"), Symbol("🟪🟢🔵tyz⁺⁺⁺ oct"),
  [[ 0,  0,  a], [ 0, -a,  0], [4, 6], [K.vzy_cca_oct, K.uzy_aca_oct, K.vyz_cac_oct_rev, K.uyz_aac_oct_rev] ], //Symbol("🟫🔵🟢vzy⁺⁺⁻ oct"), Symbol("⬜🔵🟢uzy⁻⁺⁻ oct"), Symbol("🟫🟢🔵vyz⁺⁻⁺ oct"), Symbol("⬜🟢🔵uyz⁻⁻⁺ oct"),
  [[ 0,  0, -a], [ 0,  a,  0], [4, 6], [K.vzy_aac_oct, K.uzy_cac_oct, K.vyz_aca_oct_rev, K.uyz_cca_oct_rev] ], //Symbol("🟫🔵🟢vzy⁻⁻⁺ oct"), Symbol("⬜🔵🟢uzy⁺⁻⁺ oct"), Symbol("🟫🟢🔵vyz⁻⁺⁻ oct"), Symbol("⬜🟢🔵uyz⁺⁺⁻ oct"),
  [[ 0,  0, -a], [ 0, -a,  0], [4, 6], [K.wzy_caa_oct, K.tzy_aaa_oct, K.wyz_caa_oct_rev, K.tyz_aaa_oct_rev] ], //Symbol("🟨🔵🟢wzy⁺⁻⁻ oct"), Symbol("🟪🔵🟢tzy⁻⁻⁻ oct"), Symbol("🟨🟢🔵wyz⁺⁻⁻ oct"), Symbol("🟪🟢🔵tyz⁻⁻⁻ oct"),
  [[ 0,  a,  0], [ a,  0,  0], [4, 6], [K.tyx_ccc_oct, K.vyx_acc_oct, K.txy_ccc_oct_rev, K.vxy_acc_oct_rev] ], //Symbol("🟪🟢🔴tyx⁺⁺⁺ oct"), Symbol("🟫🟢🔴vyx⁻⁺⁺ oct"), Symbol("🟪🔴🟢txy⁺⁺⁺ oct"), Symbol("🟫🔴🟢vxy⁻⁺⁺ oct"),
  [[ 0,  a,  0], [-a,  0,  0], [4, 6], [K.wyx_aca_oct, K.uyx_cca_oct, K.wxy_aac_oct_rev, K.uxy_cac_oct_rev] ], //Symbol("🟨🟢🔴wyx⁻⁺⁻ oct"), Symbol("⬜🟢🔴uyx⁺⁺⁻ oct"), Symbol("🟨🔴🟢wxy⁻⁻⁺ oct"), Symbol("⬜🔴🟢uxy⁺⁻⁺ oct"),
  [[ 0, -a,  0], [ a,  0,  0], [4, 6], [K.uyx_aac_oct, K.wyx_cac_oct, K.uxy_aca_oct_rev, K.wxy_cca_oct_rev] ], //Symbol("⬜🟢🔴uyx⁻⁻⁺ oct"), Symbol("🟨🟢🔴wyx⁺⁻⁺ oct"), Symbol("⬜🔴🟢uxy⁻⁺⁻ oct"), Symbol("🟨🔴🟢wxy⁺⁺⁻ oct"),
  [[ 0, -a,  0], [-a,  0,  0], [4, 6], [K.vyx_caa_oct, K.tyx_aaa_oct, K.vxy_caa_oct_rev, K.txy_aaa_oct_rev] ], //Symbol("🟫🟢🔴vyx⁺⁻⁻ oct"), Symbol("🟪🟢🔴tyx⁻⁻⁻ oct"), Symbol("🟫🔴🟢vxy⁺⁻⁻ oct"), Symbol("🟪🔴🟢txy⁻⁻⁻ oct"),
  [[ a,  0,  0], [ 0,  0,  a], [4, 6], [K.uxz_acc_oct, K.txz_ccc_oct, K.uzx_acc_oct_rev, K.tzx_ccc_oct_rev] ], //Symbol("⬜🔴🔵uxz⁻⁺⁺ oct"), Symbol("🟪🔴🔵txz⁺⁺⁺ oct"), Symbol("⬜🔵🔴uzx⁻⁺⁺ oct"), Symbol("🟪🔵🔴tzx⁺⁺⁺ oct"),
  [[-a,  0,  0], [ 0,  0,  a], [4, 6], [K.wxz_aac_oct, K.vxz_cac_oct, K.wzx_aca_oct_rev, K.vzx_cca_oct_rev] ], //Symbol("🟨🔴🔵wxz⁻⁻⁺ oct"), Symbol("🟫🔴🔵vxz⁺⁻⁺ oct"), Symbol("🟨🔵🔴wzx⁻⁺⁻ oct"), Symbol("🟫🔵🔴vzx⁺⁺⁻ oct"),
  [[ a,  0,  0], [ 0,  0, -a], [4, 6], [K.wxz_cca_oct, K.vxz_aca_oct, K.wzx_cac_oct_rev, K.vzx_aac_oct_rev] ], //Symbol("🟨🔴🔵wxz⁺⁺⁻ oct"), Symbol("🟫🔴🔵vxz⁻⁺⁻ oct"), Symbol("🟨🔵🔴wzx⁺⁻⁺ oct"), Symbol("🟫🔵🔴vzx⁻⁻⁺ oct"),
  [[-a,  0,  0], [ 0,  0, -a], [4, 6], [K.uxz_caa_oct, K.txz_aaa_oct, K.uzx_caa_oct_rev, K.tzx_aaa_oct_rev] ], //Symbol("⬜🔴🔵uxz⁺⁻⁻ oct"), Symbol("🟪🔴🔵txz⁻⁻⁻ oct"), Symbol("⬜🔵🔴uzx⁺⁻⁻ oct"), Symbol("🟪🔵🔴tzx⁻⁻⁻ oct"),

    [[ 0,  a,  a], [ a,  0,  a], [4, 6], K.tz_cc_ffh], //Symbol("🟪🔵tz⁺⁺ ffh"),
  [[ a,  0,  a], [ a,  a,  0], [4, 6], K.tx_cc_ffh], //Symbol("🟪🔴tx⁺⁺ ffh"),
  [[ a,  a,  0], [ 0,  a,  a], [4, 6], K.ty_cc_ffh], //Symbol("🟪🟢ty⁺⁺ ffh"),
  [[ 0, -a, -a], [-a,  0, -a], [4, 6], K.tz_aa_ffh], //Symbol("🟪🔵tz⁻⁻ ffh"),
  [[-a,  0, -a], [-a, -a,  0], [4, 6], K.tx_aa_ffh], //Symbol("🟪🔴tx⁻⁻ ffh"),
  [[-a, -a,  0], [ 0, -a, -a], [4, 6], K.ty_aa_ffh], //Symbol("🟪🟢ty⁻⁻ ffh"),

  [[ 0,  a, -a], [-a,  0, -a], [4, 6], K.uz_ca_ffh], //Symbol("⬜🔵uz⁺⁻ ffh"),
  [[-a,  0, -a], [-a,  a,  0], [4, 6], K.ux_ca_ffh], //Symbol("⬜🔴ux⁺⁻ ffh"),
  [[-a,  a,  0], [ 0,  a, -a], [4, 6], K.uy_cc_ffh], //Symbol("⬜🟢uy⁺⁺ ffh"),
  [[ 0, -a,  a], [ a,  0,  a], [4, 6], K.uz_ac_ffh], //Symbol("⬜🔵uz⁻⁺ ffh"),
  [[ a,  0,  a], [ a, -a,  0], [4, 6], K.ux_ac_ffh], //Symbol("⬜🔴ux⁻⁺ ffh"),
  [[ a, -a,  0], [ 0, -a,  a], [4, 6], K.uy_aa_ffh], //Symbol("⬜🟢uy⁻⁻ ffh"),

  [[ 0, -a,  a], [-a,  0,  a], [4, 6], K.vz_cc_ffh], //Symbol("🟫🔵vz⁺⁺ ffh"),
  [[-a,  0,  a], [-a, -a,  0], [4, 6], K.vx_ca_ffh], //Symbol("🟫🔴vx⁺⁻ ffh"),
  [[-a, -a,  0], [ 0, -a,  a], [4, 6], K.vy_ca_ffh], //Symbol("🟫🟢vy⁺⁻ ffh"),
  [[ 0,  a, -a], [ a,  0, -a], [4, 6], K.vz_aa_ffh], //Symbol("🟫🔵vz⁻⁻ ffh"),
  [[ a,  0, -a], [ a,  a,  0], [4, 6], K.vx_ac_ffh], //Symbol("🟫🔴vx⁻⁺ ffh"),
  [[ a,  a,  0], [ 0,  a, -a], [4, 6], K.vy_ac_ffh], //Symbol("🟫🟢vy⁻⁺ ffh"),

  [[ 0, -a, -a], [ a,  0, -a], [4, 6], K.wz_ca_ffh], //Symbol("🟨🔵wz⁺⁻ ffh"),
  [[ a,  0, -a], [ a, -a,  0], [4, 6], K.wx_cc_ffh], //Symbol("🟨🔴wx⁺⁺ ffh"),
  [[ a, -a,  0], [ 0, -a, -a], [4, 6], K.wy_ca_ffh], //Symbol("🟨🟢wy⁺⁻ ffh"),
  [[ 0,  a,  a], [-a,  0,  a], [4, 6], K.wz_ac_ffh], //Symbol("🟨🔵wz⁻⁺ ffh"),
  [[-a,  0,  a], [-a,  a,  0], [4, 6], K.wx_aa_ffh], //Symbol("🟨🔴wx⁻⁻ ffh"),
  [[-a,  a,  0], [ 0,  a,  a], [4, 6], K.wy_ac_ffh], //Symbol("🟨🟢wy⁻⁺ ffh"),
], SKALA);
segments.printHeap.printCount;
points.printHeap.printCount;
keys.printCount;
// const pt = new HeapPoints({ keys: new HeapSymbols() });

// [0, 0, 0] jest od startu — klucz przez addKeys; [cel, klucz], cel: id albo współrzędne:
// pt.printHeap;
