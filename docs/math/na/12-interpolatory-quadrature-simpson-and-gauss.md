---
title: 插值型求积、Simpson 公式与 Gauss 求积
up: index.md
tags:
  - 数值分析
  - 数值积分
  - 正交多项式
---

# 第 12 讲：插值型求积、Simpson 公式与 Gauss 求积

> 梯形公式把被积函数用线性插值代替，代数精度只有 1。本讲介绍一般的插值型求积框架与代数精度概念，利用三次 Hermite 插值严格推导 Simpson 公式的五阶局部误差与复合 Simpson 的四阶全局误差，梳理闭型与开型 Newton-Cotes 公式，并引入以 Legendre 多项式零点为节点的 Gauss 求积公式。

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
> **Definition 12.1（代数精度）**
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

## Simpson 公式的误差分析

如果试图直接套用 3 点二次插值 $p_2(x)$ 的余项

$$
\int_a^b f(x)\,dx - S(f)
= \int_a^b \frac{f'''(\xi_x)}{3!}(x - x_0)(x - x_1)(x - x_2)\,dx,
$$

会立刻遇到障碍：节点多项式 $(x - a)(x - m)(x - b)$ 在中点 $m$ 处变号，不能作为不变号权函数套用加权积分中值定理。解决这一问题的巧法是借用更高一次的 Hermite 插值多项式。

> [!IMPORTANT]
> **Theorem 12.1（Simpson 公式与复合 Simpson 公式的误差）**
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

---

## Newton-Cotes 公式

把插值型求积专门取在等距节点上，就得到 **Newton-Cotes 公式（Newton-Cotes formula）** $N_n(f) = \sum_{i=0}^{n} w_i f(x_i)$，按是否包含区间端点分为闭型与开型两类。

### 闭型 Newton-Cotes 公式

**闭型（closed）**取 $a = x_0 < x_1 < \cdots < x_n = b$（步长 $h = \frac{b - a}{n}$）：

| $n$ | 名称 | 代数精度 |
| --- | --- | --- |
| 1 | 梯形公式（trapezoid） | 1 |
| 2 | Simpson 公式 | 3 |
| 3 | Simpson-$\frac{3}{8}$ 公式 | 3 |
| 4 | Boole 公式 | 5 |

可以看到一个规律：$n$ 为偶数时，对称性使代数精度自动加 1（达到 $n + 1$）；$n$ 为奇数时，代数精度仍为 $n$。

### 开型 Newton-Cotes 公式

**开型（open）**不含端点 $a, b$，在内部取等距节点 $a < x_0 < x_1 < \cdots < x_n < b$：

- $n = 0$：**中点公式（midpoint rule）** $(b - a)f\!\left(\frac{a + b}{2}\right)$，代数精度为 $1$；
- $n = 1$：两点开型公式，代数精度同样为 $1$。

---

## Gauss 求积公式

Newton-Cotes 公式把节点固定在等距位置，只用 $n + 1$ 个权重去匹配多项式，代数精度最高只有 $n + 1$。如果把 $n$ 个节点 $x_1, \dots, x_n$ 和 $n$ 个权重 $w_1, \dots, w_n$ 共 $2n$ 个自由度全部用来提高代数精度，就得到 **Gauss 求积（Gauss quadrature）**。

在标准区间 $[-1, 1]$ 上，记 $n$ 次 Legendre 多项式为

$$
L_n(x) = \frac{1}{2^n n!}\,\frac{d^n}{dx^n}\bigl[(x^2 - 1)^n\bigr].
$$

由第 10 讲已知，$L_n(x)$ 与所有次数低于 $n$ 的多项式正交，且在 $(-1, 1)$ 内恰有 $n$ 个互异实单根 $-1 < x_1 < x_2 < \cdots < x_n < 1$。以这 $n$ 个零点为节点构造插值型求积，即得 **$n$ 点 Gauss-Legendre 求积公式**：

$$
\int_{-1}^{1} f(x)\,dx \approx G_n(f) \triangleq \sum_{i=1}^{n} w_i f(x_i), \qquad
w_i = \int_{-1}^{1} \ell_i(x)\,dx.
$$

> [!NOTE]
> **Example 12.1（两点 Gauss 求积）**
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

下一讲将继续证明一般 $n$ 点 Gauss 求积的代数精度达到最优值 $2n - 1$，并讨论其权重正性与误差公式。

---

## 参考资料

1. 课堂手写笔记：`Dec-16-2026.pdf`（本讲全部内容取自课堂板书，包括插值型求积、代数精度、用三次 Hermite 插值证明 Simpson 误差、闭型/开型 Newton-Cotes 公式、复合 Simpson 公式及两点 Gauss 求积；修正了第 3 页梯形误差回顾中指数笔误 $(b - a)^2 \to (b - a)^3$、第 7 页复合 Simpson 全局误差界漏写的系数 $(b - a)$，并补全了第 8 页 $n = 1$ 开型 Newton-Cotes 的代数精度 $= 1$）。
2. 课程讲义：Qinghai Zhang, *Notes on Numerical Analysis and Numerical Methods for Differential Equations* (Spring 2026)（用于核对术语译名与数值求积公式）。
