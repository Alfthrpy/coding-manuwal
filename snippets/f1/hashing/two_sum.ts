export function twoSum(nums: number[], target: number): [number, number] | null {
  // Indeks [i, j], i < j, dengan nums[i] + nums[j] === target. O(n) rata-rata.
  const seen = new Map<number, number>(); // nilai -> indeks terakhir yang terlihat
  for (let j = 0; j < nums.length; j++) {
    const i = seen.get(target - nums[j]!); // complement lookup
    if (i !== undefined) return [i, j];
    seen.set(nums[j]!, j); // simpan SETELAH dicek, supaya elemen tidak dipasangkan dengan dirinya sendiri
  }
  return null;
}
