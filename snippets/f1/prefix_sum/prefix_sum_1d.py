def build_prefix(nums: list[int]) -> list[int]:
    """prefix[i] = jumlah nums[0:i]; panjangnya len(nums) + 1, prefix[0] = 0."""
    prefix = [0] * (len(nums) + 1)
    for i, x in enumerate(nums):
        prefix[i + 1] = prefix[i] + x
    return prefix


def range_sum(prefix: list[int], left: int, right: int) -> int:
    """Jumlah nums[left..right] (kedua ujung inklusif) dalam O(1)."""
    return prefix[right + 1] - prefix[left]
