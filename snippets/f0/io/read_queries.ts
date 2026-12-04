export function readQueries(text: string): [number, number, number][] {
  // format: baris pertama q, lalu q baris "t a b" (tipe query dan dua argumen)
  const tokens = text.split(/\s+/).filter(Boolean).map(Number);
  const q = tokens[0]!;
  const queries: [number, number, number][] = [];
  for (let i = 0; i < q; i++) {
    const p = 1 + 3 * i;
    queries.push([tokens[p]!, tokens[p + 1]!, tokens[p + 2]!]);
  }
  return queries;
}
