from __future__ import annotations

from collections import deque


class TreeNode:
    def __init__(self, val: int = 0, left: TreeNode | None = None, right: TreeNode | None = None):
        self.val = val
        self.left = left
        self.right = right


def parse_tree(text: str) -> TreeNode | None:
    # "[1,null,2,3]" -> pohon. Format level-order LeetCode: null = anak kosong.
    body = text.strip().strip("[]").strip()
    if not body:
        return None
    items = [s.strip() for s in body.split(",")]
    root = TreeNode(int(items[0]))
    queue = deque([root])
    i = 1
    while queue and i < len(items):
        node = queue.popleft()
        if i < len(items) and items[i] != "null":
            node.left = TreeNode(int(items[i]))
            queue.append(node.left)
        i += 1
        if i < len(items) and items[i] != "null":
            node.right = TreeNode(int(items[i]))
            queue.append(node.right)
        i += 1
    return root


def tree_to_list(root: TreeNode | None) -> list[int | None]:
    # kebalikan parse_tree; berguna untuk mencetak hasil agar sama dengan format LeetCode
    out: list[int | None] = []
    queue: deque[TreeNode | None] = deque([root])
    while queue:
        node = queue.popleft()
        if node is None:
            out.append(None)
        else:
            out.append(node.val)
            queue.append(node.left)
            queue.append(node.right)
    while out and out[-1] is None:
        out.pop()
    return out
