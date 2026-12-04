export function rotateArray(nums: number[], k: number): void {
  // Geser nums ke kanan sebanyak k posisi, in-place, O(n) waktu dan O(1) memori.
  const n = nums.length;
  if (n === 0) return;
  k %= n; // k bisa lebih besar dari n

  const reverse = (lo: number, hi: number): void => {
    while (lo < hi) {
      const tmp = nums[lo]!;
      nums[lo] = nums[hi]!;
      nums[hi] = tmp;
      lo++;
      hi--;
    }
  };

  reverse(0, n - 1); // balik semuanya
  reverse(0, k - 1); // balik k elemen pertama
  reverse(k, n - 1); // balik sisanya
}
