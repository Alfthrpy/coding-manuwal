export function fixedWindowMaxSum(nums: number[], k: number): number | null {
  // Jumlah terbesar dari subarray kontigu berukuran tepat k. null bila k tidak valid.
  if (k <= 0 || k > nums.length) return null;
  let window = 0;
  for (let i = 0; i < k; i++) window += nums[i]!;
  let best = window;
  for (let right = k; right < nums.length; right++) {
    window += nums[right]! - nums[right - k]!; // masuk satu di kanan, keluar satu di kiri
    best = Math.max(best, window);
  }
  return best;
}
