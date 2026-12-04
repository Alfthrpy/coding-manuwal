export function nQueens(n: number): string[][] {
  // Semua penempatan n ratu di papan n x n tanpa saling serang (LeetCode 51).
  // Satu ratu per baris, jadi cukup melacak kolom dan dua diagonal yang sudah terpakai:
  // - kolom: c
  // - diagonal "\": r - c sama untuk semua sel di diagonal itu
  // - diagonal "/": r + c sama untuk semua sel di diagonal itu
  // Pengecekan konflik O(1) lewat Set.
  const cols = new Set<number>();
  const diag1 = new Set<number>(); // r - c
  const diag2 = new Set<number>(); // r + c
  const queens: number[] = []; // queens[r] = kolom ratu di baris r
  const result: string[][] = [];

  const backtrack = (r: number): void => {
    if (r === n) {
      result.push(queens.map((c) => '.'.repeat(c) + 'Q' + '.'.repeat(n - c - 1)));
      return;
    }
    for (let c = 0; c < n; c++) {
      if (cols.has(c) || diag1.has(r - c) || diag2.has(r + c)) continue; // pruning: sel sudah diserang
      cols.add(c); // choose
      diag1.add(r - c);
      diag2.add(r + c);
      queens.push(c);
      backtrack(r + 1); // explore
      queens.pop(); // unchoose
      cols.delete(c);
      diag1.delete(r - c);
      diag2.delete(r + c);
    }
  };

  backtrack(0);
  return result;
}
