export function largestNumber(nums: number[]): string {
  // Susun bilangan non-negatif agar gabungannya jadi angka terbesar (LeetCode 179).
  const strs = nums.map((x) => String(x));
  // a di depan b bila "ab" > "ba"; comparator negatif = a lebih dulu.
  // Bandingkan string (bukan angka): panjangnya sama, jadi urutan leksikografis = urutan numerik.
  strs.sort((a, b) => (a + b > b + a ? -1 : a + b < b + a ? 1 : 0));
  const result = strs.join('');
  if (result === '') return '';
  return result[0] === '0' ? '0' : result; // semua nol -> "0", bukan "000"
}
