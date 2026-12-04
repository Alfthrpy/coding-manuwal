export function evalRpn(tokens: string[]): number {
  // Hitung ekspresi postfix (Reverse Polish Notation). Pembagian dipotong ke arah nol.
  const stack: number[] = [];
  for (const tok of tokens) {
    if (tok === '+' || tok === '-' || tok === '*' || tok === '/') {
      const b = stack.pop()!; // operan kanan keluar lebih dulu
      const a = stack.pop()!;
      if (tok === '+') stack.push(a + b);
      else if (tok === '-') stack.push(a - b);
      else if (tok === '*') stack.push(a * b);
      else stack.push(Math.trunc(a / b) + 0); // + 0 mengubah -0 menjadi 0
    } else {
      stack.push(Number(tok));
    }
  }
  return stack[0]!;
}
