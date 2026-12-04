def max_subarray_dc(nums: list[int]) -> int:
    """Jumlah subarray kontigu terbesar (tidak kosong) dengan divide & conquer, O(n). Kosong -> 0.

    Tiap potongan mengembalikan 4 angka: (total, prefix terbaik, suffix terbaik, jawaban terbaik).
    Gabungan kiri + kanan: subarray terbaik berada di kiri, di kanan, atau MENYEBERANGI tengah
    (suffix terbaik kiri + prefix terbaik kanan).
    """
    if not nums:
        return 0

    def solve(lo: int, hi: int) -> tuple[int, int, int, int]:  # nums[lo:hi], tidak kosong
        if hi - lo == 1:
            x = nums[lo]
            return x, x, x, x
        mid = (lo + hi) // 2
        l_total, l_pre, l_suf, l_best = solve(lo, mid)
        r_total, r_pre, r_suf, r_best = solve(mid, hi)
        return (
            l_total + r_total,
            max(l_pre, l_total + r_pre),
            max(r_suf, r_total + l_suf),
            max(l_best, r_best, l_suf + r_pre),
        )

    return solve(0, len(nums))[3]
