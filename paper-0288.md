# 0288 · The Zeros Distribution of Solutions of Higher Order Differential Equations in an Angular Domain

Zhibo Huang、Zongxuan Chen。《Bulletin of the Korean Mathematical Society》47(3)，443–454，2010。[DOI 10.4134/BKMS.2010.47.3.443](https://doi.org/10.4134/BKMS.2010.47.3.443)

## B · 式 (2.22) 两边使用了不同半径

[刊行第 451 页式 (2.22)](https://statics.scnu.edu.cn/pics/userfiles/2021/0827/20210827051258581.pdf#page=9) 左端取 $S(2r,E)$，右端将边界积分及最大模都取在半径 $r$。这个最大模估计对整函数一般不成立。

在 $|\arg z|\le\pi/4$ 的扇形取 $F(z)=\exp(z^{12})$、$r=2$。角域特征量的圆弧积分在 $|\theta|\le\pi/36$ 上满足 $\cos(12\theta)\ge1/2$、$\cos(2\theta)\ge1/2$，故

$$
S(4,F)\ge B(4,F)\ge 4^{12}/288 > 2\cdot 2^{12}=2\log M(2,F).
$$

修正时逐项使用同一半径 $R$。整函数无极点，对边界积分分别估计可得 $S(R,E)\le(2/\pi+4/(\pi R^\kappa))\log^+M(\Omega,R,E)\le2\log^+M(\Omega,R,E)$，其中 $\kappa=\pi/(2\epsilon)$、$R\ge1$。证明中取 $R=2r$。

重证定理 2.5 时，先用常数 Wronskian 和角域对数导数引理把 $S(r,E)$ 与角域零点计数 $C(r,1/E)$ 联系起来，误差对任意 $\eta>0$ 均为 $O(\exp(r^\eta))$。在开角的一半内计数，在外扇形用半径 $2r$ 的权重，可将未加权零点数转换为角域计数下界。反向用 $C(r,1/E)\le2n(r,0)$。因此，两种计数在射线的每个邻域内同时具有无穷超阶。同半径最大模估计给出相应的最大模结论。对于定理 3.3，在外扇形对两个不同有限值和 $\infty$ 应用角域第二基本定理，由 $E$ 无极点得至多一个有限例外值。详细论证见工作记录。

## C · 式 (2.4) 的模号

式 (2.4) 左侧保留了模号，右侧带有复数 $z$ 的相位。后续计算代入复数导数之比，应使用去掉左侧模号的 Wiman–Valiron 公式。若保留模号，应对右侧取绝对值。

[完整推导](audit-12.txt#L62) · [返回首页](README.md)
