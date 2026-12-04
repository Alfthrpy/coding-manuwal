from collections import deque


def shortest_subarray_sum_at_least_k(nums: list[int], k: int) -> int:
    """Panjang subarray terpendek dengan jumlah >= k (boleh ada negatif), atau -1. O(n)."""
    n = len(nums)
    prefix = [0] * (n + 1)
    for i, x in enumerate(nums):
        prefix[i + 1] = prefix[i] + x
    best = n + 1
    dq: deque[int] = deque()  # indeks prefix; nilai prefix menaik dari depan ke belakang
    for j in range(n + 1):
        while dq and prefix[j] - prefix[dq[0]] >= k:  # depan sudah cukup: catat lalu buang
            best = min(best, j - dq.popleft())
        while dq and prefix[dq[-1]] >= prefix[j]:  # prefix lebih besar di belakang tidak berguna
            dq.pop()
        dq.append(j)
    return -1 if best > n else best
