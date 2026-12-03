import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

sliding_window_max = load_snippet(__file__, "sliding_window_max").sliding_window_max


def brute(nums, k):
    if k <= 0 or k > len(nums):
        return []
    return [max(nums[i : i + k]) for i in range(len(nums) - k + 1)]


def test_examples():
    assert sliding_window_max([1, 3, -1, -3, 5, 3, 6, 7], 3) == [3, 3, 5, 5, 6, 7]
    assert sliding_window_max([1], 1) == [1]


def test_edge_cases():
    assert sliding_window_max([], 1) == []
    assert sliding_window_max([1, 2], 3) == []
    assert sliding_window_max([1, 2], 0) == []
    assert sliding_window_max([4, 4, 4], 2) == [4, 4]  # duplikat
    assert sliding_window_max([5, 4, 3, 2, 1], 2) == [5, 4, 3, 2]
    assert sliding_window_max([1, 2, 3, 4, 5], 5) == [5]
    assert sliding_window_max([10**15, -(10**15), 3], 2) == [10**15, 3]


def test_random_vs_brute_force():
    rng = random.Random(73)
    for _ in range(500):
        nums = [rng.randint(-6, 6) for _ in range(rng.randint(0, 12))]
        k = rng.randint(0, 14)
        assert sliding_window_max(nums, k) == brute(nums, k)
