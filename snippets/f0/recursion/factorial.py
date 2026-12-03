def factorial(n: int) -> int:
    if n <= 1:  # base case: tanpa ini rekursi tidak pernah berhenti
        return 1
    return n * factorial(n - 1)  # recursive case: masalah lebih kecil
