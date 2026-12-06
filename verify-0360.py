from fractions import Fraction as Q

import numpy as np


def ky_fan_22_squared(entries):
    return sum(sorted((abs(x)**2 for x in entries), reverse=True)[:2])


def inverse_diagonal(entries):
    return tuple(1 / Q(value) for value in entries)


def differences(left, right):
    return tuple(x - y for x, y in zip(left, right))


delta = Q(1, 10**6)
a = (1, 1, 2)
b = tuple(value + delta for value in a)
inva, invb = inverse_diagonal(a), inverse_diagonal(b)
lhs1 = ky_fan_22_squared(differences(invb, inva))
rhs1 = 3 * max(inva)**2 * max(invb)**2 * ky_fan_22_squared(differences(b, a))
assert lhs1 == Q(2, 1000001**2)
assert rhs1 == Q(6, 1000001**2)

s = 10**7
a = (s, s, 2 * s)
d2 = (Q(1, 2), 2, Q(1, 2))
b = tuple(value * multiplier for value, multiplier in zip(a, d2))
inva, invb = inverse_diagonal(a), inverse_diagonal(b)
lhs2 = ky_fan_22_squared(differences(invb, inva))
identity = (1, 1, 1)
phi2 = ky_fan_22_squared(differences(identity, d2))
phi2 += ky_fan_22_squared(differences(identity, inverse_diagonal(d2)))
assert phi2 == Q(13, 4)
rhs2 = Q(3, 2) * max(max(inva), max(invb))**2 * phi2
assert lhs2 == Q(5, 4 * s**2)
assert rhs2 == Q(39, 2 * s**2)

s = 10**9
d2 = (1, Q(1, 2))
inva, invb = inverse_diagonal((s, s)), inverse_diagonal((s, Q(s, 2)))
lhs3 = sum(x**2 for x in differences(invb, inva))
phi3 = sum(x**2 for x in differences((1, 1), d2))
phi3 += sum(x**2 for x in differences((1, 1), inverse_diagonal(d2)))
rhs3 = max(max(inva), max(invb))**2 * phi3
assert (lhs3, rhs3) == (Q(1, s**2), Q(5, s**2))
assert (lhs1 / rhs1, lhs2 / rhs2, lhs3 / rhs3) == (Q(1, 3), Q(5, 78), Q(1, 5))


def check_svd_blocks(p, r, rank_p, rank_r):
    u, s_vals, v_adjoint = np.linalg.svd(p)
    ut, t_vals, vt_adjoint = np.linalg.svd(r)
    v, vt = v_adjoint.conj().T, vt_adjoint.conj().T
    e1 = u.conj().T @ (r - p) @ vt
    e2 = ut.conj().T @ (r - p) @ v
    s_inv = 1 / s_vals[:rank_p]
    t_inv = 1 / t_vals[:rank_r]
    expected = np.zeros((p.shape[1], p.shape[0]), dtype=complex)
    expected[:rank_p, :rank_r] = -s_inv[:, None] * e1[:rank_p, :rank_r] * t_inv
    expected[:rank_p, rank_r:] = s_inv[:, None]**2 * e2[rank_r:, :rank_p].conj().T
    expected[rank_p:, :rank_r] = e2[:rank_r, rank_p:].conj().T * t_inv**2
    delta_inv = np.linalg.pinv(r) - np.linalg.pinv(p)
    assert np.allclose(v.conj().T @ delta_inv @ ut, expected)
    bound = max(s_inv[-1]**2, t_inv[-1]**2) * np.linalg.norm(r - p)
    assert np.linalg.norm(delta_inv) <= bound * (1 + 1e-10)
    return e1, e2


p = np.diag([2, 0])
r = np.array([[2, 0], [2, 0]])
e1, e2 = check_svd_blocks(p, r, 1, 1)
assert np.isclose(abs(e1[1, 0])**2 + abs(e2[1, 0])**2, 6)
assert 2 * Q(1, 16) * 4 == Q(1, 2)

rng = np.random.default_rng(360)
for m, n in ((2, 3), (3, 2), (3, 4), (4, 3)):
    for rank_p in range(1, min(m, n) + 1):
        for rank_r in range(1, min(m, n) + 1):
            matrices = []
            for rank in (rank_p, rank_r):
                left = rng.normal(size=(m, rank)) + 1j * rng.normal(size=(m, rank))
                right = rng.normal(size=(rank, n)) + 1j * rng.normal(size=(rank, n))
                matrices.append(left @ right)
            check_svd_blocks(*matrices, rank_p, rank_r)

print("Equation (3.21): unscaled terms 6 exceed the next bound 1/2.")
print("Exact squared ratios in Examples 5.1–5.3: 1/3, 5/78, 1/5.")
print("Checked the signed block identity for 26 rectangular complex cases.")
