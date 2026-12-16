// ./out-gener.ts
//
// Generator widoków sześcianu, ośmiościanu i faz z nazwanymi punktami z `playground.ts`.
// Zadania: TASKS w `out-gener-tasks.ts` (obecnie "01 HEX ORT", "02 HEX IZO", "03 OCT ORT"
// i "05 FAZ ORT");
// wygląd: SETTINGS w `out-gener-confs.ts` (osobno dla rzutów ORT i IZO, z wariantami "__<liczba>").
// Uruchomienie:
//   deno run -A out-gener.ts                 → wszystkie zadania, tylko SVG
//   deno run -A out-gener.ts "01 HEX ORT"    → jedno zadanie
//   deno run -A out-gener.ts --webp          → także WebP (przez `magick`, jeśli jest w PATH)
// Wynik: ./drafts/<file>.svg (i .webp obok), np. ./drafts/01_HEX_ORT.svg.

import { eRawApprox, type Exact, exactToRaw } from "$TypeScriptExtend$";
import { FIRST_KEY, LAST_KEY, type UniqKey } from "$CoreHeap$";
import { K, keys, points, polygons, segments } from "./playground.ts";
import { SETTINGS, type ViewSettings } from "./out-gener-confs.ts";
import { type AxisScope, type Task, TASKS } from "./out-gener-tasks.ts";

// ═══ typy ═══════════════════════════════════════════════════════════════════════════════════════

type V3 = readonly [x: number, y: number, z: number];
type V2 = readonly [x: number, y: number];
type Hue = "🔴" | "🟢" | "🔵" | "🟪" | "⬜" | "🟫" | "🟨" | "⚫";
/** Nazwany punkt: etykieta bez koloru (np. "pE⁺"), kolor, położenie. */
type NamedPoint = readonly [name: string, hue: Hue, xyz: V3];
/** Odcinek: początek, koniec. */
type Seg = readonly [a: V3, b: V3];
/**
 * Ścianka (sześcianu albo ośmiościanu): nazwa (np. "Z⁻", "V⁺"), kolor, rogi po obwodzie,
 * normalna jednostkowa (od ⚫p0 na zewnątrz).
 */
type Face = readonly [
  name: string,
  hue: Hue,
  corners: readonly V3[],
  normal: V3,
];
/** Oś przez ⚫p0: litera, kolor, koniec ⁺. */
type NamedAxis = readonly [letter: string, hue: Hue, minus: V3, plus: V3];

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

/** Wszystkie osie przez ⚫p0 (klucze z jedną literą): od końca ⁻ do końca ⁺. */
const ALL_AXES: readonly NamedAxis[] = ALL_KEYS
  .filter((key) => keys.ownerOf(key)?.[0] === segments)
  .map((key) => labelOf(key))
  .filter((label) => HUES.some((h) => label.startsWith(h)))
  .filter((label) => nameOf(label).length === 1)
  .map((label) => {
    const inner = segments.getByKeyOne(label).inner;
    return [
      nameOf(label),
      hueOf(label),
      v3(inner.get(FIRST_KEY)!.xyz),
      v3(inner.get(LAST_KEY)!.xyz),
    ] as const;
  });
/** Osie opisywane na rysunkach (jak na wzorach): x y z, t u v w, e f k l r s. */
const AXIS_LETTERS = "xyztuvwefklrs";
const NAMED_AXES: readonly NamedAxis[] = ALL_AXES.filter((a) =>
  AXIS_LETTERS.includes(a[0])
);

/** Ścianki sześcianu (fh1–fh6), ośmiościanu (fo1–fo8) i czworościanów (ft1.1–ft8.1). */
const FACE_KEYS = [
  K.fh1_Z_c, //Symbol("🔵fh1 Z⁺ hex")
  K.fh2_Z_a, //Symbol("🔵fh2 Z⁻ hex")
  K.fh3_Y_c, //Symbol("🟢fh3 Y⁺ hex")
  K.fh4_Y_a, //Symbol("🟢fh4 Y⁻ hex")
  K.fh5_X_c, //Symbol("🔴fh5 X⁺ hex")
  K.fh6_X_a, //Symbol("🔴fh6 X⁻ hex")
  K.fo1_T_c, //Symbol("🟪fo1 T⁺ oct")
  K.fo2_T_a, //Symbol("🟪fo2 T⁻ oct")
  K.fo3_V_c, //Symbol("🟫fo3 V⁺ oct")
  K.fo4_V_a, //Symbol("🟫fo4 V⁻ oct")
  K.fo5_W_c, //Symbol("🟨fo5 W⁺ oct")
  K.fo6_W_a, //Symbol("🟨fo6 W⁻ oct")
  K.fo7_U_c, //Symbol("⬜fo7 U⁺ oct")
  K.fo8_U_a, //Symbol("⬜fo8 U⁻ oct")
  K.ft1i1_T_1_c, //Symbol("🟪ft1.1 T′⁺ tet")
  K.ft2i1_T_1_a, //Symbol("🟪ft2.1 T′⁻ tet")
  K.ft3i1_V_1_c, //Symbol("🟫ft3.1 V′⁺ tet")
  K.ft4i1_V_1_a, //Symbol("🟫ft4.1 V′⁻ tet")
  K.ft5i1_W_1_c, //Symbol("🟨ft5.1 W′⁺ tet")
  K.ft6i1_W_1_a, //Symbol("🟨ft6.1 W′⁻ tet")
  K.ft7i1_U_1_c, //Symbol("⬜ft7.1 U′⁺ tet")
  K.ft8i1_U_1_a, //Symbol("⬜ft8.1 U′⁻ tet")
] as const;

const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross3 = (a: V3, b: V3): V3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const dot3 = (a: V3, b: V3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = (a: V3): V3 => {
  const l = Math.hypot(a[0], a[1], a[2]);
  return [a[0] / l, a[1] / l, a[2] / l];
};

const FACES: readonly Face[] = FACE_KEYS.map((key) => {
  const label = labelOf(key);
  const corners = polygons.getByKeyOne(key).corners.map((c) => v3(c.xyz));
  const n = unit(
    cross3(sub3(corners[1]!, corners[0]!), sub3(corners[2]!, corners[0]!)),
  );
  // normalna od ⚫p0 na zewnątrz
  const normal: V3 = dot3(n, corners[0]!) > 0 ? n : [-n[0], -n[1], -n[2]];
  return [label.split(" ")[1]!, hueOf(label), corners, normal] as const;
});

/** Ścianki sześcianu (fh1–fh6): wyznaczają skalę panelu i siatkę pod ośmiościanem. */
const CUBE_FACES: readonly Face[] = FACES.filter((f) =>
  "XYZ".includes(f[0][0]!)
);

const faceByName = (name: string): Face => {
  const face = FACES.find((f) => f[0] === name);
  if (face === undefined) throw new RangeError(`Nie ma ścianki ${name}`);
  return face;
};
const pointByName = (name: string): NamedPoint => {
  const p = NAMED_POINTS.find((q) => q[0] === name);
  if (p === undefined) throw new RangeError(`Nie ma punktu ${name}`);
  return p;
};
/** Punkt `p` leży na prostej przez `a` i `b`. */
const onLine = (p: V3, a: V3, b: V3): boolean => {
  const c = cross3(sub3(b, a), sub3(p, a));
  return Math.hypot(c[0], c[1], c[2]) < EPS;
};
/**
 * Siatka ścianki sześcianu: obrys i wszystkie odcinki z playground.ts leżące na niej
 * (przekątne, linie środkowe…), bez tych, które leżą na obrysie.
 */
const gridOf = (f: Face): Seg[] => {
  const c = f[2];
  const outline = c.map((p, i): Seg => [p, c[(i + 1) % c.length]!]);
  const inner = ALL_SEGS.filter((s) =>
    onFace(f, s[0]) && onFace(f, s[1]) &&
    !outline.some((e) => onLine(s[0], e[0], e[1]) && onLine(s[1], e[0], e[1]))
  );
  return [...outline, ...inner];
};

/** Punkt w płaszczyźnie ścianki i wewnątrz niej (także na krawędzi i w rogu). */
const onFace = (f: Face, p: V3): boolean => {
  const c = f[2];
  if (Math.abs(dot3(sub3(p, c[0]!), f[3])) > EPS) return false;
  // po tej samej stronie każdej krawędzi (niezależnie od kierunku obiegu rogów)
  const sides = c.map((a, i) =>
    dot3(cross3(sub3(c[(i + 1) % c.length]!, a), sub3(p, a)), f[3])
  );
  return sides.every((d) => d > -EPS) || sides.every((d) => d < EPS);
};
const sameV3 = (a: V3, b: V3): boolean =>
  a.every((x, i) => Math.abs(x - b[i]!) < EPS);
/** Odcinek jest krawędzią którejś z `faces` (rysowanej grubo, nie jako linia wewnątrz). */
const isFaceEdge = (faces: readonly Face[], s: Seg): boolean =>
  faces.some((f) =>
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
/** Wypełnienie ścianek (ciemne odcienie koloru ścianki). */
const FILL: Readonly<Record<Exclude<Hue, "⚫">, string>> = {
  "🔴": "#3e2026",
  "🟢": "#1c3226",
  "🔵": "#1c2a40",
  "🟪": "#2e1c3e",
  "⬜": "#34353c",
  "🟫": "#33241c",
  "🟨": "#3a3218",
};
const BG = "#13141b";

const mix = (hex: string, to: number, t: number): string => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return "#" +
    c.map((v) => Math.round(v + (to - v) * t).toString(16).padStart(2, "0"))
      .join("");
};
/**
 * Kolor punktu: środki krawędzi ośmiościanu (np. "pE⁺") i sześcianu (np. "pE′⁺") oraz punkty obok nich (np. "pE″⁺⁻") —
 * pierwsza litera pary (E K R) jaśniejsza, druga (F L S) ciemniejsza.
 */
const colorOf = (p: NamedPoint): string => {
  const base = BASE[p[1]];
  const letter = /^p([EFKLRS])(?:′?[⁺⁻]|″[⁺⁻]{2})$/.exec(p[0])?.[1] ?? "";
  if ("EKR".includes(letter) && letter !== "") return mix(base, 255, 0.35);
  if ("FLS".includes(letter) && letter !== "") return mix(base, 0, 0.3);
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
 * Rysuje pokazane ścianki (`faces`) w rzucie `proj` (współrzędne ekranu w px).
 * Punkty tylko na pokazanych ściankach (także na ich krawędziach i rogach);
 * osie i ich litery — wszystkie (`axisScope` "wszystkie") albo tylko z końcem ⁺
 * na pokazanych ściankach ("na-ściankach"). Rozmiary i co pokazać — z `set`.
 */
const drawView = (
  faces: readonly Face[],
  extraPoints: readonly NamedPoint[],
  view: V3,
  proj: (p: V3) => V2,
  centre: V2,
  axisScope: AxisScope,
  set: ViewSettings,
): string => {
  const out: string[] = [];
  const visible = (p: V3): boolean => faces.some((f) => onFace(f, p));
  const polys = set.showFaces ? faces.map((f) => f[2].map(proj)) : [];
  const axesShown = NAMED_AXES.filter((a) =>
    axisScope === "wszystkie" || visible(a[3])
  );
  const line = (a: V2, b: V2, attrs: string): string =>
    `<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${
      f1(b[1])
    }" ${attrs}/>`;
  if (set.showFaces) {
    for (const [i, f] of faces.entries()) {
      const pts = polys[i]!.map((c) => c.map(f1).join(",")).join(" ");
      out.push(
        `<polygon points="${pts}" fill="${
          f[1] === "⚫" ? BG : FILL[f[1]]
        }" fill-opacity="0.9"/>`,
      );
    }
    // siatka: niepokazane ścianki sześcianu zwrócone do patrzącego (zob. gridOf)
    for (const f of CUBE_FACES) {
      if (faces.includes(f) || dot3(f[3], view) < EPS) continue;
      for (const s of gridOf(f)) {
        out.push(
          line(
            proj(s[0]),
            proj(s[1]),
            `stroke="#9aa0b0" stroke-opacity="0.6" stroke-width="1.5"`,
          ),
        );
      }
    }
    for (const f of faces) {
      for (const s of ALL_SEGS) {
        if (!onFace(f, s[0]) || !onFace(f, s[1]) || isFaceEdge(faces, s)) {
          continue;
        }
        out.push(
          line(
            proj(s[0]),
            proj(s[1]),
            `stroke="#9aa0b0" stroke-opacity="0.35" stroke-width="1.2"`,
          ),
        );
      }
    }
  }
  if (set.showAxes) {
    for (const a of axesShown) {
      const [m, p] = [proj(a[2]), proj(a[3])];
      if (Math.hypot(p[0] - m[0], p[1] - m[1]) < 1) continue; // oś prostopadła do ekranu
      out.push(
        line(
          m,
          p,
          `stroke="${
            BASE[a[1]]
          }" stroke-opacity="0.8" stroke-width="2" stroke-dasharray="10 6"`,
        ),
      );
    }
  }
  if (set.showFaces) {
    for (const f of faces) {
      const c = f[2];
      for (let i = 0; i < c.length; i++) {
        out.push(
          line(
            proj(c[i]!),
            proj(c[(i + 1) % c.length]!),
            `stroke="${BASE[f[1]]}" stroke-width="7" stroke-linecap="round"`,
          ),
        );
      }
    }
  }
  const R = set.pointRadius;
  const shown = NAMED_POINTS.filter((p) =>
    visible(p[2]) || extraPoints.includes(p)
  );
  // kropki — przeszkody dla wszystkich etykiet
  const taken: Box[] = set.showPoints
    ? shown.map((p) => {
      const [x, y] = proj(p[2]);
      return [x - R - 2, y - R - 2, x + R + 2, y + R + 2] as const;
    })
    : [];
  const labels: string[] = [];
  // etykiety ścianek: przy punkcie środka, zachodzą najwyżej na ćwiartkę kropki
  for (const f of set.showFaceLabels ? faces : []) {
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
  for (const p of set.showPointLabels ? shown : []) {
    const at = proj(p[2]);
    const s = set.pointLabelFont;
    const w = textWidth(p[0], s) + 12, h = s + 8;
    const b = place(at, w, h, R + 3, [0, -1], taken, polys, false);
    taken.push(b);
    labels.push(tagSvg(b, p[0], colorOf(p), s));
  }
  // litery osi przy końcu ⁺: na zewnątrz zamalowanych ścianek, gdy się da
  const groups = new Map<string, [V2, [string, Hue][]]>();
  for (const a of set.showAxisLabels ? axesShown : []) {
    const s = proj(a[3]);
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
  for (const p of set.showPoints ? shown : []) {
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

// ═══ odczyt konfiguracji zadania ════════════════════════════════════════════════════════════════

const supSign = (t: string): string => t.replace("-", "⁻").replace("+", "⁺");

/** "Z- Z+ | X- X+" → [["Z-", "Z+"], ["X-", "X+"]] */
const parseGrid = (spec: string): string[][] =>
  spec.split("|").map((row) => row.trim().split(/\s+/).filter((t) => t !== ""));

/** "Z- [x+ y+] Z+ [x+ y+] | …" → mapa: panel → lista w nawiasie */
const parseBrackets = (spec: string): Map<string, string[]> => {
  const out = new Map<string, string[]>();
  for (const m of spec.matchAll(/(\S+)\s*\[([^\]]*)\]/g)) {
    out.set(m[1]!, m[2]!.trim().split(/\s+/).filter((t) => t !== ""));
  }
  return out;
};

/**
 * Nazwa z zapisu w zadaniu: liczba znaków na końcu = 1 + liczba primów,
 * np. "V+" → "V⁺", "V++" → "V′⁺", "pT----" → "pT‴⁻", "pZ-" → "pZ⁻".
 */
const nameOfToken = (token: string): string => {
  const m = /^([^+-]+)(\++|-+)$/.exec(token);
  if (m === null || m[2]!.length > 4) {
    throw new RangeError(`Nieznany zapis "${token}"`);
  }
  const primes = ["", "′", "″", "‴"][m[2]!.length - 1]!;
  return m[1]! + primes + (m[2]![0] === "+" ? "⁺" : "⁻");
};

/** Kierunek patrzenia: środek ścianki ("Z-" → 🔵pZ⁻) albo róg ("U-" → ⬜pU‴⁻). */
const panelDirection = (token: string): V3 => {
  const letter = token[0] ?? "";
  if ("XYZ".includes(letter)) return pointByName("p" + supSign(token))[2];
  if ("TUVW".includes(letter)) {
    return pointByName("p" + letter + "‴" + supSign(token.slice(1)))[2];
  }
  throw new RangeError(`Nieznany panel "${token}"`);
};

/** "x+" → kierunek do końca ⁺ osi x */
const axisDirection = (token: string): V3 => {
  const a = ALL_AXES.find((q) => q[0] === token[0]);
  if (a === undefined || (token[1] !== "+" && token[1] !== "-")) {
    throw new RangeError(`Nieznana oś "${token}"`);
  }
  return token[1] === "+" ? a[3] : a[2];
};

/** p·a + q·b */
const comb = (a: V3, p: number, b: V3, q: number): V3 => [
  a[0] * p + b[0] * q,
  a[1] * p + b[1] * q,
  a[2] * p + b[2] * q,
];
/** część `a` prostopadła do kierunku jednostkowego `d` */
const reject = (a: V3, d: V3): V3 => {
  const k = dot3(a, d);
  return [a[0] - k * d[0], a[1] - k * d[1], a[2] - k * d[2]];
};

/** Ustawienia zadania: SETTINGS[type] albo, z `conf`, SETTINGS["<type>__<conf>"]. */
const settingsOf = (task: Task): ViewSettings => {
  const name = task.conf === undefined
    ? task.type
    : `${task.type}__${task.conf}`;
  const found = Object.entries(SETTINGS).find(([k]) => k === name);
  if (found === undefined) {
    throw new RangeError(`${task.name}: brak ustawień "${name}" w SETTINGS`);
  }
  return found[1];
};

/** Obrót panelu z `turn` (1 = pełny obrót przeciwnie do wskazówek zegara), w radianach. */
const turnAngle = (
  task: Task,
  turns: Map<string, string[]>,
  token: string,
): number => {
  const t = turns.get(token);
  if (t === undefined) return 0;
  const n = Number(t[0]);
  if (t.length !== 1 || !Number.isFinite(n) || n < -1 || n > 1) {
    throw new RangeError(
      `${task.name}: obrót panelu "${token}" ma być jedną liczbą od -1 do 1`,
    );
  }
  return 2 * Math.PI * n;
};

// ═══ rysunek zadania ════════════════════════════════════════════════════════════════════════════

const renderTask = (task: Task): string => {
  const set = settingsOf(task);
  const { panel, gap_hor, gap_ver } = set;
  const grid = parseGrid(task.panels);
  const axes = parseBrackets(task.axes);
  const faces = parseBrackets(task.faces);
  const turns = parseBrackets(task.turn ?? "");
  for (const token of turns.keys()) {
    if (!grid.some((row) => row.includes(token))) {
      throw new RangeError(
        `${task.name}: obrót dla nieznanego panelu "${token}"`,
      );
    }
  }
  const cols = Math.max(...grid.map((r) => r.length));
  const TOP = 90;
  const parts: string[] = [];
  grid.forEach((row, r) => {
    row.forEach((token, c) => {
      const ax = axes.get(token), fs = faces.get(token);
      if (ax === undefined || ax.length !== 2) {
        throw new RangeError(
          `${task.name}: brak osi [w prawo, w górę] dla "${token}"`,
        );
      }
      if (fs === undefined) {
        throw new RangeError(`${task.name}: brak ścianek dla "${token}"`);
      }
      // osie ekranu: w prawo i w górę, obie prostopadłe do kierunku patrzenia
      const d = unit(panelDirection(token));
      const right0 = unit(reject(axisDirection(ax[0]!), d));
      const up0 = unit(reject(axisDirection(ax[1]!), d));
      if (Math.abs(dot3(axisDirection(ax[0]!), d)) > EPS) {
        throw new RangeError(
          `${task.name}: oś w prawo "${
            ax[0]
          }" nie leży w płaszczyźnie ekranu panelu "${token}"`,
        );
      }
      if (Math.abs(dot3(right0, up0)) > EPS) {
        throw new RangeError(
          `${task.name}: osie "${ax[0]}" i "${
            ax[1]
          }" nie są prostopadłe na panelu "${token}"`,
        );
      }
      // obrót rysunku (etykiety zostają poziome): przeciwnie do wskazówek zegara o `a`
      const a = turnAngle(task, turns, token);
      const [cos, sin] = [Math.cos(a), Math.sin(a)];
      const right = comb(right0, cos, up0, -sin);
      const up = comb(right0, sin, up0, cos);
      // `panel` = średnica okręgu o środku w ⚫p0, na którym leżą rogi sześcianu
      // (niezależnie od tego, które ścianki są pokazane)
      // w `faces`: ścianki ("Z-", "V+", "V++") i dodatkowe punkty ("pZ-")
      const shownFaces = fs.filter((t) => !t.startsWith("p")).map((t) =>
        faceByName(nameOfToken(t))
      );
      const extraPoints = fs.filter((t) => t.startsWith("p")).map((t) =>
        pointByName(nameOfToken(t))
      );
      const corners = CUBE_FACES.flatMap((f) => f[2]);
      const reach = Math.max(
        ...corners.map((p) => Math.hypot(dot3(p, right), dot3(p, up))),
      );
      const scale = panel / 2 / reach;
      const cx = gap_hor + (panel + gap_hor) * c + panel / 2;
      const cy = TOP + gap_ver + (panel + gap_ver) * r + panel / 2;
      const proj = (p: V3): V2 => [
        cx + dot3(p, right) * scale,
        cy - dot3(p, up) * scale,
      ];
      parts.push(
        drawView(
          shownFaces,
          extraPoints,
          d,
          proj,
          [cx, cy],
          task.show.axes,
          set,
        ),
      );
    });
  });
  const title = "#" + task.name;
  return svg(
    gap_hor + (panel + gap_hor) * cols,
    TOP + gap_ver + (panel + gap_ver) * grid.length,
    `<text x="20" y="62" font-size="56" fill="#ffffff" ${FONT}>${
      esc(title)
    }</text>\n` + parts.join("\n"),
  );
};

// ═══ uruchomienie ═══════════════════════════════════════════════════════════════════════════════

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
    if (!TASKS.some((t) => t.name === a)) {
      throw new RangeError(
        `Nieznane zadanie "${a}"; są: ${TASKS.map((t) => t.name).join(", ")}`,
      );
    }
  }
  const chosen = asked.length > 0
    ? TASKS.filter((t) => asked.includes(t.name))
    : TASKS;
  for (const task of chosen) {
    const file = `drafts/${task.file}`;
    await Deno.writeTextFile(`${file}.svg`, renderTask(task));
    console.log(`zapisano ${file}.svg`);
    if (webp) await toWebp(`${file}.svg`, `${file}.webp`);
  }
}
