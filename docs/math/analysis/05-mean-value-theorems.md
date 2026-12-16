---
title: 微分中值定理及其应用
up: 04-differentiation.md
tags:
  - 数学分析
  - 中值定理
  - Taylor 公式
  - 凸函数
---

# 第五章：微分中值定理及其应用

!!! note math-env unnumbered "记号约定"
    若没有特别说明，本章采用以下记号：

    - $I$ 表示任意有限或无限区间；$\binom{\alpha}{k} = \frac{\alpha(\alpha - 1)\cdots(\alpha - k + 1)}{k!}$（$\binom{\alpha}{0} = 1$）表示广义二项式系数。
    - $k!!$ 表示双阶乘；$[x]^+$ 表示不小于 $x$ 的最小整数（向上取整 $\lceil x \rceil$）。
    - $\delta_{ik}$ 表示 Kronecker 记号（$i = k$ 时为 $1$，$i \neq k$ 时为 $0$）。

---

## 微分中值定理

### 极值与 Fermat 引理

!!! definition math-env numbered "定义 5.1.1（局部极值）"
    设 $f(x)$ 在 $(a, b)$ 上有定义，$x_0 \in (a, b)$。若存在邻域 $O(x_0, \delta) \subset (a, b)$ 使对一切 $x \in O(x_0, \delta)$ 有 $f(x) \leqslant f(x_0)$（或 $f(x) \geqslant f(x_0)$），则称 $x_0$ 为 $f(x)$ 的**极大值点**（或**极小值点**），$f(x_0)$ 称为极大值（或极小值）。

极值是局部概念：极小值可以大于某些极大值；极值定义本身不要求连续或可导。

!!! theorem math-env numbered "定理 5.1.1（Fermat 引理）"
    若 $x_0$ 是 $f(x)$ 的极值点，且 $f'(x_0)$ 存在，则 $f'(x_0) = 0$。

*证明*：不妨设 $x_0$ 为极大值点，则 $f_-'(x_0) = \lim_{x \to x_0^-} \frac{f(x) - f(x_0)}{x - x_0} \geqslant 0$，$f_+'(x_0) = \lim_{x \to x_0^+} \frac{f(x) - f(x_0)}{x - x_0} \leqslant 0$。因 $f'(x_0) = f_-'(x_0) = f_+'(x_0)$，必有 $f'(x_0) = 0$。

$f'(x_0) = 0$ 仅为可导函数取极值的必要条件（反例：$f(x) = x^3$ 在 $x = 0$）。

### Rolle 定理、Lagrange 中值定理与 Cauchy 中值定理

!!! theorem math-env numbered "定理 5.1.2（Rolle 定理）"
    若 $f(x)$ 在 $[a, b]$ 连续、在 $(a, b)$ 可导，且 $f(a) = f(b)$，则至少存在一点 $\xi \in (a, b)$ 使 $f'(\xi) = 0$。

*证明*：设 $M, m$ 为 $f$ 在 $[a, b]$ 上的最大值与最小值。若 $M = m$，则 $f$ 为常函数，结论显然；若 $M > m$，则 $M, m$ 中至少有一个在开区间内点 $\xi \in (a, b)$ 取到，由 Fermat 引理得 $f'(\xi) = 0$。

三个条件缺一不可：端点跳跃函数（破闭区间连续）、$|1 - 2x|$（破开区间可导）、$x$（破端点相等）在 $(0, 1)$ 内均无导数零点。

!!! example math-env numbered "例 5.1.1（Legendre 多项式的零点）"
    $n$ 次 Legendre 多项式 $p_n(x) = \frac{1}{2^n n!} \frac{\mathrm{d}^n}{\mathrm{d}x^n}(x^2 - 1)^n$ 在 $(-1, 1)$ 内恰有 $n$ 个互异实根。

    *证*：令 $q_{2n-m}(x) = \frac{\mathrm{d}^m}{\mathrm{d}x^m}(x^2 - 1)^n$。对 $m < n$，$q_{2n-m}(\pm 1) = 0$。从 $q_{2n}$ 的两个根 $\pm 1$ 出发反复应用 Rolle 定理 $n$ 次，得 $q_n$ 在 $(-1, 1)$ 内至少有 $n$ 个互异实根；又 $q_n$ 为 $n$ 次多项式，至多 $n$ 个根，故恰有 $n$ 个实根。

!!! theorem math-env numbered "定理 5.1.3（Lagrange 中值定理）"
    若 $f(x)$ 在 $[a, b]$ 连续、在 $(a, b)$ 可导，则至少存在一点 $\xi \in (a, b)$ 使得

    $$
    f'(\xi) = \frac{f(b) - f(a)}{b - a}.
    $$

    等价的有限增量形式：$f(x + \Delta x) - f(x) = f'(x + \theta\Delta x)\Delta x$（$\theta \in (0, 1)$）。

*证明*：作辅助函数 $\varphi(x) = f(x) - f(a) - \frac{f(b) - f(a)}{b - a}(x - a)$，满足 $\varphi(a) = \varphi(b) = 0$，应用 Rolle 定理得 $\varphi'(\xi) = 0$ 即证。

!!! theorem math-env numbered "定理 5.1.9（Cauchy 中值定理）"
    若 $f(x), g(x)$ 在 $[a, b]$ 连续、在 $(a, b)$ 可导，且对任意 $x \in (a, b)$ 有 $g'(x) \neq 0$，则至少存在一点 $\xi \in (a, b)$ 使得

    $$
    \frac{f'(\xi)}{g'(\xi)} = \frac{f(b) - f(a)}{g(b) - g(a)}.
    $$

*证明（反函数复合法）*：由 $g'(x) \neq 0$ 知 $g$ 在 $[a, b]$ 严格单调（否则由 Rolle 定理导出导数零点），不妨设严格递增，记 $g(a) = \alpha, g(b) = \beta$。反函数 $g^{-1}$ 在 $[\alpha, \beta]$ 连续、在 $(\alpha, \beta)$ 可导且 $(g^{-1})'(y) = \frac{1}{g'(x)}$。对复合函数 $F(y) = f(g^{-1}(y))$ 在 $[\alpha, \beta]$ 上应用 Lagrange 中值定理，存在 $\eta = g(\xi) \in (\alpha, \beta)$ 使

$$
\frac{f'(\xi)}{g'(\xi)} = F'(\eta) = \frac{F(\beta) - F(\alpha)}{\beta - \alpha} = \frac{f(b) - f(a)}{g(b) - g(a)}.
$$

### 单调性、凸性与拐点

!!! theorem math-env numbered "定理 5.1.4–5.1.5（常值判定与单调性）"
    1. 若 $f(x)$ 在 $(a, b)$ 可导且 $f'(x) \equiv 0$，则 $f(x)$ 在 $(a, b)$ 上恒为常数。（两函数导数相等则至多差一常数。）
    2. 设 $f(x)$ 在区间 $I$ 上可导，则 $f$ 在 $I$ 单调增加 $\iff \forall x \in I,\ f'(x) \geqslant 0$；若 $\forall x \in I$（或除有限点外）有 $f'(x) > 0$，则 $f$ 在 $I$ 严格单调增加。单调减少情形对称。

!!! definition math-env numbered "定义 5.1.2（凸函数）"
    设 $f(x)$ 定义在区间 $I$ 上。若对任意 $x_1, x_2 \in I$ 及 $\lambda \in (0, 1)$ 恒有

    $$
    f\big(\lambda x_1 + (1 - \lambda)x_2\big) \leqslant \lambda f(x_1) + (1 - \lambda)f(x_2),
    $$

    称 $f$ 为 $I$ 上的**下凸函数**（严格不等号时称严格下凸）；不等号反向时称**上凸函数**（或严格上凸）。

!!! theorem math-env numbered "定理 5.1.6（二阶导数与凸性）"
    设 $f(x)$ 在区间 $I$ 上二阶可导，则 $f$ 在 $I$ 上下凸 $\iff \forall x \in I,\ f''(x) \geqslant 0$；若 $\forall x \in I$（或除有限点外）有 $f''(x) > 0$，则 $f$ 在 $I$ 上严格下凸。上凸情形对称。

*证明要点*：充分性对 $x_0 = \lambda x_1 + (1 - \lambda)x_2$ 在 $[x_1, x_0]$ 与 $[x_0, x_2]$ 分别用 Lagrange 中值定理，结合 $f' \uparrow$ 消去 $f'(x_0)$ 即得；必要性由 $\lambda = \frac{1}{2}$ 得二阶差分非负，进而推出差商单调增，取极限得 $f'(x_2) \geqslant f'(x_1)$，故 $f'' \geqslant 0$。

!!! theorem math-env numbered "定理 5.1.7（拐点判定）"
    曲线 $y = f(x)$ 上凸与下凸的分界点称为**拐点（inflection point）**。设 $f$ 在 $(x_0 - \delta, x_0 + \delta)$ 连续：

    1. 若 $f''(x)$ 在 $x_0$ 左右去心邻域内异号，则 $(x_0, f(x_0))$ 是拐点；若同号，则不是拐点。
    2. 若 $f$ 在该邻域二阶可导且 $(x_0, f(x_0))$ 是拐点，则必有 $f''(x_0) = 0$（必要非充分，反例 $y = x^4$；此外 $f''$ 不存在的点也可能是拐点，如 $y = x^{1/3}$）。

!!! theorem math-env numbered "定理 5.1.8（Jensen 不等式）"
    若 $f(x)$ 为区间 $I$ 上的下凸函数，则对任意 $x_1, \dots, x_n \in I$ 及 $\lambda_i > 0$（$\sum_{i=1}^n \lambda_i = 1$），有

    $$
    f\left(\sum_{i=1}^n \lambda_i x_i\right) \leqslant \sum_{i=1}^n \lambda_i f(x_i).
    $$

    上凸函数不等号反向。

!!! example math-env numbered "例 5.1.8（Young 不等式）"
    设 $a, b \geqslant 0$，$p, q > 0$ 且 $\frac{1}{p} + \frac{1}{q} = 1$，则 $ab \leqslant \frac{1}{p}a^p + \frac{1}{q}b^q$。

    *证*：对严格上凸函数 $\ln x$ 应用定义，$\ln(ab) = \frac{1}{p}\ln a^p + \frac{1}{q}\ln b^q \leqslant \ln\left(\frac{1}{p}a^p + \frac{1}{q}b^q\right)$，取指数即得。

---

## L'Hospital 法则

!!! theorem math-env numbered "定理 5.2.1（L'Hospital 法则）"
    设 $f(x), g(x)$ 在 $(a, a + d]$ 上可导且 $g'(x) \neq 0$。若

    $$
    \lim_{x \to a^+} f(x) = \lim_{x \to a^+} g(x) = 0 \qquad \text{或} \qquad \lim_{x \to a^+} g(x) = \infty,
    $$

    且极限 $\lim_{x \to a^+} \frac{f'(x)}{g'(x)} = A$ 存在（$A$ 可为有限数或 $\pm\infty$），则

    $$
    \lim_{x \to a^+} \frac{f(x)}{g(x)} = \lim_{x \to a^+} \frac{f'(x)}{g'(x)} = A.
    $$

    该结论对 $x \to a^-, a, +\infty, -\infty, \infty$ 同样成立。

*证明（有限值 $A$ 情形）*：

- **$\frac{0}{0}$ 型**：补充定义 $f(a) = g(a) = 0$，在 $[a, x]$ 上用 Cauchy 中值定理得 $\frac{f(x)}{g(x)} = \frac{f'(\xi)}{g'(\xi)}$（$\xi \in (a, x)$），令 $x \to a^+$ 则 $\xi \to a^+$，即得极限为 $A$。
- **$\frac{*}{\infty}$ 型**：对任意 $\varepsilon > 0$，存在 $\rho \in (0, d)$ 使 $x \in (a, a + \rho)$ 时 $\left|\frac{f'(x)}{g'(x)} - A\right| < \varepsilon$。固定 $x_0 = a + \rho$，对 $x \in (a, x_0)$ 恒等变形并用 Cauchy 中值定理（$\xi \in (x, x_0)$）：

    $$
    \left|\frac{f(x)}{g(x)} - A\right| \leqslant \left|1 - \frac{g(x_0)}{g(x)}\right|\left|\frac{f'(\xi)}{g'(\xi)} - A\right| + \left|\frac{f(x_0) - A g(x_0)}{g(x)}\right|.
    $$

    因 $g(x) \to \infty$，存在 $\delta \in (0, \rho)$ 使 $0 < x - a < \delta$ 时第一因子 $< 2$、第二项 $< \varepsilon$，于是 $\left|\frac{f(x)}{g(x)} - A\right| < 3\varepsilon$。

注意两点：其一，$\frac{*}{\infty}$ 型对分子 $f(x)$ 无任何限制；其二，非待定型禁用该法则，且 $\lim \frac{f'}{g'}$ 不存在并不意味着原极限不存在（反例：$\lim_{x \to \infty} \frac{x + \cos x}{x} = 1$）。

其余待定型化归方式：$0 \cdot \infty$ 化为 $\frac{0}{1/\infty}$ 或 $\frac{\infty}{1/0}$；$\infty - \infty$ 通分化为 $\frac{0}{0}$；$0^0, \infty^0, 1^\infty$ 用 $f(x)^{g(x)} = \mathrm{e}^{g(x)\ln f(x)}$ 化为 $0 \cdot \infty$。

---

## Taylor 公式和插值多项式

### Taylor 公式

!!! theorem math-env numbered "定理 5.3.1（带 Peano 余项的 Taylor 公式）"
    若 $f(x)$ 在 $x_0$ 处有 $n$ 阶导数，则在 $x_0$ 的某邻域内有

    $$
    f(x) = \sum_{k=0}^n \frac{f^{(k)}(x_0)}{k!}(x - x_0)^k + o\big((x - x_0)^n\big).
    $$

*证明*：记 $r_n(x) = f(x) - \sum_{k=0}^n \frac{f^{(k)}(x_0)}{k!}(x - x_0)^k$，则 $r_n(x_0) = r_n'(x_0) = \cdots = r_n^{(n-1)}(x_0) = 0$。对 $\frac{r_n(x)}{(x - x_0)^n}$ 连续使用 $n - 1$ 次 L'Hospital 法则，最后一步按 $f^{(n)}(x_0)$ 的定义直接取极限得

$$
\lim_{x \to x_0} \frac{r_n(x)}{(x - x_0)^n} = \frac{1}{n!}\lim_{x \to x_0}\left[\frac{f^{(n-1)}(x) - f^{(n-1)}(x_0)}{x - x_0} - f^{(n)}(x_0)\right] = 0.
$$

!!! theorem math-env numbered "定理 5.3.2（带 Lagrange 余项的 Taylor 公式）"
    若 $f(x)$ 在 $[a, b]$ 上有 $n$ 阶连续导数，在 $(a, b)$ 上有 $n + 1$ 阶导数，$x_0 \in [a, b]$，则对任意 $x \in [a, b]$，存在介于 $x$ 与 $x_0$ 之间的 $\xi$ 使得

    $$
    f(x) = \sum_{k=0}^n \frac{f^{(k)}(x_0)}{k!}(x - x_0)^k + \frac{f^{(n+1)}(\xi)}{(n + 1)!}(x - x_0)^{n+1}.
    $$

*证明*：固定 $x$，作辅助函数 $G(t) = f(x) - \sum_{k=0}^n \frac{f^{(k)}(t)}{k!}(x - t)^k$ 与 $H(t) = (x - t)^{n+1}$。计算得 $G'(t) = -\frac{f^{(n+1)}(t)}{n!}(x - t)^n$，$H'(t) = -(n + 1)(x - t)^n \neq 0$，且 $G(x) = H(x) = 0$。在 $x_0$ 与 $x$ 之间应用 Cauchy 中值定理即得 $\frac{G(x_0)}{H(x_0)} = \frac{f^{(n+1)}(\xi)}{(n + 1)!}$。

### 插值多项式与余项定理

!!! definition math-env numbered "定义 5.3.1（一般插值多项式）"
    设在互异节点 $x_0, x_1, \dots, x_m \in [a, b]$ 上已知 $f^{(j)}(x_i)$（$j = 0, 1, \dots, n_i - 1$，$\sum_{i=0}^m n_i = n + 1$）。若 $n$ 次多项式 $p_n(x)$ 满足 $p_n^{(j)}(x_i) = f^{(j)}(x_i)$，称 $p_n(x)$ 为 $f$ 的 $n$ 次**插值多项式**，$r_n(x) = f(x) - p_n(x)$ 称为插值余项。

!!! theorem math-env numbered "定理 5.3.3–5.3.4（插值多项式的唯一性与余项定理）"
    满足上述插值条件的 $n$ 次多项式 $p_n(x)$ 存在且唯一。若 $f$ 在 $[a, b]$ 有 $n$ 阶连续导数、在 $(a, b)$ 有 $n + 1$ 阶导数，则对任意 $x \in [a, b]$，存在 $\xi \in (\min\{x_i, x\}, \max\{x_i, x\})$ 使得

    $$
    r_n(x) = f(x) - p_n(x) = \frac{f^{(n+1)}(\xi)}{(n + 1)!} \prod_{i=0}^m (x - x_i)^{n_i}.
    $$

两个特例：

- **Lagrange 插值多项式**（$m = n$，$n_i = 1$）：由基函数 $q_k(x) = \prod_{i \neq k} \frac{x - x_i}{x_k - x_i}$ 给出

    $$
    p_n(x) = \sum_{k=0}^n f(x_k) \prod_{\substack{i=0 \\ i \neq k}}^n \frac{x - x_i}{x_k - x_i}.
    $$

- **Taylor 多项式**（$m = 0$，$n_0 = n + 1$）：单节点重数 $n + 1$，基函数为 $\frac{(x - x_0)^k}{k!}$。

---

## 函数的 Taylor 公式及其应用

### 常用 Maclaurin 展开式（$x \to 0$）

| 函数 | Taylor 展开式（Peano 余项） |
|------|-----------------------------|
| $\mathrm{e}^x$ | $1 + x + \dfrac{x^2}{2!} + \cdots + \dfrac{x^n}{n!} + o(x^n)$ |
| $\sin x$ | $x - \dfrac{x^3}{3!} + \dfrac{x^5}{5!} - \cdots + (-1)^n \dfrac{x^{2n+1}}{(2n+1)!} + o(x^{2n+2})$ |
| $\cos x$ | $1 - \dfrac{x^2}{2!} + \dfrac{x^4}{4!} - \cdots + (-1)^n \dfrac{x^{2n}}{(2n)!} + o(x^{2n+1})$ |
| $(1 + x)^\alpha$ | $1 + \alpha x + \dfrac{\alpha(\alpha - 1)}{2!}x^2 + \cdots + \dbinom{\alpha}{n}x^n + o(x^n)$ |
| $\dfrac{1}{1 + x}$ | $1 - x + x^2 - \cdots + (-1)^n x^n + o(x^n)$ |
| $\ln(1 + x)$ | $x - \dfrac{x^2}{2} + \dfrac{x^3}{3} - \cdots + (-1)^{n-1}\dfrac{x^n}{n} + o(x^n)$ |
| $\arctan x$ | $x - \dfrac{x^3}{3} + \dfrac{x^5}{5} - \cdots + (-1)^n \dfrac{x^{2n+1}}{2n+1} + o(x^{2n+2})$ |

!!! theorem math-env numbered "定理 5.4.1"
    若 $f(x)$ 在 $x_0$ 某邻域内有 $n + 2$ 阶导数，则 $f(x)$ 的 $n + 1$ 次 Taylor 多项式的导数恰为 $f'(x)$ 的 $n$ 次 Taylor 多项式。

### 典型应用

1. **求极限与证不等式**：将待定型分子分母按需要展开至首个不消去的阶次；带 Lagrange 余项的展开式可直接导出严格不等式（如 Bernoulli 不等式 $(1 + x)^\alpha \geqslant 1 + \alpha x$，$\alpha > 1, x > -1$）。
2. **证明 $\mathrm{e}$ 是无理数（例 5.4.18）**：反设 $\mathrm{e}$ 为有理数，取充分大整数 $m \geqslant 2$ 使 $m!\,\mathrm{e} \in \mathbb{N}^+$。由 $\mathrm{e} = \sum_{k=0}^m \frac{1}{k!} + \frac{\mathrm{e}^\theta}{(m+1)!}$（$\theta \in (0, 1)$）同乘 $m!$，左边为正整数，右边 $\frac{\mathrm{e}^\theta}{m + 1} \in \left(\frac{1}{m+1}, \frac{3}{m+1}\right) \subset (0, 1)$，矛盾。
3. **渐近线方程**：
    - 水平/斜渐近线 $y = ax + b$（$x \to +\infty$ 或 $-\infty$）：$a = \lim \frac{f(x)}{x}$，$b = \lim [f(x) - ax]$（$a = 0$ 时为水平渐近线）；
    - 垂直渐近线 $x = a$：$\lim_{x \to a^+} f(x) = \pm\infty$ 或 $\lim_{x \to a^-} f(x) = \pm\infty$。
4. **外推加速**：若近似值展开为 $a_1(h) = a + c_1 h + c_2 h^2 + \cdots$，则线性组合 $a_2(h) = \frac{2a_1(h/2) - a_1(h)}{2 - 1}$ 消去 $O(h)$ 项；递推 $a_k(h) = \frac{2^{k-1}a_{k-1}(h/2) - a_{k-1}(h)}{2^{k-1} - 1}$ 可逐级提高精度阶数。

---

## 极值、最值与函数作图

!!! theorem math-env numbered "定理 5.5.1（极值点判定定理）"
    设 $f(x)$ 在 $x_0$ 某邻域有定义且在 $x_0$ 连续：

    1. **一阶导数判别法**：若 $f$ 在 $x_0$ 的左右去心邻域可导，且 $f'$ 在左侧 $\geqslant 0$、右侧 $\leqslant 0$，则 $x_0$ 为极大值点；左侧 $\leqslant 0$、右侧 $\geqslant 0$ 为极小值点；两侧同号则非极值点。
    2. **二阶导数判别法**：若 $f'(x_0) = 0$ 且 $f''(x_0)$ 存在，则 $f''(x_0) < 0$ 时 $x_0$ 为极大值点，$f''(x_0) > 0$ 时 $x_0$ 为极小值点，$f''(x_0) = 0$ 时无法判定（由二阶 Peano 余项 Taylor 公式直接证得）。

**闭区间最值求法**：比较 $[a, b]$ 内所有驻点（$f'(x) = 0$）、导数不存在的点以及端点 $a, b$ 处的函数值，最大者即最大值，最小者即最小值。

**函数作图五步流程**：确定定义域与间断点 $\to$ 求 $f'$ 得单调区间与极值 $\to$ 求 $f''$ 得凹凸区间与拐点 $\to$ 列表汇总分点与符号 $\to$ 求各类渐近线并结合对称性/周期性作图。

---

## 方程的近似求解

设 $f(x)$ 在 $[a, b]$ 连续且 $f(a)f(b) < 0$，求 $f(x) = 0$ 在 $[a, b]$ 中的唯一实根 $x^*$：

1. **二分法**：每次取区间中点 $x_k = \frac{a_k + b_k}{2}$，按端点异号原则将区间减半。第 $k$ 步误差满足 $|x_k - x^*| \leqslant \frac{b - a}{2^k}$，达到精度 $\varepsilon_0$ 所需步数为 $k = \left[\log_2 \frac{b - a}{\varepsilon_0}\right]^+$。
2. **Newton 迭代法（切线法）**：

    $$
    x_{k+1} = x_k - \frac{f(x_k)}{f'(x_k)}, \qquad k = 0, 1, 2, \dots
    $$

    !!! theorem math-env numbered "定理 5.6.1（Newton 法单调收敛充分条件）"
        设 $f(x)$ 在 $[a, b]$ 有二阶连续导数，满足 $f(a)f(b) < 0$，且 $f'(x)$ 与 $f''(x)$ 在 $(a, b)$ 内均保号。取端点 $x_0 \in \{a, b\}$ 使 $f(x_0)f''(x_0) > 0$，则 Newton 迭代序列 $\{x_k\}$ 单调收敛于方程在 $[a, b]$ 中的唯一解 $x^*$。

    由 Taylor 展开得误差递推 $x^* - x_{k+1} = -\frac{f''(\xi)}{2f'(x_k)}(x^* - x_k)^2$，当 $f'(x^*) \neq 0$ 时具有**二次收敛（平方收敛）**速度：

    $$
    \lim_{k \to \infty} \frac{|x^* - x_{k+1}|}{|x^* - x_k|^2} = \frac{1}{2}\left|\frac{f''(x^*)}{f'(x^*)}\right|.
    $$

3. **割线法（弦割法）**：以差商替代导数，迭代公式为 $x_{k+1} = x_k - f(x_k)\frac{x_k - x_{k-1}}{f(x_k) - f(x_{k-1})}$，无需计算导数，收敛阶为 $p = \frac{1 + \sqrt{5}}{2} \approx 1.618$。

---

## 参考资料

1. 陈纪修、於崇华、金路，《数学分析》（第三版，上册），高等教育出版社，2019：第五章（第 140–204 页）。
