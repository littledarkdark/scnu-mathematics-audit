"""Reproduce the spectral-moment example and enumerate bipartite matrices."""

from collections import Counter
from itertools import product


def transpose(matrix):
    return tuple(zip(*matrix))


def multiply(left, right):
    return tuple(
        tuple(sum(a * b for a, b in zip(row, col)) for col in zip(*right))
        for row in left
    )


def rank(matrix):
    rows = [list(row) for row in matrix]
    pivot_row = 0
    for column in range(len(rows[0])):
        pivot_index = next((i for i in range(pivot_row, len(rows)) if rows[i][column]), None)
        if pivot_index is None:
            continue
        rows[pivot_row], rows[pivot_index] = rows[pivot_index], rows[pivot_row]
        pivot = rows[pivot_row]
        for i in range(pivot_row + 1, len(rows)):
            if rows[i][column]:
                coefficient = rows[i][column]
                rows[i] = [pivot[column] * a - coefficient * b for a, b in zip(rows[i], pivot)]
        pivot_row += 1
    return pivot_row


def reduce_matrix(matrix):
    distinct_rows = tuple(dict.fromkeys(matrix))
    return transpose(tuple(dict.fromkeys(transpose(distinct_rows))))


def connected(matrix):
    row_count = len(matrix)
    column_count = len(matrix[0])
    adjacency = [
        [row_count + j for j, edge in enumerate(row) if edge]
        for row in matrix
    ] + [
        [i for i, edge in enumerate(column) if edge]
        for column in transpose(matrix)
    ]
    seen = {0}
    frontier = [0]
    while frontier:
        for neighbor in adjacency[frontier.pop()]:
            if neighbor not in seen:
                seen.add(neighbor)
                frontier.append(neighbor)
    return len(seen) == row_count + column_count


# K2 plus K1,2 has squared positive eigenvalues 1 and 2.
example = ((1, 0, 0), (0, 1, 1))
gram = multiply(example, transpose(example))
assert gram == ((1, 0), (0, 2))
power = gram
for k in range(1, 11):
    assert 2 * sum(power[i][i] for i in range(2)) == 2 * (1 + 2**k)
    power = multiply(power, gram)

# P4 plus an isolated vertex has two positive eigenvalues.
assert rank(((1, 0), (1, 1), (0, 0))) == 2
# C6 has three positive eigenvalues even though only two are distinct.
cycle = ((1, 1, 0), (0, 1, 1), (1, 0, 1))
assert multiply(cycle, transpose(cycle)) == ((2, 1, 1), (1, 2, 1), (1, 1, 2))
assert rank(cycle) == 3

count = 0
shapes = Counter()
for row_count, column_count in product(range(1, 5), repeat=2):
    for entries in product((0, 1), repeat=row_count * column_count):
        count += 1
        matrix = tuple(
            entries[start : start + column_count] for start in range(0, len(entries), column_count)
        )
        if rank(matrix) != 2 or not connected(matrix):
            continue
        reduced = reduce_matrix(matrix)
        if len(reduced) != 2:
            reduced = transpose(reduced)
        columns = set(transpose(reduced))
        assert len(reduced) == 2 and (1, 1) in columns
        assert columns in ({(1, 1), (1, 0)}, {(1, 1), (0, 1)}, {(1, 1), (1, 0), (0, 1)})
        shapes[len(columns)] += 1

assert count == 74954
assert shapes == {2: 484, 3: 924}
print(f"Checked {count} binary matrices: {shapes[2]} connected P4 and {shapes[3]} connected P5 expansions.")
