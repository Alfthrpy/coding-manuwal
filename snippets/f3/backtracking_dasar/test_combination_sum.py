import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

combination_sum = load_snippet(__file__, "combination_sum").combination_sum


def canon(lists: list[list[int]]) -> list[tuple[int, ...]]:
    return sorted(tuple(sorted(x)) for x in lists)


def brute(candidates: list[int], target: int) -> list[tuple[int, ...]]:
    found: set[tuple[int, ...]] = set()

    def go(i: int, remain: int, path: tuple[int, ...]) -> None:
        if remain == 0:
            found.add(path)
            return
        if i == len(candidates) or remain < 0:
            return
        go(i, remain - candidates[i], path + (candidates[i],))  # pakai lagi
        go(i + 1, remain, path)  # lewati

    go(0, target, ())
    return sorted(tuple(sorted(p)) for p in found)


def test_examples():
    assert canon(combination_sum([2, 3, 6, 7], 7)) == canon([[2, 2, 3], [7]])
    assert canon(combination_sum([2, 3, 5], 8)) == canon([[2, 2, 2, 2], [2, 3, 3], [3, 5]])
    assert combination_sum([2], 1) == []


def test_edge_cases():
    assert combination_sum([], 5) == []
    assert combination_sum([1], 0) == [[]]
    assert combination_sum([5], 5) == [[5]]
    assert combination_sum([1], 4) == [[1, 1, 1, 1]]
    assert combination_sum([7, 8], 3) == []


def test_large_values_prune_quickly():
    big = 10**9
    assert canon(combination_sum([big, big + 1], big)) == canon([[big]])


def test_input_not_mutated():
    cands = [3, 2]
    combination_sum(cands, 5)
    assert cands == [3, 2]


def test_random_vs_brute_force():
    rng = random.Random(71)
    for _ in range(300):
        cands = rng.sample(range(1, 9), rng.randint(0, 4))
        target = rng.randint(0, 14)
        assert canon(combination_sum(cands, target)) == brute(sorted(cands), target)
