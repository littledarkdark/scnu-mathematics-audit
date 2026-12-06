# 0335 · Additively orthodox semirings with special transversals

Kaiqing Huang、Yizhi Chen、Miaomiao Ren，*AIMS Mathematics* 7(3)，4153–4167（2022），DOI 10.3934/math.2022230。刊行首页列出 Kaiqing Huang 的华南师范大学数学科学学院署名。这里左零律指 $p+q=p$，右零律指 $p+q=q$。 [期刊条目](https://www.aimspress.com/article/doi/10.3934/math.2022230) · [刊行版](https://www.aimspress.com/aimspress-data/math/2022/3/PDF/math-07-03-230.pdf#page=1)

## S · 定理 4.2 的构造有二元素反例

取 $S^\circ=E^+(S^\circ)=\Lambda=\{0\}$，$I=\{0,1\}$。在 $I$ 上定义 $i+j=j$、$ij=\min(i,j)$，满足刊行要求的右零加法。两种运算结合，两条分配律对右投影加法自动成立。$I$、$\Lambda$ 都只有一层，共同横截为 $\{0\}$。$S^\circ$ 是平凡广义 Clifford 半环，其中 $E^+(S^\circ)$ 为 $k$-理想。唯一的一组部分映射的定义域是 $\Lambda\times I$，并令 $\alpha(0,j)=\beta(0,j)=0$。

- 条件 (1) 给出的定义域是整个 $\Lambda\times I$，两个映射的值都在指定的唯一分量内。
- 条件 (2) 的两式均为 $0=0$。
- 条件 (3) 的两个 $I$ 坐标等式都形如 $(ik)+0=0$，两个 $\Lambda$ 坐标等式均为 $0=0$。对本例，可把单点半环视为二元素半环的子半环，因此原式把 $k$ 误写进 $\Lambda$ 项时，其乘积仍有定义且为零。
- 条件 (4) 中所有输入和输出均为零。

然而 $W=\{(0,0,0),(1,0,0)\}$ 的任意两个元素相加都等于 $(0,0,0)$，故 $w=(1,0,0)$ 对任何 $v\in W$ 都有 $w+v+w=(0,0,0)\ne w$。$W$ 的加法半群不正则，推翻该核心构造结论。 [定理 4.2 的假设](https://www.aimspress.com/aimspress-data/math/2022/3/PDF/math-07-03-230.pdf#page=11) · [兼容条件与构造](https://www.aimspress.com/aimspress-data/math/2022/3/PDF/math-07-03-230.pdf#page=12) · [二元素穷举复算](verify-0335.mjs)

## A · 左右零律和分配律坐标

第 4161 页引理 4.1(1) 的证明实际得出 $0_i+0_j=0_i$，即 $I$ 的每层为左零带。同理，$\Lambda$ 的每层为右零带。第 4157–4159 页定理 3.1 的逆向证明也把两个自然坐标在原半环中的加法方向互换。定理 3.1 的正向三元组运算直接在首坐标取第一个加数、在尾坐标取最后一个加数，所以正向证明本身无须对坐标原有的加法方向施加条件。 [定理 3.1](https://www.aimspress.com/aimspress-data/math/2022/3/PDF/math-07-03-230.pdf#page=5) · [引理 4.1](https://www.aimspress.com/aimspress-data/math/2022/3/PDF/math-07-03-230.pdf#page=9)

引理 4.7 和定理 4.2 条件 (3) 中，$\beta$ 的值应与 $\Lambda$ 坐标 $\nu$ 相乘。下式省略原文边坐标的 $0$ 前缀。两条正确的 $\beta$ 条件为

$$
\begin{aligned}
\beta_{x,y}(\lambda,j)\nu+\mu\nu
&=\beta_{xz,yz}(\lambda\nu,jk)+\mu\nu,\\
\nu\beta_{x,y}(\lambda,j)+\nu\mu
&=\beta_{zx,zy}(\nu\lambda,kj)+\nu\mu.
\end{aligned}
$$

相应的 $\alpha$ 式仍使用 $I$ 坐标 $k$。第 4163 页右分配律计算的最后一行还将 $\beta_{x,y}$ 写成 $\alpha_{x,y}$。 [引理 4.7](https://www.aimspress.com/aimspress-data/math/2022/3/PDF/math-07-03-230.pdf#page=10) · [引理证明](https://www.aimspress.com/aimspress-data/math/2022/3/PDF/math-07-03-230.pdf#page=11)

## 修订后的构造与证明

保留定理 4.2 的三元组运算，把 $I$ 的各加法分量改为左零带、$\Lambda$ 的各加法分量改为右零带，采用前述修订的 (3)。记 $e_x=x+x^\circ=x^\circ+x$。在强 $b$-格中，有 $e_{x+y}=e_x+e_y$、$e_{xy}=e_xe_y$。因此两条三元组运算的边坐标落在正确的层。逐坐标展开，条件 (2) 保证加法结合，修订的 (3) 保证两条分配律，乘法结合来自三个因子。嵌入 $x\mapsto(e_x,x,e_x)$ 保乘，并由 (4) 及层指标恒等式保加。

对 $w=(i,x,\lambda)$，取 $v=(e_x,x^\circ,e_x)$。两组三项和只在一个层内计算，首坐标恒取首项，尾坐标恒取末项，故 $w+v+w=w$ 且 $v+w+v=v$。任何在嵌入子半环中的逆元投影到中坐标都必须等于 $x^\circ$，所以横截逆元唯一。三元组加法幂等当且仅当中坐标加法幂等。$E^+(S^\circ)$ 对加法封闭，因此 $W$ 的加法幂等元也对加法封闭。由此得到所需的加法正统半环和广义 Clifford 横截。

### 逆向恢复

从带有刊行假设中横截 $S^\circ$ 的加法正统半环出发。令 $\gamma$ 为加法正统半群的最小逆同余，等价关系可用「有共同加法逆元」刻画。左右乘是加法同态，保持共同逆元关系，所以 $\gamma$ 同时是乘法同余。每个 $\gamma$ 类的唯一横截代表为 $a=t^{\circ\circ}$。这是因为 $t$ 与 $t^{\circ\circ}$ 共享逆元，而同一 $\gamma$ 类的两个横截元素的横截逆元相同。 [最小逆同余](https://www.cambridge.org/core/journals/bulletin-of-the-australian-mathematical-society/article/on-regular-semigroups-whose-idempotents-form-a-subsemigroup/70CC4E851D1F92D263EE32BE50AF7CAE)

对 $t$ 的代表 $a$，取 $i=t+a^\circ$、$\lambda=a^\circ+t$。两者幂等，分别与 $e_a$ 在同一加法 Green $\mathcal L$ 类及 $\mathcal R$ 类，且 $t=i+a+\lambda$。反过来，若 $i,\lambda$ 分别在这两个类中，Green 类中幂等元的投影律给出 $a^\circ+i=a^\circ$、$\lambda+a^\circ=a^\circ$。所以 $i+a+\lambda$ 的横截逆元为 $a^\circ$，再用同样两个坐标式即可取回 $i,\lambda$。这给出与三元组集合的双射。所有首、尾坐标构成原文引理 2.2 的 $I^\circ,\Lambda^\circ$ 子半环，每层的零律由幂等元的 Green 关系给出。加法及乘法的层指标由 $\gamma$ 的同余性给出。

对 $t=i+a+\lambda$、$s=j+b+\mu$，$ts$ 的横截代表为 $ab$。加法 Green 关系在左右乘下保持，所以 $ts$ 与 $ij$ 同 $\mathcal R$ 类、与 $\lambda\mu$ 同 $\mathcal L$ 类。构造的元素 $ij+ab+\lambda\mu$ 与它同这两个类，并且有共同加法逆元。若同一 $\mathcal H$ 类的两个元素 $p,q$ 共享逆元 $z$，写 $q=p+x$、$p=y+q$（允许形式加法单位元），便有 $p+z+q=q$ 及 $p+z+q=p$。所以两元素相同，乘法确实逐坐标计算。

为恢复加法，给定 $a,\lambda,j,b$，令 $d=a+\lambda+j+b$。因 $\lambda\mathrel\gamma e_a$、$j\mathrel\gamma e_b$，其横截代表是 $a+b$。定义 $\alpha_{a,b}(\lambda,j)=d+(a+b)^\circ$、$\beta_{a,b}(\lambda,j)=(a+b)^\circ+d$。它们就是 $d$ 的首尾坐标，落在条件 (1) 指定的层。于是 $t+s=i+d+\mu$ 恰好给出定理的加法。把规范点 $\lambda=e_a,j=e_b$ 代入即得 (4)。

将恢复的三元组加法在 $(t+s)+u$、$t+(s+u)$ 上展开。要抽出条件 (2) 的首坐标式，可取最外侧首坐标 $i=e_a$。由 $e_a+d=d$ 可知 $e_a+\alpha_{a,b}=\alpha_{a,b}$，同样适用于左端中任何从 $a$ 开始的映射项。取最外侧尾坐标为相应的规范点，并用 $d+e_b=d$，同理得到条件 (2) 的尾坐标式。最后，逐坐标比较 $t(s+u)=ts+tu$ 和 $(t+s)u=tu+su$，得到修订的 (3)。这就恢复了逆向构造。
