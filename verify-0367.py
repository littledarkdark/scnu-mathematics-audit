"""Reproduce the K2 edge case and check finite even moments exactly."""

from fractions import Fraction
from itertools import combinations, product
from math import factorial


def multiply(left, right):
    return tuple(
        tuple(sum(x * y for x, y in zip(row, col)) for col in zip(*right))
        for row in left
    )


eigenvalues = (1, -1)
assert len(set(eigenvalues)) == 2 and sum(eigenvalues) == 0
squared_bound = 2**2 + 2**2 * sum(value**2 for value in eigenvalues) // factorial(2)
assert squared_bound == 8
cosh_lower = sum(Fraction(2**k, factorial(k)) for k in (0, 2, 4))
assert 2 + 2 * cosh_lower > squared_bound

checked = 0
for size in range(1, 5):
    possible_edges = list(combinations(range(size), 2))
    for bits in product((0, 1), repeat=len(possible_edges)):
        adjacency = [[0] * size for _ in range(size)]
        for (i, j), bit in zip(possible_edges, bits):
            adjacency[i][j] = adjacency[j][i] = bit
        power = adjacency
        for exponent in range(2, 9):
            power = multiply(power, adjacency)
            moment = sum(power[i][i] for i in range(size))
            assert moment >= 0
            if exponent % 2 == 0:
                assert (moment > 0) == any(bits)
        checked += 1

assert checked == 75
print(f"K2 equality exception reproduced. Spectral moments checked on {checked} labeled graphs.")
