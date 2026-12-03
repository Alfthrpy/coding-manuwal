MOD = 1_000_000_007


def sum_subarray_mins(arr: list[int]) -> int:
    """Jumlah min dari semua subarray kontigu, modulo 1e9+7. Teknik kontribusi, O(n)."""
    n = len(arr)
    left = [0] * n  # jumlah pilihan awal subarray di mana arr[i] adalah minimum
    right = [0] * n  # jumlah pilihan akhir subarray di mana arr[i] adalah minimum
    stack: list[int] = []
    for i in range(n):
        while stack and arr[stack[-1]] > arr[i]:  # kiri strict (>) ...
            stack.pop()
        left[i] = i - (stack[-1] if stack else -1)
        stack.append(i)
    stack.clear()
    for i in range(n - 1, -1, -1):
        while (
            stack and arr[stack[-1]] >= arr[i]
        ):  # ... kanan non-strict (>=): duplikat tidak terhitung dua kali
            stack.pop()
        right[i] = (stack[-1] if stack else n) - i
        stack.append(i)
    return sum(arr[i] * left[i] * right[i] for i in range(n)) % MOD
