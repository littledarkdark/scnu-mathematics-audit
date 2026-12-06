# 0360 · The optimal perturbation bounds for the weighted Moore–Penrose inverse

Wei-Wei Xu、Li-Xia Cai、Wen Li，*Electronic Journal of Linear Algebra* 22，521–538（2011）。刊行首页列 Li-Xia Cai 和 Wen Li 署名华南师范大学数学科学学院。 [期刊页面与 DOI](https://journals.uwyo.edu/index.php/ela/article/view/911) · [刊行 PDF](https://emis.de/ft/15305)

## B · 第 527 页，式 (3.21) 的因子

式 (3.21) 将六个块的平方范数写成一项上界时，$c^2=\max\{\sigma_r^{-4},\widetilde\sigma_s^{-4}\}$ 只乘在前两个块上，后四个块留在括号之外。下一行却将整个表达式估为 $2c^2\|E\|_{F(MN)}^2$。取 $M=N=I_2$、$A=\operatorname{diag}(2,0)$、$B=\left(\begin{smallmatrix}2&0\\2&0\end{smallmatrix}\right)$。二者均为一阶秩，非零奇异值分别为 $2$ 和 $2\sqrt2$，故 $c^2=1/16$，$\|E\|_F^2=4$。取 $B$ 的左奇异基为 $(1,1)^\top/\sqrt2$、$(-1,1)^\top/\sqrt2$，其余奇异基取坐标基。原式四个括号外项的平方和为 $6$，已超过下一行的 $1/2$。 [刊行式 (3.21)](https://emis.de/ft/15305#page=7)

定理 3.5 可用普通 SVD 直接证明。令 $P=M^{1/2}AN^{-1/2}$、$R=M^{1/2}BN^{-1/2}$、$F=R-P$。四个 Penrose 条件给出 $P^\dagger=N^{1/2}A_{MN}^\dagger M^{-1/2}$，$R$ 同理。设 $P=U\operatorname{diag}(S,0)V^*$、$R=\widetilde U\operatorname{diag}(T,0)\widetilde V^*$，其中 $S,T$ 为正奇异值块。定义 $E_1=U^*F\widetilde V$、$E_2=\widetilde U^*FV$。展开得

$$
V^*(R^\dagger-P^\dagger)\widetilde U
=\begin{pmatrix}
-S^{-1}(E_1)_{11}T^{-1}&S^{-2}(E_2)_{21}^*\\
(E_2)_{12}^*T^{-2}&0
\end{pmatrix}.
$$

令 $c=\max\{\|P^\dagger\|_2^2,\|R^\dagger\|_2^2\}$。每个非零块平方范数都至多为 $c^2$ 乘相应扰动块的平方范数。交换 $P,R$ 后再取一次估计，两式相加，每组 $E_1,E_2$ 的三个块各计一次，其平方和至多是 $\|F\|_F^2$。由此得到 $\|R^\dagger-P^\dagger\|_F\le c\|F\|_F$，恢复式 (3.15)。若其中一矩阵为零，由各非零奇异值直接得 $\|R^\dagger\|_F\le\|R^\dagger\|_2^2\|R\|_F$，另一种情形对称。标量 $P=1$、$R=1+\varepsilon$ 在 $\varepsilon\downarrow0$ 时两端比值趋于 $1$。 [定理 3.5](https://emis.de/ft/15305#page=6)

## A · 第 537 页，例 5.1 至 5.3 的近最优数值

三例的矩阵均为可逆对角矩阵，$M=N$ 为对角权重，所以权重在相应范数中相消。Ky–Fan 2–2 范数平方为最大的两个奇异值的平方和。逐项代入刊行公式，得到下表。

| 刊行算例 | 左端复算 | 右端复算 | 左右端比值 |
| --- | --- | --- | --- |
| 例 5.1，式 (3.29) | $\sqrt2/1000001$ | $\sqrt6/1000001$ | $1/\sqrt3$ |
| 例 5.2，式 (4.11)，$s=10^7$ | $\sqrt5/(2s)$ | $\sqrt{39/2}/s$ | $\sqrt{5/78}$ |
| 例 5.3，式 (4.13)，$s=10^9$ | $1/s$ | $\sqrt5/s$ | $1/\sqrt5$ |

例 5.1 的刊行右端漏乘 $\sqrt3$。例 5.2 有 $B=s\operatorname{diag}(1/2,2,1)$，逆差的对角元为 $(1,-1/2,1/2)/s$。对 $D_2=\operatorname{diag}(1/2,2,1/2)$，两个相关的 Ky–Fan 2–2 范数平方分别为 $5/4$ 和 $2$，故 $\Phi_1^2=13/4$。其中 $I-D_2^{-1}$ 有两个绝对值为 $1$ 的对角元，两者都应计入。例 5.3 有 $\varphi_1=\sqrt5/2$，最大逆谱范数为 $2/s$。这些比值均明显小于 $1$，整体缩放不会改变比值，因此三例无法据以说明对应上界接近最优。这里核对的是这三个刊行算例。 [刊行算例](https://emis.de/ft/15305#page=17) · [复算程序，需 NumPy](verify-0360.py)
