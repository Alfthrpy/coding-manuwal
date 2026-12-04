import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

mod = load_snippet(__file__, "reverse_list")
ListNode, reverse_list, reverse_list_recursive = (
    mod.ListNode,
    mod.reverse_list,
    mod.reverse_list_recursive,
)


def build(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head


def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out


def test_examples():
    for fn in (reverse_list, reverse_list_recursive):
        assert to_array(fn(build([1, 2, 3, 4, 5]))) == [5, 4, 3, 2, 1]
        assert to_array(fn(build([1, 2]))) == [2, 1]


def test_edge_cases():
    for fn in (reverse_list, reverse_list_recursive):
        assert fn(None) is None
        assert to_array(fn(build([7]))) == [7]
        assert to_array(fn(build([2, 2, 2]))) == [2, 2, 2]
        assert to_array(fn(build([-1, 0, 10**15]))) == [10**15, 0, -1]


def test_random_vs_slicing_and_node_identity():
    rng = random.Random(81)
    for _ in range(300):
        values = [rng.randint(-5, 5) for _ in range(rng.randint(0, 12))]
        for fn in (reverse_list, reverse_list_recursive):
            head = build(values)
            nodes = []
            node = head
            while node:
                nodes.append(node)
                node = node.next
            result = fn(head)
            assert to_array(result) == values[::-1]
            # node yang sama dipakai ulang (in-place), hanya urutannya terbalik
            again = []
            node = result
            while node:
                again.append(node)
                node = node.next
            assert again == nodes[::-1]
            if nodes:
                assert nodes[0].next is None  # head lama sekarang menjadi ekor
