export function mergeSort(nums: number[]): number[] {
  // Merge sort stabil. Mengembalikan array baru yang terurut naik; input tidak diubah.
  if (nums.length <= 1) return nums.slice();
  const mid = nums.length >> 1;
  const left = mergeSort(nums.slice(0, mid));
  const right = mergeSort(nums.slice(mid));

  const merged: number[] = [];
  let i = 0;
  let j = 0;
  while (i < left.length && j < right.length) {
    if (left[i]! <= right[j]!) {
      merged.push(left[i++]!); // <= (bukan <) menjaga stabilitas: yang sama, kiri duluan
    } else {
      merged.push(right[j++]!);
    }
  }
  while (i < left.length) merged.push(left[i++]!);
  while (j < right.length) merged.push(right[j++]!);
  return merged;
}
