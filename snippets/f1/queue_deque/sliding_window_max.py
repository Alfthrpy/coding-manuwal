from collections import deque


def sliding_window_max(nums: list[int], k: int) -> list[int]:
    """Maksimum tiap window berukuran k. Monotonic deque, O(n)."""
    if k <= 0 or k > len(nums):
        return []
    dq: deque[int] = deque()  # indeks; nilainya menurun dari depan ke belakang
    result: list[int] = []
    for i, x in enumerate(nums):
        while (
            dq and nums[dq[-1]] <= x
        ):  # yang lebih kecil/sama tidak akan pernah jadi maksimum lagi
            dq.pop()
        dq.append(i)
        if dq[0] <= i - k:  # elemen terdepan sudah keluar dari window
            dq.popleft()
        if i >= k - 1:
            result.append(nums[dq[0]])  # terdepan = maksimum window saat ini
    return result
