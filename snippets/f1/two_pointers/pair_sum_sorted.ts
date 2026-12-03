export function pairSumSorted(nums: number[], target: number): [number, number] | null {
  // nums harus terurut naik; kembalikan indeks [i, j] dengan i < j
  let left = 0;
  let right = nums.length - 1;
  while (left < right) {
    const total = nums[left]! + nums[right]!;
    if (total === target) return [left, right];
    if (total < target) {
      left++; // terlalu kecil: nums[left] tidak mungkin cocok dengan siapa pun lagi
    } else {
      right--; // terlalu besar: nums[right] tidak mungkin cocok dengan siapa pun lagi
    }
  }
  return null;
}
