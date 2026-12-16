---
title: 数列极限
up: 01-sets-and-mappings.md
tags:
  - 数学分析
  - 实数完备性
  - 数列极限
  - 收敛准则
---

# 第二章：数列极限

!!! note math-env unnumbered "记号约定"
    若没有特别说明，本章采用以下记号：

    - $\forall$ 表示“对任意”，$\exists$ 表示“存在”。
    - $\max S$、$\min S$ 分别表示数集 $S$ 的最大数与最小数；$\sup S$、$\inf S$ 分别表示上确界与下确界。
    - $O(a, \varepsilon) = \{x \in \mathbb{R} \mid a - \varepsilon < x < a + \varepsilon\}$ 表示点 $a$ 的 $\varepsilon$-邻域。
    - $\{x_n\}$ 表示以 $x_n$ 为通项的数列（$n \in \mathbb{N}^+$），$\{x_{n_k}\}$ 表示其子列。

---

## 实数系的连续性

### 数系、最大数与最小数

整数集 $\mathbb{Z}$ 具有离散性（相邻整数间隔为 $1$），有理数集 $\mathbb{Q}$ 对四则运算封闭且具有稠密性（任意非退化区间内都有无穷多个有理数），但 $\mathbb{Q}$ 对开方运算不封闭（例如满足 $c^2 = 2$ 的数不是有理数），在数轴上仍存在空隙。引入全体无理数后构成的实数集 $\mathbb{R}$ 填满整个数轴，称为**实数连续统（real continuum）**。

设 $S \subset \mathbb{R}$ 为非空数集：

- 若 $\exists \xi \in S$ 使 $\forall x \in S$ 有 $x \leqslant \xi$，称 $\xi$ 为 $S$ 的**最大数**，记作 $\max S$；
- 若 $\exists \eta \in S$ 使 $\forall x \in S$ 有 $x \geqslant \eta$，称 $\eta$ 为 $S$ 的**最小数**，记作 $\min S$。

非空有限数集必有最大数与最小数，无限数集则未必存在（例如 $[0, 1)$ 没有最大数：若 $\beta \in [0, 1)$ 是最大数，则 $\frac{1 + \beta}{2} \in [0, 1)$ 且严格大于 $\beta$，矛盾）。

### 上确界与下确界

设 $S \subset \mathbb{R}$ 非空。若 $\exists M \in \mathbb{R}$ 使 $\forall x \in S$ 有 $x \leqslant M$，称 $M$ 为 $S$ 的**上界**；若 $\exists m \in \mathbb{R}$ 使 $\forall x \in S$ 有 $x \geqslant m$，称 $m$ 为 $S$ 的**下界**。既有上界又有下界的数集称为**有界集**，等价于 $\exists X > 0$ 使 $\forall x \in S$ 有 $|x| \leqslant X$。

!!! definition math-env unnumbered "定义（上确界与下确界）"
    - 设非空数集 $S$ 有上界。其所有上界组成的集合的最小数 $\beta$ 称为 $S$ 的**上确界（supremum / 最小上界）**，记作 $\beta = \sup S$。等价地，$\beta = \sup S$ 当且仅当：
        1. $\forall x \in S$，$x \leqslant \beta$；
        2. $\forall \varepsilon > 0$，$\exists x \in S$ 使 $x > \beta - \varepsilon$。
    - 设非空数集 $S$ 有下界。其所有下界组成的集合的最大数 $\alpha$ 称为 $S$ 的**下确界（infimum / 最大下界）**，记作 $\alpha = \inf S$。等价地，$\alpha = \inf S$ 当且仅当：
        1. $\forall x \in S$，$x \geqslant \alpha$；
        2. $\forall \varepsilon > 0$，$\exists x \in S$ 使 $x < \alpha + \varepsilon$。

!!! theorem math-env numbered "定理 2.1.1（确界存在定理 / 实数系连续性定理）"
    非空有上界的实数集必有上确界；非空有下界的实数集必有下确界。

*证明（无限小数构造法）*：将任一实数 $x$ 唯一写成 $x = [x] + 0.a_1 a_2 \cdots a_n \cdots$（约定不以无限循环的 $9$ 结尾）。设非空数集 $S$ 有上界，则 $S$ 中元素整数部分的最大值 $\alpha_0$ 存在，令 $S_0 = \{x \in S \mid [x] = \alpha_0\} \neq \varnothing$。递归地，设非空子集 $S_{n-1}$ 已定，取 $S_{n-1}$ 中元素第 $n$ 位小数的最大值 $\alpha_n \in \{0, 1, \dots, 9\}$，令

$$
S_n = \{x \in S_{n-1} \mid x \text{ 的第 } n \text{ 位小数为 } \alpha_n\} \neq \varnothing.
$$

令 $\beta = \alpha_0 + 0.\alpha_1\alpha_2\cdots\alpha_n\cdots$。

1. 对任意 $x \in S$：若存在最小的 $n_0 \geqslant 0$ 使 $x \notin S_{n_0}$，则 $x < \alpha_0 + 0.\alpha_1\cdots\alpha_{n_0} \leqslant \beta$；若对一切 $n \geqslant 0$ 均有 $x \in S_n$，则逐位比较得 $x = \beta$。故 $\beta$ 是 $S$ 的上界。
2. 对任意 $\varepsilon > 0$，取 $n_0 \in \mathbb{N}^+$ 使 $10^{-n_0} < \varepsilon$，再取 $x_0 \in S_{n_0}$。因 $\beta$ 与 $x_0$ 的整数部分及前 $n_0$ 位小数相同，有 $\beta - x_0 \leqslant 10^{-n_0} < \varepsilon$，即 $x_0 > \beta - \varepsilon$。故 $\beta = \sup S$。

非空有下界的情形由 $\inf S = -\sup\{-x \mid x \in S\}$ 立得。

!!! theorem math-env numbered "定理 2.1.2（确界唯一性）"
    非空有界数集的上确界与下确界均唯一。

!!! example math-env numbered "例 2.1.3（有理数集不满足确界存在定理）"
    数集 $T = \{x \in \mathbb{Q} \mid x > 0,\ x^2 < 2\}$ 在 $\mathbb{Q}$ 内没有上确界。

    *证*：反设 $\sup_{\mathbb{Q}} T = \frac{n}{m} \in \mathbb{Q}^+$，显然 $1 < \left(\frac{n}{m}\right)^2 < 3$ 且 $\left(\frac{n}{m}\right)^2 \neq 2$。

    - 若 $\left(\frac{n}{m}\right)^2 < 2$，记 $t = 2 - \frac{n^2}{m^2} \in (0, 1)$，取 $r = \frac{n}{6m}t \in \mathbb{Q}^+$，则 $\left(\frac{n}{m} + r\right)^2 - 2 = r^2 + \frac{2n}{m}r - t < \frac{1}{18}t + \frac{2}{3}t - t < 0$，故 $\frac{n}{m} + r \in T$，与上界矛盾。
    - 若 $\left(\frac{n}{m}\right)^2 > 2$，记 $t = \frac{n^2}{m^2} - 2 \in (0, 1)$，取 $r = \frac{n}{6m}t \in \mathbb{Q}^+$，则 $\left(\frac{n}{m} - r\right)^2 - 2 = r^2 - \frac{2n}{m}r + t > -t + t = 0$，故 $\frac{n}{m} - r$ 也是 $T$ 的上界，与最小上界矛盾。

### Dedekind 切割定理

!!! definition math-env unnumbered "定义（切割）"
    设两个非空集合 $A, B$ 满足 $\mathbb{Q} = A \cup B$ 且 $\forall a \in A, \forall b \in B$ 有 $a < b$，称 $A / B$ 为 $\mathbb{Q}$ 的一个**切割（Dedekind cut）**。类似可定义实数集 $\mathbb{R}$ 的切割 $\tilde{A} / \tilde{B}$。

对 $\mathbb{Q}$ 的任意切割 $A / B$，由于 $\frac{a_0 + b_0}{2} \in \mathbb{Q}$，“$A$ 有最大数且 $B$ 有最小数”不可能发生，故仅存在三种情形：$A$ 有最大数、$B$ 有最小数，或两者均无（此时该切割定义一个无理数 $c$，满足 $a < c < b$）。将全体有理数与无理数并在一起即得实数集 $\mathbb{R}$。

!!! theorem math-env unnumbered "定理（Dedekind 切割定理）"
    设 $\tilde{A} / \tilde{B}$ 是 $\mathbb{R}$ 的一个切割，则或者 $\tilde{A}$ 有最大数，或者 $\tilde{B}$ 有最小数。

*由 Dedekind 切割定理证确界存在定理*：设非空实数集 $S$ 有上界，令 $\tilde{B} = \{y \in \mathbb{R} \mid \forall t \in S,\ y \geqslant t\}$ 为 $S$ 的上界全体，$\tilde{A} = \mathbb{R} \setminus \tilde{B}$，则 $\tilde{A} / \tilde{B}$ 构成 $\mathbb{R}$ 的切割。对任意 $x \in \tilde{A}$，存在 $t \in S$ 使 $x < t$，取 $x^* = \frac{x + t}{2}$，则 $x < x^* < t$，故 $x^* \in \tilde{A}$，这说明 $\tilde{A}$ 没有最大数。由 Dedekind 切割定理，$\tilde{B}$ 必有最小数，即 $\sup S$ 存在。

---

## 数列极限

### 数列极限的定义与无穷小量

按正整数编号排列的一串数 $x_1, x_2, \dots, x_n, \dots$ 称为**数列（sequence）**，记作 $\{x_n\}$。与数集不同，数列中的项有次序且重复项不可合并。

!!! definition math-env numbered "定义 2.2.1（数列极限）"
    设 $\{x_n\}$ 是给定数列，$a \in \mathbb{R}$。若对任意给定的 $\varepsilon > 0$，存在正整数 $N$，使得当 $n > N$ 时恒有

    $$
    |x_n - a| < \varepsilon,
    $$

    则称数列 $\{x_n\}$ **收敛（converge）**于 $a$，记作 $\lim_{n \to \infty} x_n = a$ 或 $x_n \to a\ (n \to \infty)$。用逻辑符号写为

    $$
    \lim_{n \to \infty} x_n = a \iff \forall \varepsilon > 0,\ \exists N \in \mathbb{N}^+,\ \forall n > N:\ |x_n - a| < \varepsilon.
    $$

    若不存在这样的实数 $a$，则称数列 $\{x_n\}$ **发散（diverge）**。

改变或删去数列的前有限项，不改变其敛散性与极限值。极限为 $0$ 的数列称为**无穷小量（infinitesimal）**，直接有

$$
\lim_{n \to \infty} x_n = a \iff \{x_n - a\} \text{ 是无穷小量}.
$$

几个常用基本极限（均可用定义与适当放缩直接证明）：

- $\lim_{n \to \infty} q^n = 0$（$|q| < 1$）；
- $\lim_{n \to \infty} \sqrt[n]{a} = 1$（$a > 0$）：当 $a > 1$ 时令 $\sqrt[n]{a} = 1 + y_n$（$y_n > 0$），由二项式展开 $a = (1 + y_n)^n > 1 + n y_n$ 得 $0 < y_n < \frac{a - 1}{n}$；当 $0 < a < 1$ 时对 $\frac{1}{a}$ 用倒数即得；
- $\lim_{n \to \infty} \sqrt[n]{n} = 1$：对 $n \geqslant 2$ 令 $\sqrt[n]{n} = 1 + y_n$（$y_n > 0$），由 $n = (1 + y_n)^n > 1 + \frac{n(n - 1)}{2}y_n^2$ 得 $0 < y_n < \sqrt{\frac{2}{n}}$。

!!! example math-env numbered "例 2.2.6（Cesàro 均值极限）"
    若 $\lim_{n \to \infty} a_n = a$，则 $\lim_{n \to \infty} \frac{a_1 + a_2 + \cdots + a_n}{n} = a$。

    *证*：先设 $a = 0$。对任意 $\varepsilon > 0$，存在 $N_1$ 使 $n > N_1$ 时 $|a_n| < \frac{\varepsilon}{2}$。固定 $N_1$ 后，取 $N > N_1$ 使 $n > N$ 时 $\left|\frac{a_1 + \cdots + a_{N_1}}{n}\right| < \frac{\varepsilon}{2}$。则对 $n > N$ 有

    $$
    \left|\frac{a_1 + \cdots + a_n}{n}\right| \leqslant \left|\frac{a_1 + \cdots + a_{N_1}}{n}\right| + \frac{|a_{N_1+1}| + \cdots + |a_n|}{n} < \frac{\varepsilon}{2} + \frac{n - N_1}{n}\cdot\frac{\varepsilon}{2} < \varepsilon.
    $$

    一般情形令 $a_n' = a_n - a$ 即化归为 $a = 0$。

### 数列极限的性质

!!! theorem math-env numbered "定理 2.2.1（极限的唯一性）"
    收敛数列的极限必唯一。

*证明*：设 $\lim_{n \to \infty} x_n = a$ 且 $\lim_{n \to \infty} x_n = b$。对任意 $\varepsilon > 0$，存在 $N$ 使 $n > N$ 时 $|x_n - a| < \frac{\varepsilon}{2}$ 且 $|x_n - b| < \frac{\varepsilon}{2}$，从而

$$
|a - b| \leqslant |x_n - a| + |x_n - b| < \varepsilon.
$$

由 $\varepsilon$ 的任意性得 $a = b$。

!!! theorem math-env numbered "定理 2.2.2（收敛数列的有界性）"
    收敛数列必有界，即存在 $X > 0$ 使对一切 $n \in \mathbb{N}^+$ 有 $|x_n| \leqslant X$。

*证明*：取 $\varepsilon = 1$，存在 $N$ 使 $n > N$ 时 $a - 1 < x_n < a + 1$。令 $M = \max\{x_1, \dots, x_N, a + 1\}$，$m = \min\{x_1, \dots, x_N, a - 1\}$，则对一切 $n$ 有 $m \leqslant x_n \leqslant M$。

逆命题不成立：$\{(-1)^n\}$ 有界但发散。

!!! theorem math-env numbered "定理 2.2.3（保序性）"
    设 $\lim_{n \to \infty} x_n = a$，$\lim_{n \to \infty} y_n = b$。

    1. 若 $a < b$，则存在 $N$ 使 $n > N$ 时恒有 $x_n < y_n$。
    2. **保号性推论**：若 $\lim_{n \to \infty} y_n = b > 0$（或 $b < 0$），则存在 $N$ 使 $n > N$ 时 $y_n > \frac{b}{2} > 0$（或 $y_n < \frac{b}{2} < 0$）。
    3. 若存在 $N$ 使 $n > N$ 时 $x_n \leqslant y_n$，则 $a \leqslant b$（注意严格不等号在取极限后只能保留非严格不等号，例如 $\frac{1}{n} < \frac{2}{n}$ 极限均为 $0$）。

*证明（1）*：取 $\varepsilon = \frac{b - a}{2} > 0$，存在 $N$ 使 $n > N$ 时 $x_n < a + \frac{b - a}{2} = \frac{a + b}{2} < b - \frac{b - a}{2} < y_n$。

!!! theorem math-env numbered "定理 2.2.4（夹逼性 / 迫敛性）"
    若存在 $N_0$ 使 $n > N_0$ 时恒有 $x_n \leqslant y_n \leqslant z_n$，且 $\lim_{n \to \infty} x_n = \lim_{n \to \infty} z_n = a$，则 $\lim_{n \to \infty} y_n = a$。

*证明*：对任意 $\varepsilon > 0$，存在 $N \geqslant N_0$ 使 $n > N$ 时 $a - \varepsilon < x_n \leqslant y_n \leqslant z_n < a + \varepsilon$，即 $|y_n - a| < \varepsilon$。

!!! example math-env numbered "例 2.2.8（夹逼法典型应用）"
    设 $a_i \geqslant 0$（$i = 1, \dots, p$），则 $\lim_{n \to \infty} \left(a_1^n + a_2^n + \cdots + a_p^n\right)^{\frac{1}{n}} = \max_{1 \leqslant i \leqslant p} \{a_i\}$。

    *证*：不妨设 $a_1 = \max_i a_i$，则 $a_1 \leqslant (a_1^n + \cdots + a_p^n)^{1/n} \leqslant a_1 \sqrt[n]{p}$，两端极限均为 $a_1$，由夹逼性得证。

### 数列极限的四则运算

!!! theorem math-env numbered "定理 2.2.5（四则运算）"
    设 $\lim_{n \to \infty} x_n = a$，$\lim_{n \to \infty} y_n = b$，则：

    1. $\lim_{n \to \infty} (\alpha x_n + \beta y_n) = \alpha a + \beta b$（$\alpha, \beta$ 为常数）；
    2. $\lim_{n \to \infty} (x_n y_n) = ab$；
    3. 当 $b \neq 0$ 时，$\lim_{n \to \infty} \frac{x_n}{y_n} = \frac{a}{b}$。

*证明要点*：由有界性取 $|x_n| \leqslant X$，由保号性在 $b \neq 0$ 时取 $|y_n| > \frac{|b|}{2}$（$n > N_0$），再利用

$$
|x_n y_n - ab| \leqslant |x_n||y_n - b| + |b||x_n - a|, \qquad \left|\frac{x_n}{y_n} - \frac{a}{b}\right| = \frac{|b(x_n - a) - a(y_n - b)|}{|y_n||b|}
$$

即得三式。

!!! remark math-env unnumbered "注"
    四则运算只适用于**有限个**数列，不能推广到项数随 $n$ 增长的和式。例如 $\sum_{k=1}^n \frac{1}{\sqrt{n^2 + k}}$ 各项均趋于 $0$，但由夹逼法 $\frac{n}{\sqrt{n^2 + n}} < \sum_{k=1}^n \frac{1}{\sqrt{n^2 + k}} < \frac{n}{\sqrt{n^2 + 1}}$ 可知其极限为 $1$。

!!! example math-env numbered "例 2.2.12（几何均值极限）"
    设 $a_n > 0$ 且 $\lim_{n \to \infty} a_n = a$，则 $\lim_{n \to \infty} \sqrt[n]{a_1 a_2 \cdots a_n} = a$。

    *证*：当 $a > 0$ 时，由平均值不等式 $\frac{a_1 + \cdots + a_n}{n} \geqslant \sqrt[n]{a_1 \cdots a_n} \geqslant \frac{n}{\frac{1}{a_1} + \cdots + \frac{1}{a_n}}$，结合例 2.2.6 与夹逼性即得；当 $a = 0$ 时，由 $0 < \sqrt[n]{a_1 \cdots a_n} \leqslant \frac{a_1 + \cdots + a_n}{n} \to 0$ 得证。

---

## 无穷大量

### 无穷大量的定义与性质

!!! definition math-env numbered "定义 2.3.1（无穷大量）"
    若对任意给定的 $G > 0$，存在正整数 $N$，使得当 $n > N$ 时恒有 $|x_n| > G$，则称数列 $\{x_n\}$ 是**无穷大量（infinity）**，记作 $\lim_{n \to \infty} x_n = \infty$。若从某项起各项恒正（或恒负），分别称为正无穷大量（记作 $+\infty$）或负无穷大量（记作 $-\infty$）。

!!! theorem math-env numbered "定理 2.3.1（无穷大量与无穷小量的关系）"
    设 $x_n \neq 0$，则 $\{x_n\}$ 是无穷大量当且仅当 $\left\{\frac{1}{x_n}\right\}$ 是无穷小量。

!!! theorem math-env numbered "定理 2.3.2"
    设 $\{x_n\}$ 是无穷大量。若存在 $N_0$ 与 $\delta > 0$ 使 $n > N_0$ 时 $|y_n| \geqslant \delta$，则 $\{x_n y_n\}$ 是无穷大量。

    **推论**：若 $\{x_n\}$ 是无穷大量且 $\lim_{n \to \infty} y_n = b \neq 0$，则 $\{x_n y_n\}$ 与 $\left\{\frac{x_n}{y_n}\right\}$ 均为无穷大量。

同号无穷大量之和仍为同号无穷大量，无穷大量与有界数列之和仍为无穷大量；但 $\infty - \infty$、$0 \cdot \infty$、$\frac{0}{0}$、$\frac{\infty}{\infty}$ 等称为**待定型（indeterminate forms）**，需具体分析。

### 单调数列与 Stolz 定理

!!! definition math-env numbered "定义 2.3.2（单调数列）"
    若对一切 $n$（或从某项起）满足 $x_n \leqslant x_{n+1}$（或 $x_n < x_{n+1}$），称 $\{x_n\}$ 为**单调增加数列**（或**严格单调增加数列**）；类似定义单调减少与严格单调减少数列。

!!! theorem math-env numbered "定理 2.3.3（Stolz 定理）"
    设 $\{y_n\}$ 是严格单调增加的正无穷大量，且

    $$
    \lim_{n \to \infty} \frac{x_n - x_{n-1}}{y_n - y_{n-1}} = a \qquad (a \text{ 可为有限数、}+\infty \text{ 或 } -\infty),
    $$

    则

    $$
    \lim_{n \to \infty} \frac{x_n}{y_n} = a.
    $$

*证明*：

1. 先设 $a = 0$。对任意 $\varepsilon > 0$，存在 $N_1$ 使 $y_{N_1} > 0$ 且对一切 $n > N_1$ 有 $|x_n - x_{n-1}| < \varepsilon(y_n - y_{n-1})$。累加得

    $$
    |x_n - x_{N_1}| \leqslant \sum_{k=N_1+1}^n |x_k - x_{k-1}| < \varepsilon(y_n - y_{N_1}),
    $$

    两边同除以 $y_n > 0$ 得 $\left|\frac{x_n}{y_n} - \frac{x_{N_1}}{y_n}\right| < \varepsilon\left(1 - \frac{y_{N_1}}{y_n}\right) < \varepsilon$。固定 $N_1$，因 $y_n \to +\infty$，存在 $N > N_1$ 使 $n > N$ 时 $\left|\frac{x_{N_1}}{y_n}\right| < \varepsilon$，于是 $\left|\frac{x_n}{y_n}\right| < 2\varepsilon$。
2. 当 $a$ 为非零有限数时，令 $x_n' = x_n - a y_n$，则 $\frac{x_n' - x_{n-1}'}{y_n - y_{n-1}} \to 0$，由第 1 步得 $\frac{x_n'}{y_n} \to 0$，即 $\frac{x_n}{y_n} \to a$。
3. 当 $a = +\infty$ 时，存在 $N$ 使 $n > N$ 时 $x_n - x_{n-1} > y_n - y_{n-1} > 0$，从而 $\{x_n\}$ 从某项起严格单调增加且为正无穷大量。对 $\left\{\frac{y_n}{x_n}\right\}$ 应用第 1 步得 $\frac{y_n}{x_n} \to 0$，且最终为正，故 $\frac{x_n}{y_n} \to +\infty$。$a = -\infty$ 情形同理。

!!! example math-env numbered "例 2.3.4（幂和极限）"
    对正整数 $k$，令 $x_n = 1^k + 2^k + \cdots + n^k$，$y_n = n^{k+1}$，由 Stolz 定理得

    $$
    \lim_{n \to \infty} \frac{1^k + 2^k + \cdots + n^k}{n^{k+1}} = \lim_{n \to \infty} \frac{n^k}{n^{k+1} - (n - 1)^{k+1}} = \frac{1}{k + 1}.
    $$

---

## 收敛准则

### 单调有界数列收敛定理

!!! theorem math-env numbered "定理 2.4.1（单调有界数列收敛定理）"
    单调有界数列必收敛。具体地，单调增加有上界的数列收敛于其上确界，单调减少有下界的数列收敛于其下确界。

*证明*：设 $\{x_n\}$ 单调增加且有上界，由确界存在定理存在 $\beta = \sup \{x_n\}$。对任意 $\varepsilon > 0$，存在 $n_0$ 使 $x_{n_0} > \beta - \varepsilon$。由单调性，对一切 $n > n_0$ 有 $\beta - \varepsilon < x_{n_0} \leqslant x_n \leqslant \beta$，即 $|x_n - \beta| < \varepsilon$，故 $\lim_{n \to \infty} x_n = \beta$。

!!! example math-env numbered "例 2.4.2（递推数列收敛与渐近阶）"
    设 $0 < x_1 < 1$，$x_{n+1} = x_n(1 - x_n)$。归纳得 $0 < x_n < 1$ 且 $x_{n+1} - x_n = -x_n^2 < 0$，故 $\{x_n\}$ 单调减少有下界，设其极限为 $a$，由 $a = a(1 - a)$ 解得 $a = 0$。进一步由 Stolz 定理：

    $$
    \lim_{n \to \infty} n x_n = \lim_{n \to \infty} \frac{n}{\frac{1}{x_n}} = \lim_{n \to \infty} \frac{1}{\frac{1}{x_{n+1}} - \frac{1}{x_n}} = \lim_{n \to \infty} \frac{x_{n+1} x_n}{x_n - x_{n+1}} = \lim_{n \to \infty} \frac{x_n^2(1 - x_n)}{x_n^2} = 1.
    $$

### $\pi$、$\mathrm{e}$ 与调和级数相关极限

利用单调有界定理可严格导出以下经典极限：

1. **圆周率 $\pi$（例 2.4.5）**：单位圆内接正 $n$ 边形半周长 $L_n = n \sin \frac{180^\circ}{n}$ 满足单调递增（令 $t = \frac{180^\circ}{n(n+1)}$，当 $n \geqslant 3$ 时由 $\tan nt \geqslant n \tan t$ 推出 $\sin(n+1)t \leqslant \frac{n+1}{n}\sin nt$）且有上界 $8$，故收敛，定义其极限为 $\pi$。在弧度制下即有 $\lim_{n \to \infty} \frac{\sin(\pi/n)}{\pi/n} = 1$。
2. **自然常数 $\mathrm{e}$（例 2.4.6）**：记 $x_n = \left(1 + \frac{1}{n}\right)^n$，$y_n = \left(1 + \frac{1}{n}\right)^{n+1}$。由平均值不等式：

    $$
    x_n = \left(1 + \frac{1}{n}\right)^n \cdot 1 \leqslant \left[\frac{n\left(1 + \frac{1}{n}\right) + 1}{n + 1}\right]^{n+1} = x_{n+1},
    $$

    $$
    \frac{1}{y_n} = \left(\frac{n}{n+1}\right)^{n+1} \cdot 1 \leqslant \left[\frac{(n+1)\frac{n}{n+1} + 1}{n + 2}\right]^{n+2} = \frac{1}{y_{n+1}},
    $$

    故 $\{x_n\} \uparrow$、$\{y_n\} \downarrow$ 且 $2 = x_1 \leqslant x_n < y_n \leqslant y_1 = 4$，由 $y_n = x_n\left(1 + \frac{1}{n}\right)$ 知两者有相同极限，记作 $\mathrm{e}$：

    $$
    \lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n = \lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^{n+1} = \mathrm{e}.
    $$

3. **$p$-调和部分和（例 2.4.7）**：$a_n = \sum_{k=1}^n \frac{1}{k^p}$（$p > 0$）。当 $p > 1$ 时按 $2^k$ 分组放缩得 $a_n < \frac{1}{1 - 2^{1-p}}$，收敛；当 $0 < p \leqslant 1$ 时按 $2^k$ 分组得 $a_{2^n} \geqslant 1 + \frac{n}{2}$，为正无穷大量。
4. **Euler 常数与 $\ln 2$（例 2.4.8–2.4.10）**：由 $\left(1 + \frac{1}{n}\right)^n < \mathrm{e} < \left(1 + \frac{1}{n}\right)^{n+1}$ 取对数得 $\frac{1}{n+1} < \ln\frac{n+1}{n} < \frac{1}{n}$，由此可证 $b_n = \sum_{k=1}^n \frac{1}{k} - \ln n$ 单调减少且恒正，其极限 $\gamma \approx 0.5772156649$ 称为 **Euler 常数**。利用 $b_{2n} - b_n \to 0$ 可直接推出：

    $$
    \lim_{n \to \infty} \sum_{k=1}^n \frac{1}{n + k} = \ln 2, \qquad \lim_{n \to \infty} \sum_{k=1}^n \frac{(-1)^{k+1}}{k} = \ln 2.
    $$

### 闭区间套定理与实数集的不可列性

!!! definition math-env numbered "定义 2.4.1（闭区间套）"
    若闭区间列 $\{[a_n, b_n]\}$ 满足：

    1. $[a_{n+1}, b_{n+1}] \subset [a_n, b_n]$（$n = 1, 2, \dots$）；
    2. $\lim_{n \to \infty} (b_n - a_n) = 0$，

    则称 $\{[a_n, b_n]\}$ 为一个**闭区间套（nested closed intervals）**。

!!! theorem math-env numbered "定理 2.4.2（闭区间套定理）"
    若 $\{[a_n, b_n]\}$ 是闭区间套，则存在唯一的实数 $\xi$ 属于一切 $[a_n, b_n]$，且 $\xi = \lim_{n \to \infty} a_n = \lim_{n \to \infty} b_n$。

*证明*：$\{a_n\}$ 单调增且有上界 $b_1$，故收敛于 $\xi = \sup \{a_n\}$；由 $b_n = (b_n - a_n) + a_n$ 得 $\lim_{n \to \infty} b_n = \xi = \inf \{b_n\}$，于是对一切 $n$ 有 $a_n \leqslant \xi \leqslant b_n$。若 $\xi'$ 也满足 $a_n \leqslant \xi' \leqslant b_n$，由夹逼性即得 $\xi' = \xi$。

!!! remark math-env unnumbered "注"
    定理中的闭区间不能改为开区间，例如 $\{(0, \frac{1}{n})\}$ 满足嵌套与长度趋于 $0$，但交集为空集。

!!! theorem math-env numbered "定理 2.4.3（实数集不可列）"
    实数集 $\mathbb{R}$ 是不可列集。

*证明*：反设 $\mathbb{R} = \{x_1, x_2, \dots, x_n, \dots\}$。取闭区间 $[a_1, b_1]$ 使 $x_1 \notin [a_1, b_1]$；将 $[a_1, b_1]$ 三等分，至少有一个子闭区间不含 $x_2$，记为 $[a_2, b_2]$。归纳地，将 $[a_n, b_n]$ 三等分并取不含 $x_{n+1}$ 的子闭区间为 $[a_{n+1}, b_{n+1}]$。所得闭区间套 $\{[a_n, b_n]\}$ 满足 $x_n \notin [a_n, b_n]$，但由闭区间套定理存在 $\xi \in \bigcap_{n=1}^{\infty} [a_n, b_n]$，故 $\xi \neq x_n$（$\forall n$），矛盾。

### 子列与 Bolzano-Weierstrass 定理

!!! definition math-env numbered "定义 2.4.2（子列）"
    设 $n_1 < n_2 < \cdots < n_k < \cdots$ 是严格递增的正整数列，称 $x_{n_1}, x_{n_2}, \dots, x_{n_k}, \dots$ 为数列 $\{x_n\}$ 的**子列（subsequence）**，记作 $\{x_{n_k}\}$。注意恒有 $n_k \geqslant k$。

!!! theorem math-env numbered "定理 2.4.4"
    若 $\lim_{n \to \infty} x_n = a$，则其任意子列 $\{x_{n_k}\}$ 亦收敛于 $a$。

    **推论**：若数列存在两个收敛于不同极限的子列，则原数列发散。

!!! theorem math-env numbered "定理 2.4.5（Bolzano-Weierstrass 定理）"
    有界数列必有收敛子列。

*证明*：设 $a_1 \leqslant x_n \leqslant b_1$（$\forall n$）。将 $[a_1, b_1]$ 二等分，必有至少一半包含 $\{x_n\}$ 的无穷多项，记为 $[a_2, b_2]$；不断二分得闭区间套 $\{[a_k, b_k]\}$，其中每个区间都含 $\{x_n\}$ 的无穷多项。由闭区间套定理，存在唯一 $\xi = \lim_{k \to \infty} a_k = \lim_{k \to \infty} b_k$。依次在 $[a_k, b_k]$ 中选取严格递增下标的项 $x_{n_k}$（$n_1 < n_2 < \cdots$），则 $a_k \leqslant x_{n_k} \leqslant b_k$，由夹逼性得 $\lim_{k \to \infty} x_{n_k} = \xi$。

!!! theorem math-env numbered "定理 2.4.6"
    无界数列必存在子列 $\{x_{n_k}\}$ 满足 $\lim_{k \to \infty} x_{n_k} = \infty$。

### Cauchy 收敛原理与实数系基本定理的等价性

!!! definition math-env numbered "定义 2.4.3（基本数列 / Cauchy 列）"
    若对任意 $\varepsilon > 0$，存在正整数 $N$，使得对任意 $n, m > N$ 恒有

    $$
    |x_n - x_m| < \varepsilon,
    $$

    则称 $\{x_n\}$ 为**基本数列（Cauchy sequence）**。

!!! theorem math-env numbered "定理 2.4.7（Cauchy 收敛原理 / 实数系完备性定理）"
    数列 $\{x_n\}$ 收敛的充分必要条件是 $\{x_n\}$ 为基本数列。

*证明*：

- **必要性**：若 $\lim_{n \to \infty} x_n = a$，对任意 $\varepsilon > 0$ 存在 $N$ 使 $n, m > N$ 时 $|x_n - a| < \frac{\varepsilon}{2}$、$|x_m - a| < \frac{\varepsilon}{2}$，故 $|x_n - x_m| \leqslant |x_n - a| + |x_m - a| < \varepsilon$。
- **充分性**：先证基本数列有界：取 $\varepsilon = 1$ 得 $N_0$ 使 $n > N_0$ 时 $|x_n - x_{N_0 + 1}| < 1$，故 $|x_n| \leqslant \max\{|x_1|, \dots, |x_{N_0}|, |x_{N_0+1}| + 1\}$。由 Bolzano-Weierstrass 定理，存在收敛子列 $\lim_{k \to \infty} x_{n_k} = \xi$。对任意 $\varepsilon > 0$，存在 $N$ 使 $n, m > N$ 时 $|x_n - x_m| < \frac{\varepsilon}{2}$；取 $m = n_k > N$ 并令 $k \to \infty$，得 $|x_n - \xi| \leqslant \frac{\varepsilon}{2} < \varepsilon$（$\forall n > N$），即 $\lim_{n \to \infty} x_n = \xi$。

!!! example math-env numbered "例 2.4.14（压缩数列必收敛）"
    若数列 $\{x_n\}$ 满足 $|x_{n+1} - x_n| \leqslant k|x_n - x_{n-1}|$（$0 < k < 1,\ n \geqslant 2$），则 $\{x_n\}$ 收敛。

    *证*：递推得 $|x_{n+1} - x_n| \leqslant k^{n-1}|x_2 - x_1|$。对 $m > n$，由三角不等式

    $$
    |x_m - x_n| \leqslant \sum_{j=n}^{m-1} |x_{j+1} - x_j| \leqslant \frac{k^{n-1}}{1 - k}|x_2 - x_1| \to 0 \quad (n \to \infty),
    $$

    故 $\{x_n\}$ 为基本数列，由 Cauchy 收敛原理知其收敛。

!!! theorem math-env numbered "定理 2.4.8（实数系基本定理的等价性）"
    确界存在定理、单调有界数列收敛定理、闭区间套定理、Bolzano-Weierstrass 定理与 Cauchy 收敛原理五个命题两两等价。

*证明闭环*：前文已依次证得

$$
\text{确界存在定理} \Rightarrow \text{单调有界定理} \Rightarrow \text{闭区间套定理} \Rightarrow \text{Bolzano-Weierstrass 定理} \Rightarrow \text{Cauchy 收敛原理}.
$$

只需补证 $\text{Cauchy 收敛原理} \Rightarrow \text{闭区间套定理} \Rightarrow \text{确界存在定理}$：

1. **Cauchy 收敛原理 $\Rightarrow$ 闭区间套定理**：对闭区间套 $\{[a_n, b_n]\}$ 与 $m > n$，有 $0 \leqslant a_m - a_n \leqslant b_n - a_n \to 0$，故 $\{a_n\}$ 是基本数列而收敛于 $\xi$，进而 $\lim_{n \to \infty} b_n = \xi$，且 $\xi$ 为唯一公共点。
2. **闭区间套定理 $\Rightarrow$ 确界存在定理**：设非空数集 $S$ 有上界，记 $T$ 为 $S$ 的上界全体。取 $a_1 \notin T$，$b_1 \in T$（$a_1 < b_1$），反复二分中点 $c_n = \frac{a_n + b_n}{2}$：若 $c_n \in T$ 则取 $[a_n, c_n]$，若 $c_n \notin T$ 则取 $[c_n, b_n]$。所得闭区间套 $\{[a_n, b_n]\}$ 满足 $a_n \notin T$、$b_n \in T$，其唯一公共点 $\xi = \lim_{n \to \infty} a_n = \lim_{n \to \infty} b_n$ 必满足 $\xi \in T$（否则存在 $x \in S$ 使 $\xi < x$，于是 $n$ 充分大时 $b_n < x$，与 $b_n \in T$ 矛盾）且为 $T$ 的最小数（若存在 $\eta \in T$ 使 $\eta < \xi$，则 $n$ 充分大时 $\eta < a_n$，由 $a_n \notin T$ 存在 $y \in S$ 使 $\eta < a_n < y$，矛盾）。因此 $\xi = \sup S$。

---

## 参考资料

1. 陈纪修、於崇华、金路，《数学分析》（第三版，上册），高等教育出版社，2019：第二章（第 21–59 页）。
