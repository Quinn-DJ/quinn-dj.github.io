---
title: 非线性方程求根：二分法、Newton 法与割线法
up: index.md
tags:
  - 数值分析
  - 方程求根
  - 收敛阶
---

# 第 3 讲：非线性方程求根：二分法、Newton 法与割线法

> 给定区间上的连续函数 $f: I \subset \mathbb{R} \to \mathbb{R}$，求解 $f(\alpha) = 0$ 是数值计算最基本的问题之一。本讲依次介绍二分法、Newton 法和割线法，推导 Newton 法的局部二次收敛定理，区分 Q-收敛阶与 R-线性收敛，并通过差商建立割线法的误差递推式。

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

!!! theorem math-env numbered "Theorem 3.1（Newton 法的局部收敛性）"
    设 $f: I \to \mathbb{R}$ 为 $C^2$ 函数，$\alpha$ 是 $f$ 的单根（即 $f(\alpha) = 0$ 且 $f'(\alpha) \neq 0$）。则存在 $\delta > 0$，使得只要初值满足 $|x_0 - \alpha| < \delta$，Newton 法生成的序列 $\{x_n\}$ 就收敛于 $\alpha$，且存在常数 $K > 0$ 与 $0 < C < 1$，满足

    $$
    |x_n - \alpha| \le K C^{2^n}.
    $$

**证明**：因为 $f'$ 连续且 $f'(\alpha) \neq 0$，存在 $\tilde{\delta} > 0$ 使得 $f'(x) \neq 0$ 在闭区间 $[\alpha - \tilde{\delta}, \alpha + \tilde{\delta}] \subset I$ 上成立。定义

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

Theorem 3.1 只保证**局部**收敛。如果初值选得不够近，即便函数光滑单调且只有唯一单根，Newton 法也可能直接发散。

!!! example math-env numbered "Example 3.1（Newton 法发散的例子）"
    考虑函数

    $$
    f(x) = \frac{x}{\sqrt{1 + x^2}},
    $$

    其导数为

    $$
    f'(x) = \frac{\sqrt{1 + x^2} - \dfrac{x^2}{\sqrt{1 + x^2}}}{1 + x^2} = \frac{1}{(1 + x^2)^{3/2}} > 0.
    $$

    函数在 $\mathbb{R}$ 上严格递增，唯一零点为 $\alpha = 0$。写出 Newton 迭代公式：

    $$
    x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}
    = x_n - \frac{\dfrac{x_n}{\sqrt{1 + x_n^2}}}{\dfrac{1}{(1 + x_n^2)^{3/2}}}
    = x_n - x_n(1 + x_n^2) = -x_n^3.
    $$

    迭代行为完全取决于初值 $|x_0|$：

    - $|x_0| < 1$ 时，$x_n \to 0$（且呈三次收敛）；
    - $|x_0| = 1$ 时，序列在 $1$ 和 $-1$ 之间振荡；
    - $|x_0| > 1$（例如 $x_0 = 2$）时，$|x_n| = |x_0|^{3^n} \to +\infty$，迭代剧烈发散。

---

## 收敛阶：Q-收敛与 R-收敛

为了定量比较不同求根算法的快慢，数值分析用**收敛阶（order of convergence）**刻画误差衰减速率。

!!! definition math-env numbered "Definition 3.1（Q-收敛阶与 R-线性收敛）"
    设序列 $\{x_n\}$ 收敛于 $\alpha$。

    1. **Q-阶收敛（Q-order convergence）**：若存在 $p \ge 1$ 与常数 $C > 0$（当 $p = 1$ 时要求 $0 < C < 1$），使得

        $$
        \lim_{n \to \infty} \frac{|x_{n+1} - \alpha|}{|x_n - \alpha|^p} = C,
        $$

        则称 $\{x_n\}$ 以 **Q-阶 $p$** 收敛于 $\alpha$。特别地：

        - 若存在 $M < 1$ 使得 $|x_{n+1} - \alpha| \le M|x_n - \alpha|$，称至少 **Q-线性（Q-linearly）**收敛；
        - 若存在 $M > 0$ 使得 $|x_{n+1} - \alpha| \le M|x_n - \alpha|^2$，称至少 **Q-二次（Q-quadratically）**收敛（若还需 $|x_0 - \alpha| < 1/M$，则称局部二次收敛）。

    2. **R-线性收敛（R-linear convergence）**：若存在常数 $K > 0$ 与 $0 < C < 1$，使得对所有 $n$ 有

        $$
        |x_n - \alpha| \le K C^n,
        $$

        也称 $\{x_n\}$（在 R 意义下）线性收敛于 $\alpha$。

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

## 割线法与差商

Newton 法每一步都要计算导数 $f'(x_n)$。当导数表达式复杂或只能以黑盒方式求函数值时，可以用最近两步的差商近似导数：

$$
f'(x_n) \approx \frac{f(x_n) - f(x_{n-1})}{x_n - x_{n-1}}.
$$

将其代入 Newton 格式，就得到**割线法（secant method）**：

$$
x_{n+1} = x_n - f(x_n)\,\frac{x_n - x_{n-1}}{f(x_n) - f(x_{n-1})}.
$$

几何上，$x_{n+1}$ 就是过曲线上两点 $\bigl(x_{n-1}, f(x_{n-1})\bigr)$ 与 $\bigl(x_n, f(x_n)\bigr)$ 的割线与 $x$ 轴的交点。它需要两个初值 $x_0, x_1$，每步只需计算一次新的函数值 $f(x_n)$。

### 差商的定义与对称性

为了简洁地分析割线法误差，引入**差商（divided difference）**记号。

!!! definition math-env numbered "Definition 3.2（一阶与二阶差商）"
    - 对互异两点 $a, b$，定义**一阶差商（first divided difference）**：

        $$
        f[a, b] \triangleq \frac{f(b) - f(a)}{b - a} = \frac{f(a) - f(b)}{a - b} = f[b, a].
        $$

    - 对互异三点 $a, b, c$，定义**二阶差商（second divided difference）**：

        $$
        f[a, b, c] \triangleq \frac{f[b, c] - f[a, b]}{c - a}.
        $$

    差商关于节点次序完全**对称（symmetric）**：

    $$
    f[a, b, c] = f[b, a, c] = f[c, b, a] = \cdots
    $$

    （将二阶差商展开为 $f(a), f(b), f(c)$ 的线性组合后，各项系数在节点任意置换下保持不变。）

### 割线法的误差递推式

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

将分子替换为 $(x_{n-1} - \alpha)f[x_n, x_{n-1}, \alpha]$，得到割线法的核心误差恒等式：

$$
x_{n+1} - \alpha = (x_n - \alpha)(x_{n-1} - \alpha)\,\frac{f[x_n, x_{n-1}, \alpha]}{f[x_n, x_{n-1}]}.
$$

这个式子把当前步误差与前两步误差的乘积联系了起来，是下一讲推导割线法超线性收敛阶（黄金分割比 $\frac{1+\sqrt{5}}{2}$）的出发点。

---

## 参考资料

1. 课堂手写笔记：`Oct-8-2026.pdf`（本讲全部内容均取自课堂板书，包括二分法、Newton 法及其局部二次收敛定理证明、发散反例 $x/\sqrt{1+x^2}$、Q-阶与 R-线性收敛对比、收敛阶数值估算公式以及利用差商推导割线法误差递推式；对第 1 页伪代码中简写的 `sgn(c_n)` 补全为 `sgn(f(c_n))`，并在第 6 页 Newton 法极限比值处补加了绝对值符号）。
2. 课程讲义：Qinghai Zhang, *Notes on Numerical Analysis and Numerical Methods for Differential Equations* (Spring 2026)（用于核对术语译名与收敛阶定义）。
