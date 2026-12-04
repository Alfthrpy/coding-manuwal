export function quickSort(nums: number[]): void {
  // Quick sort in-place: pivot acak + partisi 3 arah (aman untuk banyak duplikat).
  const sort = (lo: number, hi: number): void => {
    // mengurutkan nums[lo..hi)
    while (hi - lo > 1) {
      const pivot = nums[lo + Math.floor(Math.random() * (hi - lo))]!;
      // [lo, lt) < pivot, [lt, i) == pivot, [i, gt) belum diperiksa, [gt, hi) > pivot
      let lt = lo;
      let i = lo;
      let gt = hi;
      while (i < gt) {
        const x = nums[i]!;
        if (x < pivot) {
          nums[i++] = nums[lt]!;
          nums[lt++] = x;
        } else if (x > pivot) {
          gt--;
          nums[i] = nums[gt]!;
          nums[gt] = x;
        } else {
          i++;
        }
      }
      // rekursi ke sisi yang lebih kecil, sisi besar dilanjutkan di loop: stack O(log n)
      if (lt - lo < hi - gt) {
        sort(lo, lt);
        lo = gt;
      } else {
        sort(gt, hi);
        hi = lt;
      }
    }
  };
  sort(0, nums.length);
}
