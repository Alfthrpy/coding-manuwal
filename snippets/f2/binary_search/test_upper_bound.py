import bisect
import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

upper_bound = load_snippet(__file__, "upper_bound").upper_bound


def test_examples():
    assert upper_bound([1, 3, 3, 5, 8], 3) == 3
    assert upper_bound([1, 3, 3, 5, 8], 4) == 3
    assert upper_bound([5, 7, 7, 8, 8, 10], 8) == 5


def test_edge_cases():
    assert upper_bound([], 5) == 0
    assert upper_bound([5], 5) == 1
    assert upper_bound([5], 4) == 0
    assert upper_bound([2, 2, 2, 2], 2) == 4
    assert upper_bound([1, 2, 3], 100) == 3
    assert upper_bound([1, 2, 3], -100) == 0


def test_negative_and_large():
    assert upper_bound([-(10**18), -3, 0, 10**18], -3) == 2
    assert upper_bound([-(10**18), -3, 0, 10**18], 10**18) == 4


def test_random_vs_bisect():
    rng = random.Random(12)
    for _ in range(500):
        nums = sorted(rng.randint(-10, 10) for _ in range(rng.randint(0, 15)))
        t = rng.randint(-12, 12)
        assert upper_bound(nums, t) == bisect.bisect_right(nums, t)
