# 0411 · The Bounds of Spectral Radius of Graphs with a Given Size of Independent Set

Xuezhong Tan、Bolian Liu，*Ars Combinatoria* 88（2008），97–107。第二作者刊行署名华南师范大学数学系。 [刊行版](https://combinatorialpress.com/article/ars/Volume%20088/volume-88-paper-9.pdf)

## S · 第 104–106 页，按匹配数给出的谱半径上界

取 $n=6,k=2$，令 $G=K_2\vee 4K_1$。每条边碰到两中心之一，且存在两条独立边，故匹配数恰为 2。其商矩阵给谱半径 $(1+\sqrt{33})/2>10/3$。刊行候选是 $K_4$ 在一个顶点挂两片叶，其谱半径为 $x^3-2x^2-5x+4$ 的最大根。该多项式在 3 与 $10/3$ 的值分别是 $-2$ 和 $58/27$，在 $x\ge3$ 严格递增，故原上界失败。

修正后的连通图结果如下。记 $\ell=n-2k$。$\ell=0,1$ 时取 $K_n$；$\ell\ge2$ 时，$n<3k$ 的极值图是 $K_{2k}$ 在一点挂 $\ell$ 片叶，$n\ge3k$ 的极值图是 $K_k\vee (n-k)K_1$。当 $k=1$ 时两种写法都给星。

由 Tutte–Berge 公式取集 $S$ 使 $G-S$ 有 $s+\ell$ 个奇分量，其中 $s=|S|$，由连通性及 $\ell\ge2$ 得 $1\le s\le k$。把偶分量并入一个奇分量，补齐各分量和 $S$ 内部、以及 $S$ 至其余各点的边，保留 Tutte–Berge 上界 $k$ 和原匹配，故匹配数仍为 $k$。Perron 向量在奇团上的分量随团的大小递增。若两个奇团都不小于三点，把较小者两点移到最大奇团，使用旧 Perron 向量比较 Rayleigh 商，因新添的边数更多且相邻坐标不小，谱半径严格提高。奇分量数不变，也可保持匹配数 $k$。故只需比较 $H_s=K_s\vee(K_{2k-2s+1}\sqcup(\ell+s-1)K_1)$。

消去三个部集的 Perron 坐标得到 $x+1=F_x(s)$，其中
$$F_x(s)=\frac{s(x+1)}{x-2k+2s}+\frac{s(\ell+s-1)}{x}.$$
在 $x=\max(\rho(H_1),\rho(H_k))>2k-1$ 处，若 $x\ge2k$，$F_x(s)$ 严格递增，否则严格凸。故所有内点都低于两端中较大者；把方程的第一项中的 $s$ 分离到左端后，左端随 $x$ 增加、右端随 $x$ 递减，给出谱半径比较。令 $z=\rho(H_k)$，则 $z^2-(k-1)z-k(n-k)=0$。$\ell\le k-1$ 时 $z\le2k-1<\rho(H_1)$；$\ell\ge k$、$k\ge2$ 时 $z>2k-1$。代入 $H_1$ 的商矩阵特征多项式，得到 $(k-1)[\ell(z+2-k)-k^2]>0$。删去全邻点后由交错性知 $H_1$ 第二大特征值至多 $2k-2$，因此正值迫使 $z>\rho(H_1)$。这证明切换点与唯一性。

有关一般图的极值结果及连通性限制可对照已有研究。[一般图的极值](https://doi.org/10.1016/j.laa.2006.09.014) · [连通图与 $A_\alpha$ 谱半径](https://arxiv.org/abs/2203.13415)

[原记录第 6570 行](audit-17.txt#L170)
