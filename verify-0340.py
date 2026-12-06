from fractions import Fraction
from functools import lru_cache
from itertools import combinations


def candidate(order, matching, p):
    clique = p + 2 * (matching - p) + 1
    return [(u, v) for u, v in combinations(range(order), 2) if u < p or v < clique]


def absolute_index(order, edges):
    degrees = [0] * order
    for u, v in edges:
        degrees[u] += 1
        degrees[v] += 1
    return sum(Fraction(degrees[u] + degrees[v] - 2, degrees[u] + degrees[v])
               for u, v in edges)


def adjacency_masks(order, edges):
    masks = [0] * order
    for u, v in edges:
        masks[u] |= 1 << v
        masks[v] |= 1 << u
    return masks


def connected(masks):
    visited, pending = 0, 1
    while pending:
        bit = pending & -pending
        pending ^= bit
        visited |= bit
        pending |= masks[bit.bit_length() - 1] & ~visited
    return visited == (1 << len(masks)) - 1


def matching_number(masks):
    @lru_cache(None)
    def search(available):
        if not available:
            return 0
        bit = available & -available
        vertex = bit.bit_length() - 1
        rest = available ^ bit
        best = search(rest)
        partners = rest & masks[vertex]
        while partners:
            partner = partners & -partners
            partners ^= partner
            best = max(best, 1 + search(rest ^ partner))
        return best

    return search((1 << len(masks)) - 1)


values = []
for p in range(1, 6):
    edges = candidate(12, 5, p)
    assert matching_number(adjacency_masks(12, edges)) == 5
    values.append(absolute_index(12, edges))
assert values == [Fraction(1253, 30), Fraction(801783, 21736),
                  Fraction(8066, 231), Fraction(40253, 1122), Fraction(3495, 88)]
assert values[0] > max(values[1:])
print("Exact order-12 candidate values:", ", ".join(map(str, values)))

for order in (5, 6):
    possible_edges = list(combinations(range(order), 2))
    maxima = {}
    for bits in range(1 << len(possible_edges)):
        edges = [edge for i, edge in enumerate(possible_edges) if bits & (1 << i)]
        masks = adjacency_masks(order, edges)
        if not connected(masks):
            continue
        matching = matching_number(masks)
        if not 1 <= matching <= order // 2 - 1:
            continue
        value = absolute_index(order, edges)
        maxima[matching] = max(value, maxima.get(matching, Fraction(0)))
    expected = {b: max(absolute_index(order, candidate(order, b, p))
                       for p in range(1, b + 1))
                for b in range(1, order // 2)}
    assert maxima == expected
    print(f"All connected labeled graphs of order {order}: {maxima}")
