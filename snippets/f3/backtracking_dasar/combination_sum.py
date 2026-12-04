def combination_sum(candidates: list[int], target: int) -> list[list[int]]:
    """Semua kombinasi unik yang berjumlah target; tiap angka boleh dipakai berulang (LeetCode 39).

    candidates berisi bilangan positif unik. Diurutkan dulu supaya bisa berhenti lebih awal:
    begitu satu kandidat melewati sisa target, kandidat yang lebih besar juga pasti melewati.
    """
    candidates = sorted(candidates)
    result: list[list[int]] = []
    path: list[int] = []

    def backtrack(start: int, remain: int) -> None:
        if remain == 0:
            result.append(path[:])
            return
        for i in range(start, len(candidates)):
            x = candidates[i]
            if x > remain:
                break  # pruning: sisanya lebih besar lagi
            path.append(x)  # choose
            backtrack(i, remain - x)  # explore; i (bukan i + 1) karena boleh dipakai lagi
            path.pop()  # unchoose

    if target >= 0:
        backtrack(0, target)
    return result
