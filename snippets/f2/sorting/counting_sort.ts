export function countingSort(nums: number[]): number[] {
  // Counting sort untuk bilangan bulat dengan rentang (max - min) kecil. O(n + k), k = rentang.
  if (nums.length === 0) return [];
  let low = nums[0]!;
  let high = nums[0]!;
  for (const x of nums) {
    if (x < low) low = x;
    if (x > high) high = x;
  }
  const count: number[] = new Array<number>(high - low + 1).fill(0); // count[v - low]
  for (const x of nums) count[x - low]!++;
  const result: number[] = [];
  for (let offset = 0; offset < count.length; offset++) {
    for (let c = count[offset]!; c > 0; c--) result.push(low + offset);
  }
  return result;
}
