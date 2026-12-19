---
title: 多项式插值
up: 04-uniform-approximation.md
tags:
  - 数值分析
  - 多项式插值
  - 误差分析
---

# 第 5 章：多项式插值

> 对应讲义 Ch. 6（Polynomial Interpolation）。本章证明代数插值多项式的存在唯一性与误差余项公式，通过 Runge 例子说明高次等距插值的振荡风险及最优节点选择；随后系统推导 Lagrange 插值基、Newton 差商插值的归纳证明与四条核心性质，建立等距节点上差商与有限差分的联系，最后介绍 Hermite 插值与分段三次 Hermite 插值的四阶误差界。

---

## 多项式插值与误差公式

### 插值多项式的存在唯一性

给定 $n + 1$ 个互不相同的**节点（node）** $x_0, x_1, \dots, x_n$ 及函数值 $f(x_0), f(x_1), \dots, f(x_n)$，希望找一个次数不超过 $n$ 的多项式 $p \in \mathcal{P}_n$ 经过所有给定点，即满足 $p(x_i) = f(x_i)$（$i = 0, 1, \dots, n$）。这样的 $p$ 称为 $f$ 在这些节点上的**插值多项式（interpolation polynomial）**。

> [!IMPORTANT]
> **Theorem 5.1（插值多项式的存在唯一性）**
>
> 对任意 $n + 1$ 个互不相同的节点 $x_0, x_1, \dots, x_n$ 和任意给定函数值 $f(x_0), \dots, f(x_n)$，存在唯一的多项式 $p \in \mathcal{P}_n$，使得 $p(x_i) = f(x_i)$ 对所有 $i = 0, 1, \dots, n$ 成立。

*证明*：设 $p(x) = a_0 + a_1 x + \cdots + a_n x^n$，插值条件等价于关于系数向量 $(a_0, a_1, \dots, a_n)^T$ 的线性方程组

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

### 一般次数插值误差、Runge 现象与最优节点

记节点多项式 $\pi_{n+1}(x) = (x - x_0)(x - x_1)\cdots(x - x_n)$。上述推导可以原样推广到任意次数 $n$。

> [!IMPORTANT]
> **Theorem 5.2（多项式插值余项定理）**
>
> 设节点 $a = x_0 < x_1 < \cdots < x_n = b$，$f \in C^{n+1}[a, b]$，$p_n \in \mathcal{P}_n$ 为 $f$ 在这些节点上的插值多项式。则对任意 $x \in [a, b]$，存在 $\xi = \xi(x) \in (a, b)$，使得
>
> $$
> f(x) - p_n(x) = \frac{f^{(n+1)}(\xi)}{(n + 1)!}\,\pi_{n+1}(x).
> $$

*证明*：当 $x = x_i$ 时两端均为 $0$，结论平凡成立。固定 $x \in [a, b] \setminus \{x_0, \dots, x_n\}$，构造辅助函数

$$
g(t) = p_n(t) + \frac{C}{(n + 1)!}\,\pi_{n+1}(t),
$$

其中常数 $C$ 选取为使 $g(x) = f(x)$ 成立的值：

$$
C = \frac{f(x) - p_n(x)}{\pi_{n+1}(x)}(n + 1)!.
$$

此时 $g(t) - f(t)$ 在 $[a, b]$ 上共有 $n + 2$ 个互异零点（$x_0, x_1, \dots, x_n$ 与 $x$）。对 $g - f$ 连续应用 $n + 1$ 次 Rolle 定理，必存在 $\xi \in (a, b)$ 使得 $g^{(n+1)}(\xi) = f^{(n+1)}(\xi)$。由于 $p_n^{(n+1)} \equiv 0$ 且 $\pi_{n+1}^{(n+1)} \equiv (n + 1)!$，有 $g^{(n+1)}(\xi) = C$，即 $C = f^{(n+1)}(\xi)$，代回 $C$ 的定义即得证。$\square$

由此立刻得到插值误差的一致上界（记 $M_n = \max_{a \le \xi \le b} |f^{(n+1)}(\xi)|$，并利用 $\|\pi_{n+1}\|_{C[a,b]} \le (b - a)^{n+1}$）：

$$
\|f - p_n\|_{C[a,b]} \le \frac{M_n}{(n + 1)!}\,\|\pi_{n+1}\|_{C[a,b]} \le \frac{M_n}{(n + 1)!}(b - a)^{n+1}.
$$

节点加密（$n \to \infty$）是否一定保证 $\|f - p_n\|_{C[a,b]} \to 0$？这取决于高阶导数 $M_n$ 的增长速度：

- 若存在统一常数 $M$ 使得 $M_n \le M$（例如 $f(x) = \sin x$，$M_n \le 1$），则随着 $n \to \infty$，分母 $(n + 1)!$ 压倒一切，$\|f - p_n\|_{C[a,b]} \to 0$ 且收敛极快。
- 若 $M_n$ 增长过快，高次插值反而会发散。经典的 **Runge 例子**是区间 $[-1, 1]$ 上的光滑函数

    $$
    f(x) = \frac{1}{1 + 25x^2},
    $$

    其高阶导数增长极快（$M_n \gg 1$），在等距节点上随 $n \to \infty$ 时 $\|f - p_n\|_{C[-1,1]} \not\to 0$，区间端点附近会出现剧烈振荡。类似地，对 $f(x) = \frac{1}{1 + x^2}$，对恒等式 $f(x)(1 + x^2) \equiv 1$ 用 Leibniz 法则求 $n$ 阶导数：

    $$
    f^{(n)}(x)(1 + x^2) + n f^{(n-1)}(x)(2x) + \binom{n}{2} f^{(n-2)}(x)\cdot 2 \equiv 0.
    $$

    令 $x = 0$ 得 $f^{(n)}(0) + n(n - 1)f^{(n-2)}(0) = 0$，于是对偶数阶导数有 $|f^{(n)}(0)| = n!\,f(0) = n!$，高阶导数范数与阶乘同量级，抵消掉了分母的 $(n + 1)!$。

此时能否把误差压小，关键在于挑选节点 $x_0, \dots, x_n \in [a, b]$，使 $\|\pi_{n+1}\|_{C[a,b]}$ 尽可能小。由[第 4 章](04-uniform-approximation.md) Theorem 4.9（Chebyshev 极小化定理），在 $[-1, 1]$ 上最优节点正是 $(n + 1)$ 次 Chebyshev 多项式 $T_{n+1}(x)$ 的零点 $r_k = \cos\frac{(2k + 1)\pi}{2(n + 1)}$（$0 \le k \le n$），此时 $\|\pi_{n+1}\|_{C[-1,1]} = 2^{-n}$ 达到最小；一般区间 $[a, b]$ 上的最优节点由线性仿射变换 $x_k = \frac{b - a}{2}r_k + \frac{b + a}{2}$ 给出。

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

> [!IMPORTANT]
> **Definition 5.1（$n$ 阶差商）**
>
> 规定零阶差商 $f[x_0] = f(x_0)$，一阶差商 $f[x_0, x_1] = \dfrac{f(x_1) - f(x_0)}{x_1 - x_0}$。对 $n \ge 2$，递归定义 **$n$ 阶差商（$n$-th divided difference）**：
>
> $$
> f[x_0, x_1, \dots, x_n] \triangleq \frac{f[x_0, x_1, \dots, x_{n-1}] - f[x_0, x_1, \dots, x_{n-2}, x_n]}{x_{n-1} - x_n}.
> $$

用高阶差商作系数，写出 **Newton 插值公式**：

$$
\begin{aligned}
p_n(x) &= f(x_0) + f[x_0, x_1](x - x_0) + \cdots + f[x_0, x_1, \dots, x_n]\,\pi_n(x) \\
&= \sum_{k=0}^{n} f[x_0, \dots, x_k]\,\pi_k(x).
\end{aligned}
$$

Newton 形式的最大优势在于递推性：增加一个新节点 $x_{n+1}$ 时，只需在原多项式末尾补加一项：

$$
p_{n+1}(x) = p_n(x) + f[x_0, x_1, \dots, x_{n+1}]\,\pi_{n+1}(x).
$$

> [!IMPORTANT]
> **Theorem 5.3（Newton 插值公式的插值性）**
>
> 对任意互异节点 $x_0, x_1, \dots, x_n$，Newton 插值多项式 $p_n(x)$ 满足 $p_n(x_i) = f(x_i)$（$0 \le i \le n$）。

*证明*：对节点个数作数学归纳法。

- 当 $n = 1$ 时，$p_1(x) = f(x_0) + f[x_0, x_1](x - x_0)$，直接代入得 $p_1(x_0) = f(x_0)$，$p_1(x_1) = f(x_0) + f[x_0, x_1](x_1 - x_0) = f(x_1)$。
- 当 $n = 2$ 时，$p_2(x) = p_1(x) + f[x_0, x_1, x_2](x - x_0)(x - x_1)$，在 $x_0, x_1$ 处自动成立；在 $x_2$ 处代入 $f[x_0, x_1, x_2] = \frac{f[x_0, x_1] - f[x_0, x_2]}{x_1 - x_2}$ 即得 $p_2(x_2) = f(x_2)$。
- 设结论对不超过 $n + 1$ 个节点（次数不超过 $n$）均成立，现考察 $n + 2$ 个节点 $x_0, \dots, x_{n+1}$ 对应的

    $$
    p_{n+1}(x) = p_n(x) + f[x_0, x_1, \dots, x_{n+1}]\,\pi_{n+1}(x).
    $$

    对 $0 \le i \le n$，有 $\pi_{n+1}(x_i) = 0$，由归纳假设立得 $p_{n+1}(x_i) = p_n(x_i) = f(x_i)$。对最后一个节点 $x_{n+1}$，展开最高阶差商并消去因子 $(x_{n+1} - x_n)$：

    $$
    \begin{aligned}
    p_{n+1}(x_{n+1})
    &= p_n(x_{n+1}) + \frac{f[x_0, \dots, x_n] - f[x_0, \dots, x_{n-1}, x_{n+1}]}{x_n - x_{n+1}}\prod_{j=0}^{n}(x_{n+1} - x_j) \\
    &= \sum_{k=0}^{n} f[x_0, \dots, x_k]\,\pi_k(x_{n+1}) \\
    &\quad - \bigl(f[x_0, \dots, x_n] - f[x_0, \dots, x_{n-1}, x_{n+1}]\bigr)\,\pi_n(x_{n+1}) \\
    &= \sum_{k=0}^{n-1} f[x_0, \dots, x_k]\,\pi_k(x_{n+1}) + f[x_0, \dots, x_{n-1}, x_{n+1}]\,\pi_n(x_{n+1}).
    \end{aligned}
    $$

    右端恰好是节点组 $x_0, x_1, \dots, x_{n-1}, x_{n+1}$ 上的 $n$ 次 Newton 插值多项式 $\tilde{p}_n$ 在 $x_{n+1}$ 处的取值。由归纳假设，$\tilde{p}_n(x_{n+1}) = f(x_{n+1})$，归纳完成。$\square$

### 差商的基本性质

利用插值多项式的唯一性，可以顺理成章地导出高阶差商的四条核心性质：

> [!IMPORTANT]
> **Proposition 5.1（差商的对称性、显式公式、中值定理与插值余项）**
>
> 设 $x_0, x_1, \dots, x_n$ 为互异节点，则：
>
> 1. **对称性**：对任意置换 $\pi$，有 $f[x_0, x_1, \dots, x_n] = f[x_{\pi(0)}, x_{\pi(1)}, \dots, x_{\pi(n)}]$。
> 2. **显式表示**：记 $\pi_{n+1}(x) = \prod_{j=0}^{n}(x - x_j)$，则
>
>     $$
>     f[x_0, \dots, x_n] = \sum_{k=0}^{n} \frac{f(x_k)}{\pi'_{n+1}(x_k)}.
>     $$
>
> 3. **中值定理**：若 $f \in C^n$，则存在 $\xi \in \bigl(\min_i x_i,\, \max_i x_i\bigr)$ 使得
>
>     $$
>     f[x_0, \dots, x_n] = \frac{f^{(n)}(\xi)}{n!}.
>     $$
>
> 4. **差商余项公式**：对任意 $x$，插值误差满足
>
>     $$
>     f(x) - p_n(x) = f[x, x_0, \dots, x_n]\,\pi_{n+1}(x).
>     $$

*证明*：

1. 将节点按置换 $\pi$ 重新排序后构造的 Newton 插值多项式与原多项式 $p_n$ 相同（由存在唯一性）。两边同时求 $n$ 阶导数，即得 $n!\,f[x_0, \dots, x_n] = n!\,f[x_{\pi(0)}, \dots, x_{\pi(n)}]$。
2. 比较同一插值多项式的 Newton 形式与 Lagrange 形式：

    $$
    \sum_{k=0}^{n} f[x_0, \dots, x_k]\,\pi_k(x)
    = \sum_{k=0}^{n} \frac{f(x_k)}{\pi'_{n+1}(x_k)}\,\frac{\pi_{n+1}(x)}{x - x_k}.
    $$

    两边求 $n$ 阶导数（注意 $\frac{\pi_{n+1}(x)}{x - x_k}$ 为首一 $n$ 次多项式，其 $n$ 阶导数恒为 $n!$），约去 $n!$ 即得显式公式。
3. 误差函数 $f - p_n$ 在 $n + 1$ 个节点处为零，连续应用 $n$ 次 Rolle 定理，存在 $\xi$ 使 $f^{(n)}(\xi) = p_n^{(n)}(\xi) = n!\,f[x_0, \dots, x_n]$。
4. 视 $x$ 为新增节点，由递推关系 $p_{n+1}(t) = p_n(t) + f[x_0, \dots, x_n, x]\,\pi_{n+1}(t)$ 并令 $t = x$，结合 $p_{n+1}(x) = f(x)$ 与对称性即得证。$\square$

当所有节点 $x_1, \dots, x_n$ 同时趋近于 $x_0$ 时，由性质 3 有 $f[x_0, \dots, x_k] \to \frac{f^{(k)}(x_0)}{k!}$，Newton 插值多项式自然退化为 $f$ 在 $x_0$ 处的 $n$ 阶 Taylor 多项式 $\sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}(x - x_0)^k$。

---

## 有限差分与等距节点的差商

设节点等距分布：$x_0 < x_1 < \cdots < x_n$，步长 $h = x_{i+1} - x_i$ 恒定，简记 $f_i = f(x_i)$。

> [!IMPORTANT]
> **Definition 5.2（前向差分、后向差分与移位算子）**
>
> - **一阶前向差分（forward difference）**：$(\Delta f)_i = (\Delta f)(x_i) = f(x_i + h) - f(x_i) = f_{i+1} - f_i$；
> - **一阶后向差分（backward difference）**：$(\nabla f)_i = f_i - f_{i-1}$；
> - **高阶前向差分**：$(\Delta^2 f)_i = (\Delta f)_{i+1} - (\Delta f)_i = f_{i+2} - 2f_{i+1} + f_i$，一般地
>
>     $$
>     (\Delta^n f)_i = (\Delta^{n-1} f)_{i+1} - (\Delta^{n-1} f)_i.
>     $$
>
> - **移位算子（shift operator）**：$(Ef)_i = f_{i+1}$。

用移位算子可把前向差分算子写成 $\Delta = E - I$。由二项式展开，

$$
\Delta^n f = (E - I)^n f = \sum_{k=0}^{n} (-1)^{n-k}\binom{n}{k} E^k f,
$$

在 $x_0$ 处求值即得 $(\Delta^n f)_0 = \sum_{k=0}^{n} (-1)^{n-k}\binom{n}{k} f(x_0 + kh)$。

> [!IMPORTANT]
> **Theorem 5.4（等距节点上的差商与差分关系）**
>
> 若节点 $x_k = x_0 + kh$（$0 \le k \le n$）等距分布，则
>
> $$
> f[x_0, \dots, x_n] = \frac{(\Delta^n f)_0}{n!\,h^n}.
> $$

*证明*：对等距节点，计算 $\pi'_{n+1}(x_k)$：

$$
\begin{aligned}
\pi'_{n+1}(x_k)
&= (x_k - x_0)\cdots(x_k - x_{k-1})(x_k - x_{k+1})\cdots(x_k - x_n) \\
&= (kh)\cdots(1h)(-h)\cdots\bigl(-(n - k)h\bigr) \\
&= (-1)^{n-k} k!\,(n - k)!\,h^n.
\end{aligned}
$$

代入 Proposition 5.1 的显式公式：

$$
f[x_0, \dots, x_n]
= \sum_{k=0}^{n} (-1)^{n-k} \frac{f(x_k)}{k!\,(n - k)!\,h^n}
= \frac{1}{n!\,h^n}\sum_{k=0}^{n} (-1)^{n-k}\binom{n}{k} f(x_k)
= \frac{(\Delta^n f)_0}{n!\,h^n}.
$$

$\square$

---

## Hermite 插值与分段三次 Hermite 插值

### Hermite 插值问题

Lagrange 插值只要求多项式在节点处匹配函数值。如果同时要求匹配一阶导数值，就得到 **Hermite 插值（Hermite interpolation）**：给定互异节点 $x_0, x_1, \dots, x_n$，寻找次数不超过 $2n + 1$ 的多项式 $p \in \mathcal{P}_{2n+1}$，使得

$$
p(x_i) = f(x_i), \qquad p'(x_i) = f'(x_i), \qquad 0 \le i \le n.
$$

特别地，在单个区间 $[a, b]$ 上取两个端点（$n = 1$），共有 $4$ 个条件 $p(a) = f(a),\ p(b) = f(b),\ p'(a) = f'(a),\ p'(b) = f'(b)$，唯一确定一个三次多项式 $p \in \mathcal{P}_3$，称为**三次 Hermite 插值（cubic Hermite interpolation）**。

### 分段三次 Hermite 插值与误差界

高次全局插值容易在端点振荡，更稳健的策略是把区间 $[a, b]$ 剖分为 $a = x_0 < x_1 < \cdots < x_N = b$，在每个子区间 $[x_i, x_{i+1}]$ 上分别构造三次 Hermite 插值多项式 $p_i \in \mathcal{P}_3$，满足

$$
p_i(x_i) = f(x_i),\quad p_i(x_{i+1}) = f(x_{i+1}),\quad
p_i'(x_i) = f'(x_i),\quad p_i'(x_{i+1}) = f'(x_{i+1}).
$$

将各段拼接定义分段函数 $p(x) \triangleq p_i(x)$（$x \in [x_i, x_{i+1}]$）。因为相邻两段在公共节点处函数值与一阶导数值均相等，所以 $p \in C^1[a, b]$。

> [!TIP]
> **Remark 5.1（与三次样条的区别）**
>
> 分段三次 Hermite 插值直接利用已知的节点导数值 $f'(x_i)$，拼出的整体函数属于 $C^1[a, b]$；而[第 6 章](06-polynomial-splines.md)将要讨论的标准三次样条（cubic spline）不需要事先提供导数值，通过额外要求二阶导数连续达到 $C^2[a, b]$。

在单个子区间 $[x_i, x_{i+1}]$ 上，误差函数 $f - p_i$ 在两个端点各有二重零点，仿照 Theorem 5.2 的 Rolle 定理证明可得四阶余项公式：存在 $\xi \in (x_i, x_{i+1})$ 使得

$$
f(x) - p_i(x) = \frac{f^{(4)}(\xi)}{4!}(x - x_i)^2(x - x_{i+1})^2.
$$

利用 $\max_{x \in [x_i, x_{i+1}]} (x - x_i)^2(x - x_{i+1})^2 = \left(\dfrac{x_{i+1} - x_i}{2}\right)^4$，每个子区间上的误差满足

$$
\|f - p_i\|_{C[x_i, x_{i+1}]}
\le \frac{1}{24}\|f^{(4)}\|_{C[x_i, x_{i+1}]}\left(\frac{x_{i+1} - x_i}{2}\right)^4.
$$

定义**网格尺寸（mesh size）** $h \triangleq \max_i (x_{i+1} - x_i)$，对所有子区间取最大值，即得分段三次 Hermite 插值的全局四阶误差界：

$$
\|f - p\|_{C[a, b]} = \max_i \|f - p_i\|_{C[x_i, x_{i+1}]}
\le \frac{1}{384}\,\|f^{(4)}\|_{C[a, b]}\,h^4.
$$

只要 $f \in C^4[a, b]$，加密网格（$h \to 0$）必然以 $O(h^4)$ 速率一致收敛，完全避免了高次全局插值的 Runge 现象。

---

## 相关笔记

- 数学分析的[微分中值定理及其应用](../analysis/05-mean-value-theorems.md)中的 Rolle 定理是推导 $n$ 次多项式插值余项公式的关键工具。
- 高等代数的[一元多项式理论](../algebra/11-univariate-polynomials.md)给出了多项式根的个数上界与重根性质，保证插值多项式的唯一性。

---

## 参考资料

1. 课堂手写笔记：`Oct-22-2026.pdf` 后半部分与 `Oct-29-2026.pdf`（Vandermonde 存在唯一性证明、线性与 $n$ 次插值误差余项证明、Runge 例子、Lagrange 插值基、Newton 差商插值及其归纳证明、差商四条性质、有限差分与移位算子、Hermite 插值及分段三次 Hermite 四阶误差界；修正了 `Oct-22` 第 10 页余项证明中手误写成的“$n+2$ 次 Rolle 定理”，并对 `Oct-29` 第 10 页 $f(x) = (1+x^2)^{-1}$ 导数阶次的奇偶性作了说明）。
2. 课程讲义：Qinghai Zhang, *Notes on Numerical Analysis and Numerical Methods for Differential Equations* (Spring 2026), Chapter 6（用于核对章节结构、术语译名与插值误差表述）。
