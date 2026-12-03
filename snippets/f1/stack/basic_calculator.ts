export function basicCalculator(s: string): number {
  // Hitung ekspresi dengan angka bulat, +, -, kurung, dan spasi. Boleh ada minus unary.
  let result = 0; // hasil sementara di level kurung saat ini
  let sign = 1; // tanda untuk angka berikutnya
  let num = 0;
  const stack: number[] = []; // menyimpan (hasil, tanda) level luar saat masuk kurung
  for (const ch of s) {
    if (ch >= '0' && ch <= '9') {
      num = num * 10 + (ch.charCodeAt(0) - 48);
    } else if (ch === '+' || ch === '-') {
      result += sign * num;
      num = 0;
      sign = ch === '+' ? 1 : -1;
    } else if (ch === '(') {
      stack.push(result, sign);
      result = 0; // level baru mulai dari nol
      sign = 1;
    } else if (ch === ')') {
      result += sign * num;
      num = 0;
      result *= stack.pop()!; // tanda di depan kurung
      result += stack.pop()!; // hasil level luar
    }
  }
  return result + sign * num;
}
