export function firstTrue(lo: number, hi: number, pred: (x: number) => boolean): number {
  // Indeks terkecil x di [lo, hi) dengan pred(x) true; hi bila tidak ada.
  // Syarat: pred monoton (false ... false true ... true) pada [lo, hi).
  // Invariant: semua x < lo berpredikat false, semua x >= hi berpredikat true.
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (pred(mid)) {
      hi = mid; // mid mungkin jawaban: simpan di rentang
    } else {
      lo = mid + 1; // mid pasti bukan jawaban: buang
    }
  }
  return lo;
}
