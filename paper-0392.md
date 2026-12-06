# 0392 · Lower Bounds for Energy of Quadrangle-Free Graphs

Bo Zhou，*MATCH* 55（2006），91–94。首页列华南师范大学数学系。 [刊行版](https://match.pmf.kg.ac.rs/electronic_versions/Match55/n1/match55n1_91-94.pdf)

## B · 第 93 页，定理 3 的极值论证

对象是无孤立点且无四圈的简单图。刊行证明在固定 $n,m,\delta,\Delta$ 的图类中定义 $g$，中间计算却对 $m/n$ 取连续极值。对 $K_3$，固定图类中的 $g^2=2/3$，连续下界的平方为 $32/49$，二者不相等。定理所列严格下界可以保留。

令 $x=m/n$、$a=2(\delta+\Delta)-1$、$b=\delta\Delta$。无四圈时数长四闭游走得到 $\sum_i\lambda_i^4=2\sum_v d_v^2-2m$。逐顶点展开 $(d_v-\delta)(\Delta-d_v)\ge0$，再用 Hölder 不等式得到 $E(G)^2/(2mn)\ge\gamma^2=2x^2/(ax-b)$，其中 $ax-b>0$。直接相减有

$$\gamma^2-\frac{8b}{a^2}=\frac{2(ax-2b)^2}{a^2(ax-b)}.$$

若最终取等，则 $am=2bn$，且所有非零邻接特征值绝对值相同。每个分量由 Perron 单重性及迹为零，恰有两个非零特征值 $\pm\rho$。奇次迹均为零，故它是二部图。二部邻接块秩一且无零行列，故是完全二部图；无四圈迫使它为星，各分量的星由共同谱半径确定为同型。代入 $G=kK_{1,\Delta}$ 得 $am-2bn=-k\Delta\ne0$，排除等号。

推论 4 对整数度数成立。固定 $\Delta$ 时，系数 $2\sqrt{2\Delta t}/[2(\Delta+t)-1]$ 在 $t=\Delta-1/2$ 左侧递增，右侧递减；当 $\Delta\ge2$，比较两个端点的平方可得 $f(\Delta)\ge f(1)$。$\Delta=1$ 直接成立。$f(1)$ 随 $\Delta\ge1$ 递减，给出推论 5。

[原记录第 6254 行](audit-16.txt#L254)
