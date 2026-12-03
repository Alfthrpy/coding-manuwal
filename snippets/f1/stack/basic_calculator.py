def basic_calculator(s: str) -> int:
    """Hitung ekspresi dengan angka bulat, +, -, kurung, dan spasi. Boleh ada minus unary."""
    result = 0  # hasil sementara di level kurung saat ini
    sign = 1  # tanda untuk angka berikutnya
    num = 0
    stack: list[int] = []  # menyimpan (hasil, tanda) level luar saat masuk kurung
    for ch in s:
        if ch.isdigit():
            num = num * 10 + int(ch)
        elif ch in "+-":
            result += sign * num
            num = 0
            sign = 1 if ch == "+" else -1
        elif ch == "(":
            stack.append(result)
            stack.append(sign)
            result, sign = 0, 1  # level baru mulai dari nol
        elif ch == ")":
            result += sign * num
            num = 0
            result *= stack.pop()  # tanda di depan kurung
            result += stack.pop()  # hasil level luar
    return result + sign * num
