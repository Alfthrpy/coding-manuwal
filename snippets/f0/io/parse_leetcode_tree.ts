export class TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
  constructor(val = 0, left: TreeNode | null = null, right: TreeNode | null = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

// "[1,null,2,3]" -> pohon. Format level-order LeetCode: null = anak kosong.
export function parseTree(text: string): TreeNode | null {
  const body = text
    .trim()
    .replace(/^\[|\]$/g, '')
    .trim();
  if (body === '') return null;
  const items = body.split(',').map((s) => s.trim());
  const root = new TreeNode(Number(items[0]));
  const queue: TreeNode[] = [root];
  let head = 0; // indeks antrean, bukan shift() yang O(n)
  let i = 1;
  while (head < queue.length && i < items.length) {
    const node = queue[head++]!;
    if (i < items.length && items[i] !== 'null') {
      node.left = new TreeNode(Number(items[i]));
      queue.push(node.left);
    }
    i++;
    if (i < items.length && items[i] !== 'null') {
      node.right = new TreeNode(Number(items[i]));
      queue.push(node.right);
    }
    i++;
  }
  return root;
}

// Kebalikan parseTree; berguna untuk mencetak hasil agar sama dengan format LeetCode.
export function treeToList(root: TreeNode | null): (number | null)[] {
  const out: (number | null)[] = [];
  const queue: (TreeNode | null)[] = [root];
  let head = 0;
  while (head < queue.length) {
    const node = queue[head++]!;
    if (node === null) {
      out.push(null);
    } else {
      out.push(node.val);
      queue.push(node.left, node.right);
    }
  }
  while (out.length > 0 && out[out.length - 1] === null) out.pop();
  return out;
}
