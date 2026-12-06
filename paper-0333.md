# 0333 · Gibbs Dynamics for Fractional Nonlinear Schrödinger Equations with Weak Dispersion

Rui Liang、Yuzhao Wang，*Communications in Mathematical Physics* 405，250（2024），DOI 10.1007/s00220-024-05116-1。刊行首页列出 Rui Liang 的华南师范大学数学科学学院署名。下文采用印刷页码，伯明翰大学存档的 PDF 多一张封面。 [期刊条目](https://link.springer.com/article/10.1007/s00220-024-05116-1) · [刊行版](https://pure-oai.bham.ac.uk/ws/portalfiles/portal/240004067/220_2024_Article_5116.pdf#page=2)

## B · 第 5 页重整化分解的对角项符号

取周期函数 $u(x)=c e^{ikx}$，其中 $c\ne0$，并用原文的归一化积分。刊行定义给出 $\mathcal N(u)=-|c|^2u$、$\mathcal Q(u)=0$ 和 $\mathcal R(u)=|c|^2u$，所以第 5 页两处 $\mathcal N=\mathcal Q+\mathcal R$ 均应改为 $\mathcal N=\mathcal Q-\mathcal R$。一般情形下，立方卷积中 $k_2=k_1$ 或 $k_2=k_3$ 两类的并集贡献为 $2\|u\|_2^2u_k-|u_k|^2u_k$，因为全相等的项只计一次。减去重整化项 $2\|u\|_2^2u_k$ 后即得正确的符号。第 9 页 (1.21) 在 Duhamel 公式中已对 $\mathcal R$ 使用相应的 $+i$。 [式 (1.12)–(1.15)](https://pure-oai.bham.ac.uk/ws/portalfiles/portal/240004067/220_2024_Article_5116.pdf#page=6) · [式 (1.21)](https://pure-oai.bham.ac.uk/ws/portalfiles/portal/240004067/220_2024_Article_5116.pdf#page=10)

## B · 第 66 页 Fourier 展开和二阶矩

令 $L=N^{1-\delta}$、$D=\{j\in\mathbb Z:L<j<N\}$，令 $P$ 为输出投影保留的频率集。在 $D$ 内令 $a_j=g_j/(1+|j|^\alpha)^{1/2}$，在 $D$ 外令 $a_j=0$。设 $\Gamma_D(k)$ 由满足 $k_1-k_2+k_3=k$、$k_j\in D$ 及 $k_2\notin\{k_1,k_3\}$ 的有序三元组构成。采用 (1.19) 的正号自由演化，在 $k\in P$ 上的准确公式为

$$
e^{-it|k|^\alpha}(Z_N^{(2)}(t))_k
=\sum_{\Gamma_D(k)}a_{k_1}\overline{a_{k_2}}a_{k_3}\Theta(t,\Phi)-t|a_k|^2a_k,
\qquad \Theta(t,\Phi)=\int_0^t e^{is\Phi}\,ds,
$$

其中 $\Phi=|k_1|^\alpha-|k_2|^\alpha+|k_3|^\alpha-|k|^\alpha$。刊行展开漏掉最后一项及整体自由演化相位。 [定义 (1.19)](https://pure-oai.bham.ac.uk/ws/portalfiles/portal/240004067/220_2024_Article_5116.pdf#page=9) · [第 66 页展开](https://pure-oai.bham.ac.uk/ws/portalfiles/portal/240004067/220_2024_Article_5116.pdf#page=67)

按 $\mathbb E|g_j|^2=1$ 的标准复高斯归一化，准确的二阶矩为

$$
\mathbb E\|Z_N^{(2)}(t)\|_2^2
=2\sum_{k\in P}\sum_{\Gamma_D(k)}
\frac{|\Theta(t,\Phi)|^2}{\prod_{j=1}^3(1+|k_j|^\alpha)}
+6|t|^2\sum_{k\in D\cap P}(1+|k|^\alpha)^{-3}.
$$

相位不变性和独立性要求成对三元组具有相同的共轭指标 $k_2$，以及相同的两个非共轭指标组成的多重集。当 $k_1\ne k_3$ 时恰有两种排列，当 $k_1=k_3$ 时由 $\mathbb E|g|^4=2$ 得到同样的因子。对角项的净相位只在输出 $k$ 上出现，非对角项的净相位还包含系数为 $-1$ 的 $k_2$，所以两部分正交。对角项的方差由 $\mathbb E|g|^6=6$ 得到。常数因子对渐近阶无影响，漏掉的对角项需另行估计。 [式 (6.1)–(6.2)](https://pure-oai.bham.ac.uk/ws/portalfiles/portal/240004067/220_2024_Article_5116.pdf#page=67)

## B · 第 67 页计数等式与定理 1.8 的修正证明

在第 67 页的计数中取 $N=2^{20}$、$\delta=1/2$、$N_1=N_3=2^{12}$、$N_2=2^{15}$。三组频率都落在允许的输入范围内，但其输出恒满足 $k_1-k_2+k_3<2^{13}-2^{14}<0$。保留输出非负条件时集合为空。去掉条件后，三元组 $(3072,24576,3072)$ 就落在刊行等式右侧集合里。这使原来对所有尺度组合求和的下界论证失效。 [第 67 页计数](https://pure-oai.bham.ac.uk/ws/portalfiles/portal/240004067/220_2024_Article_5116.pdf#page=68)

当 $\alpha>1$，令 $a=k_1-k_2$、$b=k_3-k_2$，两者均非零。以 $F(x)=|x|^\alpha$ 表示色散，相位绝对值等于 $F''$ 在对应的 $|a|\times|b|$ 矩形上的积分。对于 $1<\alpha\le2$，矩形内的自变量介于四角极值之间且大小至多 $3N$，故 $|\Phi|\ge c_\alpha N^{\alpha-2}|ab|$。对于 $\alpha>2$，沿任一长度至少为 $1$ 的积分区间，至少一半长度的自变量满足 $|x|\ge1/4$，故 $|\Phi|\ge c_\alpha |ab|$。取 $B=N^{\max(0,2-\alpha)}$，于是对有界 $t$，

$$
|\Theta(t,\Phi)|^2\le C_\alpha(1+|ab|/B)^{-2}.
$$

固定 $a$，对非零整数 $b$ 求和，由单调积分比较至多为 $C_\alpha B/|a|$。再对 $0<|a|\le2N$ 求和。由于 $k_2$ 至多有 $N$ 种，非对角贡献至多为 $C_\alpha N B L^{-3\alpha}\log N$。对角贡献至多为 $C_\alpha L^{1-3\alpha}$。在 $\delta=0$ 对应的指数计算中，两项的 $N$ 指数均严格小于 $-1$，故对充分小的固定 $\delta>0$，二者仍为 $O(N^{-1-\eta})$，其中 $\eta>0$。取平方根即得定理 1.8(i) 的衰减。

当 $\alpha=1$，取 $0<\delta\le1$、$M=N^{1-\delta/2}$，限制到 $2L\le k_2\le M/2$、$M\le k_1,k_3\le N/4$ 的整数。当 $\delta\log N\ge C$ 且 $C$ 足够大时，三个区间的调和和均至少为 $c\delta\log N$。这些频率满足 $0<k<N/2$，并因 $k_2$ 小于另外两项而满足非对角条件。这时 $\Phi=0$。将这个子集代入准确二阶矩，得

$$
\mathbb E\|Z_N^{(2)}(t)\|_2^2\ge c|t|^2(\delta\log N)^3.
$$

因此定理 1.8(ii) 对固定 $\delta$、充分大的 $N$ 成立，下界常数独立于 $\delta$。若把 $N\gg1$ 读成对所有 $\delta$ 使用同一个 $N$ 阈值，则结论失效。给定任一 $N\ge2$，取 $0<\delta<\log(N/(N-1))/\log N$，此时 $D$ 为空而所声称的下界严格为正。以上分级针对分解、矩计算和定理 1.8 的证明。其余主要定理（1.2、1.6）未在本条逐节核验。 [定理 1.8](https://pure-oai.bham.ac.uk/ws/portalfiles/portal/240004067/220_2024_Article_5116.pdf#page=9)
