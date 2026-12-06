# 0375 · A Survey on the Laplacian–Energy–Like Invariant

Bolian Liu、Yufei Huang、Zhifu You，*MATCH Communications in Mathematical and in Computer Chemistry* 66(3)，713–730（2011）。三位作者均在首页署名华南师范大学数学科学学院。 [期刊全文](https://match.pmf.kg.ac.rs/electronic_versions/Match66/n3/match66_713-730.pdf)

## A · 第 716 页，定理 2.5 漏列单边图

取 $G=K_2\sqcup K_1$，谱为 $(2,0,0)$，且 $n=3,m=\Delta=1$。原式的上界为 $\sqrt{2}+\sqrt{(3-2)(2-1-1)}=\sqrt2$，与实际值相同。此图既非完全图，也非三阶星图。综述列出了完全图和全阶星图，还应补上 $K_2\sqcup(n-2)K_1$。

这一问题与原始论文第 0374 条的定理 3.3 有关。修正证明先在 $n-p$ 个正谱值上用 Cauchy–Schwarz，其中 $p$ 是分量数，再将余项系数 $n-p-1$ 放宽为 $n-2$。对含边的不连通图，放宽后能取等只可能是 $2m=\Delta+1$，由 $\Delta\le m$ 得 $m=\Delta=1$。完整证明及连通取等条件见所附原始论文核查。 [刊行定理 2.5](https://match.pmf.kg.ac.rs/electronic_versions/Match66/n3/match66_713-730.pdf#page=4) · [第 0374 条](paper-0374.md)

## A · 第 720–721 页，定理 2.18–2.19 的取等奇偶条件

原文将「$n$ 为偶数」放在平衡完全二部图与星图两类之后。偶数条件只适用于平衡完全二部图。星图对每个 $n\ge3$ 都取等。例如奇数阶星图 $P_3$，正谱为 $(3,1)$。设 $Q=D+A$，$d$ 为度向量，按原文记 $z=Qd$、$w=Qz$，则 $Qd=3d$，故原式中的参数 $\beta=\|w\|/\|z\|=3$。又 $tn=3$、$2m=4$，两条式子的右端都为 $3^\alpha+1$，分别在所需的指数范围内与实际值相等。 [定理 2.18](https://match.pmf.kg.ac.rs/electronic_versions/Match66/n3/match66_713-730.pdf#page=8) · [定理 2.19](https://match.pmf.kg.ac.rs/electronic_versions/Match66/n3/match66_713-730.pdf#page=9)

### 完整取等判据

对连通二部图，$Q$ 与拉普拉斯矩阵相似。由 $\|Qd\|^2=d^TQ^2d\le\|d\|\,\|Q^2d\|$，再用 $\mathbf1^TQd=2\|d\|^2$，得到

$$
\mu_1\ge\beta\ge\frac{\|Qd\|}{\|d\|}
\ge\frac{2\|d\|}{\sqrt n}\ge\frac{4m}{n}\ge\frac{2m}{n-1}.
$$

对 $\alpha\ne0,1$，在 $\mu_2^\alpha,\ldots,\mu_{n-1}^\alpha$ 上用算术–几何平均，得到定理 2.18 所用的下界函数
$f(x)=x^\alpha+(n-2)(tn/x)^{\alpha/(n-2)}$ 在 $x=\mu_1$ 处的值。$f$ 在 $[(tn)^{1/(n-1)},\infty)$ 上严格递增，可用 $\beta$ 代入得到原下界。对 $0<\alpha<1$，由 $x^\alpha$ 的严格凹性得上界函数 $g(x)=x^\alpha+(n-2)^{1-\alpha}(2m-x)^\alpha$ 在 $x=\mu_1$ 处的值。$g$ 在 $[2m/(n-1),2m]$ 上严格递减，故也可用 $\beta$ 代入得到原上界。

两条界都恰在 $\mu_1=\beta$ 且 $\mu_2=\cdots=\mu_{n-1}=c$ 时取等。连通二部图在 $n\ge3$ 时不可能所有正谱值相同，否则 $L=c(I-J/n)$ 会强制图为完全图。因此 $\mu_1>c>0$，且 $c<n$。写 $L=c(I-J/n)+(\mu_1-c)uu^T$，其中 $u$ 为对应 $\mu_1$ 的单位向量。比较非对角元，得无边时 $(\mu_1-c)u_i u_j=c/n>0$，有边时该值为 $c/n-1<0$。同号顶点互不相邻，异号顶点两两相邻，故图为完全二部图。其余正谱值为按相应重数出现的两部大小，所以这些谱值全等恰在两部平衡或较小一部只有一个顶点时发生。两类图的 $Qd=nd$，也均有 $\beta=\mu_1=n$。

## A · 第 720 页，定理 2.15 的 Bethe 树辅助上界

刊行版给出 $LEL(T_{k-1})\le1+v_{k-2}$。取 $k=3,d=1$，则 $v_1=0$，而 $T_2=\begin{pmatrix}1&1\\1&2\end{pmatrix}$ 的迹为 $3$、行列式为 $1$，故 $LEL(T_2)=\sqrt5>1$。修正界为

$$
(k-2)\sqrt d\le LEL(T_{k-1})\le1+v_{k-1}.
$$

令 $S$ 为 $k-1$ 阶下移矩阵，$B=I+\sqrt d\,S$，则 $BB^T=T_{k-1}$，故 $LEL(T_{k-1})=\|B\|_*$。在核范数对偶式中代入算子范数为 $1$ 的矩阵 $S$，得到下界 $(k-2)\sqrt d$。将 $B$ 分成末列与前 $k-2$ 列。末列的核范数为 $1$。其余列的 Gram 矩阵为对角恒为 $d+1$、相邻副对角恒为 $\sqrt d$ 的三对角阵，用离散正弦向量可得特征值 $d+1+2\sqrt d\cos(\pi j/(k-1))$，$1\le j\le k-2$。所以其核范数为 $v_{k-1}$，由三角不等式即得修正上界。 [刊行定理 2.15](https://match.pmf.kg.ac.rs/electronic_versions/Match66/n3/match66_713-730.pdf#page=8)

## B · 第 721 页，拉普拉斯特征多项式的前两项

刊行版将 $c_0,c_1$ 写成 $0,2n$。按原文的符号约定，$\det(\mu I-L)=\mu^n-\operatorname{tr}(L)\mu^{n-1}+\cdots$，所以 $c_0=1$、$c_1=2m$。例如 $P_3$ 的多项式是 $\mu^3-4\mu^2+3\mu$，给出 $c_0=1,c_1=4$。 [第 3 节开头](https://match.pmf.kg.ac.rs/electronic_versions/Match66/n3/match66_713-730.pdf#page=9)

## C · 第 719 页，复矩阵的奇异值定义

原文对复矩阵写 $|C|=(C^TC)^{1/2}$。取标量矩阵 $C=[i]$，有 $C^TC=[-1]$，而奇异值是 $1$。应将转置改为共轭转置，即 $|C|=(C^*C)^{1/2}$。 [原文矩阵定义](https://match.pmf.kg.ac.rs/electronic_versions/Match66/n3/match66_713-730.pdf#page=7) · [复算程序，需 NumPy](verify-0375.py)
