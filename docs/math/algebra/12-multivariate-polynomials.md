---
title: 多元多项式理论
up: 11-univariate-polynomials.md
tags:
  - 高等代数
  - 多项式
  - 对称多项式
  - 结式
---

# 第12章：多元多项式理论

> 本章将[第11章](11-univariate-polynomials.md)的一元多项式理论推广到多变元情形：先借助字典排序法与齐次分解建立 $n$ 元多项式环的基本性质，再围绕对称多项式证明基本定理并导出重根判别式，最后引入 Sylvester 结式给出两个多项式存在公共根的代数判别法与二元高次方程组的消元解法。

!!! note math-env unnumbered "记号约定"
    若无特别说明，本章采用以下记号：

    - $\mathbb{F}$ 表示给定的数域，$\mathbb{C}$ 表示复数域；$\mathbb{F}[x_1, x_2, \dots, x_n]$ 表示 $\mathbb{F}$ 上的 $n$ 元多项式环。
    - $n$ 元多项式常简记为 $f(x)$，其中 $x = (x_1, x_2, \dots, x_n)^T$；对于非负整数数组 $\alpha = (k_1, k_2, \dots, k_n)$，记 $x^{\alpha} = x_1^{k_1} x_2^{k_2} \cdots x_n^{k_n}$。
    - $\deg(f)$ 表示多项式 $f$ 的次数；$\sigma_1, \sigma_2, \dots, \sigma_n$ 表示 $n$ 个初等对称多项式。
    - $R(f, g)$ 表示一元多项式 $f(x)$ 与 $g(x)$ 的结式；对二元多项式 $f(x, y), g(x, y)$，将 $x$ 视为主变元所得的结式记为 $R_x(f, g)$（将 $y$ 视为主变元则记为 $R_y(f, g)$）。
    - $D(f)$ 表示一元多项式 $f(x)$ 的判别式。

---

## 1. 多元多项式

### 1.1 多元多项式环与次数

在一元多项式环 $\mathbb{F}[x]$ 中，多项式由单个文字 $x$ 的非负整数次幂线性组合而成。把文字扩展到 $n$ 个可交换的未定元 $x_1, x_2, \dots, x_n$，就得到多元多项式。

!!! definition math-env numbered "定义 12.1（多元多项式、次数与多元多项式环）"
    设 $\mathbb{F}$ 是一个数域，$x_1, x_2, \dots, x_n$ 是 $n$ 个文字。形如

    $$
    f(x_1, x_2, \dots, x_n) = \sum_{k_1, k_2, \dots, k_n} a_{k_1 k_2 \cdots k_n} x_1^{k_1} x_2^{k_2} \cdots x_n^{k_n}
    $$

    的式子称为 $\mathbb{F}$ 上的一个 **$n$ 元多项式（polynomial in $n$ variables）**，其中求和为形式和，不同文字的乘法满足交换律，系数 $a_{k_1 k_2 \cdots k_n} \in \mathbb{F}$ 且至多只有有限个非零，$k_1, k_2, \dots, k_n$ 为非负整数。

    - 每一项 $a_{k_1 k_2 \cdots k_n} x_1^{k_1} x_2^{k_2} \cdots x_n^{k_n}$ 称为一个**单项式（monomial）**；若两个单项式中各文字的幂次完全相同，则称它们是**同类项（like terms）**，合并同类项时只需把系数相加。
    - 用多指标 $\alpha = (k_1, k_2, \dots, k_n)$（$k_i \geqslant 0$）可将单项式简记为 $a x^{\alpha} = a x_1^{k_1} x_2^{k_2} \cdots x_n^{k_n}$。当 $a \neq 0$ 时，$k_1 + k_2 + \dots + k_n$ 称为该单项式的**次数（degree）**。
    - 将 $f(x_1, \dots, x_n)$ 写成互不同类的非零单项式之和时，各单项式次数的最大值称为 $f$ 的次数，记作 $\deg(f(x_1, \dots, x_n))$（或 $\deg(f)$）。
    - 系数在 $\mathbb{F}$ 中的全体 $n$ 元多项式连同与一元情形类似定义的加法、减法与乘法，构成 $\mathbb{F}$ 上的 **$n$ 元多项式环（ring of polynomials in $n$ variables）**，记为 $\mathbb{F}[x_1, x_2, \dots, x_n]$。

例如，对 $f(x_1, x_2, x_3) = 3x_1^2 x_2^2 + 2x_1 x_2^2 x_3 + x_3^3$，三个单项式的次数依次为 $4, 4, 3$，故 $\deg(f) = 4$。

### 1.2 字典排序法与首项性质

一元多项式的各项可按次数从高到低自然排成一列，但多元多项式中不同类的单项式可能具有相同的次数（如 $x_1^2 x_2^2$ 与 $x_1 x_2^2 x_3$ 都是 4 次）。为了在多元多项式中确定唯一的“最高项”，需要为单项式对应的 $n$ 元非负整数数组 $(k_1, k_2, \dots, k_n)$ 引入一种全序关系，其中最常用的是模仿词典排词规则的字典排序法。

!!! definition math-env numbered "定义 12.2（字典排序法与首项）"
    对两个 $n$ 元非负整数数组 $(k_1, k_2, \dots, k_n)$ 与 $(l_1, l_2, \dots, l_n)$，若差列

    $$
    k_1 - l_1,\ k_2 - l_2,\ \dots,\ k_n - l_n
    $$

    中第一个不为零的数是正数，即存在 $1 \leqslant i \leqslant n$ 使得

    $$
    k_1 = l_1,\ \dots,\ k_{i-1} = l_{i-1},\quad k_i > l_i,
    $$

    则称 $(k_1, k_2, \dots, k_n)$ **先于** $(l_1, l_2, \dots, l_n)$，记作

    $$
    (k_1, k_2, \dots, k_n) > (l_1, l_2, \dots, l_n).
    $$

    此时规定单项 $x_1^{k_1} x_2^{k_2} \cdots x_n^{k_n}$ 排在 $x_1^{l_1} x_2^{l_2} \cdots x_n^{l_n}$ 之前。这种排序方式称为**字典排序法（lexicographic order）**。

    将非零多项式 $f(x_1, \dots, x_n)$ 按字典排序法写出后，排在最前面的非零单项式称为 $f$ 的**首项（leading term）**。

当 $n = 1$ 时，字典排序法退化为一元多项式的降幂排列。由定义直接验证可知，任意两个不同的 $n$ 元数组必有且仅有一个先于另一个，且关系“$>$”具有传递性，因此任何多元多项式都可以按字典序唯一排列。

!!! example math-env numbered "例 12.1（字典排序与首项次数）"
    将多项式 $2x_2^2 x_3^4 - x_1 x_2^2 x_3^4 + x_2 x_3^5 + x_3^7 + 3x_1 x_2^3 x_3^2$ 按字典排序法改写，并指出其首项。

    **解**：五个单项式对应的指数组按字典序排列为

    $$
    (1, 3, 2) > (1, 2, 4) > (0, 2, 4) > (0, 1, 5) > (0, 0, 7).
    $$

    因此按字典排序法写为

    $$
    3x_1 x_2^3 x_3^2 - x_1 x_2^2 x_3^4 + 2x_2^2 x_3^4 + x_2 x_3^5 + x_3^7,
    $$

    其首项为 $3x_1 x_2^3 x_3^2$。

!!! remark math-env unnumbered "注"
    例 12.1 表明，多元多项式在字典序下的首项次数未必是所有单项式中最大的：首项 $3x_1 x_2^3 x_3^2$ 的次数为 $6$，反而小于末项 $x_3^7$ 的次数 $7$。这是多元多项式与一元多项式的一个显著差别。

字典序对向量加法保持相容，这是研究多项式乘积首项的关键。

!!! lemma math-env numbered "引理 12.1（字典序的加法相容性）"
    设 $n$ 元非负整数数组满足

    $$
    (p_1, p_2, \dots, p_n) \geqslant (l_1, l_2, \dots, l_n), \qquad (q_1, q_2, \dots, q_n) \geqslant (k_1, k_2, \dots, k_n),
    $$

    则

    $$
    (p_1 + q_1, p_2 + q_2, \dots, p_n + q_n) \geqslant (l_1 + k_1, l_2 + k_2, \dots, l_n + k_n),
    $$

    且当且仅当上述两式同时取等号时，结论取等号。

*证明*：两式同时取等号时结论显然。若 $(p_1, \dots, p_n) = (l_1, \dots, l_n)$ 且 $(q_1, \dots, q_n) > (k_1, \dots, k_n)$，则存在 $i$ 使 $q_1 = k_1, \dots, q_{i-1} = k_{i-1}$ 且 $q_i > k_i$，从而 $p_t + q_t = l_t + k_t$（$t < i$）且 $p_i + q_i > l_i + k_i$，即严格不等号成立。另一组一等一不等的情形同理。

若两式均严格大于，则存在 $i, j$ 使得

$$
p_1 = l_1, \dots, p_{i-1} = l_{i-1}, \ p_i > l_i; \qquad q_1 = k_1, \dots, q_{j-1} = k_{j-1}, \ q_j > k_j.
$$

不妨设 $i \leqslant j$，则对一切 $t < i$ 有 $p_t + q_t = l_t + k_t$，而在第 $i$ 个分量上有 $p_i > l_i$ 且 $q_i \geqslant k_i$，故 $p_i + q_i > l_i + k_i$，结论成立。$\square$

!!! theorem math-env numbered "定理 12.1（乘积的首项性质）"
    设 $f(x_1, \dots, x_n)$ 与 $g(x_1, \dots, x_n)$ 是两个非零 $n$ 元多项式，则乘积 $f(x_1, \dots, x_n) g(x_1, \dots, x_n)$ 的首项等于 $f$ 的首项与 $g$ 的首项之积。

*证明*：设 $f$ 的首项为 $a x^{\alpha}$，$g$ 的首项为 $b x^{\beta}$（$a \neq 0, b \neq 0$）。对 $f$ 中任一项 $a' x^{\alpha'}$ 和 $g$ 中任一项 $b' x^{\beta'}$，均有 $\alpha \geqslant \alpha'$ 与 $\beta \geqslant \beta'$。由引理 12.1，$\alpha + \beta \geqslant \alpha' + \beta'$，且等号成立当且仅当 $\alpha' = \alpha$ 且 $\beta' = \beta$。因此乘积中不会出现与 $ab x^{\alpha + \beta}$ 同类或先于它的其他项，而 $ab \neq 0$，故 $ab x^{\alpha + \beta}$ 就是 $fg$ 的首项。$\square$

由定理 12.1 及数学归纳法立即可得以下两条推论。

!!! corollary math-env numbered "推论 12.1（无零因子性）"
    若 $f(x_1, \dots, x_n) \neq 0$ 且 $g(x_1, \dots, x_n) \neq 0$，则 $f(x_1, \dots, x_n) g(x_1, \dots, x_n) \neq 0$。

!!! corollary math-env numbered "推论 12.2（有限乘积的首项）"
    若 $f_1(x), f_2(x), \dots, f_m(x)$ 都是非零 $n$ 元多项式，则乘积 $f_1(x) f_2(x) \cdots f_m(x)$ 非零，且其首项等于各因子 $f_1(x), f_2(x), \dots, f_m(x)$ 首项的乘积。

### 1.3 齐次多项式与齐次分解

由于字典排序法的首项无法直接反映多项式的总次数，要研究多元多项式乘积的次数规律，把单项式按总次数分组是更顺手的办法。

!!! definition math-env numbered "定义 12.3（齐次多项式与齐次分解）"
    若非零多项式

    $$
    f(x_1, x_2, \dots, x_n) = \sum_{k_1, k_2, \dots, k_n} a_{k_1 k_2 \cdots k_n} x_1^{k_1} x_2^{k_2} \cdots x_n^{k_n}
    $$

    中每个非零单项式的次数都等于同一个非负整数 $m$（即总有 $k_1 + k_2 + \dots + k_n = m$），则称 $f$ 是一个 **$m$ 次齐次多项式（homogeneous polynomial of degree $m$）**。

    对任意 $m$ 次多项式 $f(x_1, \dots, x_n)$，将其中所有 $i$ 次单项式之和记为 $f_i(x_1, \dots, x_n)$（$0 \leqslant i \leqslant m$；若不含 $i$ 次项则记 $f_i = 0$），则有唯一分解

    $$
    f(x_1, x_2, \dots, x_n) = \sum_{i=0}^m f_i(x_1, x_2, \dots, x_n).
    \tag{12.1}
    $$

    式 (12.1) 称为 $f$ 的**齐次分解（homogeneous decomposition）**，$f_i$ 称为 $f$ 的 **$i$ 次齐次成分（homogeneous component of degree $i$）**。

例如，$f(x_1, x_2, x_3) = 2x_1 x_2 x_3^2 + x_1^2 x_2^2 + 3x_3^4$ 是一个 4 次齐次多项式；[第10章](10-quadratic-forms.md)研究的二次型就是 2 次齐次多项式。容易看出，两个非零齐次多项式相乘仍为齐次多项式，由推论 12.1 知乘积非零，且其次数等于两因子次数之和。

!!! theorem math-env numbered "定理 12.2（乘积的次数公式）"
    设 $f, g \in \mathbb{F}[x_1, \dots, x_n]$ 均非零，则

    $$
    \deg(fg) = \deg(f) + \deg(g).
    $$

*证明*：设 $\deg(f) = m$，$\deg(g) = l$，写出它们的齐次分解 $f = \sum_{i=0}^m f_i$ 与 $g = \sum_{j=0}^l g_j$，其中 $f_m \neq 0$ 且 $g_l \neq 0$。展开乘积得

$$
f(x) g(x) = \sum_{k=0}^{m+l} h_k(x), \qquad h_k(x) = \sum_{i+j=k} f_i(x) g_j(x).
$$

这里 $h_k$ 是乘积的 $k$ 次齐次成分，其最高次齐次成分为 $h_{m+l} = f_m g_l$。由推论 12.1 知 $f_m g_l \neq 0$，因此 $\deg(fg) = m + l = \deg(f) + \deg(g)$。$\square$

### 1.4 多元多项式函数

与一元多项式相同，每个 $n$ 元多项式 $f(x_1, \dots, x_n) = \sum a_{k_1 \cdots k_n} x_1^{k_1} \cdots x_n^{k_n} \in \mathbb{F}[x_1, \dots, x_n]$ 都诱导一个映射 $f: \mathbb{F}^n \to \mathbb{F}$，

$$
(c_1, c_2, \dots, c_n) \longmapsto f(c_1, c_2, \dots, c_n) = \sum_{k_1, \dots, k_n} a_{k_1 \cdots k_n} c_1^{k_1} \cdots c_n^{k_n},
$$

称为**多元多项式函数（multivariate polynomial function）**。多项式环中的加法和乘法与对应函数的逐点加法和乘法完全一致：若 $f + g = h$ 且 $fg = p$，则对任意 $(c_1, \dots, c_n) \in \mathbb{F}^n$ 均有

$$
f(c_1, \dots, c_n) + g(c_1, \dots, c_n) = h(c_1, \dots, c_n), \qquad f(c_1, \dots, c_n) g(c_1, \dots, c_n) = p(c_1, \dots, c_n).
$$

---

## 2. 对称多项式

### 2.1 Vieta 定理与初等对称多项式

对称多项式的典型来源是一元多项式的根与系数关系。设首一多项式 $f(x) = x^n + a_1 x^{n-1} + \dots + a_n \in \mathbb{F}[x]$ 在 $\mathbb{F}$ 中恰有 $n$ 个根 $\alpha_1, \alpha_2, \dots, \alpha_n$（重根按重数计），则

$$
f(x) = (x - \alpha_1)(x - \alpha_2) \cdots (x - \alpha_n).
$$

展开右端并比较同次幂的系数，即得 **Vieta（韦达）定理**：

$$
\begin{aligned}
-a_1 &= \alpha_1 + \alpha_2 + \dots + \alpha_n, \\
a_2 &= \sum_{1 \leqslant k_1 < k_2 \leqslant n} \alpha_{k_1} \alpha_{k_2}, \\
&\ \ \vdots \\
(-1)^i a_i &= \sum_{1 \leqslant k_1 < k_2 < \dots < k_i \leqslant n} \alpha_{k_1} \alpha_{k_2} \cdots \alpha_{k_i}, \\
&\ \ \vdots \\
(-1)^n a_n &= \alpha_1 \alpha_2 \cdots \alpha_n.
\end{aligned}
\tag{12.2}
$$

式 (12.2) 的右端对 $\alpha_1, \dots, \alpha_n$ 的任意排列都保持不变。把 $\alpha_1, \dots, \alpha_n$ 替换为文字 $x_1, \dots, x_n$，就得到最基本的一组对称多项式。

!!! definition math-env numbered "定义 12.4（对称多项式与初等对称多项式）"
    设 $f(x_1, x_2, \dots, x_n) \in \mathbb{F}[x_1, x_2, \dots, x_n]$。如果对任意 $1 \leqslant i < j \leqslant n$，互换文字 $x_i$ 与 $x_j$ 后多项式保持不变，即

    $$
    f(x_1, \dots, x_i, \dots, x_j, \dots, x_n) = f(x_1, \dots, x_j, \dots, x_i, \dots, x_n),
    $$

    则称 $f(x_1, x_2, \dots, x_n)$ 为 **$n$ 元对称多项式（symmetric polynomial）**。

    特别地，如下 $n$ 个对称多项式称为 **$n$ 元初等对称多项式（elementary symmetric polynomials）**：

    $$
    \begin{aligned}
    \sigma_1 &= x_1 + x_2 + \dots + x_n, \\
    \sigma_2 &= \sum_{1 \leqslant k_1 < k_2 \leqslant n} x_{k_1} x_{k_2}, \\
    &\ \ \vdots \\
    \sigma_i &= \sum_{1 \leqslant k_1 < k_2 < \dots < k_i \leqslant n} x_{k_1} x_{k_2} \cdots x_{k_i}, \\
    &\ \ \vdots \\
    \sigma_n &= x_1 x_2 \cdots x_n.
    \end{aligned}
    \tag{12.3}
    $$

由对称多项式的定义直接可得其对代数运算与复合的封闭性。

!!! lemma math-env numbered "引理 12.2（对称多项式的运算封闭性）"
    1. 两个 $n$ 元对称多项式的和、差、积仍是 $n$ 元对称多项式。
    2. 若 $f_1(x), f_2(x), \dots, f_m(x)$ 都是 $n$ 元对称多项式，$g(y_1, y_2, \dots, y_m)$ 是任意 $m$ 元多项式，则复合多项式 $h(x) = g(f_1(x), f_2(x), \dots, f_m(x))$ 仍是 $n$ 元对称多项式。

### 2.2 对称多项式基本定理

引理 12.2 说明把初等对称多项式 $\sigma_1, \dots, \sigma_n$ 代入任何 $n$ 元多项式都会得到对称多项式。反过来，所有对称多项式也都可以唯一地这样生成。

!!! theorem math-env numbered "定理 12.3（对称多项式基本定理）"
    设 $f(x_1, x_2, \dots, x_n) \in \mathbb{F}[x_1, x_2, \dots, x_n]$ 是 $n$ 元对称多项式，则存在唯一的 $n$ 元多项式 $\varphi(y_1, y_2, \dots, y_n) \in \mathbb{F}[y_1, y_2, \dots, y_n]$，使得

    $$
    f(x_1, x_2, \dots, x_n) = \varphi(\sigma_1, \sigma_2, \dots, \sigma_n).
    $$

*证明*：

**存在性（构造法）**：若 $f = 0$，取 $\varphi = 0$ 即可。设 $f \neq 0$，其按字典排序法的首项为 $a x_1^{l_1} x_2^{l_2} \cdots x_n^{l_n}$（$a \neq 0$）。首先断言必有

$$
l_1 \geqslant l_2 \geqslant \dots \geqslant l_n \geqslant 0.
$$

若不然，存在 $i$ 使 $l_i < l_{i+1}$；由对称性，互换 $x_i$ 与 $x_{i+1}$ 后得到的项 $a x_1^{l_1} \cdots x_i^{l_{i+1}} x_{i+1}^{l_i} \cdots x_n^{l_n}$ 也在 $f$ 中出现，而其指数组在字典序下先于 $(l_1, \dots, l_n)$，与首项定义矛盾。

据此构造对称多项式

$$
\varphi_1 = a \sigma_1^{l_1 - l_2} \sigma_2^{l_2 - l_3} \cdots \sigma_{n-1}^{l_{n-1} - l_n} \sigma_n^{l_n}.
$$

因为 $\sigma_1, \sigma_2, \dots, \sigma_n$ 的首项依次为 $x_1, x_1 x_2, \dots, x_1 x_2 \cdots x_n$，由推论 12.2 可知 $\varphi_1$ 的首项为

$$
a x_1^{l_1 - l_2} (x_1 x_2)^{l_2 - l_3} \cdots (x_1 x_2 \cdots x_n)^{l_n} = a x_1^{l_1} x_2^{l_2} \cdots x_n^{l_n},
$$

与 $f$ 的首项完全相同。于是差式 $f_1(x) = f(x) - \varphi_1$ 仍是对称多项式，且若 $f_1 \neq 0$，其首项在字典序下严格排在 $f$ 的首项之后。

对 $f_1$ 重复上述消首项步骤，得到对称多项式序列 $f, f_1 = f - \varphi_1, f_2 = f_1 - \varphi_2, \dots$，每个 $\varphi_k$ 都是 $\sigma_1, \dots, \sigma_n$ 的单项式。记 $f_k$ 首项对应的指数组为 $(l_1^{(k)}, l_2^{(k)}, \dots, l_n^{(k)})$，则它始终满足非增条件且在字典序下严格递减：

$$
l_1 \geqslant l_1^{(k)} \geqslant l_2^{(k)} \geqslant \dots \geqslant l_n^{(k)} \geqslant 0.
$$

由于每个分量都被 $l_1$ 界住，满足此条件的非负整数数组只有有限多个（至多 $(l_1 + 1)^n$ 个）。因此过程必在有限步后终止，存在 $h > 0$ 使 $f_h = f_{h-1} - \varphi_h = 0$，从而 $f(x) = \varphi_1 + \varphi_2 + \dots + \varphi_h$ 是 $\sigma_1, \dots, \sigma_n$ 的多项式。

**唯一性**：只需证明若 $\varphi(y_1, \dots, y_n)$ 满足 $\varphi(\sigma_1, \dots, \sigma_n) = 0$，则必有 $\varphi(y_1, \dots, y_n) = 0$。

反设 $\varphi \neq 0$。对 $\varphi(y_1, \dots, y_n)$ 中任意两个互不同类的非零单项 $a y_1^{k_1} y_2^{k_2} \cdots y_n^{k_n}$ 与 $b y_1^{l_1} y_2^{l_2} \cdots y_n^{l_n}$，代入 $\sigma_1, \dots, \sigma_n$ 后各自的首项分别为

$$
a x_1^{k_1 + k_2 + \dots + k_n} x_2^{k_2 + \dots + k_n} \cdots x_n^{k_n} \quad \text{与} \quad b x_1^{l_1 + l_2 + \dots + l_n} x_2^{l_2 + \dots + l_n} \cdots x_n^{l_n}.
$$

这两个首项同类当且仅当

$$
\begin{cases}
k_1 + k_2 + \dots + k_n = l_1 + l_2 + \dots + l_n, \\
k_2 + \dots + k_n = l_2 + \dots + l_n, \\
\qquad\qquad\qquad \vdots \\
k_n = l_n,
\end{cases}
$$

解得 $k_1 = l_1, k_2 = l_2, \dots, k_n = l_n$，即原单项同类。这说明 $\varphi(y_1, \dots, y_n)$ 中各互异非零单项代入 $\sigma_1, \dots, \sigma_n$ 后得到的首项互不同类，不可能相互抵消。其中按字典序排在最前的那一项就是 $\varphi(\sigma_1, \dots, \sigma_n)$ 的首项，从而 $\varphi(\sigma_1, \dots, \sigma_n) \neq 0$，矛盾。$\square$

实际把一个具体的对称多项式表为初等对称多项式的多项式时，主要有两种做法：

1. **逐次消首项法**：完全照搬存在性证明，每步读出当前余式的首项 $a x_1^{l_1} \cdots x_n^{l_n}$，减去 $a \sigma_1^{l_1 - l_2} \cdots \sigma_n^{l_n}$ 直到余式为零。
2. **待定系数法**：若 $f$ 是 $d$ 次齐次对称多项式，则表达式中只会出现满足 $l_1 \geqslant l_2 \geqslant \dots \geqslant l_n \geqslant 0$ 且 $l_1 + l_2 + \dots + l_n = d$（并在字典序下不超过 $f$ 的首项）的指数组所对应的 $\sigma_1^{l_1 - l_2} \cdots \sigma_n^{l_n}$。写出带待定系数的线性组合后，代入若干组简单的数值 $(x_1, \dots, x_n)$ 解线性方程组即可，计算往往更省事。

!!! example math-env numbered "例 12.2（用两种方法表示对称多项式）"
    把三元对称多项式 $f(x_1, x_2, x_3) = x_1^3 + x_2^3 + x_3^3$ 表示成初等对称多项式 $\sigma_1, \sigma_2, \sigma_3$ 的多项式。

    **解法一（逐次消首项法）**：$f$ 的首项为 $x_1^3$，指数组为 $(3, 0, 0)$，取

    $$
    \varphi_1 = \sigma_1^{3-0} \sigma_2^{0-0} \sigma_3^0 = \sigma_1^3 = (x_1 + x_2 + x_3)^3.
    $$

    作差得

    $$
    f_1 = f - \varphi_1 = -3(x_1^2 x_2 + x_1^2 x_3 + x_2^2 x_1 + x_2^2 x_3 + x_3^2 x_1 + x_3^2 x_2) - 6x_1 x_2 x_3.
    $$

    $f_1$ 的首项为 $-3 x_1^2 x_2$，指数组为 $(2, 1, 0)$，取

    $$
    \varphi_2 = -3 \sigma_1^{2-1} \sigma_2^{1-0} \sigma_3^0 = -3\sigma_1 \sigma_2 = -3(x_1^2 x_2 + x_1^2 x_3 + \dots) - 9x_1 x_2 x_3.
    $$

    再作差得

    $$
    f_2 = f_1 - \varphi_2 = 3x_1 x_2 x_3 = 3\sigma_3.
    $$

    于是 $f = \varphi_1 + \varphi_2 + f_2 = \sigma_1^3 - 3\sigma_1 \sigma_2 + 3\sigma_3$。

    **解法二（待定系数法）**：$f$ 是 3 次齐次对称多项式，首项对应 $(3, 0, 0)$，所有满足 $l_1 \geqslant l_2 \geqslant l_3 \geqslant 0$ 且 $l_1 + l_2 + l_3 = 3$ 的指数组如下表：

    | 指数组 $(l_1, l_2, l_3)$ | 对应的初等对称多项式乘积 |
    | :--- | :--- |
    | $(3, 0, 0)$ | $\sigma_1^3$ |
    | $(2, 1, 0)$ | $\sigma_1 \sigma_2$ |
    | $(1, 1, 1)$ | $\sigma_3$ |

    由首项系数为 $1$，可设 $f = \sigma_1^3 + a \sigma_1 \sigma_2 + b \sigma_3$。

    - 取 $x_1 = x_2 = 1, x_3 = 0$，得 $f = 2, \sigma_1 = 2, \sigma_2 = 1, \sigma_3 = 0$，代入有 $8 + 2a = 2 \implies a = -3$。
    - 取 $x_1 = x_2 = x_3 = 1$，得 $f = 3, \sigma_1 = 3, \sigma_2 = 3, \sigma_3 = 1$，代入有 $27 - 27 + b = 3 \implies b = 3$。

    故 $x_1^3 + x_2^3 + x_3^3 = \sigma_1^3 - 3\sigma_1 \sigma_2 + 3\sigma_3$。

### 2.3 应用：一元多项式的判别式

对称多项式基本定理的一个直接应用，是在不求根的前提下仅用系数判定一元高次多项式有无重根。

设首一多项式 $f(x) = x^n + a_1 x^{n-1} + \dots + a_n \in \mathbb{C}[x]$ 在 $\mathbb{C}$ 上的 $n$ 个根为 $\alpha_1, \alpha_2, \dots, \alpha_n$，即 $f(x) = (x - \alpha_1)(x - \alpha_2) \cdots (x - \alpha_n)$。考虑 $n$ 元多项式

$$
g(x_1, x_2, \dots, x_n) = \prod_{1 \leqslant i < j \leqslant n} (x_i - x_j)^2 \in \mathbb{C}[x_1, x_2, \dots, x_n].
$$

显然 $g(x_1, \dots, x_n)$ 是对称多项式（互换任意两个变元至多改变若干个因子的符号，平方后不变）。由定理 12.3，$g(x_1, \dots, x_n)$ 可以唯一写成初等对称多项式 $\sigma_1, \dots, \sigma_n$ 的多项式。再由 Vieta 定理 (12.2)，$a_k = (-1)^k \sigma_k(\alpha_1, \dots, \alpha_n)$（$k = 1, \dots, n$），从而 $g(\alpha_1, \dots, \alpha_n)$ 可以表示为系数 $a_1, a_2, \dots, a_n$ 的多项式函数。

!!! definition math-env numbered "定义 12.5（判别式）"
    设 $f(x) = a_0 x^n + a_1 x^{n-1} + \dots + a_n \in \mathbb{C}[x]$（$a_0 \neq 0, n \geqslant 2$）的 $n$ 个复根为 $\alpha_1, \alpha_2, \dots, \alpha_n$，则称

    $$
    D(f) = \prod_{1 \leqslant i < j \leqslant n} (\alpha_i - \alpha_j)^2
    $$

    为 $f(x)$ 的**判别式（discriminant）**。由对称多项式基本定理与 Vieta 定理，$D(f)$ 可唯一表为 $f(x)$ 各系数的有理函数（首一情形下为系数的多项式）。

直接从定义立得：$f(x)$ 在 $\mathbb{C}$ 中有重根当且仅当 $D(f) = 0$。

!!! example math-env numbered "例 12.3（二次与三次首一多项式的判别式）"
    求首一二次多项式 $f(x) = x^2 + px + q$ 的判别式。

    **解**：设 $g(x_1, x_2) = (x_1 - x_2)^2$，首项为 $x_1^2$，对应指数组 $(2, 0)$。取 $\varphi_1 = \sigma_1^2 = (x_1 + x_2)^2$，则

    $$
    f_1 = g - \varphi_1 = (x_1 - x_2)^2 - (x_1 + x_2)^2 = -4x_1 x_2 = -4\sigma_2.
    $$

    故 $g(x_1, x_2) = \sigma_1^2 - 4\sigma_2$。由 Vieta 定理，$\sigma_1(\alpha_1, \alpha_2) = -p$，$\sigma_2(\alpha_1, \alpha_2) = q$，因此

    $$
    D(f) = (-p)^2 - 4q = p^2 - 4q.
    $$

用同样的方法（或结合 3.3 节的结式公式）可以算出首一三次多项式 $f(x) = x^3 + a_1 x^2 + a_2 x + a_3$ 的判别式为

$$
D(f) = a_1^2 a_2^2 - 4a_2^3 - 4a_1^3 a_3 - 27a_3^2 + 18a_1 a_2 a_3.
$$

特别当 $a_1 = 0$ 时，$f(x) = x^3 + px + q$ 的判别式简化为 $D(f) = -4p^3 - 27q^2$。当次数 $n$ 更高时，直接展开对称多项式较为繁琐，具体计算通常借助下一节的结式。

---

## 3. 结式及二元高次方程组的求解

### 3.1 Sylvester 结式与公因式判别

本节把“两个一元多项式是否有非常数公因式”转化为齐次线性方程组有无非零解，进而转化为行列式是否为零的判定问题。

!!! lemma math-env numbered "引理 12.3（非互素的充要条件）"
    设

    $$
    f(x) = a_0 x^n + a_1 x^{n-1} + \dots + a_n, \qquad g(x) = b_0 x^m + b_1 x^{m-1} + \dots + b_m
    $$

    是数域 $\mathbb{F}$ 上的两个正次多项式，其中 $a_0 \neq 0$，$b_0 \neq 0$，$m, n > 0$。则 $f(x)$ 与 $g(x)$ 非互素的充要条件是：在 $\mathbb{F}[x]$ 中存在非零多项式 $u(x), v(x)$，满足 $\deg(u) < m$，$\deg(v) < n$，且

    $$
    u(x) f(x) = v(x) g(x).
    $$

*证明*：

- **必要性**：设 $(f(x), g(x)) = d(x)$ 且 $\deg(d) \geqslant 1$，则存在 $f_1(x), g_1(x) \in \mathbb{F}[x]$ 使 $f = d f_1$，$g = d g_1$，且 $\deg(f_1) < n$，$\deg(g_1) < m$。取 $u(x) = g_1(x)$，$v(x) = f_1(x)$，即有 $u(x) f(x) = g_1 d f_1 = v(x) g(x)$。
- **充分性**：反设 $(f(x), g(x)) = 1$。由 $f(x) \mid v(x) g(x)$ 及互素性质得 $f(x) \mid v(x)$。因为 $v(x) \neq 0$，必有 $\deg(v) \geqslant \deg(f) = n$，与 $\deg(v) < n$ 矛盾。$\square$

将引理 12.3 中的 $u(x), v(x)$ 写成待定系数形式（允许首项系数为零，但系数不全为零）：

$$
u(x) = u_0 x^{m-1} + u_1 x^{m-2} + \dots + u_{m-1}, \qquad v(x) = v_0 x^{n-1} + v_1 x^{n-2} + \dots + v_{n-1}.
$$

把 $u(x) f(x) = v(x) g(x)$ 两边展开并按 $x^{n+m-1}, x^{n+m-2}, \dots, x, 1$ 比较系数，得到关于 $m + n$ 个未知数 $u_0, \dots, u_{m-1}, v_0, \dots, v_{n-1}$ 的 $m + n$ 个齐次线性方程：

$$
\begin{cases}
a_0 u_0 = b_0 v_0, \\
a_1 u_0 + a_0 u_1 = b_1 v_0 + b_0 v_1, \\
a_2 u_0 + a_1 u_1 + a_0 u_2 = b_2 v_0 + b_1 v_1 + b_0 v_2, \\
\qquad\qquad\qquad \vdots \\
a_n u_{m-2} + a_{n-1} u_{m-1} = b_m v_{n-2} + b_{m-1} v_{n-1}, \\
a_n u_{m-1} = b_m v_{n-1}.
\end{cases}
\tag{12.4}
$$

将右端移到左端，记系数矩阵为 $C$，把 $C$ 转置后按行分块，有 $C^T = \begin{pmatrix} A \\ -B \end{pmatrix}$，其中

$$
A = \begin{pmatrix}
a_0 & a_1 & a_2 & \cdots & a_n & 0 & \cdots & 0 \\
0 & a_0 & a_1 & \cdots & a_{n-1} & a_n & \cdots & 0 \\
\vdots & \vdots & \ddots & & & \ddots & \ddots & \vdots \\
0 & 0 & \cdots & a_0 & a_1 & \cdots & a_{n-1} & a_n
\end{pmatrix}_{m \times (n+m)},
$$

$$
B = \begin{pmatrix}
b_0 & b_1 & b_2 & \cdots & b_m & 0 & \cdots & 0 \\
0 & b_0 & b_1 & \cdots & b_{m-1} & b_m & \cdots & 0 \\
\vdots & \vdots & \ddots & & & \ddots & \ddots & \vdots \\
0 & 0 & \cdots & b_0 & b_1 & \cdots & b_{m-1} & b_m
\end{pmatrix}_{n \times (n+m)}.
$$

显然 $|C| = |C^T| = (-1)^n \begin{vmatrix} A \\ B \end{vmatrix}$，故方程组 (12.4) 有非零解当且仅当 $\begin{vmatrix} A \\ B \end{vmatrix} = 0$。

!!! definition math-env numbered "定义 12.6（Sylvester 结式）"
    设 $f(x) = a_0 x^n + a_1 x^{n-1} + \dots + a_n$ 与 $g(x) = b_0 x^m + b_1 x^{m-1} + \dots + b_m$（$m, n > 0$），称如下 $m + n$ 阶行列式为 $f(x)$ 与 $g(x)$ 的**结式（Sylvester resultant）**，记作 $R(f, g)$：

    $$
    R(f, g) = \begin{vmatrix} A \\ B \end{vmatrix} =
    \begin{vmatrix}
    a_0 & a_1 & \cdots & a_n & 0 & \cdots & 0 \\
    0 & a_0 & \cdots & a_{n-1} & a_n & \cdots & 0 \\
    \vdots & \ddots & \ddots & & \ddots & \ddots & \vdots \\
    0 & \cdots & 0 & a_0 & a_1 & \cdots & a_n \\
    b_0 & b_1 & \cdots & b_m & 0 & \cdots & 0 \\
    0 & b_0 & \cdots & b_{m-1} & b_m & \cdots & 0 \\
    \vdots & \ddots & \ddots & & \ddots & \ddots & \vdots \\
    0 & \cdots & 0 & b_0 & b_1 & \cdots & b_m
    \end{vmatrix}.
    $$

    其中前 $m$ 行由 $f$ 的系数依次右移构成，后 $n$ 行由 $g$ 的系数依次右移构成。

结合引理 12.3 与齐次线性方程组非零解的判别条件，直接得到结式的核心定理。

!!! theorem math-env numbered "定理 12.4（结式判别定理）"
    设 $f(x) = a_0 x^n + a_1 x^{n-1} + \dots + a_n$ 与 $g(x) = b_0 x^m + b_1 x^{m-1} + \dots + b_m$ 是 $\mathbb{F}[x]$ 中的多项式，且 $a_0 \neq 0, b_0 \neq 0, m, n > 0$。则 $f(x)$ 与 $g(x)$ 在 $\mathbb{F}[x]$ 中有非常数公因式当且仅当 $R(f, g) = 0$。

当 $\mathbb{F} = \mathbb{C}$ 时，由代数基本定理，两个多项式有非常数公因式等价于它们有公共复根。

!!! corollary math-env numbered "推论 12.3（复数域上的公共根判别）"
    设 $f(x), g(x) \in \mathbb{C}[x]$ 如定理 12.4 所述（$a_0 \neq 0, b_0 \neq 0$），则 $f(x)$ 与 $g(x)$ 有公共复根当且仅当 $R(f, g) = 0$。

### 3.2 二元高次方程组的消元求解

考虑复数域上的二元高次代数方程组

$$
\begin{cases}
f(x, y) = 0, \\
g(x, y) = 0,
\end{cases}
\tag{12.5}
$$

其中 $f(x, y), g(x, y) \in \mathbb{C}[x, y]$。将 $f, g$ 看作关于主变元 $x$ 的多项式，系数是关于 $y$ 的多项式：

$$
\begin{aligned}
F_y(x) &= f(x, y) = a_0(y) x^n + a_1(y) x^{n-1} + \dots + a_n(y), \\
G_y(x) &= g(x, y) = b_0(y) x^m + b_1(y) x^{m-1} + \dots + b_m(y),
\end{aligned}
$$

其中 $a_0(y), b_0(y)$ 不是零多项式。把 $a_i(y), b_j(y)$ 代入定义 12.6 的 Sylvester 行列式，得到关于 $y$ 的一元多项式

$$
R_x(f, g)(y) = R(F_y, G_y).
$$

这一过程相当于消去了未知数 $x$，所得结式 $R_x(f, g)$ 的根与原方程组的解之间有如下精确联系。

!!! theorem math-env numbered "定理 12.5（二元高次方程组的结式消元定理）"
    给定 $f(x, y), g(x, y) \in \mathbb{C}[x, y]$：

    1. 若 $(x_0, y_0)$ 是方程组 (12.5) 的一个复数解，则 $y_0$ 必是 $R_x(f, g)$ 的一个根。
    2. 反之，若 $y_0$ 是 $R_x(f, g)$ 的一个根，则下面两种情形必居其一：
        - $a_0(y_0) = b_0(y_0) = 0$；
        - 存在复数 $x_0$，使 $(x_0, y_0)$ 是方程组 (12.5) 的一个解。

*证明*：

1. 若 $(x_0, y_0)$ 是方程组 (12.5) 的解，当 $a_0(y_0) = b_0(y_0) = 0$ 时，$R_x(f, g)(y_0)$ 的第一列全为零，故值为 $0$。否则至少有一个首项系数非零，此时 $x_0$ 是 $F_{y_0}(x)$ 与 $G_{y_0}(x)$ 的公共根；若两者首项系数均非零，由推论 12.3 得 $R_x(f, g)(y_0) = 0$；若恰有一个为零（例如 $a_0(y_0) \neq 0$ 而 $b_0(y_0) = 0$），按下面情形 2 的降阶展开同样可得 $R_x(f, g)(y_0) = 0$。
2. 设 $R_x(f, g)(y_0) = 0$，对 $a_0(y_0), b_0(y_0)$ 是否为零分情形讨论：
    - 若 $a_0(y_0) = b_0(y_0) = 0$，命题第一条分支已满足（此时未必存在满足原方程组的 $x_0$）。
    - 若 $a_0(y_0) \neq 0$ 且 $b_0(y_0) \neq 0$，由推论 12.3，$F_{y_0}(x)$ 与 $G_{y_0}(x)$ 必有公共复根 $x_0$，故 $(x_0, y_0)$ 为原方程组的解。
    - 若 $a_0(y_0) \neq 0$ 且 $b_0(y_0) = 0$：当 $b_0(y_0) = b_1(y_0) = \dots = b_m(y_0) = 0$ 时，$G_{y_0}(x) \equiv 0$，任取 $F_{y_0}(x) = 0$ 的一个复根 $x_0$ 即可；否则存在 $1 \leqslant l \leqslant m$ 使 $b_0(y_0) = \dots = b_{l-1}(y_0) = 0$ 而 $b_l(y_0) \neq 0$。记 $g_l(x) = b_l(y_0) x^{m-l} + \dots + b_m(y_0)$，按前 $l$ 列依次展开行列式 $R_x(f, g)(y_0)$（前 $l$ 列仅在对角位置出现 $a_0(y_0)$），可得

        $$
        R_x(f, g)(y_0) = \bigl(a_0(y_0)\bigr)^l R\bigl(F_{y_0}(x), g_l(x)\bigr) = 0.
        $$

        因 $a_0(y_0) \neq 0$，故 $R(F_{y_0}, g_l) = 0$。若 $l = m$ 则 $g_m(x) = b_m(y_0) \neq 0$，此时 $R(F_{y_0}, g_m)$ 实际是 $(b_m(y_0))^n \neq 0$，不可能为零，因此必有 $l < m$。再由推论 12.3，存在复数 $x_0$ 使 $F_{y_0}(x_0) = g_l(x_0) = 0$，即 $(x_0, y_0)$ 是方程组 (12.5) 的解。
    - $a_0(y_0) = 0$ 且 $b_0(y_0) \neq 0$ 的情形完全同理。$\square$

!!! note math-env unnumbered "结式消元解二元高次方程组的步骤"
    1. 选定消去变元（通常选次数较低或首项系数为常数的变元，如消去 $y$ 则求 $R_y(f, g)$）。
    2. 计算结式行列式，得到关于另一变元的一元方程并求出全部复根。
    3. 将每个根依次代回原方程组，求所得两个一元多项式的公共根（可用辗转相除法求最大公因式或直接因式分解），汇总即得全部解。若某根使两方程首项系数同时为零，代回检验时会自然筛掉增根。

!!! example math-env numbered "例 12.4（用结式求解二元二次方程组）"
    求解复数域上的方程组

    $$
    \begin{cases}
    y^2 - 7xy + 4x^2 + 13x - 2y - 3 = 0, \\
    y^2 - 14xy + 9x^2 + 28x - 4y - 5 = 0.
    \end{cases}
    $$

    **解**：两方程关于 $y$ 的首项系数都是 $1$，故把 $y$ 视为主变元改写为

    $$
    \begin{cases}
    F_x(y) = y^2 - (7x + 2)y + (4x^2 + 13x - 3) = 0, \\
    G_x(y) = y^2 - (14x + 4)y + (9x^2 + 28x - 5) = 0.
    \end{cases}
    $$

    写出关于 $y$ 的 4 阶结式，并将第 3 行减去第 1 行、第 4 行减去第 2 行：

    $$
    \begin{aligned}
    R_y(f, g) &=
    \begin{vmatrix}
    1 & -(7x + 2) & 4x^2 + 13x - 3 & 0 \\
    0 & 1 & -(7x + 2) & 4x^2 + 13x - 3 \\
    1 & -(14x + 4) & 9x^2 + 28x - 5 & 0 \\
    0 & 1 & -(14x + 4) & 9x^2 + 28x - 5
    \end{vmatrix} \\
    &=
    \begin{vmatrix}
    1 & -(7x + 2) & 4x^2 + 13x - 3 & 0 \\
    0 & 1 & -(7x + 2) & 4x^2 + 13x - 3 \\
    0 & -(7x + 2) & 5x^2 + 15x - 2 & 0 \\
    0 & 0 & -(7x + 2) & 5x^2 + 15x - 2
    \end{vmatrix}.
    \end{aligned}
    $$

    按第 1 列展开为 3 阶行列式，再按第 1 行展开化简：

    $$
    \begin{aligned}
    R_y(f, g) &= (5x^2 + 15x - 2)^2 - (7x + 2)^2 (5x^2 + 15x - 2) + (7x + 2)^2 (4x^2 + 13x - 3) \\
    &= (5x^2 + 15x - 2)^2 - (7x + 2)^2 (x + 1)^2 \\
    &= \bigl[(5x^2 + 15x - 2) - (7x^2 + 9x + 2)\bigr]\bigl[(5x^2 + 15x - 2) + (7x^2 + 9x + 2)\bigr] \\
    &= (-2x^2 + 6x - 4)(12x^2 + 24x) \\
    &= -24x(x - 1)(x - 2)(x + 2).
    \end{aligned}
    $$

    解得 $R_y(f, g) = 0$ 的 4 个根为 $x = 0, 1, 2, -2$。分别代回原方程组求 $y$ 的公共根：

    - 当 $x = 0$ 时，得 $y^2 - 2y - 3 = 0$（根为 $3, -1$）与 $y^2 - 4y - 5 = 0$（根为 $5, -1$），公共根为 $y = -1$，得解 $(0, -1)$。
    - 当 $x = 1$ 时，得 $y^2 - 9y + 14 = 0$（根为 $2, 7$）与 $y^2 - 18y + 32 = 0$（根为 $2, 16$），公共根为 $y = 2$，得解 $(1, 2)$。
    - 当 $x = 2$ 时，得 $y^2 - 16y + 39 = 0$（根为 $3, 13$）与 $y^2 - 32y + 87 = 0$（根为 $3, 29$），公共根为 $y = 3$，得解 $(2, 3)$。
    - 当 $x = -2$ 时，得 $y^2 + 12y - 13 = 0$（根为 $1, -13$）与 $y^2 + 24y - 25 = 0$（根为 $1, -25$），公共根为 $y = 1$，得解 $(-2, 1)$。

    综上，原方程组的全部解为 $(0, -1), (1, 2), (2, 3), (-2, 1)$。

### 3.3 结式的根积公式与判别式计算

结式不仅可以通过定义行列式计算，还可以用两个多项式的根直接表示。这一根积公式在理论推导与判别式计算中都极为常用。

!!! theorem math-env numbered "定理 12.6（结式的根表示公式）"
    设 $\mathbb{C}[x]$ 中的多项式

    $$
    f(x) = a_0 x^n + a_1 x^{n-1} + \dots + a_n, \qquad g(x) = b_0 x^m + b_1 x^{m-1} + \dots + b_m,
    $$

    其中 $a_0 \neq 0, b_0 \neq 0$。设 $\alpha_1, \alpha_2, \dots, \alpha_n$ 与 $\beta_1, \beta_2, \dots, \beta_m$ 分别是 $f(x)$ 与 $g(x)$ 的全部复根，则

    $$
    R(f, g) = a_0^m \prod_{i=1}^n g(\alpha_i) = (-1)^{mn} b_0^n \prod_{j=1}^m f(\beta_j) = a_0^m b_0^n \prod_{i=1}^n \prod_{j=1}^m (\alpha_i - \beta_j).
    $$

*证明*：对 $m = \deg(g)$ 施数学归纳法。

**奠基步（$m = 1$）**：设 $g(x) = b_0 x + b_1 = b_0(x - \beta)$，则 $b_1 = -b_0 \beta$。对 $n + 1$ 阶结式行列式从左到右依次作列变换 $C_{i+1} \leftarrow C_{i+1} + \beta C_i$（$i = 1, 2, \dots, n$），利用 $b_1 + \beta b_0 = 0$ 得

$$
R(f, g) =
\begin{vmatrix}
a_0 & a_1 & \cdots & a_{n-1} & a_n \\
b_0 & b_1 & \cdots & 0 & 0 \\
0 & b_0 & \ddots & \vdots & \vdots \\
\vdots & \ddots & \ddots & b_1 & 0 \\
0 & \cdots & 0 & b_0 & b_1
\end{vmatrix}
=
\begin{vmatrix}
a_0 & a_1 + a_0 \beta & \cdots & \sum_{k=0}^{n-1} a_k \beta^{n-1-k} & f(\beta) \\
b_0 & 0 & \cdots & 0 & 0 \\
0 & b_0 & \ddots & \vdots & \vdots \\
\vdots & \ddots & \ddots & 0 & 0 \\
0 & \cdots & 0 & b_0 & 0
\end{vmatrix}.
$$

按最后一列展开，唯一非零元为位置 $(1, n+1)$ 的 $f(\beta)$，其余子式为对角阵 $\operatorname{diag}(b_0, \dots, b_0)$ 的行列式 $b_0^n$，故

$$
R(f, g) = (-1)^n b_0^n f(\beta) = (-1)^n b_0^n a_0 \prod_{i=1}^n (\beta - \alpha_i) = a_0 b_0^n \prod_{i=1}^n (\alpha_i - \beta) = a_0 \prod_{i=1}^n g(\alpha_i).
$$

**归纳步**：设 $\deg(g) = m - 1$ 时结论成立。当 $\deg(g) = m$ 时，分解 $g(x) = (x - \beta_m) g_1(x)$，其中 $g_1(x) = c_0 x^{m-1} + c_1 x^{m-2} + \dots + c_{m-1}$，比较系数有

$$
b_0 = c_0, \qquad b_k = c_k - c_{k-1} \beta_m \ (1 \leqslant k \leqslant m - 1), \qquad b_m = -c_{m-1} \beta_m.
$$

对 $R(f, g)$ 从左到右依次作列变换 $C_{i+1} \leftarrow C_{i+1} + \beta_m C_i$（$i = 1, 2, \dots, n + m - 1$）。此时后 $n$ 行恰好依次化为 $(c_0, c_1, \dots, c_{m-1}, 0)$ 的各次右移，其最后一列全变为 $0$；前 $m$ 行中第 $k$ 行（$1 \leqslant k \leqslant m$）的末项变为 $\beta_m^{m-k} f(\beta_m)$。

接着对前 $m - 1$ 行依次作行变换 $R_i \leftarrow R_i - \beta_m R_{i+1}$（$i = 1, 2, \dots, m - 1$）。前 $m - 1$ 行恢复为 $(a_0, a_1, \dots, a_n)$ 的各次右移（最后一列全为 $0$），第 $m$ 行保持不变且末项为 $f(\beta_m)$。此时最后一列仅在第 $m$ 行处非零，按最后一列展开即得

$$
R(f, g) = (-1)^{m + (n + m)} f(\beta_m) R(f, g_1) = (-1)^n f(\beta_m) R(f, g_1).
$$

由归纳假设（注意 $c_0 = b_0$），$R(f, g_1) = (-1)^{(m-1)n} b_0^n \prod_{j=1}^{m-1} f(\beta_j)$，于是

$$
R(f, g) = (-1)^{mn} b_0^n \prod_{j=1}^m f(\beta_j) = a_0^m b_0^n \prod_{i=1}^n \prod_{j=1}^m (\alpha_i - \beta_j) = a_0^m \prod_{i=1}^n g(\alpha_i).
$$

归纳完成。$\square$

由定理 12.6 的根积表达式，可以立刻读出结式的三条常用代数性质：

| 性质 | 公式（设 $\deg(f) = n, \deg(g) = m$） |
| :--- | :--- |
| 交换次序 | $R(f, g) = (-1)^{mn} R(g, f)$ |
| 数乘齐次性 | $R(af, bg) = a^m b^n R(f, g)$（$a, b \in \mathbb{F} \setminus \{0\}$） |
| 乘积可分性 | $R(f, g_1 g_2) = R(f, g_1) R(f, g_2)$ |

利用定理 12.6，可以把 2.3 节的判别式 $D(f)$ 直接表为 $f$ 与其导数 $f'$ 的结式。

!!! theorem math-env numbered "定理 12.7（判别式的结式公式）"
    设 $f(x) = a_0 x^n + a_1 x^{n-1} + \dots + a_n \in \mathbb{C}[x]$，其中 $a_0 \neq 0$，$n \geqslant 2$，则 $f(x)$ 的判别式满足

    $$
    D(f) = (-1)^{\frac{n(n-1)}{2}} a_0^{-(2n-1)} R(f, f').
    $$

*证明*：设 $f(x) = a_0 \prod_{i=1}^n (x - \alpha_i)$。因为 $\deg(f') = n - 1$，由定理 12.6 得

$$
R(f, f') = a_0^{n-1} \prod_{i=1}^n f'(\alpha_i).
$$

对乘积求导并代入 $x = \alpha_i$，有 $f'(\alpha_i) = a_0 \prod_{j \neq i} (\alpha_i - \alpha_j)$（$i = 1, 2, \dots, n$）。代入上式得

$$
R(f, f') = a_0^{2n-1} \prod_{i=1}^n \prod_{j \neq i} (\alpha_i - \alpha_j).
$$

对每一对满足 $1 \leqslant i < j \leqslant n$ 的指标 $(i, j)$，因子 $(\alpha_i - \alpha_j)$ 与 $(\alpha_j - \alpha_i)$ 各出现一次，其乘积为 $-(\alpha_i - \alpha_j)^2$。这样的指标对共有 $\frac{n(n-1)}{2}$ 对，从而

$$
R(f, f') = (-1)^{\frac{n(n-1)}{2}} a_0^{2n-1} \prod_{1 \leqslant i < j \leqslant n} (\alpha_i - \alpha_j)^2 = (-1)^{\frac{n(n-1)}{2}} a_0^{2n-1} D(f).
$$

两边同乘 $(-1)^{\frac{n(n-1)}{2}} a_0^{-(2n-1)}$ 即得结论。$\square$

!!! example math-env numbered "例 12.5（用结式求二次多项式的判别式）"
    用定理 12.7 求二次多项式 $f(x) = ax^2 + bx + c$（$a \neq 0$）的判别式。

    **解**：$f'(x) = 2ax + b$，计算 3 阶结式

    $$
    R(f, f') =
    \begin{vmatrix}
    a & b & c \\
    2a & b & 0 \\
    0 & 2a & b
    \end{vmatrix}
    = a b^2 - 2a(b^2 - 2ac) = -a(b^2 - 4ac).
    $$

    代入定理 12.7（$n = 2$），得

    $$
    D(f) = (-1)^{\frac{2 \times 1}{2}} a^{-(2 \times 2 - 1)} R(f, f') = (-1) a^{-3} \bigl(-a(b^2 - 4ac)\bigr) = a^{-2}(b^2 - 4ac).
    $$

!!! remark math-env unnumbered "注"
    例 12.5 算出的 $D(f) = a^{-2}(b^2 - 4ac)$ 与中学阶段常用的二次方程判别式 $\Delta = b^2 - 4ac$ 相差一个非零常数因子 $a^{-2}$，这对重根判别 $D(f) = 0$ 没有任何影响。采用 $D(f) = \prod_{1 \leqslant i < j \leqslant n} (\alpha_i - \alpha_j)^2$ 的定义对任意次数 $n$ 都是统一且自然的；部分文献为消除分母，会乘上 $a_0^{2n-2}$ 记作 $\Delta(f) = a_0^{2n-2} D(f) = (-1)^{\frac{n(n-1)}{2}} a_0^{-1} R(f, f')$，阅读不同资料时注意区分首项系数的幂次即可。

---

## 参考资料

1. 盛为民、李方主编：《高等代数与解析几何》（下册），科学出版社，2024 年 8 月第 1 版，第 2 章（2.1 至 2.3 节）。
