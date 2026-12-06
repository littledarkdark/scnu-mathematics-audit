# 0439 · On the Sum of Reciprocal Generalized Fibonacci Numbers

Pingzhi Yuan、Zilong He、Junyi Zhou，*Abstract and Applied Analysis* 2014，402540，DOI 10.1155/2014/402540。三位作者均署华南师范大学数学科学学院。 [刊行版](https://onlinelibrary.wiley.com/doi/10.1155/2014/402540)

## B · 第 3 页，式 (23)–(24) 的主项与数值界

设 $q=(a+\sqrt{a^2-4})/2$、$d=q-q^{-1}$。刊行主张 $a>3$ 时 $3(q^5+1)/[d(q^5-1)]>0.87$。代 $a=4$ 得 $33/38\approx0.868421$，代 $a=5$ 得 $19/29$。这项可任意接近零。

对 $G_j=(q^j-q^{-j})/d$，将 $(1-q^{-2k})^{-3}$ 展开到一次项再求几何尾和。写 $x=q^{-n}$、$h=1-q^{-3}$，有 $\sum_{k\ge n}G_k^{-3}=d^3x^3[1+3hx^2/(1-q^{-5})+O(x^4)]/h$。取倒数，与 $G_n^3-G_{n-1}^3$ 相减得到
$$\left(\sum_{k\ge n}G_k^{-3}\right)^{-1}=G_n^3-G_{n-1}^3-\frac{3q^{n+2}}{d(q^5-1)}+O(q^{-n}).$$
式 (23) 的分母多了一个 $q$，无法吸收进刊行的有界误差。式 (24) 可通过大、小根各自的有限几何和修正。写 $n-3=r+5M$、$1\le r\le5$，令 $J=\sum_{j=0}^M G_{n-3-5j}$，空和按零计。则 $q^{n+2}/[d(q^5-1)]=J+(q^r+q^{5-r}-q^{3-n})/[d(q^5-1)]$。原记录附逐模类的余项控制和取整证明。

[原记录第 7184 行](audit-18.txt#L384)
