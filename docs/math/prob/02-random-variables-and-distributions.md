---
title: 随机变量与分布函数
up: 01-events-and-probability.md
tags:
  - 概率论
  - 随机变量
  - 分布函数
  - 条件分布
---

# 第二章：随机变量与分布函数

> 本章把随机试验的结果数值化为随机变量，借助分布列、分布函数和密度函数刻画单个变量与多维随机向量的概率分布，并进一步讨论独立性、条件分布、函数变换以及数理统计中最常用的三大抽样分布。

!!! note math-env unnumbered "记号约定"
    若没有特别说明，本章采用以下记号：

    - 用希腊字母 $\xi, \eta, \zeta$ 或大写字母 $X, Y, Z$ 表示随机变量；粗体 $\boldsymbol{\xi}, \boldsymbol{X}$ 表示随机向量。
    - 简记 $\{\omega : \xi(\omega) \in B\}$ 为 $\{\xi \in B\}$，其概率记作 $\mathbb{P}(\xi \in B)$。
    - 后续讨论的随机变量（或随机向量）的函数，未加声明时均假定为 Borel 可测函数。
    - 记号 $\mathrm{a.e.}$ 表示“几乎处处成立”（即除去一个零测集外处处成立）。

---

## 离散型随机变量及其分布

### 随机变量的概念

随机试验的结果既可能是数值，也可能是非数值。为了用微积分、测度论等数学工具统一处理概率问题，需要将样本空间中的样本点映射到实数轴上。

!!! definition math-env numbered "定义 2.1（随机变量与概率分布）"
    设 $\xi(\omega)$ 是定义在概率空间 $(\Omega, \mathscr{F}, \mathbb{P})$ 上的单值实函数。若对任一一维 Borel 集 $B \in \mathscr{B}$，均有

    $$
    \xi^{-1}(B) = \{\omega : \xi(\omega) \in B\} \in \mathscr{F},
    $$

    则称 $\xi(\omega)$ 为**随机变量（random variable）**，称集函数 $\mathbb{P}(\xi \in B)$（$B \in \mathscr{B}$）为 $\xi$ 的**概率分布（probability distribution）**。

!!! remark math-env unnumbered "注"
    - 随机变量对应《实变函数》中的有限值可测函数；若允许取值 $\pm\infty$，则称为广义随机变量。
    - 直接写出每个 Borel 集的概率通常很困难，实际中往往只需对一类特殊的 Borel 集（如单点集或半无限区间 $(-\infty, x]$）确定概率，就能唯一决定整个概率分布。

### 离散型随机变量与分布列

!!! definition math-env numbered "定义 2.2（离散型随机变量与分布列）"
    若随机变量 $\xi$ 可能取的实数值至多有可列个（有限个或可列无穷个）$x_1, x_2, \dots, x_n$（$n \leqslant \infty$），则称 $\xi$ 为**离散型随机变量（discrete random variable）**。称

    $$
    \mathbb{P}(\xi = x_i) = p(x_i) =: p_i, \qquad i = 1, 2, \dots, n
    $$

    为 $\xi$ 的**分布列（distribution sequence）**或分布律，有时也称为概率质量函数（probability mass function, PMF）。

分布列满足两条基本性质：

1. 非负性：$p(x_i) \geqslant 0$（对所有可能取值通常要求 $p(x_i) > 0$）；
2. 规范性：$\sum_{i=1}^n p(x_i) = 1$。

由分布列可完全确定 $\xi$ 的概率分布：对任一一维 Borel 集 $B$，由有限或可列可加性有

$$
\mathbb{P}(\xi \in B) = \mathbb{P}\left(\bigcup_{x_i \in B}\{\xi = x_i\}\right) = \sum_{x_i \in B} p(x_i).
$$

### 常见的离散型分布

下表汇总课程中常见的 8 种离散型分布（其中 $p, q > 0$ 且 $p + q = 1$）：

| 分布名称 | 记号 | 取值范围 $k$ | 分布列 $\mathbb{P}(\xi = k)$ |
|----------|------|--------------|------------------------------|
| 退化分布（狄拉克） | — | $c$ | $1$ |
| 两点 / 0-1($p$) 分布 | $\mathrm{Bernoulli}(p)$ | $0, 1$（或 $x_1, x_2$） | $p^k q^{1-k}$ |
| 二项分布 | $\mathrm{B}(n, p)$ | $0, 1, \dots, n$ | $\mathrm{C}_n^k p^k q^{n-k}$ |
| 泊松分布 | $\mathrm{P}(\lambda)$（$\lambda>0$） | $0, 1, 2, \dots$ | $\dfrac{\lambda^k}{k!}e^{-\lambda}$ |
| 几何分布 | $\mathrm{Geo}(p)$ | $1, 2, \dots$ | $q^{k-1} p$ |
| 帕斯卡分布 | $\mathrm{Pascal}(r, p)$ | $r, r+1, \dots$ | $\mathrm{C}_{k-1}^{r-1} p^r q^{k-r}$ |
| 负二项分布 | $\mathrm{NB}(r, p)$ | $0, 1, 2, \dots$ | $\mathrm{C}_{k+r-1}^{r-1} p^r q^k$ |
| 超几何分布 | $\mathrm{HGeo}(n, M, N)$ | $\max\{0, n+M-N\}$ 至 $\min\{n, M\}$ | $\dfrac{\mathrm{C}_M^k \mathrm{C}_{N-M}^{n-k}}{\mathrm{C}_N^n}$ |

!!! remark math-env unnumbered "注（重点与背景）"
    离散型随机变量中，重点掌握 **0-1($p$) 分布、二项分布、泊松分布、几何分布**。

    - 0-1($p$) 分布可用事件 $A$ 的示性函数 $I\{A\}$ 构造（$A$ 发生取 1，不发生取 0），也是 $n = 1$ 时的二项分布。
    - 几何分布刻画独立重复伯努利试验中“首次成功所需的试验次数”；帕斯卡分布刻画“第 $r$ 次成功时的总试验次数”（$r = 1$ 即几何分布）；负二项分布刻画“第 $r$ 次成功前的失败次数”，满足 $\xi \sim \mathrm{NB}(r, p) \implies \xi + r \sim \mathrm{Pascal}(r, p)$。
    - 超几何分布对应总体为 $N$（含 $M$ 件次品）时不放回抽检 $n$ 件得到的次品数；也可推广到多分类总体（含 $n_1, n_2, \dots, n_m$ 件各类产品，抽查 $r$ 件恰有 $k_1, \dots, k_m$ 件的概率为 $\frac{\mathrm{C}_{n_1}^{k_1}\cdots\mathrm{C}_{n_m}^{k_m}}{\mathrm{C}_N^r}$）。

#### 二项分布的性质与极限定理

记 $b(k; n, p) := \mathrm{C}_n^k p^k (1-p)^{n-k}$，它具有以下性质：

1. **对称性**：$b(k; n, p) = b(n - k; n, 1 - p)$。
2. **单调性与最可能成功次数**：由相邻项之比

    $$
    \frac{b(k; n, p)}{b(k - 1; n, p)} = \frac{(n - k + 1)p}{k(1 - p)} = 1 + \frac{(n + 1)p - k}{k(1 - p)},
    $$

    可知 $k < (n+1)p$ 时递增，$k > (n+1)p$ 时递减。若 $(n+1)p$ 为整数，最可能成功次数有两个：$(n+1)p$ 与 $(n+1)p - 1$；若 $(n+1)p$ 非整数，最可能成功次数唯一，为 $\lfloor (n+1)p \rfloor$。
3. **递推公式**：从 $\mathbb{P}(\xi = 0) = (1 - p)^n$ 出发，利用 $\mathbb{P}(\xi = k) = \frac{(n-k+1)p}{k(1-p)}\mathbb{P}(\xi = k-1)$ 可逐项递推计算。

当 $n \to \infty$ 时，按 $p$ 的大小不同，二项分布有两个核心极限定理：

!!! theorem math-env numbered "定理 2.1（Poisson 定理）"
    设 $p = p_n$ 随 $n$ 变化。若存在常数 $\lambda > 0$ 使 $n p_n \to \lambda$（$n \to \infty$），则对任意固定的 $k = 0, 1, 2, \dots$，

    $$
    \lim_{n \to \infty} b(k; n, p_n) = \frac{\lambda^k}{k!} e^{-\lambda}.
    $$

*证明*：记 $\lambda_n = n p_n$，则 $p_n = \lambda_n / n$ 且 $\lambda_n \to \lambda$。由初等不等式 $|a^n - b^n| \leqslant n|a - b|$（$|a|, |b| \leqslant 1$）得

$$
\left|\left(1 - \frac{\lambda_n}{n}\right)^n - \left(1 - \frac{\lambda}{n}\right)^n\right| \leqslant n\left|\frac{\lambda_n}{n} - \frac{\lambda}{n}\right| = |\lambda_n - \lambda| \to 0,
$$

故 $\left(1 - \frac{\lambda_n}{n}\right)^n \to e^{-\lambda}$。固定 $k$ 展开：

$$
\begin{aligned}
b(k; n, p_n)
&= \frac{\lambda_n^k}{k!} \cdot \frac{n(n-1)\cdots(n-k+1)}{n^k} \cdot \left(1 - \frac{\lambda_n}{n}\right)^n \cdot \left(1 - \frac{\lambda_n}{n}\right)^{-k} \\
&\longrightarrow \frac{\lambda^k}{k!} e^{-\lambda}.
\end{aligned}
$$

!!! remark math-env unnumbered "注（泊松逼近的适用条件与放宽）"
    - 实际计算中，当 $n$ 很大（$n \geqslant 50$）、$p$ 很小（$p \leqslant 0.1$）且 $np$ 不太大时，可取 $\lambda = np$ 用泊松分布近似二项分布。
    - 泊松近似对伯努利试验的两个限制都可适度放宽：若 $n$ 个事件 $A_1, \dots, A_n$ 只需**近似独立**，且各自发生的概率 $p_i$ 都很小（不必相等），则这 $n$ 个事件发生的总次数仍近似服从 $\mathrm{P}(\lambda)$，其中 $\lambda = \sum_{i=1}^n p_i$。这也是单位时间、区间、面积或体积内的稀有计数过程常建为泊松分布的理论依据。

!!! theorem math-env numbered "定理 2.2（de Moivre–Laplace 定理）"
    设 $\xi_n \sim \mathrm{B}(n, p)$，$p = p_n$，$q = 1 - p$ 满足 $npq \to \infty$（$n \to \infty$）。记 $x = x(n) = \dfrac{j - np}{\sqrt{npq}}$。则在任意有限区间 $[a, b]$ 上，对 $x \in [a, b]$ 一致地有

    $$
    \mathbb{P}(\xi_n = j) \sim \frac{1}{\sqrt{2\pi npq}} e^{-x^2/2}, \qquad n \to \infty.
    $$

    进一步有积分形式（de Moivre–Laplace 中心极限定理）：

    $$
    \mathbb{P}\left(a \leqslant \frac{\xi_n - np}{\sqrt{npq}} \leqslant b\right) \longrightarrow \frac{1}{\sqrt{2\pi}} \int_a^b e^{-x^2/2}\,\mathrm{d}x, \qquad n \to \infty.
    $$

#### 几何分布的无记忆性

若 $\xi \sim \mathrm{Geo}(p)$，则对任意正整数 $m, k$，

$$
\mathbb{P}(\xi = m + k \mid \xi > m) = \frac{q^{m+k-1} p}{\sum_{i=1}^{\infty} q^{m+i-1} p} = \frac{q^{m+k-1} p}{q^m} = q^{k-1} p = \mathbb{P}(\xi = k).
$$

这一性质称为**无记忆性（memorylessness）**：已知前 $m$ 次试验均失败，之后直到首次成功还需的试验次数分布与从头开始完全相同。不仅如此，无记忆性在正整数值随机变量中唯一刻画了几何分布：

!!! theorem math-env numbered "定理 2.3（几何分布的无记忆性刻画）"
    若取正整数值的随机变量 $\xi$ 具有无记忆性，则 $\xi$ 必服从几何分布。

*证明*：记 $p = \mathbb{P}(\xi = k + 1 \mid \xi > k)$（由无记忆性它与 $k$ 无关），$q_k = \mathbb{P}(\xi > k)$，$p_k = \mathbb{P}(\xi = k)$。由于 $p_{k+1} = q_k - q_{k+1}$ 且 $p_{k+1} / q_k = p$，立得 $q_{k+1} / q_k = 1 - p$。又 $q_0 = 1$，故 $q_k = (1 - p)^k$，从而 $p_k = q_{k-1} - q_k = (1 - p)^{k-1} p$（$k = 1, 2, \dots$）。

#### 超几何分布的渐近性质

当 $n, k$ 固定，$N \to \infty$ 且 $M / N \to p \in (0, 1)$ 时，超几何分布趋近于二项分布 $\mathrm{B}(n, p)$：

$$
\begin{aligned}
\frac{\mathrm{C}_M^k \mathrm{C}_{N-M}^{n-k}}{\mathrm{C}_N^n}
&= \mathrm{C}_n^k \cdot \frac{M\cdots(M-k+1)}{N\cdots(N-k+1)} \cdot \frac{(N-M)\cdots(N-M-n+k+1)}{(N-k)\cdots(N-n+1)} \\
&\longrightarrow \mathrm{C}_n^k p^k (1 - p)^{n-k}.
\end{aligned}
$$

直观上，总体容量 $N$ 充分大时，不放回抽样与有放回抽样没有本质差别。

---

## 分布函数与连续型随机变量

### 分布函数

分布列只适用于离散型随机变量。当随机变量可在连续区间上取值时，需要一个适用于一切随机变量的统一工具。由于一维 Borel 集可由左开右闭区间 $(a, b]$ 生成，而 $\mathbb{P}(a < \xi \leqslant b) = \mathbb{P}(\xi \leqslant b) - \mathbb{P}(\xi \leqslant a)$，只需刻画 $\mathbb{P}(\xi \leqslant x)$ 即可。

!!! definition math-env numbered "定义 2.3（累积分布函数）"
    设 $\xi$ 为概率空间 $(\Omega, \mathscr{F}, \mathbb{P})$ 上的随机变量，称函数

    $$
    F(x) = \mathbb{P}(\xi \leqslant x), \qquad x \in \mathbb{R}
    $$

    为 $\xi$ 的**累积分布函数（cumulative distribution function, CDF）**，简称分布函数。

常见事件概率均可由分布函数表示（其中 $F(a - 0) := \lim_{x \to a^-} F(x)$）：

- $\mathbb{P}(a < \xi \leqslant b) = F(b) - F(a)$；
- $\mathbb{P}(\xi < a) = \mathbb{P}\left(\bigcup_{n=1}^{\infty}\{\xi \leqslant a - 1/n\}\right) = \lim_{n\to\infty} F(a - 1/n) = F(a - 0)$；
- $\mathbb{P}(\xi = a) = F(a) - F(a - 0)$；
- $\mathbb{P}(\xi > a) = 1 - F(a)$；
- $\mathbb{P}(a < \xi < b) = F(b - 0) - F(a)$。

!!! theorem math-env numbered "定理 2.4（分布函数的充要条件）"
    实函数 $F(x)$ 是某个随机变量的分布函数，当且仅当它满足下列三条性质：

    1. **单调不减性**：若 $a < b$，则 $F(a) \leqslant F(b)$；
    2. **规范极限**：$F(-\infty) := \lim_{x \to -\infty} F(x) = 0$，$F(\infty) := \lim_{x \to \infty} F(x) = 1$；
    3. **右连续性**：$F(x + 0) := \lim_{\varepsilon \to 0^+} F(x + \varepsilon) = F(x)$。

*必要性证明*：性质 1 由 $F(b) - F(a) = \mathbb{P}(a < \xi \leqslant b) \geqslant 0$ 立得。由单调有界性，$F(-\infty) = \lim_{n\to\infty} F(-n)$；因 $\{\xi \leqslant -n\} \searrow \varnothing$，由概率测度的上连续性得 $F(-\infty) = \mathbb{P}(\varnothing) = 0$，同理 $F(\infty) = 1$。对右连续性，因 $\{\xi \leqslant x + 1/n\} \searrow \{\xi \leqslant x\}$，再次由上连续性得 $\lim_{n\to\infty} F(x + 1/n) = F(x)$。充分性可由后文的广义逆变换构造直接证得。

对于离散型随机变量（取值 $x_1 < x_2 < \cdots < x_n$），其分布函数是右连续（但不左连续）的**阶梯函数**：

$$
F(x) = \sum_{x_i \leqslant x} p(x_i).
$$

分布函数的跳跃间断点就是可能取值 $x_i$，跃度 $F(x_i) - F(x_i - 0)$ 就是对应概率 $p(x_i)$。因此离散型随机变量的分布列与分布函数一一对应。

### 连续型随机变量与概率密度函数

!!! definition math-env numbered "定义 2.4（连续型随机变量与概率密度函数）"
    若随机变量 $\xi$ 可取某区间中的一切值，且存在非负可积函数 $p(x)$ 使分布函数满足

    $$
    F(x) = \int_{-\infty}^x p(y)\,\mathrm{d}y, \qquad x \in \mathbb{R},
    $$

    则称 $\xi$ 为**连续型随机变量（continuous random variable）**，称 $p(x)$ 为 $\xi$ 的**概率密度函数（probability density function, PDF）**，简称密度函数。此时 $F(x)$ 是绝对连续函数。

连续型随机变量及其密度函数有以下核心性质：

1. **连续与可导性**：$F(x)$ 处处连续；在 $p(x)$ 的连续点处 $F(x)$ 可导且 $F'(x) = p(x)$。
2. **积分求概率**：对任一一维 Borel 集 $B$，

    $$
    \mathbb{P}(\xi \in B) = \int_B p(y)\,\mathrm{d}y.
    $$

    积分值与 $p(y)$ 在零测集上的取值无关，因此概率论中将仅在零测集上有差别的密度函数视作同一个密度函数；在此意义下，连续型随机变量的密度函数与分布函数一一对应。
3. **单点概率为零**：对任意常数 $c$，$\mathbb{P}(\xi = c) = F(c) - F(c - 0) = 0$。这带来两条重要推论：
    - 概率为 0 不代表不可能事件（$\mathbb{P}(A) = 0 \not\Rightarrow A = \varnothing$），概率为 1 也不代表必然事件（$\mathbb{P}(A) = 1 \not\Rightarrow A = \Omega$）；
    - 计算区间概率时端点是否包含无影响：$\mathbb{P}(x < \xi \leqslant y) = \mathbb{P}(x \leqslant \xi \leqslant y) = \mathbb{P}(x \leqslant \xi < y) = \mathbb{P}(x < \xi < y)$。
4. **密度函数的充要条件与局部含义**：$\mathbb{R}$ 上的可积函数 $p(x)$ 可作密度函数，当且仅当它满足**非负性** $p(x) \geqslant 0$ 与**规范性** $\int_{-\infty}^{\infty} p(y)\,\mathrm{d}y = 1$。在连续点 $x$ 处有 $p(x) \approx \frac{\mathbb{P}(x < \xi \leqslant x + \Delta x)}{\Delta x}$，它反映 $\xi$ 落在 $x$ 邻近小区间内的概率密集程度。

!!! remark math-env unnumbered "注（随机变量的分类与 Lebesgue 分解）"
    随机变量并不只有离散型与连续型两类，还存在离散与连续的混合型，以及分布函数处处连续但非绝对连续的**奇异型**分布。一般地，任何分布函数都可唯一分解为

    $$
    F(x) = \alpha_1 F_1(x) + \alpha_2 F_2(x) + \alpha_3 F_3(x), \qquad \alpha_i \geqslant 0,\; \sum_{i=1}^3 \alpha_i = 1,
    $$

    其中 $F_1, F_2, F_3$ 分别为离散型、连续型和奇异型分布函数。日常使用时，一般随机变量用分布函数描述，离散型多用分布列，连续型多用密度函数。

### 常见的连续型分布

下表汇总课程中介绍的 8 种连续型分布（表中未列出区间的密度函数值均为 $0$）：

| 分布名称 | 记号 | 参数范围 | 密度函数 $p(x)$ |
|----------|------|----------|-----------------|
| 均匀分布 | $\mathrm{U}[a, b]$ | $a < b$ | $\dfrac{1}{b-a}$（$a \leqslant x \leqslant b$） |
| 正态分布 | $\mathrm{N}(a, \sigma^2)$ | $a \in \mathbb{R},\; \sigma > 0$ | $\dfrac{1}{\sqrt{2\pi}\sigma}\exp\!\left\{-\dfrac{(x-a)^2}{2\sigma^2}\right\}$（$x \in \mathbb{R}$） |
| 指数分布 | $\mathrm{Exp}(\lambda)$ | $\lambda > 0$ | $\lambda e^{-\lambda x}$（$x > 0$） |
| 伽马分布 | $\mathrm{Gamma}(r, \lambda)$ | $r > 0,\; \lambda > 0$ | $\dfrac{\lambda^r}{\Gamma(r)} x^{r-1} e^{-\lambda x}$（$x > 0$） |
| 韦布尔分布 | $\mathrm{Weibull}(\mu, \sigma, \alpha)$ | $\sigma > 0,\; \alpha > 0$ | $\dfrac{\alpha}{\sigma}\!\left(\dfrac{x-\mu}{\sigma}\right)^{\alpha-1}\!\exp\!\left\{-\!\left(\dfrac{x-\mu}{\sigma}\right)^\alpha\right\}$<br>（$x > \mu$） |
| 帕雷托分布 | $\mathrm{Pareto}(x_0, \alpha)$ | $x_0 > 0,\; \alpha > 1$ | $(\alpha - 1) x_0^{\alpha-1} x^{-\alpha}$（$x > x_0$） |
| 贝塔分布 | $\mathrm{Beta}(a, b)$ | $a > 0,\; b > 0$ | $\dfrac{1}{\mathrm{B}(a, b)} x^{a-1}(1-x)^{b-1}$（$0 < x < 1$） |
| 柯西分布 | $\mathrm{Cauchy}(\lambda, \mu)$ | $\lambda > 0,\; \mu \in \mathbb{R}$ | $\dfrac{1}{\pi}\cdot\dfrac{\lambda}{\lambda^2 + (x-\mu)^2}$（$x \in \mathbb{R}$） |

其中 $\Gamma(r) = \int_0^{\infty} x^{r-1} e^{-x}\,\mathrm{d}x$ 为 Gamma 函数，$\mathrm{B}(a, b) = \int_0^1 x^{a-1}(1-x)^{b-1}\,\mathrm{d}x = \dfrac{\Gamma(a)\Gamma(b)}{\Gamma(a+b)}$ 为 Beta 函数。

!!! remark math-env unnumbered "注（重点与分布间联系）"
    连续型随机变量中，重点掌握**均匀分布、正态分布、指数分布**。几种分布之间有直接的特例关系：

    - $\mathrm{Gamma}(r, \lambda)$ 中 $r$ 为形状参数、$\lambda$ 为速率参数（$1/\lambda$ 为尺度参数）；$r$ 为正整数时称为埃尔朗（Erlang）分布，$r = 1$ 时退化为指数分布 $\mathrm{Exp}(\lambda)$。
    - $\mathrm{Weibull}(\mu, \sigma, \alpha)$ 在 $\alpha = 1, \mu = 0$ 时退化为 $\mathrm{Exp}(1/\sigma)$。
    - $\mathrm{Beta}(1, 1)$ 即为 $(0, 1)$ 上的均匀分布。
    - $\mathrm{Cauchy}(1, 0)$ 为标准柯西分布，密度为 $\dfrac{1}{\pi(1+x^2)}$。

#### 均匀分布的性质

对 $\xi \sim \mathrm{U}[a, b]$，分布函数在 $a \leqslant x < b$ 上为 $\frac{x - a}{b - a}$（$x < a$ 时为 0，$x \geqslant b$ 时为 1）。对任意子区间 $(c, c + l) \subset [a, b]$，有 $\mathbb{P}(c < \xi < c + l) = \frac{l}{b - a}$，只取决于区间长度而与位置无关。

#### 正态分布的性质与计算

1. **规范性验证**：记 $I = \int_{-\infty}^{\infty} \frac{1}{\sqrt{2\pi}\sigma} e^{-(x-a)^2/(2\sigma^2)}\,\mathrm{d}x$，换元 $t = (x-a)/\sigma$ 后平方转极坐标：

    $$
    \begin{aligned}
    I^2
    &= \frac{1}{2\pi}\int_{-\infty}^{\infty}\int_{-\infty}^{\infty} e^{-(t^2+s^2)/2}\,\mathrm{d}t\,\mathrm{d}s \\
    &= \frac{1}{2\pi}\int_0^{2\pi}\int_0^{\infty} e^{-r^2/2} r\,\mathrm{d}r\,\mathrm{d}\theta = 1 \implies I = 1.
    \end{aligned}
    $$

2. **密度图像特征**：关于 $x = a$ 对称，呈钟型；在 $x = a$ 处取得最大值 $\frac{1}{\sqrt{2\pi}\sigma}$；$a \pm \sigma$ 为两个拐点；$a$ 为位置参数，$\sigma$ 为尺度参数（$\sigma$ 越小越陡峭，取值越集中在 $a$ 附近）。
3. **标准化与对称性**：$\mathrm{N}(0, 1)$ 称为**标准正态分布**，密度与分布函数特记为 $\varphi(x)$ 与 $\Phi(x)$，满足 $\Phi(-x) = 1 - \Phi(x)$（特别地 $\Phi(0) = 0.5$）。若 $\xi \sim \mathrm{N}(a, \sigma^2)$，则 $\eta = \frac{\xi - a}{\sigma} \sim \mathrm{N}(0, 1)$，于是对任意 $x < y$：

    $$
    \mathbb{P}(x < \xi \leqslant y) = \Phi\left(\frac{y - a}{\sigma}\right) - \Phi\left(\frac{x - a}{\sigma}\right).
    $$

4. **$3\sigma$ 原则**：对 $\xi \sim \mathrm{N}(a, \sigma^2)$，有 $\mathbb{P}(|\xi - a| < \sigma) \approx 0.6827$，$\mathbb{P}(|\xi - a| < 2\sigma) \approx 0.9545$，$\mathbb{P}(|\xi - a| < 3\sigma) \approx 0.9973$，取值落在 $(a - 3\sigma, a + 3\sigma)$ 之外的概率极小。
5. **标准正态尾部估计**：对 $\xi \sim \mathrm{N}(0, 1)$ 及任意 $x > 0$，反复分部积分可得夹逼不等式

    $$
    \left(\frac{1}{x} - \frac{1}{x^3}\right) e^{-x^2/2} \leqslant \int_x^{\infty} e^{-u^2/2}\,\mathrm{d}u \leqslant \frac{1}{x} e^{-x^2/2},
    $$

    从而当 $x \to \infty$ 时有渐近等价 $\mathbb{P}(|\xi| \geqslant x) \sim \sqrt{\dfrac{2}{\pi}}\dfrac{1}{x} e^{-x^2/2}$。

#### 指数分布的无记忆性

对 $\xi \sim \mathrm{Exp}(\lambda)$，分布函数在 $x > 0$ 时为 $1 - e^{-\lambda x}$（$x \leqslant 0$ 时为 0）。对任意 $s > 0, t > 0$，

$$
\mathbb{P}(\xi > s + t \mid \xi > s) = \frac{e^{-\lambda(s+t)}}{e^{-\lambda s}} = e^{-\lambda t} = \mathbb{P}(\xi > t).
$$

这就是指数分布的**无记忆性**：若把 $\xi$ 视为元件寿命，已知已工作 $s$ 时刻未损坏，其剩余寿命分布与全新时完全相同。它同样在连续型分布中具有唯一性：

!!! theorem math-env numbered "定理 2.5（指数分布的无记忆性刻画）"
    指数分布是唯一具有无记忆性 $\mathbb{P}(\xi > s + t \mid \xi > s) = \mathbb{P}(\xi > t)$（$\forall s, t > 0$）的连续型分布。

*证明*：记 $G(x) = \mathbb{P}(\xi > x)$，由无记忆性得 $G(s + t) = G(s)G(t)$（$s, t > 0$）。因 $G(x)$ 单调，由柯西函数方程引理（满足 $f(x+y)=f(x)f(y)$ 的连续或单调函数必为 $f(x) = a^x$）得 $G(x) = a^x$（$x > 0$）。因 $G$ 是概率且非退化，必有 $0 < a < 1$，记 $a = e^{-\lambda}$（$\lambda > 0$），则 $x > 0$ 时 $F(x) = 1 - e^{-\lambda x}$；再由单调不减与右连续性知 $x \leqslant 0$ 时 $F(x) \leqslant F(0) = \lim_{x \to 0^+} F(x) = 0$，故 $\xi \sim \mathrm{Exp}(\lambda)$。

---

## 随机向量

若随机变量 $\xi_1, \xi_2, \dots, \xi_n$ 定义在同一概率空间 $(\Omega, \mathscr{F}, \mathbb{P})$ 上，则称 $\boldsymbol{\xi} = (\xi_1, \xi_2, \dots, \xi_n)$ 为 **$n$ 维随机向量（$n$-dimensional random vector）**。以下以二维 $(\xi, \eta)$ 为主展开，均可自然推广至 $n$ 维。

### 离散型随机向量

若二维随机向量 $(\xi, \eta)$ 只取有限或可列组值 $(x_i, y_j)$（$i = 1, \dots, m$；$j = 1, \dots, n$；$m, n \leqslant \infty$），称

$$
\mathbb{P}(\xi = x_i, \eta = y_j) = p_{ij}
$$

为 $(\xi, \eta)$ 的**联合分布列**，满足非负性 $p_{ij} \geqslant 0$ 与规范性 $\sum_{i=1}^m \sum_{j=1}^n p_{ij} = 1$。对任意二维 Borel 集 $B^2$，$\mathbb{P}((\xi, \eta) \in B^2) = \sum_{(x_i, y_j) \in B^2} p_{ij}$。

分量 $\xi$ 与 $\eta$ 各自的分布列称为**边际（边缘）分布列（marginal distribution sequence）**，分别通过对另一指标求和得到：

$$
\mathbb{P}(\xi = x_i) = \sum_{j=1}^n p_{ij} =: p_{i\cdot}, \qquad \mathbb{P}(\eta = y_j) = \sum_{i=1}^m p_{ij} =: p_{\cdot j}.
$$

!!! remark math-env unnumbered "注"
    联合分布列可以唯一确定边际分布列，但反过来仅凭边际分布列无法确定联合分布列，因为联合分布还包含分量之间的相依关系。

### 联合分布函数

!!! definition math-env numbered "定义 2.5（联合分布函数）"
    对任意 $(x_1, \dots, x_n) \in \mathbb{R}^n$，称 $n$ 元函数

    $$
    F(x_1, x_2, \dots, x_n) = \mathbb{P}(\xi_1 \leqslant x_1, \xi_2 \leqslant x_2, \dots, \xi_n \leqslant x_n)
    $$

    为 $n$ 维随机向量 $\boldsymbol{\xi} = (\xi_1, \dots, \xi_n)$ 的**联合分布函数（joint distribution function）**。

在二维情形 $F(x, y) = \mathbb{P}(\xi \leqslant x, \eta \leqslant y)$ 中，对半开半闭矩形 $I = (a_1, b_1] \times (a_2, b_2]$，有

$$
\mathbb{P}\big((\xi, \eta) \in I\big) = F(b_1, b_2) - F(a_1, b_2) - F(b_1, a_2) + F(a_1, a_2).
$$

二维联合分布函数满足四条基本性质：

1. 关于每个变元单调不减；
2. 极限性质：$F(x, -\infty) = 0$，$F(-\infty, y) = 0$，$F(\infty, \infty) = \lim_{\min\{x,y\}\to\infty} F(x, y) = 1$；
3. 关于每个变元右连续；
4. 二元单调不减性（二次增量非负）：对任意 $a_1 < b_1, a_2 < b_2$，

    $$
    \Delta^2_{(\boldsymbol{a}, \boldsymbol{b}]} F := F(b_1, b_2) - F(b_1, a_2) - F(a_1, b_2) + F(a_1, a_2) \geqslant 0.
    $$

由概率测度的下连续性，可从联合分布函数直接取极限得到**边际分布函数**：

$$
F_\xi(x) = \mathbb{P}(\xi \leqslant x, \eta < \infty) = F(x, \infty), \qquad F_\eta(y) = \mathbb{P}(\xi < \infty, \eta \leqslant y) = F(\infty, y).
$$

### 连续型随机向量

!!! definition math-env numbered "定义 2.6（连续型随机向量与联合密度函数）"
    若存在 $n$ 元非负可积函数 $p(x_1, \dots, x_n)$ 使联合分布函数满足

    $$
    F(x_1, \dots, x_n) = \int_{-\infty}^{x_1}\cdots\int_{-\infty}^{x_n} p(y_1, \dots, y_n)\,\mathrm{d}y_1\cdots\mathrm{d}y_n,
    $$

    则称 $\boldsymbol{\xi}$ 为 **$n$ 维连续型随机向量**，$p(x_1, \dots, x_n)$ 为其**联合概率密度函数（joint PDF）**。

联合密度函数满足非负性 $p \geqslant 0$ 与规范性 $\int_{\mathbb{R}^n} p(\boldsymbol{x})\,\mathrm{d}\boldsymbol{x} = 1$，并且有：

- 联合分布函数关于每个变元连续，除去零测集外有 $\dfrac{\partial^n F}{\partial x_1 \cdots \partial x_n} = p(x_1, \dots, x_n)$；
- 对任一 $n$ 维 Borel 集 $B^n$，$\mathbb{P}(\boldsymbol{\xi} \in B^n) = \int_{B^n} p(\boldsymbol{x})\,\mathrm{d}\boldsymbol{x}$（零测集上概率为 0）；
- 借助 **Fubini 定理**（非负函数或绝对可积函数的重积分可化为任意次序的累次积分），二维连续型随机向量的**边际密度函数**通过对另一变元积分得到：

    $$
    p_\xi(x) = \int_{-\infty}^{\infty} p(x, y)\,\mathrm{d}y, \qquad p_\eta(y) = \int_{-\infty}^{\infty} p(x, y)\,\mathrm{d}x.
    $$

### 两个重要的连续型随机向量

#### 1. $n$ 维均匀分布

设 $G \subset \mathbb{R}^n$ 为具有有限正测度 $S_G$ 的 Borel 集。若联合密度函数在 $G$ 上恒为 $1/S_G$、在 $G$ 外为 $0$，则称 $\boldsymbol{\xi}$ 服从 $G$ 上的 **$n$ 维均匀分布**。

#### 2. $n$ 维正态分布

设 $\boldsymbol{\Sigma} = (\sigma_{ij})$ 为 $n$ 阶实对称正定矩阵，$\boldsymbol{a} = (a_1, \dots, a_n)' \in \mathbb{R}^n$，$\boldsymbol{x} = (x_1, \dots, x_n)'$。若联合密度函数为

$$
p(\boldsymbol{x}) = \frac{1}{(2\pi)^{n/2} |\boldsymbol{\Sigma}|^{1/2}} \exp\left\{-\frac{1}{2}(\boldsymbol{x} - \boldsymbol{a})'\boldsymbol{\Sigma}^{-1}(\boldsymbol{x} - \boldsymbol{a})\right\}, \qquad \boldsymbol{x} \in \mathbb{R}^n,
$$

则称 $\boldsymbol{\xi}$ 服从参数为 $\boldsymbol{a}, \boldsymbol{\Sigma}$ 的 **$n$ 维正态分布**，记作 $\boldsymbol{\xi} \sim \mathrm{N}(\boldsymbol{a}, \boldsymbol{\Sigma})$。

- **规范性验证**：因 $\boldsymbol{\Sigma}$ 对称正定，存在对称正定阵 $\boldsymbol{L}$ 使 $\boldsymbol{\Sigma} = \boldsymbol{L}\boldsymbol{L}$ 且 $|\boldsymbol{L}| = |\boldsymbol{\Sigma}|^{1/2}$。作变换 $\boldsymbol{y} = \boldsymbol{L}^{-1}(\boldsymbol{x} - \boldsymbol{a})$，积分直接化为 $n$ 个一维标准正态密度积分的乘积，故积分为 $1$。
- **$n$ 维标准正态分布**：$\boldsymbol{a} = \boldsymbol{0}, \boldsymbol{\Sigma} = \boldsymbol{I}_n$ 时，$p(\boldsymbol{x}) = \prod_{i=1}^n \frac{1}{\sqrt{2\pi}} e^{-x_i^2/2}$。
- **二维正态分布**：取 $\boldsymbol{a} = (a, b)'$ 与 $\boldsymbol{\Sigma} = \begin{pmatrix}\sigma_1^2 & r\sigma_1\sigma_2 \\ r\sigma_1\sigma_2 & \sigma_2^2\end{pmatrix}$（$\sigma_1, \sigma_2 > 0,\; |r| < 1$），记作 $(\xi, \eta) \sim \mathrm{N}(a, b, \sigma_1^2, \sigma_2^2, r)$，密度展开为

    $$
    \begin{aligned}
    p(x, y)
    &= \frac{1}{2\pi\sigma_1\sigma_2\sqrt{1 - r^2}} \\
    &\quad \cdot \exp\left\{-\frac{1}{2(1 - r^2)}\left[\frac{(x-a)^2}{\sigma_1^2} - \frac{2r(x-a)(y-b)}{\sigma_1\sigma_2} + \frac{(y-b)^2}{\sigma_2^2}\right]\right\}.
    \end{aligned}
    $$

    对其配方拆解积分可得边际分布为 $\xi \sim \mathrm{N}(a, \sigma_1^2)$、$\eta \sim \mathrm{N}(b, \sigma_2^2)$，且与参数 $r$ 无关。但反过来，**两个边际分布都是正态分布，并不能保证联合分布是二维正态分布**。

---

## 随机变量的独立性

!!! definition math-env numbered "定义 2.7（随机变量的独立性）"
    1. **两个随机变量独立**：设 $\xi, \eta$ 定义在同一概率空间上。若对任意 $(x, y) \in \mathbb{R}^2$ 均有

        $$
        \mathbb{P}(\xi \leqslant x, \eta \leqslant y) = \mathbb{P}(\xi \leqslant x)\,\mathbb{P}(\eta \leqslant y), \qquad \text{即 } F(x, y) = F_\xi(x) F_\eta(y),
        $$

        则称 $\xi$ 与 $\eta$ **相互独立（independent）**；否则称它们**相依（dependent）**。
    2. **$n$ 个随机变量独立**：若联合分布函数等于各边际分布函数的乘积 $F(x_1, \dots, x_n) = \prod_{i=1}^n F_i(x_i)$（$\forall \boldsymbol{x} \in \mathbb{R}^n$），则称 $\xi_1, \dots, \xi_n$ 相互独立。
    3. **可列个随机变量独立**：若其中任意有限个随机变量都相互独立，则称该可列随机变量族相互独立。

离散型与连续型情形下，独立性有更便于直接检验的等价形式：

- **离散型**：$\xi, \eta$ 相互独立 $\iff$ 对一切 $i, j$ 有 $p_{ij} = p_{i\cdot} p_{\cdot j}$。
  *证*：由 $p_{ij} = p_{i\cdot} p_{\cdot j}$ 对 $x_i \leqslant x, y_j \leqslant y$ 求和立得 $F(x, y) = F_\xi(x) F_\eta(y)$；反之，将取值排序后利用矩形差分公式 $p_{ij} = \Delta^2 F$ 因式分解即可推回 $p_{ij} = p_{i\cdot} p_{\cdot j}$。
- **连续型**：$\xi, \eta$ 相互独立 $\iff p(x, y) = p_\xi(x) p_\eta(y)\;\mathrm{a.e.}$
  *证*：$F(x, y) = F_\xi(x) F_\eta(y) \iff \int_{-\infty}^x\int_{-\infty}^y p(u, v)\,\mathrm{d}u\,\mathrm{d}v = \int_{-\infty}^x\int_{-\infty}^y p_\xi(u) p_\eta(v)\,\mathrm{d}u\,\mathrm{d}v$ 对所有 $(x, y) \in \mathbb{R}^2$ 成立，由密度几乎处处唯一性即等价于 $p(x, y) = p_\xi(x) p_\eta(y)\;\mathrm{a.e.}$

关于随机变量的独立性，有几条重要推论与理论刻画：

- **联合与边际互定**：当两个随机变量相互独立时，联合分布与边际分布可以互相唯一确定。
- **二维正态的独立判别**：若 $(\xi, \eta) \sim \mathrm{N}(a, b, \sigma_1^2, \sigma_2^2, r)$，则 $\xi, \eta$ 相互独立 $\iff r = 0$。
- **退化分布的独立性**：只取常数的退化分布随机变量与任意随机变量都相互独立。
- **子集继承性**：若 $\xi_1, \dots, \xi_n$ 相互独立，则其中任意 $r$（$2 \leqslant r \leqslant n$）个也相互独立（将定义中其余 $n - r$ 个变元令趋于 $+\infty$ 即证）。
- **Borel 集等价刻画**：$\xi_1, \dots, \xi_n$ 相互独立 $\iff$ 对任意一维 Borel 集 $B_1, \dots, B_n$，有 $\mathbb{P}(\xi_1 \in B_1, \dots, \xi_n \in B_n) = \prod_{i=1}^n \mathbb{P}(\xi_i \in B_i)$。类似地，$n$ 维随机向量 $\boldsymbol{\xi}$ 与 $m$ 维随机向量 $\boldsymbol{\eta}$ 相互独立，当且仅当对任意 $A^n \in \mathscr{B}^n, B^m \in \mathscr{B}^m$ 有 $\mathbb{P}(\boldsymbol{\xi} \in A^n, \boldsymbol{\eta} \in B^m) = \mathbb{P}(\boldsymbol{\xi} \in A^n)\,\mathbb{P}(\boldsymbol{\eta} \in B^m)$。

---

## 条件分布

### 离散型的条件分布

设 $(\xi, \eta)$ 为二维离散型随机向量，分布列为 $p_{ij}$。在已知 $\xi = x_i$（且 $p_{i\cdot} = \mathbb{P}(\xi = x_i) > 0$）的条件下，定义 $\eta$ 的**条件分布列**与**条件分布函数**为

$$
\begin{aligned}
p_{\eta\mid\xi}(y_j \mid x_i) &:= \mathbb{P}(\eta = y_j \mid \xi = x_i) = \frac{p_{ij}}{p_{i\cdot}}, \\
F_{\eta\mid\xi}(y \mid x_i) &:= \sum_{y_j \leqslant y} p_{\eta\mid\xi}(y_j \mid x_i).
\end{aligned}
$$

对称地可定义 $p_{\xi\mid\eta}(x_i \mid y_j) = p_{ij} / p_{\cdot j}$。由此可得离散情形的乘法公式与贝叶斯公式：

$$
\begin{aligned}
p_{ij} &= p_{i\cdot}\, p_{\eta\mid\xi}(y_j \mid x_i) = p_{\cdot j}\, p_{\xi\mid\eta}(x_i \mid y_j), \\
p_{\eta\mid\xi}(y_j \mid x_i) &= \frac{p_{\cdot j}\, p_{\xi\mid\eta}(x_i \mid y_j)}{\sum_{k=1}^n p_{\cdot k}\, p_{\xi\mid\eta}(x_i \mid y_k)}.
\end{aligned}
$$

### 连续型的条件分布

对二维连续型随机向量 $(\xi, \eta)$，因 $\mathbb{P}(\xi = x) = 0$，不能直接套用事件条件概率定义，而是通过小区间极限引入：当 $p_\xi(x) > 0$ 时，

$$
\begin{aligned}
F_{\eta\mid\xi}(y \mid x)
&:= \lim_{\Delta x \to 0} \mathbb{P}(\eta \leqslant y \mid x < \xi \leqslant x + \Delta x) \\
&= \frac{\partial F(x, y)/\partial x}{F'_\xi(x)} = \int_{-\infty}^y \frac{p(x, v)}{p_\xi(x)}\,\mathrm{d}v.
\end{aligned}
$$

!!! definition math-env numbered "定义 2.8（连续型条件密度与条件分布函数）"
    设 $(\xi, \eta)$ 有联合密度 $p(x, y)$，$\xi$ 有边际密度 $p_\xi(x)$。在满足 $p_\xi(x) > 0$ 的点 $x$ 处，称

    $$
    p_{\eta\mid\xi}(y \mid x) := \frac{p(x, y)}{p_\xi(x)}, \qquad F_{\eta\mid\xi}(y \mid x) := \int_{-\infty}^y p_{\eta\mid\xi}(v \mid x)\,\mathrm{d}v \qquad (y \in \mathbb{R})
    $$

    分别为在 $\xi = x$ 条件下 $\eta$ 的**条件密度函数**与**条件分布函数**（在 $p_\xi(x) = 0$ 处通常约定条件密度为 $0$）。

类似地可定义 $p_{\xi\mid\eta}(x \mid y) = p(x, y) / p_\eta(y)$，并有连续情形的乘法公式与贝叶斯公式：

$$
\begin{aligned}
p(x, y) &= p_\xi(x)\, p_{\eta\mid\xi}(y \mid x) = p_\eta(y)\, p_{\xi\mid\eta}(x \mid y), \\
p_{\eta\mid\xi}(y \mid x) &= \frac{p_\eta(y)\, p_{\xi\mid\eta}(x \mid y)}{\int_{-\infty}^{\infty} p_\eta(v)\, p_{\xi\mid\eta}(x \mid v)\,\mathrm{d}v}.
\end{aligned}
$$

特别地，对二维正态分布 $(\xi, \eta) \sim \mathrm{N}(a, b, \sigma_1^2, \sigma_2^2, r)$，其条件分布仍为正态分布：

$$
\eta \big|_{\xi = x} \sim \mathrm{N}\!\left(b + \frac{r\sigma_2}{\sigma_1}(x - a),\; \sigma_2^2(1 - r^2)\right).
$$

多维推广：设 $\boldsymbol{X} \in \mathbb{R}^m$、$\boldsymbol{Y} \in \mathbb{R}^n$ 具有联合密度 $p(\boldsymbol{x}, \boldsymbol{y})$，边际密度 $p_{\boldsymbol{Y}}(\boldsymbol{y}) = \int_{\mathbb{R}^m} p(\boldsymbol{x}, \boldsymbol{y})\,\mathrm{d}\boldsymbol{x} > 0$，则在 $\boldsymbol{Y} = \boldsymbol{y}$ 条件下 $\boldsymbol{X}$ 的条件密度为 $p_{\boldsymbol{X}\mid\boldsymbol{Y}}(\boldsymbol{x} \mid \boldsymbol{y}) = p(\boldsymbol{x}, \boldsymbol{y}) / p_{\boldsymbol{Y}}(\boldsymbol{y})$。

### 一般情形与连续版本全概率公式

对一般二维随机向量 $(\xi, \eta)$（包含离散与连续混合情形），若对给定 $x \in \mathbb{R}$ 极限

$$
F_{\eta\mid\xi}(y \mid x) := \lim_{\varepsilon \to 0^+} \mathbb{P}(\eta \leqslant y \mid x < \xi \leqslant x + \varepsilon)
$$

对任意 $y \in \mathbb{R}$ 存在，则称其为在 $\xi = x$ 条件下 $\eta$ 的条件分布函数；若它可写成求和或积分形式，则相应得到条件分布列或条件密度函数。

更一般地，设 $X$ 为随机变量（值域 $D$），$A$ 为随机事件。令

$$
g(x) = \mathbb{P}(A \mid X = x) := \lim_{\varepsilon \to 0^+} \frac{\mathbb{P}(A,\, x < X \leqslant x + \varepsilon)}{\mathbb{P}(x < X \leqslant x + \varepsilon)}, \qquad x \in D,
$$

则称随机变量 $g(X)$ 为事件 $A$ 关于随机变量 $X$ 的条件概率，记作 $\mathbb{P}(A \mid X)$。据此得到连续版本的全概率公式：当 $X$ 为连续型且密度为 $p_X(x)$ 时，

$$
\mathbb{P}(A) = \int_{-\infty}^{\infty} \mathbb{P}(A \mid X = x)\, p_X(x)\,\mathrm{d}x.
$$

---

## 随机变量的函数及其分布

### Borel 函数

若一元实函数 $f(x)$ 对任意一维 Borel 集 $B \in \mathscr{B}$ 都满足原像 $f^{-1}(B) = \{x : f(x) \in B\} \in \mathscr{B}$，则称 $f$ 为**一元 Borel 函数**（类似可定义 $n$ 元 Borel 函数）。一切连续函数、分段连续函数、阶梯函数、单调函数以及它们经有限次四则运算、复合、取确界与取极限所得的函数均为 Borel 函数。若 $f$ 为 Borel 函数且 $\xi$ 为随机变量，则 $\eta = f(\xi)$ 仍是随机变量。

### 离散型随机变量的函数与离散卷积

对离散型随机变量 $\xi$，求 $\eta = f(\xi)$ 的分布列只需列出 $f(x_i)$ 的所有不同取值，并将对应同一取值的概率相加合并。

特别地，若 $(\xi, \eta)$ 为二维非负整数值离散随机向量，则 $\zeta = \xi + \eta$ 的分布列为 $\mathbb{P}(\zeta = r) = \sum_{k=0}^r \mathbb{P}(\xi = k, \eta = r - k)$。当 $\xi$ 与 $\eta$ **相互独立**时，有**离散卷积公式（discrete convolution formula）**：

$$
\mathbb{P}(\xi + \eta = r) = \sum_{k=0}^r \mathbb{P}(\xi = k)\,\mathbb{P}(\eta = r - k).
$$

由离散卷积公式可直接推出两种重要分布的**再生性（可加性）**：

- 若 $\xi \sim \mathrm{B}(n_1, p)$、$\eta \sim \mathrm{B}(n_2, p)$ 且相互独立，则 $\xi + \eta \sim \mathrm{B}(n_1 + n_2, p)$；
- 若 $\xi \sim \mathrm{P}(\lambda_1)$、$\eta \sim \mathrm{P}(\lambda_2)$ 且相互独立，则 $\xi + \eta \sim \mathrm{P}(\lambda_1 + \lambda_2)$。

### 一维连续型随机变量的函数

一般地，若 $\xi$ 具有密度 $p(x)$，则 $\eta = f(\xi)$ 的分布函数为 $G(y) = \int_{\{x : f(x) \leqslant y\}} p(x)\,\mathrm{d}x$。在光滑可逆变换下可直接写出 $\eta$ 的密度函数：

!!! theorem math-env numbered "定理 2.6（一维光滑可逆变换公式）"
    设 $\xi$ 为连续型随机变量，密度为 $p(x)$；$y = f(x)$ 严格单调，且反函数 $f^{-1}(y)$ 在其定义域（即 $f$ 的值域）内具有连续导函数。则 $\eta = f(\xi)$ 仍是连续型随机变量，密度函数为

    $$
    g(y) = \begin{cases}
    p\big(f^{-1}(y)\big)\,\big|\big(f^{-1}(y)\big)'\big|, & y \in f \text{ 的值域}, \\
    0, & \text{其他}.
    \end{cases}
    $$

*证明（严格单调递增情形）*：设 $f$ 的值域为 $(A, B)$。$y \leqslant A$ 时 $G(y) = 0$；$A < y < B$ 时，作换元 $x = f^{-1}(u)$ 得

$$
\begin{aligned}
G(y) &= \mathbb{P}\big(\xi \leqslant f^{-1}(y)\big) = \int_{-\infty}^{f^{-1}(y)} p(x)\,\mathrm{d}x \\
&= \int_A^y p\big(f^{-1}(u)\big)\big(f^{-1}(u)\big)'\,\mathrm{d}u = \int_{-\infty}^y g(u)\,\mathrm{d}u;
\end{aligned}
$$

$y \geqslant B$ 时同理有 $G(y) = 1 = \int_{-\infty}^y g(u)\,\mathrm{d}u$，故 $g(y)$ 为 $\eta$ 的密度函数。严格递减情形类似。

**分段光滑可逆变换推论**：若 $y = f(x)$ 在互不重叠的区间 $I_1, I_2, \dots$ 上逐段严格单调，各段反函数 $h_i(y)$ 在定义域内均有连续导函数，则 $\eta = f(\xi)$ 的密度函数为各段贡献之和：

$$
g(y) = \sum_i g_i(y), \qquad g_i(y) = \begin{cases}
p\big(h_i(y)\big)\,|h'_i(y)|, & y \in h_i \text{ 的定义域}, \\
0, & \text{其他}.
\end{cases}
$$

应用上述结论可得几个重要结果：

- **正态分布的线性变换**：若 $\xi \sim \mathrm{N}(a, \sigma^2)$，则对任意 $k \neq 0$，有 $k\xi + b \sim \mathrm{N}(ka + b, k^2\sigma^2)$。
- **概率积分变换**：若 $\xi$ 具有**连续的**分布函数 $F(x)$，则 $\theta = F(\xi) \sim \mathrm{U}[0, 1]$（与 $\xi$ 的具体分布无关）。
- **逆变换与存在性构造**：设 $F(x)$ 满足分布函数的三条性质，定义其广义反函数 $F^{-1}(y) = \sup\{x : F(x) < y\}$，则有等价关系 $F(x) \geqslant y \iff x \geqslant F^{-1}(y)$。若 $\theta \sim \mathrm{U}[0, 1]$，则 $\xi = F^{-1}(\theta)$ 的分布函数恰好为 $F(x)$。这既证明了定理 2.4 的充分性，也给出了用 $\mathrm{U}[0, 1]$ 随机数生成任意分布随机数的基本方法。

### 连续型随机向量的函数与变换

设连续型随机向量 $(\xi_1, \dots, \xi_n)$ 的联合密度为 $p(x_1, \dots, x_n)$。对单个函数 $\eta = f(\xi_1, \dots, \xi_n)$，一般有 $F_\eta(y) = \int_{\{f(\boldsymbol{x}) \leqslant y\}} p(\boldsymbol{x})\,\mathrm{d}\boldsymbol{x}$。几种常见情形的显式公式如下：

1. **和的分布与连续卷积公式**：对 $\zeta = \xi + \eta$，联合密度为 $p(x, y)$，则

    $$
    p_\zeta(z) = \int_{-\infty}^{\infty} p(x, z - x)\,\mathrm{d}x = \int_{-\infty}^{\infty} p(z - y, y)\,\mathrm{d}y, \qquad z \in \mathbb{R}.
    $$

    若 $\xi$ 与 $\eta$ **相互独立**，则化为**连续卷积公式（continuous convolution formula）**：

    $$
    p_\zeta(z) = \int_{-\infty}^{\infty} p_\xi(x)\, p_\eta(z - x)\,\mathrm{d}x = \int_{-\infty}^{\infty} p_\xi(z - y)\, p_\eta(y)\,\mathrm{d}y.
    $$

    由此可得**正态分布的再生性（可加性）**：若 $\xi_i \sim \mathrm{N}(a_i, \sigma_i^2)$（$i = 1, \dots, n$）相互独立，则 $\sum_{i=1}^n \xi_i \sim \mathrm{N}\!\left(\sum_{i=1}^n a_i,\; \sum_{i=1}^n \sigma_i^2\right)$。

2. **商的分布**：对 $\zeta = \xi / \eta$，

    $$
    p_\zeta(z) = \int_{-\infty}^{\infty} p(zy, y)\,|y|\,\mathrm{d}y, \qquad z \in \mathbb{R}.
    $$

    当 $\xi, \eta$ 相互独立时，$p_\zeta(z) = \int_{-\infty}^{\infty} p_\xi(zy)\, p_\eta(y)\,|y|\,\mathrm{d}y$。

3. **次序统计量（order statistic）**：设 $\xi_1, \dots, \xi_n$ 独立同分布，共同分布函数为 $F(x)$。将其取值从小到大排列得 $\xi_1^* \leqslant \xi_2^* \leqslant \cdots \leqslant \xi_n^*$，其中 $\xi_1^* = \min\{\xi_1, \dots, \xi_n\}$，$\xi_n^* = \max\{\xi_1, \dots, \xi_n\}$。它们的分布函数分别为

    $$
    \mathbb{P}(\xi_n^* \leqslant x) = [F(x)]^n, \qquad \mathbb{P}(\xi_1^* \leqslant x) = 1 - [1 - F(x)]^n,
    $$

    且 $(\xi_1^*, \xi_n^*)$ 的联合分布函数为

    $$
    F(x, y) = \mathbb{P}(\xi_1^* \leqslant x, \xi_n^* \leqslant y) = \begin{cases}
    [F(y)]^n - [F(y) - F(x)]^n, & x < y, \\
    [F(y)]^n, & x \geqslant y.
    \end{cases}
    $$

对于多维随机向量的光滑可逆变换，有与一维平行的 Jacobi 变换定理：

!!! theorem math-env numbered "定理 2.7（多维光滑可逆变换公式）"
    设 $(\xi_1, \dots, \xi_n)$ 为连续型随机向量，联合密度为 $p(x_1, \dots, x_n)$；变换 $y_j = f_j(x_1, \dots, x_n)$（$j = 1, \dots, n$）存在唯一反函数组 $x_j = x_j(y_1, \dots, y_n)$，在其定义域内具有连续偏导数，且 Jacobi 行列式

    $$
    J = \frac{\partial(x_1, \dots, x_n)}{\partial(y_1, \dots, y_n)} = \det\left(\frac{\partial x_i}{\partial y_j}\right)_{n \times n} \neq 0.
    $$

    则 $(\eta_1, \dots, \eta_n)$ 为连续型随机向量，其联合密度函数为

    $$
    g(y_1, \dots, y_n) = \begin{cases}
    p\big(x_1(\boldsymbol{y}), \dots, x_n(\boldsymbol{y})\big)\cdot |J|, & \boldsymbol{y} \in (f_1, \dots, f_n) \text{ 的值域}, \\
    0, & \text{其他}.
    \end{cases}
    $$

!!! remark math-env unnumbered "注（常用应用与推论）"
    - 应用定理 2.7 需确认三个条件：原向量连续、变换可逆且 $J \neq 0$、反函数偏导连续；也可推广至分区域光滑可逆变换（各区域密度相加）。
    - 求随机向量单个函数的分布时，常可人为补充若干辅助函数凑成可逆变换，先求联合密度再积分求边际密度。
    - **多元正态的线性变换**：若 $\boldsymbol{\xi} \sim \mathrm{N}(\boldsymbol{\mu}, \boldsymbol{\Sigma})$，$\boldsymbol{C}$ 为 $n \times n$ 可逆常数矩阵，则 $\boldsymbol{\eta} = \boldsymbol{a} + \boldsymbol{C}\boldsymbol{\xi} \sim \mathrm{N}(\boldsymbol{a} + \boldsymbol{C}\boldsymbol{\mu},\; \boldsymbol{C}\boldsymbol{\Sigma}\boldsymbol{C}')$。

关于独立随机变量的函数，有如下一般性保持定理：

!!! theorem math-env numbered "定理 2.8（独立随机变量的分组函数仍独立）"
    设 $X_1, X_2, \dots, X_n$ 相互独立，$1 \leqslant n_1 < n_2 < \cdots < n_k = n$，$f_1, f_2, \dots, f_k$ 分别为对应维数的 Borel 函数，则

    $$
    f_1(X_1, \dots, X_{n_1}),\; f_2(X_{n_1+1}, \dots, X_{n_2}),\; \dots,\; f_k(X_{n_{k-1}+1}, \dots, X_{n_k})
    $$

    相互独立。

### 数理统计中的三个重要分布

先给出 Gamma 分布对第一参数的可加性，它是构造 $\chi^2$ 分布的直接桥梁。

!!! lemma math-env numbered "引理 2.1（Gamma 分布的可加性）"
    若 $\xi_1 \sim \mathrm{Gamma}(r_1, \lambda)$、$\xi_2 \sim \mathrm{Gamma}(r_2, \lambda)$ 且相互独立，则 $\xi_1 + \xi_2 \sim \mathrm{Gamma}(r_1 + r_2, \lambda)$。

*证明*：对 $z > 0$，由连续卷积公式并作换元 $x = zt$：

$$
\begin{aligned}
p_{\xi_1+\xi_2}(z)
&= \frac{\lambda^{r_1+r_2}}{\Gamma(r_1)\Gamma(r_2)} e^{-\lambda z} \int_0^z x^{r_1-1}(z-x)^{r_2-1}\,\mathrm{d}x \\
&= \frac{\lambda^{r_1+r_2}}{\Gamma(r_1)\Gamma(r_2)} z^{r_1+r_2-1} e^{-\lambda z}\,\mathrm{B}(r_1, r_2) \\
&= \frac{\lambda^{r_1+r_2}}{\Gamma(r_1 + r_2)} z^{r_1+r_2-1} e^{-\lambda z},
\end{aligned}
$$

$z \leqslant 0$ 时密度为 $0$，即得证。

#### 1. $\chi^2$ 分布

!!! definition math-env numbered "定义 2.9（$\chi^2$ 分布）"
    称 $\mathrm{Gamma}(n/2, 1/2)$（$n$ 为正整数）为自由度（degree of freedom）为 $n$ 的 **$\chi^2(n)$ 分布**，其密度函数为

    $$
    p(x) = \begin{cases}
    \dfrac{(1/2)^{n/2}}{\Gamma(n/2)} x^{n/2 - 1} e^{-x/2}, & x > 0, \\
    0, & x \leqslant 0.
    \end{cases}
    $$

!!! theorem math-env numbered "定理 2.9（$\chi^2$ 分布的性质）"
    1. **可加性**：若 $\xi_1 \sim \chi^2(n_1)$、$\xi_2 \sim \chi^2(n_2)$ 且相互独立，则 $\xi_1 + \xi_2 \sim \chi^2(n_1 + n_2)$。
    2. **标准正态平方和**：若 $\xi_1, \dots, \xi_n$ 独立同分布且均服从 $\mathrm{N}(0, 1)$，则

        $$
        \eta = \xi_1^2 + \xi_2^2 + \cdots + \xi_n^2 \sim \chi^2(n).
        $$

*证明*：性质 1 直接由引理 2.1 得到。对性质 2，由分段光滑可逆变换知 $\xi_i^2$ 的密度在 $x > 0$ 上为 $\frac{1}{\sqrt{2\pi x}} e^{-x/2}$；因 $\Gamma(1/2) = \sqrt{\pi}$，故 $\xi_i^2 \sim \chi^2(1)$，再结合定理 2.8 与性质 1 即得 $\sum_{i=1}^n \xi_i^2 \sim \chi^2(n)$。

#### 2. $t$ 分布

!!! definition math-env numbered "定义 2.10（$t$ 分布）"
    若 $\xi \sim \mathrm{N}(0, 1)$、$\eta \sim \chi^2(n)$ 且相互独立，则称随机变量 $T = \dfrac{\xi}{\sqrt{\eta / n}}$ 服从自由度为 $n$ 的 **$t(n)$ 分布**，记作 $T \sim t(n)$，其密度函数为

    $$
    p(x) = \frac{\Gamma\big((n+1)/2\big)}{\sqrt{n\pi}\,\Gamma(n/2)}\left(1 + \frac{x^2}{n}\right)^{-(n+1)/2}, \qquad x \in \mathbb{R}.
    $$

利用 Stirling 渐近式 $\Gamma(x) \sim \sqrt{2\pi} e^{-x} x^{x - 1/2}$（$x \to \infty$），可以证明当自由度 $n \to \infty$ 时，$t(n)$ 分布的密度函数逐点收敛于标准正态密度 $\frac{1}{\sqrt{2\pi}} e^{-x^2/2}$。

#### 3. $F$ 分布

!!! definition math-env numbered "定义 2.11（$F$ 分布）"
    若 $\xi \sim \chi^2(m)$、$\eta \sim \chi^2(n)$ 且相互独立，则称随机变量 $F = \dfrac{\xi / m}{\eta / n}$ 服从第一自由度为 $m$、第二自由度为 $n$ 的 **$F(m, n)$ 分布**，记作 $F \sim F(m, n)$，其密度函数为

    $$
    p(x) = \begin{cases}
    \dfrac{\Gamma\big((m+n)/2\big)}{\Gamma(m/2)\Gamma(n/2)}\, m^{m/2} n^{n/2} \dfrac{x^{m/2 - 1}}{(mx + n)^{(m+n)/2}}, & x > 0, \\
    0, & x \leqslant 0.
    \end{cases}
    $$

!!! theorem math-env numbered "定理 2.10（$F$ 分布的性质）"
    1. 若 $F \sim F(m, n)$，则 $\dfrac{1}{F} \sim F(n, m)$。
    2. 若 $T \sim t(n)$，则 $T^2 \sim F(1, n)$。

*证明*：性质 1 由定义直接对称互换分子分母即得。对性质 2，写 $T^2 = \frac{\xi^2}{\eta / n}$，其中 $\xi^2 \sim \chi^2(1)$、$\eta \sim \chi^2(n)$ 且相互独立，故 $T^2 \sim F(1, n)$。

---

## 相关笔记

- 数学分析的[重积分](../analysis/13-multiple-integrals.md)给出了多维变量代换的 Jacobi 行列式公式，用于推导随机向量函数的联合密度。
- 数学分析的[含参变量积分](../analysis/15-parametric-integrals.md)介绍了 $\Gamma$ 与 $\mathrm{B}$ 函数，对应 $\chi^2$、$t$、$F$ 分布的归一化常数。
