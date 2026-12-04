from collections.abc import Callable


def first_true(lo: int, hi: int, pred: Callable[[int], bool]) -> int:
    """Indeks terkecil x di [lo, hi) dengan pred(x) True; hi bila tidak ada.

    Syarat: pred monoton (False ... False True ... True) pada [lo, hi).
    Invariant: semua x < lo berpredikat False, semua x >= hi berpredikat True.
    """
    while lo < hi:
        mid = (
            lo + (hi - lo) // 2
        )  # di Python (lo + hi) // 2 juga aman, tapi kebiasaan ini aman di TS/Java/C++
        if pred(mid):
            hi = mid  # mid mungkin jawaban: simpan di rentang
        else:
            lo = mid + 1  # mid pasti bukan jawaban: buang
    return lo
