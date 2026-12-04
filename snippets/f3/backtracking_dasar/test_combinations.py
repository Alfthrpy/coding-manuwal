import math
import sys
from itertools import combinations as it_combinations
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

combinations = load_snippet(__file__, "combinations").combinations


def test_examples():
    assert combinations(4, 2) == [[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]]
    assert combinations(1, 1) == [[1]]


def test_edge_cases():
    assert combinations(3, 0) == [[]]
    assert combinations(0, 0) == [[]]
    assert combinations(3, 3) == [[1, 2, 3]]
    assert combinations(3, 4) == []  # k > n
    assert combinations(0, 1) == []


def test_count_matches_binomial():
    for n in range(0, 11):
        for k in range(0, n + 1):
            assert len(combinations(n, k)) == math.comb(n, k)


def test_all_vs_itertools():
    for n in range(1, 9):
        for k in range(0, n + 1):
            assert combinations(n, k) == [list(c) for c in it_combinations(range(1, n + 1), k)]
