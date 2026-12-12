// ./drafts/d3/raw_segments__trait.ts

import {
  MapStrict,
  ReadonlyMapStrict,
  SetStrict,
} from "../../plugin/collections.ts";
import type { RawPoints } from "./raw_points__trait.ts";
import {
  FIRST_KEY,
  hasKeys,
  type InnerKey,
  type InnerPoint,
  type InnerPoints,
  LAST_KEY,
  type SegmentEnds,
  type SegmentEntry,
  type SegmentId,
  type SegmentKey,
  type SegmentLine,
  type SegmentPair,
  type SegmentsInit,
  type SegmentXYZ,
  toSegmentPair,
  type VectorSense,
} from "./types.ts";
import {
  type EqualDivisor,
  type PointId,
  toPointXYZ,
  type Vec3XYZ,
} from "./types.ts";
import {
  cross,
  dot,
  type ExactVec3,
  isPositive,
  isZero,
  lerp,
  sub,
  toCoordVec,
  toExactVec,
} from "./vec3.ts";
import { toCoord, toExact } from "./exact/coord.ts";
import {
  eApprox,
  eInv,
  eIsZero,
  eMul,
  eSub,
  type Exact,
  exactInt,
  exactOf,
} from "./exact/exact.ts";
import { fr } from "$TypeScriptExtend$";
import { LogList } from "./log_list.ts";

type XYZ = Readonly<Vec3XYZ>;
type Keys = SegmentKey | Iterable<SegmentKey>;
type KeysForID = readonly [id: SegmentId, keys: Keys];
type KeysForEnds = readonly [start: XYZ, end: XYZ, keys: Keys];

const toList = (keys: Keys): readonly SegmentKey[] =>
  typeof keys === "string" ? [keys] : [...keys];

const isXYZ = (v: XYZ | readonly XYZ[]): v is XYZ => !Array.isArray(v[0]);

const requireDivisors = (divisors: Iterable<EqualDivisor>): EqualDivisor[] => {
  const list = [...divisors];
  for (const n of list) {
    if (!Number.isInteger(n) || n < 1) {
      throw new RangeError(`Dzielnik ${n} musi być liczbą całkowitą ≥ 1`);
    }
  }
  return list;
};

const showXYZ = (p: XYZ): string => `[${p[0]}, ${p[1]}, ${p[2]}]`;

export abstract class RawSegments {
  /** Magazyn punktów, w którym leżą końce i punkty wewnętrzne odcinków. */
  readonly points: RawPoints;

  constructor(points: RawPoints) {
    this.points = points;
    // punktu, który jest końcem albo leży na odcinku, nie wolno usunąć
    points.addDelGuard((id) => {
      const segments = this.readSegmentsOfPoint(id);
      if (segments === undefined || segments.size === 0) return undefined;
      return `należy do odcinków o id ${[...segments].join(", ")}`;
    });
  }

  // ── wymagane (jak metody traita bez ciała) ──────────────────────

  abstract get size(): number;

  protected abstract readIDs(): Iterable<SegmentId>;
  protected abstract readIdByPair(pair: SegmentPair): SegmentId | undefined;
  protected abstract readIdByKey(key: SegmentKey): SegmentId | undefined;
  protected abstract readSenseByID(id: SegmentId): VectorSense | undefined;
  protected abstract readKeyByID(
    id: SegmentId,
  ): ReadonlySet<SegmentKey> | undefined;
  /**
   * Wszystkie punkty odcinka razem z końcami: { inc, dec } → ID punktu.
   * Pierwszy punkt pod `FIRST_KEY`, ostatni pod `LAST_KEY`.
   */
  protected abstract readInnerByID(
    id: SegmentId,
  ): ReadonlyMap<InnerKey, PointId> | undefined;
  /** Odcinki, których końcem jest punkt albo na których punkt leży. */
  protected abstract readSegmentsOfPoint(
    pointId: PointId,
  ): ReadonlySet<SegmentId> | undefined;

  /**
   * Zapis nowego odcinka bez sprawdzania; zwraca nowe ID.
   * Zapisuje `first` pod `FIRST_KEY`, `last` pod `LAST_KEY` i zwrot "inc".
   */
  protected abstract writeSegment(first: PointId, last: PointId): SegmentId;
  /** Zmiana zwrotu; punkty i ich klucze zostają. */
  protected abstract writeSense(id: SegmentId, sense: VectorSense): void;
  protected abstract writeKey(id: SegmentId, key: SegmentKey): void;
  protected abstract removeKey(id: SegmentId, key: SegmentKey): void;
  protected abstract removeKeysAll(): void;
  /** Zapis punktu na odcinku pod kluczem { inc, dec }. */
  protected abstract writeInner(
    id: SegmentId,
    key: InnerKey,
    pointId: PointId,
  ): void;
  protected abstract removeInner(id: SegmentId, pointId: PointId): void;
  /** Usuwa odcinek z kluczami i punktami wewnętrznymi; same punkty zostają. */
  protected abstract removeSegment(id: SegmentId): void;

  // ── domyślne (jak metody traita z ciałem) ───────────────────────

  #exact(pointId: PointId): ExactVec3 {
    return toExactVec(this.#xyz(pointId));
  }

  /** t = v / d dla v równoległego do d: dokładnie, gdy któraś współrzędna d jest jednowyrazowa. */
  #ratio(v: ExactVec3, d: ExactVec3): Exact | number {
    for (const i of [0, 1, 2] as const) {
      const inv = eIsZero(d[i]) ? undefined : eInv(d[i]);
      if (inv !== undefined) return eMul(v[i], inv);
    }
    return eApprox(dot(v, d)) / eApprox(dot(d, d));
  }

  #xyz(pointId: PointId): XYZ {
    return this.points.getXYZByID(pointId)!;
  }

  #pointID(p: XYZ): PointId | undefined {
    return this.points.getIdByXYZ(p[0], p[1], p[2]);
  }

  #ensurePoint(p: XYZ): PointId {
    return this.#pointID(p) ?? this.points.setPoint(p[0], p[1], p[2]);
  }

  /** Końce: [pierwszy, ostatni] — punkty pod `FIRST_KEY` i `LAST_KEY`. */
  #endsOf(id: SegmentId): SegmentEnds | undefined {
    const inner = this.readInnerByID(id);
    const first = inner?.get(FIRST_KEY);
    const last = inner?.get(LAST_KEY);
    return first === undefined || last === undefined
      ? undefined
      : [first, last];
  }

  #requireID(id: SegmentId): SegmentEnds {
    const ends = this.#endsOf(id);
    if (ends === undefined) throw new RangeError(`Nie ma odcinka o id ${id}`);
    return ends;
  }

  #hasPoint(id: SegmentId, pointId: PointId): boolean {
    return [...(this.readInnerByID(id)?.values() ?? [])].includes(pointId);
  }

  /** Klucz { inc, dec } punktu leżącego na prostej odcinka. */
  #positionKey(ends: SegmentEnds, p: ExactVec3): InnerKey {
    const a = this.#exact(ends[0]);
    const t = this.#ratio(sub(p, a), sub(this.#exact(ends[1]), a));
    return typeof t === "number"
      ? Object.freeze({ inc: t, dec: 1 - t })
      : Object.freeze({
        inc: toCoord(t),
        dec: toCoord(eSub(exactInt(1n), t)),
      });
  }

  #findByEnds(a: XYZ, b: XYZ): SegmentId | undefined {
    const ia = this.#pointID(a);
    const ib = this.#pointID(b);
    if (ia === undefined || ib === undefined) return undefined;
    return this.readIdByPair(toSegmentPair(ia, ib));
  }

  #requireEnds(a: XYZ, b: XYZ): SegmentId {
    const id = this.#findByEnds(a, b);
    if (id === undefined) {
      throw new RangeError(`Nie ma odcinka ${showXYZ(a)}–${showXYZ(b)}`);
    }
    return id;
  }

  #requireKey(key: SegmentKey): SegmentId {
    const id = this.readIdByKey(key);
    if (id === undefined) {
      throw new RangeError(`Nie ma odcinka z kluczem "${key}"`);
    }
    return id;
  }

  /** Końce wg zwrotu: [początek, koniec]. */
  #directed(id: SegmentId): SegmentEnds {
    const [first, last] = this.#requireID(id);
    return this.readSenseByID(id) === "dec" ? [last, first] : [first, last];
  }

  #endsXYZ(ends: SegmentEnds): SegmentXYZ {
    return Object.freeze([this.#xyz(ends[0]), this.#xyz(ends[1])] as const);
  }

  #endsByID(id: SegmentId): SegmentXYZ | undefined {
    return this.#endsOf(id) === undefined
      ? undefined
      : this.#endsXYZ(this.#directed(id));
  }

  #endsByKey(key: SegmentKey): SegmentXYZ | undefined {
    const id = this.readIdByKey(key);
    return id === undefined ? undefined : this.#endsByID(id);
  }

  #keyByID(id: SegmentId): SegmentKey[] {
    return [...(this.readKeyByID(id) ?? [])];
  }

  /** Czy `p` leży na odcinku ściśle między końcami (sprawdzenie dokładne). */
  #liesInside(ends: SegmentEnds, p: XYZ): boolean {
    const a = this.#exact(ends[0]);
    const d = sub(this.#exact(ends[1]), a);
    const v = sub(toExactVec(p), a);
    if (!isZero(cross(d, v))) return false;
    const t = dot(v, d);
    return isPositive(t) && isPositive(eSub(dot(d, d), t));
  }

  /** Wszystkie punkty odcinka (z końcami), od pierwszego do ostatniego. */
  #inner(id: SegmentId): InnerPoints {
    const rows = [...(this.readInnerByID(id) ?? [])]
      .map(([key, pointId]) => {
        const point: InnerPoint = Object.freeze({
          id: pointId,
          xyz: this.#xyz(pointId),
        });
        return [eApprox(toExact(key.inc)), key, point] as const;
      })
      .sort(([p], [q]) => p - q);
    return new ReadonlyMapStrict(rows.map(([, key, point]) => [key, point]));
  }

  #addKeys(pairs: readonly (readonly [SegmentId, readonly SegmentKey[]])[]) {
    const batch = new MapStrict<SegmentKey, SegmentId>();
    for (const [id, keys] of pairs) {
      for (const key of keys) {
        const owner = this.readIdByKey(key) ?? batch.get(key);
        if (owner !== undefined && owner !== id) {
          throw new Error(`Klucz "${key}" ma już odcinek o id ${owner}`);
        }
        batch.set(key, id);
      }
    }
    for (const [id, keys] of pairs) {
      for (const key of keys) this.writeKey(id, key);
    }
  }

  #delKeysOf(id: SegmentId): void {
    for (const key of this.#keyByID(id)) this.removeKey(id, key);
  }

  // ── odcinki ─────────────────────────────────────────────────────

  /** Dodaje odcinek start → end; brakujące punkty dodaje do `points`. */
  setSegment(start: XYZ, end: XYZ): SegmentId {
    return this.setSegments([[start, end]])[0]!;
  }

  /** Dodaje odcinki — wszystkie albo żaden. A→B i B→A to ten sam odcinek. */
  setSegments(list: readonly SegmentXYZ[]): SegmentId[] {
    const batch = new SetStrict<string>();
    for (const [a, b] of list) {
      const ka = toPointXYZ(a[0], a[1], a[2]);
      const kb = toPointXYZ(b[0], b[1], b[2]);
      const name = `${showXYZ(a)}–${showXYZ(b)}`;
      if (ka === kb) {
        throw new Error(`Odcinek ${name} ma oba końce w tym samym miejscu`);
      }
      const owner = this.#findByEnds(a, b);
      if (owner !== undefined) {
        throw new Error(`Odcinek ${name} już istnieje (id ${owner})`);
      }
      const pair = ka < kb ? `${ka}|${kb}` : `${kb}|${ka}`;
      if (batch.has(pair)) {
        throw new Error(`Odcinek ${name} powtarza się na liście`);
      }
      batch.add(pair);
    }
    return list.map(([a, b]) =>
      this.writeSegment(this.#ensurePoint(a), this.#ensurePoint(b))
    );
  }

  getSegment(id: SegmentId): SegmentEntry | undefined {
    const sense = this.readSenseByID(id);
    if (sense === undefined) return undefined;
    return Object.freeze({
      id,
      inner: this.#inner(id),
      keys: Object.freeze(this.#keyByID(id)),
      vectorSense: sense,
    });
  }

  getSegments(): LogList<SegmentEntry> {
    const result = new LogList<SegmentEntry>();
    for (const id of this.readIDs()) {
      const entry = this.getSegment(id);
      if (entry !== undefined) result.push(entry);
    }
    return result;
  }

  /** Usuwa odcinki (punkty zostają) — wszystkie albo żaden. */
  delSegmentByID(id: SegmentId): void;
  delSegmentByID(ids: readonly SegmentId[]): void;
  delSegmentByID(arg: SegmentId | readonly SegmentId[]): void {
    const ids = typeof arg === "number" ? [arg] : arg;
    for (const id of ids) this.#requireID(id);
    for (const id of new SetStrict(ids)) this.removeSegment(id);
  }

  delSegmentByEnds(start: XYZ, end: XYZ): void;
  delSegmentByEnds(list: readonly SegmentXYZ[]): void;
  delSegmentByEnds(
    ...args: [start: XYZ, end: XYZ] | [list: readonly SegmentXYZ[]]
  ): void {
    const list: readonly SegmentXYZ[] = args.length === 2 ? [args] : args[0];
    const ids = list.map(([a, b]) => this.#requireEnds(a, b));
    for (const id of new SetStrict(ids)) this.removeSegment(id);
  }

  delSegmentByKey(key: SegmentKey): void;
  delSegmentByKey(keys: readonly SegmentKey[]): void;
  delSegmentByKey(arg: SegmentKey | readonly SegmentKey[]): void {
    const keys = typeof arg === "string" ? [arg] : arg;
    const ids = keys.map((key) => this.#requireKey(key));
    for (const id of new SetStrict(ids)) this.removeSegment(id);
  }

  /**
   * Dodaje odcinki, dzieli każdy na równe części wg jego dzielników
   * i nadaje etykiety, jeśli podano — wszystko albo nic.
   */
  setSegmentsWithDivisors(init: SegmentsInit): SegmentId[] {
    const entries = [...init].map(([ends, value]) => {
      const [divisors, keys] = hasKeys(value) ? value : [value, []];
      return [ends, requireDivisors(divisors), toList(keys)] as const;
    });
    const owners = new MapStrict<SegmentKey, number>();
    entries.forEach(([, , keys], i) => {
      for (const key of keys) {
        const owner = this.readIdByKey(key);
        if (owner !== undefined) {
          throw new Error(`Klucz "${key}" ma już odcinek o id ${owner}`);
        }
        if ((owners.get(key) ?? i) !== i) {
          throw new Error(`Klucz "${key}" powtarza się na liście`);
        }
        owners.set(key, i);
      }
    });
    const ids = this.setSegments(entries.map(([ends]) => ends));
    ids.forEach((id, i) => {
      const [, divisors, keys] = entries[i]!;
      this.#divide(id, divisors);
      for (const key of keys) this.writeKey(id, key);
    });
    return ids;
  }

  /** Dzieli odcinek na n równych części dla każdego dzielnika n i dodaje punkty podziału. */
  divideByID(id: SegmentId, divisors: Iterable<EqualDivisor>): PointId[] {
    this.#requireID(id);
    return this.#divide(id, requireDivisors(divisors));
  }

  /**
   * Punkt podziału k/n liczony dokładnie (ułamki zwykłe, pierwiastki),
   * więc 2/4 i 3/6 dają ten sam punkt, a wspólne punkty odcinków się łączą.
   */
  #divide(id: SegmentId, divisors: readonly EqualDivisor[]): PointId[] {
    const [start, end] = this.#requireID(id);
    const a = this.#exact(start);
    const b = this.#exact(end);
    const result = new SetStrict<PointId>();
    for (const n of divisors) {
      for (let k = 1; k < n; k++) {
        const t = fr(BigInt(k), BigInt(n));
        const pid = this.#ensurePoint(toCoordVec(lerp(a, b, t)));
        const key: InnerKey = Object.freeze({
          inc: toCoord(exactOf(t)),
          dec: toCoord(exactOf(fr(BigInt(n - k), BigInt(n)))),
        });
        if (!this.#hasPoint(id, pid)) this.writeInner(id, key, pid);
        result.add(pid);
      }
    }
    return [...result];
  }

  // ── zwrot i prosta nośna ────────────────────────────────────────

  #toggle(ids: readonly SegmentId[]): void {
    for (const id of new SetStrict(ids)) {
      this.writeSense(id, this.readSenseByID(id) === "dec" ? "inc" : "dec");
    }
  }

  /** Przełącza zwrot wektora "inc" ↔ "dec" — wszystkie albo żaden. */
  toggleVectorSenseByID(id: SegmentId): void;
  toggleVectorSenseByID(ids: readonly SegmentId[]): void;
  toggleVectorSenseByID(arg: SegmentId | readonly SegmentId[]): void {
    const ids = typeof arg === "number" ? [arg] : arg;
    for (const id of ids) this.#requireID(id);
    this.#toggle(ids);
  }

  toggleVectorSenseByEnds(start: XYZ, end: XYZ): void;
  toggleVectorSenseByEnds(list: readonly SegmentXYZ[]): void;
  toggleVectorSenseByEnds(
    ...args: [start: XYZ, end: XYZ] | [list: readonly SegmentXYZ[]]
  ): void {
    const list: readonly SegmentXYZ[] = args.length === 2 ? [args] : args[0];
    this.#toggle(list.map(([a, b]) => this.#requireEnds(a, b)));
  }

  toggleVectorSenseByKey(key: SegmentKey): void;
  toggleVectorSenseByKey(keys: readonly SegmentKey[]): void;
  toggleVectorSenseByKey(arg: SegmentKey | readonly SegmentKey[]): void {
    const keys = typeof arg === "string" ? [arg] : arg;
    this.#toggle(keys.map((key) => this.#requireKey(key)));
  }

  /** Ustawia zwrot tak, by odcinek zaczynał się w `start` (musi być jego końcem). */
  setStartByID(id: SegmentId, start: XYZ): void {
    const [a, b] = this.#directed(id);
    const s = this.#pointID(start);
    if (s === a) return;
    if (s !== b) {
      throw new RangeError(
        `Punkt ${showXYZ(start)} nie jest końcem odcinka o id ${id}`,
      );
    }
    this.#toggle([id]);
  }

  /** Prosta nośna: [punkt startu, wektor start → end]. */
  getLineByID(id: SegmentId): SegmentLine | undefined {
    if (this.#endsOf(id) === undefined) return undefined;
    const ends = this.#directed(id);
    const a = this.#exact(ends[0]);
    return Object.freeze(
      [this.#xyz(ends[0]), toCoordVec(sub(this.#exact(ends[1]), a))] as const,
    );
  }

  // ── punkty na odcinku ───────────────────────────────────────────

  /** Wszystkie punkty odcinka (z końcami): { inc, dec } → punkt, od pierwszego do ostatniego. */
  getInnerByID(id: SegmentId): InnerPoints {
    return this.#inner(id);
  }

  /**
   * Dodaje punkty leżące dokładnie na odcinku, między końcami — wszystkie albo żaden.
   * Brakujące punkty dodaje do `points`. Zwraca ich ID.
   */
  setInnerByID(id: SegmentId, inner: XYZ | readonly XYZ[]): PointId[] {
    const ends = this.#requireID(id);
    const list: readonly XYZ[] = isXYZ(inner) ? [inner] : inner;
    const batch = new SetStrict<string>();
    for (const p of list) {
      if (!this.#liesInside(ends, p)) {
        throw new RangeError(
          `Punkt ${showXYZ(p)} nie leży na odcinku o id ${id} między końcami`,
        );
      }
      const pid = this.#pointID(p);
      if (pid !== undefined && this.#hasPoint(id, pid)) {
        throw new Error(`Punkt ${showXYZ(p)} już leży na odcinku o id ${id}`);
      }
      const key = toPointXYZ(p[0], p[1], p[2]);
      if (batch.has(key)) {
        throw new Error(`Punkt ${showXYZ(p)} powtarza się na liście`);
      }
      batch.add(key);
    }
    return list.map((p) => {
      const pid = this.#ensurePoint(p);
      this.writeInner(id, this.#positionKey(ends, toExactVec(p)), pid);
      return pid;
    });
  }

  /** Odłącza punkty od odcinka (punkty zostają w `points`) — wszystkie albo żaden. */
  delInnerByID(id: SegmentId, inner: XYZ | readonly XYZ[]): void {
    const [first, last] = this.#requireID(id);
    const list: readonly XYZ[] = isXYZ(inner) ? [inner] : inner;
    const pids = list.map((p) => {
      const pid = this.#pointID(p);
      if (pid === undefined || !this.#hasPoint(id, pid)) {
        throw new RangeError(
          `Punkt ${showXYZ(p)} nie leży na odcinku o id ${id}`,
        );
      }
      if (pid === first || pid === last) {
        throw new RangeError(
          `Punkt ${
            showXYZ(p)
          } jest pierwszym albo ostatnim punktem odcinka o id ${id}`,
        );
      }
      return pid;
    });
    for (const pid of new SetStrict(pids)) this.removeInner(id, pid);
  }

  // ── get id ──────────────────────────────────────────────────────

  getIdByEnds(start: XYZ, end: XYZ): SegmentId | undefined;
  getIdByEnds(list: readonly SegmentXYZ[]): (SegmentId | undefined)[];
  getIdByEnds(
    ...args: [start: XYZ, end: XYZ] | [list: readonly SegmentXYZ[]]
  ): SegmentId | undefined | (SegmentId | undefined)[] {
    if (args.length === 2) return this.#findByEnds(...args);
    return args[0].map(([a, b]) => this.#findByEnds(a, b));
  }

  getIdByKey(key: SegmentKey): SegmentId | undefined;
  getIdByKey(keys: readonly SegmentKey[]): (SegmentId | undefined)[];
  getIdByKey(
    arg: SegmentKey | readonly SegmentKey[],
  ): SegmentId | undefined | (SegmentId | undefined)[] {
    if (typeof arg === "string") return this.readIdByKey(arg);
    return arg.map((key) => this.readIdByKey(key));
  }

  // ── get ends ────────────────────────────────────────────────────

  /** Końce wg zwrotu: [start, end]. */
  getEndsByID(id: SegmentId): SegmentXYZ | undefined;
  getEndsByID(ids: readonly SegmentId[]): (SegmentXYZ | undefined)[];
  getEndsByID(
    arg: SegmentId | readonly SegmentId[],
  ): SegmentXYZ | undefined | (SegmentXYZ | undefined)[] {
    if (typeof arg === "number") return this.#endsByID(arg);
    return arg.map((id) => this.#endsByID(id));
  }

  getEndsByKey(key: SegmentKey): SegmentXYZ | undefined;
  getEndsByKey(keys: readonly SegmentKey[]): (SegmentXYZ | undefined)[];
  getEndsByKey(
    arg: SegmentKey | readonly SegmentKey[],
  ): SegmentXYZ | undefined | (SegmentXYZ | undefined)[] {
    if (typeof arg === "string") return this.#endsByKey(arg);
    return arg.map((key) => this.#endsByKey(key));
  }

  // ── get key ─────────────────────────────────────────────────────

  getKeyByID(id: SegmentId): SegmentKey[];
  getKeyByID(ids: readonly SegmentId[]): SegmentKey[][];
  getKeyByID(
    arg: SegmentId | readonly SegmentId[],
  ): SegmentKey[] | SegmentKey[][] {
    if (typeof arg === "number") return this.#keyByID(arg);
    return arg.map((id) => this.#keyByID(id));
  }

  getKeyByEnds(start: XYZ, end: XYZ): SegmentKey[];
  getKeyByEnds(list: readonly SegmentXYZ[]): SegmentKey[][];
  getKeyByEnds(
    ...args: [start: XYZ, end: XYZ] | [list: readonly SegmentXYZ[]]
  ): SegmentKey[] | SegmentKey[][] {
    const one = (a: XYZ, b: XYZ): SegmentKey[] => {
      const id = this.#findByEnds(a, b);
      return id === undefined ? [] : this.#keyByID(id);
    };
    if (args.length === 2) return one(...args);
    return args[0].map(([a, b]) => one(a, b));
  }

  // ── set key ─────────────────────────────────────────────────────

  setKeyByID(id: SegmentId, keys: Keys): void;
  setKeyByID(entries: readonly KeysForID[]): void;
  setKeyByID(...args: KeysForID | [entries: readonly KeysForID[]]): void {
    const entries = args.length === 2 ? [args] : args[0];
    this.#addKeys(entries.map(([id, keys]) => {
      this.#requireID(id);
      return [id, toList(keys)];
    }));
  }

  setKeyByEnds(start: XYZ, end: XYZ, keys: Keys): void;
  setKeyByEnds(entries: readonly KeysForEnds[]): void;
  setKeyByEnds(
    ...args: [start: XYZ, end: XYZ, keys: Keys] | [
      entries: readonly KeysForEnds[],
    ]
  ): void {
    const entries: readonly KeysForEnds[] = args.length === 3
      ? [args]
      : args[0];
    this.#addKeys(entries.map(([a, b, keys]) => [
      this.#requireEnds(a, b),
      toList(keys),
    ]));
  }

  // ── del key ─────────────────────────────────────────────────────

  delKeysAll(): void {
    this.removeKeysAll();
  }

  delKey(keys: Keys): void {
    for (const key of toList(keys)) {
      const owner = this.readIdByKey(key);
      if (owner !== undefined) this.removeKey(owner, key);
    }
  }

  delKeysOfID(id: SegmentId): void {
    this.#requireID(id);
    this.#delKeysOf(id);
  }

  delKeysOfEnds(start: XYZ, end: XYZ): void {
    this.#delKeysOf(this.#requireEnds(start, end));
  }
}
