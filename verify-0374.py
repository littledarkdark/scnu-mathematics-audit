"""Verify the Laplacian energy bounds and their equality classes on small graphs."""

from itertools import combinations

import numpy as np


def adjacency_batch(size):
    edges = list(combinations(range(size), 2))
    masks = np.arange(1 << len(edges))
    adjacency = np.zeros((len(masks), size, size), dtype=np.int64)
    for i, (u, v) in enumerate(edges):
        adjacency[:, u, v] = adjacency[:, v, u] = (masks >> i) & 1
    return adjacency


graphs = 0
proposition_ties = 0
theorem_ties = 0
for n in range(2, 7):
    adjacency = adjacency_batch(n)
    identity = np.eye(n, dtype=np.int64)
    degree = adjacency.sum(axis=2)
    delta = degree.max(axis=1)
    twice_edges = degree.sum(axis=1)
    nonempty = twice_edges > 0
    spectrum = np.linalg.eigvalsh(degree[:, :, None] * identity - adjacency)
    spectrum[np.abs(spectrum) < 1e-12] = 0
    assert np.all(spectrum >= 0)
    rank = np.count_nonzero(spectrum, axis=1)
    lel = np.sqrt(spectrum).sum(axis=1)

    slack = twice_edges[nonempty] - delta[nonempty] - 1
    proposition = np.sqrt(delta[nonempty] + 1) + np.sqrt((rank[nonempty] - 1) * slack)
    theorem = np.sqrt(delta[nonempty] + 1) + np.sqrt((n - 2) * slack)
    basic = np.sqrt(twice_edges * (n - 1))
    assert np.all(lel[nonempty] <= proposition + 1e-10)
    assert np.all(proposition <= theorem + 1e-10)
    assert np.all(theorem <= basic[nonempty] + 1e-10)

    common_neighbor = adjacency @ adjacency > 0
    induced_path = np.any(common_neighbor & ((adjacency + identity) == 0), axis=(1, 2))
    uniform_cliques = ~induced_path & np.all((degree == 0) | (degree == delta[:, None]), axis=1)
    one_star = twice_edges == 2 * delta
    complete = twice_edges == n * (n - 1)
    full_star = one_star & (delta == n - 1)
    expected_proposition = (uniform_cliques | one_star)[nonempty]
    expected_theorem = (complete | full_star | (twice_edges == 2))[nonempty]
    np.testing.assert_array_equal(np.abs(lel[nonempty] - proposition) < 1e-10, expected_proposition)
    np.testing.assert_array_equal(np.abs(lel[nonempty] - theorem) < 1e-10, expected_theorem)
    np.testing.assert_array_equal(np.abs(lel - basic) < 1e-10, complete | ~nonempty)
    np.testing.assert_array_equal(np.abs(theorem - basic[nonempty]) < 1e-10, complete[nonempty])

    connected = rank == n - 1
    star_minimum = np.sqrt(n) + n - 2
    assert np.all(lel[connected] >= star_minimum - 1e-10)
    np.testing.assert_array_equal(np.abs(lel[connected] - star_minimum) < 1e-10, full_star[connected])
    graphs += np.count_nonzero(nonempty)
    proposition_ties += np.count_nonzero(expected_proposition)
    theorem_ties += np.count_nonzero(expected_theorem)

assert (graphs, proposition_ties, theorem_ties) == (33861, 417, 57)
print(f"Verified {graphs} nonempty labeled graphs: {proposition_ties} Proposition 2.3 ties and {theorem_ties} Theorem 3.3 ties.")
