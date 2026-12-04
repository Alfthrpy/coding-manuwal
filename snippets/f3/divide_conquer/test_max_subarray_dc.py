import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

max_subarray_dc = load_snippet(__file__, "max_subarray_dc").max_subarray_dc


def brute(nums: list[int]) -> int:
    n = len(nums)
    return max(sum(nums[i:j]) for i in range(n) for j in range(i + 1, n + 1))


def test_examples():
    assert max_subarray_dc([-2, 1, -3, 4, -1, 2, 1, -5, 4]) == 6
    assert max_subarray_dc([5, 4, -1, 7, 8]) == 23


def test_edge_cases():
    assert max_subarray_dc([]) == 0
    assert max_subarray_dc([1]) == 1
    assert max_subarray_dc([-1]) == -1
    assert max_subarray_dc([-3, -1, -2]) == -1  # semua negatif: elemen terbesar, bukan 0
    assert max_subarray_dc([0, 0, 0]) == 0
    assert max_subarray_dc([2, -1, 2]) == 3  # menyeberangi tengah


def test_large_values():
    big = 10**15
    assert max_subarray_dc([big, -1, big]) == 2 * big - 1


def test_random_vs_brute_force():
    rng = random.Random(23)
    for _ in range(500):
        nums = [rng.randint(-9, 9) for _ in range(rng.randint(1, 14))]
        assert max_subarray_dc(nums) == brute(nums)
