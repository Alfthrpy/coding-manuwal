import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

longest_window_at_most_k = load_snippet(
    __file__, "longest_window_at_most_k"
).longest_window_at_most_k


def brute(s, k):
    best = 0
    for i in range(len(s)):
        for j in range(i, len(s)):
            if len(set(s[i : j + 1])) <= k:
                best = max(best, j - i + 1)
    return best


def test_examples():
    assert longest_window_at_most_k("eceba", 2) == 3
    assert longest_window_at_most_k("aa", 1) == 2


def test_edge_cases():
    assert longest_window_at_most_k("", 2) == 0
    assert longest_window_at_most_k("abc", 0) == 0
    assert longest_window_at_most_k("a", 1) == 1
    assert longest_window_at_most_k("abc", 5) == 3
    assert longest_window_at_most_k("aaaa", 1) == 4


def test_random_vs_brute_force():
    rng = random.Random(42)
    for _ in range(400):
        s = "".join(rng.choice("abcd") for _ in range(rng.randint(0, 12)))
        k = rng.randint(0, 5)
        assert longest_window_at_most_k(s, k) == brute(s, k)
