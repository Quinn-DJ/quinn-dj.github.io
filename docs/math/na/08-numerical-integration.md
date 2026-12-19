---
title: 数值积分
up: 07-least-squares-approximation.md
tags:
  - 数值分析
  - 数值积分
  - 正交多项式
---

# 第 8 章：数值积分

> 对应讲义 Ch. 9（Numerical Integration）。本章从复合梯形公式的误差分析出发，建立一般的插值型求积框架与代数精度概念，利用三次 Hermite 插值严格推导 Simpson 公式的五阶局部误差与复合 Simpson 的四阶全局误差，梳理闭型与开型 Newton-Cotes 公式，最后引入以 Legendre 多项式零点为节点的 Gauss 求积公式，证明其 $2n - 1$ 阶代数精度、给出 Golub-Welsch 节点算法与两点 Gauss 精确误差界。

---

## 复合梯形公式

**数值积分（numerical quadrature）**研究如何用有限个节点上的函数值加权近似定积分 $\int_a^b f(x)\,dx$。在网格剖分 $a = x_0 < x_1 < \cdots < x_N = b$（步长 $h_i = x_{i+1} - x_i$，$h = \max_i h_i$）上：

- **Riemann 和**：$\int_a^b f\,dx \approx \sum_{i=0}^{N-1} f(x_i) h_i$；
- **复合梯形公式（composite trapezoidal rule）**：在每个子区间 $[x_i, x_{i+1}]$ 上用连接两端点的线性插值 $p_1(x)$ 代替 $f(x)$ 并精确积分：

    $$
    \int_a^b f(x)\,dx \approx \sum_{i=0}^{N-1} h_i\,\frac{f(x_i) + f(x_{i+1})}{2}.
    $$

### 局部与全局误差推导

> [!IMPORTANT]
> **Theorem 8.1（梯形公式的局部与全局误差）**
>
> 设 $f \in C^2[a, b]$。
>
> 1. 在单个子区间 $[x_i, x_{i+1}]$ 上，存在 $\eta \in (x_i, x_{i+1})$ 使得
>
>     $$
>     \int_{x_i}^{x_{i+1}} f(x)\,dx - h_i\,\frac{f(x_i) + f(x_{i+1})}{2} = -\frac{h_i^3}{12} f''(\eta).
>     $$
>
> 2. 在整个区间 $[a, b]$ 上（记 $h = \max_i h_i$），复合梯形公式满足二阶全局误差界：
>
>     $$
>     \left|\int_a^b f(x)\,dx - \sum_{i=0}^{N-1} h_i\,\frac{f(x_i) + f(x_{i+1})}{2}\right|
>     \le \frac{b - a}{12}\,h^2\,\|f''\|_\infty.
>     $$

*证明*：在 $[x_i, x_{i+1}]$ 上，记 $p_1(x)$ 为 $f$ 的两点线性插值，则梯形面积恰好等于 $\int_{x_i}^{x_{i+1}} p_1(x)\,dx$，故局部误差为 $\int_{x_i}^{x_{i+1}} \bigl(f(x) - p_1(x)\bigr)\,dx$。

这里有一个值得注意的细节：如果直接代入 $f(x) - p_1(x) = \frac{1}{2}f''(\xi(x))(x - x_i)(x - x_{i+1})$，由于中值点 $\xi(x)$ 随 $x$ 变化，不好直接对它用积分中值定理。改用[第 5 章](05-polynomial-interpolation.md) Proposition 5.1 的**差商余项形式**：

$$
f(x) - p_1(x) = f[x, x_i, x_{i+1}](x - x_i)(x - x_{i+1}).
$$

因为 $g(x) = f[x, x_i, x_{i+1}]$ 连续，而权函数 $w(x) = (x - x_i)(x - x_{i+1}) \le 0$ 在 $[x_i, x_{i+1}]$ 上不变号，可直接应用**加权积分中值定理**（存在 $\xi \in (x_i, x_{i+1})$ 使得 $\int g w\,dx = g(\xi)\int w\,dx$），再由二阶差商中值定理记 $f[\xi, x_i, x_{i+1}] = \frac{1}{2}f''(\eta)$：

$$
\int_{x_i}^{x_{i+1}} (f - p_1)\,dx
= \frac{1}{2}f''(\eta)\int_{x_i}^{x_{i+1}} (x - x_i)(x - x_{i+1})\,dx.
$$

作换元 $x = (1 - t)x_i + t x_{i+1}$（$t \in [0, 1]$，$dx = h_i\,dt$，$x - x_i = t h_i$，$x - x_{i+1} = -(1 - t)h_i$）：

$$
\int_{x_i}^{x_{i+1}} (x - x_i)(x - x_{i+1})\,dx
= -h_i^3 \int_0^1 t(1 - t)\,dt = -h_i^3 \left(\frac{1}{2} - \frac{1}{3}\right) = -\frac{h_i^3}{6}.
$$

代回即得局部误差 $-\dfrac{h_i^3}{12} f''(\eta)$。对所有子区间求和并取绝对值：

$$
\left|\int_a^b f\,dx - \sum_{i=0}^{N-1} h_i\,\frac{f(x_i) + f(x_{i+1})}{2}\right|
\le \sum_{i=0}^{N-1} \frac{h_i^3}{12}\|f''\|_{\infty, [x_i, x_{i+1}]}
\le \frac{h^2}{12}\|f''\|_\infty \sum_{i=0}^{N-1} h_i
= \frac{b - a}{12}\,h^2\,\|f''\|_\infty.
$$

（在均匀网格 $h_i = h = \frac{b - a}{N}$ 上，也可直接由 $N \cdot \frac{h^3}{12} = \frac{b - a}{12} h^2$ 得到相同结论。）$\square$

---

## 插值型求积与代数精度

一般的数值求积公式形如

$$
\int_a^b f(x)\,dx \approx \sum_{i=0}^{n} w_i f(x_i),
$$

其中 $x_i$ 为**求积节点（quadrature node）**，$w_i$ 为**求积权重（weight）**。

如果先用节点 $x_0, x_1, \dots, x_n$ 上的 Lagrange 插值多项式 $p_n(x) = \sum_{i=0}^{n} f(x_i)\ell_i(x)$ 逼近 $f(x)$，再精确积分，就得到**插值型求积（interpolatory quadrature）**：

$$
\int_a^b f(x)\,dx \approx \sum_{i=0}^{n} w_i f(x_i), \qquad
w_i = \int_a^b \ell_i(x)\,dx.
$$

> [!IMPORTANT]
> **Definition 8.1（代数精度）**
>
> 如果求积公式对所有次数不超过 $m$ 的多项式（$f \in \mathcal{P}_m$）都精确成立，但对某个 $m + 1$ 次多项式不精确，就称该求积公式具有**代数精度（degree of exactness）** $m$。

由构造可知，$n + 1$ 个节点的插值型求积至少具有代数精度 $n$。如果节点分布对称，代数精度还可能额外提高：

1. **梯形公式（trapezoid rule）**：取 $x_0 = a,\ x_1 = b$，得

    $$
    T(f) = \frac{b - a}{2}f(a) + \frac{b - a}{2}f(b),
    $$

    代数精度为 $1$，单区间误差为 $\int_a^b f(x)\,dx - T(f) = -\dfrac{f''(\xi)}{12}(b - a)^3$。

2. **Simpson 公式（Simpson rule）**：取 $x_0 = a,\ x_1 = m = \frac{a + b}{2},\ x_2 = b$，得

    $$
    S(f) = \frac{b - a}{6}f(a) + \frac{2(b - a)}{3}f\!\left(\frac{a + b}{2}\right) + \frac{b - a}{6}f(b).
    $$

    它虽然只用了 3 个节点，却对所有 $f \in \mathcal{P}_3$ 精确成立（对 $\mathcal{P}_4$ 不成立），因此代数精度高达 $3$。

---

## Simpson 公式与 Newton-Cotes 公式

### Simpson 公式的误差分析

如果试图直接套用 3 点二次插值 $p_2(x)$ 的余项

$$
\int_a^b f(x)\,dx - S(f)
= \int_a^b \frac{f'''(\xi_x)}{3!}(x - x_0)(x - x_1)(x - x_2)\,dx,
$$

会立刻遇到障碍：节点多项式 $(x - a)(x - m)(x - b)$ 在中点 $m$ 处变号，不能作为不变号权函数套用加权积分中值定理。解决这一问题的巧法是借用更高一次的 Hermite 插值多项式。

> [!IMPORTANT]
> **Theorem 8.2（Simpson 公式与复合 Simpson 公式的误差）**
>
> 设 $f \in C^4[a, b]$。
>
> 1. 在单个区间 $[a, b]$ 上，存在 $\eta \in (a, b)$ 使得
>
>     $$
>     \int_a^b f(x)\,dx - S(f) = -\frac{f^{(4)}(\eta)}{2880}(b - a)^5.
>     $$
>
> 2. 将 $[a, b]$ 均匀分为 $N$ 段（$h = x_{i+1} - x_i = \frac{b - a}{N}$），**复合 Simpson 公式（composite Simpson rule）**
>
>     $$
>     S_N(f) = \sum_{i=0}^{N-1} \left[\frac{h}{6}f(x_i) + \frac{2h}{3}f\!\left(\frac{x_i + x_{i+1}}{2}\right) + \frac{h}{6}f(x_{i+1})\right]
>     $$
>
>     满足四阶全局误差界：
>
>     $$
>     \left|\int_a^b f(x)\,dx - S_N(f)\right| \le \frac{b - a}{2880}\,\|f^{(4)}\|_\infty\,h^4.
>     $$

*证明*：记 $m = \frac{a + b}{2}$，构造三次 Hermite 插值多项式 $p_3 \in \mathcal{P}_3$ 满足 4 个条件：

$$
p_3(a) = f(a),\qquad p_3(b) = f(b),\qquad p_3(m) = f(m),\qquad p_3'(m) = f'(m).
$$

因为 Simpson 公式具有 3 次代数精度，对 $p_3 \in \mathcal{P}_3$ 精确成立，且 $S(\cdot)$ 只用到 $a, m, b$ 三点的函数值，所以

$$
\int_a^b p_3(x)\,dx = S(p_3) = S(f).
$$

由 Hermite 插值余项公式，对每个 $x \in [a, b]$ 存在 $\xi_x \in (a, b)$ 使得

$$
f(x) - p_3(x) = \frac{f^{(4)}(\xi_x)}{4!}(x - a)(x - m)^2(x - b).
$$

此时因子 $(x - a)(x - m)^2(x - b) \le 0$ 在整个 $[a, b]$ 上不再变号，且 $f^{(4)}(\xi_x) = 24\,\frac{f(x) - p_3(x)}{(x - a)(x - m)^2(x - b)}$ 在 $[a, b]$ 上连续（在端点 $a, b$ 与中点 $m$ 处可用 Taylor 展开验证极限存在）。应用加权积分中值定理，存在 $\eta \in (a, b)$ 使得

$$
\int_a^b f(x)\,dx - S(f)
= \frac{f^{(4)}(\eta)}{24}\int_a^b (x - a)(x - m)^2(x - b)\,dx.
$$

作换元 $x = m + \frac{b - a}{2}t$（$t \in [-1, 1]$），算得

$$
\int_a^b (x - a)(x - m)^2(x - b)\,dx
= \left(\frac{b - a}{2}\right)^5 \int_{-1}^{1} (t^2 - 1)t^2\,dt
= \frac{(b - a)^5}{32}\left(-\frac{4}{15}\right)
= -\frac{(b - a)^5}{120}.
$$

乘以 $\frac{1}{24}$ 即得单区间误差 $-\dfrac{f^{(4)}(\eta)}{2880}(b - a)^5$。对 $N = \frac{b - a}{h}$ 个长度为 $h$ 的子区间求和取绝对值，立得全局误差界 $\dfrac{b - a}{2880}\|f^{(4)}\|_\infty h^4$。$\square$

### Newton-Cotes 公式

把插值型求积专门取在等距节点上，就得到 **Newton-Cotes 公式（Newton-Cotes formula）** $N_n(f) = \sum_{i=0}^{n} w_i f(x_i)$，按是否包含区间端点分为闭型与开型两类。

- **闭型（closed）**：取 $a = x_0 < x_1 < \cdots < x_n = b$（步长 $h = \frac{b - a}{n}$）：

| $n$ | 名称 | 代数精度 |
| --- | --- | --- |
| 1 | 梯形公式（trapezoid） | 1 |
| 2 | Simpson 公式 | 3 |
| 3 | Simpson-$\frac{3}{8}$ 公式 | 3 |
| 4 | Boole 公式 | 5 |

可以看到一个规律：$n$ 为偶数时，对称性使代数精度自动加 1（达到 $n + 1$）；$n$ 为奇数时，代数精度仍为 $n$。

- **开型（open）**：不含端点 $a, b$，在内部取等距节点 $a < x_0 < x_1 < \cdots < x_n < b$：
  - $n = 0$：**中点公式（midpoint rule）** $(b - a)f\!\left(\frac{a + b}{2}\right)$，代数精度为 $1$；
  - $n = 1$：两点开型公式，代数精度同样为 $1$。

---

## Gauss 求积公式

Newton-Cotes 公式把节点固定在等距位置，只用 $n + 1$ 个权重去匹配多项式，代数精度最高只有 $n + 1$。如果把 $n$ 个节点 $x_1, \dots, x_n$ 和 $n$ 个权重 $w_1, \dots, w_n$ 共 $2n$ 个自由度全部用来提高代数精度，就得到 **Gauss 求积（Gauss quadrature）**。

在标准区间 $[-1, 1]$ 上，记 $n$ 次 Legendre 多项式为

$$
L_n(x) = \frac{1}{2^n n!}\,\frac{d^n}{dx^n}\bigl[(x^2 - 1)^n\bigr].
$$

由[第 7 章](07-least-squares-approximation.md) Proposition 7.1 已知，$L_n(x)$ 与所有次数低于 $n$ 的多项式正交，且在 $(-1, 1)$ 内恰有 $n$ 个互异实单根 $-1 < x_1 < x_2 < \cdots < x_n < 1$。以这 $n$ 个零点为节点构造插值型求积，即得 **$n$ 点 Gauss-Legendre 求积公式**：

$$
\int_{-1}^{1} f(x)\,dx \approx G_n(f) \triangleq \sum_{i=1}^{n} w_i f(x_i), \qquad
w_i = \int_{-1}^{1} \ell_i(x)\,dx.
$$

> [!NOTE]
> **Example 8.1（两点 Gauss 求积）**
>
> 取 $n = 2$，$L_2(x) \propto x^2 - \frac{1}{3}$，两个零点为 $x_1 = -\dfrac{1}{\sqrt{3}}$，$x_2 = \dfrac{1}{\sqrt{3}}$，对应权重 $w_1 = w_2 = 1$，于是
>
> $$
> G_2(f) = f\!\left(-\frac{1}{\sqrt{3}}\right) + f\!\left(\frac{1}{\sqrt{3}}\right).
> $$
>
> 它只用 2 个节点，代数精度却达到 $3$（与 3 节点的 Simpson 公式相同）。通过线性变换映到一般区间 $[a, b]$，即得
>
> $$
> \int_a^b f(x)\,dx \approx \frac{b - a}{2}\,f\!\left(\frac{a + b}{2} - \frac{b - a}{2\sqrt{3}}\right)
> + \frac{b - a}{2}\,f\!\left(\frac{a + b}{2} + \frac{b - a}{2\sqrt{3}}\right).
> $$

### 代数精度定理与 Golub-Welsch 算法

> [!IMPORTANT]
> **Theorem 8.3（$n$ 点 Gauss 求积的代数精度）**
>
> 以 $n$ 次 Legendre 多项式 $L_n$ 的 $n$ 个零点为节点的插值型求积公式 $G_n(f)$ 对所有 $f \in \mathcal{P}_{2n-1}$ 精确成立（代数精度为 $2n - 1$）。

*证明*：对任意 $f \in \mathcal{P}_{2n-1}$，用带余除法除以 $n$ 次多项式 $L_n$：

$$
f = L_n q_{n-1} + r_{n-1}, \qquad q_{n-1}, r_{n-1} \in \mathcal{P}_{n-1}.
$$

因为 $L_n \perp \mathrm{span}\{L_0, \dots, L_{n-1}\} = \mathcal{P}_{n-1}$，故 $\int_{-1}^{1} L_n q_{n-1}\,dx = 0$。同时 $G_n$ 是 $n$ 点插值型求积，对 $r_{n-1} \in \mathcal{P}_{n-1}$ 精确成立，于是

$$
\int_{-1}^{1} f(x)\,dx = \int_{-1}^{1} r_{n-1}(x)\,dx = G_n(r_{n-1}).
$$

另一方面，在每个求积节点 $x_i$ 上都有 $L_n(x_i) = 0$，所以 $f(x_i) = L_n(x_i)q_{n-1}(x_i) + r_{n-1}(x_i) = r_{n-1}(x_i)$，从而 $G_n(r_{n-1}) = G_n(f)$。合并即得 $\int_{-1}^{1} f(x)\,dx = G_n(f)$。$\square$

若被积函数带有正权函数 $\rho(x)$（即计算 $\int_{-1}^{1} f(x)\rho(x)\,dx$），只需把 $L_n$ 替换为关于权 $\rho$ 正交的 $n$ 次正交多项式，上述证明原样成立。

在节点求解上，$L_1, \dots, L_9$ 的零点均可写成根式（例如 $L_9(x) = \frac{1}{128}x(12155x^8 - 25740x^6 + 18018x^4 - 4620x^2 + 315)$，令 $t = x^2$ 即化为四次方程），而 $n \ge 10$ 时不再有一般根式解。实际计算采用 **Golub-Welsch 算法**：$L_n$ 的 $n$ 个零点 $x_1, \dots, x_n$ 恰好是 $n \times n$ 对称三对角矩阵的特征值：

$$
\begin{bmatrix}
0 & \beta_1 & & \\
\beta_1 & 0 & \beta_2 & \\
& \beta_2 & \ddots & \beta_{n-1} \\
& & \beta_{n-1} & 0
\end{bmatrix} \vec{v} = x_i \vec{v}, \qquad
\beta_i = \frac{i}{\sqrt{4i^2 - 1}}.
$$

### 两点 Gauss 求积的精确误差

> [!IMPORTANT]
> **Theorem 8.4（两点 Gauss 求积误差公式）**
>
> 设 $f \in C^4[a, b]$，则两点 Gauss 求积满足
>
> $$
> \int_{-1}^{1} f(x)\,dx - G_2(f) = \frac{1}{135} f^{(4)}(\eta), \qquad \eta \in (-1, 1),
> $$
>
> 经仿射变换映到一般区间 $[a, b]$ 后有
>
> $$
> \int_a^b f(x)\,dx - G_2(f) = \frac{(b - a)^5}{4320}\,f^{(4)}(\xi), \qquad \xi \in (a, b).
> $$

*证明*：先在 $[-1, 1]$ 上构造以 $x_1 = -\frac{1}{\sqrt{3}}$、$x_2 = \frac{1}{\sqrt{3}}$ 为节点的三次 Hermite 插值多项式 $p_3 \in \mathcal{P}_3$，满足 $p_3(x_i) = f(x_i)$ 且 $p_3'(x_i) = f'(x_i)$（$i = 1, 2$）。由于 $G_2$ 代数精度为 $3$，有 $\int_{-1}^{1} p_3(x)\,dx = G_2(p_3) = p_3(x_1) + p_3(x_2) = f(x_1) + f(x_2) = G_2(f)$。

结合三次 Hermite 余项公式 $f(x) - p_3(x) = \frac{f^{(4)}(\xi_x)}{4!}(x - x_1)^2(x - x_2)^2$，因 $(x - x_1)^2(x - x_2)^2 = \left(x^2 - \frac{1}{3}\right)^2 \ge 0$ 不变号，应用加权积分中值定理：

$$
\begin{aligned}
\int_{-1}^{1} f(x)\,dx - G_2(f)
&= \frac{1}{24} f^{(4)}(\eta)\int_{-1}^{1} \left(x^2 - \frac{1}{3}\right)^2 dx \\
&= \frac{1}{24} f^{(4)}(\eta)\cdot\frac{8}{45} = \frac{1}{135} f^{(4)}(\eta).
\end{aligned}
$$

对一般区间 $[a, b]$，令 $x = \frac{a + b}{2} + \frac{b - a}{2}t$（$t \in [-1, 1]$）并记 $g(t) = f\!\left(\frac{a + b}{2} + \frac{b - a}{2}t\right)$，则 $g^{(4)}(t) = \left(\frac{b - a}{2}\right)^4 f^{(4)}(x)$，于是

$$
\int_a^b f(x)\,dx - G_2(f)
= \frac{b - a}{2}\left[\int_{-1}^{1} g(t)\,dt - G_2(g)\right]
= \frac{b - a}{2}\cdot\frac{1}{135}\left(\frac{b - a}{2}\right)^4 f^{(4)}(\xi)
= \frac{(b - a)^5}{4320}\,f^{(4)}(\xi).
$$

对比 Simpson 公式的系数 $\frac{1}{2880}$，两点 Gauss 求积少用 1 个求积节点，误差系数反而更小。$\square$

---

## 相关笔记

- 数学分析的[定积分](../analysis/07-definite-integrals.md)给出了 Riemann 积分、积分中值定理与分部积分等数值求积误差分析的基础工具。
- 数值代数的[特征值问题](../numalg/07-eigenvalue.md)讨论了对称三对角矩阵的特征值算法，对应本章用 Golub-Welsch 矩阵计算 Gauss 求积节点与权重。

---

## 参考资料

1. 课堂手写笔记：`Dec-3-2026.pdf` 后半部分、`Dec-16-2026.pdf` 与 `Dec-17-2026.pdf`（复合梯形公式误差证明、插值型求积与代数精度、Simpson 公式与复合 Simpson 误差推导、闭型与开型 Newton-Cotes 公式、Gauss-Legendre 求积代数精度定理、Golub-Welsch 矩阵与两点 Gauss 误差推导；修正了 `Dec-16`/`Dec-17` 第 3 页梯形误差指数 $(b - a)^2 \to (b - a)^3$、第 7 页复合 Simpson 误差界漏写的系数 $(b - a)$，并补全了第 8 页 $n = 1$ 开型 Newton-Cotes 的代数精度 $= 1$）。
2. 课程讲义：Qinghai Zhang, *Notes on Numerical Analysis and Numerical Methods for Differential Equations* (Spring 2026), Chapter 9（用于核对章节结构、术语译名与数值求积公式）。
