MOD = 10**9 + 7


def mod_inverse(a: int, m: int = MOD) -> int:
    # invers a modulo m lewat extended Euclid; gagal bila gcd(a, m) != 1. Alternatif: pow(a, -1, m)
    old_r, r = a % m, m
    old_x, x = 1, 0
    while r:
        q = old_r // r
        old_r, r = r, old_r - q * r
        old_x, x = x, old_x - q * x
    if old_r != 1:
        raise ValueError("invers tidak ada")
    return old_x % m


def mod_div(a: int, b: int, m: int = MOD) -> int:
    # a / b di aritmetika modulo: a * invers(b). Dasar untuk nCr modulo
    return a % m * mod_inverse(b, m) % m
