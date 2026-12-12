// ./drafts/d3/exact/rational.ts

/** Ułamek zwykły: licznik / mianownik, zawsze skrócony, mianownik > 0. */
export type Fraction = readonly [num: bigint, den: bigint];

const absB = (a: bigint): bigint => a < 0n ? -a : a;

export const gcdB = (a: bigint, b: bigint): bigint => {
  let x = absB(a);
  let y = absB(b);
  while (y !== 0n) [x, y] = [y, x % y];
  return x;
};

export const fr = (num: bigint, den: bigint = 1n): Fraction => {
  if (den === 0n) throw new RangeError("Mianownik nie może być zerem");
  if (den < 0n) [num, den] = [-num, -den];
  const g = gcdB(num, den);
  return g > 1n ? [num / g, den / g] : [num, den];
};

export const FR_ZERO: Fraction = [0n, 1n];

export const frAdd = (a: Fraction, b: Fraction): Fraction =>
  fr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);

export const frMul = (a: Fraction, b: Fraction): Fraction =>
  fr(a[0] * b[0], a[1] * b[1]);

export const frNeg = (a: Fraction): Fraction => [-a[0], a[1]];

export const frIsZero = (a: Fraction): boolean => a[0] === 0n;

/** Przybliżenie — tylko do porównań znaku i sortowania, nie do przechowywania. */
export const frApprox = (a: Fraction): number => Number(a[0]) / Number(a[1]);
