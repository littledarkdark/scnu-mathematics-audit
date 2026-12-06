from fractions import Fraction as Q
from itertools import permutations, product


def determinant(matrix):
    total = Q(0)
    for order in permutations(range(len(matrix))):
        term = Q(1)
        for i, j in enumerate(order):
            term *= matrix[i][j]
        inversions = sum(order[i] > order[j] for i in range(len(order)) for j in range(i + 1, len(order)))
        total += (-1 if inversions % 2 else 1) * term
    return total


def corrected_bounds(matrix):
    n = len(matrix)
    d = [matrix[i][i] for i in range(n)]
    u = [sum(abs(matrix[i][j]) for j in range(i + 1, n)) for i in range(n)]
    low = high = d[-1]
    for k in range(n - 1):
        mu = max(abs(matrix[s][k]) / (d[s] - sum(
            abs(matrix[s][j]) for j in range(k + 1, n) if j != s
        )) for s in range(k + 1, n))
        a = abs(matrix[k][k + 1])
        diagonal = d[k] - a * abs(matrix[k + 1][k]) / d[k + 1]
        right_sum = u[k] - a + a * u[k + 1] / d[k + 1]
        assert 0 <= mu < 1 and 0 <= right_sum < diagonal
        low *= diagonal - mu * right_sum
        high *= diagonal
    return low, high


example = ((Q(1), 0, -Q(1, 2)), (-Q(1, 5), Q(1), 0), (-Q(1, 5), -Q(7, 10), Q(1)))
y = (abs(example[1][0]), abs(example[2][0]))
inverse_times_y = (y[0], y[1] - example[2][1] * y[0])
assert max(inverse_times_y) == Q(17, 50) > Q(1, 5)
printed_lower = 1 - Q(1, 2) * Q(1, 5)
assert determinant(example) == Q(83, 100) < printed_lower == Q(9, 10)
assert corrected_bounds(example) == (Q(2, 3), Q(1))

row_options = [(Q(i, 4), Q(j, 4)) for i in range(4) for j in range(4) if i + j < 4]
checked = 0
for rows in product(row_options, repeat=3):
    for scales in ((1, 1, 1), (2, 3, 4)):
        matrix = []
        for i, (scale, pair) in enumerate(zip(scales, rows)):
            negative = iter(-scale * entry for entry in pair)
            matrix.append(tuple(Q(scale) if i == j else next(negative) for j in range(3)))
        low, high = corrected_bounds(matrix)
        assert 0 < low <= determinant(matrix) <= high
        checked += 1
assert checked == 2000
assert corrected_bounds(((Q(3),),)) == (Q(3), Q(3))
print(f"Printed lower bound {printed_lower}, determinant {determinant(example)}")
print(f"Corrected bounds {corrected_bounds(example)}; {checked} exact three-by-three checks")
