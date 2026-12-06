from fractions import Fraction as Q


# All matrices are real. A=diag(1,2), A_tilde=diag(2,1).
a = (Q(1), Q(2))
tilde_a = (Q(2), Q(1))
d2 = (Q(2), Q(1, 2))
assert tuple(left * right for left, right in zip(a, d2)) == tilde_a


def check_scale(scale):
    # X1=scale*e1, tilde_X1=e2, tilde_Y2=e1; X_tilde^{-1} swaps coordinates.
    eta_squared = 1 / scale**2
    sine_squared = 1
    lambda1 = a[0]
    tilde_lambda1, tilde_lambda2 = tilde_a[::-1]
    assert lambda1 == tilde_lambda1
    gap_squared = (lambda1 - tilde_lambda2)**2
    relative_gap_squared = gap_squared / (lambda1**2 + tilde_lambda2**2)
    addition_rhs = ((tilde_a[0] - a[0]) * scale)**2
    multiplication_rhs = ((1 - 1 / d2[0]) * scale)**2
    addition_printed = gap_squared * eta_squared * sine_squared
    multiplication_printed = relative_gap_squared * eta_squared * sine_squared
    addition_corrected = gap_squared * sine_squared / eta_squared
    multiplication_corrected = relative_gap_squared * sine_squared / eta_squared
    assert addition_corrected == addition_rhs
    assert multiplication_corrected <= multiplication_rhs
    return addition_printed, addition_rhs, multiplication_printed, multiplication_rhs


assert check_scale(Q(1, 2)) == (4, Q(1, 4), Q(4, 5), Q(1, 16))
assert check_scale(Q(1, 4)) == (16, Q(1, 16), Q(16, 5), Q(1, 64))
assert check_scale(Q(1)) == (1, 1, Q(1, 5), Q(1, 4))
print("Additive: printed 4 <= 1/4 fails; corrected bound attains equality.")
print("Multiplicative: printed 4/5 <= 1/16 fails; corrected left side is 1/20.")
