# 0369 · More on the Laplacian Estrada Index

Bo Zhou、Ivan Gutman，*Applicable Analysis and Discrete Mathematics* 3(2)，371–378（2009）。第 378 页列 Bo Zhou 署名华南师范大学数学系。 [DOI 10.2298/AADM0902371Z](https://doi.org/10.2298/AADM0902371Z) · [作者公开的刊行版](https://www.researchgate.net/profile/Bo-Zhou-43/publication/26849002_More_on_the_Laplacian_Estrada_index/links/55f2135008aef559dc493287/More-on-the-Laplacian-Estrada-index.pdf)

## A · 第 372 页，引理 2.1 的谱分类

取 $G=C_4=K_{2,2}$。拉普拉斯谱为 $(4,2,2,0)$，且 $2m/n=2$，所以 $\mu_2=\mu_3=2m/n$。该图有四条边，反驳了引理所称的无边图分类。令 $c=2m/n$。原证明将最大特征值写成 $c$，由谱的迹实际得到 $\mu_1=2m-(n-2)c=2c$。 [刊行版第 372 页](https://www.researchgate.net/profile/Bo-Zhou-43/publication/26849002_More_on_the_Laplacian_Estrada_index/links/55f2135008aef559dc493287/More-on-the-Laplacian-Estrada-index.pdf#page=2)

### 修正与证明

对 $n\ge2$，满足中间谱条件的图恰为无边图，或 $n=2r$ 时的平衡完全二部图 $K_{r,r}$。若 $c=0$，立即得到无边图。否则谱为 $(2c,c,\ldots,c,0)$。存在与全一向量正交的实单位向量 $u$，使拉普拉斯矩阵为

$$
L=c(I-J/n)+cuu^T,
$$

其中 $J$ 为全一矩阵。由 $L(K_n)-L(G)$ 半正定可知 $2c\le n$。对不同顶点 $i,j$，若无边则 $u_i u_j=1/n$，若有边则 $u_i u_j=1/n-1/c\le-1/n$。因此各坐标非零，同号顶点互不相邻，异号顶点两两相邻，故图为完全二部图。两部都非空，因为 $u$ 与全一向量正交。完全二部图的最大拉普拉斯特征值为 $n$，所以 $2c=n$，即 $m=n^2/4$，两部等大。反向直接代入谱即可。

## B · 第 374 页，命题 3.2 的取等证明

令 $x_i=\mu_i-c$。刊行证明由 $\mu_2=\cdots=\mu_{n-1}=c$ 推出原上界取等。仍取 $C_4$，此时 $x=(2,0,0,-2)$，却有 $\sum_i x_i^2=8<(\sum_i|x_i|)^2=16$。对于任一含边图，$x_n=-c<0$ 且 $\sum_i x_i=0$，所以至少两个 $x_i$ 非零。指数级数中，从 $\sum_i x_i^2$ 放宽为 $(\sum_i|x_i|)^2$ 的步骤已经严格。因此原上界及仅无边图取等的结论仍成立。 [刊行版第 374 页](https://www.researchgate.net/profile/Bo-Zhou-43/publication/26849002_More_on_the_Laplacian_Estrada_index/links/55f2135008aef559dc493287/More-on-the-Laplacian-Estrada-index.pdf#page=4)

### 更紧的上界

记 $t=LE(G)/2=\sum_{x_i>0}x_i=-\sum_{x_i<0}x_i$。对同号非零数 $a,b$，有

$$
(e^{a+b}-1)-(e^a-1)-(e^b-1)=(e^a-1)(e^b-1)>0.
$$

在正组和负组内分别合并各项，得到

$$
LEE(G)\le e^c\bigl(n-2+e^t+e^{-t}\bigr).
$$

取等要求正组、负组各至多含一个元素。若图有边，唯一负项必为 $x_n=-c$，正项必为 $c$，中间项全零。由修正后的引理，取等图恰为无边图或平衡完全二部图。原上界减去此界等于 $e^c[e^{2t}-1-2t-(e^t+e^{-t}-2)]$。对 $t>0$，括号内两级数从二阶起比较，前者各偶次项严格大于后者，还含正的高阶奇次项，故新上界严格更紧。

## A · 第 375 页，命题 3.3 与引文 [8] 下界的比较

取 $G=K_2\sqcup2K_1$，此时 $n=4$、$m=1$，第一 Zagreb 指数 $M_1=2$。命题 3.3 的下界为 $2+\sqrt{12e-12}$，引文 [8] 的下界为 $\sqrt{12e+16}$。平方可知前者严格小于后者，因为 $\sqrt{12e-12}<6$。所以即使在 $n\ge4$，命题 3.3 的下界也未必更强。

一般令 $H=n(n-1)e^{4m/n}$、$C=H+4-3n-4m$。两个下界均有效，平方比较得到命题 3.3 的下界至少同样强的充要条件为

$$
4\sqrt C\ge 4n+12m+2M_1-8.
$$

可逐图用此条件选取较强的下界。 [刊行版第 375 页](https://www.researchgate.net/profile/Bo-Zhou-43/publication/26849002_More_on_the_Laplacian_Estrada_index/links/55f2135008aef559dc493287/More-on-the-Laplacian-Estrada-index.pdf#page=5) · [复算程序，需 NumPy](verify-0369.py)
