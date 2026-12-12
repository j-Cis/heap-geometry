// ./drafts/d3/heap_raw_segments__impl.ts

import { MapStrict , SetStrict } from "../../plugin/collections.ts";
import { HeapPoints } from "./heap_raw_points__impl.ts";
import type { RawPoints } from "./raw_points__trait.ts";
import { RawSegments } from "./raw_segments__trait.ts";
import { toExact } from "./exact/coord.ts";
import { approxE } from "./exact/exact.ts";
import {
  FIRST_KEY,
  type InnerKey,
  LAST_KEY,
  type SegmentId,
  type SegmentKey,
  type SegmentKeys,
  type SegmentPair,
  type SegmentsInit,
  toSegmentPair,
  type VectorSense,
} from "./segment_types.ts";
import type { PointId } from "./types.ts";

export class HeapSegments extends RawSegments {
  /** Wszystkie punkty odcinka razem z końcami: { inc, dec } → ID punktu. */
  #innerByID = new MapStrict<SegmentId, MapStrict<InnerKey, PointId>>();
  #senseByID = new MapStrict<SegmentId, VectorSense>();
  #idByPair = new MapStrict<SegmentPair, SegmentId>();
  #idByKey = new MapStrict<SegmentKey, SegmentId>();
  #keyByID = new MapStrict<SegmentId, SegmentKeys>();
  #segmentsByPoint = new MapStrict<PointId, SetStrict<SegmentId>>();
  #nextID: SegmentId = 0;

  /**
   * `segments`: odcinki z dzielnikami (np. `map` z data.ts).
   * `points`: magazyn punktów; bez niego powstaje nowy `HeapPoints`.
   */
  constructor(
    segments: SegmentsInit = [],
    points: RawPoints = new HeapPoints(),
  ) {
    super(points);
    this.setSegmentsWithDivisors(segments);
  }

  override get size(): number {
    return this.#innerByID.size;
  }

  #link(pointId: PointId, id: SegmentId): void {
    let set = this.#segmentsByPoint.get(pointId);
    if (set === undefined) {
      set = new SetStrict<SegmentId>();
      this.#segmentsByPoint.set(pointId, set);
    }
    set.add(id);
  }

  #unlink(pointId: PointId, id: SegmentId): void {
    const set = this.#segmentsByPoint.get(pointId);
    if (set === undefined) return;
    set.delete(id);
    if (set.size === 0) this.#segmentsByPoint.delete(pointId);
  }

  protected override readIDs(): Iterable<SegmentId> {
    return this.#innerByID.keys();
  }

  protected override readIdByPair(pair: SegmentPair): SegmentId | undefined {
    return this.#idByPair.get(pair);
  }

  protected override readIdByKey(key: SegmentKey): SegmentId | undefined {
    return this.#idByKey.get(key);
  }

  protected override readSenseByID(
    id: SegmentId,
  ): VectorSense | undefined {
    return this.#senseByID.get(id);
  }

  protected override readKeyByID(
    id: SegmentId,
  ): ReadonlySet<SegmentKey> | undefined {
    return this.#keyByID.get(id);
  }

  protected override readInnerByID(
    id: SegmentId,
  ): ReadonlyMap<InnerKey, PointId> | undefined {
    return this.#innerByID.get(id);
  }

  protected override readSegmentsOfPoint(
    pointId: PointId,
  ): ReadonlySet<SegmentId> | undefined {
    return this.#segmentsByPoint.get(pointId);
  }

  protected override writeSegment(first: PointId, last: PointId): SegmentId {
    const pair = toSegmentPair(first, last);
    if (this.#idByPair.has(pair)) {
      throw new Error(`Odcinek ${pair} już istnieje — nie można go nadpisać`);
    }
    const id = this.#nextID++;
    this.#innerByID.set(
      id,
      new MapStrict<InnerKey, PointId>([[FIRST_KEY, first], [LAST_KEY, last]]),
    );
    this.#senseByID.set(id, "inc");
    this.#idByPair.set(pair, id);
    this.#link(first, id);
    this.#link(last, id);
    return id;
  }

  protected override writeSense(id: SegmentId, sense: VectorSense): void {
    if (!this.#innerByID.has(id)) {
      throw new RangeError(`Nie ma odcinka o id ${id}`);
    }
    this.#senseByID.set(id, sense);
  }


  protected override writeKey(id: SegmentId, key: SegmentKey): void {
    let keys = this.#keyByID.get(id);
    if (keys === undefined) {
      keys = new SetStrict<SegmentKey>();
      this.#keyByID.set(id, keys);
    }
    keys.add(key);
    this.#idByKey.set(key, id);
  }

  protected override removeKey(id: SegmentId, key: SegmentKey): void {
    const keys = this.#keyByID.get(id);
    if (keys !== undefined) {
      keys.delete(key);
      if (keys.size === 0) this.#keyByID.delete(id);
    }
    if (this.#idByKey.get(key) === id) this.#idByKey.delete(key);
  }

  protected override removeKeysAll(): void {
    this.#idByKey.clear();
    this.#keyByID.clear();
  }

  /** Wstawia punkt i układa punkty odcinka od pierwszego do ostatniego (rosnące `inc`). */
  protected override writeInner(
    id: SegmentId,
    key: InnerKey,
    pointId: PointId,
  ): void {
    const inner = this.#innerByID.get(id);
    if (inner === undefined) throw new RangeError(`Nie ma odcinka o id ${id}`);
    const sorted = [...inner, [key, pointId] as const].sort(([a], [b]) =>
      approxE(toExact(a.inc)) - approxE(toExact(b.inc))
    );
    this.#innerByID.set(id, new MapStrict(sorted));
    this.#link(pointId, id);
  }

  protected override removeInner(id: SegmentId, pointId: PointId): void {
    const inner = this.#innerByID.get(id);
    if (inner === undefined) return;
    for (const [key, pid] of inner) {
      if (pid === pointId) {
        inner.delete(key);
        this.#unlink(pointId, id);
        return;
      }
    }
  }

  protected override removeSegment(id: SegmentId): void {
    const inner = this.#innerByID.get(id);
    if (inner === undefined) return;
    const first = inner.get(FIRST_KEY);
    const last = inner.get(LAST_KEY);
    for (const pointId of inner.values()) this.#unlink(pointId, id);
    for (const key of this.#keyByID.get(id) ?? []) {
      this.#idByKey.delete(key);
    }
    if (first !== undefined && last !== undefined) {
      this.#idByPair.delete(toSegmentPair(first, last));
    }
    this.#innerByID.delete(id);
    this.#keyByID.delete(id);
    this.#senseByID.delete(id);
  }
}
