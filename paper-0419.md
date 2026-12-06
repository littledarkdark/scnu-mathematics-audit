# 0419 · Bounds on Augmented Zagreb Index

Dan Wang、Yufei Huang、Bolian Liu，MATCH 68 (2012)，209–216。 [刊行版](https://match.pmf.kg.ac.rs/electronic_versions/Match68/n1/match68n1_209-216.pdf)

## A · 第 212 页定理 2.3

$C_3$ 中 $n=m=3,\Delta=2$，每条边的 AZI 权为 8，真值与下界均为 24。连通最大度 2 的图是路径或圈，每条边都有一个二度点，故两族皆达到 $8m$。

对于 $\Delta\ge3$，令 $A=(\Delta/(\Delta-1))^3$、$B=8-A$、$s_0=1/2+1/\Delta$。以 $t=1/i+1/j$ 写逐边下界 $8-2B(t-s_0)$。当至少一端度为 1 或 2 时可直接代入，等号恰为 $(1,\Delta),(2,\Delta)$；两端度至少 3 且 $t\ge s_0$ 时边权大于 8。对剩下的情形令 $u=1/2-1/i,v=1/2-1/j,M=1/2-1/\Delta$，则 $uv\ge M(s_0-t)$。凸函数 $x^{-3}$ 在 $1/2$ 的切线给出边权与 8 的差至少为 $96uv$，也给出 $96M>2B$。逐边求和复原原下界，保留上述正确取等条件。

[原记录第 6764 行](audit-17.txt#L364)
