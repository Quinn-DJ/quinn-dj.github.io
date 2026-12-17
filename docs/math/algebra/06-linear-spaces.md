---
title: 线性空间
up: 05-lines-and-planes-in-space.md
tags:
  - 高等代数
  - 线性空间
  - 向量组
  - 线性方程组
---

# 第6章：线性空间

> 几何空间 $\mathbb{R}^3$ 中的向量、同型矩阵、多项式与实值函数虽然形态各异，但它们所具备的加法和数乘运算遵循完全相同的规律。本章通过公理化方式建立线性空间（linear space）的初步理论，借助线性相关性、秩、基与维数把抽象空间转化为坐标计算，并由此打通矩阵的秩与向量组的秩，给出齐次与非齐次线性方程组解的完整结构。

!!! note math-env unnumbered "记号约定"
    若没有特别说明，本章采用以下记号：

    - $\mathbb{F}$ 表示数域，$\mathbb{F}^{m \times n}$ 表示 $\mathbb{F}$ 上全体 $m \times n$ 矩阵构成的集合，$\mathbb{F}^n = \mathbb{F}^{n \times 1}$ 表示 $n$ 元列向量空间（在不引起混淆时，$\mathbb{F}^{1 \times n}$ 也简记为 $\mathbb{F}^n$）。
    - $\mathbb{F}[x]$ 表示数域 $\mathbb{F}$ 上全体一元多项式函数构成的集合，$\mathbb{F}[x]_n$ 表示次数不超过 $n - 1$ 的一元多项式函数全体（包含零多项式）。
    - $\theta$ 表示线性空间 $V$ 中的零向量，$-\alpha$ 表示向量 $\alpha$ 的负向量。
    - $r(\alpha_1, \alpha_2, \dots, \alpha_s)$ 表示向量组的秩，$r(A)$ 表示矩阵 $A$ 的秩，$E$ 或 $E_n$ 表示单位矩阵。
    - $\dim V$ 表示线性空间 $V$ 的维数，$L(\alpha_1, \dots, \alpha_s)$ 或 $\operatorname{Span}(\alpha_1, \dots, \alpha_s)$ 表示由向量组张成的子空间。
    - $s, t, m, n$ 均表示正整数。

---

## 1. 线性空间的定义

在[第4章](04-vector-algebra.md)中，三维几何空间 $\mathbb{R}^3$ 中的向量有加法、数乘和叉乘；在[第1章](01-linear-systems-and-matrices.md)中，矩阵空间 $\mathbb{F}^{m \times n}$ 有矩阵加法、数乘（当 $m = n$ 时还有矩阵乘法）；在微积分中，闭区间 $[a, b]$ 上的实值函数全体也有函数加法、数乘、乘法与复合。撇开各自特有的运算，这三类集合上的加法与数乘满足完全一致的代数规律。抽象出这两类运算的共同公理，就得到线性空间的定义。

### 1.1 公理化定义

!!! definition math-env numbered "定义 6.1.1（线性空间）"
    设 $\mathbb{F}$ 是一个数域，$V$ 是一个非空集合。在 $V$ 上定义了一个二元运算（称为**加法**，记作 $+$，即对任意 $\alpha, \beta \in V$ 唯一对应 $\alpha + \beta \in V$）以及一个 $\mathbb{F}$ 与 $V$ 之间的运算（称为**数乘**，即对任意 $k \in \mathbb{F}, \alpha \in V$ 唯一对应 $k\alpha \in V$）。如果这两种运算满足以下 8 条公理：

    1. **加法交换律**：$\alpha + \beta = \beta + \alpha$，$\forall \alpha, \beta \in V$；
    2. **加法结合律**：$(\alpha + \beta) + \gamma = \alpha + (\beta + \gamma)$，$\forall \alpha, \beta, \gamma \in V$；
    3. **存在零元素**：存在 $\theta \in V$，使得 $\alpha + \theta = \alpha$，$\forall \alpha \in V$；
    4. **存在负元素**：$\forall \alpha \in V$，存在 $\beta \in V$，使得 $\alpha + \beta = \theta$（称 $\beta$ 为 $\alpha$ 的负元素，记作 $-\alpha = \beta$）；
    5. **数乘单位律**：$1\alpha = \alpha$，$\forall \alpha \in V$；
    6. **数乘结合律**：$(kl)\alpha = k(l\alpha)$，$\forall \alpha \in V,\ \forall k, l \in \mathbb{F}$；
    7. **数乘对数的分配律**：$(k + l)\alpha = k\alpha + l\alpha$，$\forall \alpha \in V,\ \forall k, l \in \mathbb{F}$；
    8. **数乘对向量的分配律**：$k(\alpha + \beta) = k\alpha + k\beta$，$\forall \alpha, \beta \in V,\ \forall k \in \mathbb{F}$。

    则称 $V$ 关于所定义的加法与数乘运算构成数域 $\mathbb{F}$ 上的一个**线性空间（linear space）**。

因为线性空间中的运算规则与 $\mathbb{R}^3$ 中向量加法及数乘一致，线性空间 $V$ 也常称为**向量空间（vector space）**，$V$ 中的元素称为**向量（vector）**，零元素 $\theta$ 称为**零向量（zero vector）**，负元素 $-\alpha$ 称为**负向量（negative vector）**。

!!! remark math-env unnumbered "注"
    判断一个集合是否构成线性空间，必须明确三要素：集合 $V$、数域 $\mathbb{F}$ 以及加法与数乘的定义。首先需检验运算的**封闭性**（即运算结果仍在 $V$ 中），再逐条验证 8 条公理。同一集合取不同数域可能得到不同结构的线性空间，例如 $\mathbb{C}$ 既是 $\mathbb{C}$ 上的线性空间，也是 $\mathbb{R}$ 上的线性空间，但 $\mathbb{R}$ 关于通常加法与乘法不能构成 $\mathbb{C}$ 上的线性空间（对复数乘法不封闭）。

### 1.2 常见线性空间实例

| 集合 $V$ | 数域 $\mathbb{F}$ | 加法与数乘 | 说明 |
| --- | --- | --- | --- |
| $\mathbb{F}^n = \mathbb{F}^{n \times 1}$ 或 $\mathbb{F}^{1 \times n}$ | $\mathbb{F}$ | 按分量相加、数乘 | $n$ 元向量空间，$\mathbb{R}^2, \mathbb{R}^3$ 为其特例 |
| $\mathbb{F}^{m \times n}$ | $\mathbb{F}$ | 矩阵加法与数乘 | $m \times n$ 矩阵空间 |
| $\mathbb{F}[x]$ 与 $\mathbb{F}[x]_n$ | $\mathbb{F}$ | 多项式加法与数乘 | 一元多项式空间与次数不超过 $n-1$ 的多项式空间 |
| $F(S, V) = \{f : S \to V\}$ | $\mathbb{F}$ | $(f+g)(s) = f(s)+g(s)$，$(\lambda f)(s) = \lambda f(s)$ | 非空集 $S$ 到线性空间 $V$ 的全体映射；取 $V=\mathbb{R}$ 得实值函数空间 |
| $\{\theta\}$ | $\mathbb{F}$ | $\theta + \theta = \theta$，$k\theta = \theta$ | 仅含零向量的空间，称为零空间（zero space） |

线性空间的加法和数乘不必是“通常意义下的”加法与乘法，只要满足封闭性与 8 条公理即可。

!!! example math-env numbered "例 6.1.1（非标准运算下的线性空间）"
    设 $\mathbb{F} = \mathbb{R}$，$V = \mathbb{R}^+$（全体正实数）。在 $V$ 上定义加法 $\oplus$ 与数乘 $\circ$ 如下：

    $$
    \alpha \oplus \beta = \alpha\beta, \qquad k \circ \alpha = \alpha^k, \qquad \forall \alpha, \beta \in \mathbb{R}^+,\ \forall k \in \mathbb{R}.
    $$

    判断 $V$ 关于 $\oplus$ 与 $\circ$ 是否构成 $\mathbb{R}$ 上的线性空间。

*解*：先验证封闭性。对任意 $\alpha, \beta \in \mathbb{R}^+$ 与 $k \in \mathbb{R}$，有 $\alpha\beta > 0$ 且 $\alpha^k > 0$，故两种运算均封闭。逐条检验 8 条公理：

1. $\alpha \oplus \beta = \alpha\beta = \beta\alpha = \beta \oplus \alpha$；
2. $(\alpha \oplus \beta) \oplus \gamma = (\alpha\beta)\gamma = \alpha(\beta\gamma) = \alpha \oplus (\beta \oplus \gamma)$；
3. 取 $1 \in \mathbb{R}^+$，对任意 $\alpha \in \mathbb{R}^+$ 有 $\alpha \oplus 1 = \alpha \cdot 1 = \alpha$，故实数 $1$ 是 $V$ 的零向量；
4. 对任意 $\alpha \in \mathbb{R}^+$，取 $\alpha^{-1} = \frac{1}{\alpha} \in \mathbb{R}^+$，有 $\alpha \oplus \frac{1}{\alpha} = \alpha \cdot \frac{1}{\alpha} = 1$，故 $\frac{1}{\alpha}$ 是 $\alpha$ 的负向量；
5. $1 \circ \alpha = \alpha^1 = \alpha$；
6. $(kl) \circ \alpha = \alpha^{kl} = (\alpha^l)^k = k \circ (l \circ \alpha)$；
7. $(k + l) \circ \alpha = \alpha^{k+l} = \alpha^k \alpha^l = (k \circ \alpha) \oplus (l \circ \alpha)$；
8. $k \circ (\alpha \oplus \beta) = (\alpha\beta)^k = \alpha^k \beta^k = (k \circ \alpha) \oplus (k \circ \beta)$。

8 条公理全部满足，故 $(\mathbb{R}^+, \oplus, \circ)$ 构成 $\mathbb{R}$ 上的线性空间。

### 1.3 基本运算性质

!!! theorem math-env numbered "定理 6.1.1（线性空间的基本性质）"
    设 $V$ 是数域 $\mathbb{F}$ 上的线性空间，则以下结论成立：

    1. 零向量 $\theta$ 唯一；
    2. 对任意 $\alpha \in V$，负向量 $-\alpha$ 唯一；
    3. 对任意 $\alpha \in V$ 与 $k \in \mathbb{F}$，有 $0\alpha = \theta$，$k\theta = \theta$；
    4. 对任意 $\alpha \in V$，有 $-\alpha = (-1)\alpha$；
    5. 若 $k\alpha = \theta$，则 $k = 0$ 或 $\alpha = \theta$。

*证明*：

1. 设 $\theta_1, \theta_2$ 均为零向量，则由零向量定义与交换律得 $\theta_1 = \theta_1 + \theta_2 = \theta_2 + \theta_1 = \theta_2$。
2. 设 $\beta_1, \beta_2$ 均为 $\alpha$ 的负向量，即 $\alpha + \beta_1 = \alpha + \beta_2 = \theta$，则

    $$
    \beta_1 = \beta_1 + \theta = \beta_1 + (\alpha + \beta_2) = (\beta_1 + \alpha) + \beta_2 = \theta + \beta_2 = \beta_2.
    $$

3. 由分配律得 $0\alpha = (0 + 0)\alpha = 0\alpha + 0\alpha$。两边同时加上 $0\alpha$ 的负向量 $-(0\alpha)$，利用结合律得

    $$
    \theta = 0\alpha + (-(0\alpha)) = (0\alpha + 0\alpha) + (-(0\alpha)) = 0\alpha + \theta = 0\alpha.
    $$

    同理，由 $k\theta = k(\theta + \theta) = k\theta + k\theta$ 两边同加 $-(k\theta)$ 即得 $k\theta = \theta$。
4. 因为 $\alpha + (-1)\alpha = 1\alpha + (-1)\alpha = (1 + (-1))\alpha = 0\alpha = \theta$，由负向量的唯一性得 $-\alpha = (-1)\alpha$。
5. 若 $k\alpha = \theta$ 且 $k \neq 0$，则存在 $k^{-1} \in \mathbb{F}$，两边左乘 $k^{-1}$ 得

    $$
    \alpha = 1\alpha = (k^{-1}k)\alpha = k^{-1}(k\alpha) = k^{-1}\theta = \theta.
    $$

由此可由加法派生出**减法运算**：定义 $\alpha - \beta = \alpha + (-\beta)$（$\forall \alpha, \beta \in V$）。数的减法与矩阵的减法都是这一定义的特例。此外，对任意正整数 $n$，有 $n\alpha = \underbrace{\alpha + \cdots + \alpha}_{n \text{ 个}}$ 及 $(-n)\alpha = \underbrace{(-\alpha) + \cdots + (-\alpha)}_{n \text{ 个}}$。

---

## 2. 向量组的线性关系

在 $\mathbb{R}^2$ 和 $\mathbb{R}^3$ 中，判断向量是否共线、共面是解析几何的基本问题。把这种几何位置关系推广到一般线性空间 $V$，就得到向量组的线性表示、线性相关与线性无关的概念。

设 $V$ 是数域 $\mathbb{F}$ 上的线性空间，$V$ 中一组向量 $\alpha_1, \alpha_2, \dots, \alpha_s$ 称为 $V$ 的一个**向量组（vector set / system of vectors）**。

### 2.1 线性组合与线性表示

!!! definition math-env numbered "定义 6.2.1（线性组合与线性表示）"
    设 $\alpha_1, \alpha_2, \dots, \alpha_s \in V$，$k_1, k_2, \dots, k_s \in \mathbb{F}$，称向量

    $$
    k_1\alpha_1 + k_2\alpha_2 + \cdots + k_s\alpha_s
    $$

    为向量组 $\alpha_1, \alpha_2, \dots, \alpha_s$ 的一个**线性组合（linear combination）**。

    若对向量 $\beta \in V$，存在 $k_1, k_2, \dots, k_s \in \mathbb{F}$ 使得

    $$
    \beta = k_1\alpha_1 + k_2\alpha_2 + \cdots + k_s\alpha_s,
    $$

    则称 $\beta$ 可由 $\alpha_1, \alpha_2, \dots, \alpha_s$ **线性表示（linearly represented）**或**线性表出**，$k_1, k_2, \dots, k_s$ 称为表示系数。

仿照矩阵乘法，可将线性表示简记为形式乘积：

$$
\beta = (\alpha_1, \alpha_2, \dots, \alpha_s)\begin{pmatrix} k_1 \\ k_2 \\ \vdots \\ k_s \end{pmatrix}.
$$

当 $V = \mathbb{F}^m$ 时，线性表示问题直接等价于线性方程组的有解性问题。设 $A = (\alpha_1, \alpha_2, \dots, \alpha_n) \in \mathbb{F}^{m \times n}$ 按列分块，$b \in \mathbb{F}^m$，$X = (x_1, x_2, \dots, x_n)^T$，则

$$
AX = b \iff x_1\alpha_1 + x_2\alpha_2 + \cdots + x_n\alpha_n = b.
$$

因此，$AX = b$ 有解当且仅当 $b$ 可由 $A$ 的列向量组 $\alpha_1, \dots, \alpha_n$ 线性表示；结合[第3章](03-invertible-matrices-and-rank.md)的线性方程组有解判别定理，这又等价于 $r(\alpha_1, \dots, \alpha_n) = r(\alpha_1, \dots, \alpha_n, b)$。

### 2.2 线性相关与线性无关

!!! definition math-env numbered "定义 6.2.2（线性相关与线性无关）"
    设 $\alpha_1, \alpha_2, \dots, \alpha_s$ 是数域 $\mathbb{F}$ 上线性空间 $V$ 中的向量组。若存在 $\mathbb{F}$ 中**不全为零**的数 $k_1, k_2, \dots, k_s$，使得

    $$
    k_1\alpha_1 + k_2\alpha_2 + \cdots + k_s\alpha_s = \theta,
    $$

    则称向量组 $\alpha_1, \alpha_2, \dots, \alpha_s$ **线性相关（linearly dependent）**。

    反之，若上式当且仅当 $k_1 = k_2 = \cdots = k_s = 0$ 时才成立，则称 $\alpha_1, \alpha_2, \dots, \alpha_s$ **线性无关（linearly independent）**。

从定义可以直接读出几类基本情形：

- **单个向量**：$\alpha$ 线性相关 $\iff \alpha = \theta$；$\alpha$ 线性无关 $\iff \alpha \neq \theta$。
- **含零向量的向量组**：只要向量组中含有零向量 $\theta$，就必线性相关（给 $\theta$ 配系数 $1$，其余向量配系数 $0$）。
- **几何意义**：在 $\mathbb{R}^2$ 或 $\mathbb{R}^3$ 中，两个非零向量线性相关当且仅当它们共线（平行）；$\mathbb{R}^3$ 中三个非零向量线性相关当且仅当它们共面。
- **列向量组与矩阵的秩**：设 $\alpha_1, \dots, \alpha_s \in \mathbb{F}^m$，令 $A = (\alpha_1, \dots, \alpha_s) \in \mathbb{F}^{m \times s}$，则

    $$
    \alpha_1, \dots, \alpha_s \text{ 线性相关} \iff AX = \theta \text{ 有非零解} \iff r(A) < s,
    $$

    $$
    \alpha_1, \dots, \alpha_s \text{ 线性无关} \iff AX = \theta \text{ 仅有零解} \iff r(A) = s.
    $$

### 2.3 线性相关性的判别定理

!!! theorem math-env numbered "定理 6.2.1（线性相关与线性表示的等价刻画）"
    设 $\alpha_1, \alpha_2, \dots, \alpha_s$（$s \geqslant 2$）是数域 $\mathbb{F}$ 上线性空间 $V$ 的向量组，则：

    1. $\alpha_1, \alpha_2, \dots, \alpha_s$ 线性相关 $\iff$ 其中至少有一个向量可由其余 $s - 1$ 个向量线性表示；
    2. $\alpha_1, \alpha_2, \dots, \alpha_s$ 线性无关 $\iff$ 其中任一个向量都不能由其余 $s - 1$ 个向量线性表示。

*证明*：(1) 与 (2) 互为逆否命题，只需证明 (1)。

($\Rightarrow$) 若向量组线性相关，则存在不全为零的 $k_1, \dots, k_s \in \mathbb{F}$ 使 $k_1\alpha_1 + \cdots + k_s\alpha_s = \theta$。不妨设 $k_t \neq 0$（$1 \leqslant t \leqslant s$），移项并除以 $k_t$ 得

$$
\alpha_t = \left(-\frac{k_1}{k_t}\right)\alpha_1 + \cdots + \left(-\frac{k_{t-1}}{k_t}\right)\alpha_{t-1} + \left(-\frac{k_{t+1}}{k_t}\right)\alpha_{t+1} + \cdots + \left(-\frac{k_s}{k_t}\right)\alpha_s,
$$

即 $\alpha_t$ 可由其余 $s - 1$ 个向量线性表示。

($\Leftarrow$) 若某个 $\alpha_t = \sum_{i \neq t} k_i\alpha_i$，移项得

$$
k_1\alpha_1 + \cdots + k_{t-1}\alpha_{t-1} + (-1)\alpha_t + k_{t+1}\alpha_{t+1} + \cdots + k_s\alpha_s = \theta.
$$

因为 $\alpha_t$ 的系数 $-1 \neq 0$，系数不全为零，故 $\alpha_1, \dots, \alpha_s$ 线性相关。

!!! remark math-env unnumbered "注"
    定理 6.2.1 说的是“存在某一个向量”可由其余向量线性表示，而不是“任意一个向量”都可由其余向量线性表示。例如 $\alpha_1 = (1, 0)^T$，$\alpha_2 = (0, 1)^T$，$\alpha_3 = (0, 0)^T$ 线性相关，但 $\alpha_1$ 不能由 $\alpha_2, \alpha_3$ 线性表示。

!!! theorem math-env numbered "定理 6.2.2（线性无关组添一向量后的唯一表示性）"
    设 $\alpha_1, \alpha_2, \dots, \alpha_s, \beta \in V$。若 $\alpha_1, \alpha_2, \dots, \alpha_s$ 线性无关，而 $\alpha_1, \alpha_2, \dots, \alpha_s, \beta$ 线性相关，则 $\beta$ 可由 $\alpha_1, \alpha_2, \dots, \alpha_s$ 线性表示，且表示法唯一。

*证明*：由 $\alpha_1, \dots, \alpha_s, \beta$ 线性相关，存在不全为零的 $k_1, \dots, k_s, k_{s+1} \in \mathbb{F}$ 使

$$
k_1\alpha_1 + \cdots + k_s\alpha_s + k_{s+1}\beta = \theta.
$$

若 $k_{s+1} = 0$，则 $k_1, \dots, k_s$ 不全为零且 $k_1\alpha_1 + \cdots + k_s\alpha_s = \theta$，与 $\alpha_1, \dots, \alpha_s$ 线性无关矛盾。故 $k_{s+1} \neq 0$，从而

$$
\beta = \left(-\frac{k_1}{k_{s+1}}\right)\alpha_1 + \cdots + \left(-\frac{k_s}{k_{s+1}}\right)\alpha_s.
$$

下证唯一性：若 $\beta = l_1\alpha_1 + \cdots + l_s\alpha_s = p_1\alpha_1 + \cdots + p_s\alpha_s$，两式相减得

$$
(l_1 - p_1)\alpha_1 + \cdots + (l_s - p_s)\alpha_s = \theta.
$$

由 $\alpha_1, \dots, \alpha_s$ 线性无关得 $l_i - p_i = 0$，即 $l_i = p_i$（$i = 1, \dots, s$）。

由定义还可直接得到一组常用的**部分与整体原则**：若向量组的一个部分组线性相关，则整个向量组线性相关；反之，若整个向量组线性无关，则其任意非空部分组都线性无关。

!!! example math-env numbered "例 6.2.1（证明线性无关与求线性表示）"
    设 $\alpha_1, \alpha_2, \dots, \alpha_s$ 线性无关，证明向量组 $\beta_1 = \alpha_1$，$\beta_2 = \alpha_1 + \alpha_2$，$\dots$，$\beta_s = \alpha_1 + \alpha_2 + \cdots + \alpha_s$ 也线性无关。

*证明*：设存在 $k_1, k_2, \dots, k_s \in \mathbb{F}$ 使得 $k_1\beta_1 + k_2\beta_2 + \cdots + k_s\beta_s = \theta$。代入 $\beta_i$ 的表达式并按 $\alpha_j$ 合并同类项，得

$$
(k_1 + k_2 + \cdots + k_s)\alpha_1 + (k_2 + \cdots + k_s)\alpha_2 + \cdots + k_s\alpha_s = \theta.
$$

因为 $\alpha_1, \alpha_2, \dots, \alpha_s$ 线性无关，各系数均为零：

$$
\begin{cases}
k_1 + k_2 + \cdots + k_s = 0, \\
k_2 + \cdots + k_s = 0, \\
\qquad\qquad \vdots \\
k_s = 0.
\end{cases}
$$

自下而上回代即得 $k_s = k_{s-1} = \cdots = k_1 = 0$，故 $\beta_1, \beta_2, \dots, \beta_s$ 线性无关。

---

## 3. 向量组的表示及其等价关系

本节把单个向量由向量组线性表示的概念推广到两个向量组之间的相互表示，并建立决定维数唯一性的核心不等式与替换定理。

### 3.1 向量组的线性表示与形式矩阵运算

!!! definition math-env numbered "定义 6.3.1（向量组由另一向量组线性表示）"
    设 $(\mathrm{I})\ \alpha_1, \alpha_2, \dots, \alpha_s$ 与 $(\mathrm{II})\ \beta_1, \beta_2, \dots, \beta_t$ 是数域 $\mathbb{F}$ 上线性空间 $V$ 中的两个向量组。若 $(\mathrm{I})$ 中的每一个向量均可由 $(\mathrm{II})$ 线性表示，则称向量组 $(\mathrm{I})$ 可由向量组 $(\mathrm{II})$ **线性表示**。

按定义，若 $(\mathrm{I})$ 可由 $(\mathrm{II})$ 线性表示，则存在系数 $k_{ij} \in \mathbb{F}$（$i = 1, \dots, t$；$j = 1, \dots, s$）使得

$$
\begin{cases}
\alpha_1 = k_{11}\beta_1 + k_{21}\beta_2 + \cdots + k_{t1}\beta_t, \\
\alpha_2 = k_{12}\beta_1 + k_{22}\beta_2 + \cdots + k_{t2}\beta_t, \\
\qquad\qquad\qquad \vdots \\
\alpha_s = k_{1s}\beta_1 + k_{2s}\beta_2 + \cdots + k_{ts}\beta_t.
\end{cases}
$$

引入 $t \times s$ 系数矩阵 $K = (k_{ij})_{t \times s}$，可将上式简写为**形式矩阵乘法**：

$$
(\alpha_1, \alpha_2, \dots, \alpha_s) = (\beta_1, \beta_2, \dots, \beta_t) K,
$$

其中 $K$ 的第 $j$ 列恰好是 $\alpha_j$ 由 $\beta_1, \dots, \beta_t$ 线性表示的系数列。形式矩阵运算满足：

- **结合律**：$((\beta_1, \dots, \beta_t) A) B = (\beta_1, \dots, \beta_t)(AB)$；
- **传递性**：若 $(\alpha_1, \dots, \alpha_s) = (\beta_1, \dots, \beta_t) C$ 且 $(\beta_1, \dots, \beta_t) = (\gamma_1, \dots, \gamma_r) D$，则 $(\alpha_1, \dots, \alpha_s) = (\gamma_1, \dots, \gamma_r)(DC)$。

### 3.2 线性表出与向量个数的关系

!!! theorem math-env numbered "定理 6.3.1（“多由少表出必相关”）"
    设 $(\mathrm{I})\ \alpha_1, \dots, \alpha_s$ 与 $(\mathrm{II})\ \beta_1, \dots, \beta_t$ 是数域 $\mathbb{F}$ 上线性空间 $V$ 中的两个向量组。若 $(\mathrm{I})$ 可由 $(\mathrm{II})$ 线性表示，且 $s > t$，则向量组 $\alpha_1, \dots, \alpha_s$ 必线性相关。

*证明*：因为 $(\mathrm{I})$ 可由 $(\mathrm{II})$ 线性表示，存在矩阵 $K \in \mathbb{F}^{t \times s}$ 使得

$$
(\alpha_1, \dots, \alpha_s) = (\beta_1, \dots, \beta_t) K.
$$

对任意 $X = (x_1, \dots, x_s)^T \in \mathbb{F}^s$，由形式矩阵乘法的结合律有

$$
x_1\alpha_1 + \cdots + x_s\alpha_s = (\alpha_1, \dots, \alpha_s) X = (\beta_1, \dots, \beta_t)(KX).
$$

因为 $s > t$，有 $r(K) \leqslant t < s$，故齐次线性方程组 $KX = \theta$ 必有非零解 $X_0 = (x_1^0, \dots, x_s^0)^T \neq \theta$。代入上式得

$$
x_1^0\alpha_1 + \cdots + x_s^0\alpha_s = (\beta_1, \dots, \beta_t)(KX_0) = (\beta_1, \dots, \beta_t)\theta = \theta.
$$

因为 $x_1^0, \dots, x_s^0$ 不全为零，所以 $\alpha_1, \dots, \alpha_s$ 线性相关。

取定理 6.3.1 的逆否命题，立即得到核心推论：

!!! corollary math-env numbered "推论 6.3.2（线性无关组个数不等式）"
    若向量组 $\alpha_1, \dots, \alpha_s$ 可由向量组 $\beta_1, \dots, \beta_t$ 线性表示，且 $\alpha_1, \dots, \alpha_s$ 线性无关，则 $s \leqslant t$。

### 3.3 向量组的等价与替换定理

!!! definition math-env numbered "定义 6.3.2（向量组的等价）"
    若向量组 $(\mathrm{I})\ \alpha_1, \dots, \alpha_s$ 可由向量组 $(\mathrm{II})\ \beta_1, \dots, \beta_t$ 线性表示，且向量组 $(\mathrm{II})$ 也可由向量组 $(\mathrm{I})$ 线性表示，则称向量组 $(\mathrm{I})$ 与 $(\mathrm{II})$ **等价（equivalent）**。

向量组的等价关系与矩阵的等价关系类似，满足**自反性**（任一组与自身等价）、**对称性**（$(\mathrm{I})$ 与 $(\mathrm{II})$ 等价则 $(\mathrm{II})$ 与 $(\mathrm{I})$ 等价）和**传递性**（由形式矩阵运算的传递性保证）。

一般地，等价向量组所含向量的个数未必相同，但如果两组都线性无关，它们的个数必定相等。

!!! theorem math-env numbered "定理 6.3.3（等价线性无关组的等长性）"
    若向量组 $\alpha_1, \dots, \alpha_s$ 与向量组 $\beta_1, \dots, \beta_t$ 等价，且两者均线性无关，则 $s = t$。

*证明*：由推论 6.3.2，双向线性表出分别给出 $s \leqslant t$ 与 $t \leqslant s$，故 $s = t$。

进一步地，推论 6.3.2 还可以加强为构造性的替换结论，它常用于在线性空间中对基做逐步替换。

!!! theorem math-env numbered "定理 6.3.4（替换定理 / Steinitz 交换引理）"
    设向量组 $(\mathrm{I})\ \alpha_1, \dots, \alpha_r$ 线性无关，且可由向量组 $(\mathrm{II})\ \beta_1, \dots, \beta_s$ 线性表示，则：

    1. $r \leqslant s$；
    2. 向量组 $(\mathrm{II})$ 中存在 $r$ 个向量，用 $(\mathrm{I})$ 中的向量 $\alpha_1, \dots, \alpha_r$ 替换这 $r$ 个向量后所得的新向量组与 $(\mathrm{II})$ 等价。

*证明要点*：对 $r$ 施数学归纳法。

- 当 $r = 1$ 时，$\alpha_1 \neq \theta$ 可写为 $\alpha_1 = k_1\beta_1 + \cdots + k_s\beta_s$，其中必有某个 $k_j \neq 0$（不妨设 $k_1 \neq 0$）。由此可将 $\beta_1$ 用 $\alpha_1, \beta_2, \dots, \beta_s$ 线性表示，故 $\alpha_1, \beta_2, \dots, \beta_s$ 与 $\beta_1, \beta_2, \dots, \beta_s$ 等价，且 $1 \leqslant s$。
- 假设结论对 $r - 1$ 成立：$\alpha_1, \dots, \alpha_{r-1}$ 已替换了 $(\mathrm{II})$ 中的 $r - 1$ 个向量（不妨重新编号为 $\beta_1, \dots, \beta_{r-1}$），得到与 $(\mathrm{II})$ 等价的向量组 $\alpha_1, \dots, \alpha_{r-1}, \beta_r, \dots, \beta_s$。
- 此时 $\alpha_r$ 可由该新组线性表示：

    $$
    \alpha_r = c_1\alpha_1 + \cdots + c_{r-1}\alpha_{r-1} + d_r\beta_r + \cdots + d_s\beta_s.
    $$

    因为 $\alpha_1, \dots, \alpha_r$ 线性无关，必有 $s \geqslant r$ 且 $d_r, \dots, d_s$ 不全为零。不妨设 $d_r \neq 0$，则 $\beta_r$ 可由 $\alpha_1, \dots, \alpha_r, \beta_{r+1}, \dots, \beta_s$ 线性表示，于是替换 $\beta_r$ 为 $\alpha_r$ 后所得向量组仍与 $(\mathrm{II})$ 等价。由归纳法即证。

---

## 4. 极大线性无关组与向量组的秩

一个向量组里可能包含冗余的向量。例如在 $\mathbb{R}^2$ 中，任取两个不共线的非零向量 $\alpha, \beta$，平面上所有向量都可由 $\alpha, \beta$ 线性表示；如果再添入其他向量，仍能表示整个 $\mathbb{R}^2$，但向量个数增加了。我们希望从给定向量组中挑出一个向量个数最少、且仍能线性表示整个向量组的部分组。

### 4.1 极大线性无关组的定义与刻画

!!! definition math-env numbered "定义 6.4.1（极大线性无关组）"
    设 $\alpha_1, \alpha_2, \dots, \alpha_r$（$0 < r < +\infty$）是数域 $\mathbb{F}$ 上线性空间 $V$ 中向量组 $(\mathrm{I})$ 的一个部分组。若满足：

    1. $\alpha_1, \alpha_2, \dots, \alpha_r$ 线性无关；
    2. 向量组 $(\mathrm{I})$ 中的任一向量均可由 $\alpha_1, \alpha_2, \dots, \alpha_r$ 线性表示，

    则称 $\alpha_1, \alpha_2, \dots, \alpha_r$ 为向量组 $(\mathrm{I})$ 的一个**极大线性无关组（maximal linearly independent subset）**。

结合定理 6.2.2，条件 (2) 等价于“不能再添入任何新向量而保持线性无关”，这正是“极大”一词的由来。

!!! proposition math-env numbered "命题 6.4.1（极大线性无关组的等价刻画）"
    设 $\alpha_1, \alpha_2, \dots, \alpha_r$ 是向量组 $(\mathrm{I})$ 的一个部分组，则 $\alpha_1, \alpha_2, \dots, \alpha_r$ 是 $(\mathrm{I})$ 的极大线性无关组，当且仅当：

    1. $\alpha_1, \alpha_2, \dots, \alpha_r$ 线性无关；
    2. 对 $(\mathrm{I})$ 中任一向量 $\beta$，向量组 $\alpha_1, \alpha_2, \dots, \alpha_r, \beta$ 都线性相关。

极大线性无关组一般不唯一，但它们在等价意义下和向量个数上都是确定的。

!!! proposition math-env numbered "命题 6.4.2（极大线性无关组的等价性与等长性）"
    数域 $\mathbb{F}$ 上线性空间 $V$ 中同一向量组的任意两个极大线性无关组彼此等价，且所含向量个数相同。对于有限向量组，其任一极大线性无关组与向量组本身等价。

*证明*：设 $\alpha_1, \dots, \alpha_s$ 与 $\beta_1, \dots, \beta_t$ 均为向量组 $(\mathrm{I})$ 的极大线性无关组。因为 $\beta_j \in (\mathrm{I})$，每个 $\beta_j$ 都可由 $\alpha_1, \dots, \alpha_s$ 线性表示；同理每个 $\alpha_i$ 都可由 $\beta_1, \dots, \beta_t$ 线性表示，故两组等价。又两组均线性无关，由定理 6.3.3 得 $s = t$。

对于有限向量组 $(\mathrm{I})$，其极大线性无关组作为部分组显然可由 $(\mathrm{I})$ 线性表示，而 $(\mathrm{I})$ 又可由极大线性无关组线性表示，故二者等价。

### 4.2 存在性与向量组的秩

!!! theorem math-env numbered "定理 6.4.3（有限向量组极大线性无关组的存在性）"
    数域 $\mathbb{F}$ 上线性空间 $V$ 中任何一个由有限个不全为零的向量组成的向量组，必存在极大线性无关组。

*证明（逐个扩充法）*：设向量组 $(\mathrm{I})$ 含有 $n$ 个不全为零的向量。

1. 取其中任一非零向量 $\alpha_1 \neq \theta$，单个向量 $\alpha_1$ 线性无关。若 $(\mathrm{I})$ 中所有向量都可由 $\alpha_1$ 线性表示，则 $\alpha_1$ 即为极大线性无关组，过程终止。
2. 否则，在 $(\mathrm{I})$ 中存在不能由 $\alpha_1$ 线性表示的向量 $\alpha_2$。由定理 6.2.1，$\alpha_1, \alpha_2$ 线性无关。
3. 一般地，若已找到线性无关的部分组 $\alpha_1, \dots, \alpha_k$（$k \leqslant n - 1$），当 $(\mathrm{I})$ 中所有向量均可由它们线性表示时，即得极大线性无关组；否则必存在 $\alpha_{k+1} \in (\mathrm{I})$ 不能由 $\alpha_1, \dots, \alpha_k$ 线性表示，从而 $\alpha_1, \dots, \alpha_k, \alpha_{k+1}$ 线性无关。

因为 $(\mathrm{I})$ 仅有 $n$ 个向量，上述过程至多经过 $n$ 步必终止，从而找到极大线性无关组。

也可以对向量个数 $n$ 施数学归纳法证明：$n = 1$ 时显然成立；对 $n + 1$ 个向量，先取出含非零向量的 $n$ 个向量组成部分组 $(\mathrm{I}')$，取其极大线性无关组 $\alpha_1, \dots, \alpha_r$，再考察余下的向量 $\beta$ 是否可由 $\alpha_1, \dots, \alpha_r$ 线性表示，据此决定保持原组或添入 $\beta$。

!!! definition math-env numbered "定义 6.4.2（向量组的秩）"
    向量组的任意一个极大线性无关组所含向量的个数，称为该向量组的**秩（rank）**，记作 $r(\alpha_1, \alpha_2, \dots, \alpha_s)$。若一个有限向量组全为零向量（不存在极大线性无关组），规定其秩为 $0$。

向量组的秩实际上是“能够线性表示该向量组的所有部分组中所含向量个数的最小值”。

### 4.3 扩充定理与秩的基本性质

将定理 6.4.3 的逐个扩充法从任意一个线性无关部分组出发执行，即得扩充定理。

!!! theorem math-env numbered "定理 6.4.4（线性无关部分组的扩充定理）"
    数域 $\mathbb{F}$ 上线性空间 $V$ 中，任何一个有限秩向量组的任意一个线性无关部分组，都可以扩充为该向量组的一个极大线性无关组。

设向量组 $(\mathrm{I}): \alpha_1, \dots, \alpha_s$ 的秩为 $r$（$r \leqslant s$），常用判别性质汇总如下：

| 性质 | 条件 | 结论 |
| --- | --- | --- |
| 线性无关判别 | 有限向量组 $\alpha_1, \dots, \alpha_s$ | $\alpha_1, \dots, \alpha_s$ 线性无关 $\iff$ 自身是极大线性无关组 $\iff r(\alpha_1, \dots, \alpha_s) = s$ |
| 满秩部分组判别 | $\beta_1, \dots, \beta_r$ 是 $(\mathrm{I})$ 的线性无关部分组 | $\beta_1, \dots, \beta_r$ 必是 $(\mathrm{I})$ 的极大线性无关组，且 $(\mathrm{I})$ 中任意 $r+1$ 个向量线性相关 |
| 等价部分组判别 | $\beta_1, \dots, \beta_r$ 是 $(\mathrm{I})$ 的部分组且与 $(\mathrm{I})$ 等价 | $\beta_1, \dots, \beta_r$ 必是 $(\mathrm{I})$ 的极大线性无关组 |
| 线性表出与秩 | 向量组 $(\mathrm{I})$ 可由 $(\mathrm{II})$ 线性表示 | $r(\mathrm{I}) \leqslant r(\mathrm{II})$；特别地，等价向量组具有相同的秩 |

---

## 5. 维数、基、坐标

把整个线性空间 $V$ 看作一个向量组，极大线性无关组的概念就引出了空间的维数与基；再借助线性无关组的唯一表示性，空间中的每个抽象向量都可以用一个列向量坐标来刻画。

### 5.1 有限维线性空间与基

设 $V$ 是数域 $\mathbb{F}$ 上的非零线性空间。把 $V$ 中所有向量视为一个向量组，若它存在由有限个向量构成的极大线性无关组，则称 $V$ 为**有限维线性空间（finite-dimensional linear space）**，并称其极大线性无关组所含向量的个数为 $V$ 的**维数（dimension）**，记作 $\dim V$；否则称 $V$ 为**无限维线性空间（infinite-dimensional linear space）**，记作 $\dim V = +\infty$。对于零空间 $\{\theta\}$，规定它是有限维的，且 $\dim\{\theta\} = 0$。

!!! definition math-env numbered "定义 6.5.1（基）"
    若 $\dim V = n$（$1 \leqslant n < +\infty$），$\alpha_1, \alpha_2, \dots, \alpha_n$ 是 $V$ 的一个极大线性无关组，则称 $\alpha_1, \alpha_2, \dots, \alpha_n$ 的任意一个有序排列为 $V$ 的一组**基（basis）**。

基与极大线性无关组的唯一区别在于次序：极大线性无关组不考虑向量排列顺序，而基中的向量是**有序的**（如同三维解析几何中坐标轴的排列顺序决定了左手系与右手系）。换言之，有序向量组 $\alpha_1, \dots, \alpha_n$ 是 $V$ 的一组基，当且仅当它同时满足：

1. $\alpha_1, \alpha_2, \dots, \alpha_n$ 线性无关；
2. $V$ 中任意向量 $\alpha$ 均可由 $\alpha_1, \alpha_2, \dots, \alpha_n$ 线性表示。

由第 4 节的性质，在已知 $\dim V = n$ 时，基的判定与构造有以下三个直接推论：

- $V$ 中任意一个线性无关组都可扩充为 $V$ 的一组基；
- $V$ 中任意 $n$ 个线性无关的向量必构成 $V$ 的一组基；
- $V$ 中任意 $n$ 个向量若能线性表示 $V$ 中所有向量（即与某组基等价），则必构成 $V$ 的一组基；
- $V$ 中任意 $n + 1$ 个向量必线性相关。

### 5.2 向量在基下的坐标

设 $\alpha_1, \alpha_2, \dots, \alpha_n$ 是 $V$ 的一组基。对任意 $\alpha \in V$，由定理 6.2.2，存在**唯一**的一组数 $x_1, x_2, \dots, x_n \in \mathbb{F}$ 使得

$$
\alpha = x_1\alpha_1 + x_2\alpha_2 + \cdots + x_n\alpha_n = (\alpha_1, \alpha_2, \dots, \alpha_n)\begin{pmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{pmatrix}.
$$

!!! definition math-env numbered "定义 6.5.2（坐标）"
    称列向量 $X = (x_1, x_2, \dots, x_n)^T \in \mathbb{F}^n$ 为向量 $\alpha$ 在基 $\alpha_1, \alpha_2, \dots, \alpha_n$ 下的**坐标（coordinates）**，其第 $i$ 个分量 $x_i$ 称为第 $i$ 个坐标。

选定一组基后，$V$ 中的每个向量与 $\mathbb{F}^n$ 中的坐标列向量形成一一对应，且这一对应保持线性运算：若 $\alpha, \beta$ 在该基下的坐标分别为 $X, Y$，则对任意 $k, l \in \mathbb{F}$，$k\alpha + l\beta$ 在该基下的坐标恰好是 $kX + lY$。由此，抽象有限维线性空间 $V$ 中的线性关系（线性表出、线性相关性、求秩等）都可以完全转化为 $\mathbb{F}^n$ 中坐标列向量的矩阵计算。

### 5.3 常见空间的基与维数

| 线性空间 $V$ | 数域 | 标准基 / 常用基 | 维数 $\dim V$ |
| --- | --- | --- | --- |
| $\mathbb{F}^n$ | $\mathbb{F}$ | $e_1 = (1, 0, \dots, 0)^T,\ \dots,\ e_n = (0, \dots, 0, 1)^T$ | $n$ |
| $\mathbb{F}^{m \times n}$ | $\mathbb{F}$ | 矩阵单位 $E_{ij}$（第 $i$ 行第 $j$ 列为 $1$，其余为 $0$） | $mn$ |
| $\mathbb{F}[x]_n$ | $\mathbb{F}$ | $1,\ x,\ x^2,\ \dots,\ x^{n-1}$ | $n$ |
| $\mathbb{F}[x]$ | $\mathbb{F}$ | 任意有限个多项式都有最高次数，无法表示更高次多项式 | $+\infty$ |
| $\mathbb{C}$ | $\mathbb{R}$ | $1,\ \mathrm{i}$ | $2$ |
| $\mathbb{C}$ | $\mathbb{C}$ | $1$ | $1$ |

!!! example math-env numbered "例 6.5.1（在 $\mathbb{F}^n$ 中验证基并求坐标）"
    证明向量组 $\alpha_1 = (1, 1, \dots, 1)^T$，$\alpha_2 = (1, \dots, 1, 0)^T$，$\dots$，$\alpha_n = (1, 0, \dots, 0)^T$ 是 $\mathbb{F}^n$ 的一组基，并求任意向量 $\alpha = (a_1, a_2, \dots, a_n)^T$ 在该基下的坐标。

*解*：将 $\alpha_1, \dots, \alpha_n$ 按列排成矩阵 $A = (\alpha_1, \dots, \alpha_n)$，它是副对角线及以上全为 $1$、以下全为 $0$ 的方阵，其行列式 $|A| = (-1)^{\frac{n(n-1)}{2}} \neq 0$，故 $\alpha_1, \dots, \alpha_n$ 线性无关。又 $\dim \mathbb{F}^n = n$，所以 $\alpha_1, \dots, \alpha_n$ 是 $\mathbb{F}^n$ 的一组基。

设 $\alpha = x_1\alpha_1 + x_2\alpha_2 + \cdots + x_n\alpha_n$，比较各分量得

$$
\begin{cases}
x_1 + x_2 + \cdots + x_{n-1} + x_n = a_1, \\
x_1 + x_2 + \cdots + x_{n-1} = a_2, \\
\qquad\qquad\qquad \vdots \\
x_1 + x_2 = a_{n-1}, \\
x_1 = a_n.
\end{cases}
$$

逐式相减解得 $x_1 = a_n$，$x_2 = a_{n-1} - a_n$，$\dots$，$x_n = a_1 - a_2$。故 $\alpha$ 在该基下的坐标为 $(a_n, a_{n-1} - a_n, \dots, a_1 - a_2)^T$。

---

## 6. 基之间的过渡矩阵、坐标变换

有限维线性空间的基并不唯一，同一个向量在不同基下有不同的坐标。本节用矩阵刻画两组基之间的联系，并导出相应的坐标变换公式。

### 6.1 过渡矩阵的定义与性质

设 $\alpha_1, \alpha_2, \dots, \alpha_n$（称为旧基）与 $\beta_1, \beta_2, \dots, \beta_n$（称为新基）是数域 $\mathbb{F}$ 上 $n$ 维线性空间 $V$ 的两组基。因为每组基都可由另一组基线性表示，存在唯一的矩阵 $M = (m_{ij})_{n \times n} \in \mathbb{F}^{n \times n}$ 使得

$$
\begin{cases}
\beta_1 = m_{11}\alpha_1 + m_{21}\alpha_2 + \cdots + m_{n1}\alpha_n, \\
\beta_2 = m_{12}\alpha_1 + m_{22}\alpha_2 + \cdots + m_{n2}\alpha_n, \\
\qquad\qquad\qquad \vdots \\
\beta_n = m_{1n}\alpha_1 + m_{2n}\alpha_2 + \cdots + m_{nn}\alpha_n,
\end{cases}
$$

用形式矩阵乘法记作

$$
(\beta_1, \beta_2, \dots, \beta_n) = (\alpha_1, \alpha_2, \dots, \alpha_n) M.
$$

!!! definition math-env numbered "定义 6.6.1（过渡矩阵）"
    称矩阵 $M = (m_{ij})_{n \times n}$ 为从基 $\alpha_1, \alpha_2, \dots, \alpha_n$ 到基 $\beta_1, \beta_2, \dots, \beta_n$ 的**过渡矩阵（transition matrix）**。

按构造，$M$ 的第 $j$ 列恰好是新基向量 $\beta_j$ 在旧基 $\alpha_1, \dots, \alpha_n$ 下的坐标（$j = 1, \dots, n$）。

!!! proposition math-env numbered "命题 6.6.1（过渡矩阵的可逆性）"
    从 $V$ 的一组基到另一组基的过渡矩阵 $M$ 必为可逆矩阵；且从基 $\beta_1, \dots, \beta_n$ 回到基 $\alpha_1, \dots, \alpha_n$ 的过渡矩阵为 $M^{-1}$。

*证明*：对任意 $X_0 \in \mathbb{F}^n$，

$$
(\beta_1, \dots, \beta_n) X_0 = \theta \iff (\alpha_1, \dots, \alpha_n)(M X_0) = \theta.
$$

因为 $\beta_1, \dots, \beta_n$ 与 $\alpha_1, \dots, \alpha_n$ 均线性无关，上式说明 $M X_0 = \theta \iff X_0 = \theta$，即齐次方程组 $M X = \theta$ 仅有零解，故 $r(M) = n$，$|M| \neq 0$，$M$ 可逆。再对 $(\beta_1, \dots, \beta_n) = (\alpha_1, \dots, \alpha_n) M$ 两边右乘 $M^{-1}$ 得 $(\alpha_1, \dots, \alpha_n) = (\beta_1, \dots, \beta_n) M^{-1}$，即反向过渡矩阵为 $M^{-1}$。

若还有第三组基 $\gamma_1, \dots, \gamma_n$，且从基 $(\alpha)$ 到基 $(\beta)$ 的过渡矩阵为 $M$，从基 $(\beta)$ 到基 $(\gamma)$ 的过渡矩阵为 $N$，则由结合律 $(\gamma) = (\beta)N = ((\alpha)M)N = (\alpha)(MN)$，故从基 $(\alpha)$ 到基 $(\gamma)$ 的过渡矩阵为 $MN$。

### 6.2 坐标变换公式

设向量 $\alpha \in V$ 在旧基 $\alpha_1, \dots, \alpha_n$ 下的坐标为 $X$，在新基 $\beta_1, \dots, \beta_n$ 下的坐标为 $Y$，且从旧基到新基的过渡矩阵为 $M$。于是

$$
\alpha = (\beta_1, \dots, \beta_n) Y = ((\alpha_1, \dots, \alpha_n) M) Y = (\alpha_1, \dots, \alpha_n)(MY).
$$

又 $\alpha = (\alpha_1, \dots, \alpha_n) X$，由同一基下坐标的唯一性得**坐标变换公式**：

$$
X = MY \qquad \text{或} \qquad Y = M^{-1} X.
$$

注意变换方向：新基等于旧基右乘 $M$，而新坐标等于旧坐标左乘 $M^{-1}$（即旧坐标等于 $M$ 左乘新坐标）。

### 6.3 过渡矩阵与坐标变换的计算

在 $n$ 元列向量空间 $\mathbb{F}^n$ 中，记 $A = (\alpha_1, \dots, \alpha_n)$，$B = (\beta_1, \dots, \beta_n)$，此时形式矩阵乘法就是真正的矩阵乘法 $B = AM$，故

$$
M = A^{-1} B.
$$

实战中只需对增广矩阵 $(A \mid B)$ 实施初等行变换，将其化为 $(E \mid A^{-1}B)$，右侧块即为过渡矩阵 $M$。

!!! example math-env numbered "例 6.6.1（多项式空间的 Lagrange 基与单位根过渡矩阵）"
    1. 设 $a_1, a_2, \dots, a_n$ 是数域 $\mathbb{F}$ 中 $n$ 个互不相同的数，证明在 $n$ 维空间 $\mathbb{F}[x]_n$ 中，多项式

        $$
        f_j(x) = \prod_{\substack{k=1 \\ k \neq j}}^{n} (x - a_k), \qquad j = 1, 2, \dots, n
        $$

        构成一组基。
    2. 取 $\mathbb{F} = \mathbb{C}$，$a_j = \varepsilon_j$ 为全体 $n$ 次单位根（即 $\varepsilon_{j+1} = \mathrm{e}^{\frac{2\pi \mathrm{i} j}{n}}$，$j = 0, 1, \dots, n-1$），求从基 $1, x, \dots, x^{n-1}$ 到基 $f_1(x), f_2(x), \dots, f_n(x)$ 的过渡矩阵。

*解*：

1. 因为 $\dim \mathbb{F}[x]_n = n$，只需证明 $f_1(x), \dots, f_n(x)$ 线性无关。设存在 $k_1, \dots, k_n \in \mathbb{F}$ 使

    $$
    k_1 f_1(x) + k_2 f_2(x) + \cdots + k_n f_n(x) = 0, \qquad \forall x \in \mathbb{F}.
    $$

    将 $x = a_j$ 代入上式，由于 $f_l(a_j) = 0$（$l \neq j$）而 $f_j(a_j) = \prod_{k \neq j}(a_j - a_k) \neq 0$，立即得到 $k_j f_j(a_j) = 0$，从而 $k_j = 0$（$j = 1, \dots, n$）。故 $f_1(x), \dots, f_n(x)$ 线性无关，构成 $\mathbb{F}[x]_n$ 的一组基。

2. 当 $a_j = \varepsilon_j$ 时，有 $x^n - 1 = (x - \varepsilon_1)\cdots(x - \varepsilon_n) = (x - \varepsilon_j) f_j(x)$。利用 $\varepsilon_j^n = 1$ 得

    $$
    f_j(x) = \frac{x^n - \varepsilon_j^n}{x - \varepsilon_j} = \varepsilon_j^{n-1} + \varepsilon_j^{n-2} x + \cdots + \varepsilon_j x^{n-2} + x^{n-1}.
    $$

    将每个 $f_j(x)$ 在基 $1, x, \dots, x^{n-1}$ 下的坐标按列排开，即得所求过渡矩阵为

    $$
    M = \begin{pmatrix}
    \varepsilon_1^{n-1} & \varepsilon_2^{n-1} & \cdots & \varepsilon_n^{n-1} \\
    \varepsilon_1^{n-2} & \varepsilon_2^{n-2} & \cdots & \varepsilon_n^{n-2} \\
    \vdots & \vdots & & \vdots \\
    \varepsilon_1 & \varepsilon_2 & \cdots & \varepsilon_n \\
    1 & 1 & \cdots & 1
    \end{pmatrix}.
    $$

!!! example math-env numbered "例 6.6.2（求在两组基下坐标相同的向量）"
    设 $\mathbb{F}^3$ 中的向量 $\alpha$ 在两组基 $\alpha_1, \alpha_2, \alpha_3$ 与 $\beta_1, \beta_2, \beta_3$ 下的坐标均为 $X = (x_1, x_2, x_3)^T$，如何求出所有满足条件的向量 $\alpha$？

*解*：由条件有

$$
\alpha = x_1\alpha_1 + x_2\alpha_2 + x_3\alpha_3 = x_1\beta_1 + x_2\beta_2 + x_3\beta_3,
$$

移项得

$$
x_1(\alpha_1 - \beta_1) + x_2(\alpha_2 - \beta_2) + x_3(\alpha_3 - \beta_3) = \theta.
$$

因此，坐标 $X$ 是以 $(\alpha_1 - \beta_1, \alpha_2 - \beta_2, \alpha_3 - \beta_3)$ 为系数矩阵的齐次线性方程组的解（等价地，若过渡矩阵为 $M$，则由 $X = MX$ 得 $(M - E)X = \theta$）。求出该齐次方程组的解 $X_0 = (x_1^0, x_2^0, x_3^0)^T$ 后，代回 $\alpha = x_1^0\alpha_1 + x_2^0\alpha_2 + x_3^0\alpha_3$ 即得所求向量。

---

## 7. 矩阵的秩与向量组的秩之间的关系

在[第3章](03-invertible-matrices-and-rank.md)中，矩阵的秩是通过非零子式的最高阶数定义的；在本章第 4 节中，向量组的秩是通过极大线性无关组定义的。本节证明：对任意矩阵而言，矩阵的秩、行秩与列秩三者完全相等。这一结论把矩阵理论与向量组理论紧密结合在一起，并提供了求极大线性无关组的系统算法。

### 7.1 矩阵的行秩与列秩

设 $A = (a_{ij})_{m \times n} \in \mathbb{F}^{m \times n}$。将 $A$ 按行分块得行向量组 $\alpha_1, \alpha_2, \dots, \alpha_m \in \mathbb{F}^{1 \times n}$，该向量组的秩称为 $A$ 的**行秩（row rank）**；将 $A$ 按列分块得列向量组 $\beta_1, \beta_2, \dots, \beta_n \in \mathbb{F}^{m \times 1}$，该向量组的秩称为 $A$ 的**列秩（column rank）**。

!!! lemma math-env numbered "引理 6.7.1（初等变换与行秩、列秩）"
    矩阵的初等行变换不改变矩阵的行秩；矩阵的初等列变换不改变矩阵的列秩。

*证明*：设 $A$ 的行向量组为 $\alpha_1, \dots, \alpha_m$，对 $A$ 实施一次初等行变换得矩阵 $B$，其行向量组记为 $\gamma_1, \dots, \gamma_m$。

- 若互换第 $i, j$ 行，则两组向量仅次序不同，显然可互相线性表示；
- 若第 $i$ 行乘非零数 $k$，则 $\gamma_i = k\alpha_i$ 且 $\alpha_i = k^{-1}\gamma_i$，其余行不变，故两组可互相线性表示；
- 若第 $j$ 行的 $k$ 倍加到第 $i$ 行，则 $\gamma_i = \alpha_i + k\alpha_j$ 且 $\alpha_i = \gamma_i - k\gamma_j$，其余行不变，故两组也可互相线性表示。

因此，$A$ 与 $B$ 的行向量组等价，从而行秩相等。同理可证初等列变换不改变矩阵的列秩。

!!! lemma math-env numbered "引理 6.7.2（转置不改变向量组的秩）"
    设 $\alpha_1, \alpha_2, \dots, \alpha_s \in \mathbb{F}^n$，则 $r(\alpha_1, \alpha_2, \dots, \alpha_s) = r(\alpha_1^T, \alpha_2^T, \dots, \alpha_s^T)$。

因为 $k_1\alpha_1 + \cdots + k_s\alpha_s = \theta \iff k_1\alpha_1^T + \cdots + k_s\alpha_s^T = \theta^T$，转置完全保持向量之间的线性关系，故极大线性无关组的个数不变。

### 7.2 三秩相等定理

!!! theorem math-env numbered "定理 6.7.3（三秩相等定理）"
    数域 $\mathbb{F}$ 上任意矩阵 $A \in \mathbb{F}^{m \times n}$ 的秩、行秩与列秩都相等。

*证明*：先证 $A$ 的行秩等于 $r(A)$。记 $r = r(A)$。当 $r = 0$ 时 $A = O$，结论显然成立。当 $r > 0$ 时，由[第1章](01-linear-systems-and-matrices.md)与[第3章](03-invertible-matrices-and-rank.md)，$A$ 可仅经初等行变换化为行阶梯形矩阵 $B$，其前 $r$ 行非零（主元均非零，所在列标满足 $1 \leqslant j_1 < j_2 < \cdots < j_r \leqslant n$），后 $m - r$ 行全为零行。

对 $B$ 的前 $r$ 个行向量 $\gamma_1, \dots, \gamma_r$，若 $k_1\gamma_1 + \cdots + k_r\gamma_r = \theta$，依次考察第 $j_1, j_2, \dots, j_r$ 个分量，立即依次推出 $k_1 = 0, k_2 = 0, \dots, k_r = 0$，故 $\gamma_1, \dots, \gamma_r$ 线性无关。又 $B$ 的其余行均为零向量，所以 $\gamma_1, \dots, \gamma_r$ 是 $B$ 的行向量组的极大线性无关组，即 $B$ 的行秩为 $r$。由引理 6.7.1，$A$ 的行秩等于 $B$ 的行秩，即等于 $r(A)$。

再证列秩等于 $r(A)$：对转置矩阵 $A^T$ 应用上述结论，得 $A^T$ 的行秩等于 $r(A^T) = r(A)$。而 $A^T$ 的行向量组恰好是 $A$ 的列向量组的转置，由引理 6.7.2，$A$ 的列秩等于 $A^T$ 的行秩，故也等于 $r(A)$。

!!! corollary math-env numbered "推论 6.7.4"
    矩阵的初等行变换也不改变矩阵的列秩；矩阵的初等列变换也不改变矩阵的行秩。

这是因为初等变换不改变矩阵的秩，而行秩与列秩都等于矩阵的秩。

### 7.3 用初等行变换求极大线性无关组与线性表出

初等行变换相当于左乘可逆矩阵 $P$。如果 $PA = C$，那么对任意列系数向量 $X$，

$$
AX = \theta \iff PAX = \theta \iff CX = \theta.
$$

这意味着**初等行变换不改变列向量之间的任何线性关系**（包括哪些列线性无关，以及其余列如何由主元列线性表示）。据此，求 $\mathbb{F}^n$ 中向量组 $\alpha_1, \alpha_2, \dots, \alpha_s$ 的秩、一个极大线性无关组以及其余向量的线性表达式，按以下步骤操作即可：

1. 将每个向量写成列向量（若是行向量，先转置为列向量），拼成矩阵 $A = (\alpha_1, \alpha_2, \dots, \alpha_s)$；
2. **仅对 $A$ 实施初等行变换**，将 $A$ 化为行阶梯形（若还需写出其余向量的线性表达式，继续化为行最简形）$C$；
3. $C$ 的非零行数 $r$ 就是向量组的秩；
4. $C$ 中每个非零行的首非零元（主元）所在的列标 $j_1, j_2, \dots, j_r$，对应于原矩阵 $A$ 中的向量 $\alpha_{j_1}, \alpha_{j_2}, \dots, \alpha_{j_r}$，它们就构成原向量组的一个极大线性无关组；
5. 若 $C$ 已化为行最简形，则 $C$ 的任一非主元列中的前 $r$ 个元素，直接给出了对应原向量用 $\alpha_{j_1}, \dots, \alpha_{j_r}$ 线性表示的系数。

!!! remark math-env unnumbered "注"
    求列向量组的极大线性无关组时，**只能做初等行变换**（若确需列交换，必须记录列标置换），切忌做一般初等列变换，否则会改变列向量之间的线性表示关系。

!!! example math-env numbered "例 6.7.1（求极大线性无关组与线性表示）"
    求 $\mathbb{F}^{1 \times 4}$ 中向量组 $\alpha_1 = (1, 1, 3, 1)$，$\alpha_2 = (-1, 1, -1, 3)$，$\alpha_3 = (5, -2, 8, -9)$，$\alpha_4 = (-1, 3, 1, 7)$ 的秩与一个极大线性无关组，并将其余向量用该极大线性无关组线性表示。

*解*：将四个向量转置为列向量组成矩阵 $A = (\alpha_1^T, \alpha_2^T, \alpha_3^T, \alpha_4^T)$，仅实施初等行变换：

$$
A = \begin{pmatrix}
1 & -1 & 5 & -1 \\
1 & 1 & -2 & 3 \\
3 & -1 & 8 & 1 \\
1 & 3 & -9 & 7
\end{pmatrix}
\xrightarrow{\substack{R_2 - R_1 \\ R_3 - 3R_1 \\ R_4 - R_1}}
\begin{pmatrix}
1 & -1 & 5 & -1 \\
0 & 2 & -7 & 4 \\
0 & 2 & -7 & 4 \\
0 & 4 & -14 & 8
\end{pmatrix}
\xrightarrow{\substack{R_3 - R_2 \\ R_4 - 2R_2}}
\begin{pmatrix}
1 & -1 & 5 & -1 \\
0 & 2 & -7 & 4 \\
0 & 0 & 0 & 0 \\
0 & 0 & 0 & 0
\end{pmatrix}.
$$

由此已可见秩为 $2$，主元在第 $1, 2$ 列，故 $\alpha_1, \alpha_2$ 是一个极大线性无关组。继续化为行最简形：

$$
\xrightarrow{\frac{1}{2} R_2}
\begin{pmatrix}
1 & -1 & 5 & -1 \\
0 & 1 & -\frac{7}{2} & 2 \\
0 & 0 & 0 & 0 \\
0 & 0 & 0 & 0
\end{pmatrix}
\xrightarrow{R_1 + R_2}
\begin{pmatrix}
1 & 0 & \frac{3}{2} & 1 \\
0 & 1 & -\frac{7}{2} & 2 \\
0 & 0 & 0 & 0 \\
0 & 0 & 0 & 0
\end{pmatrix}.
$$

直接读出第 $3, 4$ 列的前两个分量，得线性表达式：

$$
\alpha_3 = \frac{3}{2}\alpha_1 - \frac{7}{2}\alpha_2, \qquad \alpha_4 = \alpha_1 + 2\alpha_2.
$$

---

## 8. 子空间

子空间在线性空间理论中的地位类似于子集在集合论中的地位。后续研究线性方程组的解集、线性变换的核与像，都会反复用到子空间。

### 8.1 子空间的定义与判定

!!! definition math-env numbered "定义 6.8.1（子空间）"
    设 $V$ 是数域 $\mathbb{F}$ 上的线性空间，$W \subset V$ 是 $V$ 的非空子集。若 $W$ 关于 $V$ 的加法运算与数乘运算也构成数域 $\mathbb{F}$ 上的线性空间，则称 $W$ 为 $V$ 的一个**子空间（subspace）**。

显然，仅含零向量的集合 $\{\theta\}$ 以及整个空间 $V$ 都是 $V$ 的子空间，称为 $V$ 的**平凡子空间（trivial subspaces）**；其余子空间称为非平凡子空间（或真子空间指 $W \subsetneq V$）。

检验一个非空子集是否为子空间，不必重新验证全部 8 条公理，只需检查封闭性即可。

!!! theorem math-env numbered "定理 6.8.1（子空间判定定理）"
    设 $W$ 是数域 $\mathbb{F}$ 上线性空间 $V$ 的非空子集，则 $W$ 是 $V$ 的子空间，当且仅当 $W$ 对 $V$ 的加法与数乘运算封闭，即：

    1. $\forall w_1, w_2 \in W$，有 $w_1 + w_2 \in W$；
    2. $\forall w \in W,\ \forall k \in \mathbb{F}$，有 $kw \in W$。

*证明*：($\Rightarrow$) 由子空间定义直接得到。

($\Leftarrow$) 因为 $W \subset V$ 且加法、数乘在 $W$ 中封闭，$V$ 中成立的交换律、结合律与分配律等（定义 6.1.1 中的公理 1, 2, 5, 6, 7, 8）在 $W$ 上自然继承成立。只需验证零向量与负向量在 $W$ 中：

由于 $W$ 非空，任取 $\alpha \in W$。由数乘封闭性得 $-\alpha = (-1)\alpha \in W$；再由加法封闭性得 $\theta = \alpha + (-\alpha) \in W$。于是 $V$ 的零向量也是 $W$ 的零向量，$W$ 中元素的负向量也在 $W$ 中，公理 3, 4 满足，故 $W$ 是 $V$ 的子空间。

上述两个封闭条件也可合并为一条：$\forall w_1, w_2 \in W,\ \forall k_1, k_2 \in \mathbb{F}$，有 $k_1 w_1 + k_2 w_2 \in W$。

几个典型例子有助于建立直觉：

- 在 $\mathbb{R}^3$ 中，过原点的直线上的向量全体构成一维子空间，过原点的平面上的向量全体构成二维子空间；不过原点的直线或平面不包含零向量，不构成子空间。
- $\mathbb{F}[x]_n$ 是 $\mathbb{F}[x]$ 的子空间。
- 严格按定义，$\mathbb{F}^m$（$m < n$）不是 $\mathbb{F}^n$ 的子集，因此不是 $\mathbb{F}^n$ 的子空间；但集合

    $$
    W = \{(a_1, \dots, a_m, 0, \dots, 0)^T \in \mathbb{F}^n \mid a_1, \dots, a_m \in \mathbb{F}\}
    $$

    是 $\mathbb{F}^n$ 的一个 $m$ 维子空间。

### 8.2 生成子空间

设 $\alpha_1, \alpha_2, \dots, \alpha_s$ 是线性空间 $V$ 的一组向量，令

$$
L(\alpha_1, \alpha_2, \dots, \alpha_s) = \{k_1\alpha_1 + k_2\alpha_2 + \cdots + k_s\alpha_s \mid k_i \in \mathbb{F},\ i = 1, 2, \dots, s\}.
$$

易验证 $L(\alpha_1, \dots, \alpha_s)$ 非空且对加法与数乘封闭，因此它是 $V$ 的子空间，称为由 $\alpha_1, \dots, \alpha_s$ **生成（或张成）的子空间（subspace spanned by $\alpha_1, \dots, \alpha_s$）**，也记作 $\operatorname{Span}(\alpha_1, \dots, \alpha_s)$。

- $L(\alpha_1, \dots, \alpha_s)$ 是包含 $\alpha_1, \dots, \alpha_s$ 的**最小**子空间（即包含 $\alpha_1, \dots, \alpha_s$ 的任何子空间都包含 $L(\alpha_1, \dots, \alpha_s)$）。
- 两个生成子空间相等的充要条件是生成向量组等价：

    $$
    L(\alpha_1, \dots, \alpha_s) = L(\beta_1, \dots, \beta_t) \iff \text{向量组 } \alpha_1, \dots, \alpha_s \text{ 与 } \beta_1, \dots, \beta_t \text{ 等价}.
    $$

- 生成子空间的维数等于生成向量组的秩，其一组基就是生成向量组的一个极大线性无关组：

    $$
    \dim L(\alpha_1, \dots, \alpha_s) = r(\alpha_1, \dots, \alpha_s).
    $$

- **行空间与列空间**：设 $A \in \mathbb{F}^{m \times n}$ 的行向量组为 $\alpha_1, \dots, \alpha_m$，列向量组为 $\beta_1, \dots, \beta_n$，则 $L(\alpha_1, \dots, \alpha_m) \subset \mathbb{F}^{1 \times n}$ 称为 $A$ 的**行空间（row space）**，$L(\beta_1, \dots, \beta_n) \subset \mathbb{F}^{m \times 1}$ 称为 $A$ 的**列空间（column space）**。由定理 6.7.3，二者维数均等于 $r(A)$。
- 更一般地，对 $V$ 的任意非空子集 $T$（可以含无穷多个向量），$T$ 中有限个向量的线性组合全体

    $$
    L(T) = \{k_1\beta_1 + \cdots + k_s\beta_s \mid s \geqslant 1,\ \beta_i \in T,\ k_i \in \mathbb{F}\}
    $$

    也构成 $V$ 的子空间，称为由 $T$ 生成的子空间。

### 8.3 子空间的维数

因为子空间 $W$ 中的加法与数乘直接取自 $V$，一组向量在 $W$ 中线性无关当且仅当它在 $V$ 中线性无关。

!!! theorem math-env numbered "定理 6.8.2（子空间的维数定理）"
    若 $W$ 是数域 $\mathbb{F}$ 上有限维线性空间 $V$ 的子空间，则 $W$ 也是有限维的，且

    $$
    \dim W \leqslant \dim V.
    $$

    特别地，$\dim W = \dim V$ 当且仅当 $W = V$。

*证明*：设 $\dim V = n$。若 $W = \{\theta\}$，则 $\dim W = 0 \leqslant n$，结论成立。若 $W \neq \{\theta\}$，则 $W$ 中存在非零向量，从而存在线性无关组。由于 $V$ 中任意 $n + 1$ 个向量都线性相关，$W$ 中任何线性无关组所含向量个数均不超过 $n$。

设 $W$ 中线性无关组所含向量个数的最大值为 $r$（$1 \leqslant r \leqslant n$），取一个含 $r$ 个向量的线性无关组 $\alpha_1, \dots, \alpha_r \in W$。对任意 $\beta \in W$，$\alpha_1, \dots, \alpha_r, \beta$ 含 $r + 1$ 个向量，由 $r$ 的极大性必线性相关，故 $\beta$ 可由 $\alpha_1, \dots, \alpha_r$ 线性表示。于是 $\alpha_1, \dots, \alpha_r$ 是 $W$ 的一组基，从而 $W$ 有限维且 $\dim W = r \leqslant n = \dim V$。

当 $\dim W = n$ 时，$W$ 的一组基 $\alpha_1, \dots, \alpha_n$ 是 $V$ 中 $n$ 个线性无关的向量，因而也是 $V$ 的一组基，故 $V = L(\alpha_1, \dots, \alpha_n) = W$。

!!! example math-env numbered "例 6.8.1（证明两个生成子空间相等）"
    在 $\mathbb{F}^4$ 中，设 $L_1 = L(\alpha_1, \alpha_2)$，$L_2 = L(\beta_1, \beta_2)$，其中 $\alpha_1 = (1, 1, 0, 0)^T$，$\alpha_2 = (1, 0, 1, 1)^T$，$\beta_1 = (2, -1, 3, 3)^T$，$\beta_2 = (0, 1, -1, -1)^T$。证明 $L_1 = L_2$。

*解*：直接检验互相线性表示：

$$
\beta_1 = -\alpha_1 + 3\alpha_2, \qquad \beta_2 = \alpha_1 - \alpha_2,
$$

故 $L_2 \subset L_1$。反过来解出 $\alpha_1, \alpha_2$（或直接计算维数）：

$$
\alpha_1 = \frac{1}{2}\beta_1 + \frac{3}{2}\beta_2, \qquad \alpha_2 = \frac{1}{2}\beta_1 + \frac{1}{2}\beta_2,
$$

故 $L_1 \subset L_2$，从而 $L_1 = L_2$。（也可以由 $L_2 \subset L_1$ 且 $\alpha_1, \alpha_2$ 与 $\beta_1, \beta_2$ 各自线性无关，得 $\dim L_2 = 2 = \dim L_1$，由定理 6.8.2 直接推出 $L_1 = L_2$。）

---

## 9. 线性方程组解的结构

在[第1章](01-linear-systems-and-matrices.md)和[第3章](03-invertible-matrices-and-rank.md)中，我们已经用 Gauss 消元法和矩阵的秩刻画了线性方程组

$$
AX = b
$$

的有解性（其中 $A \in \mathbb{F}^{m \times n}$，$b \in \mathbb{F}^m$，$X \in \mathbb{F}^n$，$r(A) = r$）。本节从线性空间与子空间的角度，完整揭示全部解向量构成的集合的代数结构。

### 9.1 齐次线性方程组的解空间与基础解系

先考察齐次线性方程组 $AX = \theta$。

!!! proposition math-env numbered "命题 6.9.1（齐次解的线性封闭性）"
    齐次线性方程组 $AX = \theta$ 的解向量的任意线性组合仍是该方程组的解。

事实上，若 $AX_1 = \theta$，$AX_2 = \theta$，则对任意 $k_1, k_2 \in \mathbb{F}$，有 $A(k_1 X_1 + k_2 X_2) = k_1 AX_1 + k_2 AX_2 = \theta$。又零向量 $\theta$ 必为解，由定理 6.8.1，全体解构成的集合

$$
W_0 = \{X \in \mathbb{F}^n \mid AX = \theta\}
$$

是 $\mathbb{F}^n$ 的一个子空间，称为 $AX = \theta$ 的**解空间（solution space）**。

!!! definition math-env numbered "定义 6.9.1（基础解系）"
    当 $AX = \theta$ 有非零解（即 $r(A) < n$）时，其解空间 $W_0$ 的任意一组基（即 $W_0$ 的任意一个极大线性无关组）称为 $AX = \theta$ 的一组**基础解系（fundamental system of solutions）**。

基础解系 $\eta_1, \dots, \eta_t$ 需满足三个条件：

1. 每个 $\eta_i$ 都是 $AX = \theta$ 的解；
2. $\eta_1, \dots, \eta_t$ 线性无关；
3. $AX = \theta$ 的任意解都可由 $\eta_1, \dots, \eta_t$ 线性表示。

下面通过行最简形构造基础解系，并确定解空间的维数。

!!! theorem math-env numbered "定理 6.9.2（齐次线性方程组解空间的维数与通解）"
    设 $A \in \mathbb{F}^{m \times n}$ 且 $r(A) = r$，则齐次线性方程组 $AX = \theta$ 的解空间 $W_0$ 的维数为

    $$
    \dim W_0 = n - r = n - r(A).
    $$

    当 $r < n$ 时，若 $\eta_1, \eta_2, \dots, \eta_{n-r}$ 是一组基础解系，则 $AX = \theta$ 的全部解（通解）为

    $$
    X = t_1\eta_1 + t_2\eta_2 + \cdots + t_{n-r}\eta_{n-r}, \qquad t_1, t_2, \dots, t_{n-r} \in \mathbb{F}.
    $$

*证明*：当 $r = n$ 时，$AX = \theta$ 仅有零解，$W_0 = \{\theta\}$，$\dim W_0 = 0 = n - r$。

当 $r < n$ 时，对 $A$ 实施初等行变换化为行最简形。不妨重排未知量次序使前 $r$ 个未知量 $x_1, \dots, x_r$ 为约束未知量（对应主元列），后 $n - r$ 个未知量 $x_{r+1}, \dots, x_n$ 为自由未知量。同解方程组可写为

$$
\begin{cases}
x_1 = -c_{1, r+1} x_{r+1} - c_{1, r+2} x_{r+2} - \cdots - c_{1n} x_n, \\
x_2 = -c_{2, r+1} x_{r+1} - c_{2, r+2} x_{r+2} - \cdots - c_{2n} x_n, \\
\qquad\qquad\qquad\qquad\quad \vdots \\
x_r = -c_{r, r+1} x_{r+1} - c_{r, r+2} x_{r+2} - \cdots - c_{rn} x_n.
\end{cases}
$$

令自由未知量 $(x_{r+1}, \dots, x_n)^T$ 依次取 $\mathbb{F}^{n-r}$ 的标准基向量 $(1, 0, \dots, 0)^T, (0, 1, \dots, 0)^T, \dots, (0, 0, \dots, 1)^T$，得到 $n - r$ 个解向量：

$$
\eta_1 = \begin{pmatrix} -c_{1,r+1} \\ \vdots \\ -c_{r,r+1} \\ 1 \\ 0 \\ \vdots \\ 0 \end{pmatrix}, \qquad
\eta_2 = \begin{pmatrix} -c_{1,r+2} \\ \vdots \\ -c_{r,r+2} \\ 0 \\ 1 \\ \vdots \\ 0 \end{pmatrix}, \qquad \dots, \qquad
\eta_{n-r} = \begin{pmatrix} -c_{1n} \\ \vdots \\ -c_{rn} \\ 0 \\ 0 \\ \vdots \\ 1 \end{pmatrix}.
$$

记 $x_{r+1} = t_1, \dots, x_n = t_{n-r}$，则任意解均可写为 $X = t_1\eta_1 + t_2\eta_2 + \cdots + t_{n-r}\eta_{n-r}$。又矩阵 $(\eta_1, \eta_2, \dots, \eta_{n-r})$ 的后 $n - r$ 行构成单位矩阵 $E_{n-r}$，其行列式为 $1 \neq 0$，故该矩阵秩为 $n - r$，从而 $\eta_1, \dots, \eta_{n-r}$ 线性无关。因此 $\eta_1, \dots, \eta_{n-r}$ 构成 $W_0$ 的一组基（基础解系），且 $\dim W_0 = n - r$。

### 9.2 非齐次线性方程组解的结构

对于非齐次线性方程组 $AX = b$（$b \neq \theta$），称相应的齐次线性方程组 $AX = \theta$ 为它的**导出组（associated homogeneous system）**。因为零向量不是 $AX = b$ 的解，非齐次方程组的解集不是线性子空间，但它与导出组的解空间 $W_0$ 有着清晰的平移关系。

!!! proposition math-env numbered "命题 6.9.3（非齐次解与导出组解的联系）"
    1. 非齐次线性方程组 $AX = b$ 的任意两个解之差是其导出组 $AX = \theta$ 的解；
    2. 非齐次线性方程组 $AX = b$ 的一个解与其导出组 $AX = \theta$ 的任意一个解之和，仍是 $AX = b$ 的解。

*证明*：若 $A\xi_1 = b$，$A\xi_2 = b$，则 $A(\xi_1 - \xi_2) = A\xi_1 - A\xi_2 = b - b = \theta$。若 $A\eta_0 = b$ 且 $A\eta = \theta$，则 $A(\eta_0 + \eta) = A\eta_0 + A\eta = b + \theta = b$。

!!! theorem math-env numbered "定理 6.9.4（非齐次线性方程组解的结构）"
    设非齐次线性方程组 $AX = b$ 有解，$\eta_0$ 是它的一个选定解（称为**特解（particular solution）**），$W_0$ 是导出组 $AX = \theta$ 的解空间，$\eta_1, \dots, \eta_{n-r}$ 是导出组的一组基础解系（$r = r(A)$），则 $AX = b$ 的全部解构成的集合为

    $$
    \eta_0 + W_0 = \{\eta_0 + \eta \mid \eta \in W_0\} = \{\eta_0 + t_1\eta_1 + \cdots + t_{n-r}\eta_{n-r} \mid t_1, \dots, t_{n-r} \in \mathbb{F}\}.
    $$

*证明*：由命题 6.9.3 (2)，$\eta_0 + W_0$ 中每个向量都是 $AX = b$ 的解。反之，设 $X$ 是 $AX = b$ 的任意解，由命题 6.9.3 (1) 知 $X - \eta_0 \in W_0$，记 $\eta = X - \eta_0 \in W_0$，则 $X = \eta_0 + \eta \in \eta_0 + W_0$。两向包含即证。

几何上，$\eta_0 + W_0$ 是把导出组的解空间 $W_0$ 沿向量 $\eta_0$ 平移后得到的仿射子空间（例如 $\mathbb{R}^3$ 中不过原点的直线或平面）。

| 方程组类型 | 方程形式 | 有解条件 | 解集结构 | 自由参数个数 |
| --- | --- | --- | --- | --- |
| 齐次方程组 | $AX = \theta$ | 恒有解（至少有零解） | 子空间 $W_0 = L(\eta_1, \dots, \eta_{n-r})$ | $n - r(A)$ |
| 非齐次方程组 | $AX = b$（$b \neq \theta$） | $r(A) = r(\bar{A})$ | 平移集合 $\eta_0 + W_0$ | $n - r(A)$ |

### 9.3 求解通解的标准流程与例题

求解非齐次线性方程组 $AX = b$ 通解的步骤（基于 Gauss 消元法）：

1. 构造增广矩阵 $\bar{A} = (A \mid b)$，仅实施初等行变换将其化为行最简形；
2. 比较 $r(A)$ 与 $r(\bar{A})$：若 $r(A) < r(\bar{A})$，方程组无解；若 $r(A) = r(\bar{A}) = r$，进入下一步；
3. 确定主元列对应的约束未知量与其余 $n - r$ 个自由未知量，写出约束未知量关于自由未知量的表达式；
4. 令所有自由未知量为 $0$，得一个特解 $\eta_0$；
5. 将常数列置零（即看导出组），让自由未知量依次取 $n - r$ 阶单位矩阵的各列，得导出组的一组基础解系 $\eta_1, \dots, \eta_{n-r}$；
6. 写出通解 $X = \eta_0 + t_1\eta_1 + \cdots + t_{n-r}\eta_{n-r}$（$t_1, \dots, t_{n-r} \in \mathbb{F}$）。

!!! example math-env numbered "例 6.9.1（用导出组基础解系表示非齐次方程组的通解）"
    解线性方程组

    $$
    \begin{cases}
    x_1 + x_2 + x_3 + x_4 + x_5 = 7, \\
    3x_1 + 2x_2 + x_3 + x_4 - 3x_5 = -2, \\
    x_2 + 2x_3 + 2x_4 + 6x_5 = 23, \\
    5x_1 + 4x_2 - 3x_3 + 3x_4 - x_5 = 12,
    \end{cases}
    $$

    并将其全部解用特解与导出组的基础解系表示。

*解*：对增广矩阵 $\bar{A}$ 实施初等行变换：

$$
\bar{A} = \begin{pmatrix}
1 & 1 & 1 & 1 & 1 & 7 \\
3 & 2 & 1 & 1 & -3 & -2 \\
0 & 1 & 2 & 2 & 6 & 23 \\
5 & 4 & -3 & 3 & -1 & 12
\end{pmatrix}
\xrightarrow{\substack{R_2 - 3R_1 \\ R_4 - 5R_1}}
\begin{pmatrix}
1 & 1 & 1 & 1 & 1 & 7 \\
0 & -1 & -2 & -2 & -6 & -23 \\
0 & 1 & 2 & 2 & 6 & 23 \\
0 & -1 & -8 & -2 & -6 & -23
\end{pmatrix}
$$

$$
\xrightarrow{\substack{R_3 + R_2 \\ R_4 - R_2}}
\begin{pmatrix}
1 & 1 & 1 & 1 & 1 & 7 \\
0 & -1 & -2 & -2 & -6 & -23 \\
0 & 0 & 0 & 0 & 0 & 0 \\
0 & 0 & -6 & 0 & 0 & 0
\end{pmatrix}
\xrightarrow{\substack{-R_2 \\ -\frac{1}{6}R_4 \\ R_3 \leftrightarrow R_4}}
\begin{pmatrix}
1 & 1 & 1 & 1 & 1 & 7 \\
0 & 1 & 2 & 2 & 6 & 23 \\
0 & 0 & 1 & 0 & 0 & 0 \\
0 & 0 & 0 & 0 & 0 & 0
\end{pmatrix}
$$

$$
\xrightarrow{\substack{R_1 - R_3 \\ R_2 - 2R_3}}
\begin{pmatrix}
1 & 1 & 0 & 1 & 1 & 7 \\
0 & 1 & 0 & 2 & 6 & 23 \\
0 & 0 & 1 & 0 & 0 & 0 \\
0 & 0 & 0 & 0 & 0 & 0
\end{pmatrix}
\xrightarrow{R_1 - R_2}
\begin{pmatrix}
1 & 0 & 0 & -1 & -5 & -16 \\
0 & 1 & 0 & 2 & 6 & 23 \\
0 & 0 & 1 & 0 & 0 & 0 \\
0 & 0 & 0 & 0 & 0 & 0
\end{pmatrix}.
$$

可见 $r(A) = r(\bar{A}) = 3 < 5$，约束未知量为 $x_1, x_2, x_3$，自由未知量为 $x_4, x_5$，同解方程组为

$$
\begin{cases}
x_1 = -16 + x_4 + 5x_5, \\
x_2 = 23 - 2x_4 - 6x_5, \\
x_3 = 0.
\end{cases}
$$

令 $x_4 = x_5 = 0$，得原方程组的一个特解 $\eta_0 = (-16, 23, 0, 0, 0)^T$。对导出组分别取 $(x_4, x_5) = (1, 0)$ 与 $(0, 1)$，得基础解系

$$
\eta_1 = (1, -2, 0, 1, 0)^T, \qquad \eta_2 = (5, -6, 0, 0, 1)^T.
$$

故原方程组的通解为

$$
X = \begin{pmatrix} -16 \\ 23 \\ 0 \\ 0 \\ 0 \end{pmatrix} + t_1 \begin{pmatrix} 1 \\ -2 \\ 0 \\ 1 \\ 0 \end{pmatrix} + t_2 \begin{pmatrix} 5 \\ -6 \\ 0 \\ 0 \\ 1 \end{pmatrix}, \qquad t_1, t_2 \in \mathbb{F}.
$$

---

## 参考资料

1. 盛为民、李方主编，《高等代数与解析几何》（上册），科学出版社，2024 年第 1 版，第 6 章（第 155–193 页）。
