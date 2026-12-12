// ./drafts/d3_segments.ts

import { HeapRawSegments } from "./d3/heap_raw_segments__impl.ts";
import { addSegmentsWithPointsEqualDivisor } from "./data.ts";
import { MapStrict , SetStrict } from "../plugin/collections.ts";

const segments = new HeapRawSegments(addSegmentsWithPointsEqualDivisor(1));
const points = segments.points;

//points.getPoints().log();
//segments.getSegments().log();
//// końce podane współrzędnymi; brakujące punkty trafiają do `points`
//const s0 = segments.setSegment([0, 0, 0], [4, 0, 0]);
//const s1 = segments.setSegment([0, 0, 0], [0, 2, 2]);
//segments.setKeyByID(s0, "oś X");
//console.log(points.size); // 3
//
//// A→B i B→A to ten sam odcinek
//console.log(segments.getIdByEnds([4, 0, 0], [0, 0, 0])); // 0
//try {
//  segments.setSegment([4, 0, 0], [0, 0, 0]);
//} catch (e) {
//  console.error((e as Error).message); // już istnieje (id 0)
//}
//
//// punkty na odcinku: dokładnie na nim, między końcami
//segments.setInnerByID(s0, [[3, 0, 0], [1, 0, 0]]);
//segments.setInnerByID(s1, [0, 1, 1]);
//try {
//  segments.setInnerByID(s0, [5, 0, 0]); // poza odcinkiem
//} catch (e) {
//  console.error((e as Error).message);
//}
//console.log(segments.getInnerByID(s0).map((p) => p.t)); // [0.25, 0.75]
//
//// zwrot
//segments.flipByID(s0);
//console.log(segments.getEndsByID(s0)); // [[4, 0, 0], [0, 0, 0]]
//console.log(segments.getInnerByID(s0).map((p) => p.xyz)); // [[3, 0, 0], [1, 0, 0]]
//segments.setStartByID(s0, [0, 0, 0]);
//console.log(segments.getLineByID(s0)); // [[0, 0, 0], [4, 0, 0]]
//
//// punktu należącego do odcinka nie da się usunąć
//try {
//  points.delPointByXYZ(1, 0, 0);
//} catch (e) {
//  console.error((e as Error).message);
//}
//
//segments.delSegmentByKey("oś X");
//points.delPointByXYZ(1, 0, 0); // teraz wolno
//console.log(segments.getSegments());
