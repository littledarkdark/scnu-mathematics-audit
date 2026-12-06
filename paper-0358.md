# 0358 · On perturbation bounds of generalized eigenvalues for diagonalizable pairs

Xiao Shan Chen，*Numerische Mathematik* 107(1)，79–86（2007）。作者公开的刊行排版全文首页列作者署名华南师范大学数学科学学院。 [期刊页面与 DOI](https://link.springer.com/article/10.1007/s00211-007-0082-1) · [作者公开的刊行全文](https://www.researchgate.net/publication/226405342_On_perturbation_bounds_of_generalized_eigenvalues_for_diagonalizable_pairs)

## B · 第 86 页，式 (3.16) 的双随机权重

式 (3.8) 的逐项上界与双随机权重 $m_{ij}$ 成正比，定理 3.2 的证明在式 (3.16) 把它写成 $|m_{ij}|^2$。取

$$
Q=\tfrac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix},\qquad
Y=P=X=I_2,\qquad \Lambda=\Gamma=I_2,\quad \Omega=\Delta=0 .
$$

按式 (1.4) 构造的两对矩阵铅笔正规且正则。此时 $K=QY^*=Q$，各 $\theta_{ij}=1$，式 (3.15) 的 $R=Q$，于是 $\lambda_{\min}(RR^*)=1$。式 (3.8) 要求每个 $m_{ij}\ge1/2$，由行和为 $1$ 得四个权重都等于 $1/2$。按原式平方后，每行权重和为 $1/2$，故式 (3.16) 给出 $1\le1/2$。将平方权重改为 $m_{ij}$ 后得到 $1\le1$。 [刊行式 (3.16)](https://www.researchgate.net/publication/226405342_On_perturbation_bounds_of_generalized_eigenvalues_for_diagonalizable_pairs#:~:text=By%20(3.8)%2C%20we%20obtain)

## 用同一归一化重证式 (3.11) 与式 (3.1)

置 $Z_0=[\Lambda Q\ \Omega Q]$、$W_0=[\Gamma Y\ \Delta Y]$，以 $G_Z,G_W$ 记两者的行 Gram 矩阵。以 $D_Z,D_W$ 记齐次特征值向量的欧氏范数所成的正对角矩阵。令

$$
C_0=G_Z^{-1/2}Z_0W_0^*G_W^{-1/2},\qquad
H=D_Z^{-1}Z_0W_0^*D_W^{-1}.
$$

两组正交归一的行基之交叉矩阵是 $C_0$，故 $\sigma_{\min}(C_0)^2=1-d_s^2$。这里 $d_s$ 是原文行空间投影之间的谱范数距离，等于最大主角的正弦。原文行列式距离的定义也给出 $|\det C_0|^2=1-d_L^2$。

记 $a=\|Q^{-1}\|_2^2\|Y^{-1}\|_2^2$、$b=\|QY^*\|_2^2$。由 $G_Z\succeq\|Q^{-1}\|_2^{-2}D_Z^2$ 和对应的 $G_W$ 界，有 $C_0=LHN$，其中 $L=G_Z^{-1/2}D_Z$、$N=D_WG_W^{-1/2}$，且 $\|L\|_2^2\|N\|_2^2\le a$。逐项展开 $H_{ij}=\phi_{ij}K_{ij}$，其中 $\theta_{ij}=|\phi_{ij}|^2=1-\rho_{ij}^2$，$\rho_{ij}$ 为两个齐次特征值的弦距。

**谱范数距离。** 由 $\sigma_{\min}(LHN)\le\|L\|_2\|N\|_2\sigma_{\min}(H)$，得 $\sigma_{\min}(C_0)^2\le a\sigma_{\min}(H)^2$。若 $H$ 奇异，两边均为零。若 $H$ 可逆，可用 $H$ 的最小右奇异向量 $v$，在 $N^{-1}v/\|N^{-1}v\|_2$ 处估计最小奇异值。另一方面，$\sigma_{\min}(H)^2$ 同时不超过 $HH^*$ 的最小对角元与 $H^*H$ 的最小对角元。$K$ 的每行、每列平方和至多为 $b$，所以

$$
\sigma_{\min}(H)^2\le b\min\{\min_i\max_j\theta_{ij},\ \min_j\max_i\theta_{ij}\}.
$$

令 $h^2$ 为两方向的最大最近弦距平方，即 $\max\{\max_i\min_j\rho_{ij}^2,\max_j\min_i\rho_{ij}^2\}$，便有 $h^2\le 1-(1-d_s^2)/(ab)$。

**行列式距离。** 由 $C_0=LHN$、Hadamard 不等式与算术几何平均不等式，$|\det C_0|^{2/n}\le a|\det H|^{2/n}\le a\|H\|_F^2/n$。矩阵 $(|K_{ij}|^2/b)$ 的行列和至多为 $1$。若行、列亏量分别为 $r,c$，共同总量为 $t>0$，加上 $rc^\top/t$ 即得双随机矩阵。若 $t=0$ 则无需补项。由于 $\theta_{ij}\ge0$，按 Birkhoff 分解可选一个排列 $\tau$ 使 $\sum_i\theta_{i,\tau(i)}\ge\|H\|_F^2/b$。故

$$
\sum_i\rho_{i,\tau(i)}^2\le n\left[1-\frac{(1-d_L^2)^{1/n}}{ab}\right].
$$

因为 $ab\le\kappa(Q)^2\kappa(Y)^2$，两条界均推出刊行定理的结论。对 $Q=\operatorname{diag}(2,1)$、$Y=\operatorname{diag}(1,2)$，分母可从原来的 $16$ 减至 $4$。复算程序核验了这个分母及式 (3.16) 的反例。 [复算程序](verify-0358.py)
