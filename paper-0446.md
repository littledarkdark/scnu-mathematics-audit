# 0446 · Combined bounds for the standard and generalized singular value decompositions

Xiao Shan Chen、Xue Qing Zou、Seak-Weng Vong，*Electronic Transactions on Numerical Analysis* 65，500–516，DOI 10.1553/etna_vol65s500。前两位作者署华南师范大学数学科学学院。期刊目录及上线日期为 2026，刊行 PDF 页眉为 2025。 [刊行版](https://etna.ricam.oeaw.ac.at/vol.65.2026/pp500-516.dir/pp500-516.pdf)

## S · 第 512–514 页，定理 4.3 的矩形扰动界

取 $(m,p,n)=(3,2,2)$、$\ell=1$。令 $A=[e_1,e_2]$、$B=0$、$\widetilde A=(3/5)[e_3,e_2]$、$\widetilde B=(4/5)I_2$。两对堆叠矩阵的列均正交归一，原广义奇异值对都是 $(1,0)$，扰动对都是 $(3/5,4/5)$。上块首列的主角为 $\pi/2$、下块主角为 0，刊行公式取 $\widetilde\eta=4/5$。于是式 (4.12) 左端是 $16/25+16/25=32/25$。右端测量在 $e_3\oplus0$、$0\oplus f_1$ 上的投影之差；原投影为零，扰动投影是到 $(3e_3\oplus4f_1)/5$ 的秩一投影，因此右端等于 1。

正确间隔始终纳入原 $\eta$。若 $m>n$，应纳入扰动头组的 $\min_{j\le\ell}\widetilde\alpha_j$；若 $p>n$，纳入原尾组的 $\min_{i>\ell}\beta_i$。取这些量的最小值。理由是上块多出的方向对应附加尾组 $(0,1)$，要与扰动头组配对；下块多出的方向对应扰动附加头组 $(1,0)$，要与原尾组配对。反例中修订间隔为 $3/5$，恰好取等。

全面修正可增广到方阵，把尾组和头组选入共同的新正交坐标轴。这样投影之差的范数保持，主角的正弦谱只增加零值。应用方阵定理 4.1，再从匹配中删去共同附加端点，代价不增。原记录给出嵌入分块及各维度边界。

[原记录第 7360 行](audit-19.txt#L160)
