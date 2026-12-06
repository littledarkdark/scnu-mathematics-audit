from fractions import Fraction as Q
from itertools import permutations


def transpose(matrix):
    return tuple(zip(*matrix))


def product(left, right):
    columns = transpose(right)
    return tuple(tuple(sum(a * b for a, b in zip(row, column))
                       for column in columns) for row in left)


def frobenius_squared(matrix):
    return sum(value**2 for row in matrix for value in row)


alpha, beta = (1, 0), (0, 1)
gamma, delta = (0, 1), (1, 0)
y = ((0, 1), (1, 0))
z = ((1, 0, 0, 0), (0, 0, 0, 1))
w = ((0, 0, 0, 1), (1, 0, 0, 0))
identity = ((1, 0), (0, 1))
assert w == product(y, z)
assert product(z, transpose(z)) == product(w, transpose(w)) == identity
assert product(transpose(z), z) == product(transpose(w), w)
actual = frobenius_squared(product(z, transpose(w)))

printed = corrected = 0
chordal = []
for i in range(2):
    distances = []
    for j in range(2):
        denominator = (alpha[i]**2 + beta[i]**2) * (gamma[j]**2 + delta[j]**2)
        printed += Q((alpha[j] * gamma[j] + beta[i] * delta[j])**2, denominator) * y[i][j]**2
        corrected += Q((alpha[i] * gamma[j] + beta[i] * delta[j])**2, denominator) * y[i][j]**2
        distances.append(Q((alpha[i] * delta[j] - beta[i] * gamma[j])**2, denominator))
    chordal.append(distances)

assert (actual, printed, corrected) == (2, 1, 2)
assert min(sum(chordal[i][j] for i, j in enumerate(order)) for order in permutations(range(2))) == 0

# In the transfer of eigenvalues in Lemma 2, A1=1, B2=4 and C=1.
left = Q(1, 2)**2
printed_right = Q(1, 2)
corrected_right = Q(1, 4)
assert left != printed_right and left == corrected_right
print(f"Frobenius norm squared: {actual}; printed expansion: {printed}; corrected expansion: {corrected}")
print(f"Lemma 2 eigenvalue: {left}; printed transferred eigenvalue: {printed_right}")
