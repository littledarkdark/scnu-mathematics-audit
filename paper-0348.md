# 0348 · A general accelerated modulus-based matrix splitting iteration method for solving linear complementarity problems

Shumi Liu、Hua Zheng、Wen Li，*Calcolo* 53(2)，189–199（2016 年卷期，2015 年在线）。作者公开的出版电子抽印本首页列三人署名华南师范大学数学科学学院。 [期刊 DOI](https://doi.org/10.1007/s10092-015-0143-2) · [出版电子抽印本](https://www.researchgate.net/publication/275220410_A_general_accelerated_modulus-based_matrix_splitting_iteration_method_for_solving_linear_complementarity_problems)

## A · 注 3.2 第一条的特例代换会给出错误的互补解

以下记 $M_j,N_j$ 为 $A\Omega_1$ 的两个分裂中的矩阵。注 3.2 第一条取 $M_2=A$、$N_2=0$ 来还原式 (4)，但分裂关系要求 $M_2=A\Omega_1$。取一维问题 $A=1$、$q=-1$、$\Omega_1=2$、$\Omega_2=3$、$M_1=2$、$N_1=0$。按刊行注记代入式 (7)，从 $x^{(0)}=0$ 得

$$
x^{(k+1)}=\frac{2x^{(k)}+1}{5},\qquad
\lim_k x^{(k)}=\frac13 .
$$

于是方法 3.1 输出 $z=\Omega_1(|x|+x)=4/3$，互补乘积 $z(Az+q)=4/9$。该计算检验的是注记指定的代换。用 $M_2=A\Omega_1=2$ 后，迭代变为 $x^{(k+1)}=(x^{(k)}+1)/5$，得到 $x=1/4$、$z=1$，互补乘积为零。 [注 3.2 原文](https://www.researchgate.net/publication/275220410_A_general_accelerated_modulus-based_matrix_splitting_iteration_method_for_solving_linear_complementarity_problems#:~:text=Remark%203.2)

## B · 引理 2.3 与式 (2) 到式 (3)

1. 引理 2.3 第三个条件漏掉正对角元。$[-1]$ 是严格对角占优的 Z 矩阵，逆矩阵为 $[-1]$，也没有正数 $d$ 使 $[-1]d>0$。对 Z 矩阵 $B$ 和正对角矩阵 $D$，应要求 $BD$ 的对角元为正且严格行对角占优。这个条件等价于 $Bd>0$，其中 $d=D\mathbf1$。第 4 节从已知非奇异 M 矩阵取正向量的应用因此可以保留。 [引理 2.3](https://www.researchgate.net/publication/275220410_A_general_accelerated_modulus-based_matrix_splitting_iteration_method_for_solving_linear_complementarity_problems#:~:text=Lemma%202.3)
2. 取 $\Gamma=I/\gamma$、$\Omega_1=0$，以 $\Omega_2=\Omega$ 代入式 (2) 后乘 $\gamma$，得到 $(\gamma\Omega+M)x=Nx+(\gamma\Omega-A)|x|-\gamma q$。要得到刊行式 (3)，须在式 (2) 中把 $\Omega_2$ 与总对角参数都取为 $\Omega/\gamma$。例如 $A=M=1$、$N=0$、$q=-1$、$\gamma=2$、$\Omega=3$，从零出发，刊行代换给 $2/7$，式 (3) 给 $1/2$。

## B · 第 4 节由式 (13) 援引共同分裂条件

定理 4.1 要求 $\Delta_1=\Delta_2$，其中 $\Delta_j=\langle M_j\rangle-|N_j|$，并要求 $\langle M_1\rangle\ge\langle M_2\rangle$。对 GAMSOR 取 $A=\left(\begin{smallmatrix}2&-1\\-1&2\end{smallmatrix}\right)$、$\Omega_1=sI$、$\alpha=\beta=6/5$、$s>0$。第 3 节的分裂式给出

$$
\frac{\Delta_1}{s}=\begin{pmatrix}4/3&-1\\-1&4/3\end{pmatrix},\qquad
\frac{\Delta_2}{s}=\begin{pmatrix}2&-1\\-1&2\end{pmatrix}.
$$

同时 $\langle M_1\rangle_{21}=-s<0=\langle M_2\rangle_{21}$。因此从式 (13) 对第二个分裂的比例恒等式无法援引定理 4.1 的共同矩阵估计。该二阶例的实际收敛可用下述判据验证。 [第 4 节与式 (13)](https://www.researchgate.net/publication/275220410_A_general_accelerated_modulus-based_matrix_splitting_iteration_method_for_solving_linear_complementarity_problems#:~:text=For%20example%2C%20we%20consider%20GAMSOR)

## 修正判据及每步可解性

设 $A$ 为 $H_+$ 矩阵，$\Omega_1,\Omega_2$ 是正对角矩阵，两个分裂都是 H 分裂。令

$$
K=\Omega_2+\langle M_1\rangle,\qquad
P=K-|N_2|,\qquad Q=|N_1|+|\Omega_2-M_2|.
$$

若存在 $d>0$ 使 $(P-Q)d>0$，则 $Pd>0$ 和 $Kd>0$，所以两个 Z 矩阵 $P,K$ 均为非奇异 M 矩阵。H 分裂保证 $|(M_1)_{ii}|>|(N_1)_{ii}|$，由 $(M_1-N_1)_{ii}>0$ 推出 $(M_1)_{ii}>0$。因此 $\Omega_2+M_1$ 的比较矩阵为 $K$，并有 $|(\Omega_2+M_1)^{-1}|\le K^{-1}$。

固定旧点后，解出式 (7) 左端的系数矩阵，所得关于新点的映射以 $K^{-1}|N_2|$ 为绝对 Lipschitz 上界。由于 $K^{-1}Pd>0$，有 $K^{-1}|N_2|d<d$。故在以 $d$ 加权的无穷范数下，求新点的映射是压缩，每步有唯一解。再取任意两个旧点 $x,\tilde x$ 及对应的新点 $y,\tilde y$。两式相减，由逆矩阵上界与 $||u|-|v||\le |u-v|$ 逐坐标得到

$$
|y-\tilde y|\le K^{-1}|N_2|\,|y-\tilde y|+K^{-1}Q\,|x-\tilde x|.
$$

左边移项后的系数矩阵 $I-K^{-1}|N_2|$ 有非负逆，由几何级数给出。且 $(I-K^{-1}|N_2|)^{-1}K^{-1}=P^{-1}$，所以 $|y-\tilde y|\le P^{-1}Q\,|x-\tilde x|$。由 $P^{-1}Qd<d$，整体迭代也为压缩。其唯一固定点满足式 (6)，化简为 $A\Omega_1(|x|+x)+q=\Omega_2(|x|-x)$，左右给出的非负互补量逐坐标乘积为零。

写 $D_2=\operatorname{diag}(M_2)$ 为保留 $M_2$ 对角元的矩阵，其对角元同样为正。直接展开有 $P-Q=\Delta_1+\Delta_2+\Omega_2-D_2-|\Omega_2-D_2|$。当 $\Delta_1=\Delta_2$ 时，取定理 4.1 的缩放矩阵 $D$ 并令 $d=D\mathbf1$，由式 (8) 和 $\Delta_1 d>0$ 可逐坐标推出 $(P-Q)d>0$，恢复原定理。在上述二阶 GAMSOR 例，取刊行策略所允许的 $s=2^{6/5}$ 与 $\Omega_2=4I$，再取 $d=(1,1)^\top$。两个坐标的差均为 $8-8s/3>0$，故可证明该例收敛。本文的实验耗时未复算。 [精确分数复算](verify-0348.py)
