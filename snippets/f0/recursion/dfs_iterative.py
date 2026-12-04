def dfs_iterative(adj: list[list[int]], start: int) -> list[int]:
    # DFS dengan stack eksplisit: tidak kena batas rekursi,
    # urutan kunjungan sama dengan versi rekursif
    visited = [False] * len(adj)
    order: list[int] = []
    stack = [start]
    while stack:
        u = stack.pop()
        if visited[u]:
            continue
        visited[u] = True
        order.append(u)
        for v in reversed(adj[u]):  # dibalik supaya tetangga pertama diproses lebih dulu
            if not visited[v]:
                stack.append(v)
    return order
