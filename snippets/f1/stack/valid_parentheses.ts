export function validParentheses(s: string): boolean {
  // true bila semua kurung ()[]{} tertutup dengan urutan yang benar. Karakter lain diabaikan.
  const match: Record<string, string> = { ')': '(', ']': '[', '}': '{' };
  const stack: string[] = [];
  for (const ch of s) {
    if (ch === '(' || ch === '[' || ch === '{') {
      stack.push(ch);
    } else if (ch in match) {
      if (stack.length === 0 || stack.pop() !== match[ch]) return false; // tidak ada pembuka, atau jenisnya salah
    }
  }
  return stack.length === 0; // sisa pembuka berarti ada yang belum ditutup
}
