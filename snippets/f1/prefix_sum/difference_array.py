def range_add(nums: list[int], updates: list[tuple[int, int, int]]) -> list[int]:
    """Terapkan banyak update (left, right, delta): tambah delta ke nums[left..right]. O(n + q)."""
    n = len(nums)
    diff = [0] * (
        n + 1
    )  # diff[i] = perubahan nilai dari i-1 ke i; slot ekstra menampung batas kanan
    for left, right, delta in updates:
        diff[left] += delta
        diff[right + 1] -= delta  # efek delta berhenti setelah right
    result = []
    running = 0
    for i in range(n):
        running += diff[i]  # prefix sum dari diff = total delta di posisi i
        result.append(nums[i] + running)
    return result
