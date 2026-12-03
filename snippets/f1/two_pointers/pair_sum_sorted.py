def pair_sum_sorted(nums: list[int], target: int) -> tuple[int, int] | None:
    """Cari indeks (i, j), i < j, dengan nums[i] + nums[j] == target. nums harus terurut naik."""
    left, right = 0, len(nums) - 1
    while left < right:
        total = nums[left] + nums[right]
        if total == target:
            return left, right
        if total < target:
            left += 1  # terlalu kecil: nums[left] tidak mungkin cocok dengan siapa pun lagi
        else:
            right -= 1  # terlalu besar: nums[right] tidak mungkin cocok dengan siapa pun lagi
    return None
