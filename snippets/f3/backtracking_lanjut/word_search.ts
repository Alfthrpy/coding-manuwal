export function wordSearch(board: string[][], word: string): boolean {
  // Apakah word bisa dibentuk dari sel bertetangga (atas/bawah/kiri/kanan) tanpa memakai sel dua kali? (LeetCode 79)
  // Backtracking dari tiap sel yang cocok dengan huruf pertama. Sel yang sedang dipakai
  // ditandai "#" (choose) lalu dikembalikan (unchoose), jadi tidak perlu array visited.
  if (word.length === 0) return true;
  const rows = board.length;
  const cols = rows > 0 ? board[0]!.length : 0;
  if (word.length > rows * cols) return false; // pruning: papan terlalu kecil

  const dirs: [number, number][] = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  const dfs = (r: number, c: number, k: number): boolean => {
    // k = indeks huruf word yang harus cocok di (r, c)
    if (board[r]![c] !== word[k]) return false;
    if (k === word.length - 1) return true;
    const saved = board[r]![c]!;
    board[r]![c] = '#'; // choose: tandai terpakai
    let found = false;
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && dfs(nr, nc, k + 1)) {
        // explore
        found = true;
        break;
      }
    }
    board[r]![c] = saved; // unchoose
    return found;
  };

  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (dfs(r, c, 0)) return true;
  return false;
}
