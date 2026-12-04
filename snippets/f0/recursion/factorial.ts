// Hasil dalam bigint karena 19! sudah melewati 2^53. Di Python tidak perlu khawatir.
export function factorial(n: number): bigint {
  if (n <= 1) return 1n; // base case: tanpa ini rekursi tidak pernah berhenti
  return BigInt(n) * factorial(n - 1); // recursive case: masalah lebih kecil
}
