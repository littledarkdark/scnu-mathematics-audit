"""Check tree Laplacian coefficient bounds using exact matching counts."""

from functools import cache
from heapq import heapify, heappop, heappush
from itertools import product


def trees(order):
    if order == 1:
        yield ()
        return
    for code in product(range(order), repeat=order - 2):
        degree = [1] * order
        for vertex in code:
            degree[vertex] += 1
        leaves = [vertex for vertex, value in enumerate(degree) if value == 1]
        heapify(leaves)
        edges = []
        for parent in code:
            leaf = heappop(leaves)
            edges.append((leaf, parent))
            degree[parent] -= 1
            if degree[parent] == 1:
                heappush(leaves, parent)
        edges.append(tuple(leaves))
        yield edges


def subdivision_matchings(order, edges):
    size = 2 * order - 1
    adjacency = [0] * size
    for new, (u, v) in enumerate(edges, start=order):
        adjacency[u] |= 1 << new
        adjacency[v] |= 1 << new
        adjacency[new] = (1 << u) | (1 << v)

    @cache
    def count(vertices):
        if not vertices:
            return (1,)
        vertex = next(
            v for v in range(size) if vertices & (1 << v) and (vertices & adjacency[v]).bit_count() <= 1
        )
        remaining = vertices ^ (1 << vertex)
        unmatched = count(remaining)
        neighbors = remaining & adjacency[vertex]
        if not neighbors:
            return unmatched
        matched = (0,) + count(remaining ^ neighbors)
        result = [0] * max(len(matched), len(unmatched))
        for terms in (matched, unmatched):
            for k, value in enumerate(terms):
                result[k] += value
        return tuple(result)

    return count((1 << size) - 1) + (0,)


def laplacian_coefficients(order, edges):
    laplacian = [[0] * order for _ in range(order)]
    for u, v in edges:
        laplacian[u][u] += 1
        laplacian[v][v] += 1
        laplacian[u][v] = laplacian[v][u] = -1
    coefficients = [1]
    power = laplacian
    traces = []
    for k in range(1, order + 1):
        traces.append(sum(power[i][i] for i in range(order)))
        numerator = sum((-1)**i * coefficients[k - i - 1] * value for i, value in enumerate(traces))
        assert numerator % k == 0
        coefficients.append(numerator // k)
        power = [
            [sum(a * b for a, b in zip(row, column)) for column in zip(*laplacian)]
            for row in power
        ]
    return tuple(coefficients)


checked = 0
matrix_checks = 0
for order in range(1, 8):
    star = subdivision_matchings(order, [(0, v) for v in range(1, order)])
    path = subdivision_matchings(order, [(v - 1, v) for v in range(1, order)])
    for edges in trees(order):
        degree = [0] * order
        for u, v in edges:
            degree[u] += 1
            degree[v] += 1
        coefficients = subdivision_matchings(order, edges)
        assert len(coefficients) == order + 1
        for k, value in enumerate(coefficients):
            assert star[k] <= value <= path[k]
            if 2 <= k <= order - 2:
                assert (star[k] == value) == (max(degree) == order - 1)
                assert (path[k] == value) == (max(degree) <= 2)
            else:
                assert star[k] == value == path[k]
        if order <= 5:
            assert coefficients == laplacian_coefficients(order, edges)
            matrix_checks += 1
        checked += 1

assert checked == 18249
print(f"Checked {checked} labeled trees, including {matrix_checks} direct Laplacian calculations.")
