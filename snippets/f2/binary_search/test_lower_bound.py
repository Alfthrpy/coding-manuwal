import bisect
import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

lower_bound = load_snippet(__file__, "lower_bound").lower_bound


def test_examples():
    assert lower_bound([1, 3, 3, 5, 8], 3) == 1
    assert lower_bound([1, 3, 3, 5, 8], 4) == 3
    assert lower_bound([1, 3, 5, 6], 2) == 1  # "Search Insert Position"


def test_edge_cases():
    assert lower_bound([], 5) == 0
    assert lower_bound([5], 5) == 0
    assert lower_bound([5], 6) == 1
    assert lower_bound([5], 4) == 0
    assert lower_bound([2, 2, 2, 2], 2) == 0
    assert lower_bound([1, 2, 3], 100) == 3
    assert lower_bound([1, 2, 3], -100) == 0


def test_negative_and_large():
    assert lower_bound([-(10**18), -3, 0, 10**18], -3) == 1
    assert lower_bound([-(10**18), -3, 0, 10**18], 10**18) == 3


def test_random_vs_bisect():
    rng = random.Random(6)
    for _ in range(500):
        nums = sorted(rng.randint(-10, 10) for _ in range(rng.randint(0, 15)))
        t = rng.randint(-12, 12)
        assert lower_bound(nums, t) == bisect.bisect_left(nums, t)
