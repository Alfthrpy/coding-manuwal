import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

koko_eating = load_snippet(__file__, "koko_eating").koko_eating


def brute(piles: list[int], h: int) -> int:
    for speed in range(1, max(piles) + 1):
        if sum(-(-p // speed) for p in piles) <= h:
            return speed
    raise AssertionError("tidak mungkin: speed = max(piles) selalu cukup")


def test_examples():
    assert koko_eating([3, 6, 7, 11], 8) == 4
    assert koko_eating([30, 11, 23, 4, 20], 5) == 30
    assert koko_eating([30, 11, 23, 4, 20], 6) == 23


def test_edge_cases():
    assert koko_eating([], 5) == 0
    assert koko_eating([1], 1) == 1
    assert koko_eating([10], 1) == 10
    assert koko_eating([10], 10) == 1
    assert koko_eating([5, 5, 5], 3) == 5


def test_large_values():
    big = 10**9
    assert koko_eating([big], 2) == big // 2
    assert koko_eating([big, big], 2) == big


def test_random_vs_brute_force():
    rng = random.Random(41)
    for _ in range(400):
        piles = [rng.randint(1, 30) for _ in range(rng.randint(1, 6))]
        h = rng.randint(len(piles), len(piles) + 20)
        assert koko_eating(piles, h) == brute(piles, h)
