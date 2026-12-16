// ./out-gener-tasks.ts
//
// Zadania dla `out-gener.ts`: co i jak narysować (wygląd — w `out-gener-confs.ts`).

import type { ConfVariant, ViewType } from "./out-gener-confs.ts";

// ═══ zadania ════════════════════════════════════════════════════════════════════════════════════

/** Które etykiety (i linie) osi: wszystkie albo tylko z końcem ⁺ na pokazanych ściankach. */
export type AxisScope = "wszystkie" | "na-ściankach";

/**
 * Zadanie generatora.
 * - `name`   — nazwa zadania (argument w wierszu poleceń),
 * - `file`   — nazwa pliku wyniku w ./drafts/ (bez rozszerzenia),
 * - `type`   — rodzaj rzutu: "ORT" (prostokątny) albo "IZO" (izometryczny); wygląd z SETTINGS,
 * - `conf`   — (opcjonalnie) numer wariantu ustawień, np. 2 → SETTINGS["ORT__2"];
 *              bez niego — SETTINGS["ORT"],
 * - `panels` — układ paneli: wiersze oddzielone "|", w wierszu nazwy paneli od lewej;
 *              panel to kierunek patrzenia: ścianka (np. "Z-" — środek 🔵pZ⁻)
 *              albo róg sześcianu (np. "U-" — ⬜pU‴⁻); "-" = ⁻, "+" = ⁺,
 * - `axes`   — dla każdego panelu osie ekranu [w prawo, w górę], np. "x+" = w stronę
 *              końca ⁺ osi 🔴x; oś w górę może być ukośna — liczy się jej rzut,
 * - `show`   — co pokazać: `points` — punkty na pokazanych ściankach (także na ich
 *              krawędziach i rogach), `axes` — które osie (zob. AxisScope),
 * - `turn`   — (opcjonalnie) obrót rysunku panelu, np. "Z- [0.125] Z+ [-0.375] | …":
 *              od 0 do 1 — przeciwnie do wskazówek zegara, od -1 do 0 — zgodnie z nimi;
 *              1 = pełny obrót (0.25 = ćwierć, 0.5 = pół); etykiety zostają poziome;
 *              panel pominięty = 0; `axes` opisują ekran przed obrotem,
 * - `faces`  — dla każdego panelu pokazywane ścianki: "X±", "Y±", "Z±" — sześcianu (fh1–fh6),
 *              "T±", "U±", "V±", "W±" — ośmiościanu (fo1–fo8), "T±±", "U±±", "V±±", "W±±"
 *              — czworościanów (ft1.1–ft8.1, np. "V++" = V′⁺); także dodatkowe punkty, np. "pZ-" = pZ⁻
 *              (liczba znaków na końcu = 1 + liczba primów, np. "pT--" = pT′⁻).
 */
type TaskOf<T extends ViewType> = {
  readonly name: string;
  readonly file: string;
  readonly type: T;
  readonly conf?: ConfVariant<T>;
  readonly panels: string;
  readonly axes: string;
  readonly turn?: string;
  readonly show: { readonly points: "na-ściankach"; readonly axes: AxisScope };
  readonly faces: string;
};
export type Task = { readonly [T in ViewType]: TaskOf<T> }[ViewType];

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
  {
    name: "04 OCT IZO",
    file: "04_OCT_IZO",
    type: "IZO",
    panels: "V- V+ | U- U+ | T- T+ | W- W+",
    axes:
      "V- [r- u-] V+ [r- u-] | U- [r- v-] U+ [r- v-] | T- [s+ w+] T+ [s+ w+] | W- [s+ t+] W+ [s+ t+]",
    show: { points: "na-ściankach", axes: "na-ściankach" },
    faces:
      "V- [V- T+ W+ U+] V+ [V+ T- W- U-] | U- [U- T+ V+ W+] U+ [U+ T- V- W-] | T- [T- V+ W+ U+] T+ [T+ V- W- U-] | W- [W- T+ V+ U+] W+ [W+ T- V- U-]",
  },
  {
    name: "05 FAZ ORT",
    file: "05_FAZ_ORT",
    type: "ORT",
    panels: "Z- Z+ | X- X+ | Y- Y+",
    axes:
      "Z- [x+ y+] Z+ [x+ y+] | X- [y+ z+] X+ [y+ z+] | Y- [x+ z+] Y+ [x+ z+]",
    show: { points: "na-ściankach", axes: "wszystkie" },
    faces:
      "Z- [pZ- V++ T-- U++ W--] Z+ [pZ+ U-- W++ V-- T++] | X- [pX- W++ T-- V++ U--] X+ [pX+ V-- U++ W-- T++] | Y- [pY- W++ T-- U++ V--] Y+ [pY+ U-- V++ W-- T++]",
  },
  {
    name: "06 FAZ IZO",
    file: "06_FAZ_IZO",
    type: "IZO",
    panels: "V- V+ | U- U+ | T- T+ | W- W+",
    axes:
      "V- [r- u-] V+ [r- u-] | U- [r- v-] U+ [r- v-] | T- [s+ w+] T+ [s+ w+] | W- [s+ t+] W+ [s+ t+]",
    show: { points: "na-ściankach", axes: "na-ściankach" },
    faces:
      "V- [V-- T++ W++ U++] V+ [V++ T-- W-- U--] | U- [U-- T++ V++ W++] U+ [U++ T-- V-- W--] | T- [T-- V++ W++ U++] T+ [T++ V-- W-- U--] | W- [W-- T++ V++ U++] W+ [W++ T-- V-- U--]",
  },
];
