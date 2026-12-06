# 0349 · Modified Gauss–Seidel type methods and Jacobi type methods for Z-matrices

Wen Li、Weiwei Sun，*Linear Algebra and its Applications* 317(1–3)，227–240（2000）。刊行首页列 Wen Li 署名华南师范大学数学系。 [期刊 DOI](https://doi.org/10.1016/S0024-3795(00)00140-3) · [公开刊行全文](https://www.researchgate.net/publication/222618475_Modified_Gauss-Seidel_method_and_Jacobi_type_method_for_Z-matrices)

## B · 第 239 页，注 4.3 的谱半径比较

注 4.3 将参数 $(1,1)$ 的预处理迭代矩阵标为 $T$。根据第 229 页的定义，$T=T_{(0,0)}$。按注记给出的矩阵 $A$，用 $L,U$ 表示 $-A$ 的严格下、上三角部分，得到

$$
A=\begin{pmatrix}1&-1&0\\0&1&-1\\-1/2&0&1\end{pmatrix},
\qquad
T=(I-L)^{-1}U=\begin{pmatrix}0&1&0\\0&0&1\\0&1/2&0\end{pmatrix}.
$$

基准谱半径为 $1/\sqrt{2}$。刊行注记的两组参数按式 (3.2) 重算为

$$
18T_{(1/3,1/3)}=\begin{pmatrix}0&12&6\\0&2&13\\0&6&3\end{pmatrix},
\qquad
6T_{(2/3,1)}=\begin{pmatrix}0&2&4\\0&1&2\\0&1&2\end{pmatrix}.
$$

它们的第一列皆为零，特征值由右下 $2\times2$ 块和一个额外的零给出。两块的迹分别为 $5/18$ 和 $1/2$，行列式分别为 $-2/9$ 和 $0$。因此相对未预处理基准，第一组的谱半径 $(5+\sqrt{313})/36$ 严格更小，第二组的谱半径 $1/2$ 也严格更小。原注的两个比较符号可以用于三组预处理参数之间的比较，比较对象应写成 $T_{(1,1)}$。 [注 4.3](https://www.researchgate.net/publication/222618475_Modified_Gauss-Seidel_method_and_Jacobi_type_method_for_Z-matrices#:~:text=Remark%204.3)

## B · 第 233 页，定理 3.1(a) 的一般分裂

原证明将 $M_\alpha^{-1}N_\alpha$ 写为经典 Gauss–Seidel 的 $(I-L)^{-1}U$，随后却用一般分裂的 $T$ 来计算谱半径。两者可以不同。取 $A=\left(\begin{smallmatrix}1&-1/2\\-1/2&1\end{smallmatrix}\right)$、$L_m=0$，一般分裂的 $T$ 具有两个非零非对角元 $1/2$，谱半径为 $1/2$。经典 Gauss–Seidel 矩阵的两行是 $(0,1/2)$ 和 $(0,1/4)$，谱半径是 $1/4$。

由式 (3.2) 消去 $M_\alpha,N_\alpha$ 的共同左因子 $I+S_\alpha$，得到 $M_\alpha^{-1}N_\alpha=(I-L_m)^{-1}U_m=T$。因此用于引理 3.5 的非负性和收敛性仍由定理假设给出。 [定理 3.1](https://www.researchgate.net/publication/222618475_Modified_Gauss-Seidel_method_and_Jacobi_type_method_for_Z-matrices#:~:text=Our%20main%20result%20in%20this%20section)

严格谱半径比较也可直接从原证明的 Perron 向量关系得到。在 $A$ 不可约且各 $\alpha_i>0$ 的情形，取 $x>0$ 使 $Tx=rx$，其中 $r=\rho(T)\in(0,1)$。式 (3.2) 给出

$$
rx-T_\alpha x=(1-r)E_\alpha^{-1}S_\alpha x=:y.
$$

$y\ge0$，且前 $n-1$ 项严格为正，因为论文假设相邻上对角元都非零，$E_\alpha^{-1}$ 又有正对角元。于是 $\rho(T_\alpha)\le r$。若等号成立，取非零非负左 Perron 向量 $u$，则 $u^\top y=0$，故 $u$ 只在最后一项为正，并且 $y_n=0$。这迫使 $E_\alpha^{-1}$ 最后一行的前 $n-1$ 项为零。由于 $(F_\alpha)_{nn}=0$，有 $(T_\alpha)_{nn}=0$。但最后一坐标单独支撑的左特征向量要求 $(T_\alpha)_{nn}=r>0$，矛盾。故严格比较成立。

程序从 $A$ 和参数构造四个迭代矩阵，以精确分数核验各项及特征多项式系数。 [复算程序](verify-0349.py)
