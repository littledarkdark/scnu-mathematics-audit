# 0407 · On Sum-Balaban Index

Rundan Xing、Bo Zhou、Ante Graovac，*Ars Combinatoria* 104（2012），211–223。首页列前两位作者署华南师范大学数学系。 [刊行版](https://combinatorialpress.com/article/ars/Volume%20104/volume-104-paper-18.pdf)

## A · 第 213 页，定理 2.2 的二部图上界

取 $K_{2,2}$，则每个顶点距离和为 4，$n=m=4$、$\mu=1$。指标值 $J_e=(4/2)(4/\sqrt8)=2\sqrt2$，大于刊行右端 $4/\sqrt3$。

令二部大小为 $p,q$，对应最大度为 $\Delta_A,\Delta_B$。同部其余点至少距 2、异部非邻点至少距 3，所以第一部的 $D_u\ge2p+3q-2-2d_u$，另一部交换 $p,q$。令 $U=2p+3q-2-2\Delta_A$、$V=2q+3p-2-2\Delta_B$。Cauchy–Schwarz 与 $1/(D_u+D_v)\le(1/D_u+1/D_v)/4$ 给
$$\left[\sum_{uv\in E}(D_u+D_v)^{-1/2}\right]^2\le\frac m4\sum_u\frac{d_u}{D_u}.$$
因为 $d/(c-2d)$ 在这里的范围严格递增，可用每部的最大度替换，得到 $J_e\le\frac{m\sqrt m}{2(\mu+1)}\sqrt{p\Delta_A/U+q\Delta_B/V}$。取等须两部各自等度、直径至多三且 $U=V$，这三个条件也足以使以上各步取等。四圈在修订式取等。

第 217 页的归约也有一个边界。中心带三条两边长支路的七点树，经逐次折叠最终只能得到证明中原本排除的双星。应在剩三个非叶点处停下并按端点邻叶数量分案。证明和另两个候选树的精确比较见原记录。

[原记录第 6481 行](audit-17.txt#L81)
