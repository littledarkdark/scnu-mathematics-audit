# 0355 · On the Rayleigh Quotient for Singular Values

Xiaoshan Chen、Wen Li，*Journal of Computational Mathematics* 25(5)，512–521（2007）。刊行首页列两人署名华南师范大学数学科学学院。 [期刊页面与 DOI](https://www.global-sci.com/JCM/article/view/11844) · [公开刊行全文](https://www.researchgate.net/publication/228613717_On_the_Rayleigh_Quotient_for_Singular_Values)

## B · 第 518 至 519 页，定理 3.1 的双随机矩阵

取 $m=2$、$n=k=1$、$A=(1,0)^\top$、$\widetilde U_k=(0,1)^\top$、$\widetilde V_k=[1]$ 和 $T=[3]$。定理 3.1 允许任意 $T\in\mathbb C^{k\times k}$。可取酉补全

$$
\widetilde U=\begin{pmatrix}0&1\\1&0\end{pmatrix},\qquad
\widetilde V=[1].
$$

式 (3.6) 给出 $Z=\left(\begin{smallmatrix}1/2&1\\1&0\end{smallmatrix}\right)$，第一行和第一列的元素和都是 $3/2$，不满足双随机条件。式 (3.7) 的代价矩阵只有第一列非零，两个代价分别为 $4$ 和 $9$。原式 (3.8) 的右侧为 $2(4/2+9)=22$，左侧由残差 $R=(1,-3)^\top$、$S=[-3]$ 计算为 $19$。 [刊行式 (3.8)](https://global-sci.com/index.php/JCM/article/download/11844/23610/24840#page=8)

按原文先用酉变换将 $A$、$T$ 化到奇异值坐标。将右侧的酉补全扩为 $\widehat V=\widetilde V\oplus I_{m-n}$，再取

$$
Z_{ij}=\tfrac12\big(|\widetilde U_{ij}|^2+|\widehat V_{ij}|^2\big).
$$

两项平方模矩阵均为双随机，平均也为双随机。对 $j\le k$ 且 $i>n$ 有 $\widehat V_{ij}=0$，此处正确系数是 $|\widetilde U_{ij}|^2/2$。令 $\sigma_i=0$（$i>n$），并记 $u=\widetilde U_{ij}$、$v=\widehat V_{ij}$。对有效列 $j\le k$，

$$
|\sigma_i v-\gamma_j u|^2+|\sigma_i u-\gamma_j v|^2
=(\sigma_i-\gamma_j)^2(|u|^2+|v|^2)+2\sigma_i\gamma_j|u-v|^2.
$$

当 $i>n$ 时左侧第二项恒为零，第一项为左残差的对应分量。求和并舍去右侧非负交叉项，即得使用修正 $Z$ 的式 (3.8)。Birkhoff 分解保证至少有一个排列的代价不超过双随机平均，所以 $\sum_{j\le k}|\gamma_j-\sigma_{\tau(j)}|^2\le(\|R\|_F^2+\|S\|_F^2)/2$，定理 3.1 的常数保持成立。反例中修正后的式 (3.8) 右侧为 $13$。

## B · 第 515 至 517 页，定理 2.2 和 2.3 的奇异值间隙

两条定理的分母分别为 $\sigma_1-\sigma_2$、$\sigma_k-\sigma_{k+1}$，正文只给出非严格排序。取 $A=I_2$、$k=1$、参考 $u_1=v_1=e_1$，试探 $x=y=e_2$。Rayleigh 量达到最大值 $1$，可取 $\varepsilon=0$，两个角的正弦仍都为 $1$。因此针对指定参考方向，零间隙时不能得到随 $\varepsilon$ 消失的误差界。定理 2.3 的证明还使用 $\sigma_{2k}$，当 $n/2<k<n$ 时，该下标超出原文的奇异值列表。 [定理 2.3 及其假设](https://www.researchgate.net/publication/228613717_On_the_Rayleigh_Quotient_for_Singular_Values#:~:text=Theorem%202.3)

增加 $\sigma_k>\sigma_{k+1}$ 后，可避免越界下标并得到更强的 Frobenius 范数结论。令 $H_L=(AA^*)^{1/2}$、$H_R=(A^*A)^{1/2}$。将试探基写到 SVD 坐标，逐行用 $2|\langle b,c\rangle|\le\|b\|^2+\|c\|^2$，得

$$
2|\operatorname{tr}(\widetilde U_k^*A\widetilde V_k)|
\le \operatorname{tr}(\widetilde U_k^*H_L\widetilde U_k)
+\operatorname{tr}(\widetilde V_k^*H_R\widetilde V_k).
$$

在任一侧，以 $p_i$ 表示第 $i$ 个奇异方向在试探子空间上的投影平方范数。$\sum_i p_i=k$，因此 $\sum_{i\le k}(1-p_i)=\sum_{i>k}p_i=:\ell$。这个量等于该侧 $\|\sin\Theta\|_F^2$。在 $\sum_i\sigma_i p_i$ 中，前 $k$ 个方向失去的权重 $\ell$ 每单位至少乘 $\sigma_k$，其余方向获得的权重 $\ell$ 每单位至多乘 $\sigma_{k+1}$。代入式 (2.6) 的迹下界得到

$$
(\sigma_k-\sigma_{k+1})\big(\|\sin\Theta_L\|_F^2+\|\sin\Theta_R\|_F^2\big)
\le 2\varepsilon^2.
$$

这蕴含原文的谱范数估计，取 $k=1$ 也覆盖定理 2.2。若 $k=n$ 且 $\sigma_n>0$，用零补齐左侧奇异值，右侧试探子空间已是全空间，结论仍然成立。 [复算程序](verify-0355.py)
