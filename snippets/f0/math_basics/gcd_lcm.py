def gcd(a: int, b: int) -> int:
    # Euclid: gcd(a, b) = gcd(b, a mod b). O(log min(a, b))
    a, b = abs(a), abs(b)
    while b:
        a, b = b, a % b
    return a


def lcm(a: int, b: int) -> int:
    if a == 0 or b == 0:
        return 0
    return abs(a) // gcd(a, b) * abs(b)  # bagi dulu baru kali, supaya perantara tidak membengkak
