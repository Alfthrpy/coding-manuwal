def fixed_window_max_sum(nums: list[int], k: int) -> int | None:
    """Jumlah terbesar dari subarray kontigu berukuran tepat k. None bila k tidak valid."""
    if k <= 0 or k > len(nums):
        return None
    window = sum(nums[:k])
    best = window
    for right in range(k, len(nums)):
        window += nums[right] - nums[right - k]  # masuk satu di kanan, keluar satu di kiri
        best = max(best, window)
    return best
