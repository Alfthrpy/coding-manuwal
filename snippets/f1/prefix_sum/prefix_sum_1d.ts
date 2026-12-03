export function buildPrefix(nums: number[]): number[] {
  // prefix[i] = jumlah nums[0..i-1]; panjangnya nums.length + 1, prefix[0] = 0.
  const prefix: number[] = new Array<number>(nums.length + 1).fill(0);
  for (let i = 0; i < nums.length; i++) prefix[i + 1] = prefix[i]! + nums[i]!;
  return prefix;
}

export function rangeSum(prefix: number[], left: number, right: number): number {
  // Jumlah nums[left..right] (kedua ujung inklusif) dalam O(1).
  return prefix[right + 1]! - prefix[left]!;
}
