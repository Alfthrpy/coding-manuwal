def dutch_flag(nums: list[int]) -> None:
    """Urutkan nums yang hanya berisi 0, 1, 2 secara in-place dalam satu lintasan."""
    low, mid, high = 0, 0, len(nums) - 1
    # [0, low) = 0, [low, mid) = 1, (high, akhir] = 2, [mid, high] belum diperiksa
    while mid <= high:
        if nums[mid] == 0:
            nums[low], nums[mid] = nums[mid], nums[low]
            low += 1
            mid += 1
        elif nums[mid] == 1:
            mid += 1
        else:
            nums[mid], nums[high] = nums[high], nums[mid]
            high -= 1  # mid tidak maju: nilai yang baru datang belum diperiksa
