# 0362 · New Perturbation Bounds for Unitary Polar Factors

Wen Li、Weiwei Sun，*SIAM Journal on Matrix Analysis and Applications* 25(2)，362–372（2003，按刊行版版权年）。首页作者脚注列 Wen Li 署名华南师范大学数学系。 [期刊页面与 DOI](https://epubs.siam.org/doi/10.1137/S0895479802413625) · [公开刊行版](https://www.researchgate.net/publication/220656617_New_Perturbation_Bounds_for_Unitary_Polar_Factors)

## A · 第 369 页，例 3.1 的上界比值

取原例的 $U=V=I_2$、$s=\sigma_2>0$，记 $R=I-D$。$R$ 为实正交矩阵，且 $\operatorname{tr}R=2(1-a)$，其中 $a=\delta^2/[2(1-\delta)^2]$。原例给出 $Q=I$、$\widetilde Q=R^*$、$A=sI$ 和 $\widetilde A=s\operatorname{diag}(1+\delta,1-\delta)R^*$。两项平方范数确为

$$
\|Q-\widetilde Q\|_F^2=4a,\qquad \|A-\widetilde A\|_F^2=s^2(2\delta^2+4a).
$$

代入 $a$ 后，前者除以后者得到 $1/[s^2(1+(1-\delta)^2)]$。末行多乘了因子 $2$。例如 $\delta=1/10$、$s=1$ 时，正确比值为 $100/181$，刊行等式给出 $200/181$。以式 (3.8) 左端除以右端，该算例的比值恒为 $1/2$。

同一构造改取 $a=\delta$，则该比值为 $[1+(1-\delta)^2]/(2+\delta)$，随 $\delta\downarrow0$ 趋于 $1$。两矩阵的最小奇异值始终不同，且扰动谱范数不超过趋于零的扰动 Frobenius 范数。因此改后的构造可以验证式 (3.8) 的渐近取等。 [刊行例 3.1](https://www.researchgate.net/publication/220656617_New_Perturbation_Bounds_for_Unitary_Polar_Factors#:~:text=Example%203.1)

## B · 第 371 页的两个矩阵恒等式

式 (3.23) 前，$\widetilde M$ 中的第二个交叉项应为 $-T_{11}S_{11}^*$，原文写成 $-T_{11}^*S_{11}^*$。取标量 $S=1$、$T=i$，这可由 $A=1$、$\widetilde A=i$ 的合法 SVD 得到。刊行中间表达式为 $2+2i$，正确值为 $2$。修正后展开 $(S_{11}-T_{11})(S_{11}-T_{11})^*$，再用 $SS^*=TT^*=I$ 的左上分块恒等式，即可恢复所需估计。

式 (3.17) 前的等式右端以 $\widetilde U$ 为坐标系，左端应为 $\widetilde U^*(Q-\widetilde Q)(Q-\widetilde Q)^*\widetilde U$。例如 $A=\operatorname{diag}(0,1)$、$\widetilde A=\operatorname{diag}(0,-1)$，将非零奇异向量放在第一列，实际乘积为 $\operatorname{diag}(0,4)$，右端为 $\operatorname{diag}(4,0)$。加入左端的酉相似后两边相等，谱范数估计保持成立。 [刊行式 (3.23)](https://www.researchgate.net/publication/220656617_New_Perturbation_Bounds_for_Unitary_Polar_Factors#:~:text=(3.23))

## B · 最小奇异值相等或全部移位为负时的扰动界

式 (3.5) 含两矩阵最小正奇异值之差作分母，相等时需单列。式 (3.2) 的 $\tau$ 在 $k_1=0$ 时也访问了未定义的奇异值。下面的证明同时覆盖这两个情形。

设二者的秩相同且为正。交换矩阵后可设最小正奇异值为 $l\le u$，写 $\sigma=(l+u)/2$、$h=(u-l)/2$。式 (2.2) 的对角元 $m_i,\widetilde m_i$ 非负，两组的和均为 $Z=\|Q-\widetilde Q\|_F^2$。若 $h=0$，直接在式 (2.5) 取 $\sigma=l$，其余项均非负，得 $\|A-\widetilde A\|_F^2\ge l^2Z$。

若 $h>0$，先设 $m_i\le\alpha^2$、$0<\alpha\le2$，再令 $x=1/\alpha^2-1/4$。将 $A-\sigma Q$ 的负移位奇异值的符号吸收到左奇异向量中。记 $J=\{i:\sigma_i<\sigma\}$、$z_i=\sigma-\sigma_i$，则 $0<z_i\le h$，翻转后的对角元在 $J$ 上为 $m'_i=4-m_i$，其余为 $m_i$。$\widetilde A-\sigma\widetilde Q$ 的移位奇异值均至少为 $h$。把式 (2.5) 在原矩阵上以 $\sigma$ 使用一次，对移位矩阵以 $\rho=h/2$ 再用一次，去掉非负的平方余项，得到

$$
\|A-\widetilde A\|_F^2 \ge
(\sigma u+h^2/4)Z+
\sum_{i\in J}\left[
\frac{h^2}4(4-2m_i)-z_i((\sigma+\rho)m_i-4\rho)\right].
$$

括号是 $z_i$ 的仿射函数，故可取 $0,h$ 两端的较小值。在两个端点分别用 $4\ge4m_i/\alpha^2$，并用 $\sum_{i\in J}m_i\le Z$，得到三个候选系数的最小值，即 $\sigma u+h^2/4$、$\sigma u+h^2x$ 和 $\sigma^2+3h^2x$。当 $x\ge1/4$ 时，第二项不小于第一项。$0\le x\le1/4$ 时，第二项不小于第三项，因为 $\sigma\ge h$。所以可统一取

$$
\|A-\widetilde A\|_F^2\ge
\min\{\sigma u+h^2/4,\ \sigma^2+3h^2x\}\,\|Q-\widetilde Q\|_F^2.
$$

若只给出 $\alpha>2$，可用总有 $m_i\le4$ 而取 $\alpha=2$。若 $\alpha\le\sqrt{12/7}$，则 $x\ge1/3$，较小系数仍至少为 $\sigma^2+h^2=(l^2+u^2)/2$，即式 (3.8)。刊行式 (3.7) 有定义时，其两个候选系数为 $\sigma u+\alpha_0/4$ 和 $\sigma^2+3h^2x$。由 $0\le\alpha_0\le h^2/4$ 可见上式也蕴含原界。这里保留了原文各定理中用于控制 $m_i$ 的条件。程序核对了反例及 72 组方阵、矩形矩阵与秩亏矩阵的样例。 [式 (3.7) 与 (3.8)](https://www.researchgate.net/publication/220656617_New_Perturbation_Bounds_for_Unitary_Polar_Factors#:~:text=Theorem%203.1) · [复算程序，需 NumPy](verify-0362.py)
