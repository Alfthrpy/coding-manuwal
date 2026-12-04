import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
import pytest
from conftest import load_snippet  # noqa: E402

QueueTwoStacks = load_snippet(__file__, "queue_two_stacks").QueueTwoStacks


def test_examples():
    q = QueueTwoStacks()
    q.push(1)
    q.push(2)
    assert q.peek() == 1
    assert q.pop() == 1
    assert not q.empty()
    assert q.pop() == 2
    assert q.empty()


def test_edge_cases():
    q = QueueTwoStacks()
    assert q.empty()
    with pytest.raises(IndexError):
        q.pop()
    with pytest.raises(IndexError):
        q.peek()
    q.push(1)
    assert q.pop() == 1
    q.push(2)  # push setelah antrean pernah kosong
    q.push(3)
    assert q.pop() == 2


def test_random_vs_model():
    rng = random.Random(72)
    for _ in range(300):
        q = QueueTwoStacks()
        model: list[int] = []
        for _ in range(40):
            if model and rng.random() < 0.45:
                assert q.pop() == model.pop(0)
            else:
                x = rng.randint(0, 99)
                q.push(x)
                model.append(x)
            assert q.empty() == (not model)
            if model:
                assert q.peek() == model[0]
