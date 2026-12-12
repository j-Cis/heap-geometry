// ./plugin/number-vec3.spec.ts

import { assert, assertEquals, assertFalse } from "@std/assert";
import { exactRawText } from "./number-exact.ts";
import {
  vec3Cross,
  vec3Dot,
  vec3FromRaw,
  vec3IsZero,
  vec3Lerp,
  vec3Sub,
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

Deno.test("vec3Sub", () => {
  assertEquals(vec3FromRaw(vec3Sub(v([1, "1/2", "√2"]), v([1, "1/3", 0]))), [
    0,
    "1/6",
    "√2",
  ]);
});

Deno.test("vec3Dot", () => {
  assertEquals(exactRawText(vec3Dot(v([1, 2, 3]), v([4, 5, 6]))), "32");
  assertEquals(exactRawText(vec3Dot(v(["√2", 0, 0]), v(["√2", 0, 0]))), "2");
});

Deno.test("vec3Cross", () => {
  assertEquals(vec3FromRaw(vec3Cross(v([1, 0, 0]), v([0, 1, 0]))), [0, 0, 1]);
  assert(vec3IsZero(vec3Cross(v([1, 1, 1]), v([2, 2, 2]))));
});

Deno.test("vec3IsZero", () => {
  assert(vec3IsZero(v([0, "0", "√12-2√3"])));
  assertFalse(vec3IsZero(v([0, 0, "1/3"])));
});

Deno.test("vec3Lerp — punkt podziału, dokładnie", () => {
  assertEquals(vec3FromRaw(vec3Lerp(v([0, 0, 0]), v([1, 1, 1]), [1n, 3n])), [
    "1/3",
    "1/3",
    "1/3",
  ]);
  assertEquals(vec3FromRaw(vec3Lerp(v([-1, 1, 1]), v([1, -1, -1]), [1n, 6n])), [
    "-2/3",
    "2/3",
    "2/3",
  ]);
  assertEquals(vec3FromRaw(vec3Lerp(v([0, 0, -1]), v([0, 0, 1]), [1n, 2n])), [
    0,
    0,
    0,
  ]);
});
