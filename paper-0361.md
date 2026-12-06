# 0361 · Perturbation of the generalized Drazin inverse

Chunyuan Deng、Yimin Wei，*Electronic Journal of Linear Algebra* 21，85–97（2010）。刊行首页列 Chunyuan Deng 署名华南师范大学数学科学学院。 [期刊页面与 DOI](https://journals.uwyo.edu/index.php/ela/article/view/833) · [刊行 PDF](https://emis.de/ft/34472)

## S · 第 91 页定理 2.10 与第 93 页定理 2.11 的指数下界

定理 2.10 中，取一维算子 $A=0$、$U=tI$，其中 $0<t<\delta$ 可以任意小。$A^\pi=I$，所以 $A^\pi U(I-A^\pi)=0$、$AA^\pi U=0$，并且 $A^\pi U$ 可逆，满足零阶兼容性。非零空间上的零算子指数为 $1$，可逆算子指数为 $0$，因此原下界 $|i(A)-i(A^\pi U)|\le i(A+U)$ 变成 $1\le0$。 [定理 2.10](https://emis.de/ft/34472#page=7)

定理 2.11 中，取 $A=\operatorname{diag}(1,0)$、$U=\operatorname{diag}(0,t)$，其中 $0<t<\delta$。此时 $A^\pi=\operatorname{diag}(0,1)$，$A^\pi U(I-A^\pi)=0$，且 $AA^\pi U=A^\pi UA=0$。记 $V=A^\pi U=\operatorname{diag}(0,t)$。由于 $V^d=\operatorname{diag}(0,1/t)$，有 $V^dV(I+V^dA)=\operatorname{diag}(0,1)$，谱不含 $-1$。故兼容条件及加强假设均满足。$i(V^\pi A)=i(V)=1$，但 $B=A+U$ 可逆，$i(B)=0$。刊行下界 $|i(V^\pi A)-i(V)|+1$ 为 $1$，因此也失败。 [定理 2.11](https://emis.de/ft/34472#page=9)

## 按实际的零谱子空间计算指数

按 $A^\pi$ 分块，$B$ 为块上三角，两个对角块是 $A_1+U_{11}$ 和 $A_2+U_{22}$。第一块在 $\|U\|$ 足够小时可逆。将第二块的空间按 $U_{22}$ 的零谱投影再分为 $Y_1\oplus Y_0$，其中 $U_{22}=U_1\oplus N$，$U_1$ 可逆，$N$ 拟幂零。

- 在定理 2.11 的交换条件下，$A_2$ 与 $U_{22}$ 及其零谱投影交换，故 $A_2=Q_1\oplus Q_0$。$U_1+Q_1$ 可逆，因为 $U_1^{-1}Q_1$ 是可交换因子的乘积，谱半径为零。在 $Y_1$ 上，$V^dV(I+V^dA)$ 是 $I+U_1^{-1}Q_1$，在其余块上为零，因此其谱含于 $\{0,1\}$。
- 在定理 2.10 的条件下，$A_2U_{22}=0$，所以 $A_2$ 在 $Y_1$ 对应的块列全为零。$A_2+U_{22}$ 关于 $Y_1\oplus Y_0$ 为上三角，两个对角块分别为 $U_1$、$Q_0+N$，且 $Q_0N=0$。

两种情形的 $Q_0$ 都拟幂零。交换情形下二项展开说明 $Q_0+N$ 仍拟幂零。零乘积情形下 $(Q_0+N)^k=\sum_{j=0}^kN^jQ_0^{k-j}$，同样由谱半径公式得到拟幂零性。合并可逆块后，$B$ 的块形式为 $\left(\begin{smallmatrix}K&W\\0&T\end{smallmatrix}\right)$，其中 $K$ 可逆、$T=Q_0+N$。级数 $L=-\sum_{j\ge0}K^{-j-1}WT^j$ 依 $T$ 的谱半径为零而收敛，且 $KL-LT=-W$。以 $\left(\begin{smallmatrix}I&L\\0&I\end{smallmatrix}\right)$ 作相似变换，可将 $B$ 化为 $K\oplus T$。若可逆块为空，直接保留 $T$。

因此 $Y_0=\{0\}$ 时 $i(B)=0$，非空时 $i(B)=i(Q_0+N)$。后一情形若 $a=i(Q_0)$、$b=i(N)$ 有限，则

$$
|a-b|+1\ \le i(B)\le\ a+b-1 .
$$

交换情形的上界来自二项展开，把 $Q_0,N$ 分别表示为 $T-N,T-Q_0$ 后再次用上界，即得下界。零乘积情形的上界来自上述展开。若 $a$ 或 $b$ 为 $1$，对应算子为零，可直接取另一个指数。若二者至少为 $2$，取 $k=i(T)$，由 $Q_0T^k=Q_0^{k+1}$、$T^kN=N^{k+1}$ 得 $k\ge\max(a,b)-1\ge|a-b|+1$。

当 $Y_0$ 非空且相关指数有限时，定理 2.11 有 $i(V^\pi A)=a$、$i(V)=b$。定理 2.10 有 $a\le i(A)\le a+1$、$i(V)=b$，因为 $A_2$ 的上三角块在第 $a+1$ 次幂已消失。此时上述界也推出刊行的全空间指数估计。两个反例都落在需单列的 $Y_0=\{0\}$ 分支。

## B · 第 95 页，推论 3.2 的广义逆公式

仍取 $A=\operatorname{diag}(1,0)$，改取 $U=\operatorname{diag}(t,0)$、$0<t<1$。此时 $A^\pi U=UA^\pi=0$，满足式 (3.2)，且 $I+A^dU$ 可逆。实际 $B^d=\operatorname{diag}((1+t)^{-1},0)$，刊行公式却给出 $\operatorname{diag}((1-t)^{-1},0)$。将两个减号改为加号，即

$$
B^d=(I+A^dU)^{-1}A^d=A^d(I+UA^d)^{-1}.
$$

证明是由 $A^\pi U=UA^\pi$ 得出直和分块。其第一块 $A_1+U_{11}$ 可逆，第二块是可交换拟幂零算子之和，广义 Drazin 逆为零。推论援引的 Castro González 与 Koliha 的定理 2.3 也使用加号。 [刊行推论 3.2](https://emis.de/ft/34472#page=11) · [所引定理 2.3](https://www.researchgate.net/publication/227067724_Perturbation_of_the_Drazin_inverse_for_closed_linear_operators#:~:text=Theorem%202.3)

程序精确复算三个反例，并对三阶严格上三角矩阵的交换或零乘积情形检查块指数不等式。 [复算程序](verify-0361.py)
