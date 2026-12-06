# 0371 · On Spectral Moments and Energy of Graphs

Bo Zhou、Ivan Gutman、José Antonio de la Peña、Juan Rada、Leonel Mendoza，*MATCH Communications in Mathematical and in Computer Chemistry* 57(1)，183–191（2007）。首页列 Bo Zhou 署名华南师范大学数学系。 [期刊全文](https://match.pmf.kg.ac.rs/electronic_versions/Match57/n1/match57n1_183-191.pdf)

## A · 第 187 页，定理 3 漏掉恒等参数

定理 1a 允许 $(r,s,t)=(1,1,1)$。此时 $M_1^*=E$，式 (5) 对每个含边图都是恒等式。取三角形 $K_3$，其谱为 $(2,-1,-1)$，式 (5) 两端同为 $4$。它并非定理 3 所列的完全二部分量与孤立点的不交并。第 186 页正文已经说明 $s=t=1$ 时恒取等，定理 3 的表述需要补入这个分支。 [原文第 186 页](https://match.pmf.kg.ac.rs/electronic_versions/Match57/n1/match57n1_183-191.pdf#page=4) · [原文第 187 页](https://match.pmf.kg.ac.rs/electronic_versions/Match57/n1/match57n1_183-191.pdf#page=5)

## B · 第 185–187 页，绝对零阶谱矩的两种取值

式 (4) 对全部谱值求和，并称偶数阶与通常谱矩一致，按此表述有 $M_0^*=n$。定理 1a 的证明只对非零谱求和，第 187 页的 $(s,t)=(0,2)$ 应用也使用 $M_0^*=n-n_0$，其中 $n_0$ 为零特征值重数。

取 $G=K_2\sqcup K_1$、$(r,s,t)=(1,0,2)$，则 $E=M_2^*=2$。采用 $M_0^*=3$ 时，式 (5) 右端为 $4/\sqrt6<2$。采用 $M_0^*=2$ 时，右端恰为 $2$。可规定绝对谱矩只对非零谱求和，并将与通常谱矩一致的表述限定于正偶数阶。若保留 $M_0^*=n$，含零指数的式 (5) 仍成立，因为右端只会减小。此时式 (5) 取等还要求邻接矩阵满秩。 [谱矩定义](https://match.pmf.kg.ac.rs/electronic_versions/Match57/n1/match57n1_183-191.pdf#page=3) · [零阶谱矩的实际用法](https://match.pmf.kg.ac.rs/electronic_versions/Match57/n1/match57n1_183-191.pdf#page=5)

## 修正后的分类与统一证明

设 $a_i>0$ 为含边图的非零邻接特征值的绝对值，按重数计。令 $S(x)=\sum_i a_i^x$、$F(x)=\log S(x)$。直接求导可见，$F''(x)$ 是 $\log a_i$ 在权重 $a_i^x/S(x)$ 下的方差。因此 $F$ 凸，若这些 $a_i$ 的值不同，则 $F$ 严格凸。

因 $r=(2+s+t)/4$，Jensen 不等式给出

$$
4F(r)\le 2F(1)+F(s)+F(t).
$$

取指数并开方即得式 (5)，且恰当 $s=t=1$ 或所有 $a_i$ 相同才取等。第 188 页的三条推广也由同一论证得到。令 $r$ 为一个含 $b$ 次指数 $1$ 和若干额外指数的列表的算术平均即可，三条推广的 $b$ 分别为 $2k-2,5,4$。它们均在所有参与的指数等于 $1$ 或全部 $a_i$ 相同时取等。 [原文第 188 页](https://match.pmf.kg.ac.rs/electronic_versions/Match57/n1/match57n1_183-191.pdf#page=6)

若所有 $a_i$ 均等于 $a$，由邻接矩阵迹为零，$a$ 与 $-a$ 等重数。每个奇数阶谱矩均为零，因此图中没有奇圈，图是二部图。每个非平凡连通分量的最大邻接特征值单重，因此其唯一正特征值是 $a$。双邻接矩阵的秩等于正邻接特征值的个数，所以在该分量上秩为 $1$。由于无零行和零列，且所有非零二元行成比例，该矩阵全为 $1$，分量为完全二部图，边数为 $a^2$。反向由完全二部图的谱直接得出。

所以采用非零谱定义时，非恒等参数恰在各非平凡分量均为同边数完全二部图时取等，可加任意孤立点。若保留 $M_0^*=n$ 且 $s=0$ 或 $t=0$，满秩会排除孤立点，也要求每个秩为 $2$ 的邻接块都恰有两个顶点，取等图成为若干条独立边的不交并。 [复算程序，需 NumPy](verify-0371.py)
