def prev_smaller(nums: list[int]) -> list[int]:
    """Untuk tiap indeks: INDEKS terdekat di kiri yang nilainya lebih kecil (strict), atau -1."""
    res = [-1] * len(nums)
    stack: list[int] = []  # indeks; nilainya naik dari bawah ke atas
    for i, x in enumerate(nums):
        while (
            stack and nums[stack[-1]] >= x
        ):  # yang sama atau lebih besar tidak mungkin jadi jawaban
            stack.pop()
        res[i] = stack[-1] if stack else -1
        stack.append(i)
    return res
