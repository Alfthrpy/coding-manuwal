import math
import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

m = load_snippet(__file__, "gcd_lcm")


def test_examples_and_edges():
    assert m.gcd(12, 18) == 6
    assert m.gcd(7, 13) == 1
    assert m.gcd(0, 5) == 5
    assert m.gcd(5, 0) == 5
    assert m.gcd(0, 0) == 0
    assert m.gcd(-12, 18) == 6
    assert m.lcm(4, 6) == 12
    assert m.lcm(0, 6) == 0
    assert m.lcm(-4, 6) == 12
    assert m.lcm(10**12, 10**12) == 10**12


def test_random_vs_math():
    rng = random.Random(9)
    for _ in range(500):
        a, b = rng.randint(-(10**6), 10**6), rng.randint(-(10**6), 10**6)
        assert m.gcd(a, b) == math.gcd(a, b)
        assert m.lcm(a, b) == math.lcm(a, b)
