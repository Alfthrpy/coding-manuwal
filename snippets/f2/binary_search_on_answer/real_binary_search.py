from collections.abc import Callable


def real_binary_search(
    lo: float, hi: float, pred: Callable[[float], bool], iterations: int = 100
) -> float:
    """Nilai real terkecil x di [lo, hi] dengan pred(x) True (pred monoton: False ... True).

    Pakai jumlah iterasi tetap, bukan `while hi - lo > eps`: tidak bisa macet karena
    presisi float. 100 iterasi menyempitkan rentang 2^-100 kali, lebih dari cukup untuk double.
    Syarat: pred(hi) True.
    """
    for _ in range(iterations):
        mid = (lo + hi) / 2
        if pred(mid):
            hi = mid
        else:
            lo = mid
    return hi
