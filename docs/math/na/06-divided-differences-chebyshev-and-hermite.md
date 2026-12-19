---
title: 差商性质、Chebyshev 节点与 Hermite 插值
up: index.md
tags:
  - 数值分析
  - 多项式插值
  - Chebyshev 多项式
---

# 第 6 讲：差商性质、Chebyshev 节点与 Hermite 插值

> 上一讲引入了 Newton 差商插值公式。本讲先用数学归纳法严格证明其插值性，并推导差商的对称性、显式表达、中值定理以及等距节点下与有限差分的联系；随后介绍用 Chebyshev 多项式零点最小化插值余项的方法，最后引出 Hermite 插值与分段三次 Hermite 插值的四阶误差界。

---

## Newton 插值公式的证明与差商性质

### Newton 插值公式的归纳证明

回顾第 5 讲定义的 $n$ 阶差商与 Newton 插值多项式：

$$
p_n(x) = \sum_{k=0}^{n} f[x_0, \dots, x_k]\,\pi_k(x), \qquad
\pi_0(x) \equiv 1,\quad \pi_k(x) = \prod_{j=0}^{k-1}(x - x_j).
$$

> [!IMPORTANT]
> **Theorem 6.1（Newton 插值公式的插值性）**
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
> **Proposition 6.1（差商的对称性、显式公式、中值定理与插值余项）**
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
> **Definition 6.1（前向差分、后向差分与移位算子）**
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
> **Theorem 6.2（等距节点上的差商与差分关系）**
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

代入 Proposition 6.1 的显式公式：

$$
f[x_0, \dots, x_n]
= \sum_{k=0}^{n} (-1)^{n-k} \frac{f(x_k)}{k!\,(n - k)!\,h^n}
= \frac{1}{n!\,h^n}\sum_{k=0}^{n} (-1)^{n-k}\binom{n}{k} f(x_k)
= \frac{(\Delta^n f)_0}{n!\,h^n}.
$$

$\square$

---

## Chebyshev 多项式与最优插值节点

回顾插值余项估计：

$$
\|f - p_n\|_{C[a,b]} \le \frac{1}{(n + 1)!}\,\|f^{(n+1)}\|_{C[a,b]}\,\|\pi_{n+1}\|_{C[a,b]}.
$$

以区间 $[-1, 1]$ 上的 $f(x) = \frac{1}{1 + x^2}$ 为例，对恒等式 $f(x)(1 + x^2) \equiv 1$ 用 Leibniz 法则求 $n$ 阶导数：

$$
f^{(n)}(x)(1 + x^2) + n f^{(n-1)}(x)(2x) + \binom{n}{2} f^{(n-2)}(x)\cdot 2 \equiv 0.
$$

令 $x = 0$ 得 $f^{(n)}(0) + n(n - 1)f^{(n-2)}(0) = 0$，于是对偶数阶导数有 $|f^{(n)}(0)| = n!\,f(0) = n!$，即高阶导数范数 $\|f^{(n+1)}\|_{C[-1,1]}$ 与 $(n + 1)!$ 同量级，抵消掉了分母的阶乘。此时能否把误差压小，关键就在于如何挑选节点 $x_0, \dots, x_n \in [a, b]$，使 $\|\pi_{n+1}\|_{C[a,b]}$ 尽可能小。

### Chebyshev 多项式与零点

在标准区间 $[-1, 1]$ 上，定义 $n$ 次 **Chebyshev 多项式（Chebyshev polynomial）**：

$$
T_n(x) = \cos(n \arccos x), \qquad x \in [-1, 1].
$$

令 $\theta = \arccos x$，利用三角倍角公式可以依次写出前几项：

$$
\begin{aligned}
T_0(x) &= 1, & T_1(x) &= x, \\
T_2(x) &= \cos 2\theta = 2x^2 - 1, & T_3(x) &= \cos 3\theta = 4x^3 - 3x.
\end{aligned}
$$

一般地，对 $n \ge 0$，$T_{n+1}(x)$ 是 $n + 1$ 次多项式，且首项系数为 $2^n$（$T_{n+1}(x) = 2^n x^{n+1} + \cdots$）。因此 $2^{-n} T_{n+1}(x)$ 是首一的 $n + 1$ 次多项式，且在 $[-1, 1]$ 上的最大模恰好等于 $2^{-n}$。

> [!IMPORTANT]
> **Theorem 6.3（Chebyshev 极小化性质与最优插值节点）**
>
> 在区间 $[-1, 1]$ 上，所有 $n + 1$ 个插值节点构成的首一节点多项式 $\pi_{n+1}(x)$ 满足
>
> $$
> \min_{-1 \le x_0, \dots, x_n \le 1} \|\pi_{n+1}\|_{C[-1,1]}
> = \max_{-1 \le x \le 1} \left|\frac{T_{n+1}(x)}{2^n}\right| = \frac{1}{2^n}.
> $$
>
> 等号在节点取为 $T_{n+1}(x)$ 的全部 $n + 1$ 个零点（**Chebyshev 节点**）时取得：
>
> $$
> x_i = \cos\frac{(2i + 1)\pi}{2(n + 1)}, \qquad 0 \le i \le n.
> $$

验证这些点确实是 $T_{n+1}$ 的零点非常直接：由 $\arccos x_i = \frac{(2i + 1)\pi}{2(n + 1)}$，有

$$
T_{n+1}(x_i) = \cos\bigl((n + 1)\arccos x_i\bigr) = \cos\frac{(2i + 1)\pi}{2} = 0.
$$

> [!NOTE]
> **Example 6.1（低次 Chebyshev 节点）**
>
> - $n = 1$：$T_2(x) = 2x^2 - 1$，最优节点为 $x_0 = -\dfrac{1}{\sqrt{2}}$，$x_1 = \dfrac{1}{\sqrt{2}}$；
> - $n = 2$：$T_3(x) = 4x^3 - 3x$，最优节点为 $x_0 = -\dfrac{\sqrt{3}}{2}$，$x_1 = 0$，$x_2 = \dfrac{\sqrt{3}}{2}$。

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
> **Remark 6.1（与三次样条的区别）**
>
> 分段三次 Hermite 插值直接利用已知的节点导数值 $f'(x_i)$，拼出的整体函数属于 $C^1[a, b]$；而标准的三次样条（cubic spline）不需要事先提供导数值，通过额外要求二阶导数连续达到 $C^2[a, b]$。

在单个子区间 $[x_i, x_{i+1}]$ 上，误差函数 $f - p_i$ 在两个端点各有二重零点，仿照 Theorem 5.3 的 Rolle 定理证明可得四阶余项公式：存在 $\xi \in (x_i, x_{i+1})$ 使得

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

## 参考资料

1. 课堂手写笔记：`Oct-29-2026.pdf`（本讲全部内容取自课堂板书，包括 Newton 插值公式的归纳证明、差商四条性质、有限差分与移位算子、Chebyshev 多项式与最优节点、Hermite 插值及分段三次 Hermite 四阶误差界；对第 10 页 $f(x) = (1+x^2)^{-1}$ 导数阶次的奇偶性作了说明，并在 Remark 6.1 中区分了分段三次 Hermite 插值与三次样条的光滑度差异）。
2. 课程讲义：Qinghai Zhang, *Notes on Numerical Analysis and Numerical Methods for Differential Equations* (Spring 2026)（用于核对术语译名与插值误差表述）。
