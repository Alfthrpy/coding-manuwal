export function maxSubarrayDc(nums: number[]): number {
  // Jumlah subarray kontigu terbesar (tidak kosong) dengan divide & conquer, O(n). Kosong -> 0.
  // Tiap potongan mengembalikan 4 angka: [total, prefix terbaik, suffix terbaik, jawaban terbaik].
  // Gabungan kiri + kanan: subarray terbaik berada di kiri, di kanan, atau MENYEBERANGI tengah
  // (suffix terbaik kiri + prefix terbaik kanan).
  if (nums.length === 0) return 0;

  const solve = (lo: number, hi: number): [number, number, number, number] => {
    // nums[lo..hi), tidak kosong
    if (hi - lo === 1) {
      const x = nums[lo]!;
      return [x, x, x, x];
    }
    const mid = (lo + hi) >> 1;
    const [lTotal, lPre, lSuf, lBest] = solve(lo, mid);
    const [rTotal, rPre, rSuf, rBest] = solve(mid, hi);
    return [
      lTotal + rTotal,
      Math.max(lPre, lTotal + rPre),
      Math.max(rSuf, rTotal + lSuf),
      Math.max(lBest, rBest, lSuf + rPre),
    ];
  };

  return solve(0, nums.length)[3];
}
