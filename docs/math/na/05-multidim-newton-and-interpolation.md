---
title: 高维 Newton 法收敛证明与多项式插值
up: index.md
tags:
  - 数值分析
  - 方程求根
  - 多项式插值
---

# 第 5 讲：高维 Newton 法收敛证明与多项式插值

> 本讲前半部分借助微积分基本定理和矩阵求逆扰动界，给出高维 Newton 法局部二次收敛的严格证明，并写出无约束优化中的 Newton 格式；后半部分转入多项式插值，证明插值多项式的存在唯一性与误差余项公式，并引出 Lagrange 插值与 Newton 差商插值两种构造形式。

---

## 高维 Newton 法的局部二次收敛证明

### 积分余项与局部二次收敛定理

设 $F: \mathbb{R}^d \to \mathbb{R}^d$ 满足 $F \in C^2$，$F(\alpha) = 0$，且 Jacobi 矩阵 $DF(\alpha) = \left(\frac{\partial F_i}{\partial x_j}(\alpha)\right)_{1 \le i, j \le d}$ 可逆。考察高维 Newton 迭代

$$
x_{n+1} = x_n - DF(x_n)^{-1} F(x_n).
$$

为了避开高维三阶张量记号，可以用沿线段的一元积分把 $F(x_n)$ 表示出来。

!!! theorem math-env numbered "Theorem 5.1（高维 Newton 法的局部二次收敛）"
    设 $F: \mathbb{R}^d \to \mathbb{R}^d$ 为 $C^2$ 映射，$F(\alpha) = 0$ 且 $DF(\alpha)$ 可逆。则存在半径 $\delta > 0$ 与常数 $M > 0$，使得只要初值满足 $\|x_0 - \alpha\| < \delta$，迭代序列 $\{x_n\}$ 就始终留在球 $B(\alpha, \delta)$ 内并满足

    $$
    \|x_{n+1} - \alpha\| \le M\|x_n - \alpha\|^2.
    $$

**证明**：先将单步误差改写为积分形式。构造一元向量值函数 $g(t) = F\bigl(\alpha + t(x_n - \alpha)\bigr)$（$t \in [0, 1]$），有 $g(0) = F(\alpha) = 0$，$g(1) = F(x_n)$。由微积分基本定理：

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

2. **控制 $\|DF(x_n)^{-1}\|$**：利用 Neumann 级数性质（第 2 讲 Lemma 2.1）：若 $A$ 可逆且 $\|B\| < \frac{1}{\|A^{-1}\|}$，则 $\|A^{-1}B\| \le \|A^{-1}\|\,\|B\| < 1$，从而 $A + B = A(I + A^{-1}B)$ 可逆且逆矩阵范数有界。令 $A = DF(\alpha)$、$B = DF(x) - DF(\alpha)$，由 $DF$ 的连续性可知存在 $\delta_2 > 0$ 与常数 $\tilde{L} > 0$，使得对任意 $x \in B(\alpha, \delta_2)$，$DF(x)$ 可逆且 $\|DF(x)^{-1}\| \le \tilde{L}$。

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

## 多项式插值与误差公式

### 插值多项式的存在唯一性

给定 $n + 1$ 个互不相同的**节点（node）** $x_0, x_1, \dots, x_n$ 及函数值 $f(x_0), f(x_1), \dots, f(x_n)$，希望找一个次数不超过 $n$ 的多项式 $p \in \mathcal{P}_n$ 经过所有给定点，即满足 $p(x_i) = f(x_i)$（$i = 0, 1, \dots, n$）。这样的 $p$ 称为 $f$ 在这些节点上的**插值多项式（interpolation polynomial）**。

!!! theorem math-env numbered "Theorem 5.2（插值多项式的存在唯一性）"
    对任意 $n + 1$ 个互不相同的节点 $x_0, x_1, \dots, x_n$ 和任意给定函数值 $f(x_0), \dots, f(x_n)$，存在唯一的多项式 $p \in \mathcal{P}_n$，使得 $p(x_i) = f(x_i)$ 对所有 $i = 0, 1, \dots, n$ 成立。

**证明**：设 $p(x) = a_0 + a_1 x + \cdots + a_n x^n$，插值条件等价于关于系数向量 $(a_0, a_1, \dots, a_n)^T$ 的线性方程组

$$
\begin{bmatrix}
1 & x_0 & \cdots & x_0^n \\
1 & x_1 & \cdots & x_1^n \\
\vdots & \vdots & \ddots & \vdots \\
1 & x_n & \cdots & x_n^n
\end{bmatrix}
\begin{bmatrix}
a_0 \\ a_1 \\ \vdots \\ a_n
\end{bmatrix}
=
\begin{bmatrix}
f(x_0) \\ f(x_1) \\ \vdots \\ f(x_n)
\end{bmatrix}.
$$

系数矩阵是 Vandermonde 矩阵，其行列式为

$$
\det = \prod_{0 \le i < j \le n} (x_j - x_i).
$$

因为所有节点互不相同，行列式非零，方程组有唯一解，即插值多项式存在且唯一。$\square$

### 线性插值误差

先以最简单的两点线性插值（$n = 1$）建立直觉：已知 $p(a) = f(a)$、$p(b) = f(b)$，线性插值多项式为

$$
p(x) = f(a)\frac{x - b}{a - b} + f(b)\frac{x - a}{b - a}.
$$

误差 $f(x) - p(x)$ 在 $a$ 和 $b$ 处均为 $0$，自然猜测它带有因子 $(x - a)(x - b)$。如果 $f \in \mathcal{P}_2$，那么 $f(x) - p(x) = C(x - a)(x - b)$，两边求二阶导数（注意 $p'' \equiv 0$）得 $f'' = 2C$，即 $C = \frac{1}{2}f''$。对一般 $C^2$ 函数，只需把常数 $f''$ 换成中值点处的 $f''(\xi)$：

$$
f(x) - p(x) = \frac{f''(\xi)}{2}(x - a)(x - b), \qquad \xi = \xi(x) \in (a, b).
$$

在区间 $[a, b]$ 上取最大模范数（记 $\|f - p\|_{C[a,b]} = \|f - p\|_{L^\infty[a,b]} = \max_{a \le x \le b} |f(x) - p(x)|$），记 $M = \max_{a \le \xi \le b} |f''(\xi)|$，结合 $\max_{a \le x \le b} |(x - a)(x - b)| = \left(\frac{b - a}{2}\right)^2$，立即得到线性插值的一致误差界：

$$
\|f - p\|_{C[a,b]} \le \frac{M}{8}(b - a)^2.
$$

### 一般次数插值误差与 Runge 现象

记节点多项式 $\pi_{n+1}(x) = (x - x_0)(x - x_1)\cdots(x - x_n)$。上述推导可以原样推广到任意次数 $n$。

!!! theorem math-env numbered "Theorem 5.3（多项式插值余项定理）"
    设节点 $a = x_0 < x_1 < \cdots < x_n = b$，$f \in C^{n+1}[a, b]$，$p_n \in \mathcal{P}_n$ 为 $f$ 在这些节点上的插值多项式。则对任意 $x \in [a, b]$，存在 $\xi = \xi(x) \in (a, b)$，使得

    $$
    f(x) - p_n(x) = \frac{f^{(n+1)}(\xi)}{(n + 1)!}\,\pi_{n+1}(x).
    $$

**证明**：当 $x = x_i$ 时两端均为 $0$，结论平凡成立。固定 $x \in [a, b] \setminus \{x_0, \dots, x_n\}$，构造辅助函数

$$
g(t) = p_n(t) + \frac{C}{(n + 1)!}\,\pi_{n+1}(t),
$$

其中常数 $C$ 选取为使 $g(x) = f(x)$ 成立的值：

$$
C = \frac{f(x) - p_n(x)}{\pi_{n+1}(x)}(n + 1)!.
$$

此时 $g(t) - f(t)$ 在 $[a, b]$ 上共有 $n + 2$ 个互异零点（$x_0, x_1, \dots, x_n$ 与 $x$）。对 $g - f$ 连续应用 $n + 1$ 次 Rolle 定理，必存在 $\xi \in (a, b)$ 使得 $g^{(n+1)}(\xi) = f^{(n+1)}(\xi)$。由于 $p_n^{(n+1)} \equiv 0$ 且 $\pi_{n+1}^{(n+1)} \equiv (n + 1)!$，有 $g^{(n+1)}(\xi) = C$，即 $C = f^{(n+1)}(\xi)$，代回 $C$ 的定义即得证。$\square$

由此立刻得到插值误差的粗略上界（记 $M_n = \max_{a \le \xi \le b} |f^{(n+1)}(\xi)|$，并利用 $\|\pi_{n+1}\|_{C[a,b]} \le (b - a)^{n+1}$）：

$$
\|f - p_n\|_{C[a,b]} \le \frac{M_n}{(n + 1)!}\,\|\pi_{n+1}\|_{C[a,b]} \le \frac{M_n}{(n + 1)!}(b - a)^{n+1}.
$$

节点加密（$n \to \infty$）是否一定保证 $\|f - p_n\|_{C[a,b]} \to 0$？这取决于高阶导数 $M_n$ 的增长速度：

- 若存在统一常数 $M$ 使得 $M_n \le M$（例如 $f(x) = \sin x$，$M_n \le 1$），则随着 $n \to \infty$，分母 $(n + 1)!$ 压倒一切，$\|f - p_n\|_{C[a,b]} \to 0$ 且收敛极快。
- 若 $M_n$ 增长过快，高次插值反而会发散。经典的 **Runge 例子**是区间 $[-1, 1]$ 上的光滑函数

    $$
    f(x) = \frac{1}{1 + 25x^2},
    $$

    其高阶导数增长极快（$M_n \gg 1$），在等距节点上随 $n \to \infty$ 时 $\|f - p_n\|_{C[-1,1]} \not\to 0$，区间端点附近会出现剧烈振荡。

---

## Lagrange 插值与 Newton 插值

直接解 Vandermonde 方程组不仅计算量大，而且矩阵高度病态。实际构造插值多项式主要使用两种显式基底：Lagrange 基底和 Newton 基底。

### Lagrange 插值公式

对每个节点 $x_k$（$k = 0, 1, \dots, n$），构造第 $k$ 个 **Lagrange 插值基函数（Lagrange interpolation polynomial basis）**：

$$
\ell_k(x) = \frac{(x - x_0)\cdots(x - x_{k-1})(x - x_{k+1})\cdots(x - x_n)}{(x_k - x_0)\cdots(x_k - x_{k-1})(x_k - x_{k+1})\cdots(x_k - x_n)}
= \frac{\pi_{n+1}(x)}{(x - x_k)\pi'_{n+1}(x_k)}.
$$

这组 $n$ 次多项式满足 Kronecker 记号性质：

$$
\ell_i(x_j) = \delta_{ij} = \begin{cases} 1, & j = i, \\ 0, & j \neq i. \end{cases}
$$

由 $\ell_i(x_j) = \delta_{ij}$ 容易推出 $\{\ell_0, \ell_1, \dots, \ell_n\}$ 线性无关，因此张成整个多项式空间 $\mathcal{P}_n = \mathrm{span}\{\ell_0, \ell_1, \dots, \ell_n\}$。直接按函数值线性组合，即得 **Lagrange 插值公式**：

$$
p_n(x) = f(x_0)\ell_0(x) + f(x_1)\ell_1(x) + \cdots + f(x_n)\ell_n(x) = \sum_{k=0}^{n} f(x_k)\ell_k(x).
$$

在每个节点 $x_i$ 上，和式中只有第 $i$ 项非零且等于 $f(x_i) \cdot 1$，因此自动满足 $p_n(x_i) = f(x_i)$。

### Newton 插值公式与高阶差商

Lagrange 插值在新增节点时需要重算所有基函数。如果希望按节点逐次递推更新，可以采用 Newton 插值基底 $\pi_0(x) \equiv 1$，$\pi_k(x) = (x - x_0)(x - x_1)\cdots(x - x_{k-1})$（$k \ge 1$）。

!!! definition math-env numbered "Definition 5.1（$n$ 阶差商）"
    规定零阶差商 $f[x_0] = f(x_0)$，一阶差商 $f[x_0, x_1] = \dfrac{f(x_1) - f(x_0)}{x_1 - x_0}$。对 $n \ge 2$，递归定义 **$n$ 阶差商（$n$-th divided difference）**：

    $$
    f[x_0, x_1, \dots, x_n] \triangleq \frac{f[x_0, x_1, \dots, x_{n-1}] - f[x_0, x_1, \dots, x_{n-2}, x_n]}{x_{n-1} - x_n}.
    $$

用高阶差商作系数，写出 **Newton 插值公式**：

$$
\begin{aligned}
p_n(x) &= f(x_0) + f[x_0, x_1](x - x_0) + \cdots + f[x_0, x_1, \dots, x_n]\,\pi_n(x) \\
&= \sum_{k=0}^{n} f[x_0, \dots, x_k]\,\pi_k(x).
\end{aligned}
$$

例如 $n = 2$ 时，

$$
p_2(x) = f(x_0) + f[x_0, x_1](x - x_0) + f[x_0, x_1, x_2](x - x_0)(x - x_1),
$$

这正是第 4 讲证明二阶差商中值引理时用到的二次插值多项式。

Newton 形式的最大优势在于递推性：增加一个新节点 $x_{n+1}$ 时，只需在原多项式末尾补加一项：

$$
p_{n+1}(x) = p_n(x) + f[x_0, x_1, \dots, x_{n+1}]\,\pi_{n+1}(x).
$$

因为 $\pi_{n+1}(x_i) = 0$（$0 \le i \le n$），新增项不会破坏前 $n + 1$ 个节点的插值条件；关于 $p_{n+1}(x_{n+1}) = f(x_{n+1})$ 的归纳证明将在下一讲继续完成。

---

## 参考资料

1. 课堂手写笔记：`Oct-22-2026.pdf`（本讲全部内容取自课堂板书，包括高维 Newton 法的积分余项收敛证明、优化中的 Newton 法、Vandermonde 存在唯一性证明、线性与 $n$ 次插值误差余项证明、Runge 例子、Lagrange 插值基与 Newton 差商插值；补全了第 4 页 Hessian 矩阵二阶偏导记号 $\partial^2 f$，并将第 10 页余项证明中手误写成的“使用 $n+2$ 次 Rolle 定理”修正为“$n+1$ 次 Rolle 定理”）。
2. 课程讲义：Qinghai Zhang, *Notes on Numerical Analysis and Numerical Methods for Differential Equations* (Spring 2026)（用于核对术语译名与插值余项表述）。
