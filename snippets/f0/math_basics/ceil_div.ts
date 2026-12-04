// Floor division untuk bilangan bulat, sama dengan // di Python (-7 // 2 = -4).
// Math.floor(a / b) bisa meleset untuk angka besar karena a / b dihitung dalam floating point.
// Syarat: a dan b bilangan bulat aman (|x| <= 2^53 - 1).
export function floorDiv(a: number, b: number): number {
  if (b === 0) throw new RangeError('pembagi 0');
  if (b < 0) {
    a = -a;
    b = -b;
  }
  const r = ((a % b) + b) % b; // sisa non-negatif
  return (a - r) / b + 0; // + 0 mengubah -0 menjadi 0
}

export function ceilDiv(a: number, b: number): number {
  return -floorDiv(-a, b) + 0;
}
