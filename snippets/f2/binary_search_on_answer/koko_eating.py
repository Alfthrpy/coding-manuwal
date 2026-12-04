def koko_eating(piles: list[int], h: int) -> int:
    """Kecepatan makan minimum (buah per jam) agar semua tumpukan habis dalam h jam (LeetCode 875).

    Syarat soal: len(piles) <= h dan semua pile >= 1.
    feasible(speed) = total jam <= h; makin cepat makin mudah, jadi monoton.
    """
    if not piles:
        return 0

    def hours(speed: int) -> int:
        return sum(-(-p // speed) for p in piles)  # -(-p // s) = ceil(p / s) untuk bilangan bulat

    lo, hi = 1, max(piles)  # kecepatan max(piles) selalu cukup: tiap tumpukan 1 jam
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if hours(mid) <= h:
            hi = mid
        else:
            lo = mid + 1
    return lo
