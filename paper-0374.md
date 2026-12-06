# 0374 · A Laplacian-Energy-Like Invariant of a Graph

Jianping Liu、Bolian Liu，*MATCH Communications in Mathematical and in Computer Chemistry* 59(2)，355–372（2008）。两位作者均在刊行版首页署名华南师范大学数学科学学院。 [期刊全文](https://match.pmf.kg.ac.rs/electronic_versions/Match59/n2/match59n2_355-372.pdf)

## A · 第 363 页，定理 3.3 的取等图

原文称上界

$$
LEL(G)\le\sqrt{\Delta+1}+\sqrt{(n-2)(2m-\Delta-1)}
$$

仅在 $K_n$ 取等。取路径 $P_3$，谱为 $(3,1,0)$，上界和实际值均为 $\sqrt3+1$。取 $K_2\sqcup K_1$，谱为 $(2,0,0)$，两边也都为 $\sqrt2$。正确的取等图为 $K_n$、$n$ 顶点星图和 $K_2\sqcup(n-2)K_1$，低阶同构重复只计一次。 [刊行定理 3.3](https://match.pmf.kg.ac.rs/electronic_versions/Match59/n2/match59n2_355-372.pdf#page=9)

### 命题 2.3 及定理 3.3 的证明

设 $m>0$，$r=n-p$ 是正特征值个数，$p$ 为分量数。$r=1$ 对应一条边加孤立点，可直接验证。对 $r\ge2$，Cauchy–Schwarz 给出

$$
LEL(G)\le F(\mu_1),\qquad F(x)=\sqrt{x}+\sqrt{(r-1)(2m-x)}.
$$

第 358 页在作单调性比较时把对应的系数用成了 $n-1$。实际函数 $F$ 在 $[2m/r,2m]$ 上严格递减。一个 $h$ 阶分量的边数 $m_i$ 满足 $2m_i\le\min\{h(h-1),h\Delta\}\le(h-1)(\Delta+1)$，故 $2m/r\le\Delta+1$。取最大度顶点和相邻边所组成的星，再利用加边使拉普拉斯矩阵在半正定序下不减，得到 $\mu_1\ge\Delta+1$。因此 $F(\mu_1)\le F(\Delta+1)$，即命题 2.3。 [命题 2.3 刊行证明](https://match.pmf.kg.ac.rs/electronic_versions/Match59/n2/match59n2_355-372.pdf#page=4)

取等要求 $\mu_1=\Delta+1$，且余下正谱值相同。如果所有正谱值等于 $\Delta+1$，每个有边分量的拉普拉斯矩阵都是 $c(I-J/h)$，其中 $c=\Delta+1$、$h$ 为分量阶数、$J$ 为全一矩阵。由非对角元的取值知每个分量都是 $K_{\Delta+1}$。

若最大谱值单重、余下正谱值均为 $t<\Delta+1$，令 $C$ 为最大度顶点所在分量。在该顶点赋值 $\Delta$，其相邻点赋值 $-1$，其余赋零。以此向量计算 Rayleigh 商时，原星的边已贡献比值 $\Delta+1$，若邻点相连至星外，商会严格超过 $\Delta+1$。因此 $C$ 有 $h=\Delta+1$ 个顶点，且存在全邻点。此时 $C$ 的补图有两个连通分量，非零拉普拉斯特征值均为 $h-t$。其中一个分量是全邻点对应的孤立点，另一分量因所有正谱值相同而是 $K_\Delta$。由此 $C$ 为星图、$t=1$。其他分量不可能有边，因为任一含边分量的最大拉普拉斯特征值至少为 $2$。两类取等图反向均可直接验谱。

定理 3.3 将 $r-1$ 放宽为 $n-2$。仅当图连通或 $2m=\Delta+1$ 时保留等号。后一情形结合 $\Delta\le m$ 强制 $m=\Delta=1$，即一条边加孤立点。

## B · 第 362–364 页，定理 3.1 的边界和上界比较

定理 3.1 的上界 $\sqrt{2m(n-1)}$ 在 $m=0$ 时恒取等。若 $m>0$，对 $n-1$ 个谱值使用 Cauchy–Schwarz。取等时这些谱值相等且为正，所以图连通，且 $L=c(I-J/n)$。由非对角元得 $c=n$，图为 $K_n$。因此无边图也应列入取等情形。 [刊行定理 3.1](https://match.pmf.kg.ac.rs/electronic_versions/Match59/n2/match59n2_355-372.pdf#page=8)

第 364 页比较两个上界时，将 $2m+(n-1)(\Delta+1)$ 与 $2\sqrt{2m(n-1)(\Delta+1)}$ 的不等号方向写反。直接对向量 $(1,\sqrt{n-2})$ 和 $(\sqrt{\Delta+1},\sqrt{2m-\Delta-1})$ 用 Cauchy–Schwarz，即得定理 3.3 的上界不大于定理 3.1 的上界。有边时，两上界相等要求 $2m=(n-1)(\Delta+1)$，结合 $2m\le n\Delta$ 得 $\Delta=n-1$ 且图正则，故为完全图。 [刊行版第 364 页](https://match.pmf.kg.ac.rs/electronic_versions/Match59/n2/match59n2_355-372.pdf#page=10)

## B · 第 365–366 页，定理 4.2 的最小值证明

原证明得到 $LEL(G)\ge\sqrt{\mu_1}+n-2$，并指出 $\mu_1\le n$。由此无法推出定理所需的 $\sqrt n+n-2$。例如 $P_4$ 的最大拉普拉斯特征值为 $2+\sqrt2<4$。原定理可以用树的生成森林证明。 [刊行证明末页](https://match.pmf.kg.ac.rs/electronic_versions/Match59/n2/match59n2_355-372.pdf#page=12)

连通图从生成树加边时，有序拉普拉斯谱逐项不减，且迹严格增加，故每加一条边 $LEL$ 都严格上升。对树 $T$，记 $c_k$ 为其拉普拉斯特征值的第 $k$ 个基本对称多项式。利用关联矩阵和 Cauchy–Binet，$c_k$ 等于对所有 $k$ 边子集求和，每项为该子集所成生成森林各分量阶数 $h_i$ 的乘积。具体地，所选边的关联 Gram 矩阵按分量分块，矩阵树定理给出每个树分量的非零拉普拉斯特征值乘积 $h_i$，孤立点的空积为 $1$。

每个乘积满足 $\prod_i h_i\ge 1+\sum_i(h_i-1)=k+1$。星树的任意边子集至多产生一个非平凡分量，因此每一项都达到该下界。非星树必有两条不相交的边，此时 $c_2$ 严格大于星树的对应系数。利用

$$
\sqrt{x}=\frac{1}{2\pi}\int_0^\infty t^{-1/2}\log(1+x/t)\,dt
\qquad (x\ge0),
$$

可将 $LEL$ 写为对 $\log(\sum_k c_kt^{-k})$ 的正权积分。该积分恒等式可对 $x>0$ 求导后从 $0$ 积分得到。由系数逐项比较，星树唯一取得最小值 $LEL(K_{1,n-1})=\sqrt n+n-2$。$n=1$ 时为单点图，直接有 $LEL=0$。 [复算程序，需 NumPy](verify-0374.py)
