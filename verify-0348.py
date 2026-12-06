from fractions import Fraction as Q


# Equations (2) and (3), starting at x=0 with A=M=1, N=0 and q=-1.
gamma, omega = Q(2), Q(3)
published_substitution = 1 / (omega + 1 / gamma)
equation_3 = gamma / (omega + 1)
assert published_substitution == Q(2, 7)
assert equation_3 == Q(1, 2)
assert 1 / (omega / gamma + 1 / gamma) == equation_3


def limit_and_residual(second_split):
    # All iterates from zero are nonnegative and have slope in [0, 1).
    slope = (3 - second_split) / Q(5)
    assert 0 <= slope < 1
    fixed_point = Q(1, 5) / (1 - slope)
    z = 2 * (abs(fixed_point) + fixed_point)
    return fixed_point, z, z * (z - 1)


assert limit_and_residual(1) == (Q(1, 3), Q(4, 3), Q(4, 9))
assert limit_and_residual(2) == (Q(1, 4), Q(1), Q(0))


def subtract(left, right):
    return tuple(tuple(a - b for a, b in zip(x, y)) for x, y in zip(left, right))


def comparison(matrix):
    return tuple(
        tuple(abs(value) if i == j else -abs(value) for j, value in enumerate(row))
        for i, row in enumerate(matrix)
    )


# GAMSOR split matrices divided by the common positive scale s.
alpha = beta = Q(6, 5)
first = ((2 / alpha, 0), (-beta / alpha, 2 / alpha))
second = ((2, -1), (0, 2))
normalized_a = ((2, -1), (-1, 2))
delta1, delta2 = [
    subtract(comparison(matrix), tuple(tuple(map(abs, row)) for row in subtract(matrix, normalized_a)))
    for matrix in (first, second)
]
assert delta1 == ((Q(4, 3), -1), (-1, Q(4, 3)))
assert delta2 == ((2, -1), (-1, 2))
assert comparison(first)[1][0] < comparison(second)[1][0]
assert 2**6 < 3**5

print(f"Equation (2) with the printed substitution: {published_substitution}")
print(f"Equation (3): {equation_3}")
print(f"Printed and corrected complementarity residuals: "
      f"{limit_and_residual(1)[2]}, {limit_and_residual(2)[2]}")
print(f"Normalized comparison differences: {delta1}, {delta2}")
