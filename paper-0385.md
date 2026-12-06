# 0385 · Minimal Energy of Bicyclic Graphs of a Given Diameter

Yong Yang、Bo Zhou。《MATCH Communications in Mathematical and in Computer Chemistry》59(2)，321–342，2008。[刊行 PDF 第 340 页](https://match.pmf.kg.ac.rs/electronic_versions/Match59/n2/match59n2_321-342.pdf#page=20)

## 猜想 1 的反例

猜想 1 讨论直径为 $n-2$ 的双圈图。当 $n\equiv2\pmod4$ 时，猜想给出的能量最小位置是 $s=n/2-3$。取 $n=30$，猜想预测 $s=12$，而 $s=10$ 的能量更低。用有理区间包围两图能量，得到

| 图 | 能量下界 | 能量上界 |
| --- | ---: | ---: |
| $B_{30}^{10}$ | $84423679315824/2199023255552$ | $84423679315914/2199023255552$ |
| $B_{30}^{12}$ | $84423684186315/2199023255552$ | $84423684186405/2199023255552$ |

第一个区间的上端严格小于第二个区间的下端。刊行定理 3 讨论 $3\le d\le n-3$，这两个图的直径都是 $28$。

## 图的构造与复算

在顶点 $0,\ldots,n-2$ 上取一条路径，将余下顶点连接到路径上的 $s,s+1,s+2$。一个经过新顶点的路径段可以换成长度不增的原路径段，故原路径的两端仍相距 $n-2$。对每个候选图，对有理数 $x$ 用 $xI-A$ 的惯性计数定位正特征值，再用有理区间相加。邻接矩阵的迹为零，图能量等于正特征值之和的两倍。

可用 Python 3 和标准库复算。下面的命令对 $6\le n\le64$ 枚举所有候选位置并检查最小能量区间是否与其余区间严格分离。

~~~sh
python verify-bicyclic-diameter-energy.py --max-order 64 --bits 42
~~~

18 个偶数阶 $n=30,32,\ldots,64$ 与猜想不符。$30\le n\le38$ 的偶数阶的唯一最小位置是 $s=10$，$40\le n\le64$ 的偶数阶的唯一最小位置是 $s=8$。更高阶的完整分类仍待证明。

[复算脚本](verify-bicyclic-diameter-energy.py) · [完整证据](audit-16.txt#L153) · [返回首页](README.md)
