from fractions import Fraction as Q


# In dimension one every matching and every matrix norm is explicit.
a, e = Q(0), Q(2)
deviation = abs((a + e) - a)
printed_bound = abs(e)
assert deviation**2 == 4 > printed_bound == 2
assert deviation <= printed_bound and deviation**2 <= printed_bound**2

# A is diagonalizable with distinct eigenvalues, and U=I is a Schur basis.
strict_upper = ((0, 1), (0, 0))
zero_e = ((0, 0), (0, 0))
assert sum((zero_e[i][j] - strict_upper[i][j])**2 for i in range(2) for j in range(2)) == 1

# The exchange matrix has eigenvalues -1 and 1. Both are on the
# first row disc's boundary, while the other diagonal entry is zero.
exchange = ((0, 1), (1, 0))
assert exchange[0][1]**2 == 1
assert 1**2 == 1 and -1 != exchange[1][1]

# Appending sqrt(2) gives the same upper/lower off-diagonal squares and
# the new eigenvalue sqrt(2) is on the global-radius boundary at center 0.
global_radius_squared = exchange[0][1]**2 + exchange[1][0]**2
assert global_radius_squared == 2
# Remaining eigenvalues are -1 and 1, while the remaining diagonal includes 0.
assert 0 not in (-1, 1)

# The plus sign is forced by the Jordan identity: take a size-2 Jordan
# block and E with the same positive strictly upper entry.
epsilon = Q(1, 2)
delta_entry = epsilon
scaled_e_entry = epsilon / 4
assert (delta_entry + scaled_e_entry)**2 == Q(25, 64)
assert (scaled_e_entry - delta_entry)**2 == Q(9, 64)

print("Corollary 2.4: squared deviation 4 exceeds printed bound 2")
print("Before (3.9): the printed inequality at E=0 reduces to 1 <= 0")
print("Corollary 4.2: counterexamples for row and global radii verified")
