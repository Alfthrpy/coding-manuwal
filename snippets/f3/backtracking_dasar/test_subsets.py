import random
import sys
from itertools import combinations
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

subsets = load_snippet(__file__, "subsets").subsets


def canon(lists: list[list[int]]) -> list[tuple[int, ...]]:
    return sorted(tuple(x) for x in lists)


def brute(nums: list[int]) -> list[tuple[int, ...]]:
    s = sorted(nums)
    found = {c for r in range(len(s) + 1) for c in combinations(s, r)}
    return sorted(found)


def test_examples():
    assert canon(subsets([1, 2, 3])) == canon(
        [[], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]]
    )
    assert canon(subsets([1, 2, 2])) == canon([[], [1], [2], [1, 2], [2, 2], [1, 2, 2]])


def test_edge_cases():
    assert subsets([]) == [[]]
    assert canon(subsets([0])) == canon([[], [0]])
    assert canon(subsets([5, 5, 5])) == canon([[], [5], [5, 5], [5, 5, 5]])


def test_negative_and_count():
    assert len(subsets([-1, -2, 3, 4, 5])) == 32
    assert canon(subsets([-1, -1])) == canon([[], [-1], [-1, -1]])


def test_input_not_mutated_and_results_independent():
    nums = [3, 1, 2]
    out = subsets(nums)
    assert nums == [3, 1, 2]
    out[0].append(99)  # hasil harus salinan, bukan path yang dipakai bersama
    assert 99 not in [x for sub in out[1:] for x in sub]


def test_random_vs_brute_force():
    rng = random.Random(51)
    for _ in range(300):
        nums = [rng.randint(-3, 3) for _ in range(rng.randint(0, 8))]
        assert canon(subsets(nums)) == brute(nums)
