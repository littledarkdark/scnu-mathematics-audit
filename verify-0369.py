"""Reproduce the published counterexamples and check the replacement bounds."""

from itertools import combinations
from math import e, sqrt

import numpy as np


def adjacency_batch(size):
    edges = list(combinations(range(size), 2))
    masks = np.arange(1 << len(edges))
    adjacency = np.zeros((len(masks), size, size), dtype=np.int64)
    for i, (u, v) in enumerate(edges):
        values = (masks >> i) & 1
        adjacency[:, u, v] = adjacency[:, v, u] = values
    return adjacency


cycle = np.array([[2, -1, 0, -1], [-1, 2, -1, 0], [0, -1, 2, -1], [-1, 0, -1, 2]])
np.testing.assert_allclose(np.linalg.eigvalsh(cycle), [0, 2, 2, 4], atol=1e-12)
assert sum(value**2 for value in (2, 0, 0, -2)) == 8 < 16
assert 2 + sqrt(12 * e - 12) < sqrt(12 * e + 16)

checked = 0
ties = 0
for size in range(2, 7):
    adjacency = adjacency_batch(size)
    count = len(adjacency)
    checked += count
    degrees = adjacency.sum(axis=2)
    twice_edges = degrees.sum(axis=1)
    zagreb = (degrees**2).sum(axis=1)
    average = twice_edges / size
    empty = twice_edges == 0
    laplacian = degrees[:, :, None] * np.eye(size, dtype=np.int64) - adjacency

    # This integer matrix is n^2 times the centered rank-one residual.
    residual = size**2 * laplacian - (
        size * np.eye(size, dtype=np.int64) - 1
    ) * twice_edges[:, None, None]
    trace = residual.trace(axis1=1, axis2=2)
    has_middle_condition = np.all(
        residual @ residual == trace[:, None, None] * residual, axis=(1, 2)
    )
    side = adjacency[:, 0, :].astype(bool)
    complete_bipartite = np.all(adjacency == (side[:, :, None] ^ side[:, None, :]), axis=(1, 2))
    balanced = complete_bipartite & (2 * side.sum(axis=1) == size)
    np.testing.assert_array_equal(has_middle_condition, empty | balanced)

    eigenvalues = np.linalg.eigvalsh(laplacian)
    centered = eigenvalues - average[:, None]
    half_energy = np.abs(centered).sum(axis=1) / 2
    actual = np.exp(centered).sum(axis=1)
    refined_upper = size - 2 + np.exp(half_energy) + np.exp(-half_energy)
    printed_upper = size - 1 - 2 * half_energy + np.exp(2 * half_energy)
    assert np.all(actual <= refined_upper + 1e-10)
    np.testing.assert_array_equal(np.isclose(actual, refined_upper, atol=1e-10, rtol=0), empty | balanced)
    assert np.all(refined_upper[~empty] < printed_upper[~empty])
    ties += np.count_nonzero(empty | balanced)

    leading = size * (size - 1) * np.exp(2 * average)
    radicand = leading + 4 - 3 * size - 2 * twice_edges
    lower_new = 2 + np.sqrt(radicand)
    lower_old = np.sqrt(leading + size + 4 * twice_edges + 2 * zagreb)
    lee = np.exp(average) * actual
    assert np.all(lee >= np.maximum(lower_new, lower_old) - 1e-10)
    lower_comparison = 4 * np.sqrt(radicand) - (4 * size + 6 * twice_edges + 2 * zagreb - 8)
    np.testing.assert_array_equal(
        lower_new >= lower_old - 1e-10, lower_comparison >= -1e-10
    )

assert checked == 33866
print(f"Counterexamples confirmed. Checked {checked} graphs and reproduced {ties} equality cases.")
