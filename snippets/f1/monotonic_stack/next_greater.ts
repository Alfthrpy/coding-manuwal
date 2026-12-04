export function nextGreater(nums: number[]): number[] {
  // Untuk tiap indeks: NILAI pertama di kanan yang lebih besar, atau -1. O(n).
  const res: number[] = new Array<number>(nums.length).fill(-1);
  const stack: number[] = []; // indeks; nilainya menurun dari bawah ke atas
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i]!;
    while (stack.length > 0 && nums[stack[stack.length - 1]!]! < x) {
      res[stack.pop()!] = x; // x adalah next greater untuk elemen yang di-pop
    }
    stack.push(i);
  }
  return res;
}
