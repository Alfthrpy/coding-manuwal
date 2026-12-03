export function readGrid(text: string): number[][] {
  // format: baris pertama "R C", lalu R baris berisi C bilangan
  const tokens = text.split(/\s+/).filter(Boolean).map(Number);
  const rows = tokens[0]!;
  const cols = tokens[1]!;
  const grid: number[][] = [];
  for (let r = 0; r < rows; r++) {
    grid.push(tokens.slice(2 + r * cols, 2 + (r + 1) * cols));
  }
  return grid;
}

export function readCharGrid(lines: string[]): string[][] {
  // grid karakter (mis. labirin '#' dan '.'): satu baris = satu string tanpa spasi
  return lines
    .map((l) => l.trim())
    .filter((l) => l.length > 0)
    .map((l) => [...l]);
}
