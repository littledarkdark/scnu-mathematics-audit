from fractions import Fraction as Q


def step(point, omega1, omega2, q):
    # Equation (4) for A=((2,-1),(-1,2)), M=2I and N=M-A.
    return tuple(
        (omega1 * point[1 - i] + (omega2 - 2 * omega1) * abs(point[i])
         + omega1 * abs(point[1 - i]) - q) / (omega2 + 2 * omega1)
        for i in range(2)
    )


start = (Q(88, 29), -Q(11, 29))
for omega1, omega2, q in (
    (Q(2), Q(3, 2), -Q(11, 2)),
    (Q(1), Q(3, 4), -Q(11, 4)),
):
    other = step(start, omega1, omega2, q)
    assert other == start[::-1]
    assert step(other, omega1, omega2, q) == start
    z = tuple(omega1 * (abs(t) + t) for t in start)
    assert z == (2 * omega1 * start[0], 0)
    # Since A*e=e, z=-q*e solves the complementarity problem with zero residual.
    assert -q > 0 and 2 * (-q) - (-q) + q == 0
    print(f"omega1={omega1}, omega2={omega2}: z alternates between {z} and {z[::-1]}")

assert 1 < Q(3, 2) < 2  # Printed and corrected thresholds in Corollary 9.
assert -1 < Q(3, 4) < 1  # Printed and corrected thresholds in Remark 8.
assert (1 + abs(1 - 2) + 1) / Q(1 + 2) == 1  # The row ratio at the boundary in (9).


def remark10(omega):
    denominator = 4 * (1 + omega)
    diagonal = (2 * omega + abs(4 - 2 * omega)) / denominator
    off_diagonal = 2 * omega / denominator
    return diagonal, off_diagonal


assert remark10(Q(1)) == (Q(1, 2), Q(1, 4))
assert remark10(Q(2)) == (Q(1, 3), Q(1, 3))
assert remark10(Q(3)) == (Q(1, 2), Q(3, 8))
print("Remark 10: corrected upper-right entry at omega=2 is 1/3; spectral radius stays 1/3")
