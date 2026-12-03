import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

mod = load_snippet(__file__, "merge_two_lists")
ListNode, merge_two_lists = mod.ListNode, mod.merge_two_lists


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
    assert to_array(merge_two_lists(build([1, 2, 4]), build([1, 3, 4]))) == [1, 1, 2, 3, 4, 4]


def test_edge_cases():
    assert merge_two_lists(None, None) is None
    assert to_array(merge_two_lists(None, build([0]))) == [0]
    assert to_array(merge_two_lists(build([0]), None)) == [0]
    assert to_array(merge_two_lists(build([1, 2, 3]), build([4, 5]))) == [1, 2, 3, 4, 5]
    assert to_array(merge_two_lists(build([4, 5]), build([1, 2, 3]))) == [1, 2, 3, 4, 5]
    assert to_array(merge_two_lists(build([-3, 10**15]), build([-3, 5]))) == [-3, -3, 5, 10**15]


def test_stable_on_equal_values():
    a, b = build([1, 1]), build([1])
    a_nodes = [a, a.next]
    b_node = b
    merged = merge_two_lists(a, b)
    order = []
    node = merged
    while node:
        order.append(node)
        node = node.next
    assert order == [a_nodes[0], a_nodes[1], b_node]  # yang sama nilainya: list pertama dulu


def test_random_vs_sorted():
    rng = random.Random(82)
    for _ in range(400):
        x = sorted(rng.randint(-5, 5) for _ in range(rng.randint(0, 8)))
        y = sorted(rng.randint(-5, 5) for _ in range(rng.randint(0, 8)))
        assert to_array(merge_two_lists(build(x), build(y))) == sorted(x + y)
