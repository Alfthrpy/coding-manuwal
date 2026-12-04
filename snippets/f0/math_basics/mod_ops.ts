export const MOD = 1_000_000_007;

// Python: (-3) % 5 = 2. JS: -3 % 5 = -3. Fungsi ini menormalkan hasil ke 0..m-1.
export function mod(a: number, m: number = MOD): number {
  return ((a % m) + m) % m;
}

export function modAdd(a: number, b: number, m: number = MOD): number {
  return (mod(a, m) + mod(b, m)) % m; // jumlah < 2m, aman selama m < 2^52
}

export function modSub(a: number, b: number, m: number = MOD): number {
  return mod(mod(a, m) - mod(b, m), m);
}

// Invers a modulo m lewat extended Euclid. Semua nilai perantara <= m, jadi aman tanpa BigInt.
export function modInverse(a: number, m: number = MOD): number {
  let [oldR, r] = [mod(a, m), m];
  let [oldX, x] = [1, 0];
  while (r !== 0) {
    const q = Math.floor(oldR / r);
    [oldR, r] = [r, oldR - q * r];
    [oldX, x] = [x, oldX - q * x];
  }
  if (oldR !== 1) throw new RangeError('invers tidak ada');
  return mod(oldX, m);
}

// Perkalian modulo yang aman: lihat toolkit mulmod (a * b bisa melewati 2^53).
