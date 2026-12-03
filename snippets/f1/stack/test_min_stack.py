import random
import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

MinStack = load_snippet(__file__, "min_stack").MinStack


def test_examples():
    s = MinStack()
    s.push(-2)
    s.push(0)
    s.push(-3)
    assert s.get_min() == -3
    assert s.pop() == -3
    assert s.top() == 0
    assert s.get_min() == -2


def test_edge_cases():
    s = MinStack()
    with pytest.raises(IndexError):
        s.pop()
    with pytest.raises(IndexError):
        s.get_min()
    s.push(5)
    s.push(5)
    s.pop()
    assert s.get_min() == 5  # duplikat minimum tidak boleh hilang saat satu di-pop
    assert len(s) == 1


def test_random_vs_model():
    rng = random.Random(62)
    for _ in range(300):
        s = MinStack()
        model: list[int] = []
        for _ in range(30):
            if model and rng.random() < 0.4:
                assert s.pop() == model.pop()
            else:
                x = rng.randint(-5, 5)
                s.push(x)
                model.append(x)
            if model:
                assert s.top() == model[-1]
                assert s.get_min() == min(model)
            assert len(s) == len(model)
