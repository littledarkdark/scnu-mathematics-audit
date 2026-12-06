# 0441 · A Matrix Method To Solve Linear Recurrences with Constant Coefficients

Bolian Liu，*The Fibonacci Quarterly* 30（1992），2–8，DOI 10.1080/00150517.1992.12429378。刊行首页列华南师范大学。 [刊行版](https://www.fq.math.ca/Scanned/30-1/liu.pdf)

## S · 第 6 页，式 (9) 与推论 1、2

主公式声明覆盖递推初值问题，但 $m<k$ 时其核下标为负，强迫和也为空，因而不能返回任意非零初值。推论 1、2 在可以使用矩阵幂的 $m\ge k$ 范围仍有错误。以 $u_{n+2}=u_{n+1}+u_n$、$u_0=u_1=0$ 为例，刊行推论使用递推系数 $\alpha_1=1$ 作为首项系数，给 $u_2=1$，唯一解却恒为零。对应位置应是 $c_1$。

对一般 $u_{n+k}=\sum_{j=0}^{k-1}\alpha_j u_{n+j}+b_n$，定义 $U(z)=\sum_{n\ge0}u_n z^n$、$B(z)=\sum_{n\ge0}b_nz^n$、$D(z)=1-\sum_{j=0}^{k-1}\alpha_j z^{k-j}$。设 $P(z)$ 是 $D(z)\sum_{j=0}^{k-1}c_jz^j$ 截断到次数小于 $k$ 的多项式。逐项乘开，$D(z)U(z)$ 的前 $k$ 项由 $P(z)$ 给出，之后系数由 $b_n$ 给出。因此 $U=(P+z^kB)/D$，用形式幂级数取任意系数即可覆盖初值、齐次项及强迫项，并且无需假定伴随矩阵可逆。

[原记录第 7225 行](audit-19.txt#L25)
