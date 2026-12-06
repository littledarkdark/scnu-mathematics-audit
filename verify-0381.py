"""Run with NumPy and a folder containing McKay's graph2c.g6 through graph7c.g6."""

import argparse
import itertools
import math
from pathlib import Path

import numpy as np


def decode_graph6(line):
    values = [char - 63 for char in line.removeprefix(b'>>graph6<<')]
    order = values[0]
    assert 2 <= order <= 7 and all(0 <= value < 64 for value in values)
    bits = (value >> shift & 1 for value in values[1:] for shift in range(5, -1, -1))
    adjacency = np.zeros((order, order), dtype=np.int64)
    for right in range(1, order):
        for left in range(right):
            adjacency[left, right] = adjacency[right, left] = next(bits)
    return adjacency


def graph_distances(adjacency):
    order = len(adjacency)
    distance = np.where(adjacency, 1, order)
    np.fill_diagonal(distance, 0)
    for k in range(order):
        distance = np.minimum(distance, distance[:, k, None] + distance[None, k, :])
    assert distance.max() < order
    return distance


def check_bounds(adjacency):
    order = len(adjacency)
    distance = graph_distances(adjacency)
    matrix = np.divide(1, distance, out=np.zeros_like(distance, dtype=float), where=distance != 0)
    spectral = np.linalg.eigvalsh(matrix)
    radius = spectral[-1]
    energy = np.abs(spectral).sum()
    index = matrix.sum() / 2
    squared_trace = np.square(matrix).sum()
    degrees = adjacency.sum(axis=0)
    edges = degrees.sum() / 2
    tolerance = 1e-9

    das_bound = math.sqrt((order - 1)**2 + 3 * (2 * edges - degrees.min())) / 2
    assert radius <= das_bound + tolerance
    assert (abs(radius - das_bound) < tolerance) == bool(np.all(degrees == order - 1))

    row_mean = 2 * index / order
    rayleigh_bound = row_mean + math.sqrt((order - 1) * (squared_trace - row_mean**2))
    assert energy <= rayleigh_bound + tolerance
    assert rayleigh_bound <= math.sqrt(order * squared_trace) + tolerance

    left = distance[0] % 2 == 0
    same_side = left[:, None] == left[None, :]
    if adjacency[same_side].any():
        return False

    p = int(left.sum())
    q = order - p
    delta_left, delta_right = degrees[left].max(), degrees[~left].max()
    quotient_radius = (order - 2) / 4 + math.sqrt(
        9 * (p - q)**2 + 16 * (q + 2 * delta_left) * (p + 2 * delta_right)
    ) / 12
    index_bound = (p * (p - 1) + q * (q - 1)) / 4 + (p * q + 2 * edges) / 3
    printed_index_5 = order * (order - 2 + math.sqrt(order**2 + 12 * p * q)) / 8
    assert radius <= quotient_radius + tolerance
    assert index <= index_bound + tolerance <= order * quotient_radius / 2 + 2 * tolerance
    assert index <= printed_index_5 + tolerance
    assert (abs(index - printed_index_5) < tolerance) == (p == q and edges == p * q)
    assert (abs(index - index_bound) < tolerance) == (distance.max() <= 3)
    semiregular = np.all(degrees[left] == delta_left) and np.all(degrees[~left] == delta_right)
    assert (abs(radius - quotient_radius) < tolerance) == (distance.max() <= 3 and semiregular)
    return True


def check_line_graph_equality():
    vertices = [set(edge) for edge in itertools.combinations(range(8), 2)]
    adjacency = np.array([[int(i != j and bool(a & b)) for j, b in enumerate(vertices)]
                          for i, a in enumerate(vertices)])
    check_bounds(adjacency)
    twice_harary = np.ones((28, 28), dtype=int) - np.eye(28, dtype=int) + adjacency
    assert np.all(twice_harary.sum(axis=1) == 39)
    assert np.array_equal(twice_harary @ twice_harary, 9 * np.eye(28, dtype=int) + 54)


def check_counterexamples():
    cycle = decode_graph6(b'Cl')
    assert sorted(cycle.sum(axis=1)) == [2, 2, 2, 2]
    distances = graph_distances(cycle)
    twice_harary = (distances == 1).astype(int) * 2 + (distances == 2).astype(int)
    assert np.all(twice_harary.sum(axis=1) == 5)
    assert twice_harary.sum() == 20 and 177 < 24**2

    path4 = np.diag([1, 1, 1], k=1) + np.diag([1, 1, 1], k=-1)
    distances = graph_distances(path4)
    six_harary = np.floor_divide(6, distances, out=np.zeros_like(distances), where=distances != 0)
    even = six_harary[:2, :2] + six_harary[:2, :1:-1]
    odd = six_harary[:2, :2] - six_harary[:2, :1:-1]
    assert np.array_equal(even, [[2, 9], [9, 6]])
    assert np.array_equal(odd, [[-2, 3], [3, -6]])
    assert np.square(six_harary).sum() == 260 and 9**2 < 85 and 105 < 11**2
    assert 4 * 2 - 1 - 12 * (2 - 1) == -5  # Four times the second radicand for K2.


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('graph_directory', type=Path)
    args = parser.parse_args()
    totals = [0, 0]
    for order, expected in enumerate([1, 2, 6, 21, 112, 853], start=2):
        lines = (args.graph_directory / f'graph{order}c.g6').read_bytes().splitlines()
        graphs = [decode_graph6(line) for line in lines if line and line != b'>>graph6<<']
        assert len(graphs) == expected and all(len(graph) == order for graph in graphs)
        totals[0] += len(graphs)
        totals[1] += sum(check_bounds(graph) for graph in graphs)
    assert totals == [995, 71], totals
    check_counterexamples()
    check_line_graph_equality()
    print(f'Checked {totals[0]} connected graphs including {totals[1]} bipartite graphs.')
    print('Verified the noncomplete equality example with exact matrix products.')
