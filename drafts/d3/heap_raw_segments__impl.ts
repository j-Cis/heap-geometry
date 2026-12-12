// ./drafts/d3/heap_raw_segments__impl.ts

import { MapStrict , SetStrict } from "../../plugin/collections.ts";
import { HeapRawPoints } from "./heap_raw_points__impl.ts";
import type { RawPoints } from "./raw_points__trait.ts";
import { RawSegments } from "./raw_segments__trait.ts";
import {
  type SegmentEnds,
  type SegmentId,
  type SegmentKey,
  type SegmentKeys,
  type SegmentPair,
  type SegmentsInit,
  toSegmentPair,
} from "./segment_types.ts";
import type { PointId } from "./types.ts";

export class HeapRawSegments extends RawSegments {
  #endsByID = new MapStrict<SegmentId, SegmentEnds>();
  #idByPair = new MapStrict<SegmentPair, SegmentId>();
  #idByKey = new MapStrict<SegmentKey, SegmentId>();
  #keyByID = new MapStrict<SegmentId, SegmentKeys>();
  #innerByID = new MapStrict<SegmentId, SetStrict<PointId>>();
  #segmentsByPoint = new MapStrict<PointId, SetStrict<SegmentId>>();
  #nextID: SegmentId = 0;

  /**
   * `segments`: odcinki z dzielnikami (np. `map` z data.ts).
   * `points`: magazyn punktów; bez niego powstaje nowy `HeapRawPoints`.
   */
  constructor(
    segments: SegmentsInit = [],
    points: RawPoints = new HeapRawPoints(),
  ) {
    super(points);
    this.setSegmentsWithDivisors(segments);
  }

  override get size(): number {
    return this.#endsByID.size;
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
    return this.#endsByID.keys();
  }

  protected override readIdByPair(pair: SegmentPair): SegmentId | undefined {
    return this.#idByPair.get(pair);
  }

  protected override readIdByKey(key: SegmentKey): SegmentId | undefined {
    return this.#idByKey.get(key);
  }

  protected override readEndsByID(id: SegmentId): SegmentEnds | undefined {
    return this.#endsByID.get(id);
  }

  protected override readKeyByID(
    id: SegmentId,
  ): ReadonlySet<SegmentKey> | undefined {
    return this.#keyByID.get(id);
  }

  protected override readInnerByID(
    id: SegmentId,
  ): ReadonlySet<PointId> | undefined {
    return this.#innerByID.get(id);
  }

  protected override readSegmentsOfPoint(
    pointId: PointId,
  ): ReadonlySet<SegmentId> | undefined {
    return this.#segmentsByPoint.get(pointId);
  }

  protected override writeSegment(ends: SegmentEnds): SegmentId {
    const pair = toSegmentPair(ends[0], ends[1]);
    if (this.#idByPair.has(pair)) {
      throw new Error(`Odcinek ${pair} już istnieje — nie można go nadpisać`);
    }
    const id = this.#nextID++;
    this.#endsByID.set(id, Object.freeze([ends[0], ends[1]] as const));
    this.#idByPair.set(pair, id);
    this.#link(ends[0], id);
    this.#link(ends[1], id);
    return id;
  }

  protected override writeDirection(id: SegmentId, ends: SegmentEnds): void {
    const old = this.#endsByID.get(id);
    if (old === undefined || old[0] !== ends[1] || old[1] !== ends[0]) {
      throw new Error(`Zmiana zwrotu odcinka ${id} może tylko zamienić końce`);
    }
    this.#endsByID.set(id, Object.freeze([ends[0], ends[1]] as const));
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

  protected override writeInner(id: SegmentId, pointId: PointId): void {
    let inner = this.#innerByID.get(id);
    if (inner === undefined) {
      inner = new SetStrict<PointId>();
      this.#innerByID.set(id, inner);
    }
    inner.add(pointId);
    this.#link(pointId, id);
  }

  protected override removeInner(id: SegmentId, pointId: PointId): void {
    const inner = this.#innerByID.get(id);
    if (inner === undefined || !inner.delete(pointId)) return;
    if (inner.size === 0) this.#innerByID.delete(id);
    this.#unlink(pointId, id);
  }

  protected override removeSegment(id: SegmentId): void {
    const ends = this.#endsByID.get(id);
    if (ends === undefined) return;
    for (const pointId of this.#innerByID.get(id) ?? []) {
      this.#unlink(pointId, id);
    }
    for (const key of this.#keyByID.get(id) ?? []) {
      this.#idByKey.delete(key);
    }
    this.#unlink(ends[0], id);
    this.#unlink(ends[1], id);
    this.#innerByID.delete(id);
    this.#keyByID.delete(id);
    this.#idByPair.delete(toSegmentPair(ends[0], ends[1]));
    this.#endsByID.delete(id);
  }
}
