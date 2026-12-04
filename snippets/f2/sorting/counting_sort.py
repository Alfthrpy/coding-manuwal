def counting_sort(nums: list[int]) -> list[int]:
    """Counting sort untuk bilangan bulat dengan rentang (max - min) kecil: O(n + k)."""
    if not nums:
        return []
    low, high = min(nums), max(nums)
    count = [0] * (high - low + 1)  # count[v - low] = berapa kali v muncul
    for x in nums:
        count[x - low] += 1
    result: list[int] = []
    for offset, c in enumerate(count):
        result.extend([low + offset] * c)
    return result
