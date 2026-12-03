import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

next_greater = load_snippet(__file__, "next_greater").next_greater


def brute(nums):
    return [next((y for y in nums[i + 1 :] if y > x), -1) for i, x in enumerate(nums)]


def test_examples():
    assert next_greater([2, 1, 2, 4, 3]) == [4, 2, 4, -1, -1]
    assert next_greater([1, 3, 4, 2]) == [3, 4, -1, -1]


def test_edge_cases():
    assert next_greater([]) == []
    assert next_greater([7]) == [-1]
    assert next_greater([3, 3, 3]) == [-1, -1, -1]
    assert next_greater([1, 2, 3, 4]) == [2, 3, 4, -1]
    assert next_greater([4, 3, 2, 1]) == [-1, -1, -1, -1]
    assert next_greater([10**15, 10**15 + 1]) == [10**15 + 1, -1]


def test_random_vs_brute_force():
    rng = random.Random(51)
    for _ in range(500):
        nums = [rng.randint(-5, 5) for _ in range(rng.randint(0, 10))]
        assert next_greater(nums) == brute(nums)
