export function transposeRotateMatrix(matrix: number[][]): void {
  // Putar matrix n x n sebesar 90 derajat searah jarum jam, in-place.
  // Resep: transpose (tukar [i][j] dengan [j][i]), lalu balik tiap baris.
  const n = matrix.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      // hanya segitiga atas, supaya tidak ditukar dua kali
      const tmp = matrix[i]![j]!;
      matrix[i]![j] = matrix[j]![i]!;
      matrix[j]![i] = tmp;
    }
  }
  for (const row of matrix) row.reverse();
}
