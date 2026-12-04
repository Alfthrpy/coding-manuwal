def upper_bound(nums: list[int], target: int) -> int:
    """Indeks pertama dengan nums[i] > target (len(nums) bila tidak ada). nums terurut naik.

    Sama dengan bisect.bisect_right(nums, target). Jumlah kemunculan target =
    upper_bound(nums, target) - lower_bound(nums, target).
    """
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] > target:  # satu-satunya beda dari lower_bound: > bukan >=
            hi = mid
        else:
            lo = mid + 1
    return lo
