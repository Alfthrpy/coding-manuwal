export function fastPow(x: number, n: number): number {
  // x**n dengan O(log n) perkalian (LeetCode 50). n bilangan bulat, boleh negatif.
  // x = 0 dengan n < 0 menghasilkan Infinity.
  if (n < 0) return 1 / fastPow(x, -n);
  if (n === 0) return 1;
  const half = fastPow(x, Math.floor(n / 2)); // hitung SEKALI lalu pakai dua kali; dua panggilan = kembali O(n)
  return n % 2 === 0 ? half * half : half * half * x;
}
