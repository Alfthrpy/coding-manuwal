export function groupByKey(words: string[]): string[][] {
  // Kelompokkan anagram. Kunci = huruf yang diurutkan. O(n * L log L), L = panjang kata.
  const groups = new Map<string, string[]>();
  for (const w of words) {
    const key = [...w].sort().join(''); // anagram punya kunci yang sama
    const bucket = groups.get(key);
    if (bucket) bucket.push(w);
    else groups.set(key, [w]);
  }
  return [...groups.values()]; // urutan grup = urutan kemunculan pertama
}
