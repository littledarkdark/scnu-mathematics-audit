# 0425 · Practical stability of linear switched impulsive system with time delay

Shao'e Li、Weizhen Feng，*Electronic Journal of Differential Equations* 2014，No. 262，1–21。两位作者署华南师范大学数学科学学院。 [刊行版](https://ejde.math.txstate.edu/Volumes/2014/262/li.pdf)

## A · 第 4 页，引理 3.4 的滞后比较

取 $t_0=1,t_j=1+2j,r=1,\sigma=2,b=1,p=0,q=1/20,d_j=1,\delta=2,\lambda=1/10$。写 $u=t-1$，令 $u\le-1/2$ 时 $f(1+u)=80$，$-1/2\le u\le0$ 时为 $1-158u$，$u\ge0$ 时为 $e^{-u/10}\min(1+2u,2)$。在 $0<u\le1/2$ 时，滞后上确界至少为 80，故所需导数界的右端至少为 4 而左端小于 2；其余正时间左导数为负。脉冲条件取等，加权量 $g(t)=\min(1+2(t-1),2)$。取 $t_*=1,t^*=9/4$。刊行版用于比较的固定区间是 $[2,9/4]$，其上 $g$ 恒为 2，且整个待比较区间内 $\delta g(t)\ge2$。参数满足 (3.5)，例如 $(\log2)/2-e^{1/10}/10>1/4-1/9>1/10$。但 $g(9/4)/g(1^+)=2=\delta$，刊行版的严格号失败。

把比较前提改成对每个 $t$ 要求 $\delta g(t)\ge\sup_{s\in[t-r,t]}g(s)$。由加权关系，$e^{\lambda(t-t_0)}\sup_{[t-r,t]}f\le e^{\lambda r}\sup_{[t-r,t]}g$，所以 $D^-g\le Cg$，$C=\lambda+p+q\delta e^{\lambda r}<\log(\delta)/\sigma$。Dini 比较给 $g(t^*)\le e^{C(t^*-t_*)}g(t_*^+)<\delta g(t_*^+)$，分别在 $C\le0$ 及 $C>0$ 使用 $\delta>1$ 和 $t^*-t_*\le\sigma$。原记录附定理 4.11 在同一滞后条件下的归纳补证。

[原记录第 6876 行](audit-18.txt#L76)
