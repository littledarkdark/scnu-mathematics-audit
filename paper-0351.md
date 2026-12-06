# 0351 · Some new two-sided bounds for determinants of diagonally dominant matrices

Wen Li、Yanmei Chen，*Journal of Inequalities and Applications* 2012，61。刊行首页列 Wen Li 署名华南师范大学数学科学学院。 [期刊页面](https://link.springer.com/article/10.1186/1029-242X-2012-61) · [刊行 PDF](https://link.springer.com/content/pdf/10.1186/1029-242X-2012-61.pdf)

## S · 第 7 至 8 页，引理 3.1 与定理 3.2 的行列式下界

取

$$
A=\begin{pmatrix}
1&0&-1/2\\
-1/5&1&0\\
-1/5&-7/10&1
\end{pmatrix}.
$$

它是单位对角的严格行对角占优 Z 矩阵。写成 $A=I-B$ 后，$B\ge0$ 且 $\|B\|_\infty=9/10$，所以 $A$ 是非奇异 M 矩阵，满足引理 3.1 和定理 3.2 的假设。刊行预处理在此例为恒等变换。第一步取右下主块 $C=\left(\begin{smallmatrix}1&0\\-7/10&1\end{smallmatrix}\right)$ 和首列下方 $y=(-1/5,-1/5)^\top$，则 $C^{-1}y=(-1/5,-17/50)^\top$。其无穷范数为 $17/50$，大于式 (3.6) 给出的 $1/5$。 [第 7 页，式 (3.6) 与 (3.8)](https://link.springer.com/content/pdf/10.1186/1029-242X-2012-61.pdf#page=7)

Schur 补给出 $\det A=1-(1/2)(17/50)=83/100$。式 (3.8) 的第一因子为 $9/10$，第二因子为 $1$，因此原下界比真实行列式大。式 (3.9) 中 $k=n$ 的因子使用了越界下标。即使将末因子自然补为 $|a_{nn}|=1$，下界仍是同一个 $9/10$。式 (1.2) 的刊行表达式在此也给出 $9/10$，因此注 3.1 对两式下界的比较无法建立有效的下界。式 (3.9) 的上界中，消去项里的 $a_{k+1,k}$ 也缺少绝对值，与式 (3.8) 的相应项不一致。 [第 8 页，定理 3.2 与注 3.1](https://link.springer.com/content/pdf/10.1186/1029-242X-2012-61.pdf#page=8)

## 在原假设下成立的上下界

令 $d_k=a_{kk}$、$u_k=\sum_{j>k}|a_{kj}|$。对每个 $k<n$，定义

$$
a_k=|a_{k,k+1}|,\qquad b_k=d_k-\frac{a_k|a_{k+1,k}|}{d_{k+1}},
\qquad v_k=u_k-a_k+\frac{a_k u_{k+1}}{d_{k+1}},
$$

$$
\mu_k=\max_{s>k}\frac{|a_{sk}|}{d_s-\sum_{j>k,\ j\ne s}|a_{sj}|}.
$$

严格占优保证 $0\le\mu_k<1$。在由指标 $k,\ldots,n$ 组成的后缀主块中，将第 $k$ 行加上第 $k+1$ 行的 $a_k/d_{k+1}$ 倍。该操作保持行列式，消去相邻上对角元，所得首行的对角元为 $b_k$，右侧非对角元的绝对值之和为 $v_k$。后缀主块的行和为正，所以操作后仍有 $b_k-v_k>0$。

取 $C$ 为指标 $k+1,\ldots,n$ 的主块，令 $y=-A[k+1:n,k]\ge0$，并用 $w\ge0$ 表示操作后首行右侧元素的相反数。从 $\mu_k$ 的定义得 $0\le y\le\mu_k C\mathbf 1$。因 $C^{-1}\ge0$，有 $0\le C^{-1}y\le\mu_k\mathbf 1$。故后缀主块关于 $C$ 的标量 Schur 补 $b_k-w^\top C^{-1}y$ 介于 $b_k-\mu_k v_k$ 与 $b_k$ 之间。逐步相乘得

$$
d_n\prod_{k<n}(b_k-\mu_k v_k)\ \le\ \det A\ \le\ d_n\prod_{k<n}b_k .
$$

$n=1$ 时使用空乘积。此下界的各因子至少为经典式 (1.1) 对应的 $d_k-u_k$，因为 $b_k-v_k=d_k-u_k+a_k(1-(|a_{k+1,k}|+u_{k+1})/d_{k+1})$，最后一项非负。所列反例的修正界为 $[2/3,1]$。复算程序另对 2,000 个单位对角或正行缩放的严格行对角占优三阶 M 矩阵，分别用 Leibniz 公式和精确有理数核对修订界。 [复算程序](verify-0351.py)
