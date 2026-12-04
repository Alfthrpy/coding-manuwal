export function combinations(n: number, k: number): number[][] {
  // Semua kombinasi k angka dari 1..n (LeetCode 77), urutan menaik di dalam tiap kombinasi.
  const result: number[][] = [];
  const path: number[] = [];

  const backtrack = (start: number): void => {
    if (path.length === k) {
      result.push([...path]);
      return;
    }
    // Pruning: butuh (k - path.length) angka lagi, jadi angka awal terbesar yang masuk akal
    // adalah n - (k - path.length) + 1. Di luar itu pasti kekurangan angka.
    const lastStart = n - (k - path.length) + 1;
    for (let x = start; x <= lastStart; x++) {
      path.push(x); // choose
      backtrack(x + 1); // explore
      path.pop(); // unchoose
    }
  };

  if (k >= 0 && k <= n) backtrack(1);
  return result;
}
