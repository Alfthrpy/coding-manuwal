import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

shortest = load_snippet(
    __file__, "shortest_subarray_sum_at_least_k"
).shortest_subarray_sum_at_least_k


def brute(nums, k):
    best = -1
    for i in range(len(nums)):
        total = 0
        for j in range(i, len(nums)):
            total += nums[j]
            if total >= k and (best == -1 or j - i + 1 < best):
                best = j - i + 1
    return best


def test_examples():
    assert shortest([1], 1) == 1
    assert shortest([1, 2], 4) == -1
    assert shortest([2, -1, 2], 3) == 3


def test_edge_cases():
    assert shortest([], 1) == -1
    assert shortest([5], 5) == 1
    assert shortest([-1, -2], 1) == -1
    assert shortest([84, -37, 32, 40, 95], 167) == 3
    assert shortest([1, 1, 1], 2) == 2
    assert shortest([10**15, -(10**15), 10**15], 10**15) == 1


def test_random_vs_brute_force():
    rng = random.Random(74)
    for _ in range(600):
        nums = [rng.randint(-5, 6) for _ in range(rng.randint(0, 10))]
        k = rng.randint(1, 10)
        assert shortest(nums, k) == brute(nums, k), (nums, k)
