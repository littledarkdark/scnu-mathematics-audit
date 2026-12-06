# 0357 · Relative perturbation bounds for eigenpairs of diagonalizable matrices

Yanmei Chen、Xiaofei Peng、Wen Li，*BIT Numerical Mathematics* 58(3)，599–612（2018）。作者公开的刊行全文列三人署名华南师范大学数学科学学院。 [期刊页面与 DOI](https://link.springer.com/article/10.1007/s10543-018-0701-5) · [作者公开的刊行全文](https://www.researchgate.net/publication/323641616_Relative_perturbation_bounds_for_eigenpairs_of_diagonalizable_matrices)

## S · 定理 2.3 与定理 3.3 的夹角系数

第 602 至 603 页式 (2.1)、(2.5) 和第 606 至 607 页式 (3.3)、(3.10) 将夹角平方乘以 $\eta^2$，其中 $\eta=\|\widetilde Y_2^\dagger\|_2\|X_1^\dagger\|_2$。用第二残差块估计夹角时，正确因子是 $1/\eta^2$。两条定理均允许非酉的对角化矩阵，所选特征向量可以缩放。 [定理 2.3](https://www.researchgate.net/publication/323641616_Relative_perturbation_bounds_for_eigenpairs_of_diagonalizable_matrices#:~:text=Theorem%202.3) · [定理 3.3](https://www.researchgate.net/publication/323641616_Relative_perturbation_bounds_for_eigenpairs_of_diagonalizable_matrices#:~:text=Theorem%203.3)

取

$$
A=\operatorname{diag}(1,2),\quad \widetilde A=\operatorname{diag}(2,1),\quad
X=\operatorname{diag}(1/2,1),\quad
\widetilde X=\begin{pmatrix}0&1\\1&0\end{pmatrix}.
$$

两组特征值排列均为 $(1,2)$。取 $r=1$、$l=k=0$，则 $X_1=e_1/2$、$\widetilde X_1=e_2$、$\widetilde Y_2=e_1$，故 $\eta=2$，子空间夹角正弦为 $1$，唯一选定的特征值配对误差为零。

| 扰动类型 | 参数 | 刊行左端 | 刊行右端 | 修正左端 |
| --- | --- | --- | --- | --- |
| 加法，式 (2.1) | $\Delta A=\operatorname{diag}(1,-1)$，$\delta_{12}=1$ | $4$ | $1/4$ | $1/4$ |
| 乘法，式 (3.3) | $D_1=I,\ D_2=\operatorname{diag}(2,1/2)$，$\rho_{12}=1/\sqrt5$ | $4/5$ | $1/16$ | $1/20$ |

将 $X_1$ 乘以非零标量 $c$ 时，夹角保持不变，$\eta$ 按 $1/|c|$ 缩放，两条界中的右端均按 $|c|^2$ 缩放。采用 $1/\eta^2$ 后，夹角项也按 $|c|^2$ 缩放。

## 保留原假设的修正证明

令 $B_1=\widetilde Y_1^*X_1$、$B_2=\widetilde Y_2^*X_1$，其中 $\widetilde X^{-1}=[\widetilde Y_1\ \widetilde Y_2]^*$。由于 $\widetilde Y_2^*\widetilde X_1=0$，且两者列数互补，$\operatorname{span}(\widetilde Y_2)=\operatorname{span}(\widetilde X_1)^\perp$。对 $\widetilde Y_2$ 和 $X_1$ 作薄 QR 分解，得到

$$
\|\sin\Theta(\widetilde X_1,X_1)\|_F\le\eta\|B_2\|_F .
$$

因此由 $\|B_2\|_F^2$ 控制夹角平方时，系数必须取 $1/\eta^2$。

在加法情形，左乘 $\widetilde X^{-1}\widetilde A^{-k}$、右乘 $A^{-l}X_1$，将 $\Delta A=\widetilde A-A$ 表成两个残差块。块内第 $(i,t)$ 个元素为

$$
(\widetilde\lambda_i-\lambda_t)\widetilde\lambda_i^{-k}\lambda_t^{-l}(\widetilde X^{-1}X_1)_{it}.
$$

对补空间所在的第二块，逐项绝对值以 $\delta_{12}^{(l,k)}$ 控制，平方和至少为 $(\delta_{12}^{(l,k)})^2\|B_2\|_F^2$。对配对特征值所在的第一块，用引理 2.2 选排列，使原式的配对代价乘 $\sigma_{\min}(B_1)^2$ 至多等于该块的平方和。由两块平方和相加，得修正的式 (2.1)。

在乘法情形，令

$$
E=\widetilde X^{-1}\widetilde A^{-k}(I-D_2^{-1})A^{-l}X_1,\qquad
F=\widetilde X^{-1}\widetilde A^{-k}(D_1^*-I)A^{-l}X_1 .
$$

由于 $\widetilde A-A=\widetilde A(I-D_2^{-1})+(D_1^*-I)A$，同一个按元素残差是 $\widetilde\lambda_i E_{it}+\lambda_t F_{it}$。其模平方除以 $|\widetilde\lambda_i|^2+|\lambda_t|^2$ 后，由 Cauchy–Schwarz 不等式至多为 $|E_{it}|^2+|F_{it}|^2$。对第二块利用原定义的间隙 $\rho_{12}^{(l,k)}$ 逐项取下界，对第一块用引理 3.2 匹配，再相加即得修正的式 (3.3)。

两条修正式保留原特征值项及右端。当 $r=n$ 时直接省略补空间夹角项。酉基的专门公式有 $\eta=1$，其系数保持原样。第 4 节的数值实验未复算。 [有理数复算](verify-0357.py)
