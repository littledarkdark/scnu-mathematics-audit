# 0372 · On Upper Bounds for Energy of Bipartite Graphs

Bo Zhou、H. S. Ramane，*Indian Journal of Pure and Applied Mathematics* 39(6)，483–490（2008）。第 483 页列 Bo Zhou 署名华南师范大学数学系。 [作者公开的刊行版](https://www.researchgate.net/profile/Bo-Zhou-43/publication/267677030_On_upper_bounds_for_energy_of_bipartite_graphs/links/55f2741a08ae0af8ee1f8c6f/On-upper-bounds-for-energy-of-bipartite-graphs.pdf)

## A · 第 485–486 页，定理 3 的五互异特征值取等类

取八圈 $C_8$，两部各有四个顶点，$n=m=8$、第一 Zagreb 指数 $M=32$，满足原条件 $M\ge nm/4=16$。其双邻接矩阵 $C$ 可排为 $I_4$ 加上循环移位矩阵，故 $CC^T=2I_4+A(C_4)$，谱为 $(4,2,2,0)$。邻接矩阵恰有五个互异特征值 $2,\sqrt2,0,-\sqrt2,-2$，且 $C_8$ 连通、两部均正则。实际能量 $4+4\sqrt2$ 严格低于式 (1) 的 $4+4\sqrt3$。同一图也满足注释 5(ii) 的边数条件，并反驳该注释沿用的取等分类。 [定理 3](https://www.researchgate.net/profile/Bo-Zhou-43/publication/267677030_On_upper_bounds_for_energy_of_bipartite_graphs/links/55f2741a08ae0af8ee1f8c6f/On-upper-bounds-for-energy-of-bipartite-graphs.pdf#page=3) · [注释 5(ii)](https://www.researchgate.net/profile/Bo-Zhou-43/publication/267677030_On_upper_bounds_for_energy_of_bipartite_graphs/links/55f2741a08ae0af8ee1f8c6f/On-upper-bounds-for-energy-of-bipartite-graphs.pdf#page=5)

### 修正与证明

设两部大小为 $p\le q$，双邻接矩阵的全部 $p$ 个奇异值为 $\sigma_1\ge\cdots\ge\sigma_p\ge0$，含重数和零。它们的平方和为 $m$，图能量为 $2\sum_i\sigma_i$。对 $p\ge2$，Cauchy–Schwarz 给出

$$
E(G)\le f(\sigma_1),\qquad f(x)=2x+2\sqrt{(p-1)(m-x^2)},
$$

取等当且仅当 $\sigma_2=\cdots=\sigma_p$。由 $\|A\mathbf1\|^2=M$，有 $\sigma_1^2\ge M/n\ge m/p$。$f$ 在 $[\sqrt{m/p},\sqrt m]$ 上严格递减，故式 (1) 的准确取等判据为

$$
\sigma_1^2=M/n,\qquad \sigma_2=\cdots=\sigma_p.
$$

$p=1$ 时，原假设化为 $m(m+1)\ge(q+1)m$，强制 $m=q$，因此只有完全二部星图。

若 $\sigma_1^2=M/n$，则 $A^2\mathbf1=\sigma_1^2\mathbf1$，每个分量谱半径均为 $\sigma_1$，且无孤立点。若 $\sigma_2=0$，全图只有一个秩一分量，即 $K_{p,q}$。若 $\sigma_2=\sigma_1$，每个连通分量只有一个正奇异值，因为最大奇异值在分量内单重。每个分量均为秩一的完全二部图。全矩阵有 $p$ 个正奇异值，故有 $p$ 个分量，各占较小侧的一个顶点。各分量谱半径相同，得到 $p$ 个 $K_{1,q/p}$ 的不交并，其中 $p\mid q$。

若 $\sigma_1>\sigma_2>0$，最大奇异值单重，且每个分量都含该值，故图连通。由 $A^2\mathbf1=\sigma_1^2\mathbf1$，两侧的全一向量分别是两个 Gram 矩阵的最大特征向量。将一侧的全一向量乘以 $C$ 或 $C^T$，其像必与另一侧的全一向量成比例，所以两部各有固定度。对这样的半正则图，余下 $p-1$ 个奇异值都等同且非零，等价于

$$
CC^T=(r-\lambda)I_p+\lambda J_p,\qquad 0<\lambda<r,
$$

其中 $r$ 为较小侧的公共度，$\lambda$ 为其任意两顶点的公共邻点数。反向由此 Gram 形式和半正则性得到两个取等条件。$p=q$ 时为对称设计的关联图。$p<q$ 时，刊行的五互异谱类必须补上 $\operatorname{rank}C=p$。例如 $K_4$ 的顶点与无向边构成的关联图有 $p=4,q=6$、$CC^T=2I_4+J_4$，确实取等。

## B · 第 485 页，引理 2 的谱半径漏写平方

取星图 $K_{1,4}$，有 $\lambda_1=2$，而 $\max_{d_u>0}(d_u+a_u-1)=4$，其中 $a_u$ 为邻点平均度。正确左端是 $\lambda_1^2$。事实上，在森林内取正度顶点 $u$，$A^2$ 在 $N(u)$ 对应的主子矩阵的对角元是邻点的度，非对角元均为 $1$。用 $N(u)$ 的指示向量计算 Rayleigh 商，就得到 $\lambda_1^2\ge d_u+a_u-1$。若取等，该指示向量为 $A^2$ 的最大特征向量，故其分量不存在距 $u$ 为三步的顶点，且 $u$ 的所有邻点度数相同。这个分量正是原文定义的某个 $T_{b,c}$。 [引理 2](https://www.researchgate.net/profile/Bo-Zhou-43/publication/267677030_On_upper_bounds_for_energy_of_bipartite_graphs/links/55f2741a08ae0af8ee1f8c6f/On-upper-bounds-for-energy-of-bipartite-graphs.pdf#page=3)

## A · 第 487–489 页，定理 4 的森林取等类

奇数阶的最后一类应为

$$
T_{b,2}\sqcup \frac{n-2b-1}{2}K_2,\qquad 1\le b\le (n-1)/2 .
$$

刊行版将 $K_2$ 的个数写成 $n-2b-1$。例如取 $T_{2,2}\sqcup K_2=P_5\sqcup K_2$，有 $n=7,m=5,s=\max_{d_u>0}(d_u+a_u-1)=3$，正邻接谱为 $(\sqrt3,1,1)$。能量与式 (4) 上界同为 $2\sqrt3+4$，而刊行图式在 $n=7,b=2$ 时会给出一个九顶点图。 [定理 4](https://www.researchgate.net/profile/Bo-Zhou-43/publication/267677030_On_upper_bounds_for_energy_of_bipartite_graphs/links/55f2741a08ae0af8ee1f8c6f/On-upper-bounds-for-energy-of-bipartite-graphs.pdf#page=5)

设 $k=\lfloor n/2\rfloor$，以零补足 $k$ 个非负谱槽位。$k=1$ 的图直接取等。对 $k\ge2$，应用与定理 3 相同的 Cauchy–Schwarz。因森林 $m\le n-1$，若最大度至少为 $2$ 则 $s\ge2\ge m/k$。若最大度为 $1$，则 $s=1\ge m/k$。由修正的引理 2，式 (4) 成立，取等当且仅当 $\lambda_1^2=s$，且余下 $k-1$ 个槽位相同。

余下槽位为零时，取等图是一个星图加孤立点。余下槽位和首槽位相同且为正时，各非平凡分量均为秩一完全二部树。具体地，每个非平凡分量都是同边数星图，且有 $k\ge2$ 个此类分量。全图的零特征值重数只能为 $0$ 或 $1$，因此这些同阶星图都必须没有零特征值，即每个分量都是一条边。全图为完美匹配，或近完美匹配加一个孤立点。

最后，若首槽位严格大于共同的正余槽位，则达到 $s$ 的分量 $T_{b,c}$ 已占用唯一的最大正特征值。它不能是 $K_2$，因为此时首槽位为 $1$，而其他有边分量的谱半径至少为 $1$。对 $c\ge2$，$T_{b,c}$ 的双邻接 Gram 矩阵为 $(c-1)I_b+J_b$，其邻接矩阵的零特征值重数为 $b(c-2)+1$。对 $c=1$，它是星图 $K_{1,b}$，零特征值重数为 $b-1$。由于全图的零特征值重数至多为 $1$，此处只能为奇数阶，且该分量为 $T_{b,2}$ 或与 $T_{1,2}$ 同构的 $T_{2,1}$。所有其他分量均须满秩且其正特征值相同，因此只能是 $K_2$，给出修正的分量数。反向由这些图的谱与 $s$ 直接验证。 [刊行证明末页](https://www.researchgate.net/profile/Bo-Zhou-43/publication/267677030_On_upper_bounds_for_energy_of_bipartite_graphs/links/55f2741a08ae0af8ee1f8c6f/On-upper-bounds-for-energy-of-bipartite-graphs.pdf#page=7) · [复算程序，需 NumPy](verify-0372.py)
