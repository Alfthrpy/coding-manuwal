export function dfsIterative(adj: number[][], start: number): number[] {
  // DFS dengan stack eksplisit: tidak kena batas rekursi, urutan kunjungan sama dengan versi rekursif
  const visited: boolean[] = new Array(adj.length).fill(false);
  const order: number[] = [];
  const stack: number[] = [start];
  while (stack.length > 0) {
    const u = stack.pop()!;
    if (visited[u]) continue;
    visited[u] = true;
    order.push(u);
    for (let k = adj[u]!.length - 1; k >= 0; k--) {
      // dibalik supaya tetangga pertama diproses lebih dulu
      const v = adj[u]![k]!;
      if (!visited[v]) stack.push(v);
    }
  }
  return order;
}
