def read_grid(text: str) -> list[list[int]]:
    # format: baris pertama "R C", lalu R baris berisi C bilangan
    tokens = text.split()
    rows, cols = int(tokens[0]), int(tokens[1])
    values = list(map(int, tokens[2 : 2 + rows * cols]))
    return [values[r * cols : (r + 1) * cols] for r in range(rows)]


def read_char_grid(lines: list[str]) -> list[list[str]]:
    # grid karakter (mis. labirin '#' dan '.'): satu baris = satu string tanpa spasi
    return [list(line.strip()) for line in lines if line.strip()]
