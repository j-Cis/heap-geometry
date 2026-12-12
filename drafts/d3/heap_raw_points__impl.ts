// ./drafts/d3/heap_raw_points__impl.ts


import { MapStrict , SetStrict } from "../../plugin/collections.ts";
import { RawPoints } from "./raw_points__trait.ts";
import {
  ORIGIN,
  type PointId,
  type PointKey,
  type PointKeys,
  type PointXYZ,
  type Vec3XYZ,
} from "./types.ts";

export class HeapRawPoints extends RawPoints {
  #idByXYZ = new MapStrict<PointXYZ, PointId>();
  #idByKey = new MapStrict<PointKey, PointId>();
  #xyzByID = new MapStrict<PointId, PointXYZ>();
  #xyzByKey = new MapStrict<PointKey, PointXYZ>();
  #keyByID = new MapStrict<PointId, PointKeys>();
  #keyByXYZ = new MapStrict<PointXYZ, PointKeys>();
  #nextID: PointId = 0;

  /** Zawsze zaczyna od punktu [0, 0, 0] (id 0); `points` to punkty dodatkowe. */
  constructor(points: readonly Readonly<Vec3XYZ>[] = []) {
    super();
    this.setPoints([ORIGIN, ...points]);
  }

  override get size(): number {
    return this.#xyzByID.size;
  }

  protected override readIdByXYZ(xyz: PointXYZ): PointId | undefined {
    return this.#idByXYZ.get(xyz);
  }

  protected override readIdByKey(key: PointKey): PointId | undefined {
    return this.#idByKey.get(key);
  }

  protected override readXYZByID(id: PointId): PointXYZ | undefined {
    return this.#xyzByID.get(id);
  }

  protected override readXYZByKey(key: PointKey): PointXYZ | undefined {
    return this.#xyzByKey.get(key);
  }

  protected override readKeyByID(
    id: PointId,
  ): ReadonlySet<PointKey> | undefined {
    return this.#keyByID.get(id);
  }

  protected override readKeyByXYZ(
    xyz: PointXYZ,
  ): ReadonlySet<PointKey> | undefined {
    return this.#keyByXYZ.get(xyz);
  }

  protected override writePoint(xyz: PointXYZ): PointId {
    if (this.#idByXYZ.has(xyz)) {
      throw new Error(
        `Punkt [${xyz}] już istnieje — ID i współrzędnych nie można nadpisać`,
      );
    }
    const id = this.#nextID++;
    this.#idByXYZ.set(xyz, id);
    this.#xyzByID.set(id, xyz);
    return id;
  }

  protected override writeKey(id: PointId, key: PointKey): void {
    const xyz = this.#xyzByID.get(id)!;
    let keys = this.#keyByID.get(id);
    if (keys === undefined) {
      // jeden wspólny set w #keyByID i #keyByXYZ
      keys = new SetStrict<PointKey>();
      this.#keyByID.set(id, keys);
      this.#keyByXYZ.set(xyz, keys);
    }
    keys.add(key);
    this.#idByKey.set(key, id);
    this.#xyzByKey.set(key, xyz);
  }

  protected override removeKey(id: PointId, key: PointKey): void {
    const xyz = this.#xyzByID.get(id)!;
    const keys = this.#keyByID.get(id);
    if (keys !== undefined) {
      keys.delete(key);
      if (keys.size === 0) {
        this.#keyByID.delete(id);
        this.#keyByXYZ.delete(xyz);
      }
    }
    if (this.#idByKey.get(key) === id) {
      this.#idByKey.delete(key);
      this.#xyzByKey.delete(key);
    }
  }

  protected override removeKeysAll(): void {
    this.#idByKey.clear();
    this.#xyzByKey.clear();
    this.#keyByID.clear();
    this.#keyByXYZ.clear();
  }

  protected override readIDs(): Iterable<PointId> {
    return this.#xyzByID.keys();
  }

  protected override removePoint(id: PointId): void {
    const xyz = this.#xyzByID.get(id);
    if (xyz === undefined) return;
    for (const key of this.#keyByID.get(id) ?? []) {
      this.#idByKey.delete(key);
      this.#xyzByKey.delete(key);
    }
    this.#keyByID.delete(id);
    this.#keyByXYZ.delete(xyz);
    this.#idByXYZ.delete(xyz);
    this.#xyzByID.delete(id);
  }
}
