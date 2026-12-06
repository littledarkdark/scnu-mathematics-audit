# 0367 · On Estrada Index

Bo Zhou，*MATCH Communications in Mathematical and in Computer Chemistry* 60(2)，485–492（2008）。首页列作者署名华南师范大学数学系。 [期刊全文](https://match.pmf.kg.ac.rs/electronic_versions/Match60/n2/match60n2_485-492.pdf#page=1)

## B · 第 487 页，定理 1 证明中的取等条件

证明称

$$
2\sum_{i<j}\exp(\lambda_i+\lambda_j)\ge n(n-1)
$$

取等当且仅当所有特征值相同。取两顶点完全图 $K_2$，其特征值为 $1,-1$。此时和式只有一项，左右两边均为 $2$，而两个特征值不同。 [刊行证明](https://match.pmf.kg.ac.rs/electronic_versions/Match60/n2/match60n2_485-492.pdf#page=3)

## 修正与证明

当 $n=1$ 时，两边均为零。当 $n=2$ 时，由邻接矩阵的迹为零，单个指数项等于 $1$，恒取等。对 $n\ge3$，将全部成对指数项相乘，结果为 $\exp((n-1)\sum_i\lambda_i)=1$，故算术–几何平均给出所需不等式。若取等，所有成对和相同。对任意两个下标 $i,j$，选第三个下标 $\ell$，比较 $\lambda_i+\lambda_\ell$ 与 $\lambda_j+\lambda_\ell$，得 $\lambda_i=\lambda_j$。反向显然成立。

定理 1 的最终取等条件可以用两个差额直接证明。设 $A$ 为邻接矩阵，$M_k=\operatorname{tr}(A^k)$。由指数展开，Estrada 指数的平方减去原下界的平方等于

$$
\left(2\sum_{i<j}\exp(\lambda_i+\lambda_j)-n(n-1)\right)
+\sum_{k>k_0}\frac{2^k M_k}{k!}.
$$

第一项非负。第二项的每一项也非负，因为 $M_k$ 是长度为 $k$ 的闭游走数。若图有边，任取超过 $k_0$ 的偶数 $k$，沿该边来回即可构成闭游走，所以第二项严格为正。若图无边，两个差额均为零。故定理 1 的下界及仅无边图取等的结论成立。

例如对 $K_2$，取 $k_0=2$，平方下界为 $8$，而 $EE(K_2)^2=2+2\cosh(2)>8$。由双曲余弦级数保留前三项即可严格验证最后的不等式。 [复算程序，仅用 Python 标准库](verify-0367.py)
