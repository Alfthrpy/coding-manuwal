def n_queens(n: int) -> list[list[str]]:
    """Semua penempatan n ratu di papan n x n tanpa saling serang (LeetCode 51).

    Satu ratu per baris, jadi cukup melacak kolom dan dua diagonal yang sudah terpakai:
    - kolom: c
    - diagonal "\\": r - c sama untuk semua sel di diagonal itu
    - diagonal "/": r + c sama untuk semua sel di diagonal itu
    Pengecekan konflik O(1) lewat set.
    """
    cols: set[int] = set()
    diag1: set[int] = set()  # r - c
    diag2: set[int] = set()  # r + c
    queens: list[int] = []  # queens[r] = kolom ratu di baris r
    result: list[list[str]] = []

    def backtrack(r: int) -> None:
        if r == n:
            result.append(["." * c + "Q" + "." * (n - c - 1) for c in queens])
            return
        for c in range(n):
            if c in cols or (r - c) in diag1 or (r + c) in diag2:
                continue  # pruning: sel ini sudah diserang, jangan turun ke bawahnya
            cols.add(c)  # choose
            diag1.add(r - c)
            diag2.add(r + c)
            queens.append(c)
            backtrack(r + 1)  # explore
            queens.pop()  # unchoose
            cols.remove(c)
            diag1.remove(r - c)
            diag2.remove(r + c)

    backtrack(0)
    return result
