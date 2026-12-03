const MOD = 1_000_000_007;

export function sumSubarrayMins(arr: number[]): number {
  // Jumlah min dari semua subarray kontigu, modulo 1e9+7. Teknik kontribusi, O(n).
  // Aman di Number selama arr[i] * kiri * kanan < 2^53 (mis. arr[i] <= 3e4, n <= 3e4).
  const n = arr.length;
  const left: number[] = new Array<number>(n).fill(0); // pilihan awal subarray di mana arr[i] minimum
  const right: number[] = new Array<number>(n).fill(0); // pilihan akhir subarray di mana arr[i] minimum
  let stack: number[] = [];
  for (let i = 0; i < n; i++) {
    while (stack.length > 0 && arr[stack[stack.length - 1]!]! > arr[i]!) stack.pop(); // kiri strict (>) ...
    left[i] = i - (stack.length > 0 ? stack[stack.length - 1]! : -1);
    stack.push(i);
  }
  stack = [];
  for (let i = n - 1; i >= 0; i--) {
    // ... kanan non-strict (>=): duplikat tidak terhitung dua kali
    while (stack.length > 0 && arr[stack[stack.length - 1]!]! >= arr[i]!) stack.pop();
    right[i] = (stack.length > 0 ? stack[stack.length - 1]! : n) - i;
    stack.push(i);
  }
  let total = 0;
  for (let i = 0; i < n; i++) total = (total + arr[i]! * left[i]! * right[i]!) % MOD;
  return total;
}
