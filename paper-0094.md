# 高阶线性微分方程解的不动点与零点

[期刊排版 PDF](https://journal-n.scnu.edu.cn/cn/article/pdf/preview/hnsfdxxbzrkxb-957.pdf)

## S · 不动点结论的显式反例

第 3 页定理 2。取 k=2、P(z)=−(4z²+2)、Q(z)=zP(z)、f(z)=z+exp(z²)。P、Q 非零且 Q≠P，直接求导给 f″+Pf=Q。f 为 2 阶超越整函数，但 f(z)−z=exp(z²) 无零点，故没有不动点。

对每个 k≥2、整数 d≥2，令 H₀=1、Hⱼ₊₁=Hⱼ′+dzᵈ⁻¹Hⱼ，有 (exp(zᵈ))⁽ʲ⁾=Hⱼexp(zᵈ)。令 P=−Hₖ、Q=zP、f=z+exp(zᵈ)，得到一族同样反例。

要应用原证明引用的非齐次引理，应要求 Q≠zP。令 g=f−z，则 g 的右端为 Q−zP。对 f、g 分别使用原文引理 1 的非零多项式右端分支，即可恢复相应零点与不动点结论。两个多项式解之差若非零，乘 P 后的次数严格超过其 k 阶导数的次数，故多项式例外至多一个。

[完整证据](audit-04.txt#L204) · [复算程序](verify-cases.mjs) · [返回首页](README.md)
