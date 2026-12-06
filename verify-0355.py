from fractions import Fraction as Q
from itertools import combinations, permutations, product


# In the rectangular example, T=[3] is allowed to be arbitrary.
u = ((0, 1), (1, 0))
v_extended = ((1, 0), (0, 1))
printed = ((Q(1, 2), 1), (1, 0))
corrected = tuple(tuple(Q(u[i][j]**2 + v_extended[i][j]**2, 2)
                        for j in range(2)) for i in range(2))
assert sum(printed[0]) == printed[0][0] + printed[1][0] == Q(3, 2)
assert all(sum(row) == 1 for row in corrected)
assert all(sum(column) == 1 for column in zip(*corrected))
residual_squared = 1**2 + (-3)**2 + (-3)**2
cost = (4, 9)
assert 2 * sum(cost[i] * printed[i][0] for i in range(2)) == 22 > residual_squared
assert 2 * sum(cost[i] * corrected[i][0] for i in range(2)) == 13 <= residual_squared

# Verify the per-entry residual identity on a grid of real and complex u,v.
for sigma, gamma, a, b, c, d in product(range(3), range(3), range(-1, 2),
                                       range(-1, 2), range(-1, 2), range(-1, 2)):
    u_ij, v_ij = complex(a, b), complex(c, d)

    def squared_modulus(x):
        return x.real**2 + x.imag**2

    direct = squared_modulus(sigma * v_ij - gamma * u_ij) + squared_modulus(sigma * u_ij - gamma * v_ij)
    expanded = (sigma - gamma)**2 * (squared_modulus(u_ij) + squared_modulus(v_ij))
    expanded += 2 * sigma * gamma * squared_modulus(u_ij - v_ij)
    assert direct == expanded

# Diagonal rectangular A with singular values 3,2,1; coordinate test spaces.
# k=2 is the first case in which the printed sigma_(2k) is undefined.
singular = (3, 2, 1, 0)
coordinate_cases = 0
for left, right_set in product(combinations(range(4), 2), combinations(range(3), 2)):
    for right in permutations(right_set):
        trace = sum(singular[i] for i, j in zip(left, right) if i == j)
        leakage = sum(i >= 2 for i in left) + sum(i >= 2 for i in right)
        assert (singular[1] - singular[2]) * leakage <= 2 * (sum(singular[:2]) - trace)
        coordinate_cases += 1

assert coordinate_cases == 36
print(f"Printed (3.8): {residual_squared} >= 22 fails; corrected RHS: 13")
print(f"Checked 729 complex entry cases and {coordinate_cases} coordinate test spaces")
