from fractions import Fraction as Q


TAU = Q(1, 10)
MATRICES = {"A": (0, Q(15, 4)), "B": (2, 0), "D": (1, 2)}


def verify(c, w, multipliers, expected_margins):
    assert all(entry > 0 for entry in w)
    samples = [
        (name, label, tuple(label * entry for entry in MATRICES[name]), alpha)
        for name, alpha in multipliers.items()
        for label in (1, -1)
    ]
    assert sum(label * alpha for _, label, _, alpha in samples) == 0
    assert tuple(
        sum(alpha * label * matrix[i] for _, label, matrix, alpha in samples)
        - TAU
        for i in range(2)
    ) == w

    hinge_sum = Q(0)
    support = []
    for name, label, matrix, alpha in samples:
        margin = label * sum(coef * entry for coef, entry in zip(w, matrix))
        assert margin == expected_margins[name]
        assert 0 <= alpha <= c
        if margin < 1:
            assert alpha == c
        if margin > 1:
            assert alpha == 0
        if alpha > 0:
            support.append((name, label))
        hinge_sum += max(0, 1 - margin)

    # Both primal and dual attain this value. The dual spectral constraint
    # holds with Lambda = tau*I, and U=W is positive diagonal.
    half_square = sum(value**2 for value in w) / 2
    primal = half_square + TAU * sum(w) + c * hinge_sum
    dual = sum(alpha for _, _, _, alpha in samples) - half_square
    assert primal == dual
    return set(support), primal


c1, c2 = Q(47, 500), Q(1, 10)
assert c1 < c2
support1, value1 = verify(
    c1, (Q(288, 625), Q(337, 1250)), {"A": 0, "B": c1, "D": Q(231, 2500)},
    {"A": Q(1011, 1000), "B": Q(576, 625), "D": 1},
)
w2 = (Q(7, 15), Q(4, 15))
support2, value2 = verify(
    c2, w2, {"A": Q(1, 225), "B": c2, "D": Q(1, 12)},
    {"A": 1, "B": Q(14, 15), "D": 1},
)
assert support2 - support1 == {("A", 1), ("A", -1)}
sum_d = w2[0] + TAU - 4 * c2
sum_a = (w2[1] + TAU - 2 * sum_d) / MATRICES["A"][1]
assert sum_d == Q(1, 6)
assert sum_a == Q(2, 225)

w_reduced = (Q(12, 25), Q(13, 50))
_, value_reduced = verify(
    c2, w_reduced, {"B": c2, "D": Q(9, 100)},
    {"B": Q(24, 25), "D": 1},
)
omitted_margin = w_reduced[1] * MATRICES["A"][1]
assert omitted_margin == Q(39, 40) < 1

print(f"Exact primal–dual objectives: {value1}, {value2}, {value_reduced}")
print(f"New supports: {sorted(support2 - support1)}")
print(f"Forced sum of A multipliers at C2: {sum_a}")
print(f"Omitted samples' margin in the reduced solve: {omitted_margin}")
