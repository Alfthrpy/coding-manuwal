export function makeReader(text: string): () => string {
  // kembalikan fungsi nextToken(); tiap panggilan mengambil satu token berikutnya
  const tokens = text.split(/\s+/).filter(Boolean);
  let pos = 0;
  return () => {
    if (pos >= tokens.length) throw new Error('input habis');
    return tokens[pos++]!;
  };
}

// HackerRank: const next = makeReader(require('fs').readFileSync(0, 'utf8'));
