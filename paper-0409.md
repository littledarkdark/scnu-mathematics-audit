# 0409 · A Note on the Randić Spectral Radius

Bolian Liu、Yufei Huang、Jingfang Feng，*MATCH* 68（2012），913–916。第一、三作者刊行署名华南师范大学数学科学学院。 [刊行版](https://match.pmf.kg.ac.rs/electronic_versions/Match68/n3/match68n3_913-916.pdf)

## A · 第 914–916 页，谱半径范围与范数链

定理 2.1 对单点连通图为假，按定义其 Randić 矩阵是 $[0]$。连通且至少两点时，$R=D^{-1/2}AD^{-1/2}$ 相似于行随机矩阵 $D^{-1}A$，且 $R\sqrt d=\sqrt d$，故谱半径为 1。

注记 1 的范数比较在 $P_4$ 上取 $\alpha=-2$、$p=2$ 便失效。按路径的反射对称取端点和内点两个坐标，$R$ 作用为矩阵 $\bigl(\begin{smallmatrix}0&1/\sqrt2\\1/\sqrt2&1/2\end{smallmatrix}\bigr)$，$L^{(1)}$ 与 $(1,6-4\sqrt2)$ 成比例。令 $\gamma=\|R^2L^{(1)}\|/\|RL^{(1)}\|$、$\beta=\|R^2\mathbf1\|/\|R\mathbf1\|$。直接乘得
$$\gamma^2=\frac{337/8-117\sqrt2/4}{95/2-33\sqrt2},\qquad\beta^2=\frac{17/16+5\sqrt2/8}{5/4+\sqrt2/2}.$$
两分母为正，交叉相减的分子为 $(162\sqrt2-227)/16>0$。所以 $\gamma<\beta$。

对同一个种子 $v$，谱分解给 $u_k=\|R^k v\|^2=\sum_i c_i^2|\rho_i|^{2k}$，由 Cauchy–Schwarz 可得 $u_k^2\le u_{k-1}u_{k+1}$。因此同种子的相邻范数比随迭代不减，且至多为 1。固定 $\alpha=1,p\ge1$ 或 $\alpha=0,p\ge2$ 时，可由同种子单调性保留与 $\beta$ 的比较。注记 2 的 $x+\sqrt{(n-1)(T-x^2)}$ 只在 $x\ge\sqrt{T/n}$ 的实数定义域上递减。在此反例中两个范数比均在递减段，故注记的后一比较也反向。推论 2.3 的能量上界可对其余 $n-1$ 个特征值直接应用 Cauchy–Schwarz。

[原记录第 6534 行](audit-17.txt#L134)
