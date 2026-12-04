def eval_rpn(tokens: list[str]) -> int:
    """Hitung ekspresi postfix (Reverse Polish Notation). Pembagian dipotong ke arah nol."""
    stack: list[int] = []
    for tok in tokens:
        if tok in ("+", "-", "*", "/"):
            b = stack.pop()  # operan kanan keluar lebih dulu
            a = stack.pop()
            if tok == "+":
                stack.append(a + b)
            elif tok == "-":
                stack.append(a - b)
            elif tok == "*":
                stack.append(a * b)
            else:
                q = abs(a) // abs(
                    b
                )  # int(a / b) memakai float dan bisa kurang tepat untuk angka besar
                stack.append(-q if (a < 0) != (b < 0) else q)
        else:
            stack.append(int(tok))
    return stack[0]
