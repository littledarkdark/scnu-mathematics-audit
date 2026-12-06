# 0345 · TK°-Network of Regular Semigroups with Inverse Transversals

Ying-Ying Feng、Li-Min Wang，*Journal of Algebra, Number Theory: Advances and Applications* 19(1)，1–27（2018），DOI 10.18642/jantaa_7100121892。刊行首页列 Li-Min Wang 的署名为华南师范大学数学学院。 [刊行版](https://scientificadvances.co.in/admin/img_data/1236/images/JANTAA7100121892YingYingFeng.pdf#page=1)

## B · 表 1 的第 $k^\circ t$ 行和第 $K^\circ$ 列

第 24 页把 $k^\circ t$ 与 $K^\circ$ 的乘积写成 $K^\circ$；按文中从左到右的算子作用顺序，正确表项为 $k^\circ tK^\circ$。表 1 已把 $k^\circ tK^\circ$ 单列为一个代表元。 [算子定义](https://scientificadvances.co.in/admin/img_data/1236/images/JANTAA7100121892YingYingFeng.pdf#page=18) · [表 1](https://scientificadvances.co.in/admin/img_data/1236/images/JANTAA7100121892YingYingFeng.pdf#page=24)

两者可以用二阶群 $C_2$ 上的同余区分。以群自身为 $Q$-Clifford 逆断面。恒等同余 $\varepsilon$ 的核是仅由群单位元组成的集合，全关系 $\omega$ 的核则是整个群。因而 $K^\circ$ 和 $k^\circ$ 在这个两元素同余格上都是恒等算子。两个同余在唯一幂等元上的迹相同，所以 $t$ 恒取最小同余 $\varepsilon$。对输入 $\omega$，正确表项 $k^\circ tK^\circ$ 输出 $\varepsilon$，刊行表项 $K^\circ$ 却输出 $\omega$。

刊行表还可直接算出结合律冲突。将右因子的代表词逐字相乘，

$$
\begin{aligned}
(k^\circ\cdot t)\cdot (K^\circ t)
  &=((k^\circ t)\cdot K^\circ)\cdot t=K^\circ t,\\
k^\circ\cdot(t\cdot(K^\circ t))
  &=k^\circ\cdot(tK^\circ)=(k^\circ t)\cdot K^\circ=K^\circ .
\end{aligned}
$$

这两个结果在 $C_2$ 的同余格上不同。修订一个表项后，两种括号顺序都给出 $k^\circ tK^\circ$。

## 命题 3.10 的复算

按刊行表录入 19 行和四个生成元列，只修订上述一项。用右因子的代表词补全乘积，全部 $19^3=6859$ 个有序三元组均满足结合律。平方比较得到的非幂等元恰为 $K^\circ T$、$K^\circ t$、$K^\circ tK^\circ T$、$tk^\circ$。用 $xyx=x$ 检验正则性，只有 $K^\circ T$ 和 $K^\circ t$ 不正则。

给有限乘法表添单位后，比较各元素生成的双侧主理想，所得五个 $\mathcal J$ 类大小为 $2,2,2,6,7$。有限半群上 $\mathcal D=\mathcal J$，这些类逐项与图 2 相同。另比较左右主理想，核实图中每一行和每一列的关系，命题 3.10 的分类与修订表一致。 [命题 3.10 与图 2](https://scientificadvances.co.in/admin/img_data/1236/images/JANTAA7100121892YingYingFeng.pdf#page=25) · [复算程序](verify-0345.mjs)
