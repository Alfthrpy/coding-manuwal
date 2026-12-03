export function dutchFlag(nums: number[]): void {
  // urutkan nums yang hanya berisi 0, 1, 2 secara in-place dalam satu lintasan
  let low = 0;
  let mid = 0;
  let high = nums.length - 1;
  // [0, low) = 0, [low, mid) = 1, (high, akhir] = 2, [mid, high] belum diperiksa
  while (mid <= high) {
    const v = nums[mid]!;
    if (v === 0) {
      nums[mid] = nums[low]!;
      nums[low] = 0;
      low++;
      mid++;
    } else if (v === 1) {
      mid++;
    } else {
      nums[mid] = nums[high]!;
      nums[high] = 2;
      high--; // mid tidak maju: nilai yang baru datang belum diperiksa
    }
  }
}
