// ./plugin/number-bigint.ts
//
// Działania pomocnicze na liczbach całkowitych bigint.

/** Wartość bezwzględna. */
export const bigAbs = (a: bigint): bigint => a < 0n ? -a : a;

/** Największy wspólny dzielnik (zawsze ≥ 0). */
export const bigGcd = (a: bigint, b: bigint): bigint => {
  let x = bigAbs(a);
  let y = bigAbs(b);
  while (y !== 0n) [x, y] = [y, x % y];
  return x;
};
