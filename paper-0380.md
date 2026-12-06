# 0380 · Note on Hypoenergetic Graphs

Zhifu You、Bolian Liu、Ivan Gutman，*MATCH Communications in Mathematical and in Computer Chemistry* 62(3)，491–498（2009）。刊行版首页列前两位作者署名华南师范大学数学学院。 [期刊全文](https://match.pmf.kg.ac.rs/electronic_versions/Match62/n3/match62n3_491-498.pdf)

## A · 第 495 页，引理 3.3 的零特征值重数

取原引理允许的 $r=s=t=1$。由 $K_{1,1}$ 的一个顶点添一片叶，所得 $P_3$ 的邻接谱为 $\sqrt2,0,-\sqrt2$。零特征值重数为 $1$，刊行式 $n-4$ 却给 $-1$。 [原刊引理 3.3](https://match.pmf.kg.ac.rs/electronic_versions/Match62/n3/match62n3_491-498.pdf#page=5)

设所选顶点位于大小为 $\ell$ 的原二部，另一侧有 $q$ 个顶点。添加的 $t$ 片叶与原来 $q$ 个顶点同侧。双邻接矩阵为

$$ B=[\mathbf 1_\ell\mathbf 1_q^{\mathsf T}\quad e_1\mathbf 1_t^{\mathsf T}]. $$

当 $q,t\ge1$ 时，列空间由 $\mathbf 1_\ell$ 与 $e_1$ 张成。两向量在 $\ell=1$ 时重合，在 $\ell\ge2$ 时线性独立。邻接矩阵的秩为 $2\operatorname{rank}B$，所以 $\ell=1$ 时零度为 $n-2$，$\ell\ge2$ 时为 $n-4$。定理 3.4 所用的 $t\ge r>s\ge5$ 满足 $\ell\ge2$，其论证适用。

还能求得该图的精确能量。$BB^{\mathsf T}=q\mathbf 1_\ell\mathbf 1_\ell^{\mathsf T}+t e_1e_1^{\mathsf T}$ 的两个谱值（允许补一个零）之和为 $q\ell+t$，乘积为 $qt(\ell-1)$。乘积可从两列 $\sqrt q\mathbf1_\ell$ 与 $\sqrt t e_1$ 的 Gram 行列式读出。因此

$$ E=2\sqrt{q\ell+t+2\sqrt{qt(\ell-1)}}. $$

## 已有文献处理的阶数范围

原刊定理 2.5 的范围允许 $(n,\Delta)=(4,3)$。唯一四阶三圈图 $K_4$ 的能量为 $6$。Li、Ma 随后引用该定理时给出 $n\ge10$ 的充分范围，并在第 5 节处理小阶情形，包括 $n=8,\Delta=5$ 时的最小能量恰为 $8$。这项阶数范围问题保留出处，排除于新增勘误分级。 [原刊定理 2.5](https://match.pmf.kg.ac.rs/electronic_versions/Match62/n3/match62n3_491-498.pdf#page=4) · [Li、Ma 的引理 1.6 与第 5 节](https://cfc.nankai.edu.cn/_upload/article/files/d2/e7/02ad99784f4bbe19008160bb92ce/78524f1b-9438-42b3-b061-c7621c4020d1.pdf)
