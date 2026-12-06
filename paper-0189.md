# Notes on the Sum of Powers of the Signless Laplacian Eigenvalues of Graphs

[期刊排版 PDF](https://combinatorialpress.com/article/ars/Volume%20117/volume-117-paper-7.pdf)

## S · 删边造成的秩变化使负幂和反向

第 87 页定理 2.1 称 $\alpha<0$ 时删边严格提高 $S_\alpha$，其定义只对非零特征值求和。$K_3$ 的无符号拉普拉斯谱为 $4,1,1$，删一边得谱为 $3,1,0$ 的 $P_3$。负一次幂和从 $9/4$ 降至 $4/3$，同时推翻第 89 页定理 4.1(2) 的三点结论。

设 $H=G-e$。两矩阵相差正半定秩一项。若删边保持秩，逐项比较正特征值并用迹差 2，得到 $S_\alpha(H)>S_\alpha(G)$。若秩下降 1，交错给 $q_j(H)\ge q_{j+1}(G)>0$，取负幂后再加上 $q_1(G)^\alpha$，得到 $S_\alpha(H)<S_\alpha(G)$。

在连通非二部类，补全至完全图使负幂和严格下降；在连通二部类，补全至完全二部图后，各部尽量等大时最小。正文进一步给出两类最优值的唯一切换阈值。第 89 页定理 4.2(2) 也有独立反例：四点、连通度至多 2 时，刊文的唯一候选 $K_4-e$ 给 $S_{-1}=5/2$，而同类 $C_4$ 给 $5/4$。

[完整证据](audit-07.txt#L211) · [返回首页](README.md)
