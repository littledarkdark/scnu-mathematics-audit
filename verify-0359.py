from fractions import Fraction as Q
from math import sqrt

import numpy as np


table_3 = (("50.68", "72.39", "81.06"), ("58.53", "86.48", "96.46"))
table_6 = (("46.13", "68.25", "70.57"), ("48.79", "69.47", "84.18"))
for classical, duplicate in (table_3, table_6):
    for left, right in zip(classical, duplicate):
        assert abs(Q(left) - Q(right)) > Q(1, 100)
assert Q("69.57") - min(Q("72.39"), Q("65.79")) == Q("3.78")
assert Q("38.20") > Q("36.48") > Q("29.38")  # Table 1, n=80, k=38.


def smaller_shift(gap, energy, boundary):
    return (gap + energy - sqrt((gap + energy)**2 - 4 * gap * boundary)) / 2


def larger_shift(gap, energy, tail):
    return (energy - gap + sqrt((gap + energy)**2 - 4 * gap * tail)) / 2


def shifts(d, weights):
    n = len(d)
    if n == 1:
        return weights.copy(), weights.copy()
    zeta = [larger_shift(d[0] - d[1], sum(weights[:2]), weights[1])]
    zeta.extend(smaller_shift(d[k - 1] - d[k], sum(weights[:k + 1]), weights[k])
                for k in range(1, n))
    phi = [larger_shift(d[k] - d[k + 1], sum(weights[k:]), sum(weights[k + 1:]))
           for k in range(n - 1)]
    phi.append(smaller_shift(d[-2] - d[-1], sum(weights[-2:]), weights[-1]))
    return np.array(zeta), np.array(phi)


w = np.array([1.0, 0.0])
zeta, phi = shifts(np.array([4.0, 0.0]), w)
assert zeta[0] == 1 and phi[1] == 0
zeta, phi = shifts(np.array([4.0, 0.0]), w[::-1])
assert zeta[0] == 0 and phi[1] == 1
assert (Q(2) + 1)**2 == Q(4) + 1 + 2 * 2  # Equality in Remark 2.1.


def check(a, x, y):
    n = len(x)
    _, singular, v_adjoint = np.linalg.svd(a)
    d = singular**2
    weights = np.linalg.norm(y)**2 * abs(v_adjoint @ x)**2
    zeta, phi = shifts(d, weights)
    update = np.outer(y, x.conj())
    residual_cross = 2 * np.linalg.norm(a.conj().T @ update, ord=2)
    exact = np.linalg.svd(a + update, compute_uv=False)
    classical_change = np.linalg.norm(x) * np.linalg.norm(y)
    lower = np.maximum.reduce((np.r_[singular[1:], 0], singular - classical_change,
                               np.sqrt(np.maximum(0, d + zeta - residual_cross))))
    upper = np.minimum.reduce((np.r_[np.inf, singular[:-1]], singular + classical_change,
                               np.sqrt(d + phi + residual_cross)))
    assert len(exact) == n
    assert np.all(lower <= exact + 1e-9)
    assert np.all(exact <= upper + 1e-9)


rng = np.random.default_rng(359)
check(np.diag([0.0, 2.0]), w, w)
check(np.eye(3), np.array([1.0, 0.0, 0.0]), np.array([0.0, 0.0, 1.0]))
for n in (1, 2, 3, 5):
    for _ in range(20):
        a = rng.normal(size=(n, n)) + 1j * rng.normal(size=(n, n))
        x = rng.normal(size=n) + 1j * rng.normal(size=n)
        y = rng.normal(size=n) + 1j * rng.normal(size=n)
        check(a, x, y)

print("Six inconsistent pairs of duplicated upper bounds in Tables 3 and 6.")
print("Table 3 (n=40): the reported singular value exceeds the reported upper bound by 3.78.")
print("Corrected formula: 82 independent test inputs, including n=1 and a repeated spectrum.")
