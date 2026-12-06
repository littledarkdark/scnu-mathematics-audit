"""Exact coefficient and energy checks for the (3,q)-bipartition audit."""

from fractions import Fraction


def gram_coefficients(columns):
    gram = [[sum(column[i] * column[j] for column in columns)
             for j in range(3)] for i in range(3)]
    (a, b, c), (_, d, e), (_, _, f) = gram
    return a + d + f, a*d + a*f + d*f - b*b - c*c - e*e, a*(d*f-e*e) - b*(b*f-c*e) + c*(b*e-c*d)


def check_classification(max_q):
    doubled = [(1, 1, 0), (1, 0, 1), (0, 1, 1)]
    singleton = [(1, 0, 0), (0, 1, 0), (0, 0, 1)]
    patterns = [([(1, 1, 1), doubled[0]], 2), (doubled, 3), ([doubled[0]] * 2 + [doubled[1]], 3)]
    graphs = 0
    for q in range(3, max_q + 1):
        for kind, (core, length) in enumerate(patterns):
            for a in range(q - length + 1):
                for b in range(q - length - a + 1):
                    c = q - length - a - b
                    columns = core + [(row) for row, count in zip(singleton, (a, b, c)) for _ in range(count)]
                    trace, second, third = gram_coefficients(columns)
                    assert trace == q + 3
                    if (kind == 0 and a + b == 0) or (kind == 2 and q == 3):
                        assert (second, third) == (4*q - 6, 0)
                    elif kind == 0 and c == 0 and a*b == 0:
                        assert (second, third) == (3*q - 4, q - 2)
                    else:
                        assert second > 3*q - 4 and third >= q - 2
                    graphs += 1
    return graphs


def evaluate(polynomial, x):
    value = 0
    for coefficient in polynomial:
        value = value * x + coefficient
    return value


def check_energy(q, graph, lower_endpoints, expected_rounding):
    polynomial = [1, 0, -(q + 3), 0, 3*q - 4, 0, -(q - 2)] if graph == 'B' else [1, 0, -(q + 3), 0, 4*q - 6]
    unit = 10**6
    intervals = []
    for endpoint in lower_endpoints:
        low = Fraction(endpoint, unit)
        upper = low if evaluate(polynomial, low) == 0 else low + Fraction(1, unit)
        assert low > 0 and (low == upper or evaluate(polynomial, low) * evaluate(polynomial, upper) < 0)
        intervals.append((low, upper))
    assert 2*len(intervals) == len(polynomial) - 1
    assert all(left[1] < right[0] for left, right in zip(intervals, intervals[1:]))
    energy_low = 2*sum(low for low, _ in intervals)
    energy_high = 2*sum(high for _, high in intervals)
    assert Fraction(2*expected_rounding - 1, 2000) < energy_low <= energy_high < Fraction(2*expected_rounding + 1, 2000)
    print(f'{graph}(3,{q}): [{energy_low * unit}, {energy_high * unit}] / {unit}')


if __name__ == '__main__':
    assert check_classification(40) == 30419
    print('Checked 30419 Gram matrices for 3 <= q <= 40.')
    check_energy(3, 'B', [554958, 801937, 2246979], 7208)
    check_energy(3, 'H', [1126032, 2175327], 6603)
    check_energy(4, 'B', [595187, 1000000, 2376078], 7943)
    check_energy(4, 'H', [1414213, 2236067], 7301)
