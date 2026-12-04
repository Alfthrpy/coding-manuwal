def sudoku_solver(board: list[list[str]]) -> bool:
    """Selesaikan Sudoku 9x9 in-place (LeetCode 37). Sel kosong = ".". True bila ada solusi.

    Dua pruning utama:
    1) bitmask baris/kolom/kotak: kandidat sel = ~(row | col | box), cek O(1);
    2) MRV (minimum remaining values): selalu isi sel kosong dengan kandidat paling sedikit.
       Sel tanpa kandidat berarti buntu, langsung mundur.
    Bila tidak ada solusi, board dikembalikan seperti semula.
    Papan awal yang sudah melanggar aturan -> False.
    """
    rows = [0] * 9
    cols = [0] * 9
    boxes = [0] * 9
    empties: list[tuple[int, int]] = []
    for r in range(9):
        for c in range(9):
            ch = board[r][c]
            if ch == ".":
                empties.append((r, c))
                continue
            bit = 1 << (int(ch) - 1)
            b = r // 3 * 3 + c // 3
            if rows[r] & bit or cols[c] & bit or boxes[b] & bit:
                return False
            rows[r] |= bit
            cols[c] |= bit
            boxes[b] |= bit

    def solve() -> bool:
        if not empties:
            return True
        best, best_mask, best_count = -1, 0, 10
        for i, (r, c) in enumerate(empties):
            mask = ~(rows[r] | cols[c] | boxes[r // 3 * 3 + c // 3]) & 0x1FF
            count = mask.bit_count()
            if count < best_count:
                best, best_mask, best_count = i, mask, count
                if count == 0:
                    return False  # buntu: ada sel yang tidak bisa diisi apa pun
        empties[best], empties[-1] = empties[-1], empties[best]
        r, c = empties.pop()
        b = r // 3 * 3 + c // 3
        for d in range(9):
            bit = 1 << d
            if not best_mask & bit:
                continue
            rows[r] |= bit  # choose
            cols[c] |= bit
            boxes[b] |= bit
            board[r][c] = str(d + 1)
            if solve():  # explore
                return True
            rows[r] ^= bit  # unchoose
            cols[c] ^= bit
            boxes[b] ^= bit
        board[r][c] = "."
        empties.append((r, c))
        empties[best], empties[-1] = empties[-1], empties[best]
        return False

    return solve()
