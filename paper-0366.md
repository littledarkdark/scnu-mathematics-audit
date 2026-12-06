# 0366 · Estrada Index of Bipartite Graphs

Bo Zhou、Nenad Trinajstić，*International Journal of Chemical Modeling* 1(3–4)，387–394（2008，按 CROSBI 书目）。作者公开排版版首页列 Bo Zhou 署名华南师范大学数学系，正文保留该版本的页码。 [作者公开全文](https://www.researchgate.net/publication/281313428_Estrada_index_of_bipartite_graphs) · [CROSBI 书目](https://www.croris.hr/crosbi/publikacija/prilog-casopis/193777)

## A · 作者公开版第 7 页，命题 5 后注释第 (iii) 项

取 $G=K_2\sqcup K_{1,2}$。其邻接谱为 $\sqrt2,1,0,-1,-\sqrt2$，恰有两个正特征值，两个分量的边数分别为 $1$、$2$，违反注释所称的边数相等条件。令 $M_{2k}=\operatorname{tr}(A(G)^{2k})$，则 $n=5$、$m=3$、$\lambda_1^2=2$，且 $M_{2k}=2(2^k+1)$。因此命题 5 的各项有限谱矩校正均为零，刊行上界恰为实际值

$$
EE(G)=1+2\cosh(\sqrt2)+2\cosh(1).
$$

注释还漏掉了仅有一个非平凡分量的不连通图。例如 $P_4\sqcup K_1$ 的双邻接矩阵在删去孤立点后可写成 $\begin{pmatrix}1&0\\1&1\end{pmatrix}$，秩为 $2$，因而也恰有两个正特征值。连通图的互异谱值个数同样不足以判定取等。例如 $C_6$ 有四个互异特征值 $2,1,-1,-2$，其中 $1$ 的重数为 $2$，所以共有三个正特征值。 [原文注释](https://www.researchgate.net/publication/281313428_Estrada_index_of_bipartite_graphs#:~:text=If%20unconnected)

## 命题 5 的上界及取等条件

记二部图的双邻接矩阵为 $C$，则其邻接矩阵为 $\begin{pmatrix}0&C\\C^T&0\end{pmatrix}$。正邻接特征值是 $C$ 的非零奇异值，按重数计数。设这些特征值的平方为 $x_1\ge\cdots\ge x_s>0$。由 $\sum_i x_i=\|C\|_F^2=m$，有 $r=m-\lambda_1^2=\sum_{i\ge2}x_i$。无边图取 $\lambda_1^2=r=0$，对应空和。

将指数按偶次谱矩展开，并将命题 5 上界的两个双曲余弦按同样方式展开。至 $k_0$ 阶的有限校正给出准确谱矩，剩余差值为

$$
2\sum_{k>k_0}\frac{r^k-\sum_{i\ge2}x_i^k}{(2k)!}.
$$

由于 $k_0\ge2$，上述各项均非负。若余下至少有两个 $x_i>0$，则对每个 $k>k_0$，展开 $r^k$ 时有严格为正的混合项。因此原命题的上界成立，且恰在 $s\le2$ 时取等。 [原命题 5](https://www.researchgate.net/publication/281313428_Estrada_index_of_bipartite_graphs#:~:text=Proposition%205)

## 取等图的完整结构

按连通分量分块后，双邻接矩阵的秩可加。对于非平凡连通分量，双邻接矩阵没有零行或零列。秩为 $1$ 时，所有非零二元行只能相同，所以矩阵全为 $1$，分量为完全二部图。

对秩为 $2$ 的连通分量，先合并双邻接矩阵的重复行和重复列。这相当于在图的两部各自合并具有相同邻居的顶点。选两条独立行作为基。每列在基行上的限制属于 $(1,0),(0,1),(1,1)$，且该限制唯一决定整列。若三种限制全部出现，任一行写成两基行的线性组合时，其系数 $a,b$ 和 $a+b$ 均为 $0$ 或 $1$。排除零行后，只有两种基行本身。若最多两种限制出现，矩阵最多有两种列。于是合并后，交换二部的两侧便可令矩阵有两行。

连通性要求约简后至少有一列 $(1,1)^T$，秩为 $2$ 又要求至少有一个独占模式。恰有一个独占模式时，约简图为路径 $P_4$。两个独占模式都出现时，约简图为 $P_5$。反过来，把路径上的每个顶点替换为非空独立集，把每条边替换为对应两组间的全部边，只复制双邻接矩阵的行列，秩仍为 $2$。同一秩四图分类见 Oboudi 的定理 4.1。 [Oboudi 的秩四分类](https://www.dlib.si/stream/URN%3ANBN%3ASI%3Adoc-7RQN5AFR/09886192-06a7-45ca-a4d7-23561e9e6c19/PDF#page=5)

汇总起来，命题 5 的取等图是在以下任一图上添加任意数量的孤立点，并满足原命题的 $n\ge4$。

- 无非平凡分量。
- 一个非平凡完全二部图。
- 两个非平凡完全二部图，边数任意。
- 一个由 $P_4$ 或 $P_5$ 按上述方式扩张得到的连通图。

[复算程序，仅用 Python 标准库](verify-0366.py)
