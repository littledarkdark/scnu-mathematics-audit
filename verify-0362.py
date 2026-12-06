from fractions import Fraction as Q

import numpy as np


for delta in (Q(1, 10), Q(1, 100), Q(1, 1000)):
    a = delta**2 / (2 * (1 - delta)**2)
    total = 2 * delta**2 + 4 * a
    bound = 2 * total / (1 + (1 - delta)**2)
    assert 4 * a / total == 1 / (1 + (1 - delta)**2)
    assert 4 * a / bound == Q(1, 2)
    a = delta
    assert 4 * a / (2 * (2 * delta**2 + 4 * a) / (1 + (1 - delta)**2)) == (
        1 + (1 - delta)**2) / (2 + delta)

s, t = 1, 1j
assert 2 - s * t.conjugate() - t.conjugate() * s.conjugate() == 2 + 2j
assert 2 - s * t.conjugate() - t * s.conjugate() == (s - t) * (s - t).conjugate() == 2

actual = np.diag([0, 4])
change_of_basis = np.array([[0, 1], [1, 0]])
assert np.array_equal(change_of_basis.T @ actual @ change_of_basis, np.diag([4, 0]))


def unitary(rng, size):
    matrix = rng.normal(size=(size, size)) + 1j * rng.normal(size=(size, size))
    return np.linalg.qr(matrix)[0]


rng = np.random.default_rng(362)
checked = 0
for m, n, r in ((2, 2, 2), (4, 3, 2), (3, 4, 2)):
    for i in range(24):
        u, ut, v, vt = (unitary(rng, size) for size in (m, m, n, n))
        l, h = 1, (0 if i % 2 == 0 else 0.5)
        sigma = l + h
        left = np.linspace(l + h / 2, l, r)  # When h>0 all left values are below sigma.
        right = np.linspace(l + 3 * h, l + 2 * h, r)
        p, pt = u[:, :r] @ v[:, :r].conj().T, ut[:, :r] @ vt[:, :r].conj().T
        a = (u[:, :r] * left) @ v[:, :r].conj().T
        at = (ut[:, :r] * right) @ vt[:, :r].conj().T
        m_i = np.linalg.norm(u[:, :r] - pt @ v[:, :r], axis=0)**2
        # The diagonal of M is 2-2 Re(diag(U1^* P_t V1)).
        m_i += 1 - np.linalg.norm(pt @ v[:, :r], axis=0)**2
        alpha_squared = min(4.0, max(m_i))
        z = np.linalg.norm(p - pt)**2
        lower_coefficient = min(sigma * right[-1] + h*h/4,
                                sigma**2 + 3*h*h*(1/alpha_squared - 1/4))
        assert np.isclose(sum(m_i), z)
        assert np.linalg.norm(a - at)**2 >= lower_coefficient * z - 1e-10
        checked += 1

print("Example 3.1: at delta=1/10 and s=1, exact ratio 100/181, printed 200/181.")
print(f"Verified the two matrix identities and {checked} tests of the boundary-inclusive bound.")
