import random
import sys
from itertools import combinations
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

two_sum = load_snippet(__file__, "two_sum").two_sum


def test_examples():
    assert two_sum([2, 7, 11, 15], 9) == (0, 1)
    assert two_sum([3, 2, 4], 6) == (1, 2)
    assert two_sum([3, 3], 6) == (0, 1)


def test_edge_cases():
    assert two_sum([], 0) is None
    assert two_sum([5], 10) is None  # tidak boleh memakai elemen yang sama dua kali
    assert two_sum([-3, 4, 3, 90], 0) == (0, 2)
    big = 10**15
    assert two_sum([big, 1, -big], 0) == (0, 2)


def test_random_vs_brute_force():
    rng = random.Random(21)
    for _ in range(500):
        nums = [rng.randint(-8, 8) for _ in range(rng.randint(0, 9))]
        target = rng.randint(-16, 16)
        got = two_sum(nums, target)
        exists = any(a + b == target for a, b in combinations(nums, 2))
        if exists:
            assert got is not None
            i, j = got
            assert i < j and nums[i] + nums[j] == target
        else:
            assert got is None
