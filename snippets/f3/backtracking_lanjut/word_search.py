def word_search(board: list[list[str]], word: str) -> bool:
    """Bisakah word dibentuk dari sel bertetangga tanpa memakai sel yang sama dua kali?

    LeetCode 79. Tetangga = atas, bawah, kiri, kanan.

    Backtracking dari tiap sel yang cocok dengan huruf pertama. Sel yang sedang dipakai
    ditandai "#" (choose) lalu dikembalikan (unchoose), jadi tidak perlu array visited.
    """
    if not word:
        return True
    rows = len(board)
    cols = len(board[0]) if rows else 0
    if len(word) > rows * cols:
        return False  # pruning: papan terlalu kecil

    def dfs(r: int, c: int, k: int) -> bool:  # k = indeks huruf word yang harus cocok di (r, c)
        if board[r][c] != word[k]:
            return False
        if k == len(word) - 1:
            return True
        saved = board[r][c]
        board[r][c] = "#"  # choose: tandai terpakai
        found = False
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and dfs(nr, nc, k + 1):  # explore
                found = True
                break
        board[r][c] = saved  # unchoose
        return found

    return any(dfs(r, c, 0) for r in range(rows) for c in range(cols))
