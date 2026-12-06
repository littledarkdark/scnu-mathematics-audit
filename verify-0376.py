"""Certify the four Figure 4 LEL values using only rational and integer arithmetic."""

from fractions import Fraction
from math import isqrt


TREES = {
    "T3": (9, ((2, 1), (3, 1), (4, 3), (8, 1))),
    "T4": (10, ((2, 1), (5, 1), (6, 1), (8, 2))),
    "T5": (8, ((3, 1), (4, 1), (4, 1), (4, 1), (5, 1), (5, 1), (6, 1))),
    "T6": (7, ((2, 1), (2, 1), (3, 1), (3, 1), (3, 2), (6, 1), (6, 1))),
}
GRID = 2**80
SCALE = 10**24


def build_tree(main_path_size, branches):
    parents = [None] + list(range(main_path_size - 1))
    for position, length in branches:
        parent = position - 1
        for _ in range(length):
            parents.append(parent)
            parent = len(parents) - 1
    degrees = [0] * len(parents)
    for vertex, parent in enumerate(parents[1:], start=1):
        degrees[vertex] += 1
        degrees[parent] += 1
    return parents, degrees


def count_below(numerator, parents, degrees):
    x = Fraction(numerator, GRID)
    diagonal = [d - x for d in degrees]
    negative = 0
    # Every vertex was created after its parent, so reverse order eliminates leaves.
    for i in range(len(parents) - 1, -1, -1):
        pivot = diagonal[i]
        if pivot == 0:
            return None
        negative += pivot < 0
        if i:
            diagonal[parents[i]] -= 1 / pivot
    return negative


def enclose_eigenvalue(index, parents, degrees):
    low, high = 0, len(parents) * GRID
    bad_points = len(parents) * (len(parents) + 1) // 2
    while high - low > 2 * bad_points + 2:
        center = (low + high) // 2
        # Pivot failures occur among the roots of the characteristic polynomials
        # of the successive leading principal submatrices in elimination order.
        for offset in range(bad_points + 1):
            midpoint = center + offset
            below = count_below(midpoint, parents, degrees)
            if below is not None:
                break
        else:
            raise AssertionError("No nonsingular rational test point found")
        if below > index:
            high = midpoint
        else:
            low = midpoint
    return low, high


def enclose_energy(main_path_size, branches):
    parents, degrees = build_tree(main_path_size, branches)
    assert len(parents) == 15
    low_sum = high_sum = 0
    for index in range(1, len(parents)):
        low, high = enclose_eigenvalue(index, parents, degrees)
        low_sum += isqrt(low * SCALE**2 // GRID)
        high_sum += isqrt(high * SCALE**2 // GRID) + 1
    return low_sum, high_sum


def decimal(value, places):
    denominator = 10**places
    whole, fractional = divmod(value, denominator)
    return f"{whole}.{fractional:0{places}d}"


def round_ten(value):
    return (2 * value * 10**10 + SCALE) // (2 * SCALE)


expected = {"T3": 179122842861, "T4": 179122842820, "T5": 176944539668, "T6": 176944539644}
intervals = {}
for label, graph in TREES.items():
    low, high = enclose_energy(*graph)
    intervals[label] = (low, high)
    assert round_ten(low) == round_ten(high) == expected[label]
    print(f"{label}: ({decimal(low, 24)}, {decimal(high, 24)}), rounds to {decimal(expected[label], 10)}")

for a, b in (("T3", "T4"), ("T5", "T6")):
    low = intervals[a][0] - intervals[b][1]
    high = intervals[a][1] - intervals[b][0]
    assert 0 < low < high < SCALE // 10**8
    print(f"{a} - {b}: ({decimal(low, 24)}, {decimal(high, 24)})")
