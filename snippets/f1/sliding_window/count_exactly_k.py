def count_exactly_k(nums: list[int], k: int) -> int:
    """Banyak subarray dengan tepat k nilai berbeda: atMost(k) - atMost(k - 1)."""

    def at_most(limit: int) -> int:
        if limit < 0:
            return 0
        count: dict[int, int] = {}
        left = 0
        total = 0
        for right, x in enumerate(nums):
            count[x] = count.get(x, 0) + 1
            while len(count) > limit:
                out = nums[left]
                count[out] -= 1
                if count[out] == 0:
                    del count[out]
                left += 1
            total += right - left + 1  # semua subarray yang berakhir di right dan valid
        return total

    return at_most(k) - at_most(k - 1)
