"""Check the printed counterexample and the replacement with exact arithmetic."""

from fractions import Fraction
from itertools import product


def multiply(left, right):
    return tuple(
        tuple(sum(a * b for a, b in zip(row, col)) for col in zip(*right))
        for row in left
    )


def subtract(left, right):
    return tuple(tuple(a - b for a, b in zip(row, other)) for row, other in zip(left, right))


def scale(matrix, coefficient):
    return tuple(tuple(coefficient * value for value in row) for row in matrix)


def block(top_left, top_right, bottom_left, bottom_right):
    return tuple(a + b for a, b in zip(top_left, top_right)) + tuple(
        a + b for a, b in zip(bottom_left, bottom_right)
    )


def rank(matrix):
    rows = [list(map(Fraction, row)) for row in matrix]
    pivots = 0
    for column in range(len(rows[0])):
        index = next((i for i in range(pivots, len(rows)) if rows[i][column]), None)
        if index is None:
            continue
        rows[pivots], rows[index] = rows[index], rows[pivots]
        pivot = rows[pivots]
        for i in range(pivots + 1, len(rows)):
            ratio = rows[i][column] / pivot[column]
            rows[i] = [value - ratio * entry for value, entry in zip(rows[i], pivot)]
        pivots += 1
    return pivots


def is_group_inverse(matrix, inverse):
    left = multiply(matrix, inverse)
    right = multiply(inverse, matrix)
    return left == right and multiply(left, matrix) == matrix and multiply(right, inverse) == inverse


zero = ((0, 0), (0, 0))
identity = ((1, 0), (0, 1))
projection = ((1, 0), (0, 0))
matrix = block(projection, projection, projection, zero)
printed = block(zero, scale(projection, 3), zero, scale(projection, -1))
corrected = block(zero, projection, projection, scale(projection, -1))
assert not is_group_inverse(matrix, printed)
assert is_group_inverse(matrix, corrected)

cases = 0
invertible_on_image = 0
for a in (zero, projection, ((1, 1), (0, 0)), identity):
    assert multiply(a, a) == a
    for b11, b12, b21, b22 in product(range(-1, 2), repeat=4):
        b = ((b11, b12), (b21, b22))
        ba = multiply(b, a)
        matrix = block(a, a, b, zero)
        rank_condition = rank(b) == rank(multiply(ba, b))
        assert rank_condition == (rank(matrix) == rank(multiply(matrix, matrix)))
        cases += 1
        if not rank_condition:
            continue
        match rank(ba):
            case 0:
                g = zero
            case 1:
                trace = ba[0][0] + ba[1][1]
                g = scale(ba, Fraction(1, trace**2))
            case 2:
                (p, q), (r, s) = ba
                g = scale(((s, -q), (-r, p)), Fraction(1, p * s - q * r))
        assert is_group_inverse(ba, g)
        ag = multiply(a, g)
        gb = multiply(g, b)
        j = block(subtract(identity, multiply(ag, b)), ag, gb, scale(g, -1))
        inverse = multiply(multiply(j, j), matrix)
        assert is_group_inverse(matrix, inverse)
        if a == b == projection:
            assert inverse == corrected
        invertible_on_image += 1

print(f"Counterexample confirmed. Rank criterion checked on {cases} inputs.")
print(f"Replacement formula verified on {invertible_on_image} group-invertible inputs.")
