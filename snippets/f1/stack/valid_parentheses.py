def valid_parentheses(s: str) -> bool:
    """True bila semua kurung ()[]{} tertutup dengan urutan yang benar. Karakter lain diabaikan."""
    match = {")": "(", "]": "[", "}": "{"}
    stack: list[str] = []
    for ch in s:
        if ch in "([{":
            stack.append(ch)
        elif ch in match:
            if not stack or stack.pop() != match[ch]:  # tidak ada pembuka, atau jenisnya salah
                return False
    return not stack  # sisa pembuka berarti ada yang belum ditutup
