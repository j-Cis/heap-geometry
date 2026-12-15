// ./out-gener-tasks.ts
//
// Zadania dla `out-gener.ts`: co i jak narysować (wygląd — w `out-gener-confs.ts`).

// ═══ zadania ════════════════════════════════════════════════════════════════════════════════════

/** Które etykiety (i linie) osi: wszystkie albo tylko z końcem ⁺ na pokazanych ściankach. */
export type AxisScope = "wszystkie" | "na-ściankach";

/**
 * Zadanie generatora.
 * - `name`   — nazwa zadania (argument w wierszu poleceń),
 * - `file`   — nazwa pliku wyniku w ./drafts/ (bez rozszerzenia),
 * - `type`   — rodzaj rzutu: "ORT" (prostokątny) albo "IZO" (izometryczny); wygląd z SETTINGS,
 * - `panels` — układ paneli: wiersze oddzielone "|", w wierszu nazwy paneli od lewej;
 *              panel to kierunek patrzenia: ścianka (np. "Z-" — środek 🔵pZ⁻)
 *              albo róg sześcianu (np. "U-" — ⬜pU″⁻); "-" = ⁻, "+" = ⁺,
 * - `axes`   — dla każdego panelu osie ekranu [w prawo, w górę], np. "x+" = w stronę
 *              końca ⁺ osi 🔴x; oś w górę może być ukośna — liczy się jej rzut,
 * - `show`   — co pokazać: `points` — punkty na pokazanych ściankach (także na ich
 *              krawędziach i rogach), `axes` — które osie (zob. AxisScope),
 * - `faces`  — dla każdego panelu pokazywane ścianki sześcianu.
 */
export type Task = {
  readonly name: string;
  readonly file: string;
  readonly type: "ORT" | "IZO";
  readonly panels: string;
  readonly axes: string;
  readonly show: { readonly points: "na-ściankach"; readonly axes: AxisScope };
  readonly faces: string;
};

export const TASKS: readonly Task[] = [
  {
    name: "01 HEX ORT",
    file: "01_HEX_ORT",
    type: "ORT",
    panels: "Z- Z+ | X- X+ | Y- Y+",
    axes:
      "Z- [x+ y+] Z+ [x+ y+] | X- [y+ z+] X+ [y+ z+] | Y- [x+ z+] Y+ [x+ z+]",
    show: { points: "na-ściankach", axes: "wszystkie" },
    faces: "Z- [Z-] Z+ [Z+] | X- [X-] X+ [X+] | Y- [Y-] Y+ [Y+]",
  },
  {
    name: "02 HEX IZO",
    file: "02_HEX_IZO",
    type: "IZO",
    panels: "V- V+ | U- U+ | T- T+ | W- W+",
    axes:
      "V- [r- u-] V+ [r- u-] | U- [r- v-] U+ [r- v-] | T- [s+ w+] T+ [s+ w+] | W- [s+ t+] W+ [s+ t+]",
    show: { points: "na-ściankach", axes: "na-ściankach" },
    faces:
      "V- [Z+ X+ Y-] V+ [Z- X- Y+] | U- [Z+ X- Y+] U+ [Z- X+ Y-] | T- [Z- X- Y-] T+ [Z+ X+ Y+] | W- [Z- X+ Y+] W+ [Z+ X- Y-]",
  },
  {
    name: "03 OCT ORT",
    file: "03_OCT_ORT",
    type: "ORT",
    panels: "Z- Z+ | X- X+ | Y- Y+",
    axes:
      "Z- [x+ y+] Z+ [x+ y+] | X- [y+ z+] X+ [y+ z+] | Y- [x+ z+] Y+ [x+ z+]",
    show: { points: "na-ściankach", axes: "wszystkie" },
    faces:
      "Z- [V+ T- U+ W-] Z+ [U- W+ V- T+] | X- [W+ T- V+ U-] X+ [V- U+ W- T+] | Y- [W+ T- U+ V-] Y+ [U- V+ W- T+]",
  },
];
