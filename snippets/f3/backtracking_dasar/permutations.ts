export function permutations(nums: number[]): number[][] {
  // Semua permutasi unik (LeetCode 46 dan 47). Boleh ada duplikat di nums.
  // `used[i]` menandai elemen yang sudah ada di path. Untuk duplikat: sort dulu, lalu
  // nilai yang sama hanya boleh dipakai berurutan (elemen kembar sebelumnya harus sudah dipakai).
  const sorted = [...nums].sort((a, b) => a - b);
  const n = sorted.length;
  const used: boolean[] = new Array<boolean>(n).fill(false);
  const path: number[] = [];
  const result: number[][] = [];

  const backtrack = (): void => {
    if (path.length === n) {
      result.push([...path]);
      return;
    }
    for (let i = 0; i < n; i++) {
      if (used[i]) continue;
      if (i > 0 && sorted[i] === sorted[i - 1] && !used[i - 1]) continue; // urutan ini sudah dicakup
      used[i] = true; // choose
      path.push(sorted[i]!);
      backtrack(); // explore
      path.pop(); // unchoose
      used[i] = false;
    }
  };

  backtrack();
  return result;
}
