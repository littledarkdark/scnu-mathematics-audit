"""Check the survey examples and the two corrected bipartite equality classes."""

import numpy as np


single_edge = np.array([[1, -1, 0], [-1, 1, 0], [0, 0, 0]])
np.testing.assert_allclose(np.linalg.eigvalsh(single_edge), [0, 0, 2])
path = np.array([[1, -1, 0], [-1, 2, -1], [0, -1, 1]])
trace = np.trace(path)
second_coefficient = (trace**2 - np.trace(path @ path)) // 2
assert (1, -trace, second_coefficient, 0) == (1, -4, 3, 0)
scalar = np.array([[1j]])
np.testing.assert_array_equal(scalar.T @ scalar, [[-1]])
np.testing.assert_array_equal(scalar.conj().T @ scalar, [[1]])

checked = 0
equalities = 0
odd_equalities = 0
for n in range(3, 7):
    for p in range(1, n // 2 + 1):
        q = n - p
        masks = np.arange(1, 1 << (p * q))[:, None, None]
        biadjacency = (masks >> np.arange(p * q).reshape(p, q)) & 1
        adjacency = np.zeros((len(masks), n, n), dtype=np.int64)
        adjacency[:, :p, p:] = biadjacency
        adjacency[:, p:, :p] = biadjacency.transpose(0, 2, 1)
        degree = adjacency.sum(axis=2)
        diagonal = degree[:, :, None] * np.eye(n, dtype=np.int64)
        spectrum = np.linalg.eigvalsh(diagonal - adjacency)[:, 1:]
        connected = spectrum[:, 0] > 1e-10
        spectrum = spectrum[connected]
        degree = degree[connected]
        q_matrix = (diagonal + adjacency)[connected]
        z = (q_matrix @ degree[:, :, None]).squeeze(2)
        w = (q_matrix @ z[:, :, None]).squeeze(2)
        beta = np.linalg.norm(w, axis=1) / np.linalg.norm(z, axis=1)
        product = spectrum.prod(axis=1)
        twice_edges = degree.sum(axis=1)
        expected = (twice_edges == 2 * p * q) & ((p == 1) | (p == q))
        for exponent in (-2, -1, 0.5, 2):
            actual = (spectrum**exponent).sum(axis=1)
            lower = beta**exponent + (n - 2) * (product / beta)**(exponent / (n - 2))
            assert np.all(actual >= lower - 1e-10)
            np.testing.assert_array_equal(np.abs(actual - lower) < 1e-10, expected)
            if 0 < exponent < 1:
                upper = beta**exponent + (n - 2)**(1 - exponent) * (twice_edges - beta)**exponent
                assert np.all(actual <= upper + 1e-10)
                np.testing.assert_array_equal(np.abs(actual - upper) < 1e-10, expected)
        checked += len(expected)
        equalities += np.count_nonzero(expected)
        if n % 2:
            odd_equalities += np.count_nonzero(expected)

assert (equalities, odd_equalities) == (6, 2)
print(f"Checked {checked} connected bipartite matrices, including {equalities} equality cases and {odd_equalities} odd-order stars.")

for k in range(3, 16):
    for d in range(1, 11):
        shift = np.eye(k - 1, k=-1)
        matrix = np.eye(k - 1) + np.sqrt(d) * shift
        energy = np.linalg.svd(matrix, compute_uv=False).sum()
        v = np.sqrt(d + 1 + 2 * np.sqrt(d) * np.cos(np.pi * np.arange(1, k - 1) / (k - 1))).sum()
        assert (k - 2) * np.sqrt(d) <= energy + 1e-12
        assert energy <= 1 + v + 1e-12
        if (k, d) == (3, 1):
            np.testing.assert_allclose(energy, np.sqrt(5))
            assert energy > 1
print("Checked both Bethe matrix bounds in 130 cases.")
