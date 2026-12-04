export function minMaxSplit(nums: number[], k: number): number {
  // Bagi nums (bilangan >= 0) jadi paling banyak k bagian kontigu; minimalkan jumlah bagian terbesar.
  // Binary search pada jawaban: feasible(cap) = "cukup <= k bagian bila tiap bagian berjumlah <= cap".
  // feasible monoton: makin besar cap, makin mudah.
  if (nums.length === 0) return 0;

  const feasible = (cap: number): boolean => {
    let parts = 1;
    let current = 0;
    for (const x of nums) {
      if (current + x > cap) {
        // tidak muat: mulai bagian baru
        parts++;
        current = x;
      } else {
        current += x;
      }
    }
    return parts <= k;
  };

  let lo = Math.max(...nums); // cap < max(nums) mustahil
  let hi = nums.reduce((a, b) => a + b, 0); // cap = sum(nums) selalu cukup (1 bagian)
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (feasible(mid)) {
      hi = mid;
    } else {
      lo = mid + 1;
    }
  }
  return lo;
}
