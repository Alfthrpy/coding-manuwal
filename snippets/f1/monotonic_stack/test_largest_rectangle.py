import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

largest_rectangle = load_snippet(__file__, "largest_rectangle").largest_rectangle


def brute(h):
    best = 0
    for i in range(len(h)):
        low = h[i]
        for j in range(i, len(h)):
            low = min(low, h[j])
            best = max(best, low * (j - i + 1))
    return best


def test_examples():
    assert largest_rectangle([2, 1, 5, 6, 2, 3]) == 10
    assert largest_rectangle([2, 4]) == 4


def test_edge_cases():
    assert largest_rectangle([]) == 0
    assert largest_rectangle([5]) == 5
    assert largest_rectangle([0, 0]) == 0
    assert largest_rectangle([3, 3, 3]) == 9
    assert largest_rectangle([1, 2, 3, 4, 5]) == 9
    assert largest_rectangle([5, 4, 3, 2, 1]) == 9
    assert largest_rectangle([10**9] * 3) == 3 * 10**9


def test_random_vs_brute_force():
    rng = random.Random(53)
    for _ in range(500):
        h = [rng.randint(0, 6) for _ in range(rng.randint(0, 10))]
        assert largest_rectangle(h) == brute(h)
