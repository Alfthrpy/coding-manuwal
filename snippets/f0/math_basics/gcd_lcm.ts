export function gcd(a: number, b: number): number {
  // Euclid: gcd(a, b) = gcd(b, a mod b). O(log min(a, b))
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) [a, b] = [b, a % b];
  return a;
}

export function lcm(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return (Math.abs(a) / gcd(a, b)) * Math.abs(b); // bagi dulu baru kali, supaya perantara tidak membengkak
}
