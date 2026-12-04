import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

prev_smaller = load_snippet(__file__, "prev_smaller").prev_smaller


def brute(nums):
    out = []
    for i, x in enumerate(nums):
        j = i - 1
        while j >= 0 and nums[j] >= x:
            j -= 1
        out.append(j)
    return out


def test_examples():
    assert prev_smaller([3, 7, 8, 4]) == [-1, 0, 1, 0]
    assert prev_smaller([2, 1, 5, 6, 2, 3]) == [-1, -1, 1, 2, 1, 4]


def test_edge_cases():
    assert prev_smaller([]) == []
    assert prev_smaller([5]) == [-1]
    assert prev_smaller([2, 2, 2]) == [-1, -1, -1]  # strict: yang sama tidak dihitung
    assert prev_smaller([1, 2, 3]) == [-1, 0, 1]
    assert prev_smaller([3, 2, 1]) == [-1, -1, -1]


def test_random_vs_brute_force():
    rng = random.Random(52)
    for _ in range(500):
        nums = [rng.randint(-5, 5) for _ in range(rng.randint(0, 10))]
        assert prev_smaller(nums) == brute(nums)
