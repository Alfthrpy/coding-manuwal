export function combinationSum(candidates: number[], target: number): number[][] {
  // Semua kombinasi unik yang berjumlah target; tiap angka boleh dipakai berulang (LeetCode 39).
  // candidates berisi bilangan positif unik. Diurutkan dulu supaya bisa berhenti lebih awal:
  // begitu satu kandidat melewati sisa target, kandidat yang lebih besar juga pasti melewati.
  const sorted = [...candidates].sort((a, b) => a - b);
  const result: number[][] = [];
  const path: number[] = [];

  const backtrack = (start: number, remain: number): void => {
    if (remain === 0) {
      result.push([...path]);
      return;
    }
    for (let i = start; i < sorted.length; i++) {
      const x = sorted[i]!;
      if (x > remain) break; // pruning: sisanya lebih besar lagi
      path.push(x); // choose
      backtrack(i, remain - x); // explore; i (bukan i + 1) karena boleh dipakai lagi
      path.pop(); // unchoose
    }
  };

  if (target >= 0) backtrack(0, target);
  return result;
}
