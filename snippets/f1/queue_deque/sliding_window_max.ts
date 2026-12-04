export function slidingWindowMax(nums: number[], k: number): number[] {
  // Maksimum tiap window berukuran k. Monotonic deque, O(n).
  if (k <= 0 || k > nums.length) return [];
  // Deque dari array + penunjuk head: buang depan dengan head++ (bukan shift(), yang O(n)).
  const dq: number[] = []; // indeks; nilainya menurun dari depan ke belakang
  let head = 0;
  const result: number[] = [];
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i]!;
    // yang lebih kecil/sama tidak akan pernah jadi maksimum lagi
    while (dq.length > head && nums[dq[dq.length - 1]!]! <= x) dq.pop();
    dq.push(i);
    if (dq[head]! <= i - k) head++; // elemen terdepan sudah keluar dari window
    if (i >= k - 1) result.push(nums[dq[head]!]!); // terdepan = maksimum window saat ini
  }
  return result;
}
