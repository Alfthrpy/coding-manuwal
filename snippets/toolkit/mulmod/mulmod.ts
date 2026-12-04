// a * b mod m tanpa kehilangan presisi. Masalah: a * b bisa melewati 2^53 (angka aman di JS).
// Versi umum: BigInt. Syarat: a, b bilangan bulat aman, 0 < m <= 2^53.
export function mulmod(a: number, b: number, m: number): number {
  const M = BigInt(m);
  const r = (BigInt(a) * BigInt(b)) % M;
  return Number(r < 0n ? r + M : r);
}

// Versi tanpa BigInt: pecah b jadi dua bagian 16-bit. Syarat: 0 <= a, b < m <= 2^31.
export function mulmod31(a: number, b: number, m: number): number {
  const hi = Math.floor(b / 65536);
  const lo = b % 65536;
  // (a * hi mod m) * 65536 < 2^31 * 2^16 = 2^47, aman
  return (((a * hi) % m) * 65536 + a * lo) % m;
}

// a^e mod m dengan pangkat cepat; e >= 0.
export function modPow(a: number, e: number, m: number): number {
  let result = 1 % m;
  let base = ((a % m) + m) % m;
  while (e > 0) {
    if (e % 2 === 1) result = mulmod(result, base, m);
    base = mulmod(base, base, m);
    e = Math.floor(e / 2);
  }
  return result;
}
