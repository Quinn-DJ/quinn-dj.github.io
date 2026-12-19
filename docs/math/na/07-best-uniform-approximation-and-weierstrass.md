---
title: 最佳一致逼近、Chebyshev 交错定理与 Weierstrass 定理
up: index.md
tags:
  - 数值分析
  - 函数逼近
  - Chebyshev 多项式
---

# 第 7 讲：最佳一致逼近、Chebyshev 交错定理与 Weierstrass 定理

> 本讲先补全 Chebyshev 多项式极小化性质的严格证明，并将最优节点推广到一般区间 $[a, b]$；接着在一般赋范线性空间框架下建立最佳逼近元的存在性与唯一性理论，导出 $C[a, b]$ 中刻画最佳一致逼近的 Chebyshev 交错定理；最后引出 Weierstrass 逼近定理与 Bernstein 多项式的基本恒等式。

---

## Chebyshev 极小化性质的证明与一般区间推广

### 一般区间上的最优插值节点

第 6 讲在标准区间 $[-1, 1]$ 上给出了 $(n + 1)$ 次 Chebyshev 多项式 $T_{n+1}(x) = \cos\bigl((n + 1)\arccos x\bigr)$ 的零点 $r_k = \cos\frac{(2k + 1)\pi}{2(n + 1)}$（$0 \le k \le n$）。对于一般区间 $[a, b]$，通过线性仿射变换

$$
t \longmapsto \frac{b - a}{2}t + \frac{b + a}{2}
$$

把 $[-1, 1]$ 映到 $[a, b]$，就得到 $[a, b]$ 上的最优插值节点：

$$
x_k = \frac{b - a}{2}\cos\frac{(2k + 1)\pi}{2(n + 1)} + \frac{b + a}{2}, \qquad 0 \le k \le n.
$$

### 极小化性质的证明

> [!IMPORTANT]
> **Theorem 7.1（首一多项式最大模的 Chebyshev 下界）**
>
> 在所有 $(n + 1)$ 次首一多项式 $p \in \mathcal{P}_{n+1}$ 中，$\dfrac{1}{2^n}T_{n+1}(x)$ 在 $[-1, 1]$ 上的最大模最小：
>
> $$
> \min_{\substack{p \in \mathcal{P}_{n+1} \\ p\text{ 首一}}} \|p\|_{C[-1,1]}
> = \left\|\frac{1}{2^n}T_{n+1}\right\|_{C[-1,1]} = \frac{1}{2^n}.
> $$

*证明*：反证法。假设存在首一多项式 $p \in \mathcal{P}_{n+1}$ 满足 $\|p\|_{C[-1,1]} < \dfrac{1}{2^n}$。构造差多项式

$$
d(x) = \frac{1}{2^n}T_{n+1}(x) - p(x).
$$

因为 $\frac{1}{2^n}T_{n+1}(x)$ 与 $p(x)$ 都是 $(n + 1)$ 次首一多项式，最高次项 $x^{n+1}$ 相抵消，故 $d \in \mathcal{P}_n$。

取 $T_{n+1}(x)$ 在 $[-1, 1]$ 上的 $n + 2$ 个极值点 $t_k = \cos\frac{k\pi}{n + 1}$（$0 \le k \le n + 1$，按升序排列即为 $-1 = \tilde{t}_0 < \tilde{t}_1 < \cdots < \tilde{t}_{n+1} = 1$）。在这些点上，$\frac{1}{2^n}T_{n+1}(t_k) = \frac{(-1)^k}{2^n}$ 正负严格交替，而 $|p(t_k)| < \frac{1}{2^n}$，因此

$$
d(t_k) = \frac{(-1)^k}{2^n} - p(t_k)
$$

在 $n + 2$ 个点处严格交错变号。由连续函数介值定理，$d(x)$ 至少有 $n + 1$ 个互异实根。但 $d \in \mathcal{P}_n$ 次数不超过 $n$，只能有 $d \equiv 0$，即 $p(x) = \frac{1}{2^n}T_{n+1}(x)$，与 $\|p\|_{C[-1,1]} < \frac{1}{2^n}$ 矛盾。$\square$

---

## 赋范线性空间中的最佳逼近

把“在 $\mathcal{P}_n$ 中找最接近 $f \in C[a, b]$ 的多项式”抽象到一般**赋范线性空间（normed linear space）** $(Y, \|\cdot\|)$ 中：设 $X \subset Y$ 为线性子空间，给定 $f \in Y$，希望寻找 $\varphi_* \in X$ 使得

$$
\|f - \varphi_*\| = \inf_{\varphi \in X} \|f - \varphi\| \triangleq d.
$$

最基本的两个问题是：最佳逼近元 $\varphi_*$ 是否存在？是否唯一？

### 有限维子空间的存在性

> [!IMPORTANT]
> **Theorem 7.2（有限维子空间最佳逼近元的存在性）**
>
> 若线性子空间 $X \subset Y$ 满足 $\dim X < \infty$，则对任意 $f \in Y$，均存在至少一个最佳逼近元 $\varphi_* \in X$ 达到下确界 $d = \inf_{\varphi \in X} \|f - \varphi\|$。

*证明*：按确界定义，存在极小化序列 $\{\varphi_n\} \subset X$ 使得 $d \le \|f - \varphi_n\| < d + \frac{1}{n}$（$n \ge 1$）。由三角不等式，

$$
\|\varphi_n\| \le \|f - \varphi_n\| + \|f\| < d + \frac{1}{n} + \|f\| \le d + 1 + \|f\|, \qquad \forall n,
$$

故 $\{\varphi_n\}$ 是有限维空间 $X$ 中的有界序列。由有限维空间的列紧性，存在收敛子列 $\varphi_{n_k} \to \varphi_* \in X$。利用范数的连续性，对 $d \le \|f - \varphi_{n_k}\| < d + \frac{1}{n_k}$ 令 $k \to \infty$，即得 $\|f - \varphi_*\| = d$。$\square$

### 严格凸性与唯一性

> [!IMPORTANT]
> **Definition 7.1（凸集与严格凸集）**
>
> 设 $U \subset Y$。
>
> - 若对任意 $x, y \in U$ 与 $\lambda \in [0, 1]$ 都有 $(1 - \lambda)x + \lambda y \in U$，称 $U$ 为**凸集（convex set）**；
> - 若凸集 $U$ 满足对任意 $x, y \in U$ 且 $x \neq y$ 都有中点 $\dfrac{x + y}{2} \in \mathring{U}$（$U$ 的内部），称 $U$ 为**严格凸集（strictly convex set）**。

> [!IMPORTANT]
> **Theorem 7.3（单位球严格凸蕴含唯一性）**
>
> 若空间 $Y$ 的闭单位球 $B_Y = \{y \in Y : \|y\| \le 1\}$ 是严格凸集，则对任意 $f \in Y$，在子空间 $X$ 中的最佳逼近元 $\varphi_*$ 若存在则必唯一。

*证明*：设 $\varphi_1, \varphi_2 \in X$ 均满足 $\|f - \varphi_1\| = \|f - \varphi_2\| = d$。若 $d = 0$，显然 $\varphi_1 = \varphi_2 = f$；下设 $d > 0$ 且反设 $\varphi_1 \neq \varphi_2$。取中点 $\varphi_3 = \frac{\varphi_1 + \varphi_2}{2} \in X$，一方面由三角不等式

$$
\|f - \varphi_3\| \le \frac{1}{2}\|f - \varphi_1\| + \frac{1}{2}\|f - \varphi_2\| = d,
$$

另一方面 $d$ 是下确界，故必有 $\|f - \varphi_3\| = d$。此时 $u_1 = \frac{f - \varphi_1}{d}$ 与 $u_2 = \frac{f - \varphi_2}{d}$ 是 $B_Y$ 中两个不同的点（$\|u_1\| = \|u_2\| = 1$），但它们的中点满足

$$
\left\|\frac{u_1 + u_2}{2}\right\| = \frac{1}{d}\|f - \varphi_3\| = 1,
$$

仍落在边界 $\partial B_Y$ 上而非内部 $\mathring{B}_Y$，与 $B_Y$ 严格凸矛盾。$\square$

将上述判据应用到常见空间 $\ell_p = (\mathbb{R}^n, \|\cdot\|_p)$ 与 $L^p[a, b]$（$\|f\|_p = \left(\int_a^b |f|^p\,dx\right)^{1/p}$）：

- 当 $1 < p < \infty$ 时，函数 $t \mapsto |t|^p$ 严格凸，单位球 $B_Y$ 严格凸。因此对任意 $f \in L^p[a, b]$，存在**唯一**的 $\varphi_* \in \mathcal{P}_n$ 极小化 $\|f - \varphi\|_{L^p[a,b]}$。
- 当 $p = 1$ 或 $p = \infty$ 时，单位球 $B_Y$ **不严格凸**（例如 $\mathbb{R}^2$ 中 $\ell_1$ 菱形与 $\ell_\infty$ 正方形的边上任意两点中点仍在边界上）。

> [!NOTE]
> **Example 7.1（$L^1[0, 1]$ 单位球不严格凸）**
>
> 在 $[0, 1]$ 上取
>
> $$
> f(x) = \begin{cases} 2, & 0 \le x < \tfrac{1}{2}, \\ 0, & \tfrac{1}{2} < x \le 1, \end{cases}
> \qquad
> g(x) = \begin{cases} 0, & 0 \le x < \tfrac{1}{2}, \\ 2, & \tfrac{1}{2} < x \le 1. \end{cases}
> $$
>
> 容易算出 $\|f\|_1 = \|g\|_1 = 1$，但 $f \neq g$ 且中点 $\frac{f + g}{2} = 1$（几乎处处）仍满足 $\left\|\frac{f + g}{2}\right\|_1 = 1$，落在单位球边界上而非内部。

---

## Chebyshev 交错定理

空间 $Y = C[a, b]$ 配备无穷范数 $\|f\|_\infty = \max_{a \le x \le b} |f(x)|$ 时，单位球并不严格凸，因此无法直接套用 Theorem 7.3。但当逼近子空间取为代数多项式空间 $\mathcal{P}_n$ 时，最佳一致逼近多项式依然存在且唯一，并由误差函数的**等幅振荡（equi-oscillation）**特征完全刻画。

> [!IMPORTANT]
> **Theorem 7.4（Chebyshev 交错定理）**
>
> 设 $f \in C[a, b]$，$\varphi_* \in \mathcal{P}_n$，记 $E = \|f - \varphi_*\|_\infty$。则 $\varphi_*$ 是 $f$ 在 $\mathcal{P}_n$ 中的最佳一致逼近多项式，即
>
> $$
> \|f - \varphi_*\|_\infty = \min_{\varphi \in \mathcal{P}_n} \|f - \varphi\|_\infty = E,
> $$
>
> 当且仅当存在 $n + 2$ 个点 $a \le t_0 < t_1 < \cdots < t_{n+1} \le b$，使得误差函数在这些点上等幅交错振荡：
>
> $$
> f(t_k) - \varphi_*(t_k) = \sigma (-1)^k E, \qquad 0 \le k \le n + 1,
> $$
>
> 其中 $\sigma \in \{+1, -1\}$ 为固定符号。

*证明*：

- **充分性**：假设存在 $n + 2$ 个等幅交错点 $t_0 < \cdots < t_{n+1}$，而另存在 $p \in \mathcal{P}_n$ 满足 $\|f - p\|_\infty < \|f - \varphi_*\|_\infty = E$。构造 $q = p - \varphi_* \in \mathcal{P}_n$，则在每个交错点 $t_k$ 处有

    $$
    q(t_k) = \bigl(f(t_k) - \varphi_*(t_k)\bigr) - \bigl(f(t_k) - p(t_k)\bigr).
    $$

    由于 $|f(t_k) - p(t_k)| < E = |f(t_k) - \varphi_*(t_k)|$，故 $\mathrm{sgn}\bigl(q(t_k)\bigr) = \mathrm{sgn}\bigl(f(t_k) - \varphi_*(t_k)\bigr)$，即 $q$ 在 $n + 2$ 个点上严格交替变号。由介值定理，$q \in \mathcal{P}_n$ 至少有 $n + 1$ 个实根，从而 $q \equiv 0$，即 $p = \varphi_*$，矛盾。

- **必要性（思路演示）**：以 $n = 2$ 为例，若 $f - \varphi_*$ 最多只在少于 $n + 2 = 4$ 个点上等幅振荡（例如仅在 $t_0 < t_1 < t_2$ 三点处依次取 $+E, -E, +E$），则总能构造一个次数不超过 $2$ 的多项式 $q \in \mathcal{P}_2$，使其在各交错极值区域满足 $\mathrm{sgn}\bigl(q(t_k)\bigr) = \mathrm{sgn}\bigl(f(t_k) - \varphi_*(t_k)\bigr)$。取 $p = \varphi_* + \varepsilon q \in \mathcal{P}_2$，当 $0 < \varepsilon \ll 1$ 足够小时，误差 $f - p = (f - \varphi_*) - \varepsilon q$ 在所有原极值点附近幅值严格减小，而在远离极值点的区域仍严格小于 $E$，于是 $\|f - p\|_\infty < \|f - \varphi_*\|_\infty$，与 $\varphi_*$ 最优矛盾。$\square$

实际数值计算最佳一致逼近多项式 $\varphi_*$ 时，正是利用交错定理，通过 **Remez 算法（Remez algorithm）** 迭代调整交错点组逐步逼近 $\varphi_*$。

---

## Weierstrass 逼近定理与 Bernstein 多项式

前面证明了固定次数 $n$ 下最佳逼近多项式的存在与刻画，下一个自然问题是：当 $n \to \infty$ 时，能否用多项式以任意精度一致逼近任意连续函数？

> [!IMPORTANT]
> **Theorem 7.5（Weierstrass 逼近定理）**
>
> 多项式集合在 $C[a, b]$ 中稠密；也就是说，对任意 $f \in C[a, b]$ 与任意 $\varepsilon > 0$，存在多项式 $p$ 使得 $\|f - p\|_\infty = \|f - p\|_{C[a,b]} < \varepsilon$。

通过线性变量替换，只需在 $[0, 1]$ 上构造逼近多项式。给定 $f \in C[0, 1]$，定义其 $n$ 阶 **Bernstein 多项式（Bernstein polynomial）**：

$$
(B_n f)(t) \triangleq \sum_{k=0}^{n} \binom{n}{k} f\!\left(\frac{k}{n}\right) t^k(1 - t)^{n-k}
= \sum_{k=0}^{n} f\!\left(\frac{k}{n}\right) b_{n,k}(t),
$$

其中 $b_{n,k}(t) \triangleq \binom{n}{k} t^k(1 - t)^{n-k} \in \mathcal{P}_n$ 称为 **Bernstein 基（Bernstein basis）**。

把 $b_{n,0}, b_{n,1}, \dots, b_{n,n}$ 用幂基 $\{1, t, t^2, \dots, t^n\}$ 展开（例如 $b_{n,0}(t) = (1 - t)^n$，$b_{n,1}(t) = nt(1 - t)^{n-1}$，一般地 $b_{n,k}(t)$ 最低次项为 $\binom{n}{k}t^k$），过渡矩阵是一个对角元全非零的上三角矩阵，故非奇异，从而 $\mathcal{P}_n = \mathrm{span}\{b_{n,0}, b_{n,1}, \dots, b_{n,n}\}$。

为了证明 $\|f - B_n f\|_\infty \to 0$（$n \to \infty$），需要用到 Bernstein 基的四条基本性质：

1. **非负性**：对 $t \in (0, 1)$ 有 $b_{n,k}(t) > 0$（在 $[0, 1]$ 上 $b_{n,k}(t) \ge 0$）。
2. **单位分解（零阶矩）**：由二项式定理，
   
    $$
    \sum_{k=0}^{n} b_{n,k}(t) = \sum_{k=0}^{n} \binom{n}{k} t^k(1 - t)^{n-k} = \bigl(t + (1 - t)\bigr)^n \equiv 1.
    $$

3. **一阶矩**：对二项式恒等式 $(t + s)^n = \sum_{k=0}^{n} \binom{n}{k} t^k s^{n-k}$ 关于 $t$ 求导再同乘 $t$，得

    $$
    nt(t + s)^{n-1} = \sum_{k=0}^{n} k\binom{n}{k} t^k s^{n-k}.
    $$

    令 $s = 1 - t$，即得

    $$
    \sum_{k=0}^{n} k\,b_{n,k}(t) = nt.
    $$

4. **二阶矩**：对上式 $nt(t + s)^{n-1} = \sum_{k=0}^{n} k\binom{n}{k} t^k s^{n-k}$ 再次关于 $t$ 求导、同乘 $t$ 并令 $s = 1 - t$，即得

    $$
    \sum_{k=0}^{n} k^2\,b_{n,k}(t) = n(n - 1)t^2 + nt.
    $$

下一讲将利用这三条矩恒等式完成 $\|f - B_n f\|_\infty \to 0$ 的收敛证明。

---

## 参考资料

1. 课堂手写笔记：`Nov-5-2026.pdf`（本讲全部内容取自课堂板书，包括一般区间上的 Chebyshev 节点、极小化性质反证法、赋范线性空间最佳逼近的存在性与严格凸唯一性、$L^1[0, 1]$ 反例、Chebyshev 交错定理及 Bernstein 基矩恒等式；修正了第 13 页板书中的人名拼写 `Wierstrass` $\to$ `Weierstrass`）。
2. 课程讲义：Qinghai Zhang, *Notes on Numerical Analysis and Numerical Methods for Differential Equations* (Spring 2026)（用于核对术语译名与交错定理表述）。
