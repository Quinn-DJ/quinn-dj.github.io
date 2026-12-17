---
title: 一元多项式理论
up: 10-quadratic-forms.md
tags:
  - 高等代数
  - 多项式
  - 因式分解
---

# 第11章：一元多项式理论

> 本章从一般数域 $\mathbb{F}$ 上的形式一元多项式出发，类比整数算术系统建立带余除法、最大公因式、互素与唯一因式分解理论，随后引入形式微商与多项式函数刻画重因式与重根，最后落到复数域、实数域和有理数域上的具体因式分解与判别准则。这套多项式工具也是后续讨论 $\lambda$-矩阵、最小多项式与 Jordan 标准形的代数基础。

!!! note math-env unnumbered "记号约定"
    若无特别说明，本章采用以下记号：

    - $\mathbb{F}$ 表示给定的数域，$\mathbb{Q}$、$\mathbb{R}$、$\mathbb{C}$ 分别表示有理数域、实数域与复数域，$\mathbb{Z}$ 表示整数环。
    - $\mathbb{F}[x]$ 表示系数在数域 $\mathbb{F}$ 上的一元多项式全体；$\mathbb{F}[x]_n = \{f(x) \in \mathbb{F}[x] : \deg(f(x)) < n\}$。
    - $\deg(f(x))$ 表示非零多项式 $f(x)$ 的次数，规定零多项式 $0$ 的次数为 $\deg(0) = -\infty$。
    - $g(x) \mid f(x)$ 表示 $g(x)$ 整除 $f(x)$，$g(x) \nmid f(x)$ 表示 $g(x)$ 不整除 $f(x)$。
    - $(f(x), g(x))$ 表示 $f(x)$ 与 $g(x)$ 首项系数为 $1$ 的最大公因式（全为零时记为 $0$）；$[f(x), g(x)]$ 表示首项系数为 $1$ 的最小公倍式（存在零多项式时记为 $0$）。
    - $f'(x)$ 与 $f^{(k)}(x)$ 分别表示多项式 $f(x)$ 的一阶与 $k$ 阶形式微商。

---

## 1. 一元多项式

### 1.1 形式多项式与次数

中学阶段的多项式多半指实数或有理数未知数的代数表达式，进入高等代数后，需要把多项式从具体的数值计算抽象出来，统一处理未知数、函数以及方阵多项式 $f(A)$ 等不同对象。

!!! definition math-env numbered "定义 11.1（一元多项式与次数）"
    给定数域 $\mathbb{F}$ 与符号 $x$（称为**未定元（indeterminate）**），形如

    $$
    f(x) = a_0 + a_1 x + \dots + a_n x^n + a_{n+1} x^{n+1} + \dots = \sum_{i=0}^{\infty} a_i x^i
    \tag{11.1}
    $$

    的形式表达式称为系数在数域 $\mathbb{F}$ 上的**一元多项式（univariate polynomial）**，其中 $a_i \in \mathbb{F}$ 且至多只有有限个 $a_i$ 不等于 $0$。$a_i x^i$ 称为 $f(x)$ 的 $i$ 次单项，$a_i$ 称为 $i$ 次项系数。

    - 若 $a_n \neq 0$ 而对一切 $s > n$ 均有 $a_s = 0$，则称 $a_n x^n$ 为**首项（leading term）**，$a_n$ 为**首项系数（leading coefficient）**，称 $n$ 为 $f(x)$ 的**次数（degree）**，记作 $\deg(f(x)) = n$。首项系数为 $1$ 的多项式称为**首一多项式（monic polynomial）**。
    - 若所有系数全为 $0$，则称其为**零多项式（zero polynomial）**，记作 $0$，规定 $\deg(0) = -\infty$。

形式表达式里的加号和 $a_i x^i$ 都是形式记号，系数为 $0$ 的单项可以省略不写。设 $f(x) = \sum_{i=0}^{\infty} a_i x^i$ 与 $g(x) = \sum_{i=0}^{\infty} b_i x^i$ 是 $\mathbb{F}$ 上的两个多项式，规定它们的关系与运算如下：

1. **相等**：$f(x) = g(x)$ 当且仅当对一切 $i \geqslant 0$ 有 $a_i = b_i$。特别地，零多项式不与任何非零多项式相等。
2. **加法**：

    $$
    f(x) + g(x) = \sum_{i=0}^{\infty} (a_i + b_i) x^i.
    $$

3. **乘法**：

    $$
    f(x)g(x) = \sum_{s=0}^{\infty} c_s x^s, \qquad c_s = \sum_{i+j=s} a_i b_j = a_s b_0 + a_{s-1} b_1 + \dots + a_0 b_s.
    $$

4. **负多项式、减法与数乘**：定义 $-f(x) = \sum_{i=0}^{\infty} (-a_i)x^i$，$f(x) - g(x) = f(x) + (-g(x))$；对任意 $c \in \mathbb{F}$，数乘 $cf(x) = \sum_{i=0}^{\infty} (ca_i)x^i$ 与把 $c$ 视作零次（或零）多项式作多项式乘法的结果一致。

按加法交换律，非零多项式也常写成降次排列 $f(x) = a_n x^n + a_{n-1}x^{n-1} + \dots + a_1 x + a_0$（$a_n \neq 0$）。

### 1.2 次数性质与运算规律

!!! proposition math-env numbered "命题 11.1（多项式的次数性质）"
    对任意两个非零多项式 $f(x), g(x) \in \mathbb{F}[x]$，有

    1. $\deg(f(x) + g(x)) \leqslant \max\{\deg(f(x)), \deg(g(x))\}$（当 $\deg(f(x)) \neq \deg(g(x))$ 时等号成立）；
    2. $\deg(f(x)g(x)) = \deg(f(x)) + \deg(g(x))$。

*证明要点*：设 $\deg(f(x)) = n$、$\deg(g(x)) = m$，首项分别为 $a_n x^n$ 与 $b_m x^m$（$a_n \neq 0, b_m \neq 0$）。对 (1)，不妨设 $n \geqslant m$，若 $n > m$ 则和的首项为 $a_n x^n$，次数等于 $n$；若 $n = m$，则当 $a_n + b_n \neq 0$ 时次数为 $n$，当 $a_n + b_n = 0$ 时次数不超过 $n - 1$（或为零多项式）。对 (2)，乘积的 $n + m$ 次项系数为 $a_n b_m$，数域无零因子故 $a_n b_m \neq 0$，且一切高于 $n + m$ 次的项系数均为 $0$，因此 $\deg(f(x)g(x)) = n + m$。

约定 $-\infty + k = -\infty$、$(-\infty) + (-\infty) = -\infty$ 且 $-\infty < k$（对任意整数 $k$）后，命题 11.1 对包含零多项式的情形同样成立。

!!! proposition math-env numbered "命题 11.2（多项式的运算规律）"
    对任意 $f(x), g(x), h(x) \in \mathbb{F}[x]$，加法与乘法满足交换律、结合律、左右分配律，并且满足乘法消去律：若 $f(x)g(x) = f(x)h(x)$ 且 $f(x) \neq 0$，则 $g(x) = h(x)$。

*证明要点*：交换律、结合律与分配律由定义展开系数直接验证。对消去律，条件等价于 $f(x)(g(x) - h(x)) = 0$。若 $g(x) - h(x) \neq 0$，由命题 11.1 得 $\deg(f(x)(g(x) - h(x))) = \deg(f(x)) + \deg(g(x) - h(x)) \geqslant 0$，与 $\deg(0) = -\infty$ 矛盾，故 $g(x) = h(x)$。

从[第6章](06-linear-spaces.md)线性空间的视角看，$\mathbb{F}[x]$ 对加法与数乘构成 $\mathbb{F}$ 上的无限维线性空间，$\{1, x, x^2, \dots, x^n, \dots\}$ 是其一组无限基，而 $\mathbb{F}[x]_n$ 是以 $1, x, \dots, x^{n-1}$ 为基的 $n$ 维子空间，形成递增子空间链

$$
\{0\} = \mathbb{F}[x]_0 \subset \mathbb{F}[x]_1 \subset \dots \subset \mathbb{F}[x]_n \subset \mathbb{F}[x]_{n+1} \subset \dots \subset \mathbb{F}[x].
$$

同时具备线性空间结构与多项式乘法的 $\mathbb{F}[x]$ 称为数域 $\mathbb{F}$ 上的**一元多项式代数（univariate polynomial algebra）**（在环论中也称**一元多项式环（polynomial ring）**）。

---

## 2. 整除理论

### 2.1 整除的定义与基本性质

在 $\mathbb{F}[x]$ 中，若 $\deg(f(x)) \geqslant 1$，则对任意非零 $g(x)$ 都有 $\deg(f(x)g(x)) \geqslant \deg(f(x)) \geqslant 1$，不可能得到 $1$。因此次数 $\geqslant 1$ 的多项式没有乘法逆元，除法通常不可行，由此引出整除关系。

!!! definition math-env numbered "定义 11.2（整除、因式与倍式）"
    对 $f(x), g(x) \in \mathbb{F}[x]$，若存在 $h(x) \in \mathbb{F}[x]$ 使得 $f(x) = g(x)h(x)$，则称 $g(x)$ **整除（divide）** $f(x)$，记作 $g(x) \mid f(x)$；否则记作 $g(x) \nmid f(x)$。当 $g(x) \mid f(x)$ 时，称 $g(x)$ 是 $f(x)$ 的**因式（divisor / factor）**，$f(x)$ 是 $g(x)$ 的**倍式（multiple）**。

对任意 $f(x) \in \mathbb{F}[x]$ 与非零常数 $a \in \mathbb{F}$，总有 $f(x) \mid f(x)$、$f(x) \mid 0$ 以及 $a \mid f(x)$。

!!! proposition math-env numbered "命题 11.3（整除的基本性质）"
    设多项式均取自 $\mathbb{F}[x]$：

    1. **相伴性**：若 $f(x) \mid g(x)$ 且 $g(x) \mid f(x)$，则存在非零常数 $c \in \mathbb{F}$ 使得 $f(x) = cg(x)$。
    2. **传递性**：若 $f(x) \mid g(x)$ 且 $g(x) \mid h(x)$，则 $f(x) \mid h(x)$。
    3. **线性组合封闭性**：若 $f(x) \mid g_i(x)$（$i = 1, 2, \dots, r$），则对任意 $u_1(x), \dots, u_r(x) \in \mathbb{F}[x]$，有

        $$
        f(x) \mid \bigl(u_1(x)g_1(x) + u_2(x)g_2(x) + \dots + u_r(x)g_r(x)\bigr).
        $$

*证明要点*：对 (1)，设 $g(x) = h_1(x)f(x)$、$f(x) = h_2(x)g(x)$，于是 $f(x) = h_1(x)h_2(x)f(x)$。若 $f(x) = 0$ 则 $g(x) = 0$，结论显然；若 $f(x) \neq 0$，由消去律得 $h_1(x)h_2(x) = 1$，从而 $\deg(h_1(x)) + \deg(h_2(x)) = 0$，故 $h_2(x) = c \in \mathbb{F} \setminus \{0\}$。(2) 与 (3) 直接代入整除定义即得。

!!! corollary math-env numbered "推论 11.1"
    任一多项式 $f(x)$ 与它的非零常数倍 $cf(x)$（$c \neq 0$）具有完全相同的因式与倍式。

因此讨论整除问题时，常常可以把非零多项式规范化为首一多项式。

### 2.2 带余除法与扩域不变性

!!! theorem math-env numbered "定理 11.1（带余除法）"
    对任意 $f(x), g(x) \in \mathbb{F}[x]$ 且 $g(x) \neq 0$，必存在唯一的 $q(x), r(x) \in \mathbb{F}[x]$，使得

    $$
    f(x) = q(x)g(x) + r(x),
    \tag{11.2}
    $$

    且满足 $r(x) = 0$ 或 $\deg(r(x)) < \deg(g(x))$。其中 $q(x)$ 称为 $g(x)$ 除 $f(x)$ 的**商（quotient）**，$r(x)$ 称为**余式（remainder）**。

*证明*：

1. **存在性**：当 $f(x) = 0$ 时取 $q(x) = r(x) = 0$。当 $f(x) \neq 0$ 时，对 $\deg(f(x)) = n$ 施第二数学归纳法。
    - 若 $n = 0$：当 $\deg(g(x)) = 0$（即 $g(x) = c \neq 0$）时取 $q(x) = c^{-1}f(x)$、$r(x) = 0$；当 $\deg(g(x)) > 0$ 时取 $q(x) = 0$、$r(x) = f(x)$。
    - 假设对次数小于 $n$ 的被除式结论成立，考察 $\deg(f(x)) = n$。若 $\deg(g(x)) > n$，直接取 $q(x) = 0$、$r(x) = f(x)$。若 $\deg(g(x)) = m \leqslant n$，设 $f(x)$ 与 $g(x)$ 的首项分别为 $ax^n$ 与 $bx^m$，令

        $$
        f_1(x) = f(x) - b^{-1}a x^{n-m} g(x).
        $$

        两项的首项均为 $ax^n$，相减后消去，故 $f_1(x) = 0$ 或 $\deg(f_1(x)) < n$。若 $f_1(x) = 0$，取 $q(x) = b^{-1}a x^{n-m}$、$r(x) = 0$；否则由归纳假设写 $f_1(x) = q_1(x)g(x) + r_1(x)$（$r_1 = 0$ 或 $\deg(r_1) < m$），回代得

        $$
        f(x) = \bigl(q_1(x) + b^{-1}a x^{n-m}\bigr)g(x) + r_1(x).
        $$

2. **唯一性**：若另有 $f(x) = q'(x)g(x) + r'(x)$ 满足同样条件，两式相减得

    $$
    \bigl(q(x) - q'(x)\bigr)g(x) = r'(x) - r(x).
    $$

    若 $q(x) \neq q'(x)$，则左端次数 $\geqslant \deg(g(x))$，而右端次数 $< \deg(g(x))$（或为 $-\infty$），矛盾。故 $q(x) = q'(x)$，进而 $r(x) = r'(x)$。

!!! lemma math-env numbered "引理 11.1"
    当 $g(x) \neq 0$ 时，$g(x) \mid f(x)$ 当且仅当 $g(x)$ 除 $f(x)$ 的余式 $r(x) = 0$。

当 $g(x) \neq 0$ 且 $g(x) \mid f(x)$ 时，唯一的商 $q(x)$ 有时也记作 $\dfrac{f(x)}{g(x)}$。带余除法的唯一性带来一个重要推论：两个多项式之间的整除关系不会因为扩大系数域而改变。

!!! theorem math-env numbered "定理 11.2（整除性的扩域不变性）"
    设 $\mathbb{F} \subseteq \widetilde{\mathbb{F}}$ 为两个数域，$f(x), g(x) \in \mathbb{F}[x]$。则在 $\mathbb{F}[x]$ 中 $g(x) \mid f(x)$ 当且仅当在 $\widetilde{\mathbb{F}}[x]$ 中 $g(x) \mid f(x)$。

*证明*：当 $g(x) = 0$ 时两边均等价于 $f(x) = 0$。当 $g(x) \neq 0$ 时，在 $\mathbb{F}[x]$ 中作带余除法得 $f(x) = q(x)g(x) + r(x)$（$r = 0$ 或 $\deg(r) < \deg(g)$）。把这一等式放到 $\widetilde{\mathbb{F}}[x]$ 中看，由带余除法的唯一性，商与余式仍是同一个 $q(x)$ 和 $r(x)$。由引理 11.1，在 $\mathbb{F}[x]$ 或 $\widetilde{\mathbb{F}}[x]$ 中 $g(x) \mid f(x)$ 都等价于 $r(x) = 0$。

!!! example math-env numbered "例 11.1（一次因式整除平方）"
    设 $g(x) = ax + b \in \mathbb{F}[x]$（$a \neq 0$），$f(x) \in \mathbb{F}[x]$。证明：$g(x) \mid f^2(x)$ 的充要条件是 $g(x) \mid f(x)$。

    **证明**：充分性显然。为证必要性，由带余除法写 $f(x) = g(x)q(x) + r$，因 $\deg(g) = 1$ 故 $r \in \mathbb{F}$ 为常数。平方得

    $$
    f^2(x) = g^2(x)q^2(x) + 2rg(x)q(x) + r^2.
    $$

    因 $g(x) \mid f^2(x)$，由命题 11.3 得 $g(x) \mid r^2$。由于 $\deg(g) = 1$ 而 $r^2$ 是常数，必有 $r^2 = 0$，即 $r = 0$，从而 $g(x) \mid f(x)$。

!!! example math-env numbered "例 11.2（同余刻画）"
    设 $f(x), g(x), h(x) \in \mathbb{F}[x]$ 且 $h(x) \neq 0$。证明：$h(x) \mid (f(x) - g(x))$ 当且仅当 $f(x)$ 与 $g(x)$ 除以 $h(x)$ 所得余式相等。

    **证明**：由带余除法写 $f(x) = h(x)q_1(x) + r_1(x)$ 与 $g(x) = h(x)q_2(x) + r_2(x)$，其中 $\deg(r_i) < \deg(h)$（$i = 1, 2$）。两式相减得

    $$
    f(x) - g(x) = h(x)\bigl(q_1(x) - q_2(x)\bigr) + \bigl(r_1(x) - r_2(x)\bigr).
    $$

    因为 $\deg(r_1(x) - r_2(x)) < \deg(h(x))$，所以 $r_1(x) - r_2(x)$ 就是 $h(x)$ 除 $f(x) - g(x)$ 的余式。由引理 11.1，$h(x) \mid (f(x) - g(x)) \iff r_1(x) - r_2(x) = 0 \iff r_1(x) = r_2(x)$。

---

## 3. 最大公因式

### 3.1 最大公因式的定义与唯一性

!!! definition math-env numbered "定义 11.3（公因式与最大公因式）"
    设 $f(x), g(x), \varphi(x), d(x) \in \mathbb{F}[x]$：

    1. 若 $\varphi(x) \mid f(x)$ 且 $\varphi(x) \mid g(x)$，则称 $\varphi(x)$ 是 $f(x)$ 与 $g(x)$ 的一个**公因式（common divisor）**。
    2. 若 $d(x)$ 是 $f(x)$ 与 $g(x)$ 的公因式，且对 $f(x)$ 与 $g(x)$ 的任意公因式 $\varphi(x)$ 均有 $\varphi(x) \mid d(x)$，则称 $d(x)$ 是 $f(x)$ 与 $g(x)$ 的一个**最大公因式（greatest common divisor, GCD）**。

注意定义中“最大”是指整除关系下的最大（被一切公因式整除），对非零多项式而言这等价于公因式中次数最高者。特例：任一多项式 $f(x)$ 是 $f(x)$ 与 $0$ 的最大公因式；$0$ 与 $0$ 的最大公因式是 $0$。

!!! proposition math-env numbered "命题 11.4（最大公因式的唯一性）"
    两个多项式的最大公因式在相差非零常数倍的意义下是唯一的。

*证明*：若 $d_1(x)$ 与 $d_2(x)$ 都是 $f(x), g(x)$ 的最大公因式，则按定义互有 $d_1(x) \mid d_2(x)$ 且 $d_2(x) \mid d_1(x)$，由命题 11.3 (1) 知存在非零常数 $c \in \mathbb{F}$ 使 $d_1(x) = c d_2(x)$。

据此，约定用 $(f(x), g(x))$ 表示 $f(x)$ 与 $g(x)$ 的唯一首一最大公因式（当 $f(x) = g(x) = 0$ 时 $(0, 0) = 0$）。

!!! lemma math-env numbered "引理 11.2"
    若 $f(x) = q(x)g(x) + r(x)$，则 $f(x)$ 与 $g(x)$ 的公因式集合与 $g(x)$ 与 $r(x)$ 的公因式集合完全相同，从而 $(f(x), g(x)) = (g(x), r(x))$。

*证明*：若 $\varphi(x) \mid f(x)$ 且 $\varphi(x) \mid g(x)$，则由 $r(x) = f(x) - q(x)g(x)$ 得 $\varphi(x) \mid r(x)$；反之若 $\varphi(x) \mid g(x)$ 且 $\varphi(x) \mid r(x)$，则由 $f(x) = q(x)g(x) + r(x)$ 得 $\varphi(x) \mid f(x)$。两者公因式完全一致，故最大公因式相同。

### 3.2 辗转相除法与 Bézout 等式

!!! theorem math-env numbered "定理 11.3（最大公因式的存在性与 Bézout 等式）"
    对任意 $f(x), g(x) \in \mathbb{F}[x]$，均存在最大公因式 $d(x) = (f(x), g(x)) \in \mathbb{F}[x]$，且存在 $u(x), v(x) \in \mathbb{F}[x]$ 使得

    $$
    d(x) = u(x)f(x) + v(x)g(x).
    \tag{11.3}
    $$

    式 (11.3) 称为 **Bézout 等式（Bézout's identity）**，$u(x), v(x)$ 称为 Bézout 多项式。

*证明*：若 $f(x), g(x)$ 至少有一个为零，不妨设 $g(x) = 0$。若 $f(x) = 0$ 则取 $d = u = v = 0$；若 $f(x) \neq 0$ 且首项系数为 $a_n$，则 $d(x) = a_n^{-1}f(x) = a_n^{-1}f(x) + 0 \cdot g(x)$。

当 $f(x) \neq 0$ 且 $g(x) \neq 0$ 时，反复作带余除法（即 **辗转相除法（Euclidean algorithm）**）：

$$
\begin{aligned}
f(x) &= q_1(x)g(x) + r_1(x), \\
g(x) &= q_2(x)r_1(x) + r_2(x), \\
r_1(x) &= q_3(x)r_2(x) + r_3(x), \\
&\;\;\vdots \\
r_{s-2}(x) &= q_s(x)r_{s-1}(x) + r_s(x), \\
r_{s-1}(x) &= q_{s+1}(x)r_s(x) + 0.
\end{aligned}
$$

由于 $\deg(g(x)) > \deg(r_1(x)) > \deg(r_2(x)) > \dots \geqslant 0$，余式次数严格递减，有限步后必出现余式 $r_{s+1}(x) = 0$。设 $r_s(x)$ 是最后一个非零余式（若 $r_1(x) = 0$ 则取 $r_0(x) = g(x)$）。由引理 11.2 递推：

$$
(f(x), g(x)) = (g(x), r_1(x)) = \dots = (r_{s-1}(x), r_s(x)) = (r_s(x), 0),
$$

故 $r_s(x)$ 是 $f(x)$ 与 $g(x)$ 的一个最大公因式。再从倒数第二个等式出发，依次向上消去 $r_{s-1}(x), \dots, r_1(x)$：

$$
r_s(x) = r_{s-2}(x) - q_s(x)r_{s-1}(x) = \dots = u_0(x)f(x) + v_0(x)g(x).
$$

设 $r_s(x)$ 的首项系数为 $c \neq 0$，两端同乘 $c^{-1}$，即得 $(f(x), g(x)) = c^{-1}r_s(x) = u(x)f(x) + v(x)g(x)$。

!!! example math-env numbered "例 11.3（用辗转相除法求最大公因式与 Bézout 多项式）"
    设 $f(x) = x^4 + 3x^3 - x^2 - 4x - 3$，$g(x) = 3x^3 + 10x^2 + 2x - 3$。求 $(f(x), g(x))$ 以及满足 $(f(x), g(x)) = u(x)f(x) + v(x)g(x)$ 的多项式 $u(x), v(x)$。

    **解**：按辗转相除法逐步计算：

    1. 用 $g(x)$ 除 $f(x)$：

        $$
        f(x) = \left(\frac{1}{3}x - \frac{1}{9}\right)g(x) + \left(-\frac{5}{9}x^2 - \frac{25}{9}x - \frac{10}{3}\right),
        $$

        记 $q_1(x) = \frac{1}{3}x - \frac{1}{9}$，$r_1(x) = -\frac{5}{9}x^2 - \frac{25}{9}x - \frac{10}{3}$。
    2. 用 $r_1(x)$ 除 $g(x)$：

        $$
        g(x) = \left(-\frac{27}{5}x + 9\right)r_1(x) + (9x + 27),
        $$

        记 $q_2(x) = -\frac{27}{5}x + 9$，$r_2(x) = 9x + 27$。
    3. 用 $r_2(x)$ 除 $r_1(x)$：

        $$
        r_1(x) = \left(-\frac{5}{81}x - \frac{10}{81}\right)(9x + 27) + 0.
        $$

    最后一个非零余式为 $r_2(x) = 9x + 27$，首一化得 $(f(x), g(x)) = x + 3$。再由第 2 步和第 1 步回代：

    $$
    \begin{aligned}
    9x + 27 &= g(x) - q_2(x)r_1(x) \\
    &= g(x) - q_2(x)\bigl(f(x) - q_1(x)g(x)\bigr) \\
    &= -q_2(x)f(x) + \bigl(1 + q_1(x)q_2(x)\bigr)g(x) \\
    &= \left(\frac{27}{5}x - 9\right)f(x) + \left(-\frac{9}{5}x^2 + \frac{18}{5}x\right)g(x).
    \end{aligned}
    $$

    两端同除以 $9$，得

    $$
    x + 3 = \left(\frac{3}{5}x - 1\right)f(x) + \left(-\frac{1}{5}x^2 + \frac{2}{5}x\right)g(x),
    $$

    即 $u(x) = \frac{3}{5}x - 1$，$v(x) = -\frac{1}{5}x^2 + \frac{2}{5}x$。

!!! corollary math-env numbered "推论 11.2（最大公因式的刻画）"
    设 $f(x), g(x), d(x) \in \mathbb{F}[x]$ 且 $d(x)$ 为首一多项式，则 $(f(x), g(x)) = d(x)$ 当且仅当 $d(x)$ 是 $f(x), g(x)$ 的公因式，且存在 $u(x), v(x) \in \mathbb{F}[x]$ 使 $d(x) = u(x)f(x) + v(x)g(x)$。

*证明*：必要性由定理 11.3 即得。对充分性，任取 $f(x), g(x)$ 的公因式 $d_0(x)$，由命题 11.3 (3) 立得 $d_0(x) \mid (u(x)f(x) + v(x)g(x)) = d(x)$，因此 $d(x)$ 为最大公因式。

由带余除法在扩域下的唯一性同样可知，两个多项式的最大公因式也不随系数域的扩大而改变。

### 3.3 互素多项式与最小公倍式

!!! definition math-env numbered "定义 11.4（互素多项式）"
    若 $(f(x), g(x)) = 1$，则称 $f(x)$ 与 $g(x)$ **互素（coprime / relatively prime）**。

两个多项式互素，即它们除零次多项式外没有其他公因式。在推论 11.2 中令 $d(x) = 1$，立即得到互素的充要刻画。

!!! corollary math-env numbered "推论 11.3（互素的 Bézout 刻画）"
    $f(x), g(x) \in \mathbb{F}[x]$ 互素当且仅当存在 $u(x), v(x) \in \mathbb{F}[x]$ 使得

    $$
    u(x)f(x) + v(x)g(x) = 1.
    $$

!!! remark math-env unnumbered "注"
    一般地，仅凭存在 $u(x), v(x)$ 使 $u(x)f(x) + v(x)g(x) = d(x)$，不能断定 $d(x)$ 是 $(f(x), g(x))$（例如 $d(x)$ 可能是最大公因式的真倍式）；只有当 $d(x) = 1$（或已确知 $d(x)$ 是公因式）时，才能断定它是最大公因式。

!!! proposition math-env numbered "命题 11.5"
    若 $(f(x), g(x)) = 1$ 且 $f(x) \mid g(x)h(x)$，则 $f(x) \mid h(x)$。

*证明*：由推论 11.3 存在 $u(x), v(x)$ 使 $u(x)f(x) + v(x)g(x) = 1$，两边同乘 $h(x)$ 得

$$
u(x)f(x)h(x) + v(x)g(x)h(x) = h(x).
$$

因为 $f(x)$ 整除左端两项，故 $f(x) \mid h(x)$。

!!! proposition math-env numbered "命题 11.6"
    若 $(f_1(x), f_2(x)) = 1$，且 $f_1(x) \mid g(x)$、$f_2(x) \mid g(x)$，则 $f_1(x)f_2(x) \mid g(x)$。

*证明*：设 $g(x) = f_1(x)h_1(x)$。由 $f_2(x) \mid f_1(x)h_1(x)$ 及 $(f_1, f_2) = 1$，根据命题 11.5 得 $f_2(x) \mid h_1(x)$，于是 $h_1(x) = f_2(x)h_2(x)$，从而 $g(x) = f_1(x)f_2(x)h_2(x)$。

与最大公因式对偶的概念是**最小公倍式（least common multiple, LCM）**。

!!! definition math-env numbered "定义 11.5（最小公倍式）"
    多项式 $m(x) \in \mathbb{F}[x]$ 称为 $f(x)$ 与 $g(x)$ 的最小公倍式，若满足：

    1. $f(x) \mid m(x)$ 且 $g(x) \mid m(x)$；
    2. 对 $f(x), g(x)$ 的任意公倍式 $h(x)$，均有 $m(x) \mid h(x)$。

不计非零常数倍时最小公倍式唯一。约定 $[f(x), g(x)]$ 表示首一（或为零）的最小公倍式。当 $f(x), g(x)$ 均为首一多项式时，成立关系式

$$
[f(x), g(x)] \cdot (f(x), g(x)) = f(x)g(x),
\qquad\text{即}\qquad
[f(x), g(x)] = \frac{f(x)g(x)}{(f(x), g(x))}.
\tag{11.4}
$$

### 3.4 多个多项式的最大公因式

对 $s \geqslant 2$ 个多项式 $f_1(x), f_2(x), \dots, f_s(x) \in \mathbb{F}[x]$，公因式、最大公因式 $d(x) = (f_1(x), \dots, f_s(x))$ 与互素（$d(x) = 1$）的定义完全平行。多个多项式的最大公因式满足递推关系

$$
(f_1(x), \dots, f_{s-1}(x), f_s(x)) = \bigl((f_1(x), \dots, f_{s-1}(x)),\, f_s(x)\bigr),
$$

由此可归纳得出广义 Bézout 等式：存在 $u_1(x), \dots, u_s(x) \in \mathbb{F}[x]$ 使

$$
u_1(x)f_1(x) + u_2(x)f_2(x) + \dots + u_s(x)f_s(x) = (f_1(x), f_2(x), \dots, f_s(x)).
$$

需区分“互素”与“两两互素”：两两互素必互素，但互素未必两两互素（例如 $x(x-1),\, x(x-2),\, (x-1)(x-2)$ 整体互素，却两两不互素）。

!!! example math-env numbered "例 11.4（互素与幂代换、乘积）"
    1. 设 $(f(x), g(x)) = d(x)$，$m$ 为正整数，证明：$(f(x^m), g(x^m)) = d(x^m)$。
    2. 证明：$(f_1(x)\cdots f_m(x),\, g_1(x)\cdots g_n(x)) = 1$ 当且仅当对任意 $i, j$ 均有 $(f_i(x), g_j(x)) = 1$。

    **证明**：

    1. 存在 $u(x), v(x)$ 使 $u(x)f(x) + v(x)g(x) = d(x)$，且 $d(x) \mid f(x)$、$d(x) \mid g(x)$。将 $x$ 代换为 $x^m$，立得

        $$
        u(x^m)f(x^m) + v(x^m)g(x^m) = d(x^m), \quad d(x^m) \mid f(x^m), \quad d(x^m) \mid g(x^m).
        $$

        又 $d(x^m)$ 仍是首一多项式（或 $0$），由推论 11.2 知 $(f(x^m), g(x^m)) = d(x^m)$。
    2. 必要性：由 $u \cdot (f_1\cdots f_m) + v \cdot (g_1\cdots g_n) = 1$，把除 $f_i, g_j$ 外的因子分别吸收进 $u, v$ 中，即得 $p_i f_i + q_j g_j = 1$，故 $(f_i, g_j) = 1$。
        充分性：先证若 $(f, g) = 1$ 且 $(f, h) = 1$，则 $(f, gh) = 1$。由 $uf + vg = 1$ 与 $sf + th = 1$ 相乘得

        $$
        (usf + vgs + uth)f + (vt)(gh) = 1,
        $$

        故 $(f, gh) = 1$。对因子个数反复应用该结论，即得 $(f_1\cdots f_m,\, g_1\cdots g_n) = 1$。

---

## 4. 因式分解

### 4.1 不可约多项式

一个多项式能否继续分解，取决于所选定的系数域 $\mathbb{F}$。例如 $x^4 - 4$ 在三个数域上的分解完全不同：

- 在 $\mathbb{Q}[x]$ 中：$x^4 - 4 = (x^2 - 2)(x^2 + 2)$；
- 在 $\mathbb{R}[x]$ 中：$x^4 - 4 = (x - \sqrt{2})(x + \sqrt{2})(x^2 + 2)$；
- 在 $\mathbb{C}[x]$ 中：$x^4 - 4 = (x - \sqrt{2})(x + \sqrt{2})(x - \sqrt{2}i)(x + \sqrt{2}i)$。

!!! definition math-env numbered "定义 11.6（不可约多项式）"
    设 $p(x) \in \mathbb{F}[x]$ 且 $\deg(p(x)) \geqslant 1$。若 $p(x)$ 不能表示为 $\mathbb{F}[x]$ 中两个次数小于 $\deg(p(x))$ 的多项式的乘积，则称 $p(x)$ 是数域 $\mathbb{F}$ 上的**不可约多项式（irreducible polynomial）**。零次多项式与零多项式均排除在不可约多项式之外。

任意一次多项式在任何数域上都是不可约的。由定义，$p(x)$ 不可约当且仅当它在 $\mathbb{F}[x]$ 中的因式只有非零常数和 $p(x)$ 的非零常数倍。

!!! proposition math-env numbered "命题 11.7"
    若 $p(x) \in \mathbb{F}[x]$ 不可约，则对任意 $f(x) \in \mathbb{F}[x]$，或者 $(p(x), f(x)) = 1$，或者 $p(x) \mid f(x)$。

*证明*：记 $d(x) = (p(x), f(x))$，则 $d(x) \mid p(x)$。由 $p(x)$ 不可约，只能是 $d(x) = 1$ 或 $d(x) = c p(x)$（$c \neq 0$）；后者意味着 $p(x) \mid d(x) \mid f(x)$。

!!! proposition math-env numbered "命题 11.8（不可约多项式的素性）"
    若 $p(x) \in \mathbb{F}[x]$ 不可约且 $p(x) \mid f(x)g(x)$，则 $p(x) \mid f(x)$ 或 $p(x) \mid g(x)$。

*证明*：若 $p(x) \nmid f(x)$，由命题 11.7 得 $(p(x), f(x)) = 1$，再由命题 11.5 立得 $p(x) \mid g(x)$。

!!! corollary math-env numbered "推论 11.4"
    若 $p(x) \in \mathbb{F}[x]$ 不可约且 $p(x) \mid f_1(x)f_2(x)\cdots f_s(x)$，则必存在某个 $i$ 使 $p(x) \mid f_i(x)$。

### 4.2 因式分解及唯一性定理

!!! theorem math-env numbered "定理 11.4（因式分解及唯一性定理）"
    设 $f(x) \in \mathbb{F}[x]$ 且 $\deg(f(x)) \geqslant 1$，则：

    1. **存在性**：$f(x)$ 可分解为 $\mathbb{F}[x]$ 中有限个不可约多项式的乘积。
    2. **唯一性**：在不计因式次序与非零常数倍的意义下，上述分解唯一。即若

        $$
        f(x) = p_1(x)p_2(x)\cdots p_s(x) = q_1(x)q_2(x)\cdots q_t(x),
        $$

        其中 $p_i(x), q_j(x)$ 均不可约，则 $s = t$，且适当重排次序后存在非零常数 $c_i \in \mathbb{F}$ 使 $p_i(x) = c_i q_i(x)$（$i = 1, 2, \dots, s$）。

*证明*：

1. **存在性**：对 $k = \deg(f(x))$ 施第二数学归纳法。$k = 1$ 时 $f(x)$ 自身不可约。若对次数小于 $k$ 的多项式成立，考察 $\deg(f) = k$：若 $f$ 不可约则已证；若 $f$ 可约，则 $f(x) = f_1(x)f_2(x)$ 且 $1 \leqslant \deg(f_1), \deg(f_2) < k$，对 $f_1, f_2$ 应用归纳假设即得。
2. **唯一性**：对 $s$ 施归纳法。$s = 1$ 时 $f(x) = p_1(x)$ 不可约，故 $t = 1$ 且 $p_1(x) = q_1(x)$。设对 $s - 1$ 成立，考察 $p_1\cdots p_s = q_1\cdots q_t$。因 $p_s \mid q_1\cdots q_t$，由推论 11.4 不妨设 $p_s \mid q_t$。因 $q_t$ 也不可约，存在非零常数 $c_s$ 使 $p_s(x) = c_s q_t(x)$。两端消去 $q_t(x)$ 得

    $$
    c_s p_1(x)\cdots p_{s-1}(x) = q_1(x)\cdots q_{t-1}(x),
    $$

    将 $c_s$ 并入 $p_1(x)$ 后由归纳假设即得 $s - 1 = t - 1$ 及各因式相差非零常数倍的对应关系。

把各不可约因式的首项系数提取出来并合并相同因式，任意次数 $\geqslant 1$ 的多项式 $f(x) \in \mathbb{F}[x]$ 都可唯一写成**标准分解式（canonical factorization）**：

$$
f(x) = c \, p_1^{r_1}(x) p_2^{r_2}(x) \cdots p_s^{r_s}(x),
\tag{11.5}
$$

其中 $c \in \mathbb{F} \setminus \{0\}$ 是 $f(x)$ 的首项系数，$p_1(x), \dots, p_s(x)$ 是两两不同的首一不可约多项式，$r_1, \dots, r_s$ 为正整数。

若 $f(x) = a \prod_{i=1}^u p_i^{r_i}(x)$ 与 $g(x) = b \prod_{i=1}^u p_i^{s_i}(x)$（允许部分指数为 $0$），则直接读出：

$$
(f(x), g(x)) = \prod_{i=1}^u p_i^{\min(r_i, s_i)}(x),
\qquad
[f(x), g(x)] = \prod_{i=1}^u p_i^{\max(r_i, s_i)}(x).
$$

因为 $\min(r_i, s_i) + \max(r_i, s_i) = r_i + s_i$，这再次验证了首一多项式的 $(f, g)[f, g] = fg$。

### 4.3 重因式与形式微商

!!! definition math-env numbered "定义 11.7（重因式）"
    设 $p(x) \in \mathbb{F}[x]$ 不可约，$f(x) \in \mathbb{F}[x]$。若 $p^k(x) \mid f(x)$ 但 $p^{k+1}(x) \nmid f(x)$，则称 $p(x)$ 是 $f(x)$ 的 **$k$ 重因式（factor of multiplicity $k$）**。当 $k = 1$ 时称为**单因式（simple factor）**；当 $k \geqslant 2$ 时称为**重因式（multiple factor）**。

实际计算中往往无法先求出标准分解式。为了在不分解的前提下判别重因式，引入多项式的**形式微商（formal derivative）**。对 $f(x) = a_n x^n + a_{n-1}x^{n-1} + \dots + a_1 x + a_0 \in \mathbb{F}[x]$，定义

$$
f'(x) = n a_n x^{n-1} + (n-1)a_{n-1}x^{n-2} + \dots + a_1,
\tag{11.6}
$$

并递推定义高阶微商 $f^{(k)}(x) = (f^{(k-1)}(x))'$。当 $\deg(f) = n \geqslant 1$ 时，$\deg(f') = n - 1$（数域特征为 $0$，不会出现 $n a_n = 0$），$\deg(f^{(n)}) = 0$，$f^{(n+1)}(x) = 0$。

形式微商不依赖极限，但直接由定义即可验证它与微积分中的求导法则形式一致：

$$
(f + g)' = f' + g', \quad (cf)' = cf', \quad (fg)' = f'g + fg', \quad (f^m)' = m f^{m-1} f'.
$$

!!! theorem math-env numbered "定理 11.5（重因式的微商刻画）"
    设 $p(x) \in \mathbb{F}[x]$ 不可约，$k \geqslant 1$：

    1. 若 $p(x)$ 是 $f(x)$ 的 $k$ 重因式，则 $p(x)$ 是 $f'(x)$ 的 $(k - 1)$ 重因式；
    2. 反之，若 $p(x) \mid f(x)$ 且 $p(x)$ 是 $f'(x)$ 的 $(k - 1)$ 重因式，则 $p(x)$ 是 $f(x)$ 的 $k$ 重因式。

*证明*：

1. 写 $f(x) = p^k(x)g(x)$，其中 $p(x) \nmid g(x)$。求微商得

    $$
    f'(x) = p^{k-1}(x)\bigl(k g(x)p'(x) + p(x)g'(x)\bigr),
    $$

    故 $p^{k-1}(x) \mid f'(x)$。因为 $\deg(p) \geqslant 1$，所以 $p'(x) \neq 0$ 且 $\deg(p') < \deg(p)$，从而 $p(x) \nmid p'(x)$。又 $p(x) \nmid g(x)$ 且 $k \neq 0$，由命题 11.8 知 $p(x) \nmid k g(x)p'(x)$，进而 $p(x) \nmid (k g(x)p'(x) + p(x)g'(x))$。因此 $p^k(x) \nmid f'(x)$，$p(x)$ 是 $f'(x)$ 的 $(k - 1)$ 重因式。
2. 因 $p(x) \mid f(x)$，设 $p(x)$ 是 $f(x)$ 的 $s$ 重因式（$s \geqslant 1$）。由 (1) 知 $p(x)$ 是 $f'(x)$ 的 $(s - 1)$ 重因式，故 $s - 1 = k - 1$，即 $s = k$。

注意定理 11.5 (2) 中的条件 $p(x) \mid f(x)$ 不可省略。例如 $f(x) = (x+1)^2(x-1)$，$f'(x) = (3x-1)(x+1)$，$3x-1$ 是 $f'(x)$ 的单因式，却不是 $f(x)$ 的因式。

由定理 11.5 立得以下三个推论：

!!! corollary math-env numbered "推论 11.5"
    不可约多项式 $p(x)$ 是 $f(x)$ 的 $k$ 重因式（$k \geqslant 1$），则 $p(x)$ 依次是 $f(x), f'(x), \dots, f^{(k-1)}(x)$ 的 $k, k-1, \dots, 1$ 重因式，且 $p(x) \nmid f^{(k)}(x)$。

!!! corollary math-env numbered "推论 11.6"
    不可约多项式 $p(x)$ 是 $f(x)$ 的重因式当且仅当 $p(x) \mid (f(x), f'(x))$。

!!! corollary math-env numbered "推论 11.7（无重因式判别与去重因式）"
    多项式 $f(x) \in \mathbb{F}[x]$ 没有重因式当且仅当 $(f(x), f'(x)) = 1$。进一步，若 $f(x) = c p_1^{r_1}(x)\cdots p_s^{r_s}(x)$ 为标准分解式，则

    $$
    (f(x), f'(x)) = p_1^{r_1-1}(x)\cdots p_s^{r_s-1}(x),
    \qquad
    \frac{f(x)}{(f(x), f'(x))} = c p_1(x)\cdots p_s(x),
    $$

    后者与 $f(x)$ 有相同的不可约因式且无重因式。

借助辗转相除法计算 $(f(x), f'(x))$，就能在不分解 $f(x)$ 的情况下机械地判定有无重因式，并分离出无重因式部分。此外，由于最大公因式在扩域下不变，多项式是否有重因式同样不随系数域的扩大而改变。

---

## 5. 重根和多项式函数

### 5.1 多项式函数、余数定理与重根

对 $f(x) = a_n x^n + \dots + a_1 x + a_0 \in \mathbb{F}[x]$，把未定元替换为 $\mathbb{F}$ 中的数，便得到函数 $f: \mathbb{F} \to \mathbb{F}$，

$$
a \longmapsto f(a) = a_n a^n + \dots + a_1 a + a_0,
$$

称为 $\mathbb{F}$ 上的**多项式函数（polynomial function）**。

!!! lemma math-env numbered "引理 11.3"
    若 $f(x) = g(x)$（作为 $\mathbb{F}[x]$ 中的多项式），则作为 $\mathbb{F}$ 上的函数有 $f = g$。且多项式之和、积对应的函数分别为对应函数的和、积。

!!! theorem math-env numbered "定理 11.6（余数定理）"
    对任意 $f(x) \in \mathbb{F}[x]$ 与 $a \in \mathbb{F}$，用 $x - a$ 除 $f(x)$ 所得余式必为常数，且等于函数值 $f(a)$。

*证明*：由带余除法写 $f(x) = (x - a)q(x) + r(x)$。因 $\deg(x - a) = 1$，故 $r(x) = c \in \mathbb{F}$ 为常数。代入 $x = a$ 得 $f(a) = (a - a)q(a) + c = c$。

!!! corollary math-env numbered "推论 11.8（因式定理）"
    对 $f(x) \in \mathbb{F}[x]$ 与 $a \in \mathbb{F}$，$(x - a) \mid f(x)$ 当且仅当 $f(a) = 0$。

当 $f(a) = 0$ 时，称 $a$ 是 $f(x)$ 的一个**根（root）**或**零点（zero）**。若一次因式 $x - a$ 是 $f(x)$ 的 $k$ 重因式，则称 $a$ 是 $f(x)$ 的 **$k$ 重根（root of multiplicity $k$）**；$k = 1$ 时称为单根，$k \geqslant 2$ 时称为重根。结合推论 11.5 与因式定理立得：$a$ 是 $f(x)$ 的 $k$ 重根当且仅当 $f(a) = f'(a) = \dots = f^{(k-1)}(a) = 0$ 而 $f^{(k)}(a) \neq 0$。

!!! example math-env numbered "例 11.5（代数数的极小多项式）"
    若复数 $u \in \mathbb{C}$ 是某个非零有理系数多项式的根，则称 $u$ 为**代数数（algebraic number）**。证明：对任一代数数 $u$，存在唯一次数最小的首一有理不可约多项式 $g(x) \in \mathbb{Q}[x]$ 使得 $g(u) = 0$（称为 $u$ 的**极小多项式（minimal polynomial）**）。

    **证明**：所有以 $u$ 为根的非零有理多项式的次数构成非空正整数集，取其中次数最小者并首一化，记作 $g(x)$。若 $g(x) = g_1(x)g_2(x)$ 可约，则 $g_1(u)g_2(u) = 0$，必有 $g_1(u) = 0$ 或 $g_2(u) = 0$，与 $g(x)$ 次数最小矛盾，故 $g(x)$ 在 $\mathbb{Q}$ 上不可约。

    为证唯一性，设 $h(x)$ 是另一个满足条件的多项式。作带余除法 $h(x) = g(x)q(x) + r(x)$，其中 $\deg(r) < \deg(g)$。代入 $u$ 得 $r(u) = h(u) - g(u)q(u) = 0$。由 $g(x)$ 次数最小必有 $r(x) = 0$，即 $g(x) \mid h(x)$。又 $\deg(h) = \deg(g)$ 且两者均为首一多项式，故 $h(x) = g(x)$。

### 5.2 根的个数估计与 Lagrange 插值

!!! theorem math-env numbered "定理 11.7（根的个数上界）"
    $\mathbb{F}[x]$ 中 $n$ 次多项式 $f(x)$（$n \geqslant 0$）在数域 $\mathbb{F}$ 中至多有 $n$ 个根（重根按重数计算）。

*证明*：$n = 0$ 时非零常数无根。$n \geqslant 1$ 时，设 $a_1, \dots, a_s \in \mathbb{F}$ 是 $f(x)$ 两两不同的根，重数分别为 $r_1, \dots, r_s$。则 $(x - a_i)^{r_i} \mid f(x)$，且当 $i \neq j$ 时 $(x - a_i)^{r_i}$ 与 $(x - a_j)^{r_j}$ 互素。由命题 11.6 递推得

$$
(x - a_1)^{r_1}(x - a_2)^{r_2}\cdots (x - a_s)^{r_s} \mid f(x),
$$

比较次数即得 $r_1 + r_2 + \dots + r_s \leqslant \deg(f(x)) = n$。

!!! theorem math-env numbered "定理 11.8（多项式相等的离散判定）"
    若 $f(x), g(x) \in \mathbb{F}[x]$ 的次数均不超过 $n$，且存在 $n + 1$ 个互不相同的数 $a_1, a_2, \dots, a_{n+1} \in \mathbb{F}$ 使 $f(a_i) = g(a_i)$（$i = 1, \dots, n+1$），则 $f(x) = g(x)$。

*证明*：令 $h(x) = f(x) - g(x)$，则 $\deg(h(x)) \leqslant n$ 且 $h(x)$ 有 $n + 1$ 个不同的根 $a_1, \dots, a_{n+1}$。由定理 11.7 必有 $h(x) = 0$，即 $f(x) = g(x)$。

!!! corollary math-env numbered "推论 11.9（Lagrange 插值定理）"
    给定数域 $\mathbb{F}$ 中 $n + 1$ 个互不相同的节点 $a_1, \dots, a_{n+1}$ 及对应的函数值 $\beta_1, \dots, \beta_{n+1} \in \mathbb{F}$，则存在唯一的次数不超过 $n$ 的多项式 $f(x) \in \mathbb{F}[x]$ 满足 $f(a_i) = \beta_i$（$i = 1, \dots, n+1$），其显式表达式为 **Lagrange 插值公式**：

    $$
    f(x) = \sum_{j=1}^{n+1} \beta_j f_j(x),
    \qquad
    f_j(x) = \prod_{\substack{k=1 \\ k \neq j}}^{n+1} \frac{x - a_k}{a_j - a_k}.
    \tag{11.7}
    $$

*证明要点*：直接代入验证 $f_j(a_i) = \delta_{ij}$ 且 $\deg(f_j) = n$，故 (11.7) 满足 $\deg(f) \leqslant n$ 且 $f(a_i) = \beta_i$；唯一性由定理 11.8 保证。

!!! corollary math-env numbered "推论 11.10（形式多项式与多项式函数的一一对应）"
    对任意 $f(x), g(x) \in \mathbb{F}[x]$，作为数域 $\mathbb{F}$ 上的函数 $f = g$ 当且仅当作为多项式 $f(x) = g(x)$。

*证明*：数域 $\mathbb{F}$ 含无穷多个元素（包含 $\mathbb{Q}$），故当 $f = g$ 时总能在 $\mathbb{F}$ 中取到多于 $\max\{\deg(f), \deg(g)\}$ 个不同点使函数值相等，由定理 11.8 得 $f(x) = g(x)$。

因此，在数域上讨论时，形式多项式与多项式函数在代数结构上完全同构，可以自由借助函数代入来研究整除与因式分解。

!!! example math-env numbered "例 11.6（利用复根证明实多项式整除性）"
    设 $h(x), k(x), f(x), g(x) \in \mathbb{R}[x]$ 满足

    $$
    \begin{aligned}
    (x^2 + 1)h(x) + (x + 1)f(x) + (x - 2)g(x) &= 0, \\
    (x^2 + 1)k(x) + (x - 1)f(x) + (x + 2)g(x) &= 0.
    \end{aligned}
    $$

    证明：$(x^2 + 1) \mid f(x)$ 且 $(x^2 + 1) \mid g(x)$。

    **证明**：将 $x = i$ 代入两式，得关于 $f(i), g(i)$ 的齐次线性方程组

    $$
    \begin{cases}
    (i + 1)f(i) + (i - 2)g(i) = 0, \\
    (i - 1)f(i) + (i + 2)g(i) = 0.
    \end{cases}
    $$

    其系数行列式为 $(i + 1)(i + 2) - (i - 2)(i - 1) = (-1 + 3i + 2) - (-1 - 3i + 2) = 6i \neq 0$，故仅有零解 $f(i) = g(i) = 0$。同理代入 $x = -i$（或直接取共轭）得 $f(-i) = g(-i) = 0$。由因式定理，在 $\mathbb{C}[x]$ 中 $(x - i)$ 与 $(x + i)$ 均整除 $f(x)$ 和 $g(x)$。由于 $(x - i, x + i) = 1$，故 $(x^2 + 1) \mid f(x)$ 且 $(x^2 + 1) \mid g(x)$ 在 $\mathbb{C}[x]$ 中成立，再由定理 11.2（扩域不变性），在 $\mathbb{R}[x]$ 中同样成立。

---

## 6. 代数基本定理与复、实多项式因式分解

此后将 $\mathbb{C}[x], \mathbb{R}[x], \mathbb{Q}[x]$ 中的多项式分别简称为复多项式、实多项式和有理多项式。

### 6.1 代数基本定理与复多项式分解

定理 11.7 给出了根的个数的上界，但没有保证根的存在性（例如 $x^2 + 1$ 在 $\mathbb{Q}$ 和 $\mathbb{R}$ 中均无根）。复数域 $\mathbb{C}$ 的完备性由下面这条核心定理刻画。

!!! theorem math-env numbered "定理 11.9（代数基本定理）"
    任一次数 $\geqslant 1$ 的复多项式在复数域 $\mathbb{C}$ 中至少有一个根。

该定理的第一个实质性证明由 Gauss 在博士论文中给出，最简洁的现代证明通常放在复变函数课程中（例如借助 Liouville 定理），此处略去证明。

结合因式定理，代数基本定理等价于：$\mathbb{C}[x]$ 中次数 $\geqslant 2$ 的多项式全都是可约的，换言之，$\mathbb{C}[x]$ 中的不可约多项式恰好是一切一次多项式。对任意 $f(x) \in \mathbb{C}[x]$（$\deg(f) = n \geqslant 1$）不断提出一次因式并合并相同根，即得标准分解式

$$
f(x) = a_n (x - \alpha_1)^{l_1}(x - \alpha_2)^{l_2}\cdots (x - \alpha_t)^{l_t},
\qquad l_1 + l_2 + \dots + l_t = n.
\tag{11.8}
$$

!!! theorem math-env numbered "定理 11.10（复多项式因式分解定理）"
    1. 复数域上每个次数 $\geqslant 1$ 的多项式都可以唯一地分解成一次因式的乘积；
    2. 复数域上每个 $n$ 次多项式恰有 $n$ 个复根（重根按重数计算）。

### 6.2 实多项式的因式分解

将实多项式 $f(x) = a_n x^n + \dots + a_1 x + a_0 \in \mathbb{R}[x]$ 放到 $\mathbb{C}[x]$ 中考察。若 $\alpha \in \mathbb{C}$ 是 $f(x)$ 的根，对 $f(\alpha) = 0$ 两边取复共轭，利用实系数满足 $\overline{a_i} = a_i$，得到

$$
f(\bar{\alpha}) = a_n \bar{\alpha}^n + \dots + a_1 \bar{\alpha} + a_0 = \overline{f(\alpha)} = 0,
$$

即 $\bar{\alpha}$ 也是 $f(x)$ 的根。进一步，若 $\alpha$ 是 $k$ 重根，对各阶导数 $f^{(j)}(\alpha) = 0$（$j < k$）取共轭可知 $\bar{\alpha}$ 与 $\alpha$ 具有相同的重数。

!!! proposition math-env numbered "命题 11.9（实多项式的共轭复根）"
    实多项式 $f(x)$ 的非实复根总是共轭成对出现且重数相同。若非实复数 $\alpha$ 是 $f(x)$ 的根，则

    $$
    (x - \alpha)(x - \bar{\alpha}) = x^2 - (\alpha + \bar{\alpha})x + \alpha\bar{\alpha}
    $$

    是 $f(x)$ 在实数域 $\mathbb{R}$ 上的二次不可约因式。

*证明*：因 $\alpha \notin \mathbb{R}$，有 $\alpha \neq \bar{\alpha}$，故 $(x - \alpha, x - \bar{\alpha}) = 1$，从而 $(x - \alpha)(x - \bar{\alpha}) \mid f(x)$ 在 $\mathbb{C}[x]$ 中成立。由于 $\alpha + \bar{\alpha} = 2\operatorname{Re}(\alpha) \in \mathbb{R}$ 且 $\alpha\bar{\alpha} = |\alpha|^2 \in \mathbb{R}$，乘积是实二次多项式，由定理 11.2 知它在 $\mathbb{R}[x]$ 中整除 $f(x)$。又它没有实根，故无实一次因式，因而在 $\mathbb{R}$ 上不可约。

设 $f(x) \in \mathbb{R}[x]$ 在 $\mathbb{C}$ 中的互异实根为 $\alpha_1, \dots, \alpha_r$（重数 $k_1, \dots, k_r$），互异共轭非实复根对为 $\beta_1, \bar{\beta}_1, \dots, \beta_s, \bar{\beta}_s$（重数 $l_1, \dots, l_s$），则其在 $\mathbb{R}[x]$ 中的标准分解式为

$$
f(x) = a_n \prod_{i=1}^{r} (x - \alpha_i)^{k_i} \prod_{j=1}^{s} \bigl(x^2 + p_j x + q_j\bigr)^{l_j},
\tag{11.9}
$$

其中 $p_j = -(\beta_j + \bar{\beta}_j)$，$q_j = \beta_j \bar{\beta}_j$，判别式 $\Delta_j = p_j^2 - 4q_j = (\beta_j - \bar{\beta}_j)^2 < 0$。

!!! theorem math-env numbered "定理 11.11（实多项式因式分解定理）"
    实数域上每个次数 $\geqslant 1$ 的多项式都可以唯一地分解成一次因式和判别式小于 $0$ 的二次不可约因式的乘积。换言之，$\mathbb{R}[x]$ 中的不可约多项式恰好是一切一次多项式与判别式小于 $0$ 的二次多项式。

特别地，任意奇数次实多项式至少有一个实根。对比三个常见数域上的不可约多项式结构如下：

| 系数域 | 不可约多项式的次数 | 不可约多项式的刻画 |
|--------|--------------------|--------------------|
| $\mathbb{C}$ | 仅为 $1$ | 一切一次多项式 $ax + b$（$a \neq 0$） |
| $\mathbb{R}$ | $1$ 或 $2$ | 一次多项式，以及满足 $b^2 - 4ac < 0$ 的二次多项式 $ax^2 + bx + c$ |
| $\mathbb{Q}$ | 可以是任意正整数 | 无统一低次刻画，需借助有理根判别法与 Eisenstein 判别法等工具 |

---

## 7. 有理多项式的因式分解

有理数域 $\mathbb{Q}[x]$ 中的因式分解比 $\mathbb{C}[x]$ 和 $\mathbb{R}[x]$ 复杂得多。核心思路是通过提取公共分母与公因数，把有理多项式归结为整系数多项式（$\mathbb{Z}[x]$）中的分解问题。

### 7.1 本原多项式与 Gauss 引理

!!! definition math-env numbered "定义 11.8（本原多项式）"
    设 $g(x) = b_n x^n + \dots + b_1 x + b_0 \in \mathbb{Z}[x]$ 为非零整系数多项式。若其全部系数互素，即最大公因数 $(b_0, b_1, \dots, b_n) = 1$，则称 $g(x)$ 为**本原多项式（primitive polynomial）**。

!!! proposition math-env numbered "命题 11.10"
    任一非零有理多项式 $f(x) \in \mathbb{Q}[x]$ 都可表示为有理数 $r \in \mathbb{Q} \setminus \{0\}$ 与一个本原多项式 $g(x) \in \mathbb{Z}[x]$ 的乘积 $f(x) = r g(x)$，且该表示在允许相差正负号的意义下唯一。

*证明要点*：把 $f(x)$ 的系数通分，提出公共分母后得到整系数多项式，再提出全部系数的最大公因数，即得 $f(x) = r g(x)$ 且 $g(x)$ 本原。若另有 $f(x) = r' g'(x)$（$g'$ 本原），写 $r = d/c$、$r' = d'/c'$，则 $c' d g(x) = c d' g'(x)$。比较两边系数的最大公因数，因 $g, g'$ 均本原，得 $|c'd| = |cd'|$，即 $r' = \pm r$，$g'(x) = \pm g(x)$。

!!! lemma math-env numbered "引理 11.4（Gauss 引理）"
    两个本原多项式的乘积仍是本原多项式。

*证明*：设 $f(x) = \sum_{i=0}^n a_i x^i$ 与 $g(x) = \sum_{j=0}^m b_j x^j$ 均为本原多项式，令 $h(x) = f(x)g(x) = \sum_{l=0}^{n+m} d_l x^l$，其中 $d_l = \sum_{s+t=l} a_s b_t$。

反设 $h(x)$ 不本原，则其系数最大公因数 $d > 1$，取 $d$ 的一个素因数 $p$，有 $p \mid d_l$（$l = 0, 1, \dots, n+m$）。因 $f(x)$ 本原，系数不全被 $p$ 整除，取最小下标 $i$ 使 $p \nmid a_i$（即 $p \mid a_0, \dots, a_{i-1}$）；同理取最小下标 $j$ 使 $p \nmid b_j$（即 $p \mid b_0, \dots, b_{j-1}$）。考察 $h(x)$ 的 $i + j$ 次项系数：

$$
d_{i+j} = a_i b_j + (a_{i+1}b_{j-1} + \dots + a_{i+j}b_0) + (a_{i-1}b_{j+1} + \dots + a_0 b_{i+j}).
$$

括号内每一项均含有 $a_0, \dots, a_{i-1}$ 或 $b_0, \dots, b_{j-1}$ 中的某个因子，故全被 $p$ 整除；又 $p \mid d_{i+j}$，从而 $p \mid a_i b_j$。但 $p$ 为素数且 $p \nmid a_i$、$p \nmid b_j$，矛盾。因此 $h(x)$ 必本原。

!!! theorem math-env numbered "定理 11.12（$\mathbb{Q}[x]$ 与 $\mathbb{Z}[x]$ 可约性的等价）"
    非零整系数多项式 $f(x) \in \mathbb{Z}[x]$ 若能分解为两个次数较低的有理多项式之积，则必能分解为两个次数较低的整系数多项式之积。

*证明*：设 $f(x) = g(x)h(x)$，其中 $g, h \in \mathbb{Q}[x]$ 且 $\deg(g), \deg(h) < \deg(f)$。由命题 11.10 分别写成

$$
f(x) = a f_1(x), \qquad g(x) = r g_1(x), \qquad h(x) = s h_1(x),
$$

其中 $f_1, g_1, h_1$ 均为本原多项式，$a \in \mathbb{Z}$，$r, s \in \mathbb{Q}$。代入得 $a f_1(x) = (rs) g_1(x) h_1(x)$。由 Gauss 引理，$g_1(x)h_1(x)$ 是本原多项式，再由命题 11.10 的唯一性得 $a = \pm rs$，故 $rs \in \mathbb{Z}$。于是

$$
f(x) = \bigl(rs g_1(x)\bigr) h_1(x)
$$

给出了 $f(x)$ 在 $\mathbb{Z}[x]$ 中的低次分解。

用完全相同的论证还可得到：

!!! proposition math-env numbered "命题 11.11"
    设 $f(x), g(x) \in \mathbb{Z}[x]$ 且 $g(x)$ 是本原多项式。若 $f(x) = g(x)h(x)$，其中 $h(x) \in \mathbb{Q}[x]$，则必有 $h(x) \in \mathbb{Z}[x]$。

### 7.2 有理根判别法

!!! theorem math-env numbered "定理 11.13（有理根判别法）"
    设 $f(x) = a_n x^n + \dots + a_1 x + a_0 \in \mathbb{Z}[x]$（$a_n \neq 0$）。若既约分数 $\alpha = \dfrac{r}{s}$（$r, s \in \mathbb{Z}$，$(r, s) = 1$，$s > 0$）是 $f(x)$ 的一个有理根，则必有

    $$
    r \mid a_0, \qquad s \mid a_n.
    $$

*证明*：由 $f(r/s) = 0$，在 $\mathbb{Q}[x]$ 中有 $(x - r/s) \mid f(x)$，从而 $(sx - r) \mid f(x)$。因 $(r, s) = 1$，$sx - r$ 是本原多项式。由命题 11.11，存在整系数多项式 $b_{n-1}x^{n-1} + \dots + b_1 x + b_0 \in \mathbb{Z}[x]$ 使得

$$
f(x) = (sx - r)(b_{n-1}x^{n-1} + \dots + b_1 x + b_0).
$$

比较首项系数与常数项得 $a_n = s b_{n-1}$、$a_0 = -r b_0$，故 $s \mid a_n$ 且 $r \mid a_0$。

!!! corollary math-env numbered "推论 11.11"
    首一整系数多项式 $f(x) = x^n + a_{n-1}x^{n-1} + \dots + a_0 \in \mathbb{Z}[x]$ 的有理根必为整数，且整除常数项 $a_0$。

求任一有理多项式 $f(x) \in \mathbb{Q}[x]$ 全部有理根的标准步骤：

1. 提取有理因子，化为本原多项式 $f(x) = a f_1(x)$，记 $f_1(x) = a_n x^n + \dots + a_0$（若 $a_0 = 0$ 则先提出 $x$ 的幂，记下根 $0$）。
2. 列出 $a_0$ 的全部整数因子 $r_i$ 与 $a_n$ 的全部正整数因子 $s_j$，构造所有既约分数 $\pm r_i / s_j$ 作为候选根。
3. 逐一代入 $f_1(x)$（或用综合除法检验），使 $f_1(r_i/s_j) = 0$ 的候选值即为全部有理根。

!!! example math-env numbered "例 11.7（求有理多项式的全部有理根）"
    求 $f(x) = 3x^4 + 5x^3 + x^2 + 5x - 2$ 的所有有理根。

    **解**：$a_4 = 3$ 的正因子为 $1, 3$；$a_0 = -2$ 的因子为 $\pm 1, \pm 2$。因此全部可能的有理根为

    $$
    \pm 1,\quad \pm 2,\quad \pm \frac{1}{3},\quad \pm \frac{2}{3}.
    $$

    逐一计算函数值：

    $$
    f(1) = 12,\quad f(-1) = -8,\quad f(2) = 100,\quad f(-2) = 0,
    $$

    $$
    f\!\left(\frac{1}{3}\right) = 0,\quad f\!\left(-\frac{1}{3}\right) = -\frac{100}{27},\quad f\!\left(\frac{2}{3}\right) = \frac{104}{27},\quad f\!\left(-\frac{2}{3}\right) = -\frac{52}{9}.
    $$

    故 $f(x)$ 的有理根为 $\dfrac{1}{3}$ 和 $-2$。（相应地，$f(x) = (3x - 1)(x + 2)(x^2 + 1)$。）

!!! example math-env numbered "例 11.8（低次多项式的不可约性判定）"
    证明 $f(x) = x^3 + 2x^2 + x + 1$ 在 $\mathbb{Q}$ 上不可约。

    **证明**：因为 $\deg(f) = 3$，若 $f(x)$ 在 $\mathbb{Q}$ 上可约，则必有一次有理因式，即存在有理根。由推论 11.11，可能的有理根只能是 $\pm 1$。而 $f(1) = 5 \neq 0$、$f(-1) = 1 \neq 0$，故 $f(x)$ 无有理根，因而在 $\mathbb{Q}$ 上不可约。

!!! remark math-env unnumbered "注"
    仅对次数为 $2$ 或 $3$ 的多项式，“无有理根”等价于“在 $\mathbb{Q}$ 上不可约”。当 $\deg(f) \geqslant 4$ 时，无有理根的多项式仍可能分解为两个高次有理因式的乘积（例如 $(x^2 + 1)(x^2 + 2)$）。

### 7.3 Eisenstein 判别法

为了判定高次整系数多项式在 $\mathbb{Q}$ 上的不可约性，最常用的工具是 Eisenstein 判别法。

!!! theorem math-env numbered "定理 11.14（Eisenstein 判别法）"
    设 $f(x) = a_n x^n + a_{n-1}x^{n-1} + \dots + a_1 x + a_0 \in \mathbb{Z}[x]$（$n \geqslant 1$）。若存在素数 $p$ 满足以下三条：

    1. $p \nmid a_n$；
    2. $p \mid a_{n-1}, a_{n-2}, \dots, a_1, a_0$；
    3. $p^2 \nmid a_0$；

    则 $f(x)$ 在有理数域 $\mathbb{Q}$ 上不可约。

*证明*：反设 $f(x)$ 在 $\mathbb{Q}$ 上可约。由定理 11.12，$f(x)$ 可分解为两个次数较低的整系数多项式之积：

$$
f(x) = (b_s x^s + \dots + b_1 x + b_0)(c_t x^t + \dots + c_1 x + c_0),
$$

其中 $s, t \geqslant 1$，$s + t = n$。比较系数得 $a_n = b_s c_t$，$a_0 = b_0 c_0$，且一般有 $a_k = \sum_{u+v=k} b_u c_v$。

由 $p \mid a_0 = b_0 c_0$ 及 $p^2 \nmid a_0$，知 $b_0, c_0$ 中恰有一个被 $p$ 整除，不妨设 $p \mid b_0$ 且 $p \nmid c_0$。又由 $p \nmid a_n = b_s c_t$ 知 $p \nmid b_s$，故在 $b_0, b_1, \dots, b_s$ 中存在最小下标 $i$（$1 \leqslant i \leqslant s < n$）使得 $p \nmid b_i$（而 $p \mid b_0, \dots, b_{i-1}$）。考察系数

$$
a_i = b_i c_0 + b_{i-1}c_1 + \dots + b_0 c_i.
$$

因为 $i < n$，由条件 (2) 有 $p \mid a_i$；又 $b_0, \dots, b_{i-1}$ 均被 $p$ 整除，于是 $p \mid b_i c_0$。这与 $p \nmid b_i$ 且 $p \nmid c_0$ 矛盾。因此 $f(x)$ 在 $\mathbb{Q}$ 上不可约。

!!! example math-env numbered "例 11.9（Eisenstein 判别法的直接应用）"
    证明以下多项式在 $\mathbb{Q}$ 上不可约（其中 $n$ 为任意正整数）：

    1. $f(x) = 2x^4 + 3x^3 - 9x^2 - 3x + 6$；
    2. $g(x) = x^n + 2x + 2$；
    3. $h(x) = x^n + 2$。

    **证明**：对 (1) 取 $p = 3$，验证 $3 \nmid 2$，$3 \mid 3, -9, -3, 6$ 且 $3^2 \nmid 6$，由 Eisenstein 判别法不可约。对 (2) 和 (3) 取 $p = 2$，均满足判别法条件，故在 $\mathbb{Q}$ 上不可约。

由例 11.9 (3) 立即看出，对任意正整数 $n$ 都存在 $n$ 次有理不可约多项式 $x^n + 2$。

许多多项式不能直接套用 Eisenstein 判别法，但作线性代换 $x = y + c$（不改变在 $\mathbb{Q}$ 上的可约性）后即可满足条件。

!!! example math-env numbered "例 11.10（线性代换配合 Eisenstein 判别法）"
    判定多项式 $f(x) = x^p + px + 1$（$p$ 为奇素数）在 $\mathbb{Q}$ 上是否可约。

    **解**：令 $x = y - 1$，展开得

    $$
    \begin{aligned}
    g(y) = f(y - 1) &= (y - 1)^p + p(y - 1) + 1 \\
    &= \left(y^p - \binom{p}{1}y^{p-1} + \binom{p}{2}y^{p-2} - \dots + \binom{p}{p-1}y - 1\right) + py - p + 1 \\
    &= y^p - py^{p-1} + \binom{p}{2}y^{p-2} - \dots - \binom{p}{p-2}y^2 + 2py - p.
    \end{aligned}
    $$

    因为 $p$ 为素数，对一切 $1 \leqslant k \leqslant p - 1$ 均有 $p \mid \binom{p}{k}$。考察 $g(y)$ 对素数 $p$ 的条件：首项系数 $1$ 不被 $p$ 整除，其余各项系数（含一次项 $2p$ 与常数项 $-p$）均被 $p$ 整除，且 $p^2 \nmid (-p)$。由 Eisenstein 判别法知 $g(y)$ 在 $\mathbb{Q}$ 上不可约，从而 $f(x)$ 在 $\mathbb{Q}$ 上不可约。

    （当 $p = 2$ 时 $x^2 + 2x + 1 = (x + 1)^2$ 可约，这正是题设要求 $p$ 为奇素数的缘由。）

Eisenstein 判别法只是不可约性的充分条件，不是必要条件：找不到满足条件的素数 $p$ 时，并不能断定多项式可约。

---

## 参考资料

1. 盛为民、李方主编，《高等代数与解析几何》（下册），第 1 版，科学出版社，2024 年 8 月：第 1 章一元多项式理论（1.1–1.7 节，第 1–38 页）。
