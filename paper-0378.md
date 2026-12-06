# 0378 · E–L Equienergetic Graphs

Jianping Liu、Bolian Liu，*MATCH Communications in Mathematical and in Computer Chemistry* 66(3)，971–976（2011）。刊行版首页列两位作者署名华南师范大学数学科学学院。 [期刊全文](https://match.pmf.kg.ac.rs/electronic_versions/Match66/n3/match66_971-976.pdf)

## C · 第 973 页，扩张图定义

定义的第二个端点误写成 $y\in V_u$，应为 $y\in V_v$。替换后的每个 $V_u$ 是独立集。对原图每条边 $uv$，添加 $V_u$ 与 $V_v$ 之间的所有边。刊行版随后给出的边数 $t^2m$ 和谱公式均对应此修订。 [刊行版第 973 页](https://match.pmf.kg.ac.rs/electronic_versions/Match66/n3/match66_971-976.pdf#page=3)

设 $A$ 为原图邻接矩阵，$D$ 为度矩阵，$J_t$ 为全一矩阵。修订后 $A'=A\otimes J_t$，$L'=tD\otimes I_t-A\otimes J_t$。在每块取常值的子空间上，两矩阵分别作用为 $tA$ 和 $tL$。在各块零和子空间上，它们分别作用为零和 $td_u I$，每块的维数为 $t-1$。因此

$$
 E(G^{(t)})=tE(G),\qquad LE(G^{(t)})=tLE(G)+t(t-1)\sum_u|d_u-2m/n|.
$$

按第 973 页图示重建，$G_{710}=K_1\vee (C_4\sqcup 2K_1)$，$G_{711}$ 由 $K_{2,5}$ 在五点一侧添加一条边得到。两图的邻接特征多项式分别为 $x^3(x+2)^2(x^2-4x+2)$ 和 $x^3(x+1)(x+3)(x^2-4x+2)$，共同能量为 $8$。拉普拉斯谱分别为 $(7,5,3,3,1,1,0)$ 和 $(7,5,4,2,2,2,0)$。用各自的平均度 $20/7$、$22/7$ 计算，两图的拉普拉斯能量均为 $92/7$，度的绝对偏差和均为 $52/7$。

因此扩张后共同能量为 $8t$，共同拉普拉斯能量为 $(52t^2+40t)/7$。两图仍连通、非正则，且边数分别为 $10t^2$ 和 $11t^2$，故非同构。定理 2.2 保留原结论。 [刊行版第 974 页](https://match.pmf.kg.ac.rs/electronic_versions/Match66/n3/match66_971-976.pdf#page=4) · [精确复算程序](verify-0378.py)

## C · 第 972 页，六顶点例子的指代

原例按度数列举六顶点的 2、3、4 正则图，没有指明采用哪一个三正则图。连通的三正则图 $K_{3,3}$ 的邻接谱为 $(3,-3,0,0,0,0)$，所以 $E=LE=6$。可将原例明确写成 $C_6$、三棱柱图和 $K_{2,2,2}$，它们的度依次为 2、3、4，且 $E=LE=8$。 [刊行版第 972 页](https://match.pmf.kg.ac.rs/electronic_versions/Match66/n3/match66_971-976.pdf#page=2)
