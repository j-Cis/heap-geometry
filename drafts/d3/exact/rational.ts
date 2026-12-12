// ./drafts/d3/exact/rational.ts

/** Ułamek zwykły: licznik / mianownik, zawsze skrócony, mianownik > 0. */
export type Rational = readonly [num: bigint, den: bigint];

const absB = (a: bigint): bigint => a < 0n ? -a : a;

export const gcdB = (a: bigint, b: bigint): bigint => {
  let x = absB(a);
  let y = absB(b);
  while (y !== 0n) [x, y] = [y, x % y];
  return x;
};

export const rat = (num: bigint, den: bigint = 1n): Rational => {
  if (den === 0n) throw new RangeError("Mianownik nie może być zerem");
  if (den < 0n) [num, den] = [-num, -den];
  const g = gcdB(num, den);
  return g > 1n ? [num / g, den / g] : [num, den];
};

export const R_ZERO: Rational = [0n, 1n];

export const addR = (a: Rational, b: Rational): Rational =>
  rat(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);

export const mulR = (a: Rational, b: Rational): Rational =>
  rat(a[0] * b[0], a[1] * b[1]);

export const negR = (a: Rational): Rational => [-a[0], a[1]];

export const isZeroR = (a: Rational): boolean => a[0] === 0n;

/** Przybliżenie — tylko do porównań znaku i sortowania, nie do przechowywania. */
export const approxR = (a: Rational): number => Number(a[0]) / Number(a[1]);
