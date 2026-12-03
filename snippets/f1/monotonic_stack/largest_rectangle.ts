export function largestRectangle(heights: number[]): number {
  // Luas persegi panjang terbesar di histogram (lebar tiap batang 1). O(n).
  let best = 0;
  const stack: number[] = []; // indeks; tinggi naik dari bawah ke atas
  for (let i = 0; i <= heights.length; i++) {
    const h = i < heights.length ? heights[i]! : 0; // batang semu setinggi 0 memaksa semua di-pop
    while (stack.length > 0 && heights[stack[stack.length - 1]!]! >= h) {
      const height = heights[stack.pop()!]!;
      const left = stack.length > 0 ? stack[stack.length - 1]! : -1; // batang lebih pendek terdekat di kiri
      best = Math.max(best, height * (i - left - 1)); // lebar: di antara left dan i
    }
    stack.push(i);
  }
  return best;
}
