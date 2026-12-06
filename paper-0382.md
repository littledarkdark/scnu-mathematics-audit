# 0382 · On the Spectral Properties of Line Distance Matrices

Zhifu You、Bolian Liu，*MATCH Communications in Mathematical and in Computer Chemistry* 62(3)，673–679（2009）。刊行版首页列两位作者署名华南师范大学数学学院。令 $D^{(i)}=(|t_a-t_b|)_{a,b=1}^i$，其中 $t_1<\cdots<t_i$。设特征值按降序为 $\lambda_1\ge\cdots\ge\lambda_i$，$M_i=\operatorname{tr}[(D^{(i)})^2]$。 [期刊全文](https://match.pmf.kg.ac.rs/electronic_versions/Match62/n3/match62n3_673-679.pdf)

## B · 第 677–678 页，定理 3.2 的证明

式 (4) 除以 $i-2$，所以该推导只能从三阶开始。接下来，刊行版把关于最小特征值的二次式说成有一正一负两个根。取 $t=(0,1,2)$，特征值为 $1+\sqrt3,1-\sqrt3,-2$，且 $M_3=12$。将 $x=1+\sqrt3$ 代入三阶的二次式，得到

$$2y^2+2xy+2x^2-12=2(y+2)(y-1+\sqrt3).$$

两个根 $-2$ 和 $1-\sqrt3$ 均为负。该页末尾一行还把代入 $-\lambda_i$ 的第一项写成了 $-\lambda_1/(i-1)$，应为 $+\lambda_1/(i-1)$。在同一个三点例中，二次式取等，误写的右端恰为 $2$，实际谱散布为 $3+\sqrt3$。后一行已恢复正号。 [刊行版式 (4) 及后续推导](https://match.pmf.kg.ac.rs/electronic_versions/Match62/n3/match62n3_673-679.pdf#page=5)

直接重证可覆盖所有阶数。对 $i\ge2$，令 $x=\lambda_1$、$y=\lambda_i$。则

$$s(D^{(i)})^2=(x-y)^2=2(x^2+y^2)-(x+y)^2\le2M_i.$$

单点时两边为零。两点时谱为 $\pm(t_2-t_1)$，恰好取等。三点及以上时，每个中间特征值都严格为负，故 $x^2+y^2<M_i$。所用的惯性结论也可直接验证。对实向量 $v$，若 $\sum_jv_j=0$，按相邻点的间隔分解距离可得

$$v^{\mathsf T}D^{(i)}v=-2\sum_{k=1}^{i-1}(t_{k+1}-t_k)\left(\sum_{j=1}^k v_j\right)^2.$$

在零和子空间上，右边对非零向量严格为负，给出至少 $i-1$ 个负特征值。迹为零迫使余下一个特征值为正。谱散布界也是经典 Mirsky 界在迹零实对称矩阵上的特例。 [原文引用的单正特征值结论](https://match.pmf.kg.ac.rs/electronic_versions/Match58/n2/match58n2_301-307.pdf#page=2) · [Mirsky 的谱散布界](https://www.cambridge.org/core/journals/mathematika/article/abs/spread-of-a-matrix/D6F7C11B0BFE12F26E3831C8A00C33B2)

每个固定阶数 $i\ge3$ 的最佳统一常数仍为 $\sqrt2$。取前 $i-1$ 点为 $0,\varepsilon,\ldots,(i-2)\varepsilon$，末点为 $1$。当 $\varepsilon\to0^+$ 时，矩阵趋向星图的邻接矩阵，极限谱为 $\pm\sqrt{i-1}$ 和 $i-2$ 个零。因此 $s(D^{(i)})/\sqrt{M_i}\to\sqrt2$。

## C · 第 675–677 页，交错链与谱散布下标

第 675 页交错链在最小端漏掉了 $\lambda_i^{(i)}$。统一写法为 $\lambda_k^{(i)}\ge\lambda_k^{(i-1)}\ge\lambda_{k+1}^{(i)}$，其中 $1\le k<i$。第 677 页定理 3.1 的证明应以 $s(D^{(j)})=\lambda_1^{(j)}-\lambda_j^{(j)}$ 开始，逐级在每个阶数减去该阶的最小特征值。 [第 675 页交错链](https://match.pmf.kg.ac.rs/electronic_versions/Match62/n3/match62n3_673-679.pdf#page=3) · [第 677 页定理 3.1](https://match.pmf.kg.ac.rs/electronic_versions/Match62/n3/match62n3_673-679.pdf#page=5)

原文第 674 页将 $D^{(i)}$ 定义为左上角主子矩阵。对这些嵌套矩阵，交错给出最大特征值不减、最小特征值不增。严格增大的阶数使最大特征值严格上升。否则将小矩阵的非负最大特征向量补零，会成为大矩阵的最大特征向量，然而大矩阵的新坐标与原向量的内积严格为正。因此能量和谱散布都严格上升。若比较任意两个主子矩阵，仍须要求它们嵌套。例如从点集 $\{0,1,2,10\}$ 取 $\{0,10\}$ 和 $\{0,1,2\}$，前者的能量和谱散布均为 $20$，大于后者的 $2+2\sqrt3$ 和 $3+\sqrt3$。 [第 674 页的记号定义](https://match.pmf.kg.ac.rs/electronic_versions/Match62/n3/match62n3_673-679.pdf#page=2)

## C · 第 675–677 页，单点边界

引理 2.2 和定理 2.3 的谱半径下界在 $i=1$ 写出了 $0^0$，其推导也含 $1/(i-1)$。公式写作 $i\ge2$，另记单点矩阵的谱半径与能量均为零。第 676 页引理 2.5 和定理 2.7 的结论在单点时直接取等，分别从 $i\ge2$ 开始使用均方估计和算术几何平均估计。 [原刊谱半径下界](https://match.pmf.kg.ac.rs/electronic_versions/Match62/n3/match62n3_673-679.pdf#page=3) · [原刊能量界](https://match.pmf.kg.ac.rs/electronic_versions/Match62/n3/match62n3_673-679.pdf#page=4)
