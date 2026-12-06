# 0342 · Injective hulls for posemigroups

Xia Zhang、Valdis Laan，*Proceedings of the Estonian Academy of Sciences* 63(4)，372–378（2014），DOI 10.3176/proc.2014.4.02。刊行首页列出 Xia Zhang 的华南师范大学数学科学学院署名。 [刊行版](https://kirj.ee/public/proceedings_pdf/2014/issue_4/Proc-2014-4-372-378.pdf) · [刊行版存档](https://pdfs.semanticscholar.org/a1b2/0fb85e473387efed17b544a353dc82d88a6f.pdf)

## B · 例 10 的乘法半群

第 377 页例 10 断言，通常加法、乘法下的两个自然数半群都可消去，并且都没有幺元。乘法的双侧幺元是 $1$，不受自然数是否含 $0$ 的约定影响。若包含 $0$，乘法还因 $0\cdot1=0\cdot2$ 失去消去律，加法则以 $0$ 为幺元。两种通常运算都不满足第 376 页定义的负序条件，例如 $2\cdot2>2$ 且 $1+1>1$。 [例 10](https://kirj.ee/public/proceedings_pdf/2014/issue_4/Proc-2014-4-372-378.pdf#page=6)

**修正例子。** 用正整数加法及正偶整数乘法。它们都在通常序下全序、保持运算的单调性并可消去。正整数加法的潜在幺元 $0$ 不在域内。若正偶整数乘法有幺元 $e$，则 $2e=2$ 迫使 $e=1$，也不在域内。分别由 $1+1>1$ 和 $2\cdot2>2$ 验证两个例子均不负序。它们因而都适用推论 9(3)。

## 定理 7 中所需的本质嵌入

对有序半群 $S$，写 $b\downarrow$ 为由 $b$ 生成的下集。刊行定义 $x\in\operatorname{cl}(I)$，当且仅当对任意 $a,b,c\in S$，由 $aIc\subseteq b\downarrow$ 可以推出 $axc\le b$。

若每个主下集闭合，则 $\eta(s)=s\downarrow$ 保乘且是序嵌入，从而属于刊行的 $\mathcal E_{\le}$。考察与 $\eta$ 复合后属于 $\mathcal E_{\le}$ 的次可乘序映射 $\psi$，并设 $\psi(I_1)\cdots\psi(I_n)\le\psi(J)$。若 $aJc\subseteq b\downarrow$，则对任取的 $i_j\in I_j$，由单调性和次可乘性有

$$
\psi(a\downarrow)\psi(i_1\downarrow)\cdots\psi(i_n\downarrow)\psi(c\downarrow)
\le\psi(a\downarrow\circ J\circ c\downarrow)\le\psi(b\downarrow).
$$

末步用了闭下集的乘积 $I\circ J=\operatorname{cl}((IJ)\downarrow)$ 及闭包核的乘积恒等式。由 $\psi\eta$ 的反射条件得 $ai_1\cdots i_nc\le b$。令 $K=(I_1\cdots I_n)\downarrow$，便有 $aKc\subseteq b\downarrow$，故每个 $x\in\operatorname{cl}(K)$ 都满足 $axc\le b$。这个结果对 $J$ 的所有这类上界成立，所以 $\operatorname{cl}(K)\subseteq\operatorname{cl}(J)=J$。这正是 $\psi$ 自身的反射条件，证明了 $\eta$ 的本质性。刊行定理 7 和推论 9(3) 在替换例 10 后仍可使用。 [闭包定义](https://kirj.ee/public/proceedings_pdf/2014/issue_4/Proc-2014-4-372-378.pdf#page=3) · [定理 7](https://kirj.ee/public/proceedings_pdf/2014/issue_4/Proc-2014-4-372-378.pdf#page=4) · [推论 9](https://kirj.ee/public/proceedings_pdf/2014/issue_4/Proc-2014-4-372-378.pdf#page=5)
