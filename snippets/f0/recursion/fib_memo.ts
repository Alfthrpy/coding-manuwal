// Memoization manual dengan Map. Hasil bisa melewati 2^53 untuk n > 78, jadi pakai bigint.
export function fib(n: number, memo: Map<number, bigint> = new Map()): bigint {
  if (n < 2) return BigInt(n);
  const cached = memo.get(n);
  if (cached !== undefined) return cached;
  const result = fib(n - 1, memo) + fib(n - 2, memo);
  memo.set(n, result);
  return result;
}
