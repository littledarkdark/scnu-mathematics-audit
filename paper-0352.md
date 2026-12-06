# 0352 · A general modulus-based matrix splitting method for linear complementarity problems of H-matrices

Wen Li，*Applied Mathematics Letters* 26(12)，1159–1164（2013）。刊行首页列作者署名华南师范大学数学科学学院。 [期刊 DOI](https://doi.org/10.1016/j.aml.2013.06.015) · [刊行 PDF](https://www.sciencedirect.com/science/article/pii/S089396591300205X/pdf#page=1)

## S · 第 1163 页，推论 9 与注 8 的收敛界

取

$$
A=\begin{pmatrix}2&-1\\-1&2\end{pmatrix},\qquad M=2I,\qquad N=M-A.
$$

$A$ 是严格行对角占优的非奇异 M 矩阵，$A=M-N$ 同时是 M 分裂和 H 相容分裂。令 $\Omega_1=2I$、$\Omega_2=(3/2)I$、$q=-(11/2)\mathbf 1$，并用 $M_{\Omega_1}=M\Omega_1$、$N_{\Omega_1}=N\Omega_1$。每个 $\Omega_2$ 对角元 $3/2$ 都大于推论 9 要求的非对角行和 $1$。然而刊行式 (4) 的迭代分量为

$$
F_i(x)=1-\frac{5}{11}|x_i|+\frac{4}{11}(x_j+|x_j|),\qquad j\ne i .
$$

取 $x^{(0)}=(88/29,-11/29)^\top$，则 $x^{(1)}=(-11/29,88/29)^\top$，再迭代回到 $x^{(0)}$。据方法 2.2，输出 $z$ 在 $(352/29,0)^\top$ 与 $(0,352/29)^\top$ 间交替。原互补问题的唯一解为 $(11/2,11/2)^\top$。 [方法 2.2 与式 (4)](https://www.sciencedirect.com/science/article/pii/S089396591300205X/pdf#page=2) · [第 1163 页推论 9](https://www.sciencedirect.com/science/article/pii/S089396591300205X/pdf#page=5)

注 8 第一条也允许实际二周期。沿用 $A,M,N$，取 $\Omega_1=I$、$\Omega_2=(3/4)I$、$q=-(11/4)\mathbf 1$。$(\langle M\rangle-|N|)\Omega_1=A$ 严格行对角占优，刊行界 $(D_A\Omega_1-\langle M\rangle-|N|)\Omega_1\mathbf 1=-\mathbf 1$，所以参数满足刊行要求。此时式 (4) 两侧同时缩半，映射 $F$ 保持原样，输出在 $(176/29,0)^\top$ 和 $(0,176/29)^\top$ 之间交替。第一组参数也同时满足注 8 对相容分裂给出的第二条界。

## 修正后的充分条件

记 $C=A\Omega_1$、$M_c=M_{\Omega_1}$、$N_c=N_{\Omega_1}$、$\Delta=\langle M_c\rangle-|N_c|$，并令 $K=\Omega_2+\langle M_c\rangle$、$Q=|N_c|+|\Omega_2-C|$。H 分裂保证 $\Delta$ 为非奇异 M 矩阵，其正对角使 $|(M_c)_{ii}|>|(N_c)_{ii}|$。结合 $C_{ii}>0$，推出 $(M_c)_{ii}>0$，所以 $\langle\Omega_2+M_c\rangle=K$。$K$ 为非奇异 M 矩阵，故 $|(\Omega_2+M_c)^{-1}|\le K^{-1}$。

式 (4) 给出逐坐标不等式 $|F(x)-F(\tilde x)|\le K^{-1}Q|x-\tilde x|$。只要一个 $d>0$ 满足 $\Delta d>0$ 和 $(K-Q)d>0$，就有 $K^{-1}Qd<d$，即 $F$ 在以 $d$ 加权的无穷范数下压缩。固定点方程可化为 $A\Omega_1(|x|+x)+q=\Omega_2(|x|-x)$，从而得到互补解。反过来，每个互补解也按刊行变换给出固定点，因此解唯一。

由 $\Delta\le\langle C\rangle$，有 $(\Delta+\langle C\rangle)d>0$。第 $i$ 个坐标满足

$$
[(K-Q)d]_i=[(\Delta+\langle C\rangle)d]_i
-2\max\{C_{ii}-\omega'_i,0\}\,d_i .
$$

因此充分条件是 $\omega'_i>C_{ii}-[(\Delta+\langle C\rangle)d]_i/(2d_i)$。这一较弱界也见 Liu、Wu、Li 的定理 2.1。刊行定理 5 的严格界 $\omega'_i>C_{ii}-(\Delta d)_i/d_i$ 足以推出上述条件。其证明中式 (9) 的中间估计需要保留严格端点，取 $C=\Delta=A$ 如上、$d=\mathbf 1$、$\Omega_2=I$ 时，刊行式 (7) 的行比恰等于 $1$。 [刊行定理 5](https://www.sciencedirect.com/science/article/pii/S089396591300205X/pdf#page=4) · [Liu、Wu、Li（2025），定理 2.1](https://doi.org/10.11948/20240215)

在推论 9 的设置下，分裂相容，$\Delta=\langle C\rangle=A\Omega_1$。取 $d=\Omega_1^{-1}\mathbf 1$，则 $\Delta d=A\mathbf 1>0$，修正界为 $\omega'_i>\omega_i\sum_{j\ne i}|a_{ij}|$。在注 8 第一条的设置下，按刊行定理 5 取 $d=\mathbf 1$，可改用 $\Omega_2\mathbf 1>(D_A-\langle M\rangle+|N|)\Omega_1\mathbf 1$。若分裂相容且 $A\Omega_1$ 严格行对角占优，同样取 $d=\mathbf 1$，得到带列权重的界 $\omega'_i>\sum_{j\ne i}|a_{ij}|\omega_j$。

## B · 注 10 的比较矩阵右上元

注 10 在两个参数区间都将 $T=K^{-1}Q$ 的右上元写成 $2-\omega/(\omega+1)$。按该例的 $A$ 和分裂复算，正确右上元为 $\omega/[2(1+\omega)]$。比较矩阵为上三角，两个区间的对角元保持原式，故最佳参数 $\omega=2$ 和最小谱半径 $1/3$ 成立。 [刊行注 10](https://www.sciencedirect.com/science/article/pii/S089396591300205X/pdf#page=5) · [有理数复算](verify-0352.py)
