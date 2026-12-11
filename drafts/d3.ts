// ./drafts/d3.ts

import { HeapRawPoints } from "./d3/heap_raw_points__impl.ts";
import { pointsRawInit,pointsAddKeysByXYZ } from "./d3/points_raw_init.ts";
// import type { RawPoints } from "./d3/raw_points__trait.ts";

// Kod używający tylko "traita", jak `fn f(p: &impl RawPoints)` w Ruście:
//const describe = (p: RawPoints): void => {
//  console.log(p.size, p.getIdByKey("origin"));
//};

const d3RawPoints = new HeapRawPoints([[0, 0, 0], ...pointsRawInit(1)]);
d3RawPoints.setKeyByXYZ(pointsAddKeysByXYZ(1));
// d3RawPoints.setKeyByID(0, ["origin", "O"]);
// d3RawPoints.setKeyByXYZ(1, 1, 1, ["A", "B"]);
// d3RawPoints.setKeyByXYZ(pointsAddKeysByXYZ(1));

//describe(d3RawPoints); // 15 0
console.log(d3RawPoints.getPoints()); // [[0, 0, 0], [0, 0, 1], [0, 0, -1], [0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [1, -1, -1], [-1, 1, 1], [-1, -1, 1], [1, 1, -1], [-1, 1, -1], [1, -1, 1], [1, 1, 1], [-1, -1, -1]]
// console.log(d3RawPoints.getIdByXYZ(1, 1, 1)); // 13
// console.log(d3RawPoints.getIdByKey(["A", "O", "brak"])); // [13, 0, undefined]
// console.log(d3RawPoints.getXYZByID([13, 14])); // [[1, 1, 1], [-1, -1, -1]]
// console.log(d3RawPoints.getXYZByKey("A")); // [1, 1, 1]
// console.log(d3RawPoints.getKeyByID([13, 14])); // [["A", "B", "pT⁺"], ["pT⁻"]]
// console.log(d3RawPoints.getKeyByXYZ(0, 0, 0)); // ["origin", "O"]
// console.log(d3RawPoints.getIdByKey(["pZ⁺", "pT⁻"])); // [1, 14]
// 
// try {
//   d3RawPoints.setKeyByID(1, ["C", "origin"]); // błąd: "origin" ma już punkt 0
// } catch (e) {
//   console.error((e as Error).message);
// }
// console.log(d3RawPoints.getIdByKey("C")); // undefined — nic nie zostało dodane
// 
// d3RawPoints.delKey("A");
// console.log(d3RawPoints.getKeyByID(13)); // ["B", "pT⁺"]
// 
// d3RawPoints.delKeysOfXYZ(0, 0, 0);
// console.log(d3RawPoints.getIdByKey("origin")); // undefined
// 
// d3RawPoints.delKeysAll();
// console.log(d3RawPoints.getPoints());
