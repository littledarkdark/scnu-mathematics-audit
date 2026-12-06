"""Check the counterexamples and the two replacement formulas."""

from fractions import Fraction

import numpy as np


def adjoint(matrix):
    return matrix.conj().T


def norm(matrix):
    return np.linalg.norm(matrix, 2)


t = np.array([[0, 0, 0], [0, 0, 1]])
e = np.array([[1, 0, 0], [0, 0.5, 0]])
perturbed = t + e
t_inverse = t.T
projector_difference = np.linalg.pinv(perturbed) @ perturbed - t_inverse @ t
numerator = np.array([[5, 0, 0], [0, 1, 2], [0, 2, -1]])
np.testing.assert_allclose(projector_difference, numerator / 5)
np.testing.assert_array_equal(numerator @ numerator, np.diag([25, 5, 5]))
assert norm(t_inverse @ e) == 0.5
np.testing.assert_array_equal((np.eye(2) - t @ t_inverse) @ e @ t_inverse @ t, 0)
assert 1 + Fraction(1, 5) == Fraction(6, 5)

t = np.array([[1], [0]])
e = t / 2
assert norm(t.T @ e) == 0.5
np.testing.assert_allclose(np.linalg.pinv(t + e) @ [0, 1], [0])
assert Fraction(5, 2) > Fraction(2, 3) >= Fraction(2, 5)

rng = np.random.default_rng(364)


def sample(rows, cols):
    return (rng.normal(size=(rows, cols)) + 1j * rng.normal(size=(rows, cols))) / 25


identity = np.eye(2)
t = np.diag([0, 0, 1, 1])
base_projector = t
cases = 0
for diagonal in ([0, 0], [1, 0], [1, 2]):
    d = np.diag(diagonal)
    null_basis = identity[:, np.asarray(diagonal) == 0]
    for _ in range(20):
        a = identity + sample(2, 2)
        g = sample(2, 2)
        perturbed = np.block([[d, np.zeros((2, 2))], [g, a]])
        assert norm(t @ (perturbed - t)) < 1
        difference = np.linalg.pinv(perturbed) @ perturbed - base_projector
        x = np.linalg.solve(a, g) @ null_basis
        expected = 1 if np.any(d) else norm(x)**2 / (1 + norm(x)**2)
        np.testing.assert_allclose(norm(difference)**2, expected, atol=1e-13)
        expected_range_difference = np.diag([*(np.asarray(diagonal) != 0), 0, 0])
        np.testing.assert_allclose(
            perturbed @ np.linalg.pinv(perturbed) - base_projector, expected_range_difference, atol=1e-13
        )

        f = sample(2, 2)
        u = np.vstack((f @ np.linalg.inv(a), identity))
        v = np.hstack((np.linalg.solve(a, g), identity))
        stable = np.block([[f @ np.linalg.solve(a, g), f], [g, a]])
        candidate = adjoint(v) @ np.linalg.solve(
            v @ adjoint(v), np.linalg.solve(a, np.linalg.solve(adjoint(u) @ u, adjoint(u)))
        )
        np.testing.assert_allclose(candidate, np.linalg.pinv(stable), atol=1e-13)
        eta = norm((stable - t) @ t)
        assert eta < 1
        assert norm(candidate) <= 1 / (1 - eta)
        cases += 1

print(f"Counterexamples reproduced. Both repairs verified on {cases} complex matrix examples each.")
