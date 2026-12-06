# 0341 · A Study of Congruence on (n, m)-semigroup

Jiangping Xiao，*Pure and Applied Mathematics Journal* 6(4)，120–123（2017），DOI 10.11648/j.pamj.20170604.13。期刊列出的作者署名为华南师范大学数学科学学院。 [期刊条目](https://www.sciencepg.com/article/10.11648/j.pamj.20170604.13) · [刊行全文](https://www.researchgate.net/publication/321651633_A_Study_of_Congruence_on_n_m_-semigroup)

## A · 命题 3.6、推论 3.7 和命题 3.8

取论文明确涵盖的 $(n,m)=(2,1)$，在 $S=\{0,1,2\}$ 上定义 $xy=x$。这是结合运算，任意等价关系都与乘法相容，所以都是同余。取两种划分

$$
\rho_1:\ \{0,1\}\mid\{2\},\qquad
\rho_2:\ \{0\}\mid\{1,2\}.
$$

采用刊行证明的复合顺序，即 $x(\rho_1\circ\rho_2)y$ 表示存在 $z$ 使 $x\rho_1 z\rho_2 y$。此时 $0(\rho_1\circ\rho_2)2$ 可取 $z=1$，但 $2(\rho_1\circ\rho_2)0$ 不成立。完整复合等于 $S^2\setminus\{(2,0)\}$，既不对称，也不传递。这推翻命题 3.6。再与恒等关系 $\Delta_S$ 复合，结果不变，故推论 3.7 在三个因子时也不成立。另一方面，$\rho_1\cup\rho_2$ 含 $(0,1),(1,2)$ 却缺 $(0,2)$，推翻命题 3.8。 [第 122 页刊行全文](https://www.researchgate.net/publication/321651633_A_Study_of_Congruence_on_n_m_-semigroup)

**修正复合。** 原证明逐坐标选择中间元素，确实给出复合关系与每个分量运算相容。两个同余的复合是同余，当且仅当它们在复合下交换。因为复合的逆关系恰是逆序复合，交换与对称性等价。交换时，由两个等价关系在复合下各自幂等，得 $(\rho_1\circ\rho_2)^2=\rho_1\circ\rho_2$，故复合传递，反身性也直接成立。对有限多个同余，两两交换是其复合为同余的充分条件。

**修正并集。** 按包含关系有向的非空同余族，其并仍为同余。验证传递性或与某个分量运算相容时，有限多个输入关系对可同时放进族内某个同余，由其传递性或相容性得结论。

## 定理 3.10 的独立证明

任意同余族的交为同余，空交为 $S^2$。任意族 $\{\rho_i\}$ 的上确界是所有包含 $\bigcup_i\rho_i$ 的同余的交，这个集合至少含 $S^2$，所以同余格确实完备。

具体地，上确界等于 $\Delta_S\cup\bigcup_i\rho_i$ 的传递闭包。它是等价关系，因为原并集反身且对称，链条可反向。检验一个分量运算时，沿各输入的关系链，每一步只改变一个坐标。如果该步属于 $\rho_i$，其他坐标保持不变且与自身 $\rho_i$ 相关，因此输出的这一步也属于 $\rho_i$。把所有步骤接起来就得到输出间的关系链，证明了相容性。空上确界为 $\Delta_S$。 [刊行定理 3.10](https://www.researchgate.net/publication/321651633_A_Study_of_Congruence_on_n_m_-semigroup)
