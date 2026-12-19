---
title: 最小二乘逼近
up: 06-polynomial-splines.md
tags:
  - 数值分析
  - 最小二乘
  - 正交多项式
---

# 第 7 章：最小二乘逼近

> 对应讲义 Ch. 8（Least-squares Approximation）。本章转入 $L^2$ 范数下的最佳平方逼近，介绍正交投影特征、法方程与 Gram 矩阵、Legendre 与 Chebyshev 正交多项式、Fourier 截断逼近、Gram-Schmidt 正交化以及 Bessel 不等式与 Parseval 恒等式；随后推广到离散最小二乘问题，说明为何应避免直接求解法方程，并借助薄 QR 分解给出稳健解法与 Hadamard 不等式的简洁证明。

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
> **Proposition 7.1（Legendre 多项式的正交性与实根分布）**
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

## Gram-Schmidt 正交化与 Bessel 不等式

### Gram-Schmidt 正交化

给定任意线性无关基底 $\{g_1, g_2, \dots, g_n\}$，通过依次减去在已有正交子空间上的正交投影，可将其正交化为 $\{g_1^*, g_2^*, \dots, g_n^*\}$：

$$
\begin{aligned}
g_1^* &= g_1, \\
g_k^* &= g_k - Q_{\mathrm{span}\{g_1^*, \dots, g_{k-1}^*\}} g_k
= g_k - \sum_{j=1}^{k-1} \frac{\langle g_k, g_j^* \rangle}{\|g_j^*\|_2^2}\,g_j^*, \qquad k = 2, \dots, n.
\end{aligned}
$$

> [!NOTE]
> **Example 7.1（由幂基正交化构造首一 Legendre 多项式）**
>
> 在 $[-1, 1]$ 上对幂基 $\{1, x, x^2\}$ 实施无权 $L^2$ Gram-Schmidt 正交化：
>
> 1. $p_0(x) = 1$（$\|p_0\|_2^2 = \int_{-1}^{1} 1\,dx = 2$）；
> 2. $p_1(x) = x - \dfrac{\langle p_0, x \rangle}{\|p_0\|_2^2}\,p_0 = x - 0 = x$（因 $\int_{-1}^{1} x\,dx = 0$）；
> 3. $p_2(x) = x^2 - \dfrac{\langle p_0, x^2 \rangle}{\|p_0\|_2^2}\,p_0 - \dfrac{\langle p_1, x^2 \rangle}{\|p_1\|_2^2}\,p_1 = x^2 - \dfrac{2/3}{2}\cdot 1 - 0 = x^2 - \dfrac{1}{3}$。
>
> 所得 $\{1,\; x,\; x^2 - \frac{1}{3}\}$ 正是首一化后的 Legendre 多项式（与 $P_0, P_1, P_2$ 仅差常数倍）。

### Bessel 不等式与 Parseval 恒等式

设 $\{q_1, \dots, q_{n+1}\}$ 是 $\mathcal{P}_n$ 关于 $L^2$ 内积 $\langle f, g \rangle = \int_a^b fg\,dx$ 的标准正交基，则 $f$ 在 $\mathcal{P}_n$ 上的最佳平方逼近为正交投影 $p_* = \sum_{i=1}^{n+1} \langle f, q_i \rangle q_i$。

> [!IMPORTANT]
> **Theorem 7.1（Bessel 不等式与 Parseval 恒等式）**
>
> 1. **Bessel 不等式**：对任意有限标准正交组 $\{q_1, \dots, q_{n+1}\}$，有
>
>     $$
>     \sum_{i=1}^{n+1} |\langle f, q_i \rangle|^2 \le \|f\|_2^2.
>     $$
>
> 2. **Parseval 恒等式**：若 $\{q_i\}_{i=1}^{\infty}$ 为 $L^2[a, b]$ 的完备标准正交基，则等号在无穷级数意义下成立：
>
>     $$
>     \sum_{i=1}^{\infty} |\langle f, q_i \rangle|^2 = \|f\|_2^2.
>     $$

*证明（Bessel 不等式）*：因 $f - p_* \perp \mathcal{P}_n$ 且 $p_* \in \mathcal{P}_n$，有 $\langle f - p_*, p_* \rangle = 0$，由勾股定理得

$$
\|f - p_*\|_2^2 + \|p_*\|_2^2 = \|f\|_2^2 \implies \|p_*\|_2^2 \le \|f\|_2^2.
$$

利用标准正交性 $\langle q_i, q_j \rangle = \delta_{ij}$ 展开左端：

$$
\|p_*\|_2^2
= \left\langle \sum_{i=1}^{n+1} \langle f, q_i \rangle q_i,\; \sum_{j=1}^{n+1} \langle f, q_j \rangle q_j \right\rangle
= \sum_{i, j = 1}^{n+1} \langle f, q_i \rangle \langle f, q_j \rangle \delta_{ij}
= \sum_{i=1}^{n+1} |\langle f, q_i \rangle|^2.
$$

代回即得证。$\square$

---

## 离散最小二乘与 QR 分解

### 从连续内积到离散最小二乘

在实际问题中，往往只能测得函数在 $m$ 个采样点 $x_1, x_2, \dots, x_m \in [a, b]$（$m \gg n$）上的取值 $f(x_1), \dots, f(x_m)$，无法直接计算连续积分 $\int_a^b |f - p|^2\,dx$。此时改用加权离散 2-范数（权系数 $w_j > 0$）逼近积分，形成**离散最小二乘（discrete least squares）**问题：寻找 $p_* \in \mathcal{P}_n$ 使得

$$
\sum_{j=1}^{m} w_j \bigl|f(x_j) - p_*(x_j)\bigr|^2
= \min_{p \in \mathcal{P}_n} \sum_{j=1}^{m} w_j \bigl|f(x_j) - p(x_j)\bigr|^2.
$$

取 $\mathcal{P}_n$ 的一组基 $\{g_1, \dots, g_{n+1}\}$，设 $p(x) = \sum_{i=1}^{n+1} c_i g_i(x)$。把权重 $w_j^{1/2}$ 吸收到向量与矩阵中：定义右端向量 $\vec{b} \in \mathbb{R}^m$ 与**设计矩阵（design matrix）** $A \in \mathbb{R}^{m \times (n+1)}$：

$$
b_j = w_j^{1/2} f(x_j), \qquad A_{ji} = w_j^{1/2} g_i(x_j),
\qquad 1 \le j \le m,\; 1 \le i \le n + 1.
$$

离散最小二乘问题随即转化为标准的线性最小二乘问题（称 $\vec{b} - A\vec{c}$ 为**残差（residual）**）：

$$
\min_{\vec{c} \in \mathbb{R}^{n+1}} \|\vec{b} - A\vec{c}\|_2^2.
$$

当 $A$ 列满秩（$\mathrm{rank}(A) = n + 1$）时，它等价于**法方程（normal equation）** $A^T A \vec{c} = A^T \vec{b}$。但在数值计算中，直接构造并求解法方程有两大隐患：

1. 若选用幂基 $\{1, x, \dots, x^n\}$ 在 $[0, 1]$ 上做连续最小二乘，Gram 矩阵 $G_{ij} = \int_0^1 x^{i+j-2}\,dx = \dfrac{1}{i + j - 1}$ 恰好是高度病态的 Hilbert 矩阵；
2. 构造 $A^T A$ 会把条件数平方：$\kappa_2(A^T A) = \kappa_2(A)^2$，放大舍入误差。

### 薄 QR 分解与最小二乘求解

更稳健的做法是对列满秩长矩阵 $A \in \mathbb{R}^{m \times (n+1)}$（$m > n + 1$）作**薄 QR 分解（thin QR decomposition）**：

$$
A = QR, \qquad Q = [\vec{q}_1, \dots, \vec{q}_{n+1}] \in \mathbb{R}^{m \times (n+1)},\quad R \in \mathbb{R}^{(n+1) \times (n+1)},
$$

其中 $Q$ 的列向量两两标准正交（$Q^T Q = I$），$R$ 为对角元为正的上三角矩阵。

从概念上，QR 分解可以直接由对 $A = [\vec{a}_1, \dots, \vec{a}_{n+1}]$ 各列做 Gram-Schmidt 正交化得到：先令 $\tilde{\vec{q}}_1 = \vec{a}_1$，$\tilde{\vec{q}}_k = \vec{a}_k - \sum_{j=1}^{k-1} \frac{\langle \vec{a}_k, \tilde{\vec{q}}_j \rangle}{\|\tilde{\vec{q}}_j\|_2^2}\tilde{\vec{q}}_j$，反解出 $\vec{a}_k$ 关于 $\{\tilde{\vec{q}}_1, \dots, \tilde{\vec{q}}_k\}$ 的上三角线性组合，再将每列单位化 $\vec{q}_k = \tilde{\vec{q}}_k / \|\tilde{\vec{q}}_k\|_2$，同时把伸缩因子 $\|\tilde{\vec{q}}_k\|_2$ 乘入 $R$ 的对应行（使 $R_{kk} = \|\tilde{\vec{q}}_k\|_2 > 0$）。

有了 $A = QR$，最小二乘问题 $\min_{\vec{c}} \|\vec{b} - A\vec{c}\|_2$ 可以从几何与代数两个等价角度瞬间解出：

- **正交投影角度**：$A\vec{c}$ 在列空间 $R(A) = \mathrm{span}\{\vec{q}_1, \dots, \vec{q}_{n+1}\}$ 中取到离 $\vec{b}$ 最近的点，即正交投影 $A\vec{c} = \sum_{i=1}^{n+1} \langle \vec{b}, \vec{q}_i \rangle \vec{q}_i = QQ^T \vec{b}$。代入 $A = QR$ 并左乘 $Q^T$，得上三角方程组

    $$
    R\vec{c} = Q^T \vec{b}.
    $$

- **勾股分解角度**：把 $\vec{b}$ 拆为 $\vec{b} = \vec{b}_\parallel + \vec{b}_\perp$，其中 $\vec{b}_\parallel = QQ^T \vec{b} \in R(A)$，$\vec{b}_\perp = (I - QQ^T)\vec{b} \perp R(A)$。利用正交列矩阵保 2-范数（$\|Q\vec{v}\|_2 = \|\vec{v}\|_2$）：

    $$
    \begin{aligned}
    \|\vec{b} - A\vec{c}\|_2^2
    &= \|\vec{b}_\perp\|_2^2 + \|\vec{b}_\parallel - A\vec{c}\|_2^2 \\
    &= \|\vec{b}_\perp\|_2^2 + \bigl\|Q(Q^T \vec{b} - R\vec{c})\bigr\|_2^2
    = \|\vec{b}_\perp\|_2^2 + \|Q^T \vec{b} - R\vec{c}\|_2^2.
    \end{aligned}
    $$

    令第二项为零，同样得到 $R\vec{c} = Q^T \vec{b}$，回代即可求得 $\vec{c}$，全程不构造 $A^T A$。

### Hadamard 不等式

借助方阵的 QR 分解，可以极简洁地证明行列式的 **Hadamard 不等式（Hadamard inequality）**。

> [!IMPORTANT]
> **Theorem 7.2（Hadamard 不等式）**
>
> 设方阵 $A = [\vec{a}_1, \vec{a}_2, \dots, \vec{a}_n] \in \mathbb{R}^{n \times n}$，则
>
> $$
> |\det A| \le \|\vec{a}_1\|_2\,\|\vec{a}_2\|_2 \cdots \|\vec{a}_n\|_2.
> $$

几何上，$|\det A|$ 是由列向量 $\vec{a}_1, \dots, \vec{a}_n$ 张成的 $n$ 维平行多面体体积，它不超过各棱长相同、彼此正交的长方体体积 $\prod_{i=1}^{n} \|\vec{a}_i\|_2$。

*证明*：若 $A$ 奇异则左端为 $0$，不等式平凡成立；下设 $A$ 可逆，作 QR 分解 $A = QR$，其中 $Q$ 为正交阵（$|\det Q| = 1$），$R$ 的对角元为 Gram-Schmidt 未单位化正交向量 $\tilde{\vec{q}}_i$ 的长度 $\|\tilde{\vec{q}}_i\|_2$。于是

$$
|\det A| = |\det Q|\,|\det R| = \prod_{i=1}^{n} \|\tilde{\vec{q}}_i\|_2.
$$

因为 $\tilde{\vec{q}}_i = \vec{a}_i - P_{\mathrm{span}\{\tilde{\vec{q}}_1, \dots, \tilde{\vec{q}}_{i-1}\}} \vec{a}_i$ 是 $\vec{a}_i$ 减去正交投影后的垂直分量，必满足 $\|\tilde{\vec{q}}_i\|_2 \le \|\vec{a}_i\|_2$，代回即得证。$\square$

将不等式平方立得 Gram 矩阵行列式界：$\det(A^T A) = (\det A)^2 \le \prod_{i=1}^{n} \|\vec{a}_i\|_2^2$。推广到函数空间的 Gram 矩阵 $G_{ij} = \langle g_j, g_i \rangle = \int_a^b g_j g_i\,dx$（$1 \le i, j \le n + 1$），同样有

$$
|\det G| \le \|g_1\|_2^2\,\|g_2\|_2^2 \cdots \|g_{n+1}\|_2^2.
$$

---

## 相关笔记

- 高等代数的[内积空间](../algebra/07-inner-product-spaces.md)与[直和理论与方程组的通解公式](../algebra/13-direct-sums-and-least-squares.md)从有限维欧氏空间给出了正交投影、Gram-Schmidt 正交化与矛盾方程组最小二乘解的代数理论。
- 数值代数的[最小二乘问题](../numalg/04-least-squares.md)深入比较了法方程与基于 Householder/Givens 变换的 QR 正交化在数值稳定性上的差异。

---

## 参考资料

1. 课堂手写笔记：`Nov-26-2026.pdf` 后半部分与 `Dec-3-2026.pdf` 前半部分（$L^2$ 最佳平方逼近与 Gram 矩阵、Legendre 与 Chebyshev 正交多项式、Fourier 截断逼近、正交多项式单实根证明、Gram-Schmidt 正交化、Bessel 不等式与 Parseval 恒等式、离散最小二乘与法方程、薄 QR 分解及 Hadamard 不等式；修正了 `Nov-26` 第 8–9 页求和上限笔误 $n \to n + 1$、第 11 页积分换元对称倍数 $2 \to \frac{1}{2}$，以及 `Dec-3` 第 4 页内层求和上限 $m \to n + 1$ 与第 7 页对角缩放矩阵指标笔误）。
2. 课程讲义：Qinghai Zhang, *Notes on Numerical Analysis and Numerical Methods for Differential Equations* (Spring 2026), Chapter 8（用于核对章节结构、术语译名与正交多项式记号）。
