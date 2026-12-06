# 0338 · Fermat’s and Catalan’s equations over M₂(ℤ)

Hongjian Li、Pingzhi Yuan，*AIMS Mathematics* 8(1)，977–996（2023），DOI 10.3934/math.2023047。刊行首页列出两位作者的华南师范大学数学科学学院署名。 [期刊条目](https://www.aimspress.com/article/doi/10.3934/math.2023047) · [刊行版](https://www.aimspress.com/aimspress-data/math/2023/1/PDF/math-08-01-047.pdf#page=1)

## B · 第 989 页 (3.19) 的整除重数

设 $F_n(x,y)=(x+y)^n-x^n-y^n$、$Q(x,y)=x^2+xy+y^2$。刊行式 (3.19) 断言 $Q^2$ 整除 $F_{6k+5}$。取该式允许的 $k=1$ 和 $x=1$，以 $(y^2+y+1)^2$ 除 $F_{11}(1,y)$，其余式为

$$
-11(y^2+y+1)\ne0.
$$

该重数在所引 Kaddoura–Mourad 预印本的引理 2 中也写成了二。 [刊行式 (3.19)](https://www.aimspress.com/aimspress-data/math/2023/1/PDF/math-08-01-047.pdf#page=13) · [所引引理](https://arxiv.org/pdf/1808.09956#page=1)

令 $\omega$ 为非平凡三次单位根，$P_n(y)=F_n(1,y)$。由 $1+\omega=-\omega^2$，在 $n\equiv1,5\pmod 6$ 时均有 $P_n(\omega)=0$。进一步，

$$
P_n'(\omega)=n[(1+\omega)^{n-1}-\omega^{n-1}].
$$

若 $n\equiv5\pmod6$，该导数为 $n(\omega^2-\omega)\ne0$。若 $n\equiv1\pmod6$ 且 $n>1$，该导数为零而 $P_n''(\omega)=n(n-1)\ne0$。共轭根的重数相同。在整数多项式环中用首一多项式 $y^2+y+1$ 除法，再齐次化，得到 $Q$ 在 $F_{6k+5}$ 中恰为一重因子，在 $F_{6k+1}$（$k\ge1$）中恰为二重因子。

### 例 3.6 的矩阵解仍成立

取 $A=\begin{pmatrix}a&b\\c&0\end{pmatrix}$、$a^2+4bc=-3m^2$，并令

$$
\Omega=\frac{A-\tfrac{a+m}{2}I}{m}.
$$

Cayley–Hamilton 恒等式给出 $\Omega^2+\Omega+I=0$。因此 $\mathbb Q[\Omega]$ 是二次域。设 $u=sI+r\Omega$、$v=rI+s\Omega^2=\Omega^2u$。则 $u+v=-\Omega u$，由刚证得的 $Q\mid F_n$，在 $n\equiv1,5\pmod6$ 时有 $u^n+v^n=(u+v)^n$。把三个底数都乘 $m$，就得到 (3.20) 的三个矩阵。由于 $a\equiv m\pmod2$，$m\Omega$ 为整数矩阵，$m\Omega^2=-mI-m\Omega$ 也是整数矩阵。$r,s$ 不全为零时，$u$、$v$、$u+v$ 均为二次域中的非零元素，故三个矩阵均可逆。刊行构造只使用一次整除。 [例 3.6](https://www.aimspress.com/aimspress-data/math/2023/1/PDF/math-08-01-047.pdf#page=13)

## B · 第 994 页中央化子归约的范围

设 $M=X^m=Y^n+I$。定理 4.2(2) 的交换结论对于非标量 $M$ 成立，并可直接证明。选 $v\in\mathbb Q^2$ 使 $v,Mv$ 线性无关。任何与 $M$ 交换的有理矩阵 $B$，若 $Bv=av+bMv$，则在基 $v,Mv$ 上和 $aI+bM$ 一致。故有理中央化子就是 $\mathbb Q[M]$，是交换代数。由于 $X$ 和 $Y$ 均与 $M$ 交换，直接得到 $XY=YX$，这个论证也覆盖重根情形。

非标量情形还可归约到刊行的整数矩阵形式。在整数基 $(1,k)^\mathsf T,(1,k+1)^\mathsf T$ 中，两基向量都可避开 $M$ 的特征直线，因为非标量矩阵至多有两条实特征直线。基变换的行列式为 $1$，所得整数矩阵的两个非对角元都非零。减去右下角元素所对应的标量矩阵，再除以左上角和两个非对角元的最大公因数，不改变中央化子。于是得到 $\begin{pmatrix}a&b\\c&0\end{pmatrix}$，其中 $bc\ne0$、$\gcd(a,b,c)=1$。

标量公共幂情形仍须用论文的独立分支处理。取

$$
X=\begin{pmatrix}0&3\\1&0\end{pmatrix},\qquad
Y=\begin{pmatrix}0&2\\1&0\end{pmatrix}.
$$

它们可逆，满足 $X^4=9I$、$Y^6=8I$，但 $XY=\operatorname{diag}(3,2)$、$YX=\operatorname{diag}(2,3)$。这组解属于原定理 4.2(1) 的标量分支，并说明不能把该分支的每组解都放在一个非标量矩阵的交换中央化子里。二次整数中 Catalan 方程的整体可解性超出本条已经核验的范围。 [定理 4.2](https://www.aimspress.com/aimspress-data/math/2023/1/PDF/math-08-01-047.pdf#page=17) · [中央化子归约与推论 4.1](https://www.aimspress.com/aimspress-data/math/2023/1/PDF/math-08-01-047.pdf#page=18)
