export function sumList(nums: number[]): number {
  // O(n): satu lintasan
  let total = 0;
  for (const x of nums) total += x;
  return total;
}

export function countEqualPairs(nums: number[]): number {
  // O(n^2): dua loop bersarang, setiap pasangan (i < j) dicek sekali
  let count = 0;
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] === nums[j]) count++;
    }
  }
  return count;
}

export function countHalvings(n: number): number {
  // O(log n): n dibagi dua terus sampai habis
  let steps = 0;
  while (n > 1) {
    n = Math.floor(n / 2);
    steps++;
  }
  return steps;
}
