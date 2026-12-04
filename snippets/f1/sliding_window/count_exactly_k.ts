export function countExactlyK(nums: number[], k: number): number {
  // Banyak subarray kontigu dengan tepat k nilai berbeda. exactly(k) = atMost(k) - atMost(k - 1).
  const atMost = (limit: number): number => {
    if (limit < 0) return 0;
    const count = new Map<number, number>();
    let left = 0;
    let total = 0;
    for (let right = 0; right < nums.length; right++) {
      const x = nums[right]!;
      count.set(x, (count.get(x) ?? 0) + 1);
      while (count.size > limit) {
        const out = nums[left]!;
        const c = count.get(out)! - 1;
        if (c === 0) count.delete(out);
        else count.set(out, c);
        left++;
      }
      total += right - left + 1; // semua subarray yang berakhir di right dan valid
    }
    return total;
  };
  return atMost(k) - atMost(k - 1);
}
