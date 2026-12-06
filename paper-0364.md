# 0364 · Perturbation analysis of the Moore-Penrose inverse for a class of bounded operators in Hilbert spaces

Chunyuan Deng、Yimin Wei，*Journal of the Korean Mathematical Society* 47(4)，831–843（2010）。第 843 页列 Chunyuan Deng 署名华南师范大学数学科学学院。 [刊行版](https://koreascience.or.kr/article/JAKO201019657415722.pdf#page=13) · [DOI 10.4134/JKMS.2010.47.4.831](https://doi.org/10.4134/JKMS.2010.47.4.831)

## S · 第 839–840 页，定理 8 的定义域投影差

取 $T=\begin{pmatrix}0&0&0\\0&0&1\end{pmatrix}$、$E=\begin{pmatrix}1&0&0\\0&1/2&0\end{pmatrix}$，记 $\widetilde T=T+E$，以 $\dagger$ 表示 Moore–Penrose 逆。此时 $TT^\dagger=\operatorname{diag}(0,1)$，$T^\dagger T=\operatorname{diag}(0,0,1)$，所以 $\|T^\dagger E\|=1/2<1$ 且 $(I-TT^\dagger)ET^\dagger T=0$。两行正交，直接写出行空间的正交投影得到

$$
\widetilde T^\dagger\widetilde T-T^\dagger T
=1\oplus\begin{pmatrix}1/5&2/5\\2/5&-1/5\end{pmatrix}.
$$

该算子的特征值为 $1,\pm1/\sqrt5$，平方谱范数为 $1$。原公式中 $\kappa=\tfrac12 e_3e_2^*$，两个含 $\kappa$ 的范数均为 $1/5$，于是刊行等式给出 $6/5$。第 840 页将两个支撑子空间正交的非负算子之和的范数写成两个范数的和。这一步应取最大值。 [定理 8](https://koreascience.or.kr/article/JAKO201019657415722.pdf#page=9) · [错误等式所在页](https://koreascience.or.kr/article/JAKO201019657415722.pdf#page=10)

### 修正与重证

按定义域 $\ker T\oplus\operatorname{im}T^*$ 和值域侧 $(\operatorname{im}T)^\perp\oplus\operatorname{im}T$ 分块。原条件给出 $\widetilde T=\begin{pmatrix}D&0\\G&A\end{pmatrix}$，其中 $A=T_1+\delta_1$ 由 Neumann 级数可逆。故 $\operatorname{im}\widetilde T=\operatorname{im}D\oplus\operatorname{im}T$。两值域投影之差是投向 $\operatorname{im}D$ 的正交投影，存在有界广义逆的条件是 $\operatorname{im}D$ 闭。

在该闭值域条件下，按 $\operatorname{im}D^*\oplus\ker D\oplus\operatorname{im}T^*$ 分解定义域。令 $X=A^{-1}G|_{\ker D}$。给定伴随算子 $\widetilde T^*$ 输出的最后一个分量 $y$，其 $\ker D$ 分量必为 $X^*y$，而 $\operatorname{im}D^*$ 分量可由 $D^*$ 的输出任意调整。因此 $\operatorname{im}\widetilde T^*$ 是 $\operatorname{im}D^*$ 与图子空间 $\{(X^*y,y):y\in\operatorname{im}T^*\}$ 的正交直和。

设 $V=[X,I]$ 和 $S=(I+XX^*)^{-1}$。图子空间的正交投影为 $V^*SV$。减去最后一个坐标子空间的正交投影并平方，得到

$$
\begin{pmatrix}X^*SX&0\\0&I-S\end{pmatrix}.
$$

由 $X^*SX=X^*X(I+X^*X)^{-1}$ 和 $I-S=XX^*(I+XX^*)^{-1}$，两个块的范数均为 $\|X\|^2/(1+\|X\|^2)$。另一个直和分量 $\operatorname{im}D^*$ 上的投影差为恒等。因此 $D\ne0$ 时，定理 8 所求平方范数等于 $1$。$D=0$ 时，该值等于 $\|X\|^2/(1+\|X\|^2)$，与原文该分支一致。

## B · 第 837 页，推论 4 的单射对象

取 $T:\mathbb C\to\mathbb C^2$，$Tx=(x,0)$、$Ex=(x/2,0)$，满足值域包含和范数条件。此时 $\widetilde T^\dagger(u,v)=2u/3$，它有非零核。应表述为 $\widetilde T$ 单射且值域闭。事实上 $\widetilde T=T(I+T^\dagger E)$，括号内的因子可逆，因此 $\widetilde T$ 单射并与 $T$ 具有相同的闭值域。 [推论 4](https://koreascience.or.kr/article/JAKO201019657415722.pdf#page=7)

## B · 第 838–839 页，定理 6 的范数界

取标量 $T=2$、$E=1/2$。有 $\|ET^\dagger\|=1/4<1$，稳定扰动条件自动满足。刊行界要求 $\|\widetilde T\|=5/2\le2/3$，左端应为 $\|\widetilde T^\dagger\|=2/5$。

为证明修正界，按前述坐标写 $\widetilde T=\begin{pmatrix}D&F\\G&A\end{pmatrix}$。由 $\|ET^\dagger\|<1$，$A=(I+\delta_1T_1^{-1})T_1$ 可逆。将原稳定扰动条件按块展开，得到 $D=FA^{-1}G$。于是 $\widetilde T=UAV$，其中 $U=\binom{FA^{-1}}{I}$、$V=[A^{-1}G,I]$。$U$ 有闭值域且单射，$V$ 满射，因此 $U^\dagger=(U^*U)^{-1}U^*$、$V^\dagger=V^*(VV^*)^{-1}$。直接验证四个 Penrose 方程得 $\widetilde T^\dagger=V^\dagger A^{-1}U^\dagger$。由于 $U^*U\ge I$、$VV^*\ge I$，两个广义逆的范数至多为 $1$，故所求范数至多为 $\|A^{-1}\|\le\|T^\dagger\|/(1-\|ET^\dagger\|)$。证明开头应使用定理所给的 $\|ET^\dagger\|<1$。 [定理 6 续页](https://koreascience.or.kr/article/JAKO201019657415722.pdf#page=8)

## B · 第 833 页，定理 1 的分块推导

证明开头使用 $(I-TT^\dagger)TT^\dagger=0$ 推出扰动的右上块为零。该等式对任意闭值域 $T$ 恒成立。应改用定理假设 $(I-TT^\dagger)ET^\dagger T=0$，它恰好提取该扰动块。 [定理 1](https://koreascience.or.kr/article/JAKO201019657415722.pdf#page=3) · [复算程序，需 NumPy](verify-0364.py)
