export function realBinarySearch(
  lo: number,
  hi: number,
  pred: (x: number) => boolean,
  iterations = 100,
): number {
  // Nilai real terkecil x di [lo, hi] dengan pred(x) true (pred monoton: false ... true).
  // Pakai jumlah iterasi tetap, bukan `while (hi - lo > eps)`: tidak bisa macet karena
  // presisi float. 100 iterasi menyempitkan rentang 2^-100 kali, lebih dari cukup untuk double.
  // Syarat: pred(hi) true.
  for (let i = 0; i < iterations; i++) {
    const mid = (lo + hi) / 2;
    if (pred(mid)) {
      hi = mid;
    } else {
      lo = mid;
    }
  }
  return hi;
}
