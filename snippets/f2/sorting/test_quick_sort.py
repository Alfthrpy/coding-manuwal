import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

quick_sort = load_snippet(__file__, "quick_sort").quick_sort


def sorted_copy(nums: list[int]) -> list[int]:
    out = nums[:]
    quick_sort(out)
    return out


def test_examples():
    assert sorted_copy([5, 2, 3, 1]) == [1, 2, 3, 5]
    assert sorted_copy([3, 3, 1, 2, 3]) == [1, 2, 3, 3, 3]


def test_edge_cases():
    assert sorted_copy([]) == []
    assert sorted_copy([7]) == [7]
    assert sorted_copy([2, 2, 2, 2]) == [2, 2, 2, 2]
    assert sorted_copy(list(range(50))) == list(range(50))
    assert sorted_copy(list(range(50, 0, -1))) == list(range(1, 51))


def test_negative_and_large():
    assert sorted_copy([-1, -5, 0, 3, -2]) == [-5, -2, -1, 0, 3]
    big = 10**18
    assert sorted_copy([big, -big, 0]) == [-big, 0, big]


def test_many_duplicates_is_fast_enough():
    nums = [1, 2] * 20000  # partisi 2 arah biasa jadi O(n^2) di sini
    assert sorted_copy(nums) == sorted(nums)


def test_random_vs_builtin():
    rng = random.Random(5)
    for _ in range(300):
        nums = [rng.randint(-10, 10) for _ in range(rng.randint(0, 40))]
        assert sorted_copy(nums) == sorted(nums)
