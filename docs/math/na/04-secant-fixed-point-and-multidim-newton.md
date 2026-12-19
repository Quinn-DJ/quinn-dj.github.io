---
title: 割线法收敛阶、不动点迭代与高维 Newton 法
up: index.md
tags:
  - 数值分析
  - 方程求根
  - 收敛阶
---

# 第 4 讲：割线法收敛阶、不动点迭代与高维 Newton 法

> 上一讲最后通过差商得到了割线法的误差递推式。本讲先补全二阶差商中值引理，用 Fibonacci 数列证明割线法具有黄金分割比阶的超线性收敛；随后将求根问题统一到不动点迭代框架，给出压缩映射定理与高阶局部收敛（Halley 法）的分析；最后把 Newton 法推广到高维非线性方程组。

---

## 割线法的收敛分析

### 二阶差商的中值引理

回顾 Newton 法局部二次收敛的三个前提：初值 $x_0$ 离根 $\alpha$ 足够近、$f$ 在 $\alpha$ 附近属于 $C^2$（例如 $f(x) = x^{1.5} + x$ 在 $\alpha = 0$ 处仅 $C^1$ 就不满足），以及单根条件 $f'(\alpha) \neq 0$。割线法同样需要这些正则性假设，先把差商与导数联系起来。

一阶差商直接由 Lagrange 中值定理给出：$f[x_n, x_{n-1}] = f'(\xi)$，其中 $\xi$ 介于 $x_n$ 与 $x_{n-1}$ 之间。二阶差商有对应的中值结论。

!!! lemma math-env numbered "Lemma 4.1（二阶差商中值定理）"
    设 $a, b, c$ 互不相同且 $f \in C^2$，则存在介于 $\min(a, b, c)$ 与 $\max(a, b, c)$ 之间的点 $\xi$，使得

    $$
    f[a, b, c] = \frac{1}{2} f''(\xi).
    $$

**证明**：构造以 $a, b, c$ 为节点的二次插值多项式

$$
p(x) = f(a) + f[a, b](x - a) + f[a, b, c](x - a)(x - b).
$$

逐点验证插值条件：$p(a) = f(a)$，$p(b) = f(a) + f[a, b](b - a) = f(b)$；在 $x = c$ 处利用对称性 $f[a, b, c] = \dfrac{f[a, b] - f[a, c]}{b - c}$，得

$$
\begin{aligned}
p(c)
&= f(a) + f[a, b](c - a) + \frac{f[a, b] - f[a, c]}{b - c}(c - a)(c - b) \\
&= f(a) + f[a, b](c - a) - \bigl(f[a, b] - f[a, c]\bigr)(c - a) \\
&= f(a) + f[a, c](c - a) = f(c).
\end{aligned}
$$

不失一般性设 $a < b < c$。令误差函数 $e(x) = f(x) - p(x)$，则 $e(a) = e(b) = e(c) = 0$。在区间 $[a, b]$ 和 $[b, c]$ 上分别应用 Rolle 定理，存在 $\xi_1 \in (a, b)$ 和 $\xi_2 \in (b, c)$ 使得 $e'(\xi_1) = e'(\xi_2) = 0$（即 $p'(\xi_1) = f'(\xi_1),\ p'(\xi_2) = f'(\xi_2)$）。再对 $e'$ 在 $[\xi_1, \xi_2]$ 上应用 Rolle 定理，存在 $\xi \in (\xi_1, \xi_2) \subset (a, c)$ 使得 $e''(\xi) = 0$，即

$$
f''(\xi) = p''(\xi) = 2 f[a, b, c],
$$

从而 $f[a, b, c] = \frac{1}{2} f''(\xi)$。$\square$

### 黄金分割比阶的超线性收敛

把一阶与二阶差商的中值公式代入第 3 讲推得的割线法误差递推式：

$$
x_{n+1} - \alpha
= (x_n - \alpha)(x_{n-1} - \alpha)\,\frac{f[x_n, x_{n-1}, \alpha]}{f[x_n, x_{n-1}]}
= (x_n - \alpha)(x_{n-1} - \alpha)\,\frac{f''(\eta)}{2 f'(\xi)},
$$

其中 $\xi$ 介于 $x_n, x_{n-1}$ 之间，$\eta$ 介于 $x_n, x_{n-1}, \alpha$ 之间。在 $[\alpha - \tilde{\delta}, \alpha + \tilde{\delta}]$ 上取常数

$$
M = \frac{\max_{\alpha - \tilde{\delta} \le \eta \le \alpha + \tilde{\delta}} |f''(\eta)|}{2 \min_{\alpha - \tilde{\delta} \le \xi \le \alpha + \tilde{\delta}} |f'(\xi)|},
$$

就有 $|x_{n+1} - \alpha| \le M|x_n - \alpha|\,|x_{n-1} - \alpha|$。令无量纲误差 $E_n = M|x_n - \alpha|$，不等式化简为

$$
E_{n+1} \le E_n E_{n-1}.
$$

逐项展开观察指数规律：

$$
\begin{aligned}
E_2 &\le E_1^1 E_0^1, &
E_3 &\le E_2 E_1 \le E_1^2 E_0^1, \\
E_4 &\le E_3 E_2 \le E_1^3 E_0^2, &
E_5 &\le E_4 E_3 \le E_1^5 E_0^3.
\end{aligned}
$$

指数恰好构成 Fibonacci 数列 $F_0 = 1,\ F_1 = 1,\ F_2 = 2,\ F_3 = 3,\ F_4 = 5,\ F_5 = 8, \dots$（满足 $F_k = F_{k-1} + F_{k-2}$）。用数学归纳法可证对所有 $n \ge 2$ 有

$$
E_n \le E_1^{F_{n-1}} E_0^{F_{n-2}}.
$$

归纳步非常直接：

$$
E_{n+1} \le E_n E_{n-1}
\le E_1^{F_{n-1}} E_0^{F_{n-2}} E_1^{F_{n-2}} E_0^{F_{n-3}}
= E_1^{F_{n-1} + F_{n-2}} E_0^{F_{n-2} + F_{n-3}}
= E_1^{F_n} E_0^{F_{n-1}}.
$$

换回原误差记号，即得

$$
|x_n - \alpha| \le \frac{1}{M}\bigl(M|x_1 - \alpha|\bigr)^{F_{n-1}}\bigl(M|x_0 - \alpha|\bigr)^{F_{n-2}}.
$$

该 Fibonacci 数列的通项（Binet 公式）为

$$
F_n = \frac{1}{\sqrt{5}}\left[\left(\frac{1 + \sqrt{5}}{2}\right)^{n+1} - \left(\frac{1 - \sqrt{5}}{2}\right)^{n+1}\right]
\sim \frac{1}{\sqrt{5}}\,\phi^{n+1}, \qquad \phi = \frac{1 + \sqrt{5}}{2} \approx 1.618.
$$

只要初值满足 $M|x_0 - \alpha| < 1$ 且 $M|x_1 - \alpha| < 1$，误差 $|x_n - \alpha|$ 就以指数 $\phi^n$ 双指数趋于 $0$。若称满足 $|x_{n+1} - \alpha| \le C|x_n - \alpha|^p$ 且 $p > 1$ 的收敛为**超线性收敛（superlinear convergence）**，那么割线法就是收敛阶为 $\phi = \frac{1 + \sqrt{5}}{2} \approx 1.618$ 的局部超线性收敛方法，介于线性收敛（$p = 1$）与 Newton 法的二次收敛（$p = 2$）之间。

---

## 不动点迭代

### 不动点存在性与压缩映射定理

设函数 $g: [a, b] \to [a, b]$。若 $\alpha \in [a, b]$ 满足 $g(\alpha) = \alpha$，称 $\alpha$ 为 $g$ 的**不动点（fixed point）**。令 $f(x) = g(x) - x$，则方程求根 $f(\alpha) = 0$ 与不动点问题 $g(\alpha) = \alpha$ 完全等价。对应的迭代格式

$$
x_{n+1} = g(x_n), \qquad n = 0, 1, 2, \dots
$$

称为**不动点迭代（fixed-point iteration）**。

先看存在性：若 $g \in C[a, b]$ 且 $g([a, b]) \subset [a, b]$，则 $f(a) = g(a) - a \ge 0$，$f(b) = g(b) - b \le 0$，由连续函数介值定理，必存在 $\alpha \in [a, b]$ 使得 $g(\alpha) = \alpha$。加上压缩条件，可以同时保证唯一性与全局线性收敛。

!!! theorem math-env numbered "Theorem 4.1（压缩映射定理）"
    设 $g: [a, b] \to [a, b]$ 为**压缩映射（contractive mapping）**，即存在常数 $0 \le \lambda < 1$，使得对任意 $x, y \in [a, b]$ 都有

    $$
    |g(x) - g(y)| \le \lambda |x - y|.
    $$

    则 $g$ 在 $[a, b]$ 上存在唯一不动点 $\alpha$，且对任意初值 $x_0 \in [a, b]$，不动点迭代 $x_{n+1} = g(x_n)$ 至少 Q-线性收敛于 $\alpha$。

**证明**：压缩映射必然连续，故由介值定理存在不动点 $\alpha \in [a, b]$。

- **唯一性**：若 $\alpha, \beta \in [a, b]$ 均为不动点，则

    $$
    |\alpha - \beta| = |g(\alpha) - g(\beta)| \le \lambda |\alpha - \beta|.
    $$

    因 $\lambda < 1$，只能有 $|\alpha - \beta| = 0$，即 $\alpha = \beta$。

- **收敛性**：对任意 $x_0 \in [a, b]$，由于 $g$ 将 $[a, b]$ 映入自身，所有迭代点均留在 $[a, b]$ 中，且

    $$
    |x_{n+1} - \alpha| = |g(x_n) - g(\alpha)| \le \lambda |x_n - \alpha|.
    $$

    这正是 Q-线性收敛。递推即得 $|x_n - \alpha| \le \lambda^n |x_0 - \alpha| \to 0$。$\square$

### 高阶收敛与 Halley 法

许多常见求根法都可以写成不动点迭代 $x_{n+1} = g(x_n)$：

1. **Newton 法**：取 $g(x) = x - \dfrac{f(x)}{f'(x)}$。若 $\alpha$ 是单根，直接求导得 $g'(\alpha) = 0$，因此至少具有局部二次收敛。
2. **Halley 法求平方根**：求 $\sqrt{R}$（$R > 0$）时，考虑迭代函数

    $$
    g(x) = \frac{x(x^2 + 3R)}{3x^2 + R}, \qquad x_{n+1} = g(x_n).
    $$

!!! example math-env numbered "Example 4.1（Halley 法的局部三次收敛）"
    先验证正不动点为 $\alpha = \sqrt{R}$：

    $$
    g(\alpha) = \alpha
    \iff \frac{\alpha(\alpha^2 + 3R)}{3\alpha^2 + R} = \alpha
    \iff \alpha^2 + 3R = 3\alpha^2 + R
    \iff 2\alpha^2 = 2R
    \iff \alpha = \sqrt{R}.
    $$

    对 $g(x)$ 求导可得 $g'(x) = \dfrac{3(x^2 - R)^2}{(3x^2 + R)^2}$，因而在 $\alpha = \sqrt{R}$ 处有 $g'(\alpha) = 0$、$g''(\alpha) = 0$ 且 $g'''(\alpha) \neq 0$。在 $\alpha$ 处做三阶 Taylor 展开：

    $$
    \begin{aligned}
    |x_{n+1} - \alpha|
    &= |g(x_n) - g(\alpha)| \\
    &= \left|\underbrace{g'(\alpha)}_{0}(x_n - \alpha) + \frac{1}{2}\underbrace{g''(\alpha)}_{0}(x_n - \alpha)^2 + \frac{1}{6}g'''(\xi)(x_n - \alpha)^3\right| \\
    &\le \frac{1}{6}|g'''(\xi)|\,|x_n - \alpha|^3.
    \end{aligned}
    $$

    因此 $|x_{n+1} - \sqrt{R}| \le C|x_n - \sqrt{R}|^3$，具有**局部三次收敛（locally cubic convergence）**。

一般地，若不动点迭代函数 $g \in C^p$ 在不动点 $\alpha$ 处满足 $g'(\alpha) = g''(\alpha) = \cdots = g^{(p-1)}(\alpha) = 0$ 且 $g^{(p)}(\alpha) \neq 0$，则该迭代在 $\alpha$ 附近具有局部 $p$ 阶收敛。

---

## 高维 Newton 法

考虑高维非线性方程组：给定映射 $F: \mathbb{R}^d \to \mathbb{R}^d$，寻找 $\vec{\alpha} \in \mathbb{R}^d$ 使得 $F(\vec{\alpha}) = \vec{0}$。例如在无约束优化问题 $\min_{\vec{x} \in \mathbb{R}^d} f(\vec{x})$ 中，寻找驻点就归结为令 $F(\vec{x}) = \nabla f(\vec{x}) = \left(\frac{\partial f}{\partial x_1}, \dots, \frac{\partial f}{\partial x_d}\right)^T = \vec{0}$。

### 迭代格式与 Jacobi 矩阵

将一维切线近似推广到多维：在 $\vec{x}_n$ 处对 $F(\vec{x})$ 做一阶线性化

$$
F(\vec{x}) \approx F(\vec{x}_n) + DF(\vec{x}_n)(\vec{x} - \vec{x}_n),
$$

其中 $DF(\vec{x})$ 是 $F = (F_1, \dots, F_d)^T$ 的 **Jacobi 矩阵（Jacobian matrix）**：

$$
DF(\vec{x}) = \begin{bmatrix}
\dfrac{\partial F_1}{\partial x_1} & \cdots & \dfrac{\partial F_1}{\partial x_d} \\
\vdots & \ddots & \vdots \\
\dfrac{\partial F_d}{\partial x_1} & \cdots & \dfrac{\partial F_d}{\partial x_d}
\end{bmatrix}.
$$

令线性近似等于 $\vec{0}$，当 $DF(\vec{x}_n)$ 可逆时解出下一步迭代点：

$$
\vec{x}_{n+1} = \vec{x}_n - DF(\vec{x}_n)^{-1} F(\vec{x}_n).
$$

实际编程中不会显式求矩阵逆 $DF(\vec{x}_n)^{-1}$，而是求解线性方程组 $DF(\vec{x}_n)\Delta\vec{x}_n = -F(\vec{x}_n)$，再更新 $\vec{x}_{n+1} = \vec{x}_n + \Delta\vec{x}_n$。

### 局部二次收敛思路

若初值满足 $\|\vec{x}_0 - \vec{\alpha}\| \ll 1$，$F \in C^2$，且 $DF(\vec{\alpha})$ 可逆（高维版本的单根条件），则高维 Newton 法同样满足局部二次收敛

$$
\|\vec{x}_{n+1} - \vec{\alpha}\| \le C\|\vec{x}_n - \vec{\alpha}\|^2.
$$

推导思路与一维完全平行：将 $\vec{0} = F(\vec{\alpha})$ 在 $\vec{x}_n$ 处做二阶 Taylor 展开，

$$
\vec{0} = F(\vec{\alpha}) = F(\vec{x}_n) + DF(\vec{x}_n)(\vec{\alpha} - \vec{x}_n) + \vec{R}_2,
$$

其中余项 $\vec{R}_2$ 的第 $i$ 个分量为 $\frac{1}{2}(\vec{\alpha} - \vec{x}_n)^T D^2 F_i(\vec{\xi}_i)(\vec{\alpha} - \vec{x}_n)$，故 $\|\vec{R}_2\| = O(\|\vec{x}_n - \vec{\alpha}\|^2)$。由上式解出 $F(\vec{x}_n) = -DF(\vec{x}_n)(\vec{\alpha} - \vec{x}_n) - \vec{R}_2$，代入 $\vec{x}_{n+1} - \vec{\alpha} = (\vec{x}_n - \vec{\alpha}) - DF(\vec{x}_n)^{-1} F(\vec{x}_n)$，线性项恰好抵消：

$$
\begin{aligned}
\vec{x}_{n+1} - \vec{\alpha}
&= (\vec{x}_n - \vec{\alpha}) + (\vec{\alpha} - \vec{x}_n) + DF(\vec{x}_n)^{-1} \vec{R}_2 \\
&= DF(\vec{x}_n)^{-1} \vec{R}_2.
\end{aligned}
$$

在 $\vec{\alpha}$ 的充分小邻域内 $\|DF(\vec{x}_n)^{-1}\|$ 一致有界，因此立即得到 $\|\vec{x}_{n+1} - \vec{\alpha}\| \le C\|\vec{x}_n - \vec{\alpha}\|^2$。

---

## 参考资料

1. 课堂手写笔记：`Oct-15-2026.pdf`（本讲全部内容取自课堂板书，涵盖割线法与 Fibonacci 数列、二阶差商中值引理证明、不动点迭代与压缩映射定理、Halley 法三次收敛以及高维 Newton 法；修正了第 4 页 Fibonacci 记号 $F_0 = 1, F_1 = 1$ 下 Binet 公式的指数偏移 $n \to n+1$，并整理了第 9 页末尾高维误差展开的符号与消去步骤）。
2. 课程讲义：Qinghai Zhang, *Notes on Numerical Analysis and Numerical Methods for Differential Equations* (Spring 2026)（用于核对术语译名与高维余项表述）。
