export function buildPrefix2d(matrix: number[][]): number[][] {
  // p[i][j] = jumlah sel di baris 0..i-1 dan kolom 0..j-1; ukuran (m+1) x (n+1).
  const m = matrix.length;
  const n = m > 0 ? matrix[0]!.length : 0;
  const p: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      // inklusi-eksklusi: atas + kiri - kiri-atas (terhitung dua kali) + sel ini
      p[i + 1]![j + 1] = p[i]![j + 1]! + p[i + 1]![j]! - p[i]![j]! + matrix[i]![j]!;
    }
  }
  return p;
}

export function regionSum(p: number[][], r1: number, c1: number, r2: number, c2: number): number {
  // Jumlah sel di persegi panjang (r1, c1) sampai (r2, c2), inklusif, dalam O(1).
  return p[r2 + 1]![c2 + 1]! - p[r1]![c2 + 1]! - p[r2 + 1]![c1]! + p[r1]![c1]!;
}
