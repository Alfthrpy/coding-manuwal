import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

m = load_snippet(__file__, "parse_leetcode_tree")


def test_examples():
    root = m.parse_tree("[1,null,2,3]")
    assert root.val == 1 and root.left is None
    assert root.right.val == 2 and root.right.left.val == 3
    assert m.tree_to_list(root) == [1, None, 2, 3]


def test_edge_cases():
    assert m.parse_tree("[]") is None
    assert m.parse_tree("") is None
    assert m.tree_to_list(None) == []
    assert m.tree_to_list(m.parse_tree("[5]")) == [5]
    assert m.tree_to_list(m.parse_tree(" [ -1 , 2 , null , -3 ] ")) == [-1, 2, None, -3]


def test_round_trip_random():
    rng = random.Random(5)
    for _ in range(200):
        n = rng.randint(1, 15)
        items: list[int | None] = [rng.randint(-9, 9)]
        slots = 2
        for _ in range(n - 1):
            if slots == 0:
                break
            if rng.random() < 0.3:
                items.append(None)
                slots -= 1
            else:
                items.append(rng.randint(-9, 9))
                slots += 1
        while items and items[-1] is None:
            items.pop()
        text = "[" + ",".join("null" if x is None else str(x) for x in items) + "]"
        assert m.tree_to_list(m.parse_tree(text)) == items, text
