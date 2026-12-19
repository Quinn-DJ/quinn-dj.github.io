---
title: 一致逼近
up: 03-nonlinear-equations.md
tags:
  - 数值分析
  - 函数逼近
  - Chebyshev 多项式
---

# 第 4 章：一致逼近

> 对应讲义 Ch. 5（Uniform Approximation）。本章在一般赋范线性空间框架下建立最佳逼近元的存在性与唯一性理论，导出 $C[a, b]$ 中刻画最佳一致逼近的 Chebyshev 交错定理并证明其唯一性；接着利用 Bernstein 多项式给出 Weierstrass 逼近定理的构造性证明与保形性质，引入连续模定量推导 Bernstein 逼近速率与 Jackson 定理；最后讨论 Chebyshev 多项式的零点与首一多项式最大模极小化性质。

---

## 赋范线性空间中的最佳逼近

把“在 $\mathcal{P}_n$ 中找最接近 $f \in C[a, b]$ 的多项式”抽象到一般**赋范线性空间（normed linear space）** $(Y, \|\cdot\|)$ 中：设 $X \subset Y$ 为线性子空间，给定 $f \in Y$，希望寻找 $\varphi_* \in X$ 使得

$$
\|f - \varphi_*\| = \inf_{\varphi \in X} \|f - \varphi\| \triangleq d.
$$

最基本的两个问题是：最佳逼近元 $\varphi_*$ 是否存在？是否唯一？

### 有限维子空间的存在性

> [!IMPORTANT]
> **Theorem 4.1（有限维子空间最佳逼近元的存在性）**
>
> 若线性子空间 $X \subset Y$ 满足 $\dim X < \infty$，则对任意 $f \in Y$，均存在至少一个最佳逼近元 $\varphi_* \in X$ 达到下确界 $d = \inf_{\varphi \in X} \|f - \varphi\|$。

*证明*：按确界定义，存在极小化序列 $\{\varphi_n\} \subset X$ 使得 $d \le \|f - \varphi_n\| < d + \frac{1}{n}$（$n \ge 1$）。由三角不等式，

$$
\|\varphi_n\| \le \|f - \varphi_n\| + \|f\| < d + \frac{1}{n} + \|f\| \le d + 1 + \|f\|, \qquad \forall n,
$$

故 $\{\varphi_n\}$ 是有限维空间 $X$ 中的有界序列。由有限维空间的列紧性，存在收敛子列 $\varphi_{n_k} \to \varphi_* \in X$。利用范数的连续性，对 $d \le \|f - \varphi_{n_k}\| < d + \frac{1}{n_k}$ 令 $k \to \infty$，即得 $\|f - \varphi_*\| = d$。$\square$

### 严格凸性与唯一性

> [!IMPORTANT]
> **Definition 4.1（凸集与严格凸集）**
>
> 设 $U \subset Y$。
>
> - 若对任意 $x, y \in U$ 与 $\lambda \in [0, 1]$ 都有 $(1 - \lambda)x + \lambda y \in U$，称 $U$ 为**凸集（convex set）**；
> - 若凸集 $U$ 满足对任意 $x, y \in U$ 且 $x \neq y$ 都有中点 $\dfrac{x + y}{2} \in \mathring{U}$（$U$ 的内部），称 $U$ 为**严格凸集（strictly convex set）**。

> [!IMPORTANT]
> **Theorem 4.2（单位球严格凸蕴含唯一性）**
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
> **Example 4.1（$L^1[0, 1]$ 单位球不严格凸）**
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

## Chebyshev 交错定理与唯一性

空间 $Y = C[a, b]$ 配备无穷范数 $\|f\|_\infty = \max_{a \le x \le b} |f(x)|$ 时，单位球并不严格凸，因此无法直接套用 Theorem 4.2。但当逼近子空间取为代数多项式空间 $\mathcal{P}_n$ 时，最佳一致逼近多项式依然存在且唯一，并由误差函数的**等幅振荡（equi-oscillation）**特征完全刻画。

> [!IMPORTANT]
> **Theorem 4.3（Chebyshev 交错定理）**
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

由 Chebyshev 交错定理可以立即推出最佳一致逼近多项式的唯一性。

> [!IMPORTANT]
> **Theorem 4.4（最佳一致逼近多项式的唯一性）**
>
> 对任意 $f \in C[a, b]$，在 $\mathcal{P}_n$ 中达到 $E = \min_{p \in \mathcal{P}_n} \|f - p\|_\infty$ 的最佳一致逼近多项式 $p_*$ 唯一。

*证明*：反证法。假设 $p_1, p_2 \in \mathcal{P}_n$ 均满足 $\|f - p_1\|_\infty = \|f - p_2\|_\infty = E$。考虑中点多项式 $\frac{p_1 + p_2}{2} \in \mathcal{P}_n$，由三角不等式

$$
\left\|f - \frac{p_1 + p_2}{2}\right\|_\infty
\le \frac{1}{2}\|f - p_1\|_\infty + \frac{1}{2}\|f - p_2\|_\infty = E,
$$

结合 $E$ 的最小性可知 $\left\|f - \frac{p_1 + p_2}{2}\right\|_\infty = E$，即 $\frac{p_1 + p_2}{2}$ 也是最佳一致逼近。

由 Theorem 4.3（Chebyshev 交错定理），存在 $n + 2$ 个点 $a \le r_0 < r_1 < \cdots < r_{n+1} \le b$ 及固定符号 $\sigma \in \{+1, -1\}$，使得

$$
f(r_k) - \frac{p_1(r_k) + p_2(r_k)}{2} = \sigma (-1)^k E, \qquad 0 \le k \le n + 1.
$$

在任意一点 $r_k$ 处，因 $|f(r_k) - p_1(r_k)| \le E$ 且 $|f(r_k) - p_2(r_k)| \le E$：

- 若 $f(r_k) - \frac{p_1(r_k) + p_2(r_k)}{2} = E$，必有 $f(r_k) - p_1(r_k) = f(r_k) - p_2(r_k) = E$；
- 若 $f(r_k) - \frac{p_1(r_k) + p_2(r_k)}{2} = -E$，必有 $f(r_k) - p_1(r_k) = f(r_k) - p_2(r_k) = -E$。

无论哪种情况，均有 $p_1(r_k) = p_2(r_k)$（$0 \le k \le n + 1$）。于是 $p_1 - p_2 \in \mathcal{P}_n$ 有 $n + 2$ 个互异零点，必恒等于 $0$，即 $p_1 \equiv p_2$。$\square$

---

## Weierstrass 逼近定理与 Bernstein 多项式

前面证明了固定次数 $n$ 下最佳逼近多项式的存在、刻画与唯一性，下一个自然问题是：当 $n \to \infty$ 时，能否用多项式以任意精度一致逼近任意连续函数？

> [!IMPORTANT]
> **Theorem 4.5（Weierstrass 逼近定理）**
>
> 多项式集合在 $C[a, b]$ 中稠密；也就是说，对任意 $f \in C[a, b]$ 与任意 $\varepsilon > 0$，存在多项式 $p$ 使得 $\|f - p\|_\infty = \|f - p\|_{C[a,b]} < \varepsilon$。

### Bernstein 多项式与矩恒等式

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

由这三条矩恒等式立即算出方差恒等式：

$$
\begin{aligned}
\sum_{k=0}^{n} (nt - k)^2 b_{n,k}(t)
&= n^2 t^2 \sum_{k=0}^{n} b_{n,k}(t) - 2nt \sum_{k=0}^{n} k\,b_{n,k}(t) + \sum_{k=0}^{n} k^2\,b_{n,k}(t) \\
&= n^2 t^2 - 2n^2 t^2 + n^2 t^2 - nt^2 + nt = nt(1 - t).
\end{aligned}
$$

### Weierstrass 定理的构造性证明

> [!IMPORTANT]
> **Theorem 4.6（Bernstein 多项式的一致收敛性）**
>
> 对任意 $f \in C[0, 1]$，有 $\|f - B_n f\|_\infty \to 0$（$n \to \infty$）。

*证明*：任取 $\varepsilon > 0$。因 $f$ 在闭区间 $[0, 1]$ 上一致连续，存在 $\delta > 0$，使得只要 $|t - s| \le \delta$ 就有 $|f(t) - f(s)| < \varepsilon$。利用 $\sum_{k=0}^{n} b_{n,k}(t) \equiv 1$ 与 $b_{n,k}(t) \ge 0$，把误差拆为近处和远处两部分：

$$
\begin{aligned}
|f(t) - B_n f(t)|
&= \left|\sum_{k=0}^{n} \left[f(t) - f\!\left(\frac{k}{n}\right)\right] b_{n,k}(t)\right| \\
&\le \sum_{\left|t - \frac{k}{n}\right| \le \delta} \left|f(t) - f\!\left(\frac{k}{n}\right)\right| b_{n,k}(t)
+ \sum_{\left|t - \frac{k}{n}\right| > \delta} \left|f(t) - f\!\left(\frac{k}{n}\right)\right| b_{n,k}(t).
\end{aligned}
$$

对第一项，用一致连续性得上界 $\varepsilon \sum b_{n,k}(t) \le \varepsilon$；对第二项，注意到 $|f(t) - f(\frac{k}{n})| \le 2\|f\|_\infty$，且当 $|nt - k| > n\delta$ 时有 $\frac{(nt - k)^2}{n^2 \delta^2} > 1$，结合方差恒等式与 $t(1 - t) \le \frac{1}{4}$：

$$
\begin{aligned}
|f(t) - B_n f(t)|
&< \varepsilon + 2\|f\|_\infty \sum_{|nt - k| > n\delta} \frac{(nt - k)^2}{n^2 \delta^2}\,b_{n,k}(t) \\
&\le \varepsilon + 2\|f\|_\infty \frac{nt(1 - t)}{n^2 \delta^2}
\le \varepsilon + \frac{\|f\|_\infty}{2 n \delta^2}.
\end{aligned}
$$

取 $N = \left\lceil \dfrac{\|f\|_\infty}{2\varepsilon\delta^2} \right\rceil$，则对所有 $n \ge N$ 均有 $\|f - B_n f\|_\infty < 2\varepsilon$，证毕。$\square$

### 保形性质与万能逼近性质

Bernstein 算子由于基函数非负且和为 $1$，具备一系列优良的**保形性质（shape-preserving properties）**：

- **保单调性（monotonicity）**：若 $f(t) \ge g(t)$ 对所有 $t \in [0, 1]$ 成立，则 $(B_n f)(t) - (B_n g)(t) = \sum_{k=0}^{n} \bigl[f(\frac{k}{n}) - g(\frac{k}{n})\bigr] b_{n,k}(t) \ge 0$。
- **保界性（无过冲）**：若 $m \le f(t) \le M$，则 $m \le (B_n f)(t) \le M$。相比之下，Lagrange 插值算子 $I_n f(t) = \sum_{k=0}^{n} f(t_k)\ell_k(t)$ 的基函数有正有负，插值曲线可能冲出 $[m, M]$ 产生振荡过冲。
- **保凸性**：若 $f$ 为凸函数，则 $B_n f$ 也为凸函数。

将上述一维构造推广到高维 $[0, 1]^d$（例如二维张量积 $B_n f(x, y) = \sum_{i=0}^{n}\sum_{j=0}^{n} f(\frac{i}{n}, \frac{j}{n}) b_{n,i}(x) b_{n,j}(y)$），可知多元多项式同样在 $C[0, 1]^d$ 中稠密。

> [!TIP]
> **Remark 4.1（深度神经网络的万能逼近性质）**
>
> 类比多项式集合 $\bigcup_{n \ge 0} \mathcal{P}_n$ 的稠密性，考察宽度为 $N$、深度为 $L$ 的 ReLU 深度神经网络函数类
>
> $$
> \mathrm{DNN}_{N, L} = \bigl\{A_L \circ \sigma \circ A_{L-1} \circ \cdots \circ A_1 \circ \sigma \circ A_0\bigr\} \subset C[0, 1]^d,
> $$
>
> 其中 $A_\ell(x) = W_\ell x + b_\ell$ 为仿射变换（$W_0 \in \mathbb{R}^{N \times d}$，$W_\ell \in \mathbb{R}^{N \times N}$，$W_L \in \mathbb{R}^{1 \times N}$），$\sigma(t) = \max(t, 0)$ 为逐分量 ReLU 激活函数。**万能逼近性质（universal approximation property, UAP）**表明：固定深度增加宽度（$\bigcup_{N \ge 1} \mathrm{DNN}_{N, 1}$）或固定足够宽度增加深度（$\bigcup_{L \ge 1} \mathrm{DNN}_{N, L}$），所得函数类在 $C[0, 1]^d$ 中均稠密。

---

## 连续模与逼近速率

### 连续模的定义与性质

为了把“收敛”量化为具体的收敛阶，引入**连续模（modulus of continuity）**。

> [!IMPORTANT]
> **Definition 4.2（连续模）**
>
> 对 $f \in C[a, b]$ 与 $\delta > 0$，定义连续模
>
> $$
> \omega_f(\delta) \triangleq \sup_{\substack{|t - s| \le \delta \\ t, s \in [a, b]}} |f(t) - f(s)|.
> $$

连续模满足以下七条常用性质：

1. **单调性**：$0 < \delta_1 \le \delta_2 \implies \omega_f(\delta_1) \le \omega_f(\delta_2)$。
2. **正整数倍次可加性**：对任意 $n \in \mathbb{N}_+$，有 $\omega_f(n\delta) \le n\omega_f(\delta)$（将满足 $|t - s| \le n\delta$ 的区间 $n$ 等分后应用三角不等式即可）。
3. **一般正实数倍**：对任意 $\lambda > 0$，有 $\omega_f(\lambda\delta) \le \omega_f(\lceil\lambda\rceil\delta) \le \lceil\lambda\rceil\omega_f(\delta) \le (\lambda + 1)\omega_f(\delta)$。
4. **逐点控制**：$|f(t) - f(s)| \le \omega_f(|t - s|)$。
5. **Lipschitz 函数**：若 $|f(t) - f(s)| \le L|t - s|$，则 $\omega_f(\delta) \le L\delta$。
6. **$\alpha$-Hölder 函数**（$0 < \alpha \le 1$）：若 $|f(t) - f(s)| \le L|t - s|^\alpha$，则 $\omega_f(\delta) \le L\delta^\alpha$。
7. **一致连续等价性**：$f \in C[a, b] \implies \omega_f(\delta) \to 0$（$\delta \to 0$）。

### Bernstein 逼近的定量误差界

> [!IMPORTANT]
> **Theorem 4.7（Bernstein 逼近的定量收敛速率）**
>
> 对任意 $f \in C[0, 1]$ 与 $n \ge 1$，有
>
> $$
> \|f - B_n f\|_\infty \le \frac{3}{2}\,\omega_f\!\left(\frac{1}{\sqrt{n}}\right).
> $$
>
> 特别地，若 $f$ 为 $\alpha$-Hölder 连续，则 $\|f - B_n f\|_\infty \le \dfrac{3}{2} L n^{-\alpha/2}$；若 $f \in \mathrm{Lip}$，则 $\|f - B_n f\|_\infty \le \dfrac{3}{2} L n^{-1/2}$。

*证明*：对任意 $t \in [0, 1]$，依次使用性质 4 与性质 3（取 $\delta = \frac{1}{\sqrt{n}}$、$\lambda = \left|t - \frac{k}{n}\right|\sqrt{n}$）：

$$
\begin{aligned}
|f(t) - B_n f(t)|
&\le \sum_{k=0}^{n} \omega_f\!\left(\left|t - \frac{k}{n}\right|\right) b_{n,k}(t) \\
&\le \sum_{k=0}^{n} \left(\left|t - \frac{k}{n}\right|\sqrt{n} + 1\right)\omega_f\!\left(\frac{1}{\sqrt{n}}\right) b_{n,k}(t) \\
&= \omega_f\!\left(\frac{1}{\sqrt{n}}\right)\left[1 + \sqrt{n}\sum_{k=0}^{n} \left|t - \frac{k}{n}\right| b_{n,k}(t)\right].
\end{aligned}
$$

对内部和式用 Cauchy-Schwarz 不等式，并代入方差恒等式：

$$
\begin{aligned}
\sum_{k=0}^{n} \left|t - \frac{k}{n}\right| b_{n,k}(t)
&= \sum_{k=0}^{n} \left|t - \frac{k}{n}\right|\sqrt{b_{n,k}(t)}\cdot\sqrt{b_{n,k}(t)} \\
&\le \left(\sum_{k=0}^{n} \left(t - \frac{k}{n}\right)^2 b_{n,k}(t)\right)^{1/2}
\left(\sum_{k=0}^{n} b_{n,k}(t)\right)^{1/2} \\
&= \left(\frac{1}{n^2}\cdot nt(1 - t)\right)^{1/2} = \frac{\sqrt{t(1 - t)}}{\sqrt{n}} \le \frac{1}{2\sqrt{n}}.
\end{aligned}
$$

代回上式，立即得 $|f(t) - B_n f(t)| \le \omega_f\!\left(\frac{1}{\sqrt{n}}\right)\left(1 + \frac{1}{2}\right) = \frac{3}{2}\omega_f\!\left(\frac{1}{\sqrt{n}}\right)$。$\square$

### 最佳一致逼近速率与 Jackson 定理

Bernstein 多项式虽然保形且构造简单，但收敛速度很慢：即便 $f \in C^\infty$，其逼近误差也会饱和在 $\|f - B_n f\|_\infty = O(n^{-1})$，无法随光滑度提升而加速。相比之下，基于 Chebyshev 节点的 Lagrange 插值 $I_n f$ 对 $f \in C^\infty$ 能达到超代数收敛：对任意 $m \in \mathbb{N}$，$\|f - I_n f\|_\infty \le C_m n^{-m}$。

记最佳一致逼近误差为 $E_n(f) = \min_{p \in \mathcal{P}_n} \|f - p\|_\infty$。用 Bernstein 多项式只能推出 $E_n(f) \le \frac{3}{2}\omega_f\!\left(\frac{1}{\sqrt{n}}\right)$，而真正的最优阶由 **Jackson 定理（Jackson's theorem）** 给出：

> [!IMPORTANT]
> **Theorem 4.8（Jackson 定理）**
>
> 存在与 $f, n$ 无关的常数 $C > 0$，使得：
>
> 1. 对任意 $f \in C[a, b]$，有 $E_n(f) \le C\,\omega_f\!\left(\dfrac{1}{n}\right)$（故 $f \in \mathrm{Lip} \implies E_n(f) = O(n^{-1})$）；
> 2. **高阶 Jackson 定理**：若 $f \in C^r[a, b]$（$r \ge 0$），则
>
>     $$
>     E_n(f) \le C\,\frac{1}{n^r}\,\omega_{f^{(r)}}\!\left(\frac{1}{n}\right).
>     $$

除了多项式空间 $\mathcal{P}_n$，函数逼近还常用有理函数类 $\mathcal{R}_n = \left\{\frac{p}{q} : p, q \in \mathcal{P}_n\right\}$（例如求解分数阶方程 $(-\Delta)^{1/2}u = f$ 时用有理函数逼近 $\sqrt{x} \approx p_n/q_n$）以及深度神经网络类 $\mathrm{DNN}_{N, L}$。对 $[0, 1]^d$ 上的 Lipschitz 函数，深度网络的逼近误差 $E_{N, L}(f) = \inf_{g \in \mathrm{DNN}_{N, L}} \|f - g\|_\infty$ 可达到 $C N^{-2/d} L^{-2/d} \log^{\cdots}(NL)$ 的量级。

---

## Chebyshev 多项式与极小化性质

### 定义、零点与一般区间推广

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

$T_{n+1}(x)$ 的全部 $n + 1$ 个零点称为 **Chebyshev 节点（Chebyshev nodes）**：

$$
r_k = \cos\frac{(2k + 1)\pi}{2(n + 1)}, \qquad 0 \le k \le n.
$$

验证非常直接：由 $\arccos r_k = \frac{(2k + 1)\pi}{2(n + 1)}$，有

$$
T_{n+1}(r_k) = \cos\bigl((n + 1)\arccos r_k\bigr) = \cos\frac{(2k + 1)\pi}{2} = 0.
$$

对于一般区间 $[a, b]$，通过线性仿射变换

$$
t \longmapsto \frac{b - a}{2}t + \frac{b + a}{2}
$$

把 $[-1, 1]$ 映到 $[a, b]$，就得到 $[a, b]$ 上的 Chebyshev 节点：

$$
x_k = \frac{b - a}{2}\cos\frac{(2k + 1)\pi}{2(n + 1)} + \frac{b + a}{2}, \qquad 0 \le k \le n.
$$

> [!NOTE]
> **Example 4.2（低次 Chebyshev 节点）**
>
> 在 $[-1, 1]$ 上：
>
> - $n = 1$：$T_2(x) = 2x^2 - 1$，零点为 $r_0 = -\dfrac{1}{\sqrt{2}}$，$r_1 = \dfrac{1}{\sqrt{2}}$；
> - $n = 2$：$T_3(x) = 4x^3 - 3x$，零点为 $r_0 = -\dfrac{\sqrt{3}}{2}$，$r_1 = 0$，$r_2 = \dfrac{\sqrt{3}}{2}$。

### 首一多项式最大模的极小化定理

> [!IMPORTANT]
> **Theorem 4.9（首一多项式最大模的 Chebyshev 下界）**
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

这一极小化性质等价于：在 $\mathcal{P}_n$ 中逼近 $x^{n+1}$ 的最佳一致逼近多项式为 $x^{n+1} - 2^{-n}T_{n+1}(x)$，误差为 $2^{-n}$；同时它也直接决定了[第 5 章](05-polynomial-interpolation.md)多项式插值中使节点多项式 $\|\pi_{n+1}\|_{C[-1,1]}$ 最小的最优插值节点。

---

## 相关笔记

- 数学分析的[函数项级数](../analysis/10-function-series.md)讨论了一致收敛与连续函数空间 $C[a,b]$ 的基本性质，是一致逼近理论的前置基础。

---

## 参考资料

1. 课堂手写笔记：`Nov-5-2026.pdf`、`Nov-12-2026.pdf` 与 `Oct-29-2026.pdf`（Chebyshev 多项式部分）（涵盖赋范线性空间最佳逼近的存在性与严格凸唯一性、$L^1[0, 1]$ 反例、Chebyshev 交错定理与唯一性证明、Bernstein 矩恒等式与 Weierstrass 定理构造性证明、保形性质与 DNN 万能逼近性质、连续模七条性质、Bernstein 定量速率证明、Jackson 定理及 Chebyshev 极小化性质；修正了 `Nov-5` 第 13 页 `Wierstrass` 拼写与 `Nov-12` 第 5 页漏写的 $\delta^2$ 平方指数）。
2. 课程讲义：Qinghai Zhang, *Notes on Numerical Analysis and Numerical Methods for Differential Equations* (Spring 2026), Chapter 5（用于核对章节结构、术语译名与逼近定理表述）。
