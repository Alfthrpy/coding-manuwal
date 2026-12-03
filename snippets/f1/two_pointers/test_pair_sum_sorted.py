import random
import sys
from itertools import combinations
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

pair_sum_sorted = load_snippet(__file__, "pair_sum_sorted").pair_sum_sorted


def test_examples():
    assert pair_sum_sorted([2, 7, 11, 15], 9) == (0, 1)
    assert pair_sum_sorted([2, 3, 4], 6) == (0, 2)


def test_edge_cases():
    assert pair_sum_sorted([], 0) is None
    assert pair_sum_sorted([5], 5) is None
    assert pair_sum_sorted([3, 3], 6) == (0, 1)
    assert pair_sum_sorted([1, 2, 3], 100) is None


def test_negative_and_large():
    assert pair_sum_sorted([-10, -3, 0, 4, 9], -13) == (0, 1)
    big = 10**15
    assert pair_sum_sorted([-big, 1, big], 0) == (0, 2)


def test_random_vs_brute_force():
    rng = random.Random(7)
    for _ in range(500):
        nums = sorted(rng.randint(-8, 8) for _ in range(rng.randint(0, 9)))
        target = rng.randint(-16, 16)
        got = pair_sum_sorted(nums, target)
        exists = any(a + b == target for a, b in combinations(nums, 2))
        if exists:
            assert got is not None
            i, j = got
            assert i < j and nums[i] + nums[j] == target
        else:
            assert got is None
