# 一类高阶周期线性微分方程解的性质

[期刊定理 2](https://journal-n.scnu.edu.cn/cn/article/pdf/preview/hnsfdxxbzrkxb-443.pdf#page=2) · [期刊式 (27)](https://journal-n.scnu.edu.cn/cn/article/pdf/preview/hnsfdxxbzrkxb-443.pdf#page=5)

## S · 高阶极点的系数乘上衰减的导数商后可以抵消

在定理 2 取 $k=3$、$t=e^z$、$s=1/t$，令 $f=e^{-e^s}$、$u=f'/f=se^s$，并取 $A_0=t^2$ 与 $A_1=-u''/u-3u'-u^2-A_0/u$。由 $f'''/f=u''+3uu'+u^3$，有 $f'''+A_1f'+A_0f=0$。两个系数均为非常数周期整函数。$A_1$ 的正向 Laurent 多项式为 $-t^3+t^2-t/2$，余下部分是关于 $s$ 的一级整函数。因此 $p=3>l=2$，且 $p$ 不能被 $k-1=2$ 整除。

$f$ 无零点且满足 $f(z+2\pi i)=f(z)$，与定理 2 的线性无关结论矛盾。第 13 页式 (27) 后的比较忽略了乘子 $u\sim 1/t$，因此 $A_1u$ 的最高项实际上恰好抵消 $A_0$。

附档证明，在原假设下若存在与平移线性相关的解，该解在主导极点一侧趋于非零常数，并给出首个衰减项。附档另给出引理 3 整数指数断言的反例。

[完整证据](audit-09.txt#L234) · [返回首页](README.md)
