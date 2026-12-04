import random
import sys
from itertools import permutations as it_permutations
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

permutations = load_snippet(__file__, "permutations").permutations


def canon(lists: list[list[int]]) -> list[tuple[int, ...]]:
    return sorted(tuple(x) for x in lists)


def test_examples():
    assert canon(permutations([1, 2, 3])) == canon(
        [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]
    )
    assert canon(permutations([1, 1, 2])) == canon([[1, 1, 2], [1, 2, 1], [2, 1, 1]])


def test_edge_cases():
    assert permutations([]) == [[]]
    assert permutations([7]) == [[7]]
    assert permutations([2, 2, 2]) == [[2, 2, 2]]


def test_negative_and_count():
    assert len(permutations([-1, 0, 5, 9, 10**9])) == 120
    assert canon(permutations([-1, -1, 0])) == canon([[-1, -1, 0], [-1, 0, -1], [0, -1, -1]])


def test_no_duplicates_and_input_not_mutated():
    nums = [2, 1, 2, 1]
    out = permutations(nums)
    assert nums == [2, 1, 2, 1]
    assert len(out) == len(set(map(tuple, out))) == 6  # 4! / (2! * 2!)


def test_random_vs_itertools():
    rng = random.Random(61)
    for _ in range(200):
        nums = [rng.randint(-2, 2) for _ in range(rng.randint(0, 6))]
        assert canon(permutations(nums)) == sorted(set(it_permutations(nums)))
