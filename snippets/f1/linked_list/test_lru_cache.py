import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

LRUCache = load_snippet(__file__, "lru_cache").LRUCache


class Model:
    """Pembanding sederhana: list pasangan, paling baru di belakang."""

    def __init__(self, capacity):
        self.capacity = capacity
        self.items = []

    def get(self, key):
        for i, (k, v) in enumerate(self.items):
            if k == key:
                self.items.append(self.items.pop(i))
                return v
        return -1

    def put(self, key, value):
        for i, (k, _) in enumerate(self.items):
            if k == key:
                self.items.pop(i)
                break
        else:
            if self.capacity <= 0:
                return
            if len(self.items) == self.capacity:
                self.items.pop(0)
        self.items.append((key, value))


def test_examples():
    c = LRUCache(2)
    c.put(1, 1)
    c.put(2, 2)
    assert c.get(1) == 1
    c.put(3, 3)  # membuang kunci 2
    assert c.get(2) == -1
    c.put(4, 4)  # membuang kunci 1
    assert c.get(1) == -1
    assert c.get(3) == 3
    assert c.get(4) == 4


def test_edge_cases():
    c = LRUCache(1)
    assert c.get(1) == -1
    c.put(1, 10)
    c.put(1, 20)  # update, bukan insert baru
    assert c.get(1) == 20
    c.put(2, 30)
    assert c.get(1) == -1
    assert c.get(2) == 30
    z = LRUCache(0)
    z.put(1, 1)
    assert z.get(1) == -1
    big = LRUCache(2)
    big.put(10**15, 10**15)
    assert big.get(10**15) == 10**15


def test_put_existing_refreshes_recency():
    c = LRUCache(2)
    c.put(1, 1)
    c.put(2, 2)
    c.put(1, 100)  # 1 sekarang paling baru
    c.put(3, 3)  # yang dibuang harus 2
    assert c.get(2) == -1
    assert c.get(1) == 100


def test_random_vs_model():
    rng = random.Random(84)
    for _ in range(300):
        cap = rng.randint(0, 4)
        c, m = LRUCache(cap), Model(cap)
        for _ in range(60):
            key = rng.randint(0, 5)
            if rng.random() < 0.5:
                val = rng.randint(0, 99)
                c.put(key, val)
                m.put(key, val)
            else:
                assert c.get(key) == m.get(key)
