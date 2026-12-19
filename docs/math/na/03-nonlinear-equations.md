---
title: 非线性方程求根
up: 02-stability-and-condition-number.md
tags:
  - 数值分析
  - 方程求根
  - 收敛阶
---

# 第 3 章：非线性方程求根

> 对应讲义 Ch. 4（Solving Nonlinear Equations）。给定区间上的连续函数 $f: I \subset \mathbb{R} \to \mathbb{R}$，求解 $f(\alpha) = 0$ 是数值计算最基本的问题之一。本章依次介绍二分法、Newton 法、割线法与不动点迭代，建立 Q-收敛阶与 R-线性收敛的分析框架，推导割线法的黄金分割比阶超线性收敛和压缩映射定理，最后将 Newton 法推广到高维非线性方程组并给出局部二次收敛的严格证明。

---

## 二分法

二分法（bisection method）依赖连续函数的介值定理：只要区间端点函数值异号，区间内部就一定存在至少一个零点。每一步取中点，根据中点处函数值的符号把有根区间缩小一半。

### 算法步骤与误差界

1. 寻找初始区间 $[a_0, b_0] \subset I$，满足 $\mathrm{sgn}\bigl(f(a_0)\bigr) \neq \mathrm{sgn}\bigl(f(b_0)\bigr)$；
2. 对 $n = 0, 1, 2, \dots$ 重复以下过程：
   - 计算中点 $c_n = \dfrac{a_n + b_n}{2}$；
   - 若 $|f(c_n)| < \varepsilon$，停止迭代，输出 $c_n$；
   - 若 $\mathrm{sgn}\bigl(f(c_n)\bigr) \neq \mathrm{sgn}\bigl(f(a_n)\bigr)$，令 $a_{n+1} = a_n,\ b_{n+1} = c_n$；否则令 $a_{n+1} = c_n,\ b_{n+1} = b_n$。

由于第 $n$ 步的区间长度为 $|b_n - a_n| = 2^{-n}|b_0 - a_0|$，而精确根 $\alpha$ 与中点 $c_n$ 同在 $[a_n, b_n]$ 内，二分法的误差上界为

$$
|c_n - \alpha| \le \frac{1}{2^{n+1}}\,|b_0 - a_0|.
$$

二分法只需函数连续且端点异号，全局必然收敛，但每次迭代只能多获得约 1 个二进制有效位（每 3 到 4 步多 1 个十进制位），收敛速度较慢。

---

## Newton 法

### 切线近似与迭代格式

如果 $f$ 可微，且初值 $x_0$ 离根 $\alpha$ 足够近，可以用 $f$ 在 $x_0$ 处的切线代替原曲线：

$$
f(x) \approx f(x_0) + f'(x_0)(x - x_0).
$$

令切线方程右端等于 $0$，解出切线与 $x$ 轴的交点作为下一个近似根：

$$
x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}, \qquad n = 0, 1, 2, \dots
$$

算法同样在 $|f(x_n)| < \varepsilon$ 时终止。

### 局部二次收敛定理

为分析误差 $x_{n+1} - \alpha$，将 $f(\alpha) = 0$ 在 $x_n$ 处作带 Lagrange 余项的 Taylor 展开：

$$
0 = f(\alpha) = f(x_n) + f'(x_n)(\alpha - x_n) + \frac{f''(\xi)}{2}(x_n - \alpha)^2,
$$

其中 $\xi$ 介于 $x_n$ 与 $\alpha$ 之间。由此解出 $f(x_n)$ 并代入 Newton 迭代式：

$$
\begin{aligned}
x_{n+1} - \alpha
&= x_n - \alpha - \frac{f(x_n)}{f'(x_n)} \\
&= x_n - \alpha + \frac{f'(x_n)(\alpha - x_n) + \frac{1}{2}f''(\xi)(x_n - \alpha)^2}{f'(x_n)} \\
&= \frac{f''(\xi)}{2 f'(x_n)}(x_n - \alpha)^2.
\end{aligned}
$$

如果在包含 $\alpha$ 的某个区间 $\tilde{I}$ 上，迭代点始终满足 $x_n, x_{n+1} \in \tilde{I}$ 且 $f'$ 不为零，定义常数

$$
M = \frac{\max_{\xi \in \tilde{I}} |f''(\xi)|}{2 \min_{x \in \tilde{I}} |f'(x)|},
$$

就有单步递推不等式 $|x_{n+1} - \alpha| \le M |x_n - \alpha|^2$。两边同乘 $M$ 并反复迭代：

$$
M|x_{n+1} - \alpha| \le \bigl(M|x_n - \alpha|\bigr)^2
\le \bigl(M|x_{n-1} - \alpha|\bigr)^4
\le \cdots \le \bigl(M|x_0 - \alpha|\bigr)^{2^{n+1}},
$$

从而

$$
|x_n - \alpha| \le M^{-1}\bigl(M|x_0 - \alpha|\bigr)^{2^n}.
$$

只要 $M|x_0 - \alpha| < 1$，误差就会以**双指数（double exponential）**速度趋于 $0$。下面用严格定理把“迭代点始终留在 $\tilde{I}$ 内”这一前提补全。

> [!IMPORTANT]
> **Theorem 3.1（Newton 法的局部收敛性）**
>
> 设 $f: I \to \mathbb{R}$ 为 $C^2$ 函数，$\alpha$ 是 $f$ 的单根（即 $f(\alpha) = 0$ 且 $f'(\alpha) \neq 0$）。则存在 $\delta > 0$，使得只要初值满足 $|x_0 - \alpha| < \delta$，Newton 法生成的序列 $\{x_n\}$ 就收敛于 $\alpha$，且存在常数 $K > 0$ 与 $0 < C < 1$，满足
>
> $$
> |x_n - \alpha| \le K C^{2^n}.
> $$

*证明*：因为 $f'$ 连续且 $f'(\alpha) \neq 0$，存在 $\tilde{\delta} > 0$ 使得 $f'(x) \neq 0$ 在闭区间 $[\alpha - \tilde{\delta}, \alpha + \tilde{\delta}] \subset I$ 上成立。定义

$$
M = \frac{\max_{\xi \in [\alpha - \tilde{\delta},\, \alpha + \tilde{\delta}]} |f''(\xi)|}{2 \min_{x \in [\alpha - \tilde{\delta},\, \alpha + \tilde{\delta}]} |f'(x)|} < \infty.
$$

（若 $M = 0$，说明 $f$ 在该区间上是线性函数，Newton 法一步即精确收敛；下面设 $M > 0$。）取

$$
\delta = \min\!\left(\tilde{\delta},\, \frac{1}{M}\right).
$$

若 $|x_0 - \alpha| < \delta$，则 $x_0 \in [\alpha - \tilde{\delta}, \alpha + \tilde{\delta}]$ 且 $M|x_0 - \alpha| < 1$。代入误差递推式：

$$
M|x_1 - \alpha| \le \bigl(M|x_0 - \alpha|\bigr)^2
= \underbrace{\bigl(M|x_0 - \alpha|\bigr)}_{< 1} M|x_0 - \alpha|
< M|x_0 - \alpha|,
$$

由此推出 $|x_1 - \alpha| < |x_0 - \alpha| < \delta$，说明 $x_1$ 仍落在 $[\alpha - \tilde{\delta}, \alpha + \tilde{\delta}]$ 中。按数学归纳法，对所有 $n \ge 0$ 均有 $|x_n - \alpha| < \delta$，于是

$$
|x_n - \alpha| \le M^{-1}\bigl(M|x_0 - \alpha|\bigr)^{2^n}.
$$

取 $K = M^{-1}$、$C = M|x_0 - \alpha| \in (0, 1)$，即得证。$\square$

### 发散反例

Theorem 3.1 只保证**局部**收敛，需要三个前提：初值 $x_0$ 离根 $\alpha$ 足够近、$f$ 在 $\alpha$ 附近属于 $C^2$（例如 $f(x) = x^{1.5} + x$ 在 $\alpha = 0$ 处仅 $C^1$ 就不满足），以及单根条件 $f'(\alpha) \neq 0$。如果初值选得不够近，即便函数光滑单调且只有唯一单根，Newton 法也可能直接发散。

> [!NOTE]
> **Example 3.1（Newton 法发散的例子）**
>
> 考虑函数
>
> $$
> f(x) = \frac{x}{\sqrt{1 + x^2}},
> $$
>
> 其导数为
>
> $$
> f'(x) = \frac{\sqrt{1 + x^2} - \dfrac{x^2}{\sqrt{1 + x^2}}}{1 + x^2} = \frac{1}{(1 + x^2)^{3/2}} > 0.
> $$
>
> 函数在 $\mathbb{R}$ 上严格递增，唯一零点为 $\alpha = 0$。写出 Newton 迭代公式：
>
> $$
> x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}
> = x_n - \frac{\dfrac{x_n}{\sqrt{1 + x_n^2}}}{\dfrac{1}{(1 + x_n^2)^{3/2}}}
> = x_n - x_n(1 + x_n^2) = -x_n^3.
> $$
>
> 迭代行为完全取决于初值 $|x_0|$：
>
> - $|x_0| < 1$ 时，$x_n \to 0$（且呈三次收敛）；
> - $|x_0| = 1$ 时，序列在 $1$ 和 $-1$ 之间振荡；
> - $|x_0| > 1$（例如 $x_0 = 2$）时，$|x_n| = |x_0|^{3^n} \to +\infty$，迭代剧烈发散。

---

## 收敛阶：Q-收敛与 R-收敛

为了定量比较不同求根算法的快慢，数值分析用**收敛阶（order of convergence）**刻画误差衰减速率。

> [!IMPORTANT]
> **Definition 3.1（Q-收敛阶与 R-线性收敛）**
>
> 设序列 $\{x_n\}$ 收敛于 $\alpha$。
>
> 1. **Q-阶收敛（Q-order convergence）**：若存在 $p \ge 1$ 与常数 $C > 0$（当 $p = 1$ 时要求 $0 < C < 1$），使得
>
>     $$
>     \lim_{n \to \infty} \frac{|x_{n+1} - \alpha|}{|x_n - \alpha|^p} = C,
>     $$
>
>     则称 $\{x_n\}$ 以 **Q-阶 $p$** 收敛于 $\alpha$。特别地：
>
>     - 若存在 $M < 1$ 使得 $|x_{n+1} - \alpha| \le M|x_n - \alpha|$，称至少 **Q-线性（Q-linearly）**收敛；
>     - 若存在 $M > 0$ 使得 $|x_{n+1} - \alpha| \le M|x_n - \alpha|^2$，称至少 **Q-二次（Q-quadratically）**收敛（若还需 $|x_0 - \alpha| < 1/M$，则称局部二次收敛）。
>
> 2. **R-线性收敛（R-linear convergence）**：若存在常数 $K > 0$ 与 $0 < C < 1$，使得对所有 $n$ 有
>
>     $$
>     |x_n - \alpha| \le K C^n,
>     $$
>
>     也称 $\{x_n\}$（在 R 意义下）线性收敛于 $\alpha$。

对照前面两个算法，可以立刻看清 Q-线性与 R-线性的区别：

- **Newton 法**（单根且 $f''(\alpha) \neq 0$）：由 $x_{n+1} - \alpha = \frac{f''(\xi)}{2f'(x_n)}(x_n - \alpha)^2$ 取极限，得

    $$
    \lim_{n \to \infty} \frac{|x_{n+1} - \alpha|}{|x_n - \alpha|^2} = \left|\frac{f''(\alpha)}{2 f'(\alpha)}\right|,
    $$

    故为局部 Q-二次收敛。

- **二分法**：误差满足 $|c_n - \alpha| \le \frac{|b_0 - a_0|}{2} \cdot \left(\frac{1}{2}\right)^n$，取 $K = \frac{|b_0 - a_0|}{2}$、$C = \frac{1}{2}$，属于 **R-线性收敛**。但二分法**不满足 Q-线性收敛**，因为某一步中点 $c_n$ 可能刚好非常接近 $\alpha$，下一步中点 $c_{n+1}$ 反而离 $\alpha$ 更远，不存在统一常数 $M < 1$ 保证每一步都满足 $|c_{n+1} - \alpha| \le M|c_n - \alpha|$。

### 数值实验中估算收敛阶

在编程验证算法时，如果已知精确根 $\alpha$（或用高精度参考解代替），由 $|x_{n+1} - \alpha| \approx C|x_n - \alpha|^p$ 和 $|x_n - \alpha| \approx C|x_{n-1} - \alpha|^p$ 两式相除消去未知常数 $C$，取对数即可估算收敛阶 $p$：

$$
p \approx \frac{\log \dfrac{|x_{n+1} - \alpha|}{|x_n - \alpha|}}{\log \dfrac{|x_n - \alpha|}{|x_{n-1} - \alpha|}}.
$$

---

## 割线法与超线性收敛

Newton 法每一步都要计算导数 $f'(x_n)$。当导数表达式复杂或只能以黑盒方式求函数值时，可以用最近两步的差商近似导数：

$$
f'(x_n) \approx \frac{f(x_n) - f(x_{n-1})}{x_n - x_{n-1}}.
$$

将其代入 Newton 格式，就得到**割线法（secant method）**：

$$
x_{n+1} = x_n - f(x_n)\,\frac{x_n - x_{n-1}}{f(x_n) - f(x_{n-1})}.
$$

几何上，$x_{n+1}$ 就是过曲线上两点 $\bigl(x_{n-1}, f(x_{n-1})\bigr)$ 与 $\bigl(x_n, f(x_n)\bigr)$ 的割线与 $x$ 轴的交点。它需要两个初值 $x_0, x_1$，每步只需计算一次新的函数值 $f(x_n)$。

### 差商的定义与中值引理

为了简洁地分析割线法误差，引入**差商（divided difference）**记号（一般 $n$ 阶差商及其系统性质将在[第 5 章](05-polynomial-interpolation.md)展开）。

> [!IMPORTANT]
> **Definition 3.2（一阶与二阶差商）**
>
> - 对互异两点 $a, b$，定义**一阶差商（first divided difference）**：
>
>     $$
>     f[a, b] \triangleq \frac{f(b) - f(a)}{b - a} = \frac{f(a) - f(b)}{a - b} = f[b, a].
>     $$
>
> - 对互异三点 $a, b, c$，定义**二阶差商（second divided difference）**：
>
>     $$
>     f[a, b, c] \triangleq \frac{f[b, c] - f[a, b]}{c - a}.
>     $$
>
> 差商关于节点次序完全**对称（symmetric）**：
>
> $$
> f[a, b, c] = f[b, a, c] = f[c, b, a] = \cdots
> $$
>
> （将二阶差商展开为 $f(a), f(b), f(c)$ 的线性组合后，各项系数在节点任意置换下保持不变。）

一阶差商直接由 Lagrange 中值定理给出：$f[x_n, x_{n-1}] = f'(\xi)$，其中 $\xi$ 介于 $x_n$ 与 $x_{n-1}$ 之间。二阶差商有对应的中值结论。

> [!IMPORTANT]
> **Lemma 3.1（二阶差商中值定理）**
>
> 设 $a, b, c$ 互不相同且 $f \in C^2$，则存在介于 $\min(a, b, c)$ 与 $\max(a, b, c)$ 之间的点 $\xi$，使得
>
> $$
> f[a, b, c] = \frac{1}{2} f''(\xi).
> $$

*证明*：构造以 $a, b, c$ 为节点的二次插值多项式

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

### 误差递推式与黄金分割比收敛阶

用一阶差商改写割线法公式：$x_{n+1} = x_n - \dfrac{f(x_n)}{f[x_n, x_{n-1}]}$。因为 $f(\alpha) = 0$，利用一阶差商定义把 $f(x_n)$ 写成

$$
f(x_n) = f(\alpha) + f[x_n, \alpha](x_n - \alpha) = f[x_n, \alpha](x_n - \alpha).
$$

代入迭代式并两边减去 $\alpha$：

$$
\begin{aligned}
x_{n+1} - \alpha
&= x_n - \alpha - \frac{f[x_n, \alpha](x_n - \alpha)}{f[x_n, x_{n-1}]} \\
&= (x_n - \alpha)\left(1 - \frac{f[x_n, \alpha]}{f[x_n, x_{n-1}]}\right) \\
&= (x_n - \alpha)\,\frac{f[x_n, x_{n-1}] - f[x_n, \alpha]}{f[x_n, x_{n-1}]}.
\end{aligned}
$$

再借助二阶差商的对称性，交换前两个节点：

$$
f[x_n, x_{n-1}, \alpha] = f[x_{n-1}, x_n, \alpha]
= \frac{f[x_n, \alpha] - f[x_{n-1}, x_n]}{\alpha - x_{n-1}}
= \frac{f[x_n, x_{n-1}] - f[x_n, \alpha]}{x_{n-1} - \alpha}.
$$

将分子替换为 $(x_{n-1} - \alpha)f[x_n, x_{n-1}, \alpha]$，并代入一阶与二阶差商的中值公式，得到割线法的核心误差恒等式：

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

> [!IMPORTANT]
> **Theorem 3.2（压缩映射定理）**
>
> 设 $g: [a, b] \to [a, b]$ 为**压缩映射（contractive mapping）**，即存在常数 $0 \le \lambda < 1$，使得对任意 $x, y \in [a, b]$ 都有
>
> $$
> |g(x) - g(y)| \le \lambda |x - y|.
> $$
>
> 则 $g$ 在 $[a, b]$ 上存在唯一不动点 $\alpha$，且对任意初值 $x_0 \in [a, b]$，不动点迭代 $x_{n+1} = g(x_n)$ 至少 Q-线性收敛于 $\alpha$。

*证明*：压缩映射必然连续，故由介值定理存在不动点 $\alpha \in [a, b]$。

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

> [!NOTE]
> **Example 3.2（Halley 法的局部三次收敛）**
>
> 先验证正不动点为 $\alpha = \sqrt{R}$：
>
> $$
> g(\alpha) = \alpha
> \iff \frac{\alpha(\alpha^2 + 3R)}{3\alpha^2 + R} = \alpha
> \iff \alpha^2 + 3R = 3\alpha^2 + R
> \iff 2\alpha^2 = 2R
> \iff \alpha = \sqrt{R}.
> $$
>
> 对 $g(x)$ 求导可得 $g'(x) = \dfrac{3(x^2 - R)^2}{(3x^2 + R)^2}$，因而在 $\alpha = \sqrt{R}$ 处有 $g'(\alpha) = 0$、$g''(\alpha) = 0$ 且 $g'''(\alpha) \neq 0$。在 $\alpha$ 处做三阶 Taylor 展开：
>
> $$
> \begin{aligned}
> |x_{n+1} - \alpha|
> &= |g(x_n) - g(\alpha)| \\
> &= \left|\underbrace{g'(\alpha)}_{0}(x_n - \alpha) + \frac{1}{2}\underbrace{g''(\alpha)}_{0}(x_n - \alpha)^2 + \frac{1}{6}g'''(\xi)(x_n - \alpha)^3\right| \\
> &\le \frac{1}{6}|g'''(\xi)|\,|x_n - \alpha|^3.
> \end{aligned}
> $$
>
> 因此 $|x_{n+1} - \sqrt{R}| \le C|x_n - \sqrt{R}|^3$，具有**局部三次收敛（locally cubic convergence）**。

一般地，若不动点迭代函数 $g \in C^p$ 在不动点 $\alpha$ 处满足 $g'(\alpha) = g''(\alpha) = \cdots = g^{(p-1)}(\alpha) = 0$ 且 $g^{(p)}(\alpha) \neq 0$，则该迭代在 $\alpha$ 附近具有局部 $p$ 阶收敛。

---

## 高维 Newton 法

考虑高维非线性方程组：给定映射 $F: \mathbb{R}^d \to \mathbb{R}^d$，寻找 $\vec{\alpha} \in \mathbb{R}^d$ 使得 $F(\vec{\alpha}) = \vec{0}$。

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

### 局部二次收敛定理与证明

与一维情形平行，将 $\vec{0} = F(\vec{\alpha})$ 在 $\vec{x}_n$ 处做二阶 Taylor 展开，线性项恰好抵消，给出直观上的二次收敛 $\vec{x}_{n+1} - \vec{\alpha} = DF(\vec{x}_n)^{-1}\vec{R}_2$，其中 $\|\vec{R}_2\| = O(\|\vec{x}_n - \vec{\alpha}\|^2)$。为了避开高维三阶张量记号并严格补全邻域封闭性，下面用沿线段的一元积分给出完整证明。

> [!IMPORTANT]
> **Theorem 3.3（高维 Newton 法的局部二次收敛）**
>
> 设 $F: \mathbb{R}^d \to \mathbb{R}^d$ 为 $C^2$ 映射，$F(\alpha) = 0$ 且 $DF(\alpha)$ 可逆。则存在半径 $\delta > 0$ 与常数 $M > 0$，使得只要初值满足 $\|x_0 - \alpha\| < \delta$，迭代序列 $\{x_n\}$ 就始终留在球 $B(\alpha, \delta)$ 内并满足
>
> $$
> \|x_{n+1} - \alpha\| \le M\|x_n - \alpha\|^2.
> $$

*证明*：先将单步误差改写为积分形式。构造一元向量值函数 $g(t) = F\bigl(\alpha + t(x_n - \alpha)\bigr)$（$t \in [0, 1]$），有 $g(0) = F(\alpha) = 0$，$g(1) = F(x_n)$。由微积分基本定理：

$$
F(x_n) = g(1) = g(0) + \int_0^1 g'(t)\,dt
= \int_0^1 DF\bigl(\alpha + t(x_n - \alpha)\bigr)(x_n - \alpha)\,dt.
$$

将 $DF(x_n)^{-1}$ 提出来，得到

$$
\begin{aligned}
x_{n+1} - \alpha
&= DF(x_n)^{-1}\bigl[DF(x_n)(x_n - \alpha) - F(x_n)\bigr] \\
&= DF(x_n)^{-1}\int_0^1 \Bigl[DF(x_n) - DF\bigl(\alpha + t(x_n - \alpha)\bigr)\Bigr](x_n - \alpha)\,dt.
\end{aligned}
$$

两边取 2-范数，依次使用算子范数相容性 $\|Av\| \le \|A\|\,\|v\|$ 与向量积分三角不等式 $\left\|\int_0^1 \vec{v}(t)\,dt\right\| \le \int_0^1 \|\vec{v}(t)\|\,dt$：

$$
\begin{aligned}
\|x_{n+1} - \alpha\|
&\le \|DF(x_n)^{-1}\|\int_0^1 \Bigl\|DF(x_n) - DF\bigl(\alpha + t(x_n - \alpha)\bigr)\Bigr\|\,dt\,\|x_n - \alpha\|.
\end{aligned}
$$

下面分两步控制积分项和逆矩阵范数：

1. **控制 $DF$ 的差值**：由于 $F \in C^2$，Jacobi 矩阵 $DF$ 在某个闭球 $B(\alpha, \delta_1) = \{v \in \mathbb{R}^d : \|v - \alpha\| \le \delta_1\}$ 上满足 Lipschitz 条件，即存在常数 $L > 0$，使得对任意 $x, y \in B(\alpha, \delta_1)$ 都有 $\|DF(x) - DF(y)\| \le L\|x - y\|$。当 $x_n \in B(\alpha, \delta_1)$ 时，由 $x_n - [\alpha + t(x_n - \alpha)] = (1 - t)(x_n - \alpha)$ 可得

    $$
    \begin{aligned}
    \|x_{n+1} - \alpha\|
    &\le \|DF(x_n)^{-1}\|\left(\int_0^1 L(1 - t)\|x_n - \alpha\|\,dt\right)\|x_n - \alpha\| \\
    &= \frac{L\|DF(x_n)^{-1}\|}{2}\|x_n - \alpha\|^2.
    \end{aligned}
    $$

2. **控制 $\|DF(x_n)^{-1}\|$**：利用 Neumann 级数性质（[第 2 章](02-stability-and-condition-number.md) Lemma 2.1）：若 $A$ 可逆且 $\|B\| < \frac{1}{\|A^{-1}\|}$，则 $\|A^{-1}B\| \le \|A^{-1}\|\,\|B\| < 1$，从而 $A + B = A(I + A^{-1}B)$ 可逆且逆矩阵范数有界。令 $A = DF(\alpha)$、$B = DF(x) - DF(\alpha)$，由 $DF$ 的连续性可知存在 $\delta_2 > 0$ 与常数 $\tilde{L} > 0$，使得对任意 $x \in B(\alpha, \delta_2)$，$DF(x)$ 可逆且 $\|DF(x)^{-1}\| \le \tilde{L}$。

合并两步，令 $M = \dfrac{L\tilde{L}}{2}$，取

$$
\delta = \min\!\left(\frac{1}{M},\, \delta_1,\, \delta_2\right).
$$

若 $\|x_0 - \alpha\| < \delta$，则 $M\|x_0 - \alpha\| < 1$，因此

$$
\|x_1 - \alpha\| \le \bigl(M\|x_0 - \alpha\|\bigr)\|x_0 - \alpha\| < \|x_0 - \alpha\| < \delta.
$$

由数学归纳法，所有迭代点 $x_1, x_2, \dots, x_n, \dots$ 均落在 $B(\alpha, \delta)$ 内，且满足 $\|x_{n+1} - \alpha\| \le M\|x_n - \alpha\|^2$，从而二次收敛于 $\alpha$。$\square$

### 无约束优化中的 Newton 法

对于光滑标量目标函数的无约束优化问题 $\min_{x \in \mathbb{R}^d} f(x)$，一阶必要条件是寻找驻点 $\nabla f(\alpha) = \vec{0}$。令 $F(x) = \nabla f(x) = \left(\frac{\partial f}{\partial x_1}, \dots, \frac{\partial f}{\partial x_d}\right)^T$，其 Jacobi 矩阵就是 $f$ 的 **Hessian 矩阵（Hessian matrix）**：

$$
H(x) = DF(x) = \left(\frac{\partial^2 f}{\partial x_i \partial x_j}(x)\right)_{1 \le i, j \le d}.
$$

代入高维 Newton 格式，即得优化中的 Newton 法：

$$
x_{n+1} = x_n - H(x_n)^{-1}\nabla f(x_n).
$$

---

## 相关笔记

- 数学分析的[微分中值定理及其应用](../analysis/05-mean-value-theorems.md)给出了 Taylor 展开与中值定理，是一维 Newton 法局部二阶收敛证明的分析基础。
- 数学分析的[多元函数的微分学](../analysis/12-multivariable-differentiation.md)介绍了 Jacobi 矩阵与多元微分的线性逼近，直接支撑高维 Newton 法。

---

## 参考资料

1. 课堂手写笔记：`Oct-8-2026.pdf`、`Oct-15-2026.pdf` 与 `Oct-22-2026.pdf` 前半部分（二分法、一维 Newton 法及其局部二次收敛定理与发散反例、Q-收敛与 R-收敛、割线法差商误差递推与 Fibonacci 黄金分割比阶收敛证明、压缩映射定理、Halley 法三次收敛，以及高维 Newton 法局部二次收敛的积分余项证明与优化 Newton 格式；对 `Oct-8` 第 1 页 `sgn(c_n)` 笔误与第 6 页绝对值符号、`Oct-15` 第 4 页 Binet 公式指数偏移 $n \to n+1$ 做了修正）。
2. 课程讲义：Qinghai Zhang, *Notes on Numerical Analysis and Numerical Methods for Differential Equations* (Spring 2026), Chapter 4（用于核对章节结构、术语译名与高维余项表述）。
