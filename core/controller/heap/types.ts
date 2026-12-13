// ./core/controller/heap/types.ts
//
// Typy używane przez core/controller/heap/**.

import {
  type Exact,
  exactFromRaw,
  exactKey,
  exactRawParse,
  type ReadonlyMapStrict,
  type Vec3XYZ,
} from "$TypeScriptExtend$";

// ═══ wspólne ═════════════════════════════════════════════════════════════════════════════════════

/** Numer pozycji w stosie: kolejny, nie wraca po usunięciu pozycji. */
export type UniqNum = number;

/**
 * Klucz pozycji (punktu, odcinka, …): symbol z obowiązkową etykietą,
 * np. `Symbol("🔵z")`. Klucz i jego etykieta są unikalne w puli kluczy
 * (HeapSymbols), wspólnej dla stosów, które mają ją podpiętą.
 */
export type UniqKey = symbol;

/** Etykieta klucza: tekst podany w `Symbol(…)`, np. "🔵z" (`key.description`). */
export type UniqLabel = string;

/** Słownik kluczy z nazwami: nazwa → klucz, np. `{ z: Symbol("🔵z") }`. */
export type UniqKeyDict = Readonly<Record<string, UniqKey>>;

/** Współrzędne punktu (tylko do odczytu). */
export type XYZ = Readonly<Vec3XYZ>;

/** Zapis punktu do komunikatów: "[x, y, z]". */
export const showXYZ = (p: XYZ): string => `[${p[0]}, ${p[1]}, ${p[2]}]`;

// ═══ punkty ══════════════════════════════════════════════════════════════════════════════════════

/** Klucz punktu: jednoznaczne zapisy trzech współrzędnych, np. "0,-1/3,√2". */
export type PointXYZ = `${string},${string},${string}`;

export const toPointXYZ = (x: Exact, y: Exact, z: Exact): PointXYZ =>
  `${exactKey(x)},${exactKey(y)},${exactKey(z)}`;

/** Zwraca zamrożoną kopię: zapis do niej rzuca błąd. */
export const fromPointXYZ = (xyz: PointXYZ): Readonly<Vec3XYZ> => {
  const [x, y, z] = xyz.split(",").map((t) => exactFromRaw(exactRawParse(t)));
  return Object.freeze<Vec3XYZ>([x!, y!, z!]);
};

/**
 * Punkt do utworzenia: `[punkt, klucz?]`, np. `[[0, 0, a], K.pZ_p]`.
 * Klucz: jeden albo kilka.
 */
export type PointSpec = readonly [
  xyz: Readonly<Vec3XYZ>,
  keys?: UniqKey | readonly UniqKey[],
];

/** Początek układu: punkt [0, 0, 0], tworzony w każdym stosie punktów. */
export const ORIGIN: Readonly<Vec3XYZ> = Object.freeze<Vec3XYZ>([0, 0, 0]);

/** Punkt: id, współrzędne, klucze. */
export type HeapPointEntry = {
  readonly id: UniqNum;
  readonly xyz: XYZ;
  readonly keys: readonly UniqKey[];
};

// ═══ odcinki ═════════════════════════════════════════════════════════════════════════════════════

export type EqualDivisor = number;

/**
 * Zwrot wektora odcinka:
 * "inc" — od pierwszego do ostatniego, "dec" — od ostatniego do pierwszego.
 */
export type VectorSense = "inc" | "dec";

/** Końce podane współrzędnymi. */
export type SegmentXYZ = readonly [
  start: Readonly<Vec3XYZ>,
  end: Readonly<Vec3XYZ>,
];

/** Odcinek do dodania przez `set`: dwa punkty (to samo co SegmentXYZ). */
export type SegmentValue = SegmentXYZ;

/**
 * Położenie punktu na osi odcinka, liczone z obu stron:
 * `inc` — od pierwszego punktu (rośnie od 0 do 1),
 * `dec` — od ostatniego punktu (maleje od 1 do 0).
 * Np. { inc: "1/6", dec: "5/6" }. Stałe — nie zależą od zwrotu.
 * Zawsze dokładne: ułamki k/n z dzielników oraz 0 i 1 dla końców.
 */
export type InnerKey = { readonly inc: Exact; readonly dec: Exact };

/** Klucz pierwszego punktu odcinka. */
export const FIRST_KEY: InnerKey = Object.freeze({ inc: 0, dec: 1 });

/** Klucz ostatniego punktu odcinka. */
export const LAST_KEY: InnerKey = Object.freeze({ inc: 1, dec: 0 });

/**
 * Para dwóch różnych punktów: końce odcinka.
 * Jedyna droga od dwóch punktów do odcinka. Punkty w tym samym miejscu
 * (także zapisane inaczej, np. "1/2" i 0.5) → błąd.
 */
export const vec3XYZXYZ = (
  a: Readonly<Vec3XYZ>,
  b: Readonly<Vec3XYZ>,
): SegmentXYZ => {
  if (toPointXYZ(a[0], a[1], a[2]) === toPointXYZ(b[0], b[1], b[2])) {
    throw new Error(
      `Odcinek ${showXYZ(a)}–${showXYZ(b)} ma oba punkty w tym samym miejscu`,
    );
  }
  return Object.freeze([a, b] as const);
};

/**
 * Odcinek do utworzenia: `[początek, koniec, dzielniki?, klucz?]`, np.
 * `[[0, 0, -a], [0, 0, a], [4, 6], K.z]`.
 * Każdy dzielnik (liczba całkowita ≥ 1) n dzieli odcinek na n równych części
 * i dodaje punkty podziału. Klucz: jeden albo kilka.
 */
export type SegmentSpec = readonly [
  start: Readonly<Vec3XYZ>,
  end: Readonly<Vec3XYZ>,
  divisors?: readonly EqualDivisor[],
  keys?: UniqKey | readonly UniqKey[],
];

/** Punkt należący do odcinka. */
export type SegmentPoint = { readonly id: UniqNum; readonly xyz: XYZ };

/** Odcinek: id, jego punkty ({ inc, dec } → punkt), klucze, zwrot. */
export type HeapSegmentEntry = {
  readonly id: UniqNum;
  readonly inner: ReadonlyMapStrict<InnerKey, SegmentPoint>;
  readonly keys: readonly UniqKey[];
  readonly vectorSense: VectorSense;
  /**
   * Odwraca zwrot tego odcinka w stosie ("inc" ↔ "dec") i zwraca odcinek
   * już ze zmienionym zwrotem: `segments.get(id).vectorSenseReverse`.
   */
  readonly vectorSenseReverse: HeapSegmentEntry;
};

// ═══ wielokąty ═══════════════════════════════════════════════════════════════════════════════════

/**
 * Zwrot wektora normalnego wielokąta:
 * "inc" — zgodny z kolejnością rogów (reguła prawej dłoni),
 * "dec" — przeciwny.
 */
export type NormalSense = "inc" | "dec";

/** Rogi podane współrzędnymi, po kolei (co najmniej 3). */
export type PolygonXYZ = readonly Readonly<Vec3XYZ>[];

/** Wielokąt do dodania przez `set`: rogi po kolei (to samo co PolygonXYZ). */
export type PolygonValue = PolygonXYZ;

/**
 * Wielokąt do utworzenia: `[rogi, klucz?]`, np.
 * `[[[a, a, a], [-a, a, a], [-a, -a, a], [a, -a, a]], K.fh1_Z_c]`.
 * Klucz: jeden albo kilka.
 */
export type PolygonSpec = readonly [
  corners: PolygonXYZ,
  keys?: UniqKey | readonly UniqKey[],
];

/** Róg wielokąta: punkt z podpiętego stosu punktów. */
export type PolygonCorner = { readonly id: UniqNum; readonly xyz: XYZ };

/**
 * Wielokąt: id, rogi po kolei, boki, klucze, zwrot normalnej.
 * `edges[i]` — id odcinka (w podpiętym stosie odcinków) od rogu i do rogu i+1;
 * ostatni bok łączy ostatni róg z pierwszym.
 */
export type HeapPolygonEntry = {
  readonly id: UniqNum;
  readonly corners: readonly PolygonCorner[];
  readonly edges: readonly UniqNum[];
  readonly keys: readonly UniqKey[];
  readonly normalSense: NormalSense;
  /**
   * Odwraca zwrot normalnej tego wielokąta w stosie ("inc" ↔ "dec") i zwraca
   * wielokąt już ze zmienionym zwrotem: `polygons.get(id).normalSenseReverse`.
   */
  readonly normalSenseReverse: HeapPolygonEntry;
};
