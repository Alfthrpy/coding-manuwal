import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

count_inversions = load_snippet(__file__, "count_inversions").count_inversions


def brute(nums: list[int]) -> int:
    n = len(nums)
    return sum(1 for i in range(n) for j in range(i + 1, n) if nums[i] > nums[j])


def test_examples():
    assert count_inversions([2, 4, 1, 3, 5]) == 3
    assert count_inversions([5, 4, 3, 2, 1]) == 10
    assert count_inversions([1, 1, 1, 2, 2]) == 0


def test_edge_cases():
    assert count_inversions([]) == 0
    assert count_inversions([9]) == 0
    assert count_inversions([1, 2, 3, 4]) == 0
    assert count_inversions([2, 1]) == 1
    assert count_inversions([3, 3]) == 0  # sama besar bukan inversi


def test_negative_and_large():
    assert count_inversions([0, -1, -2]) == 3
    big = 10**18
    assert count_inversions([big, -big, big - 1]) == 2


def test_reversed_large_n():
    n = 3000
    assert count_inversions(list(range(n, 0, -1))) == n * (n - 1) // 2


def test_input_not_mutated():
    nums = [3, 1, 2]
    count_inversions(nums)
    assert nums == [3, 1, 2]


def test_random_vs_brute_force():
    rng = random.Random(21)
    for _ in range(400):
        nums = [rng.randint(-6, 6) for _ in range(rng.randint(0, 14))]
        assert count_inversions(nums) == brute(nums)
