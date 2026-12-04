def combinations(n: int, k: int) -> list[list[int]]:
    """Semua kombinasi k angka dari 1..n (LeetCode 77), urutan menaik di dalam tiap kombinasi."""
    result: list[list[int]] = []
    path: list[int] = []

    def backtrack(start: int) -> None:
        if len(path) == k:
            result.append(path[:])
            return
        # Pruning: butuh (k - len(path)) angka lagi, jadi angka awal terbesar yang masuk akal
        # adalah n - (k - len(path)) + 1. Di luar itu pasti kekurangan angka.
        last_start = n - (k - len(path)) + 1
        for x in range(start, last_start + 1):
            path.append(x)  # choose
            backtrack(x + 1)  # explore
            path.pop()  # unchoose

    if 0 <= k <= n:
        backtrack(1)
    return result
