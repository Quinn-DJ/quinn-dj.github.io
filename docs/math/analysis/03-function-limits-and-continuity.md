---
title: 函数极限与连续函数
up: 02-sequence-limits.md
tags:
  - 数学分析
  - 函数极限
  - 连续性
  - 一致连续
---

# 第三章：函数极限与连续函数

!!! note math-env unnumbered "记号约定"
    若没有特别说明，本章采用以下记号：

    - $O(x_0, \delta) \setminus \{x_0\} = \{x \mid 0 < |x - x_0| < \delta\}$ 表示点 $x_0$ 的去心 $\delta$-邻域。
    - $f(x_0-) = \lim_{x \to x_0^-} f(x)$ 与 $f(x_0+) = \lim_{x \to x_0^+} f(x)$ 分别表示 $f$ 在 $x_0$ 处的左极限与右极限。
    - $o(\cdot)$、$O(\cdot)$、$\sim$ 分别表示高阶无穷小、有界比值与等价量，均相对于明确给出的极限过程。

---

## 函数极限

### 函数极限的定义与单侧极限

!!! definition math-env numbered "定义 3.1.1（函数极限）"
    设函数 $f(x)$ 在点 $x_0$ 的某个去心邻域 $O(x_0, \rho) \setminus \{x_0\}$ 内有定义，$A \in \mathbb{R}$。若

    $$
    \forall \varepsilon > 0,\ \exists \delta > 0,\ \forall x\ (0 < |x - x_0| < \delta):\ |f(x) - A| < \varepsilon,
    $$

    则称 $A$ 是 $f(x)$ 在 $x_0$ 处的极限，记作 $\lim_{x \to x_0} f(x) = A$ 或 $f(x) \to A\ (x \to x_0)$。

函数在 $x_0$ 处的极限与 $f$ 在 $x_0$ 点本身是否有定义或取何值无关。

!!! definition math-env numbered "定义 3.1.2（单侧极限）"
    - 设 $f$ 在 $(x_0 - \rho, x_0)$ 有定义。若 $\forall \varepsilon > 0, \exists \delta > 0, \forall x\ (-\delta < x - x_0 < 0)$ 有 $|f(x) - B| < \varepsilon$，称 $B$ 为左极限，记作 $\lim_{x \to x_0^-} f(x) = f(x_0-) = B$。
    - 设 $f$ 在 $(x_0, x_0 + \rho)$ 有定义。若 $\forall \varepsilon > 0, \exists \delta > 0, \forall x\ (0 < x - x_0 < \delta)$ 有 $|f(x) - C| < \varepsilon$，称 $C$ 为右极限，记作 $\lim_{x \to x_0^+} f(x) = f(x_0+) = C$。

充要条件：

$$
\lim_{x \to x_0} f(x) = A \iff \lim_{x \to x_0^-} f(x) = \lim_{x \to x_0^+} f(x) = A.
$$

**函数极限定义的扩充**：自变量过程（6 种）与函数值趋向（4 种）可按如下两表自由组合构成 24 种极限定义：

| 自变量过程 | $\exists / \forall$ 刻画 | 函数值趋向 | $\forall / \text{不等式}$ 刻画 |
|------------|---------------------------|------------|-------------------------------|
| $x \to x_0$ | $\exists \delta > 0,\ 0 < \lvert x - x_0 \rvert < \delta$ | $f(x) \to A$ | $\forall \varepsilon > 0:\ \lvert f(x) - A \rvert < \varepsilon$ |
| $x \to x_0^+$ | $\exists \delta > 0,\ 0 < x - x_0 < \delta$ | $f(x) \to \infty$ | $\forall G > 0:\ \lvert f(x) \rvert > G$ |
| $x \to x_0^-$ | $\exists \delta > 0,\ -\delta < x - x_0 < 0$ | $f(x) \to +\infty$ | $\forall G > 0:\ f(x) > G$ |
| $x \to \infty$ | $\exists X > 0,\ \lvert x \rvert > X$ | $f(x) \to -\infty$ | $\forall G > 0:\ f(x) < -G$ |
| $x \to +\infty$ | $\exists X > 0,\ x > X$ | | |
| $x \to -\infty$ | $\exists X > 0,\ x < -X$ | | |

### 函数极限的性质与四则运算

!!! theorem math-env numbered "定理 3.1.1（唯一性）"
    若 $\lim_{x \to x_0} f(x)$ 存在，则极限唯一。

!!! theorem math-env numbered "定理 3.1.2（局部保序性及其推论）"
    设 $\lim_{x \to x_0} f(x) = A$，$\lim_{x \to x_0} g(x) = B$。

    1. **局部保序性**：若 $A > B$，则存在 $\delta > 0$，当 $0 < |x - x_0| < \delta$ 时恒有 $f(x) > g(x)$。
    2. **推论 1（局部保号性）**：若 $A \neq 0$，则存在 $\delta > 0$，当 $0 < |x - x_0| < \delta$ 时有 $|f(x)| > \frac{|A|}{2}$。
    3. **推论 2**：若存在 $r > 0$ 使 $0 < |x - x_0| < r$ 时 $g(x) \leqslant f(x)$，则 $B \leqslant A$（即使条件为严格不等号，结论也只能保非严格不等号）。
    4. **推论 3（局部有界性）**：若 $\lim_{x \to x_0} f(x) = A$，则存在 $\delta > 0$ 使 $f(x)$ 在 $O(x_0, \delta) \setminus \{x_0\}$ 上有界。

!!! theorem math-env numbered "定理 3.1.3（夹逼性）"
    若存在 $r > 0$ 使 $0 < |x - x_0| < r$ 时恒有 $g(x) \leqslant f(x) \leqslant h(x)$，且 $\lim_{x \to x_0} g(x) = \lim_{x \to x_0} h(x) = A$，则 $\lim_{x \to x_0} f(x) = A$。

两个重要极限（均由夹逼性证得）：

1. **第一重要极限（例 3.1.4）**：由 $0 < |x| < \frac{\pi}{2}$ 时 $\cos x < \frac{\sin x}{x} < 1$ 及 $|\cos x - 1| = 2\sin^2\frac{x}{2} \leqslant \frac{x^2}{2}$ 得

    $$
    \lim_{x \to 0} \frac{\sin x}{x} = 1.
    $$

2. **第二重要极限（例 3.1.13）**：对 $x \geqslant 1$ 由 $\left(1 + \frac{1}{[x]+1}\right)^{[x]} < \left(1 + \frac{1}{x}\right)^x < \left(1 + \frac{1}{[x]}\right)^{[x]+1}$ 得 $x \to +\infty$ 极限为 $\mathrm{e}$；对 $x \to -\infty$ 令 $y = -x \to +\infty$ 得 $\left(1 - \frac{1}{y}\right)^{-y} = \left(1 + \frac{1}{y-1}\right)^y \to \mathrm{e}$，故

    $$
    \lim_{x \to \infty} \left(1 + \frac{1}{x}\right)^x = \mathrm{e}, \qquad \lim_{x \to 0} (1 + x)^{\frac{1}{x}} = \mathrm{e}.
    $$

!!! theorem math-env numbered "定理 3.1.4（函数极限的四则运算）"
    设 $\lim_{x \to x_0} f(x) = A$，$\lim_{x \to x_0} g(x) = B$，则：

    1. $\lim_{x \to x_0} (\alpha f(x) + \beta g(x)) = \alpha A + \beta B$（$\alpha, \beta$ 为常数）；
    2. $\lim_{x \to x_0} f(x)g(x) = AB$；
    3. 当 $B \neq 0$ 时，$\lim_{x \to x_0} \frac{f(x)}{g(x)} = \frac{A}{B}$。

### Heine 定理与函数极限的 Cauchy 收敛原理

!!! theorem math-env numbered "定理 3.1.5（Heine 定理 / 归结原则）"
    $\lim_{x \to x_0} f(x) = A$ 的充分必要条件是：对任意满足 $x_n \neq x_0$ 且 $\lim_{n \to \infty} x_n = x_0$ 的数列 $\{x_n\}$，恒有 $\lim_{n \to \infty} f(x_n) = A$。

    **等价表述（定理 3.1.5'）**：$\lim_{x \to x_0} f(x)$ 存在且有限，当且仅当对任意满足 $x_n \neq x_0$ 且 $\lim_{n \to \infty} x_n = x_0$ 的数列 $\{x_n\}$，数列 $\{f(x_n)\}$ 收敛。

*证明要点*：必要性直接由定义复合得到；充分性用反证法，若极限不为 $A$，则存在 $\varepsilon_0 > 0$，对每个 $\delta_k = \frac{1}{k}$ 可取 $0 < |x_k - x_0| < \frac{1}{k}$ 使 $|f(x_k) - A| \geqslant \varepsilon_0$，则 $x_k \to x_0$ 但 $f(x_k) \not\to A$，矛盾。

Heine 定理常用于证明极限不存在（例如 $f(x) = \sin\frac{1}{x}$ 在 $x = 0$ 处取 $x_n^{(1)} = \frac{1}{n\pi}$ 与 $x_n^{(2)} = \frac{1}{2n\pi + \pi/2}$，函数值分别趋于 $0$ 和 $1$）。

!!! theorem math-env numbered "定理 3.1.6（函数极限的 Cauchy 收敛原理）"
    以 $x \to +\infty$ 为例：$\lim_{x \to +\infty} f(x)$ 存在且有限的充分必要条件是

    $$
    \forall \varepsilon > 0,\ \exists X > 0,\ \forall x', x'' > X:\ |f(x') - f(x'')| < \varepsilon.
    $$

    其余极限过程（$x \to x_0, x_0^+, x_0^-, -\infty$）均有类似表述。

*证明*：必要性由三角不等式直接得；充分性对任意 $x_n \to +\infty$ 推出 $\{f(x_n)\}$ 为基本数列从而收敛，再由 Heine 定理即得 $\lim_{x \to +\infty} f(x)$ 存在且有限。

---

## 连续函数

### 连续性的定义与运算

!!! definition math-env numbered "定义 3.2.1–3.2.4（点连续、单侧连续与区间连续）"
    - 设 $f$ 在 $x_0$ 的某邻域内有定义。若 $\lim_{x \to x_0} f(x) = f(x_0)$，即

        $$
        \forall \varepsilon > 0,\ \exists \delta > 0,\ \forall x\ (|x - x_0| < \delta):\ |f(x) - f(x_0)| < \varepsilon,
        $$

        称 $f$ 在 $x_0$ **连续（continuous）**。
    - 若 $f(x_0-) = f(x_0)$ 称在 $x_0$ **左连续**；若 $f(x_0+) = f(x_0)$ 称在 $x_0$ **右连续**。
    - 若 $f$ 在 $(a, b)$ 每一点连续，称 $f$ 在 $(a, b)$ 连续；若还在 $a$ 右连续、在 $b$ 左连续，称 $f$ 在 $[a, b]$ 连续。

**连续函数的四则运算**：在 $x_0$ 处连续的函数经有限次线性组合、乘积与非零分母商运算后，仍在 $x_0$ 连续。由此直接推出多项式在 $\mathbb{R}$ 上连续，有理函数及三角函数在其定义域上连续。

### 不连续点类型

函数 $f$ 在 $x_0$ 连续要求 $f(x_0)$ 有定义且 $f(x_0-) = f(x_0+) = f(x_0)$。不满足时称 $x_0$ 为不连续点（间断点），按陈纪修教材分为三类：

| 类型 | 特征 | 典型例子 |
|------|------|----------|
| 第一类不连续点（跳跃点） | $f(x_0-)$ 与 $f(x_0+)$ 均存在但不相等，差值 $f(x_0+) - f(x_0-)$ 称为跃度 | $\operatorname{sgn} x$ 在 $x = 0$（跃度为 $2$） |
| 第二类不连续点 | $f(x_0-)$ 与 $f(x_0+)$ 至少有一个不存在 | $\mathrm{e}^{1/x}$、$\sin\frac{1}{x}$ 在 $x = 0$ |
| 第三类不连续点（可去间断点） | $f(x_0-) = f(x_0+)$ 存在有限，但不等于 $f(x_0)$ 或 $f(x_0)$ 无定义 | $x\sin\frac{1}{x}$ 在 $x = 0$；Riemann 函数在一切有理点 |

!!! example math-env numbered "例 3.2.7（Riemann 函数）"
    定义在 $\mathbb{R}$ 上的 Riemann 函数

    $$
    R(x) = \begin{cases}
    \frac{1}{p}, & x = \frac{q}{p}\ (p \in \mathbb{N}^+,\ q \in \mathbb{Z} \setminus \{0\},\ p, q \text{ 互素}), \\
    1, & x = 0, \\
    0, & x \in \mathbb{R} \setminus \mathbb{Q}
    \end{cases}
    $$

    在任意点 $x_0 \in \mathbb{R}$ 均有 $\lim_{x \to x_0} R(x) = 0$。因此 $R(x)$ 在一切无理点连续，在一切有理点有第三类不连续点。

    *证*：由周期 $1$ 只需考察 $[0, 1]$。对任意 $\varepsilon > 0$，令 $k = \left[\frac{1}{\varepsilon}\right]$，$[0, 1]$ 中分母不超过 $k$ 的有理点仅有限个，记为 $r_1, \dots, r_n$。取 $\delta = \min_{r_i \neq x_0} |r_i - x_0| > 0$，则当 $0 < |x - x_0| < \delta$ 时，$R(x)$ 要么为 $0$，要么分母大于 $k$ 从而 $R(x) \leqslant \frac{1}{k + 1} < \varepsilon$。

!!! example math-env numbered "例 3.2.8（单调函数的间断点）"
    开区间 $(a, b)$ 上单调函数在任意点 $x_0 \in (a, b)$ 的左、右极限均存在（单调递增时 $f(x_0-) = \sup_{x \in (a, x_0)} f(x)$，$f(x_0+) = \inf_{x \in (x_0, b)} f(x)$），故单调函数的不连续点必为第一类不连续点（跳跃点）。

### 反函数与复合函数的连续性

!!! theorem math-env numbered "定理 3.2.1–3.2.2（反函数存在性与连续性定理）"
    1. 若 $y = f(x)$ 在 $D_f$ 上严格单调增加（或减少），则其反函数 $x = f^{-1}(y)$ 在 $R_f$ 上存在且同样严格单调增加（或减少）。
    2. 若 $y = f(x)$ 在闭区间 $[a, b]$ 上连续且严格单调增加，$f(a) = \alpha$，$f(b) = \beta$，则 $f([a, b]) = [\alpha, \beta]$，且反函数 $x = f^{-1}(y)$ 在 $[\alpha, \beta]$ 上连续并严格单调增加。

*证明要点（定理 3.2.2）*：对任意 $\gamma \in (\alpha, \beta)$，令 $S = \{x \in [a, b] \mid f(x) < \gamma\}$，$x_0 = \sup S \in (a, b)$，由单调性与连续性得 $f(x_0-) \leqslant \gamma \leqslant f(x_0+)$ 且 $f(x_0-) = f(x_0+) = f(x_0)$，故 $f(x_0) = \gamma$，即 $R_f = [\alpha, \beta]$。连续性：对 $y_0 = f(x_0) \in (\alpha, \beta)$ 与 $\varepsilon > 0$，取 $\delta = \min\{y_0 - f(x_0 - \varepsilon), f(x_0 + \varepsilon) - y_0\} > 0$，则 $|y - y_0| < \delta \Rightarrow |f^{-1}(y) - x_0| < \varepsilon$。

!!! theorem math-env numbered "定理 3.2.3（复合函数的连续性）"
    若 $u = g(x)$ 在 $x_0$ 连续且 $g(x_0) = u_0$，$y = f(u)$ 在 $u_0$ 连续，则复合函数 $y = (f \circ g)(x)$ 在 $x_0$ 连续。

!!! remark math-env unnumbered "注（复合极限的反例）"
    若外层函数 $f$ 在 $u_0$ 不连续，即使 $\lim_{x \to x_0} g(x) = u_0$ 且 $\lim_{u \to u_0} f(u) = A$，也不能保证 $\lim_{x \to x_0} f(g(x)) = A$。反例：$g(x) = x\sin\frac{1}{x}$，$f(u) = 0$（$u = 0$）且 $f(u) = 1$（$u \neq 0$），在 $x = 0$ 处 $f(g(x))$ 在 $0$ 与 $1$ 间无限振荡，无极限。

!!! theorem math-env numbered "定理 3.2.4（初等函数的连续性）"
    一切初等函数在其定义区间上均连续。

---

## 无穷小量与无穷大量的阶

### 阶的比较与记号

设 $x \to x_0$（可扩充为 $x_0^\pm, \infty, \pm\infty$）时 $u(x), v(x)$ 同为无穷小量或同为无穷大量：

| 关系 | 条件 | 记号 | 说明 |
|------|------|------|------|
| 高阶无穷小 | $\lim \frac{u(x)}{v(x)} = 0$ | $u(x) = o(v(x))$ | $u$ 比 $v$ 趋于 $0$ 更快；$u = o(1)$ 表示无穷小量 |
| 高阶无穷大 | $\lim \frac{u(x)}{v(x)} = \infty$ | 无 $o$ 记号 | $u$ 比 $v$ 趋于 $\infty$ 更快 |
| 有界比值 | 去心邻域内 $\left\lvert\frac{u(x)}{v(x)}\right\rvert \leqslant A$ | $u(x) = O(v(x))$ | $u = O(1)$ 表示局部有界 |
| 同阶 | 去心邻域内 $a \leqslant \left\lvert\frac{u(x)}{v(x)}\right\rvert \leqslant A$（$a, A > 0$） | | 特别地，$\lim \frac{u}{v} = c \neq 0$ 时必同阶 |
| 等价量 | $\lim \frac{u(x)}{v(x)} = 1$ | $u(x) \sim v(x)$ | 对无穷小量等价于 $u(x) = v(x) + o(v(x))$ |

基本阶的增长排序（$x \to +\infty$ 时从低阶到高阶）：

$$
\ln^k x \quad \ll \quad x^\alpha \quad \ll \quad a^x\ (a > 1) \quad \ll \quad [x]! \quad \ll \quad x^x.
$$

### 等价量代换

常用等价无穷小（$x \to 0$）：

$$
\sin x \sim x, \qquad \tan x \sim x, \qquad 1 - \cos x \sim \frac{1}{2}x^2, \qquad \tan x - \sin x \sim \frac{1}{2}x^3,
$$

$$
\ln(1 + x) \sim x, \qquad \mathrm{e}^x - 1 \sim x, \qquad (1 + x)^\alpha - 1 \sim \alpha x.
$$

!!! theorem math-env numbered "定理 3.3.1（等价量代换定理）"
    若 $v(x) \sim w(x)$（$x \to x_0$），则：

    1. 当 $\lim_{x \to x_0} u(x)w(x) = A$ 时，$\lim_{x \to x_0} u(x)v(x) = A$；
    2. 当 $\lim_{x \to x_0} \frac{u(x)}{w(x)} = A$ 时，$\lim_{x \to x_0} \frac{u(x)}{v(x)} = A$。

!!! remark math-env unnumbered "注（加减法中不可盲目代换）"
    乘除法因子可直接做等价代换，但加减法中若主部相消则必须保留高阶无穷小余项或展开至更高阶。例如计算 $\lim_{x \to 0} \frac{\tan x - \sin x}{x^3}$ 时，不能直接代换 $\tan x \sim x, \sin x \sim x$ 得 $0$；正确结果是 $\frac{1}{2}$。

---

## 闭区间上的连续函数

### 有界性、最值、零点与介值定理

!!! theorem math-env numbered "定理 3.4.1（有界性定理）"
    若 $f(x)$ 在闭区间 $[a, b]$ 上连续，则 $f(x)$ 在 $[a, b]$ 上有界。

*证明*：反设无界，不断二分 $[a, b]$ 选取无界子区间得闭区间套 $\{[a_n, b_n]\}$，设其唯一公共点为 $\xi \in [a, b]$。由 $f$ 在 $\xi$ 连续，存在 $\delta > 0$ 使 $f$ 在 $O(\xi, \delta) \cap [a, b]$ 上有界；但 $n$ 充分大时 $[a_n, b_n] \subset O(\xi, \delta) \cap [a, b]$，与无界矛盾。

!!! theorem math-env numbered "定理 3.4.2（最值定理）"
    若 $f(x)$ 在闭区间 $[a, b]$ 上连续，则它在 $[a, b]$ 上必取到最大值与最小值，即存在 $\xi, \eta \in [a, b]$ 使对一切 $x \in [a, b]$ 有 $f(\xi) \leqslant f(x) \leqslant f(\eta)$。

*证明*：由定理 3.4.1，值域 $R_f$ 有界，记 $\alpha = \inf R_f$。对每个 $n \in \mathbb{N}^+$ 取 $x_n \in [a, b]$ 使 $\alpha \leqslant f(x_n) < \alpha + \frac{1}{n}$。由 Bolzano-Weierstrass 定理取收敛子列 $x_{n_k} \to \xi \in [a, b]$，由连续性与夹逼性得 $f(\xi) = \alpha$。最大值同理。

!!! theorem math-env numbered "定理 3.4.3（零点存在定理）"
    若 $f(x)$ 在闭区间 $[a, b]$ 上连续，且 $f(a)f(b) < 0$，则至少存在一点 $\xi \in (a, b)$ 使 $f(\xi) = 0$。

*证明*：不妨设 $f(a) < 0 < f(b)$。令 $V = \{x \in [a, b] \mid f(x) < 0\}$，非空有界，记 $\xi = \sup V$。由端点的局部保号性知 $\xi \in (a, b)$。取 $x_n \in V$ 使 $x_n \to \xi$，由连续性得 $f(\xi) \leqslant 0$；若 $f(\xi) < 0$，则 $\xi$ 的某邻域内 $f(x) < 0$，与 $\xi = \sup V$ 矛盾，故 $f(\xi) = 0$。

!!! example math-env numbered "例 3.4.2（闭区间连续映射的不动点）"
    若 $f$ 在 $[a, b]$ 连续且 $f([a, b]) \subset [a, b]$，则存在 $\xi \in [a, b]$ 使 $f(\xi) = \xi$。

    *证*：令 $g(x) = f(x) - x$，则 $g(a) \geqslant 0 \geqslant g(b)$，由零点存在定理即得。开区间不成立（如 $f(x) = \frac{x}{2}$ 在 $(0, 1)$ 上无不动点）。

!!! theorem math-env numbered "定理 3.4.4（中间值定理 / 介值定理）"
    若 $f(x)$ 在闭区间 $[a, b]$ 上连续，则它必取到最小值 $m$ 与最大值 $M$ 之间的任意值；其推论为值域 $R_f = [m, M]$。

*证明*：取 $f(\xi) = m, f(\eta) = M$，对任意 $C \in (m, M)$ 对辅助函数 $\varphi(x) = f(x) - C$ 在 $\xi, \eta$ 构成的闭区间上用零点存在定理即得。

### 一致连续与 Cantor 定理

!!! definition math-env numbered "定义 3.4.1（一致连续）"
    设 $f(x)$ 定义在区间 $X$ 上。若

    $$
    \forall \varepsilon > 0,\ \exists \delta > 0,\ \forall x', x'' \in X\ (|x' - x''| < \delta):\ |f(x') - f(x'')| < \varepsilon,
    $$

    则称 $f(x)$ 在区间 $X$ 上**一致连续（uniformly continuous）**。

一致连续蕴含逐点连续，反之不成立（$\delta$ 在逐点连续中可依赖点 $x_0$，一致连续要求 $\delta$ 仅依赖 $\varepsilon$）。

!!! theorem math-env numbered "定理 3.4.5（一致连续的数列刻画）"
    $f(x)$ 在区间 $X$ 上一致连续，当且仅当对 $X$ 中任意两个数列 $\{x_n'\}, \{x_n''\}$，只要 $\lim_{n \to \infty} (x_n' - x_n'') = 0$，必有 $\lim_{n \to \infty} (f(x_n') - f(x_n'')) = 0$。

典型反例（由定理 3.4.5 立得）：

- $f(x) = \frac{1}{x}$ 在 $(0, 1)$ 连续但非一致连续：取 $x_n' = \frac{1}{2n}, x_n'' = \frac{1}{n}$，差趋于 $0$ 但函数值差为 $n \to \infty$。
- $f(x) = x^2$ 在 $[0, +\infty)$ 连续但非一致连续：取 $x_n' = \sqrt{n + 1}, x_n'' = \sqrt{n}$，差趋于 $0$ 但函数值差恒为 $1$。

!!! theorem math-env numbered "定理 3.4.6（Cantor 定理）"
    若函数 $f(x)$ 在闭区间 $[a, b]$ 上连续，则它在 $[a, b]$ 上一致连续。

*证明*：反设不一致连续，则存在 $\varepsilon_0 > 0$ 及点列 $\{x_n'\}, \{x_n''\} \subset [a, b]$ 使 $|x_n' - x_n''| < \frac{1}{n}$ 且 $|f(x_n') - f(x_n'')| \geqslant \varepsilon_0$。由 Bolzano-Weierstrass 定理取收敛子列 $x_{n_k}' \to \xi \in [a, b]$，则 $x_{n_k}'' \to \xi$；由 $f$ 在 $\xi$ 连续得 $f(x_{n_k}') - f(x_{n_k}'') \to 0$，与 $|f(x_{n_k}') - f(x_{n_k}'')| \geqslant \varepsilon_0$ 矛盾。

!!! theorem math-env numbered "定理 3.4.7（有限开区间一致连续的充要条件）"
    设 $f(x)$ 在有限开区间 $(a, b)$ 上连续，则 $f(x)$ 在 $(a, b)$ 上一致连续的充分必要条件是端点单侧极限 $f(a+)$ 与 $f(b-)$ 均存在且有限。

*证明*：充分性将 $f$ 补充定义端点值 $A = f(a+), B = f(b-)$ 后成为 $[a, b]$ 上连续函数，由 Cantor 定理在 $[a, b]$ 从而在 $(a, b)$ 上一致连续。必要性对任意 $x_n \in (a, b)$ 且 $x_n \to a$，因 $\{x_n\}$ 为基本数列，由一致连续性推出 $\{f(x_n)\}$ 为基本数列从而收敛，再由 Heine 定理得 $f(a+)$ 存在有限；$f(b-)$ 同理。

该定理不适用于无限开区间（例如 $\sin x$ 在 $\mathbb{R}$ 上一致连续，但在 $\pm\infty$ 无极限）。

---

## 参考资料

1. 陈纪修、於崇华、金路，《数学分析》（第三版，上册），高等教育出版社，2019：第三章（第 60–99 页）。
