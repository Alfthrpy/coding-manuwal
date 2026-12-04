export function prevSmaller(nums: number[]): number[] {
  // Untuk tiap indeks: INDEKS terdekat di kiri dengan nilai lebih kecil (strict), atau -1. O(n).
  const res: number[] = new Array<number>(nums.length).fill(-1);
  const stack: number[] = []; // indeks; nilainya naik dari bawah ke atas
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i]!;
    // yang sama atau lebih besar tidak mungkin jadi jawaban
    while (stack.length > 0 && nums[stack[stack.length - 1]!]! >= x) stack.pop();
    res[i] = stack.length > 0 ? stack[stack.length - 1]! : -1;
    stack.push(i);
  }
  return res;
}
