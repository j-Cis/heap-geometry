// ./out-gener.ts
//
// Generator widoków sześcianu z nazwanymi punktami z `playground.ts`.
// Zadania:
//   "01 HEX ORT" — 6 rzutów prostokątnych ścian sześcianu (Z⁻ Z⁺ / X⁻ X⁺ / Y⁻ Y⁺),
//   "02 HEX IZO" — 8 rzutów izometrycznych (po 2 na każdą przekątną: róg ⁻ i róg ⁺).
// Uruchomienie:
//   deno run -A out-gener.ts                 → oba zadania, tylko SVG
//   deno run -A out-gener.ts "01 HEX ORT"    → jedno zadanie
//   deno run -A out-gener.ts --webp          → także WebP (przez `magick`, jeśli jest w PATH)
// Wynik: ./drafts/01_HEX_ORT.svg, ./drafts/02_HEX_IZO.svg (i .webp obok).

import { eRawApprox, type Exact, exactToRaw } from "$TypeScriptExtend$";
import { FIRST_KEY, LAST_KEY, type UniqKey } from "$CoreHeap$";
import { K, keys, points, polygons, segments } from "./playground.ts";

// ═══ ustawienia wyglądu ═════════════════════════════════════════════════════════════════════════

/** Rozmiary w px. */
type ViewSettings = {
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
};

/** ORT — "01 HEX ORT" (rzuty prostokątne), IZO — "02 HEX IZO" (rzuty izometryczne). */
const SETTINGS: Readonly<Record<"ORT" | "IZO", ViewSettings>> = {
  ORT: {
    pointRadius: 24,
    pointLabelFont: 34,
    axisLabelFont: 40,
    faceLabelFont: 24,
    panel: 900,
    gap_hor: 100,
    gap_ver: 100,
  },
  IZO: {
    pointRadius: 10,
    pointLabelFont: 28,
    axisLabelFont: 40,
    faceLabelFont: 20,
    panel: 900,
    gap_hor: 250,
    gap_ver: 400,
  },
};

// ═══ typy ═══════════════════════════════════════════════════════════════════════════════════════

type V3 = readonly [x: number, y: number, z: number];
type V2 = readonly [x: number, y: number];
type Hue = "🔴" | "🟢" | "🔵" | "🟪" | "⬜" | "🟫" | "🟨" | "⚫";
/** Nazwany punkt: etykieta bez koloru (np. "pE⁺"), kolor, położenie. */
type NamedPoint = readonly [name: string, hue: Hue, xyz: V3];
/** Odcinek: początek, koniec. */
type Seg = readonly [a: V3, b: V3];
/** Ścianka sześcianu: nazwa (np. "Z⁻"), kolor, rogi po obwodzie, oś normalnej i jej znak. */
type CubeFace = readonly [
  name: string,
  hue: Hue,
  corners: readonly V3[],
  axis: 0 | 1 | 2,
  sign: 1 | -1,
];
/** Oś przez ⚫p0: litera, kolor, koniec ⁺. */
type NamedAxis = readonly [letter: string, hue: Hue, plus: V3];
type TaskName = "01 HEX ORT" | "02 HEX IZO";

// ═══ dane z playground.ts ═══════════════════════════════════════════════════════════════════════

const HUES: readonly Hue[] = ["🔴", "🟢", "🔵", "🟪", "⬜", "🟫", "🟨", "⚫"];
const EPS = 1e-9;

const num = (e: Exact): number => eRawApprox(exactToRaw(e));
const v3 = (
  p: readonly [Exact, Exact, Exact],
): V3 => [num(p[0]), num(p[1]), num(p[2])];
const hueOf = (label: string): Hue => {
  const hue = HUES.find((h) => label.startsWith(h));
  if (hue === undefined) {
    throw new RangeError(`Etykieta bez koloru: "${label}"`);
  }
  return hue;
};
const nameOf = (label: string): string => label.slice(hueOf(label).length);
const labelOf = (key: UniqKey): string => key.description ?? "";

const ALL_KEYS: readonly UniqKey[] = Object.values(K);

const NAMED_POINTS: readonly NamedPoint[] = ALL_KEYS
  .filter((key) => keys.ownerOf(key)?.[0] === points)
  .map((key) => {
    const label = labelOf(key);
    return [
      nameOf(label),
      hueOf(label),
      v3(points.getByKeyOne(key).xyz),
    ] as const;
  });

const ALL_SEGS: readonly Seg[] = ALL_KEYS
  .filter((key) => keys.ownerOf(key)?.[0] === segments)
  .map((key) => {
    const inner = segments.getByKeyOne(key).inner;
    return [
      v3(inner.get(FIRST_KEY)!.xyz),
      v3(inner.get(LAST_KEY)!.xyz),
    ] as const;
  });

/** Osie opisywane na rysunkach (jak na wzorach): x y z, t u v w, e f k l r s. */
const AXIS_LETTERS = "xyztuvwefklrs";
const NAMED_AXES: readonly NamedAxis[] = ALL_KEYS
  .filter((key) => keys.ownerOf(key)?.[0] === segments)
  .map((key) => labelOf(key))
  .filter((label) =>
    nameOf(label).length === 1 && AXIS_LETTERS.includes(nameOf(label))
  )
  .map((label) => {
    const inner = segments.getByKeyOne(label).inner;
    return [nameOf(label), hueOf(label), v3(inner.get(LAST_KEY)!.xyz)] as const;
  });

/** Ścianki sześcianu: klucze fh1–fh6. */
const CUBE_FACE_KEYS = [
  K.fh1_Z_c, //Symbol("🔵fh1 Z⁺ hex")
  K.fh2_Z_a, //Symbol("🔵fh2 Z⁻ hex")
  K.fh3_Y_c, //Symbol("🟢fh3 Y⁺ hex")
  K.fh4_Y_a, //Symbol("🟢fh4 Y⁻ hex")
  K.fh5_X_c, //Symbol("🔴fh5 X⁺ hex")
  K.fh6_X_a, //Symbol("🔴fh6 X⁻ hex")
] as const;

const CUBE_FACES: readonly CubeFace[] = CUBE_FACE_KEYS.map((key) => {
  const label = labelOf(key);
  const corners = polygons.getByKeyOne(key).corners.map((c) => v3(c.xyz));
  const axis = ([0, 1, 2] as const).find((i) =>
    corners.every((c) => Math.abs(c[i] - corners[0]![i]) < EPS)
  )!;
  return [
    label.split(" ")[1]!,
    hueOf(label),
    corners,
    axis,
    corners[0]![axis] > 0 ? 1 : -1,
  ] as const;
});

const faceByName = (name: string): CubeFace => {
  const face = CUBE_FACES.find((f) => f[0] === name);
  if (face === undefined) throw new RangeError(`Nie ma ścianki ${name}`);
  return face;
};
const pointByName = (name: string): NamedPoint => {
  const p = NAMED_POINTS.find((q) => q[0] === name);
  if (p === undefined) throw new RangeError(`Nie ma punktu ${name}`);
  return p;
};
const onFace = (f: CubeFace, p: V3): boolean => Math.abs(p[f[3]] - f[4]) < EPS;
const sameV3 = (a: V3, b: V3): boolean =>
  a.every((x, i) => Math.abs(x - b[i]!) < EPS);
const isCubeEdge = (s: Seg): boolean =>
  CUBE_FACES.some((f) =>
    f[2].some((c, i) =>
      sameV3(c, s[0]) && sameV3(f[2][(i + 1) % f[2].length]!, s[1]) ||
      sameV3(c, s[1]) && sameV3(f[2][(i + 1) % f[2].length]!, s[0])
    )
  );

// ═══ kolory i SVG ═══════════════════════════════════════════════════════════════════════════════

const BASE: Readonly<Record<Hue, string>> = {
  "🔴": "#c8323f",
  "🟢": "#2e8b3c",
  "🔵": "#2f6fc4",
  "🟪": "#8e1fd4",
  "⬜": "#e8e8e8",
  "🟫": "#8b5534",
  "🟨": "#e4b21e",
  "⚫": "#222222",
};
const FILL: Readonly<Record<"🔴" | "🟢" | "🔵", string>> = {
  "🔴": "#3e2026",
  "🟢": "#1c3226",
  "🔵": "#1c2a40",
};
const BG = "#13141b";

const mix = (hex: string, to: number, t: number): string => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return "#" +
    c.map((v) => Math.round(v + (to - v) * t).toString(16).padStart(2, "0"))
      .join("");
};
/** Kolor punktu: środki krawędzi sześcianu — pierwsza litera pary jaśniejsza, druga ciemniejsza. */
const colorOf = (p: NamedPoint): string => {
  const base = BASE[p[1]];
  const letter = p[0][1] ?? "";
  if (p[0].length === 3 && "EKR".includes(letter)) return mix(base, 255, 0.35);
  if (p[0].length === 3 && "FLS".includes(letter)) return mix(base, 0, 0.3);
  return base;
};
const textOn = (hex: string): string => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [
    number,
    number,
    number,
  ];
  return 0.299 * r + 0.587 * g + 0.114 * b > 150 ? "#1a1a1a" : "#ffffff";
};
const esc = (s: string): string =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const f1 = (n: number): string => n.toFixed(1);

const FONT = `font-family="'Times New Roman', serif" font-style="italic"`;

// ═══ rozmieszczanie etykiet ═════════════════════════════════════════════════════════════════════

/** Prostokąt: lewo, góra, prawo, dół (px). */
type Box = readonly [l: number, t: number, r: number, b: number];

const textWidth = (text: string, size: number): number =>
  [...text].length * size * 0.56;
const boxAt = (c: V2, w: number, h: number): Box => [
  c[0] - w / 2,
  c[1] - h / 2,
  c[0] + w / 2,
  c[1] + h / 2,
];
const overlaps = (a: Box, b: Box): boolean =>
  a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
const insidePolygon = (p: V2, poly: readonly V2[]): boolean => {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i]!, [xj, yj] = poly[j]!;
    if (
      (yi > p[1]) !== (yj > p[1]) &&
      p[0] < (xj - xi) * (p[1] - yi) / (yj - yi) + xi
    ) inside = !inside;
  }
  return inside;
};
/** Ile rogów prostokąta i jego środek leży na zamalowanych ściankach (0–5). */
const insideCount = (b: Box, polys: readonly (readonly V2[])[]): number =>
  ([[b[0], b[1]], [b[2], b[1]], [b[0], b[3]], [b[2], b[3]], [
    (b[0] + b[2]) / 2,
    (b[1] + b[3]) / 2,
  ]] as const)
    .filter((p) => polys.some((poly) => insidePolygon(p, poly))).length;

/** 16 kierunków, posortowanych od najbliższego do `prefer`. */
const directions = (prefer: V2): V2[] =>
  Array.from({ length: 16 }, (_, i): V2 => {
    const a = i * Math.PI / 8;
    return [Math.cos(a), Math.sin(a)];
  }).sort((p, q) =>
    (q[0] * prefer[0] + q[1] * prefer[1]) -
    (p[0] * prefer[0] + p[1] * prefer[1])
  );

/**
 * Wybiera środek etykiety w×h obok punktu `at` (odległość `gap` od brzegu kropki):
 * bez nakładania na `taken`; wśród takich — najmniej na zamalowanych ściankach
 * (gdy `outside`), potem najbliżej kierunku `prefer`.
 */
const place = (
  at: V2,
  w: number,
  h: number,
  gap: number,
  prefer: V2,
  taken: readonly Box[],
  polys: readonly (readonly V2[])[],
  outside: boolean,
): Box => {
  const all: [Box, number, number][] = [];
  directions(prefer).forEach((d, rank) => {
    for (const extra of [0, 0.6, 1.2]) {
      const dist = gap + extra * h;
      const c: V2 = [
        at[0] + d[0] * (dist + w / 2),
        at[1] + d[1] * (dist + h / 2),
      ];
      const b = boxAt(c, w, h);
      if (taken.some((t) => overlaps(t, b))) continue;
      all.push([b, outside ? insideCount(b, polys) : 0, rank + extra * 4]);
    }
  });
  all.sort((p, q) => p[1] - q[1] || p[2] - q[2]);
  return all[0]?.[0] ??
    boxAt(
      [at[0] + prefer[0] * (gap + w / 2), at[1] + prefer[1] * (gap + h / 2)],
      w,
      h,
    );
};

const tagSvg = (b: Box, text: string, color: string, size: number): string =>
  `<g><rect x="${f1(b[0])}" y="${f1(b[1])}" width="${
    f1(b[2] - b[0])
  }" height="${f1(b[3] - b[1])}" rx="5" fill="${color}" stroke="#00000066"/>` +
  `<text x="${f1((b[0] + b[2]) / 2)}" y="${
    f1((b[1] + b[3]) / 2 + size * 0.34)
  }" font-size="${size}" text-anchor="middle" fill="${textOn(color)}" ${FONT}>${
    esc(text)
  }</text></g>`;

// ═══ wspólny rysunek jednego widoku ═════════════════════════════════════════════════════════════

/**
 * Rysuje widoczne ścianki (`faces`) w rzucie `proj` (współrzędne ekranu w px).
 * Punkty tylko na widocznych ściankach; litery osi (przy końcu ⁺) — wszystkie
 * albo tylko na widocznych ściankach (`allAxes`). Rozmiary z `set`.
 */
const drawView = (
  faces: readonly CubeFace[],
  proj: (p: V3) => V2,
  centre: V2,
  allAxes: boolean,
  set: ViewSettings,
): string => {
  const out: string[] = [];
  const visible = (p: V3): boolean => faces.some((f) => onFace(f, p));
  const polys = faces.map((f) => f[2].map(proj));
  for (const [i, f] of faces.entries()) {
    const pts = polys[i]!.map((c) => c.map(f1).join(",")).join(" ");
    out.push(
      `<polygon points="${pts}" fill="${
        FILL[f[1] as "🔴" | "🟢" | "🔵"]
      }" fill-opacity="0.9"/>`,
    );
  }
  for (const f of faces) {
    for (const s of ALL_SEGS) {
      if (!onFace(f, s[0]) || !onFace(f, s[1]) || isCubeEdge(s)) continue;
      const [a, b] = [proj(s[0]), proj(s[1])];
      out.push(
        `<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${
          f1(b[1])
        }" stroke="#9aa0b0" stroke-opacity="0.35" stroke-width="1.2"/>`,
      );
    }
  }
  for (const f of faces) {
    const c = f[2];
    for (let i = 0; i < c.length; i++) {
      const [a, b] = [proj(c[i]!), proj(c[(i + 1) % c.length]!)];
      out.push(
        `<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${
          f1(b[1])
        }" stroke="${BASE[f[1]]}" stroke-width="7" stroke-linecap="round"/>`,
      );
    }
  }
  const R = set.pointRadius;
  const shown = NAMED_POINTS.filter((p) => visible(p[2]));
  // kropki — przeszkody dla wszystkich etykiet
  const taken: Box[] = shown.map((p) => {
    const [x, y] = proj(p[2]);
    return [x - R - 2, y - R - 2, x + R + 2, y + R + 2] as const;
  });
  const labels: string[] = [];
  // etykiety ścianek: przy punkcie środka, zachodzą najwyżej na ćwiartkę kropki
  for (const f of faces) {
    const c = proj(pointByName("p" + f[0])[2]);
    const s = set.faceLabelFont;
    const w = textWidth(f[0], s) + 12, h = s + 8;
    const b: Box = [
      c[0] + R * 0.1,
      c[1] + R * 0.1,
      c[0] + R * 0.1 + w,
      c[1] + R * 0.1 + h,
    ];
    taken.push(b);
    labels.push(tagSvg(b, f[0], BASE[f[1]], s));
  }
  // etykiety punktów: nie zasłaniają żadnej kropki; najchętniej nad punktem
  for (const p of shown) {
    const at = proj(p[2]);
    const s = set.pointLabelFont;
    const w = textWidth(p[0], s) + 12, h = s + 8;
    const b = place(at, w, h, R + 3, [0, -1], taken, polys, false);
    taken.push(b);
    labels.push(tagSvg(b, p[0], colorOf(p), s));
  }
  // litery osi przy końcu ⁺: na zewnątrz zamalowanych ścianek, gdy się da
  const groups = new Map<string, [V2, [string, Hue][]]>();
  for (const a of NAMED_AXES) {
    if (!allAxes && !visible(a[2])) continue;
    const s = proj(a[2]);
    const k = `${Math.round(s[0])},${Math.round(s[1])}`;
    const g = groups.get(k) ?? [s, []];
    g[1].push([a[0], a[1]]);
    groups.set(k, g);
  }
  for (const [at, letters] of groups.values()) {
    const s = set.axisLabelFont;
    const text = letters.map((l) => l[0]).join(" ");
    const w = textWidth(text, s) + 4, h = s + 2;
    const dx = at[0] - centre[0], dy = at[1] - centre[1];
    const len = Math.hypot(dx, dy);
    const prefer: V2 = len < 1 ? [-1, 1] : [dx / len, dy / len];
    const b = place(at, w, h, R + 3, prefer, taken, polys, true);
    taken.push(b);
    // każda litera osobnym napisem (bez `<tspan>` i `paint-order`: nie każdy
    // program, np. ImageMagick, je obsługuje — wtedy zamalowuje litery tłem);
    // obwódka w kolorze tła jako osobny napis pod spodem
    const step = textWidth("x ", s);
    const left = (b[0] + b[2]) / 2 -
      (step * letters.length - textWidth(" ", s)) / 2;
    const y = f1((b[1] + b[3]) / 2 + s * 0.34);
    letters.forEach(([letter, hue], i) => {
      const pos = `x="${
        f1(left + i * step)
      }" y="${y}" font-size="${s}" ${FONT}`;
      labels.push(
        `<text ${pos} fill="${BG}" stroke="${BG}" stroke-width="5" stroke-linejoin="round">${letter}</text>`,
        `<text ${pos} fill="${BASE[hue]}">${letter}</text>`,
      );
    });
  }
  for (const p of shown) {
    const [x, y] = proj(p[2]);
    out.push(
      `<circle cx="${f1(x)}" cy="${f1(y)}" r="${R}" fill="${
        colorOf(p)
      }" stroke="#ffffffcc" stroke-width="2.5"/>`,
    );
  }
  out.push(...labels);
  return out.join("\n");
};

const svg = (w: number, h: number, body: string): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">\n` +
  `<rect width="${w}" height="${h}" fill="${BG}"/>\n${body}\n</svg>\n`;

// ═══ 01 HEX ORT ═════════════════════════════════════════════════════════════════════════════════

/** Kolejność paneli (wiersz: ścianka ⁻, ścianka ⁺) i osie ekranu: [prawo, góra] jako indeksy x=0 y=1 z=2. */
const ORT_ROWS: readonly (readonly [
  minus: string,
  plus: string,
  right: 0 | 1 | 2,
  up: 0 | 1 | 2,
])[] = [
  ["Z⁻", "Z⁺", 0, 1],
  ["X⁻", "X⁺", 1, 2],
  ["Y⁻", "Y⁺", 0, 2],
];

const hexOrt = (): string => {
  const { panel, gap_hor, gap_ver } = SETTINGS.ORT;
  // róg ścianki (λ = 1) leży √2 od środka — przekątna kwadratu = panel
  const TOP = 90, HALF = panel / (2 * Math.SQRT2);
  const parts: string[] = [];
  ORT_ROWS.forEach(([minus, plus, right, up], row) => {
    [minus, plus].forEach((name, col) => {
      const cx = gap_hor + (panel + gap_hor) * col + panel / 2;
      const cy = TOP + gap_ver + (panel + gap_ver) * row + panel / 2;
      const proj = (p: V3): V2 => [cx + p[right] * HALF, cy - p[up] * HALF];
      parts.push(
        drawView([faceByName(name)], proj, [cx, cy], true, SETTINGS.ORT),
      );
    });
  });
  return svg(
    gap_hor + (panel + gap_hor) * 2,
    TOP + gap_ver + (panel + gap_ver) * ORT_ROWS.length,
    `<text x="20" y="62" font-size="56" fill="#ffffff" ${FONT}>#01 HEX</text>\n` +
      parts.join("\n"),
  );
};

// ═══ 02 HEX IZO ═════════════════════════════════════════════════════════════════════════════════

/**
 * Pary widoków: róg w środku (lewy panel — ⁻, prawy — ⁺), róg u góry
 * i róg w lewym górnym narożniku (ustala stronę lewo/prawo).
 */
const IZO_ROWS: readonly (readonly [
  minus: string,
  plus: string,
  up: string,
  upperLeft: string,
])[] = [
  ["pU″⁻", "pU″⁺", "pW″⁻", "pT″⁺"],
  ["pW″⁻", "pW″⁺", "pU″⁻", "pT″⁺"],
  ["pT″⁻", "pT″⁺", "pV″⁺", "pU″⁻"],
  ["pV″⁻", "pV″⁺", "pT″⁺", "pU″⁻"],
];

const dot3 = (a: V3, b: V3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross3 = (
  a: V3,
  b: V3,
): V3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const unit = (a: V3): V3 => {
  const l = Math.hypot(a[0], a[1], a[2]);
  return [a[0] / l, a[1] / l, a[2] / l];
};

const hexIzo = (): string => {
  const { panel, gap_hor, gap_ver } = SETTINGS.IZO;
  // róg sześcianu (λ = 1) leży √2 od środka — wysokość sześciokąta = panel
  const TOP = 90, SCALE = panel / (2 * Math.SQRT2);
  const parts: string[] = [];
  IZO_ROWS.forEach(([minus, plus, upName, leftName], row) => {
    const d = pointByName(minus)[2];
    const upP = pointByName(upName)[2];
    const k = dot3(upP, d) / dot3(d, d);
    const u = unit([upP[0] - k * d[0], upP[1] - k * d[1], upP[2] - k * d[2]]);
    const r0 = unit(cross3(d, u));
    const r: V3 = dot3(pointByName(leftName)[2], r0) < 0
      ? r0
      : [-r0[0], -r0[1], -r0[2]];
    [minus, plus].forEach((centre, col) => {
      const cx = gap_hor + (panel + gap_hor) * col + panel / 2;
      const cy = TOP + gap_ver + (panel + gap_ver) * row + panel / 2;
      const proj = (
        p: V3,
      ): V2 => [cx + dot3(p, r) * SCALE, cy - dot3(p, u) * SCALE];
      const c = pointByName(centre)[2];
      parts.push(
        drawView(
          CUBE_FACES.filter((f) => onFace(f, c)),
          proj,
          [cx, cy],
          false,
          SETTINGS.IZO,
        ),
      );
    });
  });
  return svg(
    gap_hor + (panel + gap_hor) * 2,
    TOP + gap_ver + (panel + gap_ver) * IZO_ROWS.length,
    `<text x="20" y="62" font-size="56" fill="#ffffff" ${FONT}>#02 HEX</text>\n` +
      parts.join("\n"),
  );
};

// ═══ zadania ════════════════════════════════════════════════════════════════════════════════════

const TASKS: Readonly<
  Record<TaskName, readonly [file: string, build: () => string]>
> = {
  "01 HEX ORT": ["drafts/01_HEX_ORT", hexOrt],
  "02 HEX IZO": ["drafts/02_HEX_IZO", hexIzo],
};
const isTask = (s: string): s is TaskName => Object.hasOwn(TASKS, s);

const toWebp = async (svgPath: string, webpPath: string): Promise<void> => {
  try {
    const { success } = await new Deno.Command("magick", {
      args: ["-background", "none", svgPath, webpPath],
    }).output();
    console.log(
      success ? `zapisano ${webpPath}` : `magick: błąd przy ${webpPath}`,
    );
  } catch (e) {
    if (e instanceof Deno.errors.NotFound) {
      console.log("brak `magick` w PATH — pominięto WebP");
    } else throw e;
  }
};

if (import.meta.main) {
  const webp = Deno.args.includes("--webp");
  const asked = Deno.args.filter((a) => a !== "--webp");
  for (const a of asked) {
    if (!isTask(a)) {
      throw new RangeError(
        `Nieznane zadanie "${a}"; są: ${Object.keys(TASKS).join(", ")}`,
      );
    }
  }
  const names: readonly TaskName[] = asked.length > 0
    ? asked.filter(isTask)
    : ["01 HEX ORT", "02 HEX IZO"];
  for (const name of names) {
    const [file, build] = TASKS[name];
    await Deno.writeTextFile(`${file}.svg`, build());
    console.log(`zapisano ${file}.svg`);
    if (webp) await toWebp(`${file}.svg`, `${file}.webp`);
  }
}
