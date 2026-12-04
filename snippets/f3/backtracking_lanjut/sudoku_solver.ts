export function sudokuSolver(board: string[][]): boolean {
  // Selesaikan Sudoku 9x9 in-place (LeetCode 37). Sel kosong = ".". true bila ada solusi.
  //
  // Dua pruning utama:
  // 1) bitmask baris/kolom/kotak: kandidat sel = ~(row | col | box), cek O(1);
  // 2) MRV (minimum remaining values): selalu isi sel kosong dengan kandidat paling sedikit.
  //    Sel tanpa kandidat berarti buntu, langsung mundur.
  // Bila tidak ada solusi, board dikembalikan seperti semula. Papan awal yang sudah melanggar aturan -> false.
  const rows: number[] = new Array<number>(9).fill(0);
  const cols: number[] = new Array<number>(9).fill(0);
  const boxes: number[] = new Array<number>(9).fill(0);
  const empties: [number, number][] = [];
  const popcount = (x: number): number => {
    let n = 0;
    for (; x; x &= x - 1) n++;
    return n;
  };

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const ch = board[r]![c]!;
      if (ch === '.') {
        empties.push([r, c]);
        continue;
      }
      const bit = 1 << (Number(ch) - 1);
      const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);
      if (rows[r]! & bit || cols[c]! & bit || boxes[b]! & bit) return false;
      rows[r]! |= bit;
      cols[c]! |= bit;
      boxes[b]! |= bit;
    }
  }

  const solve = (): boolean => {
    if (empties.length === 0) return true;
    let best = -1;
    let bestMask = 0;
    let bestCount = 10;
    for (let i = 0; i < empties.length; i++) {
      const [r, c] = empties[i]!;
      const mask =
        ~(rows[r]! | cols[c]! | boxes[Math.floor(r / 3) * 3 + Math.floor(c / 3)]!) & 0x1ff;
      const count = popcount(mask);
      if (count < bestCount) {
        best = i;
        bestMask = mask;
        bestCount = count;
        if (count === 0) return false; // buntu: ada sel yang tidak bisa diisi apa pun
      }
    }
    const last = empties.length - 1;
    [empties[best], empties[last]] = [empties[last]!, empties[best]!];
    const [r, c] = empties.pop()!;
    const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);
    for (let d = 0; d < 9; d++) {
      const bit = 1 << d;
      if (!(bestMask & bit)) continue;
      rows[r]! |= bit; // choose
      cols[c]! |= bit;
      boxes[b]! |= bit;
      board[r]![c] = String(d + 1);
      if (solve()) return true; // explore
      rows[r]! ^= bit; // unchoose
      cols[c]! ^= bit;
      boxes[b]! ^= bit;
    }
    board[r]![c] = '.';
    empties.push([r, c]);
    const end = empties.length - 1;
    [empties[best], empties[end]] = [empties[end]!, empties[best]!];
    return false;
  };

  return solve();
}
