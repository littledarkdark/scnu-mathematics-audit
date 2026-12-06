# 0344 · On left restriction semigroups with zero

Baddi-Ul-Zaman，*Kuwait Journal of Science* 50(2A)，2023，DOI 10.48129/kjs.16921。期刊整期 PDF 的第 50 页列作者署名为华南师范大学数学科学学院。下文使用该 PDF 显示的整期页码。 [书目条目](https://omanscience.com/en/articles/on-left-restriction-semigroups-with-zero) · [刊行版](https://journalskuwait.org/kjs/full-issue/April_2023_50-2.pdf#page=50)

## A · 第 57 页的等价关系会分裂不可约分量

命题 5.2 之后的末段以 $r(\alpha)=d(\beta)$ 定义关系 $\Phi$，并断言包含 $\Phi$ 的最小等价关系的类就是定理 4.3 给出的不可约分量。取 $X=\{1,2\}$，$S=\{0,\operatorname{id}_{\{1\}},\operatorname{id}_X\}$。其中 $0$ 为空映射，乘法是按从左至右复合，定义域投影是映射自身。对部分恒等映射，乘法等于定义域相交，因此 $S$ 对复合和投影封闭。

每个元素的值域和定义域都是同一个集合。于是 $r(\alpha)=d(\beta)$ 当且仅当 $\alpha=\beta$，其等价闭包将两个非零元素分开。但任何含 $\operatorname{id}_X$ 的理想都含全部 $S$，因为 $x=\operatorname{id}_X x$。因此 $S$ 只有一个不可约正交分量。若希望例子同时满足原子性，可用 $X$ 上全部四个部分恒等映射，它们组成由原子生成的布尔半格，仍只有一个不可约分量，而原判据把三个非零元素分开。 [第 57 页末段](https://journalskuwait.org/kjs/full-issue/April_2023_50-2.pdf#page=57)

## 修订的部分映射判据

先把内在零元表示为空映射。具体地，若零元在忠实表示中是定义域 $D$ 上的恒等映射，则与该零元的两侧乘积都等于零元，故每个表示映射在 $D$ 上都是恒等且不会将 $X\setminus D$ 中的点送入 $D$。限制到 $X\setminus D$ 后仍忠实，并把零元表示为空映射。

在非零元素上，以 $r(\alpha)\cap d(\beta)\ne\varnothing$ 生成等价关系，即把满足 $\alpha\beta\ne0$ 的两个因子连接起来，视边为无向。设 $\gamma=\alpha\beta\ne0$。用 $\alpha^\dagger$ 表示 $\alpha$ 的定义域投影。因 $d(\gamma)\subseteq d(\alpha)$，有 $\alpha^\dagger\alpha\ne0$ 和 $\alpha^\dagger\gamma\ne0$，所以两个因子和它们的乘积都在同一连通分量。各分量添回同一个零元后成为双侧理想，异分量间乘积为零。若某个分量还可分裂成两个非零正交理想，由于非零乘积不可能跨两个理想，生成边也无法跨越两者，与该分量的连通性矛盾。

## 定理 4.3 的通用图论证明

对任意非平凡带零半群，以非零元素为顶点，把每个非零乘积 $xy$ 分别与 $x,y$ 联边。各连通分量添零后是理想，而且异分量乘积为零。因此它们组成一个正交分解。

在任何正交分解中，$xy\ne0$ 时，含 $x$ 的理想包含 $xy$，含 $y$ 的理想也包含 $xy$。两项交集含非零元素，所以必须是同一项。故每条边的两端同属一项，每个连通分量都不能被拆开。该分量也不能在自身内部进一步正交分解，因为同一论证会禁止边跨项。这样证明了不可约正交分量的存在和唯一性。对于左限制部分映射，这个图与交集判据有相同的连通分量，因为非零乘积连接因子和乘积，而上一节给出了用定义域投影连通这些点的方法。 [定理 4.3](https://journalskuwait.org/kjs/full-issue/April_2023_50-2.pdf#page=55)

复算程序枚举两点集上全部 $34$ 个含空映射且对复合和定义域投影封闭的部分变换子半群。交集判据、非零乘积图、由非零主理想相交生成的关系三者在每个模型上均给出相同的分量。 [复算程序](verify-0344.mjs)
