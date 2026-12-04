def subsets(nums: list[int]) -> list[list[int]]:
    """Semua subset unik (LeetCode 78 dan 90). Boleh ada duplikat di nums.

    Template: choose -> explore -> unchoose. Pada tiap kedalaman, nilai yang sama
    tidak dipilih dua kali di posisi yang sama (sort + skip), jadi tidak ada subset kembar.
    """
    nums = sorted(nums)  # duplikat jadi bertetangga
    result: list[list[int]] = []
    path: list[int] = []

    def backtrack(start: int) -> None:
        result.append(path[:])  # tiap node di pohon keputusan adalah satu subset; SALIN path
        for i in range(start, len(nums)):
            if i > start and nums[i] == nums[i - 1]:
                continue  # nilai sama sudah dicoba di posisi ini
            path.append(nums[i])  # choose
            backtrack(i + 1)  # explore
            path.pop()  # unchoose

    backtrack(0)
    return result
