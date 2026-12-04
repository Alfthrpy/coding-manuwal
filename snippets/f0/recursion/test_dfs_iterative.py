import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

dfs_iterative = load_snippet(__file__, "dfs_iterative").dfs_iterative


def dfs_recursive(adj, u, seen, order):
    seen[u] = True
    order.append(u)
    for v in adj[u]:
        if not seen[v]:
            dfs_recursive(adj, v, seen, order)


def test_examples_and_edges():
    assert dfs_iterative([[]], 0) == [0]
    assert dfs_iterative([[1, 2], [3], [3], []], 0) == [0, 1, 3, 2]
    assert dfs_iterative([[0]], 0) == [0]  # self-loop
    assert dfs_iterative([[1], [0], []], 0) == [0, 1]  # simpul 2 tidak terjangkau


def test_deep_chain_no_recursion_error():
    n = 100_000
    adj = [[i + 1] if i + 1 < n else [] for i in range(n)]
    assert dfs_iterative(adj, 0) == list(range(n))


def test_random_vs_recursive():
    rng = random.Random(3)
    for _ in range(300):
        n = rng.randint(1, 10)
        adj = [[rng.randrange(n) for _ in range(rng.randint(0, 3))] for _ in range(n)]
        order: list[int] = []
        dfs_recursive(adj, 0, [False] * n, order)
        assert dfs_iterative(adj, 0) == order
