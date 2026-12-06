# 0336 · Structure of split additively orthodox semirings

Kaiqing Huang、Yizhi Chen、Aiping Gan，*AIMS Mathematics* 7(6)，11345–11361（2022），DOI 10.3934/math.2022633。刊行首页列出 Kaiqing Huang 的华南师范大学数学科学学院署名。记 $V^+(x)$ 为 $x$ 的加法逆元集合，$x^\circ$ 为所选横截内的唯一加法逆元。 [期刊条目](https://www.aimspress.com/article/doi/10.3934/math.2022633) · [刊行版](https://www.aimspress.com/aimspress-data/math/2022/6/PDF/math-07-06-633.pdf#page=1)

## B · 推论 3.1 的逆元提升步骤

第 11349 页证明把 $ax$ 的任意加法逆元都写成 $ax'$，其中 $x'\in V^+(x)$。取 $T=\{0,1\}$，令 $x+y=x$、$xy=\min(x,y)$。两种运算结合，左右乘均分配于左零加法。所有元素都是加法幂等元和乘法幂等元，且 $V^+(x)=T$。当 $a=0$ 时，$ax=0$ 有逆元 $1$，但每个 $ax'$ 都是 $0$。

推论仍成立。在加法正统半群中，相同逆元集合与有共同逆元都刻画最小逆同余 $\gamma$。若 $x\mathrel\gamma y$，取共同逆元 $z$，用分配律直接验证 $az$ 是 $ax,ay$ 的共同逆元，$za$ 是 $xa,ya$ 的共同逆元。因此 $\gamma$ 还是半环同余。它在加法半群上已经是最小的逆同余，所以在半环上仍然最小。 [推论 3.1](https://www.aimspress.com/aimspress-data/math/2022/6/PDF/math-07-06-633.pdf#page=5) · [最小逆同余](https://www.cambridge.org/core/journals/bulletin-of-the-australian-mathematical-society/article/on-regular-semigroups-whose-idempotents-form-a-subsemigroup/70CC4E851D1F92D263EE32BE50AF7CAE)

## B · 定理 3.1 的分裂截面

第 11352 页将截面写为 $[x]\mapsto x^\circ$。在域 $\mathbb Z/3\mathbb Z$ 上，整个半环可作广义 Clifford 横截，$x^\circ=-x$，$\gamma$ 是恒等关系。该式送 $[1]$ 到 $2$，所以再投影得到 $[2]$，而且 $\pi([1][1])=2$、$\pi([1])\pi([1])=1$，故也不保乘。

正确的截面为 $[x]\mapsto x^{\circ\circ}$。$x$ 和 $x^{\circ\circ}$ 共享逆元 $x^\circ$。每个 $\gamma$ 类恰含一个横截元素，因为同类的横截元素有相同的横截逆元，而横截内部的取逆是对合。于是自然投影限制到横截后是半环同构，正确截面就是其逆映射。完全正则时，每个加法幂等元是某个子斜环的加法零元，故也是乘法幂等元。

反向设分裂条件成立。按给定广义 Clifford 横截的加法群分层。每一层的自然坐标采用左零的首坐标、右零的尾坐标，层内三元组加法取首尾坐标、中央按群加法。任取一对固定的首尾坐标，所得子集加法成群。分裂条件保证两固定坐标是乘法幂等元，故该子集按逐坐标乘法封闭，是子斜环。这样的子集覆盖各层，所以定理 3.1 的等价结论成立。 [定理 3.1](https://www.aimspress.com/aimspress-data/math/2022/6/PDF/math-07-06-633.pdf#page=8) · [同层三元组构造的修订](paper-0335.md)

## B · 定理 4.3 证明中的错误逆元恒等式

第 11355 页用到 $(XY)^\circ=XY^\circ$。在上述左零加法半环中，取合法的分裂截面，把唯一的商类映到乘法幂等元 $1$。此时 $X=0,Y=1$ 给出 $(XY)^\circ=1$、$XY^\circ=0$。这组值确可写成定理的形式 $X=e+a+f$、$Y=u+b+v$，取 $e=0$，其他五个坐标均为 $1$。

给定一般的 $X=e+a+f$ 与 $Y=u+b+v$，它们分别与 $a,b$ 共享加法逆元。由修正后的推论 3.1，$XY\mathrel\gamma ab$。元素 $eu+ab+fv$ 也与 $ab$ 共享加法逆元，因而同 $\gamma$ 类。第 11354 页的 Green 关系比较把两元素都置于 $eu$ 的加法 $\mathcal R$ 类和 $fv$ 的加法 $\mathcal L$ 类。对于同一 $\mathcal H$ 类中共享逆元 $z$ 的两个元素 $p,q$，可写 $q=p+x$、$p=y+q$，允许使用形式加法单位元。于是

$$
p+z+q=(p+z+p)+x=q,\qquad p+z+q=y+(q+z+q)=p,
$$

故 $p=q$。代入两坐标表达式即得定理 4.3 的乘法公式。 [定理 4.3](https://www.aimspress.com/aimspress-data/math/2022/6/PDF/math-07-06-633.pdf#page=10) · [出错的等式](https://www.aimspress.com/aimspress-data/math/2022/6/PDF/math-07-06-633.pdf#page=11)

## B · 定理 4.5 的乘法闭合与分裂证明

将四条相容等式明确要求为对 $W$ 中任意三组合法坐标成立。在加法逆半环 $S$ 中令 $e_a=a+a^\circ$、$f_a=a^\circ+a$。左右乘是加法同态，故 $(ab)^\circ=a^\circ b=ab^\circ$。由分配律，

$$
e_{ab}=e_a\cdot b=a\cdot e_b,\qquad f_{ab}=f_a\cdot b=a\cdot f_b.
$$

因为 $ae_b$ 和 $af_b$ 都是加法幂等元，所以取逆后仍为自身，即 $a^\circ e_b=ae_b$、$a^\circ f_b=af_b$。再用分配律得 $e_ae_b=e_{ab}$、$f_af_b=f_{ab}$。这些等式与左右乘保持 Green 关系一起保证 $eu$ 落在 $e_{ab}$ 的加法 $\mathcal L$ 类、$fv$ 落在 $f_{ab}$ 的加法 $\mathcal R$ 类，因此逐坐标乘法闭合。两条分配律的首尾坐标正是四条相容等式，中央坐标的分配律来自 $S$。

McAlister–Blyth 的加法构造给出加法正统性、商的加法截面 $[a]\mapsto(e_a,a,f_a)$，以及幂等元的加法同构 $(e,a,f)\mapsto e+f$。上面的两条幂等元乘积恒等式证明截面保乘。对两组加法幂等三元组，$(e+f)(u+v)$ 和 $eu+fv$ 都是 $I$ 的加法幂等元，且都与 $eu$ 同 $\mathcal R$ 类、与 $fv$ 同 $\mathcal L$ 类。它们因此相等，所以幂等元的同构保乘。逆向用原分裂截面的像作为 $S$，McAlister–Blyth 的加法构造恢复三元组，修正后的定理 4.3 给出乘法，原半环的左右分配律逐坐标给出四条相容等式。 [定理 4.5](https://www.aimspress.com/aimspress-data/math/2022/6/PDF/math-07-06-633.pdf#page=13) · [McAlister–Blyth 加法构造](https://www.academia.edu/150472873/Split_orthodox_semigroups)

第 11359 页定理之后把广义 Clifford 半环 $S$ 的 $S/\gamma$ 识别为其斜环分层指标。仍取 $\mathbb Z/3\mathbb Z$，斜环分层只有一层，而 $S/\gamma$ 有三个元素。由于广义 Clifford 半环的加法已经是逆半群，$\gamma$ 为恒等关系，分裂截面直接取恒等映射即可。 [定理后的分裂论证](https://www.aimspress.com/aimspress-data/math/2022/6/PDF/math-07-06-633.pdf#page=15)
