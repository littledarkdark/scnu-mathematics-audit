# 0437 · On the Minimum Number of Hamilton Cycles in Hamiltonian Threshold Graphs: A Simple Proof

Chengli Li、Feng Liu，*Electronic Journal of Combinatorics* 33（2026），P4.25，DOI 10.37236/15076。第一作者署华南师范大学数学科学学院。 [刊行版](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v33i4p25/pdf)

## B · 第 3–4 页，引理 4 的单点例外

$K_1$ 按通常定义连通。刊行引理在连通时令 $U_0$ 为空，但其余分组每对都非空，因此无论组数为零还是为正都不能容纳该唯一顶点。将连通刻画注明 $n\ge2$，并单列 $K_1$。逐点构造阈值图时，末尾若有孤立块且至少两点则不连通，末尾为支配块时有全邻点。

主结论中的生成子图可显式编号。对哈密顿阈值图，把独立侧 $u_1,\ldots,u_a$ 按嵌套邻域排序，使其邻域都是团侧序列 $w_1,\ldots,w_b$ 的前缀。由哈密顿圈知 $a\le b$。若 $j<n/2$ 且 $d(u_j)\le j$，删去 $N(u_j)$ 后至少有 $j$ 个孤立点及另一个点，违反 1-韧性。偶数阶 $j=a=b$ 时，前一点已要求团侧全是邻点。赋 $u_j$ 编号 $j$、$w_r$ 编号 $n+1-r$，所有不同编号和至少为 $n$ 的边都存在，这给刊行 $G_n$。$G_{n+2}$ 的编号 1 恰邻接 $n+1,n+2$，删去 1 与 $n+2$ 并接回断边，将每个圈压缩成 $G_n$ 的一个无向哈密顿圈。逆向可任选 $n+1$ 的两个圈邻点之一来展开，故 $h(n+2)=2h(n)$。$h(3)=h(4)=1$，得到 $2^{\lfloor(n-3)/2\rfloor}$。

[原记录第 7144 行](audit-18.txt#L344)
