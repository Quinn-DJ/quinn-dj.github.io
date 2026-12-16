---
title: 函数项级数
up: 09-numerical-series.md
tags:
  - 数学分析
  - 函数项级数
  - 幂级数
---

# 第10章：函数项级数

!!! note math-env unnumbered "记号约定"
    设 $\{u_n(x)\}$ 为定义在公共集合 $E \subset \mathbb{R}$ 上的函数列，函数项级数 $\sum_{n=1}^{\infty} u_n(x)$ 的部分和函数列记为 $S_n(x) = \sum_{k=1}^n u_k(x)$。记 $S_n(x) \stackrel{D}{\Rightarrow} S(x)$ 表示函数列 $\{S_n(x)\}$ 在集合 $D$ 上一致收敛于 $S(x)$。

## 1. 函数项级数的一致收敛性

### 1.1 点态收敛与交换运算次序的反例

对每个固定的 $x_0 \in E$，若数项级数 $\sum_{n=1}^{\infty} u_n(x_0)$ 收敛，称 $x_0$ 为收敛点；全体收敛点构成**收敛域** $D \subset E$，并在 $D$ 上定义**和函数** $S(x) = \sum_{n=1}^{\infty} u_n(x) = \lim_{n \to \infty} S_n(x)$，称级数在 $D$ 上**点态收敛**于 $S(x)$。

仅靠点态收敛不足以保持连续性、可导性与可积性，也不足以交换极限、求导或积分与无穷求和的次序：

- **连续性失效**：$S_n(x) = x^n$ 在 $(-1, 1]$ 上连续，点态收敛于在 $x = 1$ 处间断的分段函数。
- **逐项求导失效**：$S_n(x) = \frac{\sin nx}{\sqrt{n}}$ 在 $\mathbb{R}$ 上收敛于 $S(x) \equiv 0$，但 $S_n'(x) = \sqrt{n}\cos nx$ 在 $x = 0$ 处趋于 $+\infty$。
- **可积性与逐项积分失效**：$S_n(x) = nx(1 - x^2)^n$ 在 $[0, 1]$ 上收敛于 $S(x) \equiv 0$，但 $\int_0^1 S_n(x)\,\mathrm{d}x = \frac{n}{2(n+1)} \to \frac{1}{2} \ne 0$；令 $S_n(x) = 1$（当 $n!x \in \mathbb{Z}$）及 $0$（其余点），每项可积但点态极限为不可积的 Dirichlet 函数。

### 1.2 一致收敛与等价刻画

!!! definition math-env numbered "定义 10.1.1（一致收敛与内闭一致收敛）"
    1. **一致收敛**：若对任意 $\varepsilon > 0$，存在仅依赖于 $\varepsilon$（与 $x$ 无关）的正整数 $N(\varepsilon)$，使得当 $n > N(\varepsilon)$ 时，对**一切** $x \in D$ 均有

        $$|S_n(x) - S(x)| < \varepsilon,$$

        则称函数列 $\{S_n(x)\}$ 在 $D$ 上**一致收敛**（uniformly convergent）于 $S(x)$，记为 $S_n(x) \stackrel{D}{\Rightarrow} S(x)$。若 $\sum_{n=1}^{\infty} u_n(x)$ 的部分和列在 $D$ 上一致收敛于 $S(x)$，则称该函数项级数在 $D$ 上一致收敛于 $S(x)$。
    2. **内闭一致收敛**：若对任意闭区间 $[a, b] \subset D$，$\{S_n(x)\}$ 在 $[a, b]$ 上一致收敛于 $S(x)$，则称 $\{S_n(x)\}$ 在 $D$ 上**内闭一致收敛**。

由定义立得必要条件：若 $\sum_{n=1}^{\infty} u_n(x)$ 在 $D$ 上一致收敛，则通项列 $\{u_n(x)\}$ 在 $D$ 上一致收敛于 $0$。

!!! theorem math-env numbered "定理 10.1.1（一致收敛的上确界刻画与数列刻画）"
    设 $\{S_n(x)\}$ 在 $D$ 上点态收敛于 $S(x)$，则以下三命题等价：

    1. $S_n(x) \stackrel{D}{\Rightarrow} S(x)$；
    2. 上确界距离趋于零：$\lim_{n \to \infty} \sup_{x \in D} |S_n(x) - S(x)| = 0$；
    3. 对任意数列 $\{x_n\} \subset D$，均有 $\lim_{n \to \infty} (S_n(x_n) - S(x_n)) = 0$。

命题 (3) 常用于否定一致收敛：只需构造点列 $\{x_n\} \subset D$ 使 $S_n(x_n) - S(x_n) \not\to 0$。例如对 $S_n(x) = x^n$（$x \in [0, 1)$），取 $x_n = 1 - \frac{1}{n}$ 得 $S_n(x_n) \to \mathrm{e}^{-1} \ne 0$，故在 $[0, 1)$ 上不一致收敛（但在 $[0, 1)$ 上内闭一致收敛）。

---

## 2. 一致收敛级数的判别与性质

### 2.1 一致收敛判别法

!!! theorem math-env numbered "定理 10.2.1（一致收敛的 Cauchy 收敛原理）"
    函数项级数 $\sum_{n=1}^{\infty} u_n(x)$ 在 $D$ 上一致收敛的充要条件是：对任意 $\varepsilon > 0$，存在 $N = N(\varepsilon)$，使对一切 $m > n > N$ 与一切 $x \in D$，均有

    $$\left| \sum_{k=n+1}^m u_k(x) \right| < \varepsilon.$$

!!! theorem math-env numbered "定理 10.2.2（Weierstrass $M$-判别法）"
    若对一切 $x \in D$ 与 $n \in \mathbb{N}_+$ 有 $|u_n(x)| \leqslant a_n$，且正项数项级数 $\sum_{n=1}^{\infty} a_n$ 收敛，则 $\sum_{n=1}^{\infty} u_n(x)$（以及 $\sum_{n=1}^{\infty} |u_n(x)|$）在 $D$ 上一致收敛。

!!! theorem math-env numbered "定理 10.2.3（函数项级数的 Abel 与 Dirichlet 判别法）"
    设函数项级数 $\sum_{n=1}^{\infty} a_n(x)b_n(x)$（$x \in D$）满足下列条件之一，则它在 $D$ 上一致收敛：

    1. **Abel 判别法**：对每个固定的 $x \in D$，$\{a_n(x)\}$ 关于 $n$ 单调，且 $\{a_n(x)\}$ 在 $D$ 上**一致有界**（$|a_n(x)| \leqslant M$）；同时 $\sum_{n=1}^{\infty} b_n(x)$ 在 $D$ 上一致收敛。
    2. **Dirichlet 判别法**：对每个固定的 $x \in D$，$\{a_n(x)\}$ 关于 $n$ 单调，且 $\{a_n(x)\}$ 在 $D$ 上**一致收敛于 $0$**；同时部分和列 $\left\{\sum_{k=1}^n b_k(x)\right\}$ 在 $D$ 上**一致有界**（$\left|\sum_{k=1}^n b_k(x)\right| \leqslant M$）。

*证明*：对 Cauchy 段 $\sum_{k=n+1}^m a_k(x)b_k(x)$ 直接应用 Abel 引理（引理 9.4.1）并结合定理 10.2.1 即得。

两个典型推论：

- 若数项级数 $\sum_{n=1}^{\infty} a_n$ 收敛，由 Abel 判别法知 $\sum_{n=1}^{\infty} a_n x^n$ 在 $[0, 1]$ 上一致收敛。
- 若数列 $\{a_n\}$ 单调趋于 $0$，在 $[\delta, 2\pi - \delta]$ 上 $\left|\sum_{k=1}^n \cos kx\right|, \left|\sum_{k=1}^n \sin kx\right| \leqslant \frac{1}{\sin(\delta/2)}$ 一致有界，由 Dirichlet 判别法知 $\sum a_n \cos nx$ 与 $\sum a_n \sin nx$ 在 $(0, 2\pi)$ 上内闭一致收敛。

### 2.2 一致收敛级数的三大分析性质与 Dini 定理

!!! theorem math-env numbered "定理 10.2.4（连续性、逐项积分与逐项求导定理）"
    设函数列 $\{S_n(x)\}$ 定义在闭区间 $[a, b]$ 上（对应于函数项级数 $\sum_{n=1}^{\infty} u_n(x)$ 的部分和列）：

    1. **连续性定理**：若每项 $S_n \in C[a, b]$ 且 $S_n \stackrel{[a, b]}{\Rightarrow} S$，则 $S \in C[a, b]$，且对任意 $x_0 \in [a, b]$ 有 $\lim_{x \to x_0} \lim_{n \to \infty} S_n(x) = \lim_{n \to \infty} \lim_{x \to x_0} S_n(x)$。
    2. **逐项积分定理**：若每项 $S_n \in C[a, b]$ 且 $S_n \stackrel{[a, b]}{\Rightarrow} S$，则 $S$ 在 $[a, b]$ 上可积，且

        $$\int_a^b S(x)\,\mathrm{d}x = \lim_{n \to \infty} \int_a^b S_n(x)\,\mathrm{d}x \qquad \left(\int_a^b \sum_{n=1}^{\infty} u_n(x)\,\mathrm{d}x = \sum_{n=1}^{\infty} \int_a^b u_n(x)\,\mathrm{d}x\right).$$

    3. **逐项求导定理**：若每项 $S_n \in C^1[a, b]$，$\{S_n(x)\}$ 在 $[a, b]$ 上（甚至仅在某一点 $x_0 \in [a, b]$）收敛，且导函数列 $\{S_n'(x)\}$ 在 $[a, b]$ 上**一致收敛**于 $\sigma(x)$，则 $\{S_n(x)\}$ 在 $[a, b]$ 上一致收敛于某个 $S \in C^1[a, b]$，且

        $$S'(x) = \sigma(x) = \lim_{n \to \infty} S_n'(x) \qquad \left(\frac{\mathrm{d}}{\mathrm{d}x}\sum_{n=1}^{\infty} u_n(x) = \sum_{n=1}^{\infty} u_n'(x)\right).$$

*证明要点*：

- 连续性：用「三段三角不等式」$|S(x_0+h) - S(x_0)| \leqslant |S(x_0+h) - S_N(x_0+h)| + |S_N(x_0+h) - S_N(x_0)| + |S_N(x_0) - S(x_0)| < \varepsilon$。
- 逐项积分：$\left|\int_a^b S_n - \int_a^b S\right| \leqslant \int_a^b |S_n - S| < (b - a)\varepsilon$。
- 逐项求导：对 $S_n' \Rightarrow \sigma$ 应用连续性与逐项积分，得 $\int_a^x \sigma(t)\,\mathrm{d}t = \lim_{n\to\infty}(S_n(x) - S_n(a)) = S(x) - S(a)$，两边求导即得 $S'(x) = \sigma(x)$。

由于连续与可导均为局部性质，在开区间 $(a, b)$ 上只需**内闭一致收敛**即可推出和函数在 $(a, b)$ 上连续或逐项可导。

!!! theorem math-env numbered "定理 10.2.5（Dini 定理）"
    设 $\{S_n(x)\}$ 在闭区间 $[a, b]$ 上点态收敛于 $S(x)$，若满足：

    1. 每项 $S_n \in C[a, b]$；
    2. 极限函数 $S \in C[a, b]$；
    3. 对每个固定的 $x \in [a, b]$，$\{S_n(x)\}$ 关于 $n$ 单调（对应函数项级数为定号级数），

    则 $S_n(x) \stackrel{[a, b]}{\Rightarrow} S(x)$。

*证明*：反证。若不一致收敛，存在 $\varepsilon_0 > 0$、$n_k \to \infty$ 与 $x_k \in [a, b]$ 使 $|S_{n_k}(x_k) - S(x_k)| \geqslant \varepsilon_0$。由闭区间紧性不妨设 $x_k \to \xi \in [a, b]$。取 $N$ 使 $|S_N(\xi) - S(\xi)| < \frac{\varepsilon_0}{2}$，由 $S_N - S$ 在 $\xi$ 处连续，对充分大的 $k$ 有 $|S_N(x_k) - S(x_k)| < \varepsilon_0$。再由单调性，当 $n_k > N$ 时 $|S_{n_k}(x_k) - S(x_k)| \leqslant |S_N(x_k) - S(x_k)| < \varepsilon_0$，矛盾。

注意闭区间条件不可改为开区间（反例：$S_n(x) = x^n$ 在 $(0, 1)$ 上单调递减收敛于 $0$，但不一致收敛）。

!!! example math-env numbered "例 10.2.1（van der Waerden 处处连续但处处不可导的函数）"
    设 $\varphi(x)$ 为 $x$ 到最近整数的距离（周期为 $1$，连续且 $0 \leqslant \varphi(x) \leqslant \frac{1}{2}$），定义

    $$f(x) = \sum_{n=0}^{\infty} \frac{\varphi(10^n x)}{10^n}.$$

    由 Weierstrass $M$-判别法（$\frac{\varphi(10^n x)}{10^n} \leqslant \frac{1}{2\cdot 10^n}$），级数在 $\mathbb{R}$ 上一致收敛，故 $f$ 处处连续。但对任意 $x = 0.a_1 a_2 \dots \in [0, 1)$，令 $h_m = 10^{-m}$（当 $a_m \notin \{4, 9\}$）或 $-10^{-m}$（当 $a_m \in \{4, 9\}$），则差商 $\frac{f(x + h_m) - f(x)}{h_m} = \sum_{n=0}^{m-1} (\pm 1)$ 为整数且奇偶性与 $m$ 相同，当 $m \to \infty$ 时极限不存在，故 $f$ 在任何点都不可导。

---

## 3. 幂级数

形如 $\sum_{n=0}^{\infty} a_n (x - x_0)^n$ 的函数项级数称为**幂级数**（power series）。作平移可不妨设中心 $x_0 = 0$，即讨论 $\sum_{n=0}^{\infty} a_n x^n$。

### 3.1 收敛半径与求法

!!! theorem math-env numbered "定理 10.3.1（Cauchy-Hadamard 定理）"
    令 $A = \varlimsup_{n \to \infty} \sqrt[n]{|a_n|}$，定义**收敛半径**（radius of convergence）

    $$R = \begin{cases} +\infty, & A = 0, \\ \dfrac{1}{A}, & 0 < A < +\infty, \\ 0, & A = +\infty. \end{cases}$$

    则当 $|x| < R$ 时，幂级数 $\sum_{n=0}^{\infty} a_n x^n$ 绝对收敛；当 $|x| > R$ 时发散；在端点 $x = \pm R$ 处须另行判断。若极限 $\lim_{n \to \infty} \left|\frac{a_{n+1}}{a_n}\right| = A$ 存在，则同样有 $R = \frac{1}{A}$。

### 3.2 Abel 第二定理与幂级数的分析性质

!!! theorem math-env numbered "定理 10.3.2（Abel 第二定理）"
    设幂级数 $\sum_{n=0}^{\infty} a_n x^n$ 的收敛半径为 $R > 0$：

    1. 幂级数在 $(-R, R)$ 上内闭一致收敛；
    2. 若幂级数在右端点 $x = R$ 处收敛，则它在任意闭区间 $[a, R] \subset (-R, R]$ 上一致收敛（左端点 $x = -R$ 对称）。

    概括而言，幂级数在包含于其收敛域内的**任意闭区间**上一致收敛。

*证明要点*：对 (2)，写成 $\sum_{n=0}^{\infty} (a_n R^n)\left(\frac{x}{R}\right)^n$，因 $\sum a_n R^n$ 收敛且 $\left(\frac{x}{R}\right)^n$ 在 $[0, R]$ 上关于 $n$ 单调且一致有界于 $[0, 1]$，由 Abel 判别法即得在 $[0, R]$ 上一致收敛。

由 Abel 第二定理与第 2 节三大性质立得：

!!! theorem math-env numbered "定理 10.3.3（幂级数的连续性、逐项积分与逐项求导）"
    设 $\sum_{n=0}^{\infty} a_n x^n$ 的收敛半径为 $R > 0$，和函数为 $S(x)$：

    1. **连续性**：$S(x)$ 在整个收敛域上连续（包括收敛的端点处的单侧连续）。
    2. **逐项积分**：对收敛域内任意两点 $a, b$，$\int_a^b S(x)\,\mathrm{d}x = \sum_{n=0}^{\infty} \int_a^b a_n x^n\,\mathrm{d}x$；逐项积分所得幂级数 $\sum_{n=0}^{\infty} \frac{a_n}{n+1}x^{n+1}$ 与原级数具有**相同的收敛半径 $R$**（但收敛域在端点处可能扩大）。
    3. **逐项求导**：$S(x)$ 在 $(-R, R)$ 内无穷次可导，可任意次逐项求导，且 $\sum_{n=1}^{\infty} n a_n x^{n-1}$ 与原级数具有**相同的收敛半径 $R$**（但收敛域在端点处可能缩小）。

利用幂级数的端点连续性可迅速导出两个经典数项级数之和，以及 Cauchy 乘积的 Abel 推广：

- $\frac{\pi}{4} = \lim_{x \to 1^-} \arctan x = \sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{2n-1}$；
- $\ln 2 = \lim_{x \to 1^-} \ln(1 + x) = \sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n}$；
- **Abel 乘法定理**：即使 $\sum a_n$ 与 $\sum b_n$ 未必绝对收敛，只要 $\sum a_n, \sum b_n$ 及其 Cauchy 乘积 $\sum c_n$ 都收敛，就有 $\sum_{n=1}^{\infty} c_n = \left(\sum_{n=1}^{\infty} a_n\right)\left(\sum_{n=1}^{\infty} b_n\right)$（构造 $f(x)g(x) = xh(x)$ 在 $(0, 1)$ 成立并令 $x \to 1^-$）。

---

## 4. 函数的幂级数展开

### 4.1 Taylor 级数与余项形式

若 $f$ 在 $O(x_0, r)$ 上可展开为幂级数 $\sum_{n=0}^{\infty} a_n (x - x_0)^n$，则逐项求导后代入 $x = x_0$ 知系数唯一确定为 $a_n = \frac{f^{(n)}(x_0)}{n!}$，此级数称为 $f$ 在 $x_0$ 处的 **Taylor 级数**。

无穷次可导并不保证函数等于其 Taylor 级数。经典反例：

$$f(x) = \begin{cases} \mathrm{e}^{-1/x^2}, & x \ne 0, \\ 0, & x = 0 \end{cases}$$

在 $x = 0$ 处任意阶导数均为 $0$，其 Taylor 级数恒为 $0$，仅在 $x = 0$ 处等于 $f(x)$。

因此，$f \in C^\infty(O(x_0, r))$ 在 $O(x_0, \rho)$ 上等于其 Taylor 级数的充要条件是余项 $r_n(x) = f(x) - \sum_{k=0}^n \frac{f^{(k)}(x_0)}{k!}(x - x_0)^k$ 满足 $\lim_{n \to \infty} r_n(x) = 0$。

!!! theorem math-env numbered "定理 10.4.1（Taylor 公式的三种余项）"
    设 $f$ 在 $O(x_0, r)$ 上有 $n + 1$ 阶连续导数，则余项 $r_n(x)$ 有以下三种表达形式（其中 $0 < \theta < 1$）：

    1. **积分余项**（逐次分部积分导出）：

        $$r_n(x) = \frac{1}{n!} \int_{x_0}^x f^{(n+1)}(t)(x - t)^n\,\mathrm{d}t.$$

    2. **Lagrange 余项**（对积分余项保留 $(x - t)^n$ 用积分第一中值定理）：

        $$r_n(x) = \frac{f^{(n+1)}(x_0 + \theta(x - x_0))}{(n + 1)!} (x - x_0)^{n+1}.$$

    3. **Cauchy 余项**（把 $f^{(n+1)}(t)(x - t)^n$ 整体作为被积函数用积分第一中值定理）：

        $$r_n(x) = \frac{f^{(n+1)}(x_0 + \theta(x - x_0))}{n!} (1 - \theta)^n (x - x_0)^{n+1}.$$

### 4.2 基本初等函数的 Taylor 展开

| 函数 | 在 $x_0 = 0$ 处的幂级数展开 | 成立范围（收敛域） |
| :--- | :--- | :--- |
| $\mathrm{e}^x$ | $\sum_{n=0}^{\infty} \dfrac{x^n}{n!}$ | $(-\infty, +\infty)$ |
| $\sin x$ | $\sum_{n=0}^{\infty} \dfrac{(-1)^n}{(2n+1)!} x^{2n+1}$ | $(-\infty, +\infty)$ |
| $\cos x$ | $\sum_{n=0}^{\infty} \dfrac{(-1)^n}{(2n)!} x^{2n}$ | $(-\infty, +\infty)$ |
| $\dfrac{1}{1 - x}$ | $\sum_{n=0}^{\infty} x^n$ | $(-1, 1)$ |
| $\ln(1 + x)$ | $\sum_{n=1}^{\infty} \dfrac{(-1)^{n-1}}{n} x^n$ | $(-1, 1]$ |
| $\arctan x$ | $\sum_{n=1}^{\infty} \dfrac{(-1)^{n-1}}{2n-1} x^{2n-1}$ | $[-1, 1]$ |
| $\arcsin x$ | $x + \sum_{n=1}^{\infty} \dfrac{(2n-1)!!}{(2n)!!} \dfrac{x^{2n+1}}{2n+1}$ | $[-1, 1]$ |
| $(1 + x)^\alpha$（$\alpha \notin \mathbb{N}$） | $\sum_{n=0}^{\infty} \binom{\alpha}{n} x^n$ | $\alpha \leqslant -1$: $(-1, 1)$；$-1 < \alpha < 0$: $(-1, 1]$；$\alpha > 0$: $[-1, 1]$ |

其中 $(1 + x)^\alpha$ 在 $(-1, 1)$ 上收敛于自身需用 **Cauchy 余项**证明（Lagrange 余项无法处理 $x \in (-1, 0)$ 的情形），端点处的敛散性分别由通项检验（$\alpha \leqslant -1$）、Leibniz / 调和比较（$-1 < \alpha < 0$）和 Raabe 判别法（$\alpha > 0$）确定。

间接展开的常用手段包括：拆分为部分分式、逐项求导/积分、Cauchy 乘积、待定系数法（如 $\tan x = x + \frac{1}{3}x^3 + \frac{2}{15}x^5 + \dots$）以及复合代入法。

---

## 5. 用多项式逼近连续函数

Taylor 展开要求函数无穷次可导，对一般连续函数并不适用；若允许用一般的 $n$ 次多项式序列（而不限于幂级数的部分和）来逼近，则任何闭区间上的连续函数都可被多项式一致逼近。

!!! theorem math-env numbered "定理 10.5.1（Weierstrass 第一逼近定理）"
    设 $f \in C[a, b]$，则对任意 $\varepsilon > 0$，存在多项式 $P(x)$，使得对一切 $x \in [a, b]$ 均有

    $$|P(x) - f(x)| < \varepsilon.$$

*证明*（Korovkin 证法，通过线性变换不妨设 $[a, b] = [0, 1]$）：定义 $f$ 的 $n$ 次 **Bernstein 多项式**

$$B_n(f, x) = \sum_{k=0}^n f\!\left(\frac{k}{n}\right) \binom{n}{k} x^k (1 - x)^{n-k}.$$

算子 $B_n$ 是线性的且保序（$f \geqslant g \implies B_n(f) \geqslant B_n(g)$），直接计算得对测试函数 $1, t, t^2$ 有

$$B_n(1, x) = 1, \qquad B_n(t, x) = x, \qquad B_n(t^2, x) = x^2 + \frac{x(1 - x)}{n},$$

故对任意固定参数 $s \in [0, 1]$，有 $B_n((t - s)^2, x) = (x - s)^2 + \frac{x(1 - x)}{n}$。

因 $f \in C[0, 1]$ 有界（$|f| \leqslant M$）且一致连续，对任意 $\varepsilon > 0$ 存在 $\delta > 0$ 使 $|t - s| < \delta$ 时 $|f(t) - f(s)| < \frac{\varepsilon}{2}$；当 $|t - s| \geqslant \delta$ 时有 $|f(t) - f(s)| \leqslant 2M \leqslant \frac{2M}{\delta^2}(t - s)^2$。合并得对一切 $t, s \in [0, 1]$：

$$|f(t) - f(s)| \leqslant \frac{\varepsilon}{2} + \frac{2M}{\delta^2}(t - s)^2.$$

关于 $t$ 两边作用线性保序算子 $B_n$，再令 $s = x$ 并利用 $x(1 - x) \leqslant \frac{1}{4}$，即得

$$|B_n(f, x) - f(x)| \leqslant \frac{\varepsilon}{2} + \frac{2M}{\delta^2}\cdot\frac{x(1 - x)}{n} \leqslant \frac{\varepsilon}{2} + \frac{M}{2n\delta^2}.$$

取 $n > \frac{M}{\delta^2 \varepsilon}$，即对一切 $x \in [0, 1]$ 有 $|B_n(f, x) - f(x)| < \varepsilon$，从而 $B_n(f, x) \stackrel{[0, 1]}{\Rightarrow} f(x)$。

---

## 相关笔记

- 常微分方程的[一阶常微分方程的适定性](../ode/05-well-posedness.md)利用一致收敛与 Picard 迭代构造解序列。
- 研究记录[卷积：从数学到深度学习](../../notes/convolution.md)结合 Fourier 展开讨论了卷积定理与频域视角。

---

## 参考资料

1. 陈纪修、於崇华、金路：《数学分析》（第三版，下册），高等教育出版社，第十章「函数项级数」。
