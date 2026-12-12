// ./drafts/d3/raw_points__trait.ts

import { MapStrict , SetStrict } from "../../plugin/collections.ts";
import {
  type Coord,
  fromPointXYZ,
  type PointDelGuard,
  type PointEntry,
  type PointId,
  type PointKey,
  type PointXYZ,
  toPointXYZ,
  type Vec3XYZ,
} from "./types.ts";
import { LogList } from "./log_list.ts";

type Keys = PointKey | Iterable<PointKey>;
type KeysForID = readonly [id: PointId, keys: Keys];
type KeysForXYZ = readonly [xyz: Readonly<Vec3XYZ>, keys: Keys];

const toList = (keys: Keys): readonly PointKey[] =>
  typeof keys === "string" ? [keys] : [...keys];

export abstract class RawPoints {
  // ── wymagane (jak metody traita bez ciała) ──────────────────────

  abstract get size(): number;

  protected abstract readIdByXYZ(xyz: PointXYZ): PointId | undefined;
  protected abstract readIdByKey(key: PointKey): PointId | undefined;
  protected abstract readXYZByID(id: PointId): PointXYZ | undefined;
  protected abstract readXYZByKey(key: PointKey): PointXYZ | undefined;
  protected abstract readKeyByID(
    id: PointId,
  ): ReadonlySet<PointKey> | undefined;
  protected abstract readKeyByXYZ(
    xyz: PointXYZ,
  ): ReadonlySet<PointKey> | undefined;

  /** Zapis nowego punktu bez sprawdzania; zwraca nowe ID. */
  protected abstract writePoint(xyz: PointXYZ): PointId;

  /** Zapis bez sprawdzania (unikalność sprawdza #addKeys). */
  protected abstract writeKey(id: PointId, key: PointKey): void;

  /** Usuwa jeden klucz z jednego punktu, ze wszystkich map. */
  protected abstract removeKey(id: PointId, key: PointKey): void;

  /** Usuwa wszystkie klucze ze wszystkich map. */
  protected abstract removeKeysAll(): void;

  /** Wszystkie istniejące ID. */
  protected abstract readIDs(): Iterable<PointId>;

  /** Usuwa punkt razem z jego kluczami ze wszystkich map. */
  protected abstract removePoint(id: PointId): void;

  // ── domyślne (jak metody traita z ciałem) ───────────────────────

  #delGuards: PointDelGuard[] = [];

  /** Rejestruje strażnika, który może zablokować usunięcie punktu (np. końca odcinka). */
  addDelGuard(guard: PointDelGuard): void {
    this.#delGuards.push(guard);
  }

  /** Sprawdza strażników dla wszystkich ID, dopiero potem usuwa — wszystkie albo żaden. */
  #removePoints(ids: readonly PointId[]): void {
    const unique = new SetStrict(ids);
    for (const id of unique) {
      for (const guard of this.#delGuards) {
        const reason = guard(id);
        if (reason !== undefined) {
          throw new Error(`Nie można usunąć punktu o id ${id}: ${reason}`);
        }
      }
    }
    for (const id of unique) this.removePoint(id);
  }

  #requireID(id: PointId): void {
    if (this.readXYZByID(id) === undefined) {
      throw new RangeError(`Nie ma punktu o id ${id}`);
    }
  }

  #requireXYZ(x: Coord, y: Coord, z: Coord): PointId {
    const id = this.readIdByXYZ(toPointXYZ(x, y, z));
    if (id === undefined) {
      throw new RangeError(`Nie ma punktu o współrzędnych [${x}, ${y}, ${z}]`);
    }
    return id;
  }

  #xyzByID(id: PointId): Readonly<Vec3XYZ> | undefined {
    const xyz = this.readXYZByID(id);
    return xyz === undefined ? undefined : fromPointXYZ(xyz);
  }

  #xyzByKey(key: PointKey): Readonly<Vec3XYZ> | undefined {
    const xyz = this.readXYZByKey(key);
    return xyz === undefined ? undefined : fromPointXYZ(xyz);
  }

  #keyByID(id: PointId): PointKey[] {
    return [...(this.readKeyByID(id) ?? [])];
  }

  #keyByXYZ(x: Coord, y: Coord, z: Coord): PointKey[] {
    return [...(this.readKeyByXYZ(toPointXYZ(x, y, z)) ?? [])];
  }

  /** Najpierw sprawdza wszystkie pary, dopiero potem zapisuje — wszystko albo nic. */
  #addKeys(pairs: readonly (readonly [PointId, readonly PointKey[]])[]): void {
    const batch = new MapStrict<PointKey, PointId>();
    for (const [id, keys] of pairs) {
      for (const key of keys) {
        const owner = this.readIdByKey(key) ?? batch.get(key);
        if (owner !== undefined && owner !== id) {
          throw new Error(`Klucz "${key}" ma już punkt o id ${owner}`);
        }
        batch.set(key, id);
      }
    }
    for (const [id, keys] of pairs) {
      for (const key of keys) {
        this.writeKey(id, key);
      }
    }
  }

  #delKeysOf(id: PointId): void {
    for (const key of this.#keyByID(id)) {
      this.removeKey(id, key);
    }
  }

  // ── punkty ──────────────────────────────────────────────────────

  /** Dodaje nowy punkt. Punkt o tych samych współrzędnych już istniejący → błąd. */
  setPoint(x: Coord, y: Coord, z: Coord): PointId {
    return this.setPoints([[x, y, z]])[0]!;
  }

  /** Dodaje nowe punkty — wszystkie albo żaden. Powtórzone współrzędne → błąd. */
  setPoints(points: readonly Readonly<Vec3XYZ>[]): PointId[] {
    const batch = new SetStrict<PointXYZ>();
    for (const [x, y, z] of points) {
      const xyz = toPointXYZ(x, y, z);
      const owner = this.readIdByXYZ(xyz);
      if (owner !== undefined) {
        throw new Error(`Punkt [${x}, ${y}, ${z}] już istnieje (id ${owner})`);
      }
      if (batch.has(xyz)) {
        throw new Error(`Punkt [${x}, ${y}, ${z}] powtarza się na liście`);
      }
      batch.add(xyz);
    }
    return [...batch].map((xyz) => this.writePoint(xyz));
  }

  getPoint(id: PointId): PointEntry | undefined {
    const xyz = this.#xyzByID(id);
    if (xyz === undefined) return undefined;
    return Object.freeze({ id, xyz, keys: Object.freeze(this.#keyByID(id)) });
  }

  getPoints(): LogList<PointEntry> {
    const result = new LogList<PointEntry>();
    for (const id of this.readIDs()) {
      const entry = this.getPoint(id);
      if (entry !== undefined) result.push(entry);
    }
    return result;
  }

  /** Usuwa punkty razem z ich kluczami — wszystkie albo żaden. ID usuniętego punktu nie wraca. */
  delPointByID(id: PointId): void;
  delPointByID(ids: readonly PointId[]): void;
  delPointByID(arg: PointId | readonly PointId[]): void {
    const ids = typeof arg === "number" ? [arg] : arg;
    for (const id of ids) this.#requireID(id);
    this.#removePoints(ids);
  }

  delPointByKey(key: PointKey): void;
  delPointByKey(keys: readonly PointKey[]): void;
  delPointByKey(arg: PointKey | readonly PointKey[]): void {
    const keys = typeof arg === "string" ? [arg] : arg;
    const ids = keys.map((key) => {
      const id = this.readIdByKey(key);
      if (id === undefined) {
        throw new RangeError(`Nie ma punktu z kluczem "${key}"`);
      }
      return id;
    });
    this.#removePoints(ids);
  }

  delPointByXYZ(x: Coord, y: Coord, z: Coord): void;
  delPointByXYZ(points: readonly Vec3XYZ[]): void;
  delPointByXYZ(...args: Vec3XYZ | [points: readonly Vec3XYZ[]]): void {
    const points: readonly Vec3XYZ[] = args.length === 3 ? [args] : args[0];
    const ids = points.map(([x, y, z]) => this.#requireXYZ(x, y, z));
    this.#removePoints(ids);
  }

  // ── get id ──────────────────────────────────────────────────────

  getIdByXYZ(x: Coord, y: Coord, z: Coord): PointId | undefined;
  getIdByXYZ(points: readonly Vec3XYZ[]): (PointId | undefined)[];
  getIdByXYZ(
    ...args: Vec3XYZ | [points: readonly Vec3XYZ[]]
  ): PointId | undefined | (PointId | undefined)[] {
    if (args.length === 3) return this.readIdByXYZ(toPointXYZ(...args));
    return args[0].map(([x, y, z]) => this.readIdByXYZ(toPointXYZ(x, y, z)));
  }

  getIdByKey(key: PointKey): PointId | undefined;
  getIdByKey(keys: readonly PointKey[]): (PointId | undefined)[];
  getIdByKey(
    arg: PointKey | readonly PointKey[],
  ): PointId | undefined | (PointId | undefined)[] {
    if (typeof arg === "string") return this.readIdByKey(arg);
    return arg.map((key) => this.readIdByKey(key));
  }

  // ── get xyz ─────────────────────────────────────────────────────

  getXYZByID(id: PointId): Readonly<Vec3XYZ> | undefined;
  getXYZByID(ids: readonly PointId[]): (Readonly<Vec3XYZ> | undefined)[];
  getXYZByID(
    arg: PointId | readonly PointId[],
  ): Readonly<Vec3XYZ> | undefined | (Readonly<Vec3XYZ> | undefined)[] {
    if (typeof arg === "number") return this.#xyzByID(arg);
    return arg.map((id) => this.#xyzByID(id));
  }

  getXYZByKey(key: PointKey): Readonly<Vec3XYZ> | undefined;
  getXYZByKey(keys: readonly PointKey[]): (Readonly<Vec3XYZ> | undefined)[];
  getXYZByKey(
    arg: PointKey | readonly PointKey[],
  ): Readonly<Vec3XYZ> | undefined | (Readonly<Vec3XYZ> | undefined)[] {
    if (typeof arg === "string") return this.#xyzByKey(arg);
    return arg.map((key) => this.#xyzByKey(key));
  }

  // ── get key ─────────────────────────────────────────────────────

  getKeyByID(id: PointId): PointKey[];
  getKeyByID(ids: readonly PointId[]): PointKey[][];
  getKeyByID(arg: PointId | readonly PointId[]): PointKey[] | PointKey[][] {
    if (typeof arg === "number") return this.#keyByID(arg);
    return arg.map((id) => this.#keyByID(id));
  }

  getKeyByXYZ(x: Coord, y: Coord, z: Coord): PointKey[];
  getKeyByXYZ(points: readonly Vec3XYZ[]): PointKey[][];
  getKeyByXYZ(
    ...args: Vec3XYZ | [points: readonly Vec3XYZ[]]
  ): PointKey[] | PointKey[][] {
    if (args.length === 3) return this.#keyByXYZ(...args);
    return args[0].map(([x, y, z]) => this.#keyByXYZ(x, y, z));
  }

  // ── set key ─────────────────────────────────────────────────────

  setKeyByID(id: PointId, keys: Keys): void;
  setKeyByID(entries: readonly KeysForID[]): void;
  setKeyByID(...args: KeysForID | [entries: readonly KeysForID[]]): void {
    const entries = args.length === 2 ? [args] : args[0];
    this.#addKeys(entries.map(([id, keys]) => {
      this.#requireID(id);
      return [id, toList(keys)];
    }));
  }

  setKeyByXYZ(x: Coord, y: Coord, z: Coord, keys: Keys): void;
  setKeyByXYZ(entries: readonly KeysForXYZ[]): void;
  setKeyByXYZ(
    ...args: [x: Coord, y: Coord, z: Coord, keys: Keys] | [
      entries: readonly KeysForXYZ[],
    ]
  ): void {
    const entries: readonly KeysForXYZ[] = args.length === 4
      ? [[[args[0], args[1], args[2]], args[3]]]
      : args[0];
    this.#addKeys(entries.map(([[x, y, z], keys]) => [
      this.#requireXYZ(x, y, z),
      toList(keys),
    ]));
  }

  // ── del key ─────────────────────────────────────────────────────

  delKeysAll(): void {
    this.removeKeysAll();
  }

  /** Usuwa podane klucze z punktów, które je mają. */
  delKey(keys: Keys): void {
    for (const key of toList(keys)) {
      const owner = this.readIdByKey(key);
      if (owner !== undefined) this.removeKey(owner, key);
    }
  }

  delKeysOfID(id: PointId): void {
    this.#requireID(id);
    this.#delKeysOf(id);
  }

  delKeysOfXYZ(x: Coord, y: Coord, z: Coord): void {
    this.#delKeysOf(this.#requireXYZ(x, y, z));
  }
}
