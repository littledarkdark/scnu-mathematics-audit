# 0356 · Some Residual Bounds for Approximate Eigenvalues and Approximate Eigenspaces

Wen Li、Xiaoshan Chen，*Journal of Computational Mathematics* 30(1)，47–58（2012）。刊行首页列两人署名华南师范大学数学科学学院。 [期刊页面与 DOI](https://www.global-sci.com/JCM/article/view/12064) · [刊行 PDF](https://www.global-sci.com/galley-file/24047?download=1)

## A · 第 52 页，推论 2.1 的夹角界

取 $A=\operatorname{diag}(0,1)$、$X=I_2$、目标 $X_1=e_1$，试探基 $Q_1=q=(\sqrt3/2,1/2)^\top$。可将 $q$ 补全为正交矩阵 $Q$。普通 Rayleigh 商是原文广义 Rayleigh 商的特例，取 $H=q^*Aq=1/4$、$Z=[1]$，有 $\delta_2=3/4$ 及 $\|R\|_F^2=3/16$。$Q_1$ 和 $Y_2=e_2$ 的非零奇异值均为 $1$。式 (2.7) 左端为 $\sin^2\Theta(q,e_1)=1/4$，右端为

$$
\frac14\,\frac{3/16}{(3/4)^2}=\frac1{12}.
$$

第 51 页的式 (2.4) 控制第一个残差块 $S_1=Y_1^*RZ$。估计夹角需要第二个残差块 $S_2=Y_2^*RZ$，此块无法沿用 $S_1$ 的因子。 [刊行式 (2.4)](https://www.global-sci.com/galley-file/24047?download=1#page=5) · [刊行式 (2.7)](https://www.global-sci.com/galley-file/24047?download=1#page=6)

设 $H=Z\widetilde\Lambda Z^{-1}$。第二块满足

$$
\Lambda_2Y_2^*Q_1Z-Y_2^*Q_1Z\widetilde\Lambda=Y_2^*RZ.
$$

当两组对角值的最小间距 $\delta_2>0$ 时，逐项相除并取 Frobenius 范数，得到 $\|Y_2^*Q_1\|_F\le\kappa(Z)\|Y_2^*R\|_F/\delta_2$。将 $Y_2$ 和 $Q_1$ 分别归一化为正交基，并利用 $\operatorname{span}(Y_2)=\operatorname{span}(X_1)^\perp$，得到替代界

$$
\|\sin\Theta(Q_1,X_1)\|_F\le
\|Y_2^\dagger\|_2\,\|Q_1^\dagger\|_2\,\kappa(Z)
\frac{\|Y_2^*R\|_F}{\delta_2}.
$$

若 $H=\widetilde Q_1^*AQ_1$ 且 $\widetilde Q_1^*Q_1=I$，则 $\widetilde Q_1^*R=0$。记 $P$ 为到 $\ker(\widetilde Q_1^*)$ 的正交投影，可再用 $\|Y_2^*P\|_2\|R\|_F$ 估计分子。上述反例的平方界由此得到 $1/4$，达到等号。

## A · 第 52 页，注 2.2 的两个加强界

取半正定 $A=\operatorname{diag}(1,0,2)$，目标特征向量为 $e_1$，试探单位向量为 $q=(1/\sqrt2,1/2,1/2)^\top$。Rayleigh 商为 $1$，$\delta_2=1$，$\|R\|_F^2=1/2$，而 $\sin^2\Theta=1/2$。式 (2.8) 的平方右端仅为 $1/4$，随后所给加强界的平方右端为 $1/3$。普通残差界在此达到等号。 [刊行注 2.2](https://www.global-sci.com/galley-file/24047?download=1#page=6)

若标量 Hermitian Rayleigh 商 $H$ 与所有非目标特征值严格分隔，且这些非目标特征值均位于 $H$ 同一侧，则可恢复注 2.2 的后一加强界。写 $s^2=\sum_{j>1}|q_j|^2$，Rayleigh 商恒等式给出

$$
(1-s^2)(\lambda_1-H)=-\sum_{j>1}|q_j|^2(\lambda_j-H).
$$

右端绝对值至少为 $\delta_2s^2$。同侧性也排除 $s^2=1$。把目标分量与非目标分量的残差平方相加，得到 $\|R\|_F^2\ge\delta_2^2s^4/(1-s^2)+\delta_2^2s^2=\delta_2^2s^2/(1-s^2)$，即所需的加强界。

## A · 第 54 页，推论 3.1 的分母

取 $A=\operatorname{diag}(1,0)$、$X=I_2$、$X_1=e_1$、$Q_1=(3/5,4/5)^\top$。此时 $H=9/25$，$\delta_2=9/25>0$，且 $\|R\|_F=12/25$。目标特征值误差为 $16/25$。原式 (3.6) 用 $\cos\Theta(Q_1,Y_2)=4/5$ 作分母，给出 $3/5=15/25$ 的上界。 [刊行式 (3.6)](https://www.global-sci.com/galley-file/24047?download=1#page=8)

原证明实际对 $Y_1$ 作薄 QR 分解。令 $Q_1=U_QR_Q$、$Y_1=U_YR_Y$，则

$$
\sigma_{\min}(Y_1^*Q_1)\ge
\frac{\sigma_{\min}(U_Y^*U_Q)}{\|Y_1^\dagger\|_2\|Q_1^\dagger\|_2},
\qquad
\sigma_{\min}(U_Y^*U_Q)=\sqrt{1-\|\sin\Theta(Q_1,Y_1)\|_2^2}.
$$

因此若此余弦为正，将其代入定理 3.2 的式 (3.5)，再用 $\|Y_1^*R\|_F\le\|Y_1\|_2\|R\|_F$，即可保留刊行分子并修正分母。原证明中对应的伪逆因子也应使用 $Y_1^\dagger$。上述反例改用正确分母后的上界为 $4/5$。三个反例均通过精确分数复算。 [复算程序](verify-0356.py)
