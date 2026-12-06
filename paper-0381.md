# 0381 · On Harary Matrix, Harary Index and Harary Energy

Zhihui Cui、Bolian Liu，*MATCH Communications in Mathematical and in Computer Chemistry* 68(3)，815–823（2012）。两位作者均署名华南师范大学数学科学学院。记 $R$ 为倒数距离矩阵，其对角为零，$\rho$ 为最大特征值，$H=\sum_{i<j}R_{ij}$，$S=\operatorname{tr}(R^2)$，$HE=\sum_i|\lambda_i(R)|$。 [期刊全文](https://match.pmf.kg.ac.rs/electronic_versions/Match68/n3/match68n3_815-823.pdf)

## A · 第 819–820 页，定理 4 和 6 的二部图上界

取四圈 $C_4=K_{2,2}$。每行和为 $5/2$，故 $\rho=5/2$，且 $H=5$。定理 4 和 6 的根号都化为 $\sqrt{177}$，上下文所报上界分别为 $1/2+\sqrt{177}/12<5/2$ 和 $1+\sqrt{177}/6<5$。 [定理 4](https://match.pmf.kg.ac.rs/electronic_versions/Match68/n3/match68n3_815-823.pdf#page=5) · [定理 6](https://match.pmf.kg.ac.rs/electronic_versions/Match68/n3/match68n3_815-823.pdf#page=6)

设两个二部的大小为 $p,q$，部内最大度分别为 $\Delta_A,\Delta_B$。同侧异点的距离至少为 2，异侧不相邻点的距离至少为 3。取 $R$ 的正 Perron 向量，将其在两侧的最大坐标记作 $z_1,z_2$。逐侧在最大坐标处写特征向量方程，得到 $\rho z\le Mz$，其中

$$
M=\begin{pmatrix}(p-1)/2&(q+2\Delta_A)/3\\(p+2\Delta_B)/3&(q-1)/2\end{pmatrix}.
$$

以 $M$ 的正左 Perron 向量相乘并求二阶特征根，得

$$\rho\le\rho(M)=\frac{n-2}{4}+\frac{\sqrt{9(p-q)^2+16(q+2\Delta_A)(p+2\Delta_B)}}{12}.$$

取等时，两个最大坐标处的估计都须饱和。由于 $R$ 的非对角元均为正，Perron 向量在每个二部内分别为常数。代回各点方程，每个点都必须达到所在侧的最大度，同侧异点距离为 2，跨侧非边的距离为 3。反过来，这些条件使 $M$ 成为 $R$ 在分块常向量上的商矩阵，取等成立。它们等价于 $G$ 为完全二部图，或为直径 3、每侧度分别恒定的二部图。

对定理 6，可直接按同侧、跨侧边、跨侧非边的贡献上限 $1/2,1,1/3$ 求和，得到

$$H\le \frac{p(p-1)+q(q-1)}{4}+\frac{pq+2m}{3}.$$

取等当且仅当直径至多 3。此界至多为 $n\rho(M)/2$。对 $M$ 的对称相似矩阵取向量 $(\sqrt p,\sqrt q)$ 的 Rayleigh 商，交叉项满足 $\sqrt{pq(q+2\Delta_A)(p+2\Delta_B)}\ge pq+2m$，因为 $m\le p\Delta_A$ 且 $m\le q\Delta_B$。

## A · 第 820 页，定理 5 的取等条件

取 $K_{1,2}$。$H=5/2$，定理 5 的上界为 $3(1+\sqrt{33})/8>5/2$。原不等式成立。其证明先用 $H\le n\rho/2$，再用定理 3。第二步取等要求 $G=K_{p,q}$。第一步取等要求 $R$ 的行和相同。完全二部图的两类行和之差为 $(q-p)/2$，因此定理 5 恰在 $p=q$ 的完全二部图上取等。 [原刊定理 5](https://match.pmf.kg.ac.rs/electronic_versions/Match68/n3/match68n3_815-823.pdf#page=6)

## S · 第 821–822 页，定理 7 和 8 的能量上界

在 $K_2$ 上，$S=2$ 且原定理 7 第二个根号内的值为 $2-1/4-3=-5/4$。定理 8 在根号都有实值时仍可能失败。取 $P_4$，其 $S=65/9$。按路径反射的偶、奇子空间分解，$R$ 的谱为 $(4\pm\sqrt{85})/6$ 与 $(-4\pm\sqrt{13})/6$，只有一个正值。故 $HE=(4+\sqrt{85})/3>13/3$，而刊行上界 $5/2+\sqrt{105}/6<13/3$。 [定理 7](https://match.pmf.kg.ac.rs/electronic_versions/Match68/n3/match68n3_815-823.pdf#page=7) · [定理 8](https://match.pmf.kg.ac.rs/electronic_versions/Match68/n3/match68n3_815-823.pdf#page=8)

两条定理共用的错误步骤是把 $\rho$ 的上界代入原式 (4) 右边的 $F(\rho)$，其中 $F(x)=x+\sqrt{(n-1)(S-x^2)}$。该函数在 $[\sqrt{S/n},\sqrt S]$ 上严格递减，所需的替代量是这一段内的谱半径下界。Güngör、Çevik 已用这一单调性推导能量界。这里用全一向量的 Rayleigh 商得到 $\rho\ge t=2H/n$。由 $0\le R_{ij}\le1$ 有 $S\le2H$，由连通性有 $t\ge1$，故 $t^2\ge t\ge S/n$。于是两条定理的一个统一替代界为

$$HE\le F(t)=\frac{2H}{n}+\sqrt{(n-1)\left[S-\left(\frac{2H}{n}\right)^2\right]}.$$

取等当且仅当 $R$ 各行和相同，且除 Perron 根以外的特征值绝对值相同。两条件分别来自 $F$ 的严格单调性、Rayleigh 商取等和式 (4) 的 Cauchy–Schwarz 取等。非完全的取等图可取 $K_8$ 的线图。该图有 28 点、邻接谱 $12,4^{[7]},(-2)^{[20]}$，且直径为 2，故 $R$ 的谱为 $39/2,(3/2)^{[7]},(-3/2)^{[20]}$。上标方括号表示重数。 [Güngör、Çevik 的定理 2.5](https://match.pmf.kg.ac.rs/electronic_versions/Match64/n1/match64n1_281-296.pdf#page=8)

同页引理 4 引用 Das 的谱半径界时漏掉了第一项的平方。$K_3$ 的 $\rho=2$，刊行式仅给出 $\sqrt{14}/2$。正确公式为 $\rho\le\tfrac12\sqrt{(n-1)^2+3(2m-\delta)}$，其中 $\delta$ 为最小度。这一公式已有出处，漏录作为引用校注保留。即使代入正确公式，它仍是谱半径上界，无法补上定理 7 中代入 $F$ 的步骤。 [Das 结果见距离谱综述定理 68](https://draganstevanovic.wordpress.com/wp-content/uploads/2012/09/published_mcm12_stevanovic.pdf#page=33)

复算还用 McKay 的图表数值核对了 2 至 7 阶的 995 个连通非同构图，其中 71 个为二部图。对 $K_8$ 的线图，程序另用整数矩阵恒等式核验取等谱结构。将 `graph2c.g6` 至 `graph7c.g6` 放在同一目录，运行 `python verify-0381.py 图表目录` 即可重复这些检验。 [图表复算程序](verify-0381.py) · [McKay 连通图数据](https://users.cecs.anu.edu.au/~bdm/data/graphs.html)
