"""Check the coefficient rows of Liu and Zhou's Table 1 using integer arithmetic."""


def cycle(vertices):
    return list(zip(vertices, vertices[1:] + vertices[:1]))


def coefficients(order, edges):
    neighbors = [[] for _ in range(order)]
    for left, right in edges:
        neighbors[left].append(right)
        neighbors[right].append(left)
    power = [[int(i == j) for j in range(order)] for i in range(order)]
    traces = [order]
    characteristic = [1]
    for step in range(1, order + 1):
        power = [[sum(power[k][j] for k in neighbors[i]) for j in range(order)]
                 for i in range(order)]
        traces.append(sum(power[i][i] for i in range(order)))
        numerator = -sum(characteristic[step-j] * traces[j] for j in range(1, step + 1))
        coefficient, remainder = divmod(numerator, step)
        assert remainder == 0
        characteristic.append(coefficient)
    assert all(value == 0 for value in characteristic[1::2])
    return [(-1)**k * coefficient for k, coefficient in enumerate(characteristic[::2])]


core2 = cycle([0, 1, 2, 3]) + [(1, 4), (4, 5), (5, 0)]
core3 = cycle([0, 1, 2, 3, 4, 5]) + cycle([0, 6, 7, 8])
core4 = cycle([0, 1, 2, 3, 4, 5]) + cycle([6, 7, 8, 9]) + [(0, 6)]

for first_order, edges, slopes, offsets in [
    (6, core2, [4, 3, 0], [-17, -17, 0]),
    (9, core3, [6, 11, 6], [-25, -71, -46]),
    (10, core4, [8, 19, 12], [-41, -139, -98]),
]:
    for n in [first_order, first_order + 1]:
        graph = edges + [(0, new_vertex) for new_vertex in range(first_order, n)]
        actual = coefficients(n, graph)
        expected = [1, n + 1] + [slope * n + offset for slope, offset in zip(slopes, offsets)]
        expected = expected[:len(actual)] + [0] * max(0, len(actual) - len(expected))
        assert actual == expected, (first_order, n, actual, expected)
        print(f'Core order {first_order}, graph order {n}: {actual}')
