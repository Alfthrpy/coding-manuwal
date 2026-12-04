export function kokoEating(piles: number[], h: number): number {
  // Kecepatan makan minimum (buah per jam) agar semua tumpukan habis dalam h jam (LeetCode 875).
  // Syarat soal: piles.length <= h dan semua pile >= 1.
  // feasible(speed) = total jam <= h; makin cepat makin mudah, jadi monoton.
  if (piles.length === 0) return 0;

  const hours = (speed: number): number => {
    let total = 0;
    for (const p of piles) total += Math.ceil(p / speed);
    return total;
  };

  let lo = 1;
  let hi = Math.max(...piles); // kecepatan max(piles) selalu cukup: tiap tumpukan 1 jam
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (hours(mid) <= h) {
      hi = mid;
    } else {
      lo = mid + 1;
    }
  }
  return lo;
}
