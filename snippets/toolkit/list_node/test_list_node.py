import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

mod = load_snippet(__file__, "list_node")
ListNode, build_list, list_to_array = mod.ListNode, mod.build_list, mod.list_to_array


def test_examples():
    head = build_list([1, 2, 3])
    assert head.val == 1 and head.next.val == 2 and head.next.next.val == 3
    assert head.next.next.next is None
    assert list_to_array(head) == [1, 2, 3]


def test_edge_cases():
    assert build_list([]) is None
    assert list_to_array(None) == []
    assert list_to_array(build_list([7])) == [7]
    assert list_to_array(build_list([-1, 0, 10**15])) == [-1, 0, 10**15]
    assert ListNode().val == 0 and ListNode().next is None


def test_roundtrip():
    for n in range(8):
        values = list(range(n))
        assert list_to_array(build_list(values)) == values
