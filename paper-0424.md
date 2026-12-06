# 0424 · The Generalized (Terminal) Wiener Polarity Index of Generalized Bethe Trees and Coalescence of Rooted Trees

Yang Wu、Fuyi Wei、Bolian Liu、Zhen Jia，*MATCH* 70（2013），603–620。第三作者署华南师范大学数学科学学院。本条检查该论文本身的第 4–5 节。 [刊行版](https://match.pmf.kg.ac.rs/electronic_versions/Match70/n2/match70n2_603-620.pdf)

## A · 第 614 页，定理 4.3 的二度情形

$d=2$ 的树是 $2\ell+1$ 点路径，$W_k=\max(2\ell+1-k,0)$。例如 $\ell=k=3$ 时 $W_k=4$。刊行闭式含 $d-2$ 作分母，应对 $d\ge3$ 使用并另列路径。也可使用统一有限和。记 $b=d-1$，深度 $t$ 的点数 $M_0=1$、$M_t=db^{t-1}$。祖先与后代的对数为 $db^{k-1}\sum_{t=0}^{\ell-k}b^t$。其余点对按最近共同祖先计数：祖先深度为 $t$ 时，从其 $c_t$ 个孩子中选两枝并固定枝的顺序；下行距离 $i,j\ge1$ 满足 $i+j=k$、$i,j\le\ell-t$，每组给 $b^{k-2}$ 对。乘 $M_t\binom{c_t}{2}$ 后对深度求和，其中 $c_0=d$，其余 $c_t=b$。

## A · 第 615、619 页，定理 5.1 的合并公式

把 $P_4$ 的一个内点与 $K_1$ 的根合并，公共根依然是二度点，两个二度点之间的距离仍为 1。刊行分案遗漏该情形。另把以叶为根的三叶星与两个端点作根的单边图合并，两个三度点相邻，故 $TW_3=1$；第 619 页的一个中间等式丢弃新根贡献，给 0。

令第 $i$ 块原有 $N_i$ 个 $k$ 度点，它们到根的距离和为 $D_i$。合并后实际有 $N$ 个 $k$ 度点。统一公式是 $TW_k(T)=\sum_i TW_k(T_i)+\sum_i D_i(N-N_i)$。证明可把每个原根先从 $k$ 度点集合去掉。若第 $i$ 块原根满足度数要求，块内应减去 $D_i$。跨块的两点距离是两个根距之和。合并后的根若取得资格，再加 $\sum_iD_i$。每个 $D_i$ 的净系数化简为 $N-N_i$，涵盖所有根状态。

[原记录第 6857 行](audit-18.txt#L57)
