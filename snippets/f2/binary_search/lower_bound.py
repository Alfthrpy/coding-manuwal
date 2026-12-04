def lower_bound(nums: list[int], target: int) -> int:
    """Indeks pertama dengan nums[i] >= target (len(nums) bila tidak ada). nums terurut naik.

    Sama dengan bisect.bisect_left(nums, target).
    """
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] >= target:
            hi = mid
        else:
            lo = mid + 1
    return lo
