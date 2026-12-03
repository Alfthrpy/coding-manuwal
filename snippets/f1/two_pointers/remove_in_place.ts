export function removeInPlace(nums: number[], val: number): number {
  // buang semua `val` secara in-place; kembalikan panjang baru k, nums[0..k) = elemen sisa
  let write = 0; // posisi tulis berikutnya
  for (let read = 0; read < nums.length; read++) {
    if (nums[read] !== val) {
      nums[write] = nums[read]!;
      write++;
    }
  }
  return write;
}
