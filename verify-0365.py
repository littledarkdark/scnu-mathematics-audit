"""Reproduce the counterexamples and check the idempotent criteria exactly."""

from itertools import product


def multiply(left, right):
    return tuple(
        tuple(sum(a * b for a, b in zip(row, col)) for col in zip(*right))
        for row in left
    )


def subtract(left, right):
    return tuple(tuple(a - b for a, b in zip(row, other)) for row, other in zip(left, right))


def transpose(matrix):
    return tuple(zip(*matrix))


def rank_two_by_two(matrix):
    (a, b), (c, d) = matrix
    return 2 if a * d != b * c else int(any((a, b, c, d)))


a = ((1, 1), (0, 0))
b = ((1, 0), (0, 1))
c = subtract(b, a)
assert multiply(a, a) == a and multiply(b, b) == b
assert rank_two_by_two(c) == rank_two_by_two(b) - rank_two_by_two(a)
assert multiply(transpose(a), c) == ((0, -1), (0, -1))
assert multiply(c, transpose(a)) == ((-1, 0), (1, 0))

a3 = ((1, 1, 0), (0, 0, 0), (0, 0, 0))
b3 = ((1, 1, 0), (0, 0, 0), (0, 1, 1))
c3 = subtract(b3, a3)
zero3 = ((0, 0, 0),) * 3
assert multiply(a3, a3) == a3 and multiply(b3, b3) == b3
assert multiply(a3, b3) == multiply(b3, a3) == a3
assert multiply(transpose(a3), c3) == zero3
assert multiply(c3, transpose(a3)) == ((0, 0, 0), (0, 0, 0), (1, 0, 0))

idempotents = []
for p, q, r, s in product(range(-1, 2), repeat=4):
    matrix = ((p, q), (r, s))
    if multiply(matrix, matrix) == matrix:
        idempotents.append(matrix)

zero = ((0, 0),) * 2
for a, b in product(idempotents, repeat=2):
    c = subtract(b, a)
    adjoint = transpose(a)
    left_product = multiply(adjoint, c) == zero
    right_product = multiply(c, adjoint) == zero
    left = left_product and multiply(b, a) == a
    right = right_product and multiply(a, b) == a
    star = left_product and right_product
    minus = rank_two_by_two(c) == rank_two_by_two(b) - rank_two_by_two(a)
    assert minus == (multiply(a, b) == multiply(b, a) == a)
    assert left == (minus and left_product)
    assert right == (minus and right_product)
    assert star == (minus and left_product and right_product)
    if a == adjoint:
        assert star == left == right == minus

print(f"Counterexamples reproduced. Corrected criteria checked on {len(idempotents)**2} pairs.")
