import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

merge_sort = load_snippet(__file__, "merge_sort").merge_sort


def test_examples():
    assert merge_sort([5, 2, 3, 1]) == [1, 2, 3, 5]
    assert merge_sort([5, 1, 1, 2, 0, 0]) == [0, 0, 1, 1, 2, 5]


def test_edge_cases():
    assert merge_sort([]) == []
    assert merge_sort([7]) == [7]
    assert merge_sort([2, 2, 2]) == [2, 2, 2]
    assert merge_sort([1, 2, 3, 4]) == [1, 2, 3, 4]
    assert merge_sort([4, 3, 2, 1]) == [1, 2, 3, 4]


def test_negative_and_large():
    assert merge_sort([-1, -5, 0, 3, -2]) == [-5, -2, -1, 0, 3]
    big = 10**18
    assert merge_sort([big, -big, 0, big - 1]) == [-big, 0, big - 1, big]


def test_input_not_mutated():
    nums = [3, 1, 2]
    merge_sort(nums)
    assert nums == [3, 1, 2]


def test_random_vs_builtin():
    rng = random.Random(11)
    for _ in range(300):
        nums = [rng.randint(-20, 20) for _ in range(rng.randint(0, 30))]
        assert merge_sort(nums) == sorted(nums)
