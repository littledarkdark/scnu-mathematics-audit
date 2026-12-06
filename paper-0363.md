# 0363 · A comment on some recent results concerning the Drazin inverse of an anti-triangular block matrix

Chun Yuan Deng，*Filomat* 26(2)，341–351（2012）。刊行版首页列作者单位为华南师范大学数学科学学院。 [期刊刊行版](https://www.pmf.ni.ac.rs/filomat-content/2012/F26-2-2012/F26-2-11.pdf) · [DOI 10.2298/FIL1202341D](https://doi.org/10.2298/FIL1202341D)

## A · 第 346 页，推论 3.3(ii) 的式 (11)

取 $A=B=P=\operatorname{diag}(1,0)$。此时 $A^2=A$，$BAB=P$，故 $\operatorname{rank}(B)=\operatorname{rank}(BAB)=1$。又有 $AB=BA=ABA=P$ 及 $P^\#=P$。置换基底后，原文的 $M=\begin{pmatrix}A&A\\ B&0\end{pmatrix}$ 分解为 $\begin{pmatrix}1&1\\1&0\end{pmatrix}\oplus 0_2$。在第一个块上求普通逆，在第二个块上取零，可得

$$
M^\#=\begin{pmatrix}0&P\\ P&-P\end{pmatrix},
\qquad
\text{式 (11) 的值}=\begin{pmatrix}0&3P\\ 0&-P\end{pmatrix}.
$$

刊行公式的右上块和左下块均失效。该页证明 (ii) 中 $R$ 的右下块也有一处错误。证明 (i) 给出的该块为 $-(AB)^DA+Y$，在本例中为 $-P$。证明 (ii) 将该块写成两个相同项相减，所得为零。 [刊行版第 346 页](https://www.pmf.ni.ac.rs/filomat-content/2012/F26-2-2012/F26-2-11.pdf#page=6)

## 修正公式及证明

对任意同阶方阵 $A,B$，设 $A^2=A$，并取同样的 $M$。其像空间为
$W=\operatorname{im} A\oplus\operatorname{im} B$，其中两个分量分别位于上下坐标。给定 $(p,q)\in W$，先取 $x$ 使 $Bx=q$，再令 $y=p-x$ 即有 $M(x,y)=(p,q)$。

对 $(u,v)\in W$，$M(u,v)=(u+Av,Bu)$。该映射限制到 $W$ 的核由 $u=-Av$ 和 $BAv=0$ 决定。$BA$ 将 $\operatorname{im}B$ 映入其自身，且其限制的像为 $\operatorname{im}(BAB)$。故 $M|_W$ 可逆当且仅当 $\operatorname{rank}(BAB)=\operatorname{rank}(B)$。这也等价于群逆存在，因为群逆存在当且仅当 $\operatorname{rank}M^2=\operatorname{rank}M$。推论中的秩判据成立。

满足秩判据时，$\operatorname{im}(BAB)\subseteq\operatorname{im}(BA)\subseteq\operatorname{im}B$，由维数相等可知三个像空间相同。$BA$ 在 $\operatorname{im}B$ 上可逆，故 $G=(BA)^\#$ 存在。对 $(p,q)\in W$，解 $u+Av=p$、$Bu=q$ 得 $v=G(Bp-q)$ 和 $u=p-Av$。因此

$$
J=\begin{pmatrix}I-AGB&AG\\ GB&-G\end{pmatrix}
\quad\text{满足}\quad
J|_W=(M|_W)^{-1}.
$$

全空间分解为 $W\oplus\ker M$。$J^2M$ 在 $W$ 上作用为 $(M|_W)^{-1}$，在 $\ker M$ 上为零，故正确公式为 $M^\#=J^2M$。这一表达式也覆盖 $B=0$。

复算程序逐项核对反例、秩判据和群逆的三个定义等式。 [复算程序，仅用 Python 标准库](verify-0363.py)
