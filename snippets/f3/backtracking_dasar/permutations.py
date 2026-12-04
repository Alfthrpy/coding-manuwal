def permutations(nums: list[int]) -> list[list[int]]:
    """Semua permutasi unik (LeetCode 46 dan 47). Boleh ada duplikat di nums.

    `used[i]` menandai elemen yang sudah ada di path. Untuk duplikat: sort dulu, lalu
    nilai yang sama hanya boleh dipakai berurutan (elemen kembar sebelumnya harus sudah dipakai).
    """
    nums = sorted(nums)
    n = len(nums)
    used = [False] * n
    path: list[int] = []
    result: list[list[int]] = []

    def backtrack() -> None:
        if len(path) == n:
            result.append(path[:])
            return
        for i in range(n):
            if used[i]:
                continue
            if i > 0 and nums[i] == nums[i - 1] and not used[i - 1]:
                continue  # kembar yang di depannya belum dipakai: urutan ini sudah dicakup
            used[i] = True  # choose
            path.append(nums[i])
            backtrack()  # explore
            path.pop()  # unchoose
            used[i] = False

    backtrack()
    return result
