import random
import sys
from itertools import combinations
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

three_sum = load_snippet(__file__, "three_sum").three_sum


def brute(nums):
    return sorted({tuple(sorted(t)) for t in combinations(nums, 3) if sum(t) == 0})


def test_examples():
    assert three_sum([-1, 0, 1, 2, -1, -4]) == [[-1, -1, 2], [-1, 0, 1]]
    assert three_sum([0, 1, 1]) == []
    assert three_sum([0, 0, 0]) == [[0, 0, 0]]


def test_edge_cases():
    assert three_sum([]) == []
    assert three_sum([0]) == []
    assert three_sum([0, 0]) == []
    assert three_sum([0, 0, 0, 0, 0]) == [[0, 0, 0]]
    assert three_sum([1, 2, 3]) == []
    assert three_sum([-5, -4, -3]) == []


def test_large_values_and_input_untouched():
    big = 10**15
    nums = [big, -big, 0, 1]
    assert three_sum(nums) == [[-big, 0, big]]
    assert nums == [big, -big, 0, 1]


def test_random_vs_brute_force():
    rng = random.Random(11)
    for _ in range(400):
        nums = [rng.randint(-5, 5) for _ in range(rng.randint(0, 10))]
        assert [tuple(t) for t in three_sum(nums)] == brute(nums)
