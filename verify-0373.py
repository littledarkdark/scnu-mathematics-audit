"""Check incidence energies, complement examples, and the edge equality criterion."""

from itertools import combinations
from math import sqrt

import numpy as np


def incidence_energy(order, edges):
    incidence = np.zeros((order, len(edges)))
    for column, (u, v) in enumerate(edges):
        incidence[[u, v], column] = 1
    return np.linalg.svd(incidence, compute_uv=False).sum()


def complete_energy(order):
    if order <= 1:
        return 0
    return sqrt(2 * order - 2) + (order - 1) * sqrt(order - 2)


np.testing.assert_allclose(incidence_energy(4, [(0, 2), (0, 3), (1, 2), (1, 3)]), 2 + 2 * sqrt(2))
np.testing.assert_allclose(incidence_energy(4, [(0, 1), (2, 3)]), 2 * sqrt(2))
matrix = np.array([[0, 4], [1, 0]])
direction = np.ones(2)
assert (direction @ matrix @ direction) / (direction @ direction) == 2.5
np.testing.assert_allclose(np.linalg.eigvals(matrix).max(), 2)

for order in range(2, 32):
    a, b = order // 2, (order + 1) // 2
    edges = [(u, v) for u in range(a) for v in range(a, order)]
    complement = [edge for edge in combinations(range(order), 2) if edge[1] < a or edge[0] >= a]
    expected = sqrt(order) + (a - 1) * sqrt(b) + (b - 1) * sqrt(a)
    np.testing.assert_allclose(incidence_energy(order, edges), expected)
    np.testing.assert_allclose(incidence_energy(order, complement), complete_energy(a) + complete_energy(b))

checked = 0
equalities = 0
for order in range(2, 6):
    possible = list(combinations(range(order), 2))
    graph_edges = [
        [edge for i, edge in enumerate(possible) if mask & (1 << i)]
        for mask in range(1 << len(possible))
    ]
    energies = [incidence_energy(order, edges) for edges in graph_edges]
    for mask, edges in enumerate(graph_edges):
        touched = {v for edge in edges for v in edge}
        for i, (u, v) in enumerate(possible):
            if mask & (1 << i):
                continue
            gap = energies[mask] + sqrt(2) - energies[mask | (1 << i)]
            assert gap >= -1e-10
            assert (abs(gap) < 1e-10) == (u not in touched and v not in touched)
            equalities += abs(gap) < 1e-10
            checked += 1

assert checked == 5325
print(f"Verified balanced and near-balanced pairs on 30 orders, and {checked} edge additions ({equalities} equality cases).")
