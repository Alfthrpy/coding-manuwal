export function spiralOrder(matrix: number[][]): number[] {
  // Elemen matrix dalam urutan spiral searah jarum jam. O(m*n) waktu.
  if (matrix.length === 0 || matrix[0]!.length === 0) return [];
  let top = 0;
  let bottom = matrix.length - 1;
  let left = 0;
  let right = matrix[0]!.length - 1;
  const result: number[] = [];
  while (top <= bottom && left <= right) {
    for (let c = left; c <= right; c++) result.push(matrix[top]![c]!); // kiri -> kanan
    for (let r = top + 1; r <= bottom; r++) result.push(matrix[r]![right]!); // atas -> bawah
    if (top < bottom && left < right) {
      // hindari membaca baris/kolom yang sama dua kali
      for (let c = right - 1; c >= left; c--) result.push(matrix[bottom]![c]!); // kanan -> kiri
      for (let r = bottom - 1; r > top; r--) result.push(matrix[r]![left]!); // bawah -> atas
    }
    top++;
    bottom--;
    left++;
    right--;
  }
  return result;
}
