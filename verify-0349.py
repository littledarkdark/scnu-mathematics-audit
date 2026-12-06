from fractions import Fraction as Q
from math import sqrt


def product(a, b):
    return tuple(
        tuple(sum(value * b[k][j] for k, value in enumerate(row)) for j in range(len(b[0])))
        for row in a
    )


def iteration(alpha, beta):
    a = ((1, -1, 0), (0, 1, -1), (-Q(1, 2), 0, 1))
    identity_plus_s = ((1, alpha, 0), (0, 1, beta), (0, 0, 1))
    transformed = product(identity_plus_s, a)
    e = tuple(tuple(value if j <= i else 0 for j, value in enumerate(row))
              for i, row in enumerate(transformed))
    f = tuple(tuple(-value if j > i else 0 for j, value in enumerate(row))
              for i, row in enumerate(transformed))

    t = []
    for i, row in enumerate(f):
        t.append(tuple((value - sum(e[i][k] * t[k][j] for k in range(i))) / Q(e[i][i])
                       for j, value in enumerate(row)))
    assert product(e, t) == f
    return tuple(t)


cases = [
    ((0, 0), 2, ((0, 2, 0), (0, 0, 2), (0, 1, 0)), 0, -Q(1, 2)),
    ((Q(1, 3), Q(1, 3)), 18, ((0, 12, 6), (0, 2, 13), (0, 6, 3)), Q(5, 18), -Q(2, 9)),
    ((Q(2, 3), 1), 6, ((0, 2, 4), (0, 1, 2), (0, 1, 2)), Q(1, 2), 0),
    ((1, 1), 2, ((0, 0, 2), (0, 0, 1), (0, 0, 1)), Q(1, 2), 0),
]
for parameters, scale, expected, trace, determinant in cases:
    matrix = iteration(*parameters)
    assert tuple(tuple(scale * value for value in row) for row in matrix) == expected
    assert matrix[1][1] + matrix[2][2] == trace
    assert matrix[1][1] * matrix[2][2] - matrix[1][2] * matrix[2][1] == determinant
    radius = (trace + sqrt(trace**2 - 4 * determinant)) / 2
    print(f"{str(parameters):32} trace={str(trace):5} det={str(determinant):5} rho={radius:.12f}")

# The exact inequalities 1/2 < (5+sqrt(313))/36 < 1/sqrt(2).
assert 313 > 13**2
assert 313 > 5**2
assert 100 * 313 < (648 - 25 - 313)**2

# For L_m=0, T is the Jacobi matrix in this example. Its squared
# matrix is I/4, while classical Gauss–Seidel is upper triangular.
general_t = ((0, Q(1, 2)), (Q(1, 2), 0))
classical_t = ((0, Q(1, 2)), (0, Q(1, 4)))
assert product(general_t, general_t) == ((Q(1, 4), 0), (0, Q(1, 4)))
assert classical_t[0][0] == 0 and classical_t[1][1] == Q(1, 4)
