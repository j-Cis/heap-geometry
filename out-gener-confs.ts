// ./out-gener-confs.ts
//
// Ustawienia wyglądu dla `out-gener.ts` (osobno dla rzutów ORT i IZO).

// ═══ ustawienia wyglądu ═════════════════════════════════════════════════════════════════════════

/** Rozmiary w px. */
export type ViewSettings = {
  /** promień kropki punktu */
  readonly pointRadius: number;
  /** czcionka etykiet punktów (np. "pE⁺"); etykieta nie zasłania żadnej kropki */
  readonly pointLabelFont: number;
  /** czcionka liter osi (np. "t r"); litery na zewnątrz zamalowanych ścianek, gdy się da */
  readonly axisLabelFont: number;
  /** czcionka etykiet ścianek (np. "Z⁻"); przy punkcie środka ścianki, zachodzi na niego tylko częściowo */
  readonly faceLabelFont: number;
  /**
   * rozmiar jednego panelu (ORT: 6 paneli, IZO: 8 paneli) — średnica okręgu
   * o środku w ⚫p0; rogi sześcianu leżą na tym okręgu, czyli wpisany jest w niego
   * kwadrat ścianki (ORT) albo sześciokąt (IZO)
   */
  readonly panel: number;
  /** odstęp między panelami w poziomie (także od lewego i prawego brzegu) */
  readonly gap_hor: number;
  /** odstęp między panelami w pionie (także od górnego i dolnego brzegu) */
  readonly gap_ver: number;
  /** pokazać etykiety osi (litery przy końcu ⁺ osi) */
  readonly showAxisLabels: boolean;
  /** pokazać etykiety wielokątów (ścianek, np. "Z⁻") */
  readonly showFaceLabels: boolean;
  /** pokazać etykiety punktów (np. "pE⁺") */
  readonly showPointLabels: boolean;
  /** pokazać punkty (kropki) */
  readonly showPoints: boolean;
  /** pokazać wielokąty (ścianki: wypełnienie, krawędzie i cienkie odcinki na nich) */
  readonly showFaces: boolean;
  /** pokazać osie (linie od końca ⁻ do końca ⁺; te same osie co etykiety osi) */
  readonly showAxes: boolean;
};

/** ORT — rzuty prostokątne, IZO — rzuty izometryczne (rodzaj rzutu wybiera zadanie w TASKS). */
export const SETTINGS: Readonly<Record<"ORT" | "IZO", ViewSettings>> = {
  ORT: {
    pointRadius: 24,
    pointLabelFont: 34,
    axisLabelFont: 40,
    faceLabelFont: 24,
    panel: 900,
    gap_hor: 100,
    gap_ver: 100,
    showAxisLabels: true,
    showFaceLabels: true,
    showPointLabels: true,
    showPoints: true,
    showFaces: true,
    showAxes: false,
  },
  IZO: {
    pointRadius: 15,
    pointLabelFont: 28,
    axisLabelFont: 40,
    faceLabelFont: 20,
    panel: 900,
    gap_hor: 180,
    gap_ver: 300,
    showAxisLabels: true,
    showFaceLabels: true,
    showPointLabels: true,
    showPoints: true,
    showFaces: true,
    showAxes: false,
  },
};
