from fractions import Fraction
from math import isqrt


GRID = 10**8


def rooted_code(tree, root, parent):
    children = (rooted_code(tree, v, root) for v in tree[root] if v != parent)
    return "(" + "".join(sorted(children)) + ")"


def tree_code(tree):
    return min(rooted_code(tree, v, -1) for v in range(len(tree)))


def attach_leaf(tree, root):
    new_vertex = len(tree)
    result = [neighbors[:] for neighbors in tree] + [[root]]
    result[root].append(new_vertex)
    return result


def energy_polynomial(tree):
    order = len(tree)
    edges = []
    for u, neighbors in enumerate(tree):
        for v in neighbors:
            if u < v:
                d, e = len(neighbors), len(tree[v])
                edges.append((u, v, Fraction(d + e - 2, d * e)))
    coefficients = [Fraction(0)] * (order // 2 + 1)

    def enumerate_matchings(start, used, size, signed_weight):
        coefficients[order // 2 - size] += signed_weight
        for i in range(start, len(edges)):
            u, v, weight = edges[i]
            mask = (1 << u) | (1 << v)
            if not used & mask:
                enumerate_matchings(i + 1, used | mask, size + 1, -signed_weight * weight)

    enumerate_matchings(0, 0, 0, Fraction(1))
    first_nonzero = next(i for i, c in enumerate(coefficients) if c)
    return coefficients[first_nonzero:]


def derivative(poly):
    return [i * poly[i] for i in range(1, len(poly))]


def divide(poly, divisor):
    remainder = poly[:]
    quotient = [Fraction(0)] * max(0, len(poly) - len(divisor) + 1)
    while remainder and len(remainder) >= len(divisor):
        shift = len(remainder) - len(divisor)
        scale = remainder[-1] / divisor[-1]
        quotient[shift] = scale
        for i, coefficient in enumerate(divisor):
            remainder[i + shift] -= scale * coefficient
        while remainder and remainder[-1] == 0:
            remainder.pop()
    return quotient, remainder


def gcd(poly, other):
    while other:
        _, remainder = divide(poly, other)
        poly, other = other, remainder
    return [coefficient / poly[-1] for coefficient in poly]


def sturm_chain(squarefree):
    chain = [squarefree, derivative(squarefree)]
    while len(chain[-1]) > 1:
        _, remainder = divide(chain[-2], chain[-1])
        chain.append([-coefficient for coefficient in remainder])
    return chain


def variations(chain, x):
    signs = []
    for poly in chain:
        value = Fraction(0)
        for coefficient in reversed(poly):
            value = value * x + coefficient
        if value:
            signs.append(value > 0)
    return sum(first != second for first, second in zip(signs, signs[1:]))


def sqrt_floor(value):
    return isqrt((value.numerator * GRID**2) // value.denominator)


def energy_bounds(tree):
    polynomial = energy_polynomial(tree)
    lower = upper = 0
    while len(polynomial) > 1:
        repeated = gcd(polynomial, derivative(polynomial))
        squarefree, remainder = divide(polynomial, repeated)
        assert not remainder
        chain = sturm_chain(squarefree)
        start, end = Fraction(0), Fraction(len(tree) ** 2)
        at_start, at_end = variations(chain, start), variations(chain, end)
        assert at_start - at_end == len(squarefree) - 1
        intervals = [(start, end, at_start, at_end)]
        while intervals:
            left, right, at_left, at_right = intervals.pop()
            root_count = at_left - at_right
            if root_count == 0:
                continue
            if root_count == 1 and right - left <= Fraction(1, 10**18):
                lower += 2 * sqrt_floor(left)
                upper += 2 * (sqrt_floor(right) + 1)
                continue
            middle = (left + right) / 2
            at_middle = variations(chain, middle)
            intervals.append((left, middle, at_left, at_middle))
            intervals.append((middle, right, at_middle, at_right))
        # A root of multiplicity m occurs once in each of m squarefree quotients.
        polynomial = repeated
    return lower, upper


def star(order):
    return [list(range(1, order))] + [[0] for _ in range(1, order)]


def path(order):
    return [[v for v in (i - 1, i + 1) if 0 <= v < order] for i in range(order)]


trees = {"()": [[]]}
expected_counts = [2, 3, 6, 11, 23, 47, 106]
for order in range(2, 11):
    next_trees = {}
    for tree in trees.values():
        for root in range(order - 1):
            candidate = attach_leaf(tree, root)
            next_trees[tree_code(candidate)] = candidate
    trees = next_trees
    if order < 4:
        continue
    assert len(trees) == expected_counts[order - 4]
    ranking = sorted((energy_bounds(tree), code) for code, tree in trees.items())
    assert ranking[0][1] == tree_code(star(order))
    if order <= 5:
        second = path(order)
    elif order == 6:
        second = attach_leaf(path(5), 1)
    else:
        second = attach_leaf(star(order - 1), 1)
    assert ranking[1][1] == tree_code(second)
    assert ranking[0][0][1] < ranking[1][0][0]
    if len(ranking) > 2:
        assert ranking[1][0][1] < ranking[2][0][0]
    lo, hi = ranking[1][0]
    print(f"{order}: {len(trees)} trees, unique second energy in [{lo/GRID:.8f}, {hi/GRID:.8f}]")
