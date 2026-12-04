export function frequencyCount(items: string[]): Map<string, number> {
  // Berapa kali tiap item muncul. O(n) rata-rata.
  const count = new Map<string, number>();
  for (const x of items) count.set(x, (count.get(x) ?? 0) + 1);
  return count;
}
