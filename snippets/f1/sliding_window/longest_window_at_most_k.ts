export function longestWindowAtMostK(s: string, k: number): number {
  // Panjang substring terpanjang yang berisi paling banyak k karakter berbeda. O(n).
  const count = new Map<string, number>();
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right]!;
    count.set(ch, (count.get(ch) ?? 0) + 1);
    while (count.size > k) {
      // window tidak valid: susutkan dari kiri
      const out = s[left]!;
      const c = count.get(out)! - 1;
      if (c === 0) count.delete(out);
      else count.set(out, c);
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}
