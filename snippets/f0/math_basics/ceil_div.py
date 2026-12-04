def ceil_div(a: int, b: int) -> int:
    # pembulatan ke atas untuk bilangan bulat.
    # // di Python membulatkan ke BAWAH (floor), juga untuk negatif
    return -(-a // b)
