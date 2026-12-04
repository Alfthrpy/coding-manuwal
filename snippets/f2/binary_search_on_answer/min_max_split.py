def min_max_split(nums: list[int], k: int) -> int:
    """Bagi nums (bilangan >= 0) jadi paling banyak k bagian kontigu.

    Minimalkan jumlah bagian terbesar. Binary search pada jawaban:
    feasible(cap) = "cukup <= k bagian bila tiap bagian berjumlah <= cap".
    feasible monoton: makin besar cap, makin mudah.
    """
    if not nums:
        return 0

    def feasible(cap: int) -> bool:
        parts, current = 1, 0
        for x in nums:
            if current + x > cap:  # tidak muat: mulai bagian baru
                parts += 1
                current = x
            else:
                current += x
        return parts <= k

    lo, hi = (
        max(nums),
        sum(nums),
    )  # cap < max(nums) mustahil; cap = sum(nums) selalu cukup (1 bagian)
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if feasible(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo
