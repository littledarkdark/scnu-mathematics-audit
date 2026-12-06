# 0353 · A Note on the Hoffman–Wielandt Theorem for Generalized Eigenvalue Problems

Xiao-shan Chen、Wen Li，*Acta Mathematicae Applicatae Sinica, English Series* 25(1)，167–170（2009，2008 年在线）。两位作者署名华南师范大学数学科学学院。下文页码采用作者公开的排版全文，正式卷期由期刊页面核对。 [期刊页面](https://link.springer.com/article/10.1007/s10255-007-7070-1) · [作者公开的排版全文](https://www.researchgate.net/publication/225337497_A_note_on_the_Hoffman-Wielandt_theorem_for_generalized_eigenvalue_problems)

## B · 排版全文第 4 页，式 (10) 的下标

式 (10) 后定义的 $\theta_{ij}$ 在分子第一项使用 $\alpha_j$。展开 $\Lambda K\Gamma^*+\Omega K\Delta^*$ 的第 $(i,j)$ 项，其中 $K=QY^*$，得到的系数应为

$$
\theta_{ij}=
\frac{|\alpha_i\overline{\gamma_j}+\beta_i\overline{\delta_j}|^2}
{(|\alpha_i|^2+|\beta_i|^2)(|\gamma_j|^2+|\delta_j|^2)}.
$$

取 $P=X=Q=I_2$、$Y=\left(\begin{smallmatrix}0&1\\1&0\end{smallmatrix}\right)$，以及 $\Lambda=\Delta=\operatorname{diag}(1,0)$、$\Omega=\Gamma=\operatorname{diag}(0,1)$。本文的两对矩阵铅笔均正规且正则。横向拼接得到 $Z=[A\ B]$、$W=[C\ D]=YZ$，两者行空间相同，因此 $d_F^2(Z,W)=0$。左右 Gram 矩阵均为 $I_2$，式 (10) 中的 Frobenius 范数平方直接计算为 $2$。按刊行下标计算 $\sum_{ij}\theta_{ij}|K_{ij}|^2$ 却得 $1$，使式 (10) 给出 $0\ge1$。改用 $\alpha_i$ 后，两种计算都给出 $2$，交换排列也确实使弦距平方和为零。 [定理 1 与式 (10)](https://www.researchgate.net/publication/225337497_A_note_on_the_Hoffman-Wielandt_theorem_for_generalized_eigenvalue_problems#:~:text=Theorem%201.)

## B · 排版全文第 3 页，引理 2 的幂次

引理 2 证明中的特征值转换用了 $\left(CB_2^{-1/2}C^*\right)^{1/2}$。应对 $CB_2^{-1}C^*$ 开方。取标量 $A_1=1$、$B_2=4$、$C=1$，待转换的特征值为 $1/4$，原指数算得 $1/2$。同段后续以 $A_2$ 或 $B_2$ 出现在两个相邻平方根之间时也应使用逆的一次方。

可直接证明引理的范数结论。若 $A_1\succeq A_2>0$ 与 $B_1\succeq B_2>0$，则 $U=A_1^{-1/2}A_2^{1/2}$ 和 $V=B_2^{1/2}B_1^{-1/2}$ 的谱范数都至多为 $1$。将 $A_1^{-1/2}CB_1^{-1/2}$ 写成 $U(A_2^{-1/2}CB_2^{-1/2})V$，其 Frobenius 范数即不超过中间因子的 Frobenius 范数。 [引理 2](https://www.researchgate.net/publication/225337497_A_note_on_the_Hoffman-Wielandt_theorem_for_generalized_eigenvalue_problems#:~:text=Lemma%202.)

## 定理 1 的独立证明

记 $Z_0=[\Lambda Q\ \Omega Q]$、$W_0=[\Gamma Y\ \Delta Y]$。乘左侧可逆因子 $P,X$ 保持行空间。令 $G_Z=Z_0Z_0^*$、$G_W=W_0W_0^*$。定义 $R_Z,R_W$ 为对角矩阵，各自的对角元为 $(|\alpha_i|^2+|\beta_i|^2)^{1/2}$ 和 $(|\gamma_j|^2+|\delta_j|^2)^{1/2}$。正则性保证二者可逆。由行空间的正交投影公式，

$$
n-d_F^2=\|G_Z^{-1/2}Z_0W_0^*G_W^{-1/2}\|_F^2 .
$$

设 $H=R_Z^{-1}Z_0W_0^*R_W^{-1}$。$QQ^*\succeq\|Q^{-1}\|_2^{-2}I$ 给出 $G_Z\succeq\|Q^{-1}\|_2^{-2}R_Z^2$，从而 $\|G_Z^{-1/2}R_Z\|_2\le\|Q^{-1}\|_2$。对 $W$ 同理。于是

$$
n-d_F^2\le \|Q^{-1}\|_2^2\|Y^{-1}\|_2^2\|H\|_F^2,\qquad
\|H\|_F^2=\sum_{i,j}\theta_{ij}|K_{ij}|^2 .
$$

按上述修正定义，$\theta_{ij}=1-\rho_{ij}^2$，其中 $\rho_{ij}$ 为两个广义特征值的弦距。矩阵 $S=(|K_{ij}|^2/\|K\|_2^2)$ 的行和、列和都至多为 $1$。若行、列赤字向量为 $r,c$，共同总量为 $t>0$，则加上 $rc^\top/t$ 即得双随机矩阵，若 $t=0$ 则原矩阵已经双随机。因为 $\theta_{ij}\ge0$，补项不会减少与 $\theta$ 的加权和。将所得双随机矩阵按 Birkhoff 定理写成排列矩阵的凸组合，至少有一个排列 $\tau$ 满足 $\sum_i\theta_{i,\tau(i)}\ge\sum_{i,j}\theta_{ij}S_{ij}$。结合以上估计得到

$$
\sum_i\rho_{i,\tau(i)}^2\le
n-\frac{n-d_F^2}{\|Q^{-1}\|_2^2\|Y^{-1}\|_2^2\|QY^*\|_2^2}.
$$

最后由 $\|QY^*\|_2\le\|Q\|_2\|Y\|_2$ 得原定理 (7)。两个反例均已精确复算。 [复算程序](verify-0353.py)
