// ./drafts/d3/raw_points__trait.ts
import {
  fromPointXYZ,
  type PointEntry,
  type PointId,
  type PointKey,
  type PointXYZ,
  toPointXYZ,
  type Vec3XYZ,
} from "./types.ts";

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

  // ── domyślne (jak metody traita z ciałem) ───────────────────────

  #requireID(id: PointId): void {
    if (this.readXYZByID(id) === undefined) {
      throw new RangeError(`Nie ma punktu o id ${id}`);
    }
  }

  #requireXYZ(x: number, y: number, z: number): PointId {
    const id = this.readIdByXYZ(toPointXYZ(x, y, z));
    if (id === undefined) {
      throw new RangeError(`Nie ma punktu o współrzędnych [${x}, ${y}, ${z}]`);
    }
    return id;
  }

  #xyzByID(id: PointId): Vec3XYZ | undefined {
    const xyz = this.readXYZByID(id);
    return xyz === undefined ? undefined : fromPointXYZ(xyz);
  }

  #xyzByKey(key: PointKey): Vec3XYZ | undefined {
    const xyz = this.readXYZByKey(key);
    return xyz === undefined ? undefined : fromPointXYZ(xyz);
  }

  #keyByID(id: PointId): PointKey[] {
    return [...(this.readKeyByID(id) ?? [])];
  }

  #keyByXYZ(x: number, y: number, z: number): PointKey[] {
    return [...(this.readKeyByXYZ(toPointXYZ(x, y, z)) ?? [])];
  }

  /** Najpierw sprawdza wszystkie pary, dopiero potem zapisuje — wszystko albo nic. */
  #addKeys(pairs: readonly (readonly [PointId, readonly PointKey[]])[]): void {
    const batch = new Map<PointKey, PointId>();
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

  /** Dodaje punkt albo zwraca ID istniejącego. */
  setPoint(x: number, y: number, z: number): PointId {
    const xyz = toPointXYZ(x, y, z);
    return this.readIdByXYZ(xyz) ?? this.writePoint(xyz);
  }

  setPoints(points: readonly Vec3XYZ[]): PointId[] {
    return points.map(([x, y, z]) => this.setPoint(x, y, z));
  }

  getPoint(id: PointId): PointEntry | undefined {
    const xyz = this.#xyzByID(id);
    return xyz === undefined ? undefined : { id, xyz, keys: this.#keyByID(id) };
  }

  getPoints(): PointEntry[] {
    const result: PointEntry[] = [];
    for (let id = 0; id < this.size; id++) {
      const entry = this.getPoint(id);
      if (entry !== undefined) result.push(entry);
    }
    return result;
  }

  // ── get id ──────────────────────────────────────────────────────

  getIdByXYZ(x: number, y: number, z: number): PointId | undefined;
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

  getXYZByID(id: PointId): Vec3XYZ | undefined;
  getXYZByID(ids: readonly PointId[]): (Vec3XYZ | undefined)[];
  getXYZByID(
    arg: PointId | readonly PointId[],
  ): Vec3XYZ | undefined | (Vec3XYZ | undefined)[] {
    if (typeof arg === "number") return this.#xyzByID(arg);
    return arg.map((id) => this.#xyzByID(id));
  }

  getXYZByKey(key: PointKey): Vec3XYZ | undefined;
  getXYZByKey(keys: readonly PointKey[]): (Vec3XYZ | undefined)[];
  getXYZByKey(
    arg: PointKey | readonly PointKey[],
  ): Vec3XYZ | undefined | (Vec3XYZ | undefined)[] {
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

  getKeyByXYZ(x: number, y: number, z: number): PointKey[];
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

  setKeyByXYZ(x: number, y: number, z: number, keys: Keys): void;
  setKeyByXYZ(entries: readonly KeysForXYZ[]): void;
  setKeyByXYZ(
    ...args: [x: number, y: number, z: number, keys: Keys] | [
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

  delKeysOfXYZ(x: number, y: number, z: number): void {
    this.#delKeysOf(this.#requireXYZ(x, y, z));
  }
}
