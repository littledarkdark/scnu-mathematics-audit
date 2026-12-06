# 0370 · A connection between ordinary and Laplacian spectra of bipartite graphs

Bo Zhou、Ivan Gutman，*Linear and Multilinear Algebra* 56(3)，305–310（2008，卷期年份）。出版页列 Bo Zhou 署名华南师范大学数学系。 [出版页与 DOI](https://doi.org/10.1080/03081080601002254) · [公开刊行全文](https://www.researchgate.net/publication/243041722_A_connection_between_ordinary_and_Laplacian_spectra_of_bipartite_graphs)

## B · 第 307–308 页，推论 6 的引用与定理 7 的归纳

推论 6 应将定理 1 与式 (5) 的拉普拉斯特征多项式、式 (6) 的森林匹配多项式结合。原文引用的式 (8)、(9) 是后文的不等式。按正确式号比较系数，得到 $c_k(T)=m(S(T),k)$，其中 $S(T)$ 为在每条边上插入一个顶点得到的细分图，$m(H,k)$ 为图 $H$ 的 $k$ 匹配数。 [刊行推论 6](https://www.researchgate.net/publication/243041722_A_connection_between_ordinary_and_Laplacian_spectra_of_bipartite_graphs#:~:text=Combining%20Equations)

定理 7 的星图下界应以式 (10) 为归纳命题。印作式 (13) 的不等式只比较细分树删去叶子后的图。随后应用式 (9) 所需的树 $S(T)-v$ 有 $2(n-1)$ 个顶点，正文误写为 $n-1$。取 $T=P_4$，其细分图为 $P_7$。删去一端的原顶点后得到六顶点路径 $P_6$，并有完美匹配。更正引用与阶数后，原定理的归纳可用。 [定理 7 的刊行证明](https://www.researchgate.net/publication/243041722_A_connection_between_ordinary_and_Laplacian_spectra_of_bipartite_graphs#:~:text=We%20proceed%20by%20induction)

## 定理 7–8 的匹配数证明

以下给出上下界及严格取等的直接证明。记 $F_H(k)=m(H,k)$，约定负下标的匹配数为零。记 $S_n$ 为星图、$P_n$ 为路径。

**星图下界。** 取 $T$ 的叶 $v$，令 $w$ 为 $S(T)$ 中与 $v$ 相邻的细分点。按是否选边 $vw$ 划分，

$$
F_{S(T)}(k)=F_{S(T)-v}(k)+F_{S(T-v)}(k-1).
$$

以 $v$ 为根时，$S(T)-v$ 的完美匹配 $P$ 将每个非根原顶点与通向其父顶点的细分点配对。记 $p=n-1$。其余 $p-1$ 条边各连接两个不同的匹配对。只选 $P$ 中的边有 $\binom{p}{k}$ 种。恰选一条 $P$ 外的边有 $(p-1)\binom{p-2}{k-1}$ 种，约定超出范围的二项式为零。对于星图，$P$ 外的边共有一个端点，所以前两类已给出全部匹配。由此得删叶后细分树的匹配数下界，再对递推的第二项用归纳即得所求。$n=1,2$ 直接核对。

若 $T$ 不是星图，取直径端点 $v$ 作根，沿直径取距 $v$ 为 $1,2,3$ 的三个顶点。将这三个顶点之间的两条路径边细分，各选一条 $P$ 外的边。所选的两条边互不相交，共占用三个匹配对。对 $2\le k\le n-2$，还可从剩下的 $p-3$ 对中选 $k-2$ 条 $P$ 中的边，得到上面两类之外的匹配。因此此范围内下界严格。

**路径上界。** 任意 $N$ 顶点森林的匹配数不超过 $P_N$。对有边森林取一个叶，按是否选叶边，递推到 $N-1$ 和 $N-2$ 顶点森林。路径端点满足相同递推，空图或无边图直接成立。将结果应用于 $S(T)$，并注意 $S(P_n)=P_{2n-1}$，即得路径上界。

当 $T$ 不是路径且 $k=2$，

$$
F_{S(T)}(2)=\binom{2(n-1)}2-(n-1)-\sum_{v\in V(T)}\binom{d_T(v)}2 .
$$

对树，末项的和等于 $n-2+\sum_v\binom{d_T(v)-1}2$。非路径有度数至少为 $3$ 的顶点，所以其匹配数严格小于路径。对 $3\le k\le n-2$，有 $n\ge5$，可选一片叶 $v$ 使 $T-v$ 仍非路径。有度数至少为 $4$ 的顶点或至少两个三度顶点时，删任意叶仍有分支。只有一个三度顶点时，至少一条分支长于一条边，删该分支的末叶即可。对递推第一项应用森林上界，第二项应用严格归纳，得 $F_{S(T)}(k)<F_{S(P_n)}(k)$。

这些不等式经推论 6 转成拉普拉斯系数的上下界和严格性。其余下标 $0,1,n-1,n$ 的系数对同阶树一致。Mohar 也给出了这一极值结论的另一证明。 [Mohar 的论文](https://www.sciencedirect.com/science/article/pii/S0024379506005325) · [复算程序，仅用 Python 标准库](verify-0370.py)
