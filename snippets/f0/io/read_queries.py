def read_queries(text: str) -> list[tuple[int, int, int]]:
    # format: baris pertama q, lalu q baris "t a b" (tipe query dan dua argumen)
    tokens = text.split()
    q = int(tokens[0])
    queries = []
    for i in range(q):
        t, a, b = tokens[1 + 3 * i : 4 + 3 * i]
        queries.append((int(t), int(a), int(b)))
    return queries
