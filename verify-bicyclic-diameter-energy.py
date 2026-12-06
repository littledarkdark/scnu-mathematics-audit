"""Exact energy enclosures for the graphs B_n^s in Yang and Zhou (2008)."""

from argparse import ArgumentParser
from fractions import Fraction


def eigenvalues_above(n, s, numerator, denominator):
    """Count negative pivots of numerator*I - denominator*A."""
    path_order = n - 1
    path_minors = [1, numerator]
    for order in range(2, n):
        path_minors.append(
            numerator * path_minors[order - 1]
            - denominator**2 * path_minors[order - 2]
        )

    # For the path block, adjugate entries factor into the two outside paths
    # and the product of edge factors along the interval between i and j.
    neighbors = range(s, s + 3)
    adjugate_sum = sum(
        denominator ** abs(i - j)
        * path_minors[min(i, j)]
        * path_minors[path_order - 1 - max(i, j)]
        for i in neighbors
        for j in neighbors
    )
    full_minor = numerator * path_minors[-1] - denominator**2 * adjugate_sum
    minors = path_minors + [full_minor]
    # Every leading block is an integer adjacency matrix before the shift.
    # Its eigenvalues cannot be nonintegral rationals.
    assert numerator % denominator and all(minors)
    return sum((left < 0) != (right < 0) for left, right in zip(minors, minors[1:]))


def energy_interval(n, s, bits=34):
    """Enclose 2*sum(max(lambda, 0)) on a rational grid in [0, 3]."""
    grid = 1 << bits
    total_lower = total_upper = 0
    for rank in range(1, n + 1):
        lower, upper = 0, grid
        while upper - lower > 1:
            middle = (lower + upper) // 2
            if eigenvalues_above(n, s, 3 * middle, grid) >= rank:
                lower = middle
            else:
                upper = middle
        total_lower += lower
        total_upper += upper
    # The maximum degree is three and the sum of the eigenvalues is zero.
    return Fraction(6 * total_lower, grid), Fraction(6 * total_upper, grid)


def predicted_position(n):
    if n % 2:
        return 1
    return n // 2 - (3 if n % 4 == 2 else 2)


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--max-order", type=int, default=30)
    parser.add_argument("--bits", type=int, default=42)
    args = parser.parse_args()
    for n in range(6, args.max_order + 1):
        intervals = [energy_interval(n, s, args.bits) for s in range(n // 2 - 1)]
        winner = min(range(len(intervals)), key=lambda s: intervals[s][0])
        assert all(
            intervals[winner][1] < bounds[0]
            for s, bounds in enumerate(intervals)
            if s != winner
        )
        predicted = predicted_position(n)
        if winner != predicted:
            print(f"n={n}: unique minimum at s={winner}, conjectured s={predicted}", flush=True)
        if n == 30:
            assert winner == 10 and predicted == 12
            for s in (winner, predicted):
                lower, upper = intervals[s]
                print(f"B_{n}^{s}: {lower} <= E <= {upper}")
                print(f"  approx endpoints {float(lower):.11f}, {float(upper):.11f}")
    print(f"All positions verified for 6 <= n <= {args.max_order}.")


if __name__ == "__main__":
    main()
