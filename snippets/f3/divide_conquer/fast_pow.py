def fast_pow(x: float, n: int) -> float:
    """x**n dengan O(log n) perkalian (LeetCode 50). n boleh negatif.

    x = 0 dengan n < 0 tidak terdefinisi (Python melempar ZeroDivisionError).
    """
    if n < 0:
        return 1 / fast_pow(x, -n)
    if n == 0:
        return 1.0
    half = fast_pow(x, n // 2)  # hitung SEKALI lalu pakai dua kali; dua panggilan = kembali O(n)
    return half * half if n % 2 == 0 else half * half * x
