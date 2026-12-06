from fractions import Fraction as Q
from itertools import product


def diagonal_index(entries):
    return int(0 in entries)


for t in (Q(1, 100), Q(1, 10**6)):
    # Theorem 2.10: A=0 on a one-dimensional space and A^pi U=t.
    assert abs(diagonal_index((0,)) - diagonal_index((t,))) == 1
    assert diagonal_index((t,)) == 0
    # Theorem 2.11: V=diag(0,t), V^pi A=diag(1,0), B=diag(1,t).
    assert abs(diagonal_index((1, 0)) - diagonal_index((0, t))) + 1 == 1
    assert diagonal_index((1, t)) == 0
    v_times_v_inverse = (0, 1)
    v_inverse_times_a = (0, 0)
    extra_spectrum = tuple(x * (1 + y) for x, y in zip(v_times_v_inverse, v_inverse_times_a))
    assert -1 not in extra_spectrum
    # Inverse-A-compatibility holds for U=diag(t,0); (3.2) has zero A^pi U.
    assert (1 + t) * (1 / (1 + t)) == 1
    assert (1 + t) * (1 / (1 - t)) != 1


def multiply(left, right):
    return tuple(tuple(sum(left[i][k] * right[k][j] for k in range(3))
                       for j in range(3)) for i in range(3))


zero = ((0, 0, 0), (0, 0, 0), (0, 0, 0))


def nilpotency_index(matrix):
    power = matrix
    for index in range(1, 4):
        if power == zero:
            return index
        power = multiply(power, matrix)
    raise AssertionError("Matrix is not nilpotent")


matrices = [((0, a, b), (0, 0, c), (0, 0, 0)) for a, b, c in product(range(-1, 2), repeat=3)]
commuting = zero_product = 0
for q, n in product(matrices, repeat=2):
    qn, nq = multiply(q, n), multiply(n, q)
    if qn != zero and qn != nq:
        continue
    t = tuple(tuple(q[i][j] + n[i][j] for j in range(3)) for i in range(3))
    a, b, index = nilpotency_index(q), nilpotency_index(n), nilpotency_index(t)
    assert abs(a - b) + 1 <= index <= a + b - 1
    commuting += qn == nq
    zero_product += qn == zero

print("Index lower bounds fail in Theorems 2.10 and 2.11.")
print("Corollary 3.2: plus sign gives the inverse on the invertible block.")
print(f"Finite block bounds verified for {commuting} commuting and {zero_product} zero-product pairs.")
