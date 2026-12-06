from fractions import Fraction as Q


def gamma_penalty(t, gamma):
    return (1 + gamma) * t / (gamma + t)


# For the tube (1, 1), the two-point DFT gives (2, 0).
fourier = (1 + 1, 1 - 1)
assert tuple(int(bool(value)) for value in fourier) == (1, 0)
for gamma in (Q(1), Q(1, 10), Q(1, 100)):
    assert sum(gamma_penalty(abs(value), gamma) for value in fourier) / 2 == (1 + gamma) / (2 + gamma)


s, fixed_point = Q(107, 50), Q(3, 2)


def objective(t):
    return (t - s)**2 / 2 + 2 * gamma_penalty(t, Q(1))


def fixed_point_map(t):
    return max(0, s - 4 / (1 + t)**2)


assert (s + Q(1, 2))**2 < 8  # 2*sqrt(2) - 1/2 - s is positive.
assert fixed_point_map(fixed_point) == fixed_point
assert objective(fixed_point) - objective(0) == Q(63, 200)
assert 8 / (1 + fixed_point)**3 == Q(64, 125)
assert fixed_point <= fixed_point_map(s) <= s
assert fixed_point < fixed_point_map(Q(2)) < Q(2)


def soft_threshold(value, threshold):
    return (1 if value >= 0 else -1) * max(0, abs(value) - threshold)


lam, beta = Q(1, 20000), Q(1, 10000)
observed, sparse, multiplier = 1, Q(0), Q(0)
steps = []
for _ in range(3):
    center = observed - sparse - multiplier / beta
    assert abs(center) <= 1 and beta * abs(center) <= Q(1, 10000)
    # These bounds also certify the global minimum at zero.
    assert max(0, abs(center) - 2 / (beta * (1 + abs(center))**2)) == 0
    low_rank = 0
    sparse = soft_threshold(observed - low_rank + multiplier / beta, lam / beta)
    multiplier += beta * (observed - low_rank - sparse)
    steps.append((low_rank, sparse, multiplier))
    beta = min(beta * Q(6, 5), 10**10)

assert steps == [(0, Q(1, 2), lam), (0, 1, lam), (0, 1, lam)]
assert steps[-1][2] != 1
print(f"Nonoptimal fixed point: {fixed_point}; objective gap: {objective(fixed_point) - objective(0)}")
for step, (low_rank, sparse, multiplier) in enumerate(steps, 1):
    print(f"Algorithm 1 step {step}: L={low_rank}, E={sparse}, M={multiplier}")
