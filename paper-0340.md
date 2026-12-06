# 0340 · On the general atom-bond sum-connectivity index

Abeer M. Albalahi、Zhibin Du、Akbar Ali，*AIMS Mathematics* 8(10)，23771–23785（2023），DOI 10.3934/math.20231210。刊行首页列出 Zhibin Du 的华南师范大学软件学院署名。记 $K_p\vee H$ 为图的连接，$\beta$ 为匹配数，指标 $ABS_\gamma$ 是各边 $uv$ 的 $(1-2/(d_u+d_v))^\gamma$ 之和。 [期刊条目](https://www.aimspress.com/article/doi/10.3934/math.20231210) · [刊行版](https://www.aimspress.com/aimspress-data/math/2023/10/PDF/math-08-10-1210.pdf#page=1)

## S · 定理 4.2 指定的唯一极图并非最大

取 $n=12$、$\beta=5$、$\gamma=1$。令 $G=K_1\vee(K_9\cup 2K_1)$，即在 $K_{10}$ 的同一个顶点接两片叶。$K_{10}$ 内可配五条边。如果用一条叶边，余下九个团顶点最多再配四条边，两条叶边又无法同时使用，因此 $G$ 的匹配数确为 $5$。$G$ 的边按端点度数和分成三组，故

$$
ABS_1(G)=36\frac{16}{18}+9\frac{18}{20}+2\frac{10}{12}
=\frac{1253}{30}.
$$

刊行指定的 $K_5\vee\overline K_7$ 则给出

$$
ABS_1(K_5\vee\overline K_7)=10\frac{20}{22}+35\frac{14}{16}
=\frac{3495}{88}<\frac{1253}{30}.
$$

证明 Case 2 把 $K_p\vee(K_{2\beta-2p+1}\cup(n+p-2\beta-1)K_1)$ 称为 $K_\beta\vee\overline K_{n-\beta}$ 的生成子图。然而前者的团数为 $2\beta-p+1$，后者的团数仅为 $\beta+1$。所以对 Case 2 所处理的每个 $p<\beta$，该生成子图关系都不成立。另有公式排印错误，定理显示的两个指数 $\beta$ 和 $\alpha$ 均应为 $\gamma$。 [定理 4.2](https://www.aimspress.com/aimspress-data/math/2023/10/PDF/math-08-10-1210.pdf#page=11) · [Case 2](https://www.aimspress.com/aimspress-data/math/2023/10/PDF/math-08-10-1210.pdf#page=12)

## 修正的极值与全部取等图

设 $n\ge5$、$1\le\beta\le\lfloor n/2\rfloor-1$、$\gamma>0$。对 $1\le p\le\beta$，记 $r=2(\beta-p)+1$、$\ell=n-p-r$、$G_p=K_p\vee(K_r\cup\ell K_1)$。修正后的最大值为

$$
\max_{1\le p\le\beta}\left[
\binom p2\left(1-\frac1{n-1}\right)^\gamma
+\binom r2\left(1-\frac1{p+r-1}\right)^\gamma
+pr\left(1-\frac2{n+p+r-2}\right)^\gamma
+p\ell\left(1-\frac2{n+p-1}\right)^\gamma
\right].
$$

当 $r=1$ 时，第二项按没有该类边直接记零。取等图恰为在该式中达到最大值的 $G_p$。四项分别对应 $K_p$ 内部、$K_r$ 内部、两团之间、$K_p$ 和孤立点之间的边。

**固定匹配数的补边。** 由 Tutte–Berge 公式，可在任一极值图 $G$ 中选出一个顶点集 $W$，满足 $n-2\beta=o(G-W)-|W|$，其中 $o$ 是奇分量个数。记 $p=|W|$ 和 $q=o(G-W)=n-2\beta+p$。因为 $n-2\beta\ge2$ 且 $G$ 连通，$p\ge1$。由 $q\le n-p$ 得 $p\le\beta$。若某次补边保持 $o(G-W)$，则 $W$ 给出的匹配数上界不变，而补边也不会降低匹配数。于是任何偶分量都可并入一个奇分量，且可补全 $W$ 内部、各分量内部、$W$ 与各分量之间的边。由于 $\gamma>0$，已有边的权随端点度数和非减，新增边的权严格为正，每次实际补边都会严格增大指标。因此极值图已经是 $W$ 上的团与 $q$ 个奇阶团的连接。 [Tutte–Berge 公式](https://courses.grainger.illinois.edu/cs586/sp2022/main.pdf#page=14)

**固定 $p$ 的奇阶分量。** 设 $f_c(s)=(1-c/s)^\gamma$，$s>c$。除 $W$ 内部的常数项外，一个阶数为 $x$ 的分量的贡献是

$$
\Phi(x)=\binom{x}{2}f_1(x+p-1)+p x f_2(x+n+p-2).
$$

在 $p=x=1$ 时用连续延拓把第一项定义为零。对 $x>1$，$\Phi$ 严格凸。事实上 $f_c'(s)>0$ 且

$$
\frac{f_c''(s)}{f_c'(s)}
=\frac{(\gamma-1)c}{s(s-c)}-\frac{2}{s}
\ge-\frac{2s-c}{s(s-c)}.
$$

第一项二阶导数中的 $f'_1(s)$ 系数，以 $s=x+p-1\ge x$ 计，下界为

$$
(2x-1)-\binom{x}{2}\frac{2s-1}{s(s-1)}
\ge\frac{2x-1}{2}.
$$

还另有正项 $f_1(s)$。第二项取 $s=x+C$、$C=n+p-2\ge4$，其二阶导数至少为

$$
2p f'_2(s)\frac{(C-1)s-C}{s(s-2)}>0.
$$

若有两个非单点奇分量，阶数分别为 $a,b>1$，则用阶数 $1,a+b-1$ 替换它们保持总阶数、奇分量个数，且由严格凸性增加 $\Phi$ 之和。替换后的图仍有匹配数 $\beta$。理由是，在 $q$ 个奇阶团内部可配 $(n-p-q)/2=\beta-p$ 条边，并把 $W$ 的 $p$ 个顶点与 $p$ 个不同团中各自留下的一个点配对。$q=p+n-2\beta\ge p+2$ 保证可配，且 $W$ 仍给出匹配数上界 $\beta$。因此至多有一个非单点分量，其阶数只能是 $n-p-(q-1)=r$，从而得到所有 $G_p$。

在上述 $12$ 阶、$\gamma=1$ 的例子中，$p=1,2,3,4,5$ 的精确数值依次为 $1253/30,801783/21736,8066/231,40253/1122,3495/88$，唯一最大值由 $p=1$ 的图取得。复算程序按图的实际度和精确有理数计算这五个指标，并穷举五、六阶连通图检验修正公式在这些阶数上的结果。对一般 $\gamma>0$，上面的有限列表已经给出精确极值和取等判据。 [有理数复算程序](verify-0340.py)
