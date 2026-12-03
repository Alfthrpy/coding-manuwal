import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

rotate_array = load_snippet(__file__, "rotate_array").rotate_array


def rotated(nums, k):
    a = list(nums)
    rotate_array(a, k)
    return a


def test_examples():
    assert rotated([1, 2, 3, 4, 5, 6, 7], 3) == [5, 6, 7, 1, 2, 3, 4]
    assert rotated([-1, -100, 3, 99], 2) == [3, 99, -1, -100]


def test_edge_cases():
    assert rotated([], 5) == []
    assert rotated([1], 10) == [1]
    assert rotated([1, 2, 3], 0) == [1, 2, 3]
    assert rotated([1, 2, 3], 3) == [1, 2, 3]
    assert rotated([1, 2, 3], 4) == [3, 1, 2]
    assert rotated([7, 7, 7], 1) == [7, 7, 7]


def test_random_vs_slicing():
    rng = random.Random(11)
    for _ in range(300):
        nums = [rng.randint(-9, 9) for _ in range(rng.randint(0, 10))]
        k = rng.randint(0, 25)
        n = len(nums)
        expected = nums[-(k % n) :] + nums[: n - (k % n)] if n and k % n else list(nums)
        assert rotated(nums, k) == expected
