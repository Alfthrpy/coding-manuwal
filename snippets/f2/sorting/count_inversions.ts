export function countInversions(nums: number[]): number {
  // Jumlah pasangan (i, j) dengan i < j dan nums[i] > nums[j]. Merge sort, O(n log n).
  // Hasil bisa sampai n(n-1)/2; aman sebagai number untuk n sampai sekitar 10^7.
  const arr = nums.slice(); // input tidak diubah
  const buf: number[] = new Array<number>(arr.length).fill(0);

  const sort = (lo: number, hi: number): number => {
    // mengurutkan arr[lo..hi), mengembalikan inversi di dalamnya
    if (hi - lo <= 1) return 0;
    const mid = (lo + hi) >> 1;
    let inv = sort(lo, mid) + sort(mid, hi);
    let i = lo;
    let j = mid;
    let k = lo;
    while (i < mid && j < hi) {
      if (arr[i]! <= arr[j]!) {
        buf[k++] = arr[i++]!; // sama besar bukan inversi, jadi ambil kiri
      } else {
        buf[k++] = arr[j++]!;
        inv += mid - i; // arr[j] lebih kecil dari SEMUA sisa kiri arr[i..mid)
      }
    }
    while (i < mid) buf[k++] = arr[i++]!;
    while (j < hi) buf[k++] = arr[j++]!;
    for (let t = lo; t < hi; t++) arr[t] = buf[t]!;
    return inv;
  };

  return sort(0, arr.length);
}
