import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

mod = load_snippet(__file__, "detect_cycle_start")
ListNode, detect_cycle_start = mod.ListNode, mod.detect_cycle_start


def build(n, pos):
    """n node bernilai 0..n-1; ekor menunjuk ke node indeks pos (pos < 0: tanpa siklus)."""
    nodes = [ListNode(i) for i in range(n)]
    for a, b in zip(nodes, nodes[1:], strict=False):
        a.next = b
    if n and pos >= 0:
        nodes[-1].next = nodes[pos]
    return (nodes[0] if nodes else None), nodes


def test_examples():
    head, nodes = build(4, 1)  # 0 -> 1 -> 2 -> 3 -> kembali ke 1
    assert detect_cycle_start(head) is nodes[1]
    head, nodes = build(2, 0)
    assert detect_cycle_start(head) is nodes[0]


def test_edge_cases():
    assert detect_cycle_start(None) is None
    head, _ = build(1, -1)
    assert detect_cycle_start(head) is None
    head, nodes = build(1, 0)  # satu node menunjuk dirinya sendiri
    assert detect_cycle_start(head) is nodes[0]
    head, _ = build(2, -1)
    assert detect_cycle_start(head) is None


def test_random_vs_set():
    rng = random.Random(83)
    for _ in range(500):
        n = rng.randint(0, 12)
        pos = rng.randint(-1, n - 1) if n else -1
        head, nodes = build(n, pos)
        expected = nodes[pos] if n and pos >= 0 else None
        assert detect_cycle_start(head) is expected
