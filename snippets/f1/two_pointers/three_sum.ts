export function threeSum(nums: number[]): number[][] {
  // semua triplet unik [a, b, c] (a <= b <= c) dengan a + b + c == 0
  const arr = [...nums].sort((a, b) => a - b); // comparator wajib: sort() bawaan = string
  const n = arr.length;
  const result: number[][] = [];
  for (let i = 0; i < n - 2; i++) {
    if (arr[i]! > 0) break; // sisanya pasti positif semua
    if (i > 0 && arr[i] === arr[i - 1]) continue; // lewati nilai pertama yang sama
    let left = i + 1;
    let right = n - 1;
    while (left < right) {
      const total = arr[i]! + arr[left]! + arr[right]!;
      if (total < 0) {
        left++;
      } else if (total > 0) {
        right--;
      } else {
        result.push([arr[i]!, arr[left]!, arr[right]!]);
        left++;
        right--;
        while (left < right && arr[left] === arr[left - 1]) left++; // lewati duplikat
        while (left < right && arr[right] === arr[right + 1]) right--;
      }
    }
  }
  return result;
}
