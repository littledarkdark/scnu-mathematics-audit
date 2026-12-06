# 0346 · Naturally Ordered Transformation Semigroups Preserving an Equivalence Relation and a Cross-section

Lei Sun、Weina Deng、Huisheng Pei，*Algebra Colloquium* 18(3)，523–532（2011）。刊行首页列 Lei Sun 的两个署名单位，其中之一是华南师范大学数学系。 [期刊 DOI](https://doi.org/10.1142/S100538671100040X) · [作者公开的期刊排印版](https://www.researchgate.net/publication/266956807_Naturally_Ordered_Transformation_Semigroups_Preserving_an_Equivalence_Relation_and_a_Cross-section)

## B · 第 532 页，定理 3.7 情形 2

定理断言，自然偏序下的每个非极小元素都有下覆盖。情形 2 把两个纤维 $P_a=f^{-1}(a)$、$P_b=f^{-1}(b)$ 合并到代表元 $a$。在验证新映射保持等价关系时，原文所列的三种情形漏掉了 $x\in P_b$、$y\notin P_a\cup P_b$ 这一种，即使交换 $x,y$ 也无法归入所列情形。随后验证定理 2.1(3) 时，原文还列出某个 $E$-类与 $P_b$ 相交而与 $P_a$ 不相交的情形。该情形实际上不可能出现。

取 $X=\{0,1,2,3,4\}$，等价类为 $\{0,1,2\}$ 和 $\{3,4\}$，代表集合 $R=\{0,3\}$。这组等价类满足论文关于 $E$ 的两项限制。令 $f$ 为恒等映射，$a=0$、$b=1$。同类点对 $(1,2)$ 满足 $1\in P_b$、$2\notin P_a\cup P_b$，因此推翻原文的穷尽性判断。构造后的点对为 $(0,2)$，仍在同一等价类。 [定理 3.7 原文](https://www.researchgate.net/publication/266956807_Naturally_Ordered_Transformation_Semigroups_Preserving_an_Equivalence_Relation_and_a_Cross-section#:~:text=We%20only%20verify)

## 修正证明

记 $r_D$ 为等价类 $D$ 在 $R$ 中的唯一代表。若 $f(D)$ 含有某个 $b$，由于 $f$ 保持 $E$ 且把 $R$ 映入 $R$，$f(r_D)$ 就是 $b$ 所在等价类的代表。

设 $f$ 非常值。构造两个保持 $E$ 和 $R$ 的映射 $p,q$，并令 $g=q\circ f$。

1. 若 $f(X)$ 中有非代表元 $b$，取 $a$ 为 $b$ 所在类的代表。令 $q$ 把 $b$ 送到 $a$，固定其余点。令 $p$ 把每个 $f(x)=b$ 的点 $x$ 送到它所在类的代表，固定其余点。这个 $p$ 把各等价类映入自身，也固定 $R$。凡 $f(D)$ 含有 $b$，必有 $f(r_D)=a$，所以 $a\in f(D)$。逐点比较可得 $f\circ p=q\circ f$。
2. 若 $f(X)\subseteq R$，取两个不同的像点 $a,b$，并取 $s\in R$ 使 $f(s)=a$。令 $q$ 把 $b$ 所在的整个等价类送到 $a$，固定其余点。令 $p$ 把所有满足 $f(D)=\{b\}$ 的等价类 $D$ 整类送到 $s$，固定其余点。此时 $f$ 在每个等价类上为常值，因为 $f(D)$ 只能落在同一等价类的唯一代表上。两个映射均保持 $E$ 并把 $R$ 映入 $R$，逐点比较同样得 $f\circ p=q\circ f$。

在两种情形中，$p$ 都是幂等的。因此 $g=f\circ p=q\circ f$ 且 $g\circ p=g$，由第 524 页定义得 $g\le f$。此外 $q$ 在 $f(X)$ 上只把 $b$ 改成已经出现的 $a$，所以 $g(X)=f(X)\setminus\{b\}$。

任何自然序关系 $u\le v$ 都给出 $u(X)\subseteq v(X)$。若两像集相等，利用第 524 页引理 1.1(ii) 的另一侧见证，可写 $u=z\circ v$ 和 $z\circ u=u$，因而 $z$ 固定 $u(X)=v(X)$ 上所有点，推出 $u=v$。于是 $g<h<f$ 将迫使像集严格夹在 $f(X)\setminus\{b\}$ 和 $f(X)$ 之间，矛盾。故 $g$ 是所求下覆盖，定理结论成立。

## 第 530 页，引理 3.3 的取点依据

引理 3.3(1) 由 $D\cap f(X)\ne\varnothing$ 和 $g(B)\subseteq D$ 直接取一个 $x\in B$，使 $g(x)\in D\cap f(X)$。取 $x=r_B$ 即可补全理由。设 $d=r_D$。由于 $D$ 与 $f(X)$ 相交，任何被 $f$ 映入 $D$ 的等价类都有一个代表被 $f$ 映到 $d$，故 $d\in f(X)$。又由 $g(B)\subseteq D$，得 $g(r_B)=d$。定理 2.1(2) 遂给出 $f(r_B)=d$，与 $B\subseteq f^{-1}(A)$、$D\ne A$ 矛盾。引理 3.3(2) 引用的同一步骤也随之补足。

## 有限复算

对等价类大小分别为 $3+2$ 和 $3+2+1$ 的两个模型，枚举全部保持 $E$ 和 $R$ 的变换，直接用第 524 页定义在有限半群里搜索自然序的两个见证。两个模型分别有 65 和 252 个变换，全部 63 和 249 个非常值变换均通过下覆盖检查。 [复算程序](verify-0346.mjs)
