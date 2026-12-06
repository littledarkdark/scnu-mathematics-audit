# 0286 · Properties of Schwarzian Difference Equations

Shuang-Ting Lan、Zong-Xuan Chen。《Electronic Journal of Differential Equations》2015 年第 199 号，1–11 页。[期刊页面](https://ejde.math.txstate.edu/Volumes/2015/199/abstr.html)

| 等级 | 核查状态 | 刊行位置 |
| --- | --- | --- |
| S | 已证伪，已给出修订和证明 | [第 2 页定理 1.3(ii)](https://ejde.math.txstate.edu/Volumes/2015/199/lan.pdf#page=2) · [第 6 页引理 2.10](https://ejde.math.txstate.edu/Volumes/2015/199/lan.pdf#page=6) |

## 原结论与反例

记 $\Delta f(z)=f(z+1)-f(z)$。定理 1.3(ii) 断言，对于原方程的有限级亚纯解，$\Delta^2f/\Delta f$ 和 $\Delta^3f/\Delta f$ 都是非恒定有理函数。

取刊行文献[第 4 页例 1.7](https://ejde.math.txstate.edu/Volumes/2015/199/lan.pdf#page=4) 的整函数 $f(z)=z^2+e^{2\pi iz}$。指数项的周期为 1，故 $\Delta f=2z+1$、$\Delta^2f=2$、$\Delta^3f=0$。函数 $f$ 的增长级为 1，且代入式 (1.2) 后右端是非恒定有理函数 $R(z)=[-6/(2z+1)^2]^k$，任意正整数 $k$ 都适用。然而 $\Delta^3f/\Delta f$ 延拓后恒为零。

引理 2.10 的证明末尾从移位商的非恒定性推断三阶比值也非恒定。该比值包含多个依赖同一移位商的项，它们可以抵消。

## 修订与证明

在定理 1.3(ii) 的原假设下，$\Delta^2f/\Delta f$ 是非恒定有理函数，$\Delta^3f/\Delta f$ 是有理函数。若后一比值为常数，则必为零，此时且仅此时解具有下式形式，其中 $P$ 和 $Q$ 是周期为 1 的有限级亚纯函数，$P\not\equiv0$，$\zeta\in\mathbb C$。

$$
f(z)=P(z)\frac{(z+\zeta)(z+\zeta-1)}{2}+Q(z),
\qquad R(z)=\left[-\frac{3}{2(z+\zeta)^2}\right]^k .
$$

置 $D=\Delta f$、$G=D(z+1)/D(z)$，并记 $H=\Delta^2D/D-\tfrac32(\Delta D/D)^2$。由 $H^k=R$ 得 $T(r,H)=O(\log r)$，所以 $H$ 是非恒定有理函数。展开差分得到

$$
G(z+1)=\frac{\tfrac32G(z)^2-G(z)+H(z)+\tfrac12}{G(z)}.
$$

若 $G$ 超越，右端是关于 $G$ 的既约二次有理式，因为 $H+\tfrac12\not\equiv0$。Valiron–Mohon’ko 公式给出 $T(r,G(z+1))=2T(r,G)+S(r,G)$，与有限级平移估计矛盾。因此 $G$ 有理。上式和 $H$ 的非恒定性排除了常数 $G$。二阶、三阶比值分别为 $G-1$ 和 $G(z+1)G(z)-2G(z)+1$。

若后一比值恒为 $A$，则 $G(z+1)G(z)=2G(z)+A-1$。比较无穷远处的极点阶数可知 $G$ 无无穷远极点。若 $G\to0$，则 $A=1$，约去 $G$ 会给出 $G(z+1)\equiv2$。因此 $G$ 趋于某个非零常数 $L$。写 $G(z)=L+u z^{-m}+O(z^{-m-1})$，其中 $m\ge1$、$u\ne0$。比较 $z^{-m}$ 系数得 $2Lu=2u$，故 $L=1$。常数项随即给出 $A=0$。

此时 $W=1/(G-1)$ 满足 $W(z+1)=W(z)+1$。有理周期函数 $W-z$ 必为常数，故 $W=z+\zeta$。由 $D(z+1)/D(z)=(z+\zeta+1)/(z+\zeta)$，得 $P=D/(z+\zeta)$ 具有周期 1。把 $P(z)(z+\zeta)(z+\zeta-1)/2$ 从 $f$ 中减去，剩下的 $Q$ 也具有周期 1。反过来，对上面的通式求差得到 $\Delta f=(z+\zeta)P$、$\Delta^2f=P$ 和 $\Delta^3f=0$，验证了相应的 $R$。零常数分支满足 $p-q+2k=0$，因此刊行推论 1.4 的严格条件排除了它。

[完整工作记录](audit-12.txt#L18) · [复算程序](verify-cases.mjs) · [返回首页](README.md)

工作记录用期刊提供的 TeX 文件排序。本文用刊行 PDF 的定理、引理和算例编号。
