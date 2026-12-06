# 0365 · On some characterizations of the partial orderings for bounded operators

Chunyuan Deng、Shunqin Wang，*Mathematical Inequalities & Applications* 15(3)，619–630（2012）。第 630 页列 Chunyuan Deng 署名华南师范大学数学科学学院。 [期刊页面](https://mia.ele-math.com/15-54/On-some-characterizations-of-the-partial-orderings-for-bounded-operators) · [DOI 10.7153/mia-15-54](https://doi.org/10.7153/mia-15-54) · [署名页](https://files.ele-math.com/articles/mia-15-54.pdf#page=12)

## A · 第 623–624 页，定理 2.4(ii) 的四种偏序

取两个幂等矩阵

$$
A=\begin{pmatrix}1&1\\0&0\end{pmatrix},
\qquad B=I_2,\qquad C=B-A.
$$

$\operatorname{rank}(C)=1=\operatorname{rank}(B)-\operatorname{rank}(A)$，所以 $A$ 在减偏序下小于 $B$。但

$$
A^*C=\begin{pmatrix}0&-1\\0&-1\end{pmatrix},
\qquad
CA^*=\begin{pmatrix}-1&0\\1&0\end{pmatrix}.
$$

两个乘积都非零，按式 (1.1)，左星序、右星序和星序关系均不成立。刊行证明使用了 $\operatorname{im}A\oplus\ker A$。对于斜投影，这个分解可以是非正交的，因而 $A,B$ 在该分解下同时为块对角形，仍无法推出关于 $A^*$ 的等式。 [定理 2.4(ii)](https://files.ele-math.com/articles/mia-15-54.pdf#page=5) · [刊行证明](https://files.ele-math.com/articles/mia-15-54.pdf#page=6)

### 修正与证明

对任意同一 Hilbert 空间上的幂等算子 $A,B$，有

$$
A\text{ 在减偏序下小于 }B \iff AB=BA=A .
$$

若减偏序成立，按第 620 页定义取幂等算子 $P,Q$ 满足 $\operatorname{im}P=\operatorname{im}A$、$\ker Q=\ker A$、$PA=PB$、$AQ=BQ$。因为 $\operatorname{im}A$ 闭，所以此处可直接使用其像空间。$P$ 在 $\operatorname{im}A$ 上为恒等，且 $x-Qx\in\ker A$，故 $PA=AQ=A$。从 $A=PB=BQ$ 和 $B^2=B$ 得 $AB=BA=A$。反之可取 $P=Q=A$。 [刊行定义](https://files.ele-math.com/articles/mia-15-54.pdf#page=2)

若左星序成立，像空间包含给出 $BA=A$。又因 $A^*B=A^*A$，右乘 $B$ 得 $A^*AB=A^*B=A^*A$。由 $\ker(A^*A)=\ker A$ 得 $AB=A$。右星序情形对 $A^*,B^*$ 应用同一论证。反过来，$AB=BA=A$ 已给出左右星序所需的像空间包含，分别添上 $A^*(B-A)=0$、$(B-A)A^*=0$ 即得到相应的星序条件。星序的两个乘积条件也蕴含两个像空间包含，例如 $(B-A)A^*=0$ 使 $B$ 和 $A$ 在 $(\ker A)^\perp=\overline{\operatorname{im}A^*}$ 上相同。若 $A=A^*$，两个乘积条件由 $AB=BA=A$ 自动满足，四种关系等价。

两个单侧星序也可以彼此独立。取

$$
A=e_1(e_1+e_2)^*,\qquad C=e_3(e_2+e_3)^*,\qquad B=A+C
$$

其中 $e_1,e_2,e_3$ 为标准正交基。$A,C$ 均幂等且 $AC=CA=0$，故 $B$ 幂等且 $AB=BA=A$。此时 $A^*C=0$、$CA^*=e_3e_1^*\ne0$，所以仅左星序成立。对这对矩阵取伴随即可得到仅右星序成立的例子。

## B · 第 623 页，定理 2.3 的正交直和符号

仍取二维反例。$\operatorname{im}(A)=\operatorname{span}(e_1)$，$\operatorname{im}(B-A)=\operatorname{span}((-1,1)^T)$。两条直线张成全空间，其生成向量的内积为 $-1$。减偏序成立，刊行等式所要求的正交性失效。刊行版将此定理归于 Šemrl，其原定理 2(iii) 使用普通直和。将两个 $\oplus^\perp$ 都改回 $\oplus$ 即恢复所引用的等价刻画。 [刊行定理 2.3](https://files.ele-math.com/articles/mia-15-54.pdf#page=5) · [Šemrl 的原定理](https://users.fmf.uni-lj.si/semrl/zapiski/grejan.pdf#page=8)

[复算程序，仅用 Python 标准库](verify-0365.py)
