import random
import sys
from collections import Counter
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

frequency_count = load_snippet(__file__, "frequency_count").frequency_count


def test_examples():
    assert frequency_count(["a", "b", "a"]) == {"a": 2, "b": 1}


def test_edge_cases():
    assert frequency_count([]) == {}
    assert frequency_count(["x"]) == {"x": 1}
    assert frequency_count(["z"] * 5) == {"z": 5}
    assert frequency_count(["", ""]) == {"": 2}


def test_random_vs_counter():
    rng = random.Random(2)
    for _ in range(300):
        items = [rng.choice("abcd") for _ in range(rng.randint(0, 12))]
        assert frequency_count(items) == dict(Counter(items))
