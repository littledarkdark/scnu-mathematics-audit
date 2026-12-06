# 0384 · Minimal Energies of Bipartite Bicyclic Graphs

Zhongzhu Liu、Bo Zhou，*MATCH Communications in Mathematical and in Computer Chemistry* 59(2)，381–396（2008）。两位作者均署名华南师范大学数学系。对二部图，记 $(-1)^k b_k$ 为邻接特征多项式中 $x^{n-2k}$ 的系数。 [期刊全文](https://match.pmf.kg.ac.rs/electronic_versions/Match59/n2/match59n2_381-396.pdf)

## C · 第 394 页，表 1 的末列下标

末列把零系数的范围印成了 $k\ge4$，与前一列所给的非零 $b_4$ 冲突。按第 383 页图 1 重建，$B^3_9$ 是六圈和四圈共一个顶点，$B^4_{10}$ 是六圈和四圈由一条桥连接。两图的 $b_4$ 分别为 $8$ 和 $22$。末列表头应为 $b_k(G)$，其中 $k\ge5$。 [图 1 与构造](https://match.pmf.kg.ac.rs/electronic_versions/Match59/n2/match59n2_381-396.pdf#page=3) · [原刊表 1](https://match.pmf.kg.ac.rs/electronic_versions/Match59/n2/match59n2_381-396.pdf#page=14)

记 $B$ 为图的双邻接矩阵。非零邻接特征值是 $B$ 的非零奇异值及其相反数，故 $b_k$ 是 $BB^{\mathsf T}$ 的特征值的第 $k$ 个初等对称和。$B_n^2$ 的附叶中心所在侧有三个顶点，秩至多 3。$B_n^3$ 的附叶中心所在侧有四个顶点，秩至多 4。$B_n^4$ 的六圈桥端点所在侧有五个顶点，但同侧属于四圈的两个点有相同邻居，因而对应两行相同，秩至多 4。以上结论对任意附叶数成立，三类图的 $b_k$ 都在 $k\ge5$ 时为零。

若在基础图 $H$ 的顶点 $v$ 附 $\ell\ge1$ 片叶，特征多项式由逐一删叶递推得

$$\phi_G(x)=x^{\ell}\phi_H(x)-\ell x^{\ell-1}\phi_{H-v}(x).$$

因此固定基础图和附点后，$b_k$ 随附叶数呈仿射变化。用整数迹递推复算每类的基础图和附一片叶的图，即确定了表 1 的三行。校正后的系数仍支持引理 7 的严格次序。 [整数复算程序](verify-0384.py)

原文末尾注记比较的两个候选图，其全部阶数的能量排序已由 Huo、Ji、Li 的定理 3.5 给出。$7\le n\le31$ 时 $B_n^1$ 能量较小，从 $n=32$ 起 $B_n^2$ 较小。这项排序已有刊行结果，勘误只针对表头的下标。 [后续论文定理 3.5](https://match.pmf.kg.ac.rs/electronic_versions/Match66/n3/match66_943-958.pdf#page=10)
