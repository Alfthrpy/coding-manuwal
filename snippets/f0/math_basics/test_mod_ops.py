import random
import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

m = load_snippet(__file__, "mod_ops")


def test_examples():
    assert m.mod_inverse(3, 7) == 5
    assert m.mod_inverse(1) == 1
    assert (m.mod_inverse(2) * 2) % m.MOD == 1
    assert m.mod_div(10, 5) == 2
    assert m.mod_div(1, 3) * 3 % m.MOD == 1


def test_no_inverse():
    with pytest.raises(ValueError):
        m.mod_inverse(4, 8)
    with pytest.raises(ValueError):
        m.mod_inverse(0, 7)


def test_negative_and_random_vs_pow():
    assert m.mod_inverse(-3, 7) == pow(-3, -1, 7)
    rng = random.Random(2)
    for _ in range(500):
        a = rng.randint(1, m.MOD - 1)
        assert m.mod_inverse(a) == pow(a, -1, m.MOD)
