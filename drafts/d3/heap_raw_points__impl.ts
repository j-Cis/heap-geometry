// ./drafts/d3/heap_raw_points__impl.ts

import { RawPoints } from "./raw_points__trait.ts";
import type {
  PointId,
  PointKey,
  PointKeys,
  PointXYZ,
  Vec3XYZ,
} from "./types.ts";

export class HeapRawPoints extends RawPoints {
  #idByXYZ = new Map<PointXYZ, PointId>();
  #idByKey = new Map<PointKey, PointId>();
  #xyzByID = new Map<PointId, PointXYZ>();
  #xyzByKey = new Map<PointKey, PointXYZ>();
  #keyByID = new Map<PointId, PointKeys>();
  #keyByXYZ = new Map<PointXYZ, PointKeys>();

  constructor(points: readonly Vec3XYZ[] = []) {
    super();
    this.setPoints(points);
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
    const id = this.size;
    this.#idByXYZ.set(xyz, id);
    this.#xyzByID.set(id, xyz);
    return id;
  }

  protected override writeKey(id: PointId, key: PointKey): void {
    const xyz = this.#xyzByID.get(id)!;
    let keys = this.#keyByID.get(id);
    if (keys === undefined) {
      // jeden wspólny Set w #keyByID i #keyByXYZ
      keys = new Set<PointKey>();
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
}
