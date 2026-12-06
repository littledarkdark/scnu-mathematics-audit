from fractions import Fraction
from itertools import combinations


def matrices(order, edges):
    adjacency = [[0] * order for _ in range(order)]
    for left, right in edges:
        adjacency[left][right] = adjacency[right][left] = 1
    degrees = [sum(row) for row in adjacency]
    laplacian = [
        [(degrees[i] if i == j else 0) - adjacency[i][j] for j in range(order)]
        for i in range(order)
    ]
    return adjacency, laplacian, degrees


def characteristic(matrix):
    order = len(matrix)
    auxiliary = [[int(i == j) for j in range(order)] for i in range(order)]
    coefficients = [1]
    for step in range(1, order + 1):
        columns = list(zip(*auxiliary))
        auxiliary = [[sum(a * b for a, b in zip(row, col)) for col in columns] for row in matrix]
        coefficient, remainder = divmod(-sum(auxiliary[i][i] for i in range(order)), step)
        assert remainder == 0
        coefficients.append(coefficient)
        for i in range(order):
            auxiliary[i][i] += coefficient
    return coefficients


def multiply(poly, factor):
    result = [0] * (len(poly) + len(factor) - 1)
    for i, left in enumerate(poly):
        for j, right in enumerate(factor):
            result[i + j] += left * right
    return result


def from_roots(roots):
    polynomial = [1]
    for root in roots:
        polynomial = multiply(polynomial, [1, -root])
    return polynomial


def verify_base_graph(edges, adjacency_integer_roots, laplacian_roots):
    adjacency, laplacian, degrees = matrices(7, edges)
    assert characteristic(adjacency) == multiply(from_roots(adjacency_integer_roots), [1, -4, 2])
    assert characteristic(laplacian) == from_roots(laplacian_roots)
    mean = Fraction(sum(degrees), 7)
    assert sum(abs(root - mean) for root in laplacian_roots) == Fraction(92, 7)
    assert sum(abs(degree - mean) for degree in degrees) == Fraction(52, 7)


cycle4 = [(1, 2), (2, 3), (3, 4), (4, 1)]
g710 = [(0, vertex) for vertex in range(1, 7)] + cycle4
g711 = [(left, right) for left in range(2) for right in range(2, 7)] + [(2, 3)]
verify_base_graph(g710, [0, 0, 0, -2, -2], [7, 5, 3, 3, 1, 1, 0])
verify_base_graph(g711, [0, 0, 0, -1, -3], [7, 5, 4, 2, 2, 2, 0])

cycle6 = [(vertex, (vertex + 1) % 6) for vertex in range(6)]
prism = [(0, 1), (1, 2), (2, 0), (3, 4), (4, 5), (5, 3), (0, 3), (1, 4), (2, 5)]
tripartite = [(i, j) for i, j in combinations(range(6), 2) if i // 2 != j // 2]
bipartite = [(i, j) for i in range(3) for j in range(3, 6)]
for edges, roots, energy in [
    (cycle6, [2, 1, 1, -1, -1, -2], 8),
    (prism, [3, 1, 0, 0, -2, -2], 8),
    (tripartite, [4, 0, 0, 0, -2, -2], 8),
    (bipartite, [3, -3, 0, 0, 0, 0], 6),
]:
    adjacency, _, degrees = matrices(6, edges)
    assert len(set(degrees)) == 1
    assert characteristic(adjacency) == from_roots(roots)
    assert sum(map(abs, roots)) == energy

print('Verified base spectra, degree deviations, and the four regular examples.')
