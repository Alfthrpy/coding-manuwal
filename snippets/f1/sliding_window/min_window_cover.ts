export function minWindowCover(s: string, t: string): string {
  // Substring terpendek dari s yang memuat semua karakter t (dengan jumlahnya). "" bila tidak ada.
  if (t.length === 0 || t.length > s.length) return '';
  const need = new Map<string, number>();
  for (const ch of t) need.set(ch, (need.get(ch) ?? 0) + 1);
  let missing = t.length; // berapa karakter t yang masih kurang di window
  const have = new Map<string, number>();
  let left = 0;
  let bestLen = s.length + 1;
  let bestLeft = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right]!;
    if (need.has(ch)) {
      const h = (have.get(ch) ?? 0) + 1;
      have.set(ch, h);
      if (h <= need.get(ch)!) missing--;
    }
    while (missing === 0) {
      // window valid: susutkan selagi masih valid
      if (right - left + 1 < bestLen) {
        bestLen = right - left + 1;
        bestLeft = left;
      }
      const out = s[left]!;
      if (need.has(out)) {
        const h = have.get(out)! - 1;
        have.set(out, h);
        if (h < need.get(out)!) missing++;
      }
      left++;
    }
  }
  return bestLen > s.length ? '' : s.slice(bestLeft, bestLeft + bestLen);
}
