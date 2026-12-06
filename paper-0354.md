# 0354 · The Eigenvalue Perturbation Bound for Arbitrary Matrices

Wen Li、Jian-Xin Chen，*Journal of Computational Mathematics* 24(2)，141–148（2006）。刊行首页列 Wen Li 署名华南师范大学数学科学学院。期刊页面核对卷期，具体公式取自作者公开的刊行副本。 [期刊页面与 DOI](https://www.global-sci.com/JCM/article/view/11751) · [作者公开的刊行副本](https://www.researchgate.net/publication/267300318_THE_EIGENVALUE_PERTURBATION_BOUND_FOR_ARBITRARY_MATRICES_1)

## A · 第 145 页，推论 2.4 的偏差平方

取一阶 $A=[0]$、$E=[2]$、$Q=[1]$。Jordan 块数 $p$、最大 Jordan 块阶 $m$ 和酉分块数都是 $1$。唯一配对的左端为 $|2-0|^2=4$，刊行式 (2.13) 的右端为 $2$。 [推论 2.4](https://www.researchgate.net/publication/267300318_THE_EIGENVALUE_PERTURBATION_BOUND_FOR_ARBITRARY_MATRICES_1#:~:text=Corollary%202.4)

设 $b=\sqrt n\,\|Q^{-1}EQ\|_2$。采用式 (2.10) 的同一排列和分块参数 $\hat s$，正确形式为

$$
|\mu_{\tau(i)}-\lambda_i|
\le \sqrt{n-\hat s+1}(1+\sqrt{n-p})\max\{b,b^{1/m}\}.
$$

因为单项绝对值至多为所有配对偏差的二范数，且 $\|Q^{-1}EQ\|_F\le b$，所以该式直接由 (2.10) 推出。若左端保留平方，则右端也应整体平方。

## B · 第 143 至 144 页，定理 2.1 的范数估计

记 $F=Q^{-1}EQ$、$r=\|F\|_F$、$k=n-p$，并令 $L=T^{-1}FT$、$\Delta_\varepsilon$ 为经过同一对角缩放的 Jordan 非对角部分。式 (2.4) 前的矩阵恒等式给出与正规对角基准的差 $L+\Delta_\varepsilon$，式 (2.6)、(2.7) 及大扰动分支的被估范数中却写成了 $L-\Delta_\varepsilon$。

当 $r>0$，有 $\|L\|_F\le\max\{\varepsilon^{m-1},\varepsilon^{1-m}\}r$ 和 $\|\Delta_\varepsilon\|_F^2=k\varepsilon^2$。内积仅涉及各 Jordan 块的第一条超对角线。该线上两项各引入一个 $\varepsilon$，由 Cauchy–Schwarz 不等式，内积实部不超过 $\varepsilon^2\sqrt k\,r$。于是

$$
\|L+\Delta_\varepsilon\|_F^2\le
\begin{cases}
(1+k+2\sqrt k\,r)\,r^{2/m},&0<r<1,\quad \varepsilon=r^{1/m},\\
r^2+k+2\sqrt k\,r\le r(r+k+2\sqrt k),&r\ge1,\quad\varepsilon=1 .
\end{cases}
$$

对缩放后的扰动矩阵和对角基准应用式 (1.5)，即得式 (2.3)，并在两支中分别以 $(1+\sqrt k)^2r^{2/m}$ 和 $(1+\sqrt k)^2r^2$ 放宽上界，即得式 (2.10)。$r=0$ 时谱完全配对，无需构造以 $\varepsilon=0$ 缩放的奇异矩阵。 [定理 2.1 的证明](https://www.researchgate.net/publication/267300318_THE_EIGENVALUE_PERTURBATION_BOUND_FOR_ARBITRARY_MATRICES_1#:~:text=Theorem%202.1)

## B · 第 146 页，式 (3.9) 前的范数不等式

取 $A=\left(\begin{smallmatrix}1&1\\0&2\end{smallmatrix}\right)$、$E=0$、$U=I$。矩阵 $A$ 具有不同特征值，故可对角化，且 $U$ 是合法的 Schur 基。其严格上三角部分 $\Delta$ 的 Frobenius 范数为 $1$。原估计 $\|U^*EU-\Delta\|_F^2\le n\|E\|_F^2$ 变成 $1\le0$。

设 $X^{-1}AX=\Lambda$，直接对 $\Lambda$ 和 $X^{-1}\widetilde AX$ 应用式 (3.3)。由 $\|\Lambda^{-1}\|_2=\rho(A^{-1})$ 和 $\|X^{-1}EX\|_F\le\kappa(X)\|E\|_F$，得到式 (3.6) 中的第一项。由于 $1\le s(X^{-1}\widetilde AX)\le n$ 且 $\rho(A^{-1})\le\|A^{-1}\|_2$，第一项已经至多等于第二项。定理 3.1 的最小值上界因而成立。 [定理 3.1](https://www.researchgate.net/publication/267300318_THE_EIGENVALUE_PERTURBATION_BOUND_FOR_ARBITRARY_MATRICES_1#:~:text=Theorem%203.1)

## A · 第 147 页，推论 4.2 的圆盘边界断言

按式 (4.3) 的逐行半径，取实对称 $A=\left(\begin{smallmatrix}0&1\\1&0\end{smallmatrix}\right)$。第一盘的中心为 $0$，半径为 $1$，特征值 $1$ 在边界，另一个特征值 $-1$ 与剩余对角元 $a_{22}=0$ 不相等。证明将逐行半径用成了全局 $\|A-D_A\|_F$。即便采用这个全局半径，取上述矩阵与 $[\sqrt2]$ 的直和，第一盘半径为 $\sqrt2$，特征值 $\sqrt2$ 在边界，而剩余特征值 $\{-1,1\}$ 与剩余对角元 $\{0,\sqrt2\}$ 不相同。 [推论 4.2](https://www.researchgate.net/publication/267300318_THE_EIGENVALUE_PERTURBATION_BOUND_FOR_ARBITRARY_MATRICES_1#:~:text=Corollary%204.2)

逐行半径的正确边界结论可直接由谱分解得到。设 $A=U\operatorname{diag}(\lambda)U^*$。正规性给出第 $i$ 行与第 $i$ 列的非对角平方和相等，且

$$
r_i^2=\sum_{j\ne i}|a_{ij}|^2
=\|(A-a_{ii}I)e_i\|_2^2
=\sum_j |U_{ij}|^2\,|\lambda_j-a_{ii}|^2 .
$$

权重非负且总和为 $1$，故每个闭盘包含至少一个特征值。若对应开盘没有特征值，则权重为正的特征值全都在边界。全局半径下，若满足式 (4.4) 的排列恰在第 $i$ 个配对上取得 $|\lambda_{\sigma(i)}-a_{ii}|=\|A-D_A\|_F$，则其余配对偏差都为零，因为该配对已用完式 (4.4) 的平方和上界。 [复算程序](verify-0354.py)
