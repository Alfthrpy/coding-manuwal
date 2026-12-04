import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

fixed_window_max_sum = load_snippet(__file__, "fixed_window_max_sum").fixed_window_max_sum


def test_examples():
    assert fixed_window_max_sum([1, 12, -5, -6, 50, 3], 4) == 51
    assert fixed_window_max_sum([2, 1, 5, 1, 3, 2], 3) == 9


def test_edge_cases():
    assert fixed_window_max_sum([], 1) is None
    assert fixed_window_max_sum([5], 1) == 5
    assert fixed_window_max_sum([1, 2, 3], 3) == 6
    assert fixed_window_max_sum([1, 2, 3], 4) is None
    assert fixed_window_max_sum([1, 2, 3], 0) is None
    assert fixed_window_max_sum([-3, -1, -2], 2) == -3
    big = 10**15
    assert fixed_window_max_sum([big, big, -big], 2) == 2 * big


def test_random_vs_brute_force():
    rng = random.Random(41)
    for _ in range(400):
        nums = [rng.randint(-9, 9) for _ in range(rng.randint(0, 10))]
        k = rng.randint(0, 12)
        got = fixed_window_max_sum(nums, k)
        if k <= 0 or k > len(nums):
            assert got is None
        else:
            assert got == max(sum(nums[i : i + k]) for i in range(len(nums) - k + 1))
