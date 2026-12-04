def next_greater(nums: list[int]) -> list[int]:
    """Untuk tiap indeks: NILAI pertama di kanan yang lebih besar, atau -1. O(n)."""
    res = [-1] * len(nums)
    stack: list[int] = []  # indeks; nilainya menurun dari bawah ke atas
    for i, x in enumerate(nums):
        while stack and nums[stack[-1]] < x:
            res[stack.pop()] = x  # x adalah next greater untuk elemen yang di-pop
        stack.append(i)
    return res
