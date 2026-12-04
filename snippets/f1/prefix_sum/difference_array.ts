export function rangeAdd(nums: number[], updates: [number, number, number][]): number[] {
  // Terapkan banyak update [left, right, delta]: tambah delta ke nums[left..right]. O(n + q).
  const n = nums.length;
  const diff: number[] = new Array<number>(n + 1).fill(0); // diff[i] = perubahan nilai dari i-1 ke i
  for (const [left, right, delta] of updates) {
    diff[left] = diff[left]! + delta;
    diff[right + 1] = diff[right + 1]! - delta; // efek delta berhenti setelah right
  }
  const result: number[] = [];
  let running = 0;
  for (let i = 0; i < n; i++) {
    running += diff[i]!; // prefix sum dari diff = total delta di posisi i
    result.push(nums[i]! + running);
  }
  return result;
}
