from fractions import Fraction as Q


hadamard_signs = ((1, 1), (1, -1))
# Q is the sign matrix divided by sqrt(2), so QQ*=I exactly.
gram = tuple(tuple(Q(sum(a * b for a, b in zip(x, y)), 2)
                   for y in hadamard_signs) for x in hadamard_signs)
assert gram == ((1, 0), (0, 1))
weights = ((Q(1, 2), Q(1, 2)), (Q(1, 2), Q(1, 2)))
assert all(sum(row) == 1 for row in weights)
assert all(sum(col) == 1 for col in zip(*weights))
assert min(sum(value**2 for value in row) for row in weights) == Q(1, 2)
assert min(sum(row) for row in weights) == 1

# Q=diag(2,1), Y=diag(1,2); QY*=2I.
q, y = (2, 1), (1, 2)
a = (1 / Q(min(q)))**2 * (1 / Q(min(y)))**2
b = max(q_i * y_i for q_i, y_i in zip(q, y))**2
old_constant = Q(max(q), min(q))**2 * Q(max(y), min(y))**2
assert a * b == 4 < old_constant == 16

# The two homogeneous eigenvalue lists are {(1,0),(0,1)} and
# {(3/5,4/5),(0,1)}. Their normalized row-space product is diag(3/5,1).
first = ((1, 0), (0, 1))
second = ((Q(3, 5), Q(4, 5)), (0, 1))
chordal = tuple(tuple((x * v - z * u)**2 for u, v in second) for x, z in first)
h_squared = max(max(min(row) for row in chordal), max(min(col) for col in zip(*chordal)))
one_minus_ds_squared = Q(3, 5)**2
assert h_squared == Q(16, 25)
assert h_squared <= 1 - one_minus_ds_squared / (a * b) == Q(91, 100)
assert 1 - one_minus_ds_squared / old_constant == Q(391, 400)

print("Equation (3.16): printed 1 <= 1/2 fails; linear weights give 1 <= 1.")
print(f"Constants in the example: product-norm denominator {a * b}, original {old_constant}.")
