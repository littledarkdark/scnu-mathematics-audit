from fractions import Fraction as Q


def rayleigh_data(eigenvalues, weights):
    assert sum(weights) == 1
    h = sum(value * weight for value, weight in zip(eigenvalues, weights))
    residual_squared = sum(weight * (value - h)**2 for value, weight in zip(eigenvalues, weights))
    gap = min(abs(value - h) for value in eigenvalues[1:])
    assert gap > 0
    return h, residual_squared, gap, 1 - weights[0]


h, squared, gap, sine_squared = rayleigh_data((0, 1), (Q(3, 4), Q(1, 4)))
assert (h, squared, gap, sine_squared) == (Q(1, 4), Q(3, 16), Q(3, 4), Q(1, 4))
printed_27 = sine_squared * squared / gap**2
projected_bound = (1 - sine_squared) * squared / gap**2
assert printed_27 == Q(1, 12) < sine_squared == projected_bound

# Translation by I makes diag(0,-1,1) positive semidefinite without
# changing the residual, distances to the Rayleigh quotient, or angles.
h, squared, gap, sine_squared = rayleigh_data((1, 0, 2), (Q(1, 2), Q(1, 4), Q(1, 4)))
assert (h, squared, gap, sine_squared) == (1, Q(1, 2), 1, Q(1, 2))
assert (1 - sine_squared) * squared / gap**2 == Q(1, 4) < sine_squared
assert squared / (gap**2 + squared) == Q(1, 3) < sine_squared
assert squared / gap**2 == sine_squared

h, squared, gap, sine_squared = rayleigh_data((1, 0), (Q(9, 25), Q(16, 25)))
residual = Q(12, 25)
assert residual**2 == squared
assert 1 - h == Q(16, 25) > residual / Q(4, 5) == Q(3, 5)
assert residual / Q(3, 5) == Q(4, 5)
assert sine_squared <= squared / (gap**2 + squared)  # Non-target spectrum lies on one side.

print("Equation (2.7): squared sine 1/4, printed upper bound 1/12")
print("Remark 2.2: squared sine 1/2, printed upper bounds 1/4 and 1/3")
print("Equation (3.6): eigenvalue error 16/25, printed upper bound 15/25")
