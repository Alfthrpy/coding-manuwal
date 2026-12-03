def sum_list(nums: list[int]) -> int:
    # O(n): satu lintasan
    total = 0
    for x in nums:
        total += x
    return total


def count_equal_pairs(nums: list[int]) -> int:
    # O(n^2): dua loop bersarang, setiap pasangan (i < j) dicek sekali
    count = 0
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] == nums[j]:
                count += 1
    return count


def count_halvings(n: int) -> int:
    # O(log n): n dibagi dua terus sampai habis
    steps = 0
    while n > 1:
        n //= 2
        steps += 1
    return steps
