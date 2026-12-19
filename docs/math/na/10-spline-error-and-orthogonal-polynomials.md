---
title: 三次样条误差证明、最佳平方逼近与正交多项式
up: index.md
tags:
  - 数值分析
  - 样条函数
  - 正交多项式
---

# 第 10 讲：三次样条误差证明、最佳平方逼近与正交多项式

> 本讲前半部分通过严格对角占优矩阵的逆范数界完成自然三次样条四阶误差界 $\|f - s\|_\infty \le \frac{h^4}{16}\|f^{(4)}\|_\infty$ 的证明；后半部分转入 $L^2$ 范数下的最佳平方逼近，介绍法方程与 Gram 矩阵、Legendre 与 Chebyshev 正交多项式、Fourier 截断逼近、正交多项式实根分布以及 Gram-Schmidt 正交化方法。

---

## 自然三次样条的四阶误差证明

延续第 9 讲的设定，记自然三次样条空间为

$$
S_3^2(\Delta) = \Bigl\{g \in C^2[a, b] : g\big|_{[x_i, x_{i+1}]} \in \mathcal{P}_3,\; g''(a) = g''(b) = 0\Bigr\},
$$

并记自然三次样条插值算子为 $S_\Delta: f \mapsto s = S_\Delta f$（若 $f \in S_3^2(\Delta)$，由唯一性有 $S_\Delta f = f$）。

### 样条算子的稳定性引理

> [!IMPORTANT]
> **Lemma 10.1（自然三次样条算子的二阶导数稳定性）**
>
> 对任意 $f \in C^2[a, b]$，自然三次样条 $s = S_\Delta f$ 满足
>
> $$
> \|(S_\Delta f)''\|_\infty \le 3\|f''\|_\infty.
> $$

*证明*：因为 $s''$ 在每个子区间上是线性函数且在两端取 $M_0 = M_N = 0$，其最大模必在某个内部节点 $x_i$（$1 \le i \le N - 1$）处取到：

$$
\|(S_\Delta f)''\|_\infty = \|s''\|_\infty = \max_{0 \le j \le N} |M_j| = \|\vec{M}\|_\infty = |M_i|.
$$

考察三对角方程组 $A\vec{M} = \vec{\gamma}$ 的第 $i$ 行 $\mu_i M_{i-1} + 2 M_i + \nu_i M_{i+1} = \gamma_i$，利用三角不等式与 $\mu_i + \nu_i = 1$：

$$
|\gamma_i| \ge 2|M_i| - \mu_i|M_{i-1}| - \nu_i|M_{i+1}|
\ge (2 - \mu_i - \nu_i)|M_i| = |M_i|.
$$

这同时说明 $\|\vec{M}\|_\infty \le \|\vec{\gamma}\|_\infty$，即三对角系数矩阵的逆满足 $\|A^{-1}\|_\infty \le 1$。再由第 6 讲二阶差商中值定理，

$$
\|(S_\Delta f)''\|_\infty = |M_i| \le |\gamma_i| = 6\bigl|f[x_{i-1}, x_i, x_{i+1}]\bigr|
= 6\left|\frac{1}{2}f''(\xi)\right| \le 3\|f''\|_\infty.
$$

$\square$

### 四阶一致误差界

> [!IMPORTANT]
> **Theorem 10.1（自然三次样条的四阶误差界）**
>
> 设 $f \in C^4[a, b]$ 且满足自然边界条件 $f''(a) = f''(b) = 0$，网格尺寸 $h = \max_{0 \le i \le N-1} h_i$，则自然三次样条插值 $s = S_\Delta f$ 满足
>
> $$
> \|f - s\|_\infty \le \frac{h^4}{16}\|f^{(4)}\|_\infty.
> $$

*证明*：记 $w = I_\Delta(f'') \in S_1^0(\Delta)$ 为 $f''$ 的分段线性插值。因为 $w(a) = f''(a) = 0$ 且 $w(b) = f''(b) = 0$，对 $w$ 积分两次得到函数 $W \in S_3^2(\Delta)$，满足 $W'' = w$ 且 $W''(a) = W''(b) = 0$，从而 $S_\Delta W = W$。

借助线性算子 $S_\Delta$ 与 Lemma 10.1：

$$
\begin{aligned}
\|w - s''\|_\infty
&= \|W'' - s''\|_\infty = \|(S_\Delta W)'' - (S_\Delta f)''\|_\infty \\
&= \bigl\|[S_\Delta(W - f)]''\bigr\|_\infty
\le 3\|(W - f)''\|_\infty = 3\|w - f''\|_\infty.
\end{aligned}
$$

由分段线性插值误差界 $\|f'' - w\|_\infty \le \frac{1}{8}\|f^{(4)}\|_\infty h^2$，结合第 9 讲已证的 $\|f - s\|_\infty \le \frac{h^2}{8}\|f'' - s''\|_\infty$：

$$
\begin{aligned}
\|f - s\|_\infty
&\le \frac{h^2}{8}\bigl(\|f'' - w\|_\infty + \|w - s''\|_\infty\bigr) \\
&\le \frac{h^2}{8}\left(\frac{1}{8}\|f^{(4)}\|_\infty h^2 + \frac{3}{8}\|f^{(4)}\|_\infty h^2\right)
= \frac{h^4}{16}\|f^{(4)}\|_\infty.
\end{aligned}
$$

$\square$

顺带一提，实际构造样条空间 $S_3^2(\Delta)$ 的一组局部支集基底时，常用 **B-样条（B-splines）** $S_3^2(\Delta) = \mathrm{span}\{B_1, \dots, B_M\}$。

---

## $L^2$ 最佳平方逼近与法方程

把线性代数中的最小二乘 $\min \|b - Ax\|_2$ 推广到函数空间：对 $[a, b]$ 上的实值函数 $f, g$，定义 **$L^2$ 内积**、**$L^2$ 范数**以及带正权函数 $\rho(x) > 0$ 的**加权 $L^2$ 内积**：

$$
\langle f, g \rangle = \int_a^b f(x)g(x)\,dx, \qquad
\|f\|_2 = \sqrt{\langle f, f \rangle}, \qquad
\langle f, g \rangle_\rho = \int_a^b f(x)g(x)\rho(x)\,dx.
$$

若 $\langle f, g \rangle = 0$，称 $f$ 与 $g$ **正交（orthogonal）**；若函数组 $\{f_1, \dots, f_n\}$ 满足 $\langle f_i, f_j \rangle = 0$（$i \neq j$），称其为**正交组**；若进一步满足 $\langle f_i, f_j \rangle = \delta_{ij}$，称其为**标准正交组（orthonormal）**。

### 正交投影特征与 Gram 矩阵

给定 $f \in L^2[a, b]$，求 $p_* \in \mathcal{P}_n$ 极小化 $\|f - p_*\|_2 = \min_{p \in \mathcal{P}_n} \|f - p\|_2$。几何上，$p_*$ 就是 $f$ 在子空间 $\mathcal{P}_n$ 上的正交投影：

$$
\|f - p_*\|_2 = \min_{p \in \mathcal{P}_n} \|f - p\|_2
\iff f - p_* \perp \mathcal{P}_n
\iff \langle f - p_*, q \rangle = 0,\quad \forall q \in \mathcal{P}_n.
$$

*充分性验证*：若 $\langle f - p_*, q \rangle = 0$ 对任意 $q \in \mathcal{P}_n$ 成立，则对任意 $p \in \mathcal{P}_n$ 取 $q = p_* - p \in \mathcal{P}_n$，由勾股定理：

$$
\|f - p\|_2^2 = \|(f - p_*) + (p_* - p)\|_2^2
= \|f - p_*\|_2^2 + \|p - p_*\|_2^2 \ge \|f - p_*\|_2^2,
$$

且等号仅在 $p = p_*$ 时成立。

取 $\mathcal{P}_n$ 的任意一组基 $\{g_1, g_2, \dots, g_{n+1}\}$（例如幂基 $g_i(x) = x^{i-1}$），设 $p_* = \sum_{j=1}^{n+1} c_j g_j$。正交条件等价于关于系数 $\vec{c} = (c_1, \dots, c_{n+1})^T$ 的线性方程组（法方程）：

$$
\sum_{j=1}^{n+1} \langle g_j, g_i \rangle c_j = \langle f, g_i \rangle, \qquad i = 1, \dots, n + 1,
$$

即 $G\vec{c} = \vec{b}$，其中 $G = \bigl(\langle g_j, g_i \rangle\bigr)_{1 \le i, j \le n+1}$ 称为 **Gram 矩阵（Gram matrix）**。Gram 矩阵总是**对称正定（symmetric positive-definite, SPD）**的。

如果选用的基底本身正交，法方程立即对角化，无需解线性方程组：

- 若 $\{g_1, \dots, g_{n+1}\}$ 为**标准正交基**，则 $G = I$，
  
    $$
    p_* = \sum_{j=1}^{n+1} \langle f, g_j \rangle g_j.
    $$

- 若 $\{g_1, \dots, g_{n+1}\}$ 为**正交基**，则

    $$
    p_* = \sum_{j=1}^{n+1} \frac{\langle f, g_j \rangle}{\|g_j\|_2^2}\,g_j.
    $$

---

## 经典正交多项式与正交系

### Legendre 多项式

在 $[-1, 1]$ 上配备无权内积 $\langle f, g \rangle = \int_{-1}^{1} fg\,dx$，定义 $n$ 次 **Legendre 多项式（Legendre polynomial）**（Rodrigues 公式）：

$$
P_n(x) = \frac{1}{2^n n!}\,\frac{d^n}{dx^n}\bigl[(x^2 - 1)^n\bigr] \in \mathcal{P}_n.
$$

系数 $\frac{1}{2^n n!}$ 保证归一化条件 $P_n(1) = 1$。前几项为

$$
P_0(x) = 1, \qquad P_1(x) = x, \qquad
P_2(x) = \frac{1}{8}\bigl[(x^2 - 1)^2\bigr]'' = \frac{1}{2}(3x^2 - 1).
$$

> [!IMPORTANT]
> **Proposition 10.1（Legendre 多项式的正交性与实根分布）**
>
> 1. $\{P_0, P_1, \dots, P_n\}$ 关于 $[-1, 1]$ 上的无权 $L^2$ 内积两两正交；
> 2. $P_n(x)$ 在开区间 $(-1, 1)$ 内恰有 $n$ 个互异实单根。

*证明*：

1. 设 $m < n$。对 $\langle P_m, P_n \rangle = C \int_{-1}^{1} P_m(x)\,\frac{d^n}{dx^n}[(x^2 - 1)^n]\,dx$ 连续作 $m + 1$ 次分部积分。由于 $(x^2 - 1)^n$ 在 $x = \pm 1$ 处有 $n$ 重零点，前 $n - 1$ 阶导数在端点 $\pm 1$ 处全为零，而 $m + 1 \le n$，所有边界项均消失；剩余被积函数中出现 $P_m^{(m+1)}(x) \equiv 0$，故 $\langle P_m, P_n \rangle = 0$。
2. 反证法（以 $n = 3$ 为例，一般情形完全相同）：$P_3 \perp \mathcal{P}_2$。若 $P_3$ 在 $(-1, 1)$ 内变号零点少于 $3$ 个，例如只有 $2$ 个变号零点 $-1 < x_0 < x_1 < 1$，构造 $q(x) = (x - x_0)(x - x_1) \in \mathcal{P}_2$。则乘积 $P_3(x)q(x)$ 在 $(-1, 1)$ 上恒不变号且不恒为零，导致 $0 = \langle P_3, q \rangle = \int_{-1}^{1} P_3(x)q(x)\,dx \neq 0$，矛盾。$\square$

### Chebyshev 多项式的加权正交性

Chebyshev 多项式 $T_n(x) = \cos(n \arccos x)$ 在 $[-1, 1]$ 上关于权函数 $\rho(x) = \dfrac{1}{\sqrt{1 - x^2}}$ 正交。作变量代换 $x = \cos\theta$（$\theta \in [0, \pi]$，$dx = -\sin\theta\,d\theta$）：

$$
\begin{aligned}
\int_{-1}^{1} T_n(x)T_m(x)\,\frac{1}{\sqrt{1 - x^2}}\,dx
&= \int_{\pi}^{0} \cos(n\theta)\cos(m\theta)\,\frac{-\sin\theta}{\sin\theta}\,d\theta \\
&= \int_{0}^{\pi} \cos(n\theta)\cos(m\theta)\,d\theta \\
&= \frac{1}{2}\int_{-\pi}^{\pi} \cos(n\theta)\cos(m\theta)\,d\theta = 0 \qquad (m \neq n).
\end{aligned}
$$

### 三角多项式与 Fourier 级数

在 $[-\pi, \pi]$ 上配备内积 $\langle f, g \rangle = \int_{-\pi}^{\pi} fg\,dx$，三角函数组 $\{1, \cos x, \sin x, \dots, \cos(nx), \sin(nx)\}$ 两两正交，张成 $n$ 阶三角多项式空间 $\mathbb{T}_n$。因此 $f$ 在 $\mathbb{T}_n$ 中的最佳平方逼近正是其 $n$ 阶截断 Fourier 级数：

$$
p_*(x) = \underbrace{\frac{\langle f, 1 \rangle}{\|1\|_2^2}}_{a_0} \cdot 1
+ \sum_{m=1}^{n} \underbrace{\frac{\langle f, \cos(mx) \rangle}{\|\cos(mx)\|_2^2}}_{a_m}\cos(mx)
+ \sum_{m=1}^{n} \underbrace{\frac{\langle f, \sin(mx) \rangle}{\|\sin(mx)\|_2^2}}_{b_m}\sin(mx).
$$

---

## Gram-Schmidt 正交化

给定任意线性无关基底 $\{g_1, g_2, \dots, g_n\}$，通过依次减去在已有正交子空间上的正交投影，可将其正交化为 $\{g_1^*, g_2^*, \dots, g_n^*\}$：

$$
\begin{aligned}
g_1^* &= g_1, \\
g_k^* &= g_k - Q_{\mathrm{span}\{g_1^*, \dots, g_{k-1}^*\}} g_k
= g_k - \sum_{j=1}^{k-1} \frac{\langle g_k, g_j^* \rangle}{\|g_j^*\|_2^2}\,g_j^*, \qquad k = 2, \dots, n.
\end{aligned}
$$

> [!NOTE]
> **Example 10.1（由幂基正交化构造首一 Legendre 多项式）**
>
> 在 $[-1, 1]$ 上对幂基 $\{1, x, x^2\}$ 实施无权 $L^2$ Gram-Schmidt 正交化：
>
> 1. $p_0(x) = 1$（$\|p_0\|_2^2 = \int_{-1}^{1} 1\,dx = 2$）；
> 2. $p_1(x) = x - \dfrac{\langle p_0, x \rangle}{\|p_0\|_2^2}\,p_0 = x - 0 = x$（因 $\int_{-1}^{1} x\,dx = 0$）；
> 3. $p_2(x) = x^2 - \dfrac{\langle p_0, x^2 \rangle}{\|p_0\|_2^2}\,p_0 - \dfrac{\langle p_1, x^2 \rangle}{\|p_1\|_2^2}\,p_1 = x^2 - \dfrac{2/3}{2}\cdot 1 - 0 = x^2 - \dfrac{1}{3}$。
>
> 所得 $\{1,\; x,\; x^2 - \frac{1}{3}\}$ 正是首一化后的 Legendre 多项式（与 $P_0, P_1, P_2$ 仅差常数倍）。

---

## 参考资料

1. 课堂手写笔记：`Nov-26-2026.pdf`（本讲全部内容取自课堂板书，包括自然三次样条算子稳定性引理与四阶误差界证明、$L^2$ 最佳平方逼近与 Gram 矩阵、Legendre 与 Chebyshev 正交多项式、Fourier 截断逼近、正交多项式单实根证明及 Gram-Schmidt 正交化；修正了第 8–9 页求和上限笔误 $n \to n + 1$ 以及第 11 页 Chebyshev 正交性积分换元对称倍数的笔误 $2 \to \frac{1}{2}$）。
2. 课程讲义：Qinghai Zhang, *Notes on Numerical Analysis and Numerical Methods for Differential Equations* (Spring 2026)（用于核对术语译名与正交多项式记号）。
