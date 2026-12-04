export function shortestSubarraySumAtLeastK(nums: number[], k: number): number {
  // Panjang subarray terpendek dengan jumlah >= k (boleh ada negatif), atau -1. O(n).
  const n = nums.length;
  const prefix: number[] = new Array<number>(n + 1).fill(0);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i]! + nums[i]!;
  let best = n + 1;
  const dq: number[] = []; // indeks prefix; nilai prefix menaik dari depan ke belakang
  let head = 0; // buang depan dengan head++ (bukan shift(), yang O(n))
  for (let j = 0; j <= n; j++) {
    while (dq.length > head && prefix[j]! - prefix[dq[head]!]! >= k) {
      // depan sudah cukup: catat lalu buang
      best = Math.min(best, j - dq[head]!);
      head++;
    }
    // prefix lebih besar di belakang tidak berguna
    while (dq.length > head && prefix[dq[dq.length - 1]!]! >= prefix[j]!) dq.pop();
    dq.push(j);
  }
  return best > n ? -1 : best;
}
