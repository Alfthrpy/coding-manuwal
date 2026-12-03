import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

min_window_cover = load_snippet(__file__, "min_window_cover").min_window_cover


def covers(w, t):
    return all(w.count(ch) >= t.count(ch) for ch in set(t))


def brute_len(s, t):
    best = None
    for i in range(len(s)):
        for j in range(i, len(s)):
            if covers(s[i : j + 1], t) and (best is None or j - i + 1 < best):
                best = j - i + 1
    return best


def test_examples():
    assert min_window_cover("ADOBECODEBANC", "ABC") == "BANC"
    assert min_window_cover("a", "a") == "a"
    assert min_window_cover("a", "aa") == ""


def test_edge_cases():
    assert min_window_cover("", "a") == ""
    assert min_window_cover("abc", "") == ""
    assert min_window_cover("abc", "d") == ""
    assert min_window_cover("aab", "ab") == "ab"
    assert min_window_cover("bba", "ab") == "ba"


def test_random_vs_brute_force():
    rng = random.Random(43)
    for _ in range(400):
        s = "".join(rng.choice("abc") for _ in range(rng.randint(0, 10)))
        t = "".join(rng.choice("abc") for _ in range(rng.randint(1, 4)))
        got = min_window_cover(s, t)
        expected = brute_len(s, t)
        if expected is None:
            assert got == ""
        else:
            assert len(got) == expected and got in s and covers(got, t)
