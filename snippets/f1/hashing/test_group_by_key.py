import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

group_by_key = load_snippet(__file__, "group_by_key").group_by_key


def normalize(groups):
    return sorted(sorted(g) for g in groups)


def test_examples():
    got = group_by_key(["eat", "tea", "tan", "ate", "nat", "bat"])
    assert got == [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]


def test_edge_cases():
    assert group_by_key([]) == []
    assert group_by_key([""]) == [[""]]
    assert group_by_key(["a"]) == [["a"]]
    assert group_by_key(["ab", "ab"]) == [["ab", "ab"]]
    assert group_by_key(["ab", "abc"]) == [["ab"], ["abc"]]


def test_random_vs_brute_force():
    rng = random.Random(8)
    for _ in range(300):
        words = [
            "".join(rng.choice("abc") for _ in range(rng.randint(0, 4)))
            for _ in range(rng.randint(0, 8))
        ]
        got = group_by_key(words)
        brute: list[list[str]] = []
        for w in words:
            for g in brute:
                if sorted(g[0]) == sorted(w):
                    g.append(w)
                    break
            else:
                brute.append([w])
        assert normalize(got) == normalize(brute)
        assert sum(len(g) for g in got) == len(words)
