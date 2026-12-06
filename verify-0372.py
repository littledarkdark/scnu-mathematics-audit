"""Check both corrected energy bounds and their equality cases."""

from itertools import combinations
from math import sqrt

import numpy as np


cycle = np.eye(4, dtype=int) + np.roll(np.eye(4, dtype=int), 1, axis=1)
np.testing.assert_allclose(np.linalg.eigvalsh(cycle @ cycle.T), [0, 2, 2, 4], atol=1e-12)
assert 4 + 4 * sqrt(2) < 4 + 4 * sqrt(3)

tetrahedron = np.zeros((4, 6), dtype=int)
for i, (u, v) in enumerate(combinations(range(4), 2)):
    tetrahedron[[u, v], i] = 1
np.testing.assert_array_equal(tetrahedron @ tetrahedron.T, 2 * np.eye(4) + 1)

bipartite_checked = 0
for p in range(1, 5):
    for q in range(p, 5):
        masks = np.arange(1, 1 << (p * q))[:, None, None]
        positions = np.arange(p * q).reshape(p, q)
        bipartitions = (masks >> positions) & 1
        left = bipartitions.sum(axis=2)
        right = bipartitions.sum(axis=1)
        edges = left.sum(axis=1)
        zagreb = (left**2).sum(axis=1) + (right**2).sum(axis=1)
        admissible = p * zagreb >= (p + q) * edges
        bipartitions, left, right, edges, zagreb = (
            array[admissible] for array in (bipartitions, left, right, edges, zagreb)
        )
        gram = bipartitions @ bipartitions.transpose(0, 2, 1)
        squares = np.linalg.eigvalsh(gram)
        squares[np.abs(squares) < 1e-12] = 0
        energy = 2 * np.sqrt(squares).sum(axis=1)
        average = zagreb / (p + q)
        bound = 2 * np.sqrt(average) + 2 * np.sqrt((p - 1) * (edges - average))
        assert np.all(energy <= bound + 1e-10)

        complete = edges == p * q
        equal_stars = np.all(right == 1, axis=1) & np.all(left == left[:, :1], axis=1)
        design = np.zeros(len(edges), dtype=bool)
        if p >= 2:
            common = gram[:, 0, 1]
            design = (
                np.all(left == left[:, :1], axis=1)
                & np.all(right == right[:, :1], axis=1)
                & (common > 0)
                & (common < left[:, 0])
                & np.all(gram == (left[:, 0] - common)[:, None, None] * np.eye(p) + common[:, None, None], axis=(1, 2))
            )
        np.testing.assert_array_equal(np.abs(energy - bound) < 1e-10, complete | equal_stars | design)
        bipartite_checked += len(edges)


def forest_components(adjacency):
    components = []
    seen = set()
    for root in range(len(adjacency)):
        if root in seen:
            continue
        stack = [root]
        seen.add(root)
        component = []
        while stack:
            u = stack.pop()
            component.append(u)
            for v in adjacency[u]:
                if v not in seen:
                    seen.add(v)
                    stack.append(v)
        if sum(len(adjacency[u]) for u in component) != 2 * (len(component) - 1):
            return None
        components.append(component)
    return components


def verify_forest(adjacency, components):
    n = len(adjacency)
    degrees = [len(neighbors) for neighbors in adjacency]
    m = sum(degrees) // 2
    s = max(degrees[u] - 1 + sum(degrees[v] for v in neighbors) / degrees[u]
            for u, neighbors in enumerate(adjacency) if neighbors)
    matrix = np.array([[v in neighbors for v in range(n)] for neighbors in adjacency], dtype=int)
    energy = np.abs(np.linalg.eigvalsh(matrix)).sum()
    bound = 2 * sqrt(s) + sqrt((2 * (n // 2) - 2) * (2 * m - 2 * s))
    assert energy <= bound + 1e-10
    star = max(degrees) == m
    matching = m == n // 2 and max(degrees) == 1
    long_components = [component for component in components if len(component) > 2]
    subdivided_star = False
    if n % 2 and len(long_components) == 1 and all(len(c) >= 2 for c in components):
        component = long_components[0]
        subdivided_star = any(
            2 * degrees[u] + 1 == len(component) and all(degrees[v] == 2 for v in adjacency[u])
            for u in component
        )
    assert (abs(energy - bound) < 1e-10) == (star or matching or subdivided_star)


forests_checked = 0
for n in range(2, 7):
    possible = list(combinations(range(n), 2))
    for mask in range(1, 1 << len(possible)):
        if mask.bit_count() >= n:
            continue
        adjacency = [[] for _ in range(n)]
        for i, (u, v) in enumerate(possible):
            if mask & (1 << i):
                adjacency[u].append(v)
                adjacency[v].append(u)
        components = forest_components(adjacency)
        if components is not None:
            verify_forest(adjacency, components)
            forests_checked += 1

verify_forest([[1], [0, 2], [1, 3], [2, 4], [3], [6], [5]], [[0, 1, 2, 3, 4], [5, 6]])
print(f"Verified {bipartite_checked} admissible bipartitions and {forests_checked} forests, plus the seven-vertex witness.")
