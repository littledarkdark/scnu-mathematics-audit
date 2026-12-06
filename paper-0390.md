# 0390 · Energy of a Graph

Bo Zhou，*MATCH Communications in Mathematical and in Computer Chemistry* 51，111–118（2004）。刊行扫描件首页列作者署名华南师范大学数学系。令 $E(G)$ 为邻接特征值绝对值之和，$n,m$ 分别为顶点数和边数，$Z=\sum_i d_i^2$。 [期刊目录](https://match.pmf.kg.ac.rs/content51.htm) · [刊行扫描件](https://match.pmf.kg.ac.rs/electronic_versions/Match51/match51_111-118.pdf)

## B · 第 114、116 页，注记 1 和 2 的稀疏图代入

沿用原文的

$$F(x)=x+\sqrt{(n-1)(2m-x^2)},\qquad H(x)=2x+\sqrt{(n-2)(2m-2x^2)}.$$

设 $a=2m/n$，$s=\sqrt{Z/n}$。两处注记分别用 $F(s)\le F(a)$ 和 $H(s)\le H(a)$ 复得式 (1)、(2)。取 $G=2K_2\sqcup 3K_1$，则 $n=7,m=2,Z=4$，$0<a=4/7<s=\sqrt{4/7}$。$F$ 与 $H$ 在各自非负实定义区间上的唯一最大点都为 $\sqrt{2m/n}=s$。于是两条刊行比较均严格反向，且 $F(s)=H(s)=\sqrt{28}$。 [刊行版注记 1](https://match.pmf.kg.ac.rs/electronic_versions/Match51/match51_111-118.pdf#page=4) · [刊行版注记 2](https://match.pmf.kg.ac.rs/electronic_versions/Match51/match51_111-118.pdf#page=6)

两条能量界本身可以保留。若 $2m\ge n$，则 $s\ge a\ge\sqrt{2m/n}$，两函数在所需区间上递减。若 $0<2m<n$，邻接矩阵可分解为 $m$ 个单边邻接矩阵，迹范数的三角不等式给出 $E(G)\le2m$。写 $k=2m$，将 $F(k/n)\ge k$ 的线性项移到另一侧并平方，得到 $k\ge k^2/n$。当 $n>2$ 时同理验证 $H(k/n)\ge k$，平方后也是 $k\ge k^2/n$。无边图能量为零，二阶情形可直接代入。

## B · 第 117 页，注记 3 情形 2 的等式

Cauchy–Schwarz 的中间项应是 $Z/n$。此后使用的等式 $H(1)=2m$ 一般不成立。上述图满足 $Z/n=4/7<2m/(n-1)=2/3$，但 $H(1)=2+\sqrt{10}\ne4$。 [刊行版注记 3](https://match.pmf.kg.ac.rs/electronic_versions/Match51/match51_111-118.pdf#page=7)

取原情形的奇数阶 $n\ge3$ 和条件 $Z/n<2m/(n-1)$。将 Cauchy–Schwarz 与此条件合并，得 $2m<n^2/(n-1)$，所以偶数 $2m\le n+1$。若 $2m=n+1$，则 $Z<n+3$，而 $Z-2m=\sum_i d_i(d_i-1)$ 为非负偶数，只能有 $Z=2m$。这迫使每个度数至多为 1，与度数和 $n+1$ 矛盾。因此 $2m\le n-1$，进而

$$2m\le Z<\frac{2mn}{n-1}\le2m+1.$$

于是 $Z=2m$。这又迫使每点的度数至多为 1，所以原情形中的图恰为非空匹配加孤立点。反过来，任一奇数阶非空匹配加孤立点满足该严格条件。每条匹配边贡献两个特征值 $1,-1$，故每个该情形的图都有 $E(G)=2m$。
