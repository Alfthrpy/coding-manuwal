import sys


def main() -> None:
    # baca SELURUH input sekaligus, lalu pecah jadi token
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    nums = list(map(int, data[1 : 1 + n]))

    out = [str(sum(nums))]  # kumpulkan output, tulis sekali di akhir
    sys.stdout.write("\n".join(out) + "\n")


if __name__ == "__main__":
    main()
