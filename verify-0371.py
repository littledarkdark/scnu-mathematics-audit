"""Verify the moment boundary cases and complete bipartite equality classes."""

from itertools import combinations
from math import sqrt

import numpy as np


def adjacency_batch(size):
    edges = list(combinations(range(size), 2))
    masks = np.arange(1 << len(edges))
    matrices = np.zeros((len(masks), size, size), dtype=np.int64)
    for bit, (u, v) in enumerate(edges):
        matrices[:, u, v] = matrices[:, v, u] = (masks >> bit) & 1
    return matrices


def same_size_complete_bipartite_components(matrix):
    colors = {}
    component_sizes = set()
    for root in range(len(matrix)):
        if root in colors or not any(matrix[root]):
            continue
        colors[root] = 0
        frontier = [root]
        left = 0
        right = 0
        degree_sum = 0
        while frontier:
            vertex = frontier.pop()
            color = colors[vertex]
            left += color == 0
            right += color == 1
            for neighbor, edge in enumerate(matrix[vertex]):
                if edge:
                    degree_sum += 1
                    if neighbor not in colors:
                        colors[neighbor] = 1 - color
                        frontier.append(neighbor)
                    elif colors[neighbor] == color:
                        return False
        if degree_sum != 2 * left * right:
            return False
        component_sizes.add(left * right)
    return len(component_sizes) == 1


triangle = (2, 1, 1)
energy = sum(triangle)
assert energy == 4
assert energy**4 == energy**2 * sum(triangle) * sum(triangle)
assert 4 / sqrt(6) < 2 == 4 / sqrt(4)

checked = 0
equality_graphs = 0
for size in range(2, 7):
    matrices = adjacency_batch(size)[1:]
    square = matrices @ matrices
    fourth = square @ square
    second_moment = square.trace(axis1=1, axis2=2)
    fourth_moment = fourth.trace(axis1=1, axis2=2)
    sixth_moment = (fourth @ square).trace(axis1=1, axis2=2)
    same_absolute_spectrum = second_moment * sixth_moment == fourth_moment**2
    structure = [same_size_complete_bipartite_components(matrix.tolist()) for matrix in matrices]
    np.testing.assert_array_equal(same_absolute_spectrum, structure)
    equality_graphs += np.count_nonzero(same_absolute_spectrum)

    absolute_spectrum = np.abs(np.linalg.eigvalsh(matrices))
    positive = absolute_spectrum > 1e-10
    support = np.where(positive, absolute_spectrum, 1)

    def log_moment(exponent):
        return np.log(np.where(positive, support**exponent, 0).sum(axis=1))

    # Equation (5) and the three subsequent extensions, including a zero exponent.
    for copies_of_one, extra_exponents in (
        (2, (0, 2)),
        (2, (2, 4)),
        (4, (0.5, 3)),
        (5, (0, 1.5, 2)),
        (4, (0.25, 1, 2, 3)),
    ):
        terms = copies_of_one + len(extra_exponents)
        mean = (copies_of_one + sum(extra_exponents)) / terms
        right = copies_of_one * log_moment(1) + sum(log_moment(x) for x in extra_exponents)
        gap = right - terms * log_moment(mean)
        assert np.all(gap >= -1e-10)
        np.testing.assert_array_equal(np.abs(gap) < 1e-10, same_absolute_spectrum)
        if 0 in extra_exponents:
            rank = positive.sum(axis=1)
            conventional_gap = gap + np.log(size / rank)
            np.testing.assert_array_equal(
                np.abs(conventional_gap) < 1e-10, same_absolute_spectrum & (rank == size)
            )

    checked += len(matrices)

assert checked == 33861
print(f"Checked {checked} nonempty labeled graphs, including {equality_graphs} nontrivial-parameter equality cases.")
