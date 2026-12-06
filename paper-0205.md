# 线性互补问题的若干注记

[期刊PDF 入口](https://journal-n.scnu.edu.cn/cn/article/pdf/preview/hnsfdxxbzrkxb-988.pdf)

## B · 非负矩阵的互补可解性需要正对角元

本轮核查使用期刊 PDF 的索引正文。期刊 PDF 直接下载受访问验证限制。

定理 4 条件 (1) 的证明从逐项非负推出 $A\in C_0$，再从 $C_0\cap R_0\subseteq Q$ 推出 $A\in Q$，该步需要明确已假设 $A\in R_0$。单独由非负性不能推出 $Q$：$A=[0],q=-1$ 时，任取 $z\ge0$ 都有 $Az+q=-1$。

对逐项非负矩阵，两类都等价于对角元全正。某对角元为零时，$e_i$ 是齐次问题的非零解；取 $q_i=-1,q_j=1$（$j\ne i$）又给出无解实例。对角元全正时，$z^\top Az>0$ 对任何非零 $z\ge0$ 成立。给定任意 $q$，在足够大的闭盒上对 $z\mapsto\Pi(z-Az-q)$ 应用 Brouwer 不动点定理。上端点的边界因 $(Az+q)_i>0$ 不可能固定，再检查零坐标和内部坐标便得到互补解。

[完整证据](audit-08.txt#L9) · [返回首页](README.md)
