// ./plugin/number-vec3.spec.ts

import { assert, assertEquals, assertFalse } from "@std/assert";
import { exactRawParse, exactRawText } from "./number-exact.ts";
import {
  cross,
  dot,
  isPositive,
  isZero,
  lerp,
  sub,
  vec3FromRaw,
  vec3ToRaw,
  type Vec3XYZ,
} from "./number-vec3.ts";

const v = (x: Vec3XYZ) => vec3ToRaw(x);

Deno.test("vec3ToRaw / vec3FromRaw — tam i z powrotem", () => {
  assertEquals(vec3FromRaw(v([0, "2/4", "√8"])), [0, "1/2", "2√2"]);
});

Deno.test("vec3FromRaw — wynik zamrożony", () => {
  assert(Object.isFrozen(vec3FromRaw(v([1, 2, 3]))));
});

Deno.test("sub", () => {
  assertEquals(vec3FromRaw(sub(v([1, "1/2", "√2"]), v([1, "1/3", 0]))), [
    0,
    "1/6",
    "√2",
  ]);
});

Deno.test("dot", () => {
  assertEquals(exactRawText(dot(v([1, 2, 3]), v([4, 5, 6]))), "32");
  assertEquals(exactRawText(dot(v(["√2", 0, 0]), v(["√2", 0, 0]))), "2");
});

Deno.test("cross", () => {
  assertEquals(vec3FromRaw(cross(v([1, 0, 0]), v([0, 1, 0]))), [0, 0, 1]);
  assert(isZero(cross(v([1, 1, 1]), v([2, 2, 2]))));
});

Deno.test("isZero", () => {
  assert(isZero(v([0, "0", "√12-2√3"])));
  assertFalse(isZero(v([0, 0, "1/3"])));
});

Deno.test("lerp — punkt podziału, dokładnie", () => {
  assertEquals(vec3FromRaw(lerp(v([0, 0, 0]), v([1, 1, 1]), [1n, 3n])), [
    "1/3",
    "1/3",
    "1/3",
  ]);
  assertEquals(vec3FromRaw(lerp(v([-1, 1, 1]), v([1, -1, -1]), [1n, 6n])), [
    "-2/3",
    "2/3",
    "2/3",
  ]);
  assertEquals(vec3FromRaw(lerp(v([0, 0, -1]), v([0, 0, 1]), [1n, 2n])), [
    0,
    0,
    0,
  ]);
});

Deno.test("isPositive", () => {
  assert(isPositive(exactRawParse("√2-1")));
  assertFalse(isPositive(exactRawParse("1-√2")));
  assertFalse(isPositive(exactRawParse("0")));
});
