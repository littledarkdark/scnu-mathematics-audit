# 0383 · Note on the Minimal Wiener Index of Connected Graphs With n Vertices and Radius r

Zhifu You、Bolian Liu，*MATCH Communications in Mathematical and in Computer Chemistry* 66(1)，343–344（2011）。刊行版首页列两位作者署名华南师范大学数学学院。本文核对该短文自己的例 4、例 5 及其与所引结论的关系。 [期刊全文](https://match.pmf.kg.ac.rs/electronic_versions/Match66/n1/match66n1_343-344.pdf)

## C · 第 344 页，例 4 的星图指数

原例将 $W(S_n)$ 写成 $(n-2)^2$。星图中有 $n-1$ 对中心和叶，距离为 $1$，另有 $\binom{n-1}{2}$ 对叶，距离为 $2$。所以

$$W(S_n)=(n-1)+2\binom{n-1}{2}=(n-1)^2.$$

例如 $n=3$ 时，刊行式给出 $3<1$，直接代入距离则为 $W(K_3)=3<W(S_3)=4$。修正后的严格比较对 $n\ge3$ 成立，$n=2$ 时两图相同。 [刊行版例 4](https://match.pmf.kg.ac.rs/electronic_versions/Match66/n1/match66n1_343-344.pdf#page=2)

## B · 第 344 页，例 4 与拉普拉斯系数结论的关系

例 4 之前把 Wiener 指数比较用于说明所引拉普拉斯系数定理的半径边界。两图的距离和比较无法据此验证拉普拉斯系数的排序。以 $n=3$ 为例，$K_3$ 的拉普拉斯非零谱为 $3,3$，$S_3$ 为 $3,1$，所以前者的 $c_1,c_2$ 分别为 $6,9$，后者分别为 $4,3$。在这个例子里，Wiener 指数较小的图具有更大的两个系数。 [短文例 4 前的说明](https://match.pmf.kg.ac.rs/electronic_versions/Match66/n1/match66n1_343-344.pdf#page=2)

半径 $1$ 的实际定义问题是 $C_{n,1}$ 的构造没有内部顶点可供附叶。可以单列 $r=1$ 并用 $S_n$ 作这一类的拉普拉斯系数极小图。任一半径 $1$ 的连通图有万能顶点，因而含同阶生成星图。每删一条生成星图以外的边，拉普拉斯矩阵减去一个半正定秩一矩阵，有序特征值逐项不增。拉普拉斯特征值均非负，故其初等对称多项式 $c_k$ 也不增。对任何多一条边的图，至少 $c_1=2|E|$ 严格大于星图。 [所引论文的构造](https://match.pmf.kg.ac.rs/electronic_versions/Match63/n1/match63n1_91-100.pdf) · [所引论文的定理 4.1](https://match.pmf.kg.ac.rs/electronic_versions/Match63/n1/match63n1_91-100.pdf#page=7)

## 例 5 与后续结果

图 1 的例 5 经逐对复算成立。$G_1$ 是菱形图在一个二度顶点接一片叶，非零距离按 $1,2,3$ 计数为 $6,3,1$，所以 $W=15$。$C_{5,3}$ 是四顶点路径在内点接一片叶，计数为 $4,4,2$，所以 $W=18$。两图半径均为 2。 [原刊图 1 与例 5](https://match.pmf.kg.ac.rs/electronic_versions/Match66/n1/match66n1_343-344.pdf#page=2)

问题 6 的半径 $1,2$ 情形已有刊行答案。半径 $1$ 的最小图为完全图。半径 $2$ 的最小值为 $\binom{n}{2}+\lceil n/2\rceil$，其极小图的补图在偶数阶时为完美匹配，在奇数阶时为一个三顶点路径和若干独立边。Cambie 还处理了阶数相对半径充分大的情形。这些结果用于说明后续进展。 [Chen、Wu、An 的半径 2 结果](https://onlinelibrary.wiley.com/doi/10.1155/2013/906756) · [Cambie 的后续结果](https://onlinelibrary.wiley.com/doi/10.1002/jgt.22644)
