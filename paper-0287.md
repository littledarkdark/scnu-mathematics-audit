# 0287 · Sectorial Oscillation of Linear Differential Equations and Iterated Order

Zhao-Jun Wu、Dao-Chun Sun。《Electronic Journal of Differential Equations》2007 年第 134 号，1–7 页。[期刊页面](https://ejde.math.txstate.edu/Volumes/2007/134/abstr.html)

## A · 定理 1.11 的迭代阶漏计常数项系数

[刊行 PDF 第 3 页](https://ejde.math.txstate.edu/Volumes/2007/134/wu.pdf#page=3) 的定理 1.11 取 $p=\max_{1\le j\le k-2} i(A_j)$，而方程包含 $A_0f$。当 $k=2$ 时，该最大值的指标集合为空。改取 $p=\max_{0\le j\le k-2}i(A_j)$ 后可重证。按刊行指标定义，$k\ge3$ 且 $i(A_0)>p$ 的情形仍待判定。

修订版令 $\rho=\max_j\sigma_p(A_j)$、$E=\prod_j f_j$，其中 $f_j$ 为一组基本解。把方程写成一阶系统并沿半径积分，得到 $\log^+M(r,f_j)\le C+Cr(1+\sum_i M(r,A_i))$。对任意 $s>\rho$，这给出 $\log^+T(r,f_j)=O(\exp^{[p-1]}(r^s))$。将常数 Wronskian 除以 $E$，展开行列式并用对数导数估计，得到

$$
T(r,E)\le N(r+1,1/E)+O(\exp^{[p-1]}(r^s)).
$$

其中 $\exp^{[0]}(x)=x$。半径加 1 用来避开有限线性测度的例外集。于是若 $E$ 的迭代 $p$ 阶无穷，全平面零点计数也有无穷迭代 $p$ 阶。若每条射线都有一个计数阶有限的开扇形邻域，圆周紧致性给出有限覆盖，和式将使全平面计数阶有限。故至少有一条满足修订定理的射线。

## B · 式 (2.1) 的归一化和第 6 页的角权重

[第 4 页式 (2.1)](https://ejde.math.txstate.edu/Volumes/2007/134/wu.pdf#page=4) 可用 $f(z)=1/4+z/100$、$r=2$ 检验。此时 $T(2,f)=0$，球面导数界给 $T_0(2,f)\le0.0002$，原式左端至少为 $\log 4-0.0002>\tfrac12\log 2$。正确归一化项是 $\tfrac12\log(1+|f(0)|^2)$。对整函数，将 Green 公式应用于 $\tfrac12\log(1+|f|^2)$ 即可验证。

[第 6 页式 (3.6) 至 (3.7) 之间](https://ejde.math.txstate.edu/Volumes/2007/134/wu.pdf#page=6) 的正弦下界可用 $\beta=\theta-\epsilon/4$ 反驳，左侧成为 $\sin(\pi/8)<1/\sqrt2$。取外扇形的权重 $\sin[\kappa(\beta-\theta+\epsilon)]$，其中 $\kappa=\pi/(2\epsilon)$，并在内扇形 $|\beta-\theta|<\epsilon/2$ 中计数，即得所需下界。对 $1<|b|<r$，外扇形在半径 $2r$ 的径向权重至少为 $r^{-\kappa}(1-2^{-2\kappa})$。

## C · 覆盖区间与 Wronskian 的表述

式 (3.7) 后的开区间右端点应为 $\theta+\epsilon_\theta/4$。第 5 页的 Wronskian 是非零复常数，乘以常数可归一化。任意基的 Wronskian 可以具有非实相位。

[完整推导](audit-12.txt#L45) · [返回首页](README.md)
