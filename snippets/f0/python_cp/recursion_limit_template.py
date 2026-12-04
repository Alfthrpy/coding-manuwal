import sys
import threading


def solve() -> int:
    # contoh rekursi dalam: jumlah 1..n secara rekursif (n = 200_000 aman di thread besar)
    def total(n: int) -> int:
        return 0 if n == 0 else n + total(n - 1)

    return total(200_000)


def main() -> None:
    sys.setrecursionlimit(10**6)  # batas bawaan CPython hanya ~1000
    threading.stack_size(256 * 1024 * 1024)  # perbesar stack thread (byte)
    result: list[int] = []
    t = threading.Thread(target=lambda: result.append(solve()))
    t.start()
    t.join()
    print(result[0])


if __name__ == "__main__":
    main()
