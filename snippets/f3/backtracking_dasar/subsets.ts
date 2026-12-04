export function subsets(nums: number[]): number[][] {
  // Semua subset unik (LeetCode 78 dan 90). Boleh ada duplikat di nums.
  // Template: choose -> explore -> unchoose. Pada tiap kedalaman, nilai yang sama
  // tidak dipilih dua kali di posisi yang sama (sort + skip), jadi tidak ada subset kembar.
  const sorted = [...nums].sort((a, b) => a - b); // duplikat jadi bertetangga
  const result: number[][] = [];
  const path: number[] = [];

  const backtrack = (start: number): void => {
    result.push([...path]); // tiap node di pohon keputusan adalah satu subset; SALIN path
    for (let i = start; i < sorted.length; i++) {
      if (i > start && sorted[i] === sorted[i - 1]) continue; // nilai sama sudah dicoba di posisi ini
      path.push(sorted[i]!); // choose
      backtrack(i + 1); // explore
      path.pop(); // unchoose
    }
  };

  backtrack(0);
  return result;
}
