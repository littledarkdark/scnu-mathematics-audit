"""Check the Laplacian examples, edge updates, and square-sum equality classes."""

from fractions import Fraction
from itertools import combinations

import numpy as np


def laplacian_spectrum(size, edges):
    matrix = np.zeros((size, size))
    for u, v in edges:
        matrix[u, u] += 1
        matrix[v, v] += 1
        matrix[u, v] -= 1
        matrix[v, u] -= 1
    eigenvalues = np.linalg.eigvalsh(matrix)
    assert eigenvalues[0] > -1e-12
    return eigenvalues[eigenvalues > 1e-10]


edge_with_isolated = laplacian_spectrum(3, [(0, 1)])
path = laplacian_spectrum(3, [(0, 1), (1, 2)])
np.testing.assert_allclose(edge_with_isolated, [2])
np.testing.assert_allclose(path, [1, 3])
assert Fraction(1, 2) < Fraction(2, 3) < Fraction(4, 3)
triangle_with_isolated = laplacian_spectrum(4, [(0, 1), (0, 2), (1, 2)])
np.testing.assert_allclose(triangle_with_isolated, [3, 3])
balanced = laplacian_spectrum(4, [(0, 2), (0, 3), (1, 2), (1, 3)])
np.testing.assert_allclose(balanced, [2, 2, 4])

exponents = np.array([-4, -2, -1, -0.25])
graphs_checked = 0
square_equalities = 0
within_updates = 0
between_updates = 0
for size in range(2, 7):
    all_edges = list(combinations(range(size), 2))
    equality_sequences = {
        (0,) * size,
        (size - 1,) * size,
        (1,) * (size - 1) + (size - 1,),
        (0,) + (size - 2,) * (size - 1),
    }
    negative_moments = []
    ranks = []
    for mask in range(1 << len(all_edges)):
        edges = [edge for i, edge in enumerate(all_edges) if mask & (1 << i)]
        degrees = [0] * size
        for u, v in edges:
            degrees[u] += 1
            degrees[v] += 1
        m = len(edges)
        second_moment = sum(d * d for d in degrees) + 2 * m
        gap = m * (2 * m + size * (size - 1)) - (size - 1) * second_moment
        assert gap >= 0
        assert (gap == 0) == (tuple(sorted(degrees)) in equality_sequences)
        graphs_checked += 1
        square_equalities += gap == 0

        if size <= 5:
            spectrum = laplacian_spectrum(size, edges)
            moments = (spectrum[:, None] ** exponents).sum(axis=0)
            negative_moments.append(moments)
            ranks.append(len(spectrum))
            if m:
                expected = np.minimum(2.0**exponents, (size - 1) * size**exponents)
                assert np.all(moments >= expected - 1e-11)
                if tuple(sorted(degrees)) in {(0,) * (size - 2) + (1, 1), (size - 1,) * size}:
                    np.testing.assert_allclose(
                        moments,
                        2.0**exponents if m == 1 else (size - 1) * size**exponents,
                    )

    for mask, moments in enumerate(negative_moments):
        for i in range(len(all_edges)):
            updated = mask | (1 << i)
            if updated == mask:
                continue
            if ranks[updated] == ranks[mask]:
                assert np.all(negative_moments[updated] < moments)
                within_updates += 1
            else:
                assert ranks[updated] == ranks[mask] + 1
                assert np.all(negative_moments[updated] > moments)
                between_updates += 1

assert (graphs_checked, square_equalities) == (33866, 46)
print(f"Square-sum bound checked on {graphs_checked} graphs, with {square_equalities} equality cases.")
print(f"Verified {within_updates} internal and {between_updates} cross-component edge additions.")
