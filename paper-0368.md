# 0368 · On sum of powers of the Laplacian eigenvalues of graphs

Bo Zhou，*Linear Algebra and its Applications* 429(8–9)，2239–2246（2008）。首页列作者署名华南师范大学数学系。 [出版方与 DOI](https://doi.org/10.1016/j.laa.2008.06.023) · [作者公开的刊行版](https://www.researchgate.net/publication/223124113_On_sum_of_powers_of_the_Laplacian_eigenvalues_of_graphs)

## S · 第 2241–2242 页，定理 1 的负幂和

令 $s_\alpha(G)$ 为正拉普拉斯特征值的 $\alpha$ 次幂和，含重数。取 $G=K_2\sqcup K_1$，连接两个分量得到 $G'=P_3$。两图的拉普拉斯谱分别为 $(2,0,0)$ 和 $(3,1,0)$。当 $\alpha=-1$，加边后 $s_{-1}$ 从 $1/2$ 升至 $4/3$。原定理 (i) 声称严格下降，且 (ii) 会对 $G$ 给出错误下界 $s_{-1}(G)\ge2/3$。一般 $\alpha<0$ 时，也有 $s_\alpha(P_3)=1+3^\alpha>2^\alpha=s_\alpha(G)$。 [定理 1](https://www.researchgate.net/publication/223124113_On_sum_of_powers_of_the_Laplacian_eigenvalues_of_graphs#:~:text=For%20any%20non-complete%20graph)

### 正确的加边规律

记原谱和新谱分别为 $\mu_1\ge\cdots\ge\mu_n$ 和 $\nu_1\ge\cdots\ge\nu_n$。新增边的端点为 $u,v$，则 $L(G')=L(G)+bb^T$，其中 $b=e_u-e_v$。秩一交错给出 $\nu_i\ge\mu_i\ge\nu_{i+1}$（$1\le i<n$），并有 $\nu_n\ge\mu_n$。

- 端点在同一分量时，正特征值个数保持不变。每个正特征值弱增，且迹增加 $2$，故至少一个严格增加。因此 $\alpha<0$ 时幂和严格下降。
- 端点在不同分量时，正特征值个数由 $r$ 增为 $r+1$。对 $1\le i\le r$，有 $0<\nu_{i+1}\le\mu_i$，故 $\nu_{i+1}^{\alpha}\ge\mu_i^\alpha$。再加上 $\nu_1^\alpha>0$，得到幂和严格上升。这也覆盖原图无边的情况。

当 $\alpha>0$ 时可将零特征值加入求和，逐项比较及迹的严格增加仍给出原定理的严格递增结论。

### 负幂和的正确极小值

连通图可以在分量内不断加边至 $K_n$，因此原下界 $(n-1)n^\alpha$ 对连通图成立，且恰在 $K_n$ 取到。对所有至少有一条边的 $n$ 顶点简单图，修正下界为

$$
\min\{2^\alpha,\ (n-1)n^\alpha\}.
$$

把每个非平凡分量补成完全图，只会降低幂和。一个 $k$ 顶点完全分量贡献 $h(k)=(k-1)k^\alpha$。每个非平凡分量的贡献为正，故达到全局最小值时只有一个此类分量。由 $h'(x)=x^{\alpha-1}[(1+\alpha)x-\alpha]$，在 $[2,n]$ 上，若 $\alpha\ge-1$ 则导数为正，若 $\alpha<-1$ 则括号严格递减。因此最小值取自端点，对应 $K_2\sqcup(n-2)K_1$ 和 $K_n$。两端同值时两类都取等。允许无边图时，最小值为 $0$，恰由无边图取到。

## A · 第 2245 页，平方和上界的取等图

取 $G=K_3\sqcup K_1$。其拉普拉斯谱为 $(3,3,0,0)$，$s_2(G)$ 和刊行上界 $m(2m/(n-1)+n)$ 同为 $18$，但 $G$ 不在刊行取等分类中。正确的取等图为无边图、$K_n$、$K_{1,n-1}$ 和 $K_{n-1}\sqcup K_1$，其中低阶同构重复只计一次。含边图的分类已见 Das 的定理 3.6。 [刊行版上界](https://www.researchgate.net/publication/223124113_On_sum_of_powers_of_the_Laplacian_eigenvalues_of_graphs#:~:text=2245) · [Das 定理 3.6](https://imi.pmf.kg.ac.rs/kjm/pub/12617119089178_3.pdf#page=10)

### 局部不等式重证

固定一个度为 $d>0$ 的顶点 $v$。令 $S=N(v)$、$T=V(G)\setminus(S\cup\{v\})$、$t=|T|$。分别记 $S$ 内、$S$ 与 $T$ 间、$T$ 内的边数为 $a,b,c$。邻点平均度为 $M(v)=1+(2a+b)/d$。用 $m=d+a+b+c$ 展开，得

$$
d(n-1)\left(n-2+\frac{2m}{n-1}-d-M(v)\right)
=dt(n-3)-2ta+(d-t)b+2dc.
$$

由 $a\le d(d-1)/2$，右侧不小于 $dt(t-1)+(d-t)b+2dc$。若 $d\ge t$，该量非负。若 $d<t$，再用 $b\le dt$，该量不小于 $dt(d-1)+2dc\ge0$。故逐点有 $d+M(v)\le n-2+2m/(n-1)$。以度数为权相加，利用 $\sum_v d_v(d_v+M(v))=2\sum_v d_v^2$，再加上 $2m$，即得平方和上界。

取等要求每个正度顶点的局部不等式均取等。设 $n\ge4$ 且存在 $d>0,t>0$ 的顶点。若 $d\ge t$，取等要求 $t=1$，于是 $d=n-2>1$，再得 $a=d(d-1)/2$、$b=c=0$，对应 $K_{n-1}\sqcup K_1$。若 $d<t$，取等要求 $d=1$、$b=dt$、$c=0$，对应全阶星图。若所有正度顶点均邻接全体其他顶点且图有边，则为完全图。无边图直接取等，$n=2,3$ 时逐图核对得到同一分类。反向代入度数即可验证四类都取等。

程序精确枚举了 $2$ 至 $6$ 个顶点的 $33\,866$ 张标号图，其中 $46$ 张达到平方和上界，并用四个负指数对 $5\,325$ 次加边做了数值核查。 [复算程序，需 NumPy](verify-0368.py)

## C · 第 2244 页，定理 4–5 证明中的谱记号

中间取等条件应为 $\mu_1=2\sqrt{Z(G)/n}$，其中 $\mu_1$ 是最大拉普拉斯特征值，$Z(G)=\sum_v d_v^2$。原文写作 $\lambda_1$，即最大邻接特征值。例如 $K_{2,2}$ 有 $Z(G)=16$、$\mu_1=4$、$\lambda_1=2$，且确实取到两个定理的界。用 $\mu_1$ 后，原证明可由引理 6 得正则性，再由至多三个互异拉普拉斯特征值得直径至多 $2$，故异侧顶点两两相邻。原定理的平衡完全二部图取等分类成立。 [定理 4–5 的刊行证明](https://www.researchgate.net/publication/223124113_On_sum_of_powers_of_the_Laplacian_eigenvalues_of_graphs#:~:text=Theorem%205)
