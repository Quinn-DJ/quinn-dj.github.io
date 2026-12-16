---
title: 数字特征与特征函数
up: 02-random-variables-and-distributions.md
tags:
  - 概率论
  - 数学期望
  - 特征函数
  - 多元正态分布
---

# 第三章：数字特征与特征函数

> 分布函数虽然能完整描述随机变量的概率分布，但在实际问题中往往难以全部掌握；很多时候人们更关心取值平均水平、波动大小、变量间线性关联等概括性指标，也就是数字特征。本章先建立数学期望、方差、协方差、相关系数与各阶矩的系统理论，再引入与分布函数等价且分析性质优良的工具：特征函数，并借助多元特征函数完整刻画多元正态分布。

!!! note math-env unnumbered "记号与约定"
    - 除特别指明外，本章约定“数学期望存在”即指其有限（绝对收敛）。
    - 在无歧义时，后续涉及的随机变量和随机向量的期望或方差若未另行验证绝对收敛性，默认存在。
    - 粗体字母 $\boldsymbol{\xi}, \boldsymbol{\eta}, \boldsymbol{x}, \boldsymbol{t}, \boldsymbol{\mu}$ 表示列向量，矩阵转置记作 $\boldsymbol{A}'$，虚数单位记作 $\mathrm{i}$（满足 $\mathrm{i}^2 = -1$）。

---

## 数学期望

### 离散型、连续型与一般随机变量的数学期望

从频率视角看，离散随机变量 $\xi$ 的样本均值 $\bar{x} = \sum_k x_k f_k$ 在试验次数趋于无穷时以概率趋向 $\sum_k x_k p_k$。对于连续型与一般随机变量，可用区间分割作离散化逼近，自然引出黎曼积分与斯蒂尔切斯（Stieltjes）积分形式。

!!! definition math-env numbered "定义 3.1（数学期望）"
    1. **离散型**：设离散型随机变量 $\xi$ 的分布列为 $\mathbb{P}(\xi = x_k) = p_k$（$k = 1, 2, \dots, n$，$n \leqslant \infty$）。若级数 $\sum_k x_k p_k$ 绝对收敛，即 $\sum_k |x_k| p_k < \infty$，则称

        $$
        \mathbb{E}\xi = \mathbb{E}(\xi) = \sum_k x_k p_k
        $$

        为 $\xi$ 的**数学期望（mathematical expectation）**或**均值（mean）**；否则称 $\mathbb{E}\xi$ 不存在。
    2. **连续型**：设连续型随机变量 $\xi$ 的密度函数为 $p(x)$。若广义积分 $\int_{-\infty}^{\infty} x p(x)\,\mathrm{d}x$ 绝对收敛，即 $\int_{-\infty}^{\infty} |x| p(x)\,\mathrm{d}x < \infty$，则称

        $$
        \mathbb{E}\xi = \int_{-\infty}^{\infty} x p(x)\,\mathrm{d}x
        $$

        为 $\xi$ 的数学期望；否则称 $\mathbb{E}\xi$ 不存在。
    3. **一般情形**：设随机变量 $\xi$ 的分布函数为 $F(x)$。若 Stieltjes 积分 $\int_{-\infty}^{\infty} x\,\mathrm{d}F(x)$ 绝对收敛，即 $\int_{-\infty}^{\infty} |x|\,\mathrm{d}F(x) < \infty$，则称

        $$
        \mathbb{E}\xi = \int_{-\infty}^{\infty} x\,\mathrm{d}F(x)
        $$

        为 $\xi$ 的数学期望；否则称 $\mathbb{E}\xi$ 不存在。

!!! remark math-env unnumbered "注（绝对收敛的意义与 Stieltjes 记号）"
    - 离散情形要求 $\sum_k |x_k| p_k < \infty$，是为了保证重排求和次序不会改变级数和，从而使 $\mathbb{E}\xi$ 唯一确定。
    - 一般定义统一包含了离散与连续两种特例：离散时 $\mathrm{d}F(x)$ 在跳跃点 $x_k$ 处贡献 $F(x_k) - F(x_k - 0) = p_k$，连续时 $\mathrm{d}F(x) = p(x)\,\mathrm{d}x$。对任意一维 Borel 集 $B$，还有 $\mathbb{P}(\xi \in B) = \int_B \mathrm{d}F(x)$。
    - 标准 Cauchy 分布 $p(x) = \frac{1}{\pi(1+x^2)}$ 满足 $\int_{-\infty}^{\infty} |x| p(x)\,\mathrm{d}x = 2\int_0^{\infty} \frac{x}{\pi(1+x^2)}\,\mathrm{d}x = \infty$，因此数学期望不存在。

### 正负部拆解与尾部积分公式

记 $\xi^+ = \max\{\xi, 0\}$、$\xi^- = \max\{-\xi, 0\}$ 分别为 $\xi$ 的正部与负部，则 $\xi = \xi^+ - \xi^-$、$|\xi| = \xi^+ + \xi^-$。它们的分布函数在 $x < 0$ 时均为 $0$，在 $x \geqslant 0$ 时分别为

$$
F_{\xi^+}(x) = F(x), \qquad F_{\xi^-}(x) = \mathbb{P}(-\xi \leqslant x) = 1 - F(-x - 0).
$$

利用区间 $(-\infty, 0)$ 的精细分割可验证 $\int_{-\infty}^0 x\,\mathrm{d}F(x) = \int_{-\infty}^0 x\,\mathrm{d}F(x - 0) = -\int_0^{\infty} x\,\mathrm{d}F_{\xi^-}(x) = -\mathbb{E}\xi^-$，由此得到

$$
\mathbb{E}\xi = \mathbb{E}\xi^+ - \mathbb{E}\xi^-, \qquad \mathbb{E}|\xi| = \mathbb{E}\xi^+ + \mathbb{E}\xi^-.
$$

因此，以下三件事等价：$\mathbb{E}\xi$ 存在 $\iff$ $\mathbb{E}|\xi|$ 存在 $\iff$ $\mathbb{E}\xi^+$ 与 $\mathbb{E}\xi^-$ 都存在。

进一步，在 $\int_0^{\infty} x\,\mathrm{d}F(x)$ 中把 $x$ 写成 $\int_0^x \mathrm{d}t$ 并交换积分次序（对 $(-\infty, 0)$ 同理），得到数学期望的尾部积分公式：

$$
\mathbb{E}\xi = \int_0^{\infty} \mathbb{P}(\xi > t)\,\mathrm{d}t - \int_{-\infty}^0 \mathbb{P}(\xi \leqslant t)\,\mathrm{d}t.
$$

特别地，当 $\xi \geqslant 0$ 时，

$$
\mathbb{E}\xi = \int_0^{\infty} \mathbb{P}(\xi > t)\,\mathrm{d}t = \int_0^{\infty} \big(1 - F(t)\big)\,\mathrm{d}t.
$$

### 随机变量函数的数学期望

计算 $\eta = f(\xi)$ 的期望时，不必先求 $\eta$ 的分布函数，可直接对 $\xi$ 的分布积分。

!!! theorem math-env numbered "定理 3.1（随机变量函数的数学期望）"
    1. **一维情形**：设 $\xi$ 的分布函数为 $F_\xi(x)$，$f(x)$ 是一元 Borel 函数，$\eta = f(\xi)$。若 $\mathbb{E}\eta$ 存在，则

        $$
        \mathbb{E}\eta = \mathbb{E}f(\xi) = \int_{-\infty}^{\infty} f(x)\,\mathrm{d}F_\xi(x).
        $$

        离散情形化为 $\mathbb{E}f(\xi) = \sum_k f(x_k) p_k$，连续情形化为 $\mathbb{E}f(\xi) = \int_{-\infty}^{\infty} f(x) p(x)\,\mathrm{d}x$。
    2. **多维情形**：设随机向量 $(\xi_1, \dots, \xi_n)$ 的联合分布函数为 $F(x_1, \dots, x_n)$，$f(x_1, \dots, x_n)$ 是 $n$ 元 Borel 函数。若 $\mathbb{E}f(\xi_1, \dots, \xi_n)$ 存在，则

        $$
        \mathbb{E}f(\xi_1, \dots, \xi_n) = \int_{-\infty}^{\infty} \cdots \int_{-\infty}^{\infty} f(x_1, \dots, x_n)\,\mathrm{d}F(x_1, \dots, x_n).
        $$

*验证（一维严格单调光滑情形）*：若 $\xi$ 有密度 $p(x)$，$y = f(x)$ 严格递增且值域为 $\mathbb{R}$，反函数 $f^{-1}(y)$ 具有连续导数，则 $\eta = f(\xi)$ 的密度为 $g(y) = p\big(f^{-1}(y)\big)\big(f^{-1}(y)\big)'$。作换元 $x = f^{-1}(y)$ 即得

$$
\begin{aligned}
\mathbb{E}\eta
&= \int_{-\infty}^{\infty} y\,g(y)\,\mathrm{d}y \\
&= \int_{-\infty}^{\infty} y\,p\big(f^{-1}(y)\big)\big(f^{-1}(y)\big)'\,\mathrm{d}y
= \int_{-\infty}^{\infty} f(x)p(x)\,\mathrm{d}x.
\end{aligned}
$$

由定理 3.1，对二元分布函数 $F(x, y)$ 有 $\mathbb{E}(\xi\eta) = \iint_{\mathbb{R}^2} xy\,\mathrm{d}F(x, y)$，且边际分量的期望满足 $\mathbb{E}\xi_i = \int_{\mathbb{R}^n} x_i\,\mathrm{d}F(x_1, \dots, x_n) = \int_{-\infty}^{\infty} x_i\,\mathrm{d}F_i(x_i)$。

### 数学期望的基本性质与重要不等式

!!! proposition math-env numbered "命题 3.1（数学期望的基本性质）"
    1. **保界性**：若 $a \leqslant \xi \leqslant b$，则 $\mathbb{E}\xi$ 存在且 $a \leqslant \mathbb{E}\xi \leqslant b$。特别地，常数 $c$ 满足 $\mathbb{E}c = c$。
    2. **线性性**：若 $\mathbb{E}\xi_1, \dots, \mathbb{E}\xi_n$ 均存在，则对任意常数 $c_1, \dots, c_n$ 及 $b$，$\mathbb{E}\!\left(\sum_{i=1}^n c_i \xi_i + b\right)$ 存在，且

        $$
        \mathbb{E}\!\left(\sum_{i=1}^n c_i \xi_i + b\right) = \sum_{i=1}^n c_i\,\mathbb{E}\xi_i + b.
        $$

        由性质 1 与 2 立即得**单调性**（$\xi \leqslant \eta \implies \mathbb{E}\xi \leqslant \mathbb{E}\eta$）以及三角不等式 $|\mathbb{E}\xi| \leqslant \mathbb{E}|\xi|$。
    3. **独立乘积性**：若 $\xi_1, \dots, \xi_n$ 相互独立且各 $\mathbb{E}\xi_i$ 存在，则 $\mathbb{E}(\xi_1\cdots\xi_n)$ 存在，且

        $$
        \mathbb{E}(\xi_1 \xi_2 \cdots \xi_n) = \mathbb{E}\xi_1\,\mathbb{E}\xi_2\cdots \mathbb{E}\xi_n.
        $$

*性质 3 证明*：当 $\xi_1, \dots, \xi_n$ 相互独立时，Stieltjes 微分分解为 $\mathrm{d}F(x_1, \dots, x_n) = \mathrm{d}F_1(x_1)\cdots \mathrm{d}F_n(x_n)$。先验证绝对可积性：

$$
\mathbb{E}|\xi_1\cdots\xi_n| = \prod_{i=1}^n \int_{-\infty}^{\infty} |x_i|\,\mathrm{d}F_i(x_i) < \infty,
$$

故 $\mathbb{E}(\xi_1\cdots\xi_n)$ 存在，再将 $|x_i|$ 换为 $x_i$ 即得乘积等式。

!!! remark math-env unnumbered "注（线性性的拆解技巧）"
    计算复杂随机变量的期望时，常将其写成若干示性随机变量（indicator random variable）之和，再利用线性性逐项求期望，且无需各示性变量相互独立。例如二项分布 $\mathrm{B}(n, p)$ 可拆成 $n$ 个 $\text{0-1}(p)$ 之和得 $\mathbb{E}\xi = np$；超几何分布 $\mathrm{HGeo}(n, M, N)$ 拆成每次抽到次品的示性变量之和（各次边际概率均为 $M/N$），立即得 $\mathbb{E}\xi = nM/N$。

下面给出三个最常用的期望不等式：

!!! theorem math-env numbered "定理 3.2（Markov 不等式）"
    对任意随机变量 $\xi$ 及任意 $\varepsilon > 0$，有

    $$
    \mathbb{P}(|\xi| \geqslant \varepsilon) \leqslant \frac{\mathbb{E}|\xi|}{\varepsilon}.
    $$

*证明*：若 $\mathbb{E}|\xi| = \infty$ 则显然成立。设 $\mathbb{E}|\xi| < \infty$，令 $\eta = I\{|\xi| \geqslant \varepsilon\}$，则 $\eta \leqslant |\xi|/\varepsilon$。两边取期望得 $\mathbb{P}(|\xi| \geqslant \varepsilon) = \mathbb{E}\eta \leqslant \mathbb{E}|\xi|/\varepsilon$。

!!! proposition math-env numbered "命题 3.2（零期望刻画）"
    $\mathbb{E}|\xi| = 0$ 当且仅当 $\mathbb{P}(\xi = 0) = 1$。

*证明*：充分性由定义直接得到。必要性：由 Markov 不等式，对任意 $n \geqslant 1$ 有 $\mathbb{P}(|\xi| \geqslant 1/n) \leqslant n\,\mathbb{E}|\xi| = 0$，从而

$$
\mathbb{P}(|\xi| > 0) = \mathbb{P}\!\left(\bigcup_{n=1}^{\infty} \{|\xi| \geqslant 1/n\}\right) \leqslant \sum_{n=1}^{\infty} \mathbb{P}(|\xi| \geqslant 1/n) = 0,
$$

故 $\mathbb{P}(\xi = 0) = 1 - \mathbb{P}(|\xi| > 0) = 1$。

!!! theorem math-env numbered "定理 3.3（Cauchy–Schwarz 不等式）"
    假设 $\mathbb{E}\xi^2, \mathbb{E}\eta^2, \mathbb{E}(\xi\eta)$ 均存在，则

    $$
    \big|\mathbb{E}(\xi\eta)\big| \leqslant \sqrt{\mathbb{E}\xi^2 \cdot \mathbb{E}\eta^2}.
    $$

    当 $\mathbb{E}\xi^2 > 0$ 时，等号成立当且仅当存在常数 $t_0$ 使 $\mathbb{P}(\eta = t_0 \xi) = 1$。

*证明*：构造非负二次函数 $f(t) = \mathbb{E}(t\xi - \eta)^2 = t^2\,\mathbb{E}\xi^2 - 2t\,\mathbb{E}(\xi\eta) + \mathbb{E}\eta^2 \geqslant 0$（$t \in \mathbb{R}$）。其判别式非正，即 $[\mathbb{E}(\xi\eta)]^2 - \mathbb{E}\xi^2\,\mathbb{E}\eta^2 \leqslant 0$，不等式得证。若取等且 $\mathbb{E}\xi^2 > 0$，则 $f(t) = 0$ 有重根 $t_0$，使 $\mathbb{E}(t_0\xi - \eta)^2 = 0$；由命题 3.2（或 Markov 不等式）得 $\mathbb{P}(\eta = t_0\xi) = 1$。反之若 $\mathbb{P}(\eta = t_0\xi) = 1$，直接代入两边均等于 $|t_0|\,\mathbb{E}\xi^2$。

!!! theorem math-env numbered "定理 3.4（Jensen 不等式）"
    设 $g(x)$ 是（下）凸的 Borel 函数，若 $\mathbb{E}\xi$ 与 $\mathbb{E}g(\xi)$ 均存在，则

    $$
    g(\mathbb{E}\xi) \leqslant \mathbb{E}g(\xi).
    $$

    若 $g$ 严格（下）凸，则等号成立当且仅当 $\mathbb{P}(\xi = \mathbb{E}\xi) = 1$。

*证明*：由凸函数的支撑线性质，存在过点 $\big(\mathbb{E}\xi, g(\mathbb{E}\xi)\big)$ 的直线 $y = g(\mathbb{E}\xi) + c(x - \mathbb{E}\xi)$，使对一切 $x$ 有 $g(x) \geqslant g(\mathbb{E}\xi) + c(x - \mathbb{E}\xi)$。将 $x$ 换为 $\xi$ 并取期望即得 $\mathbb{E}g(\xi) \geqslant g(\mathbb{E}\xi)$。当 $g$ 严格凸时，仅在 $x = \mathbb{E}\xi$ 处取等，故等号成立当且仅当 $\mathbb{P}(\xi = \mathbb{E}\xi) = 1$。

!!! remark math-env unnumbered "注（Jensen 不等式的推论与 Lyapounov 不等式）"
    - 取 $g(x) = x^2$ 得 $(\mathbb{E}\xi)^2 \leqslant \mathbb{E}\xi^2$；若 $\xi > 0$，取上凸函数 $\ln x$ 得 $\mathbb{E}(\ln\xi) \leqslant \ln(\mathbb{E}\xi)$。
    - 对 $0 < s \leqslant t$，令 $X = |\xi|^s$ 及凸函数 $g(u) = u^{t/s}$（$u \geqslant 0$），可得 **Lyapounov 不等式**：

        $$
        \big(\mathbb{E}|\xi|^s\big)^{1/s} \leqslant \big(\mathbb{E}|\xi|^t\big)^{1/t}, \qquad 0 < s \leqslant t.
        $$

        这表明只要高阶绝对矩存在（$\mathbb{E}|\xi|^t < \infty$），所有更低阶的矩也必定存在（$\mathbb{E}|\xi|^s < \infty$，$0 \leqslant s \leqslant t$）。

### 条件期望

第二章引入的条件分布列、条件密度函数与条件分布函数具备普通分布的一切性质，因此可以关于它们定义期望。

!!! definition math-env numbered "定义 3.2（条件期望）"
    在给定 $\xi = x$（离散时 $\xi = x_i$）的条件下，若相应积分或级数绝对收敛，则称以下各量为给定 $\xi = x$ 时 $\eta$ 的**条件期望（conditional expectation）**：

    - **离散情形**：$\mathbb{E}(\eta \mid \xi = x_i) := \sum_j y_j\,\mathbb{P}(\eta = y_j \mid \xi = x_i)$；
    - **连续情形**：$\mathbb{E}(\eta \mid \xi = x) := \int_{-\infty}^{\infty} y\,p_{\eta\mid\xi}(y \mid x)\,\mathrm{d}y$；
    - **一般情形**：$\mathbb{E}(\eta \mid \xi = x) := \int_{-\infty}^{\infty} y\,\mathrm{d}F_{\eta\mid\xi}(y \mid x)$。

例如，对二维正态分布 $(\xi, \eta) \sim \mathrm{N}(\mu_1, \mu_2, \sigma_1^2, \sigma_2^2, r)$，由第二章的条件分布 $\eta \mid (\xi = x) \sim \mathrm{N}\!\left(\mu_2 + r\frac{\sigma_2}{\sigma_1}(x - \mu_1),\; \sigma_2^2(1 - r^2)\right)$ 直接读出

$$
\mathbb{E}(\eta \mid \xi = x) = \mu_2 + r\frac{\sigma_2}{\sigma_1}(x - \mu_1).
$$

把 $g(x) = \mathbb{E}(\eta \mid \xi = x)$ 看作 $x$ 的函数，代入随机变量 $\xi$ 即得到新的随机变量 $g(\xi) = \mathbb{E}(\eta \mid \xi)$。它与无条件期望之间满足如下核心关系：

!!! theorem math-env numbered "定理 3.5（双期望公式与全期望公式）"
    若 $\mathbb{E}\eta$ 存在，则**双期望公式（law of iterated expectations / law of total expectation）**成立：

    $$
    \mathbb{E}\big[\mathbb{E}(\eta \mid \xi)\big] = \mathbb{E}\eta.
    $$

    展开为**全期望公式（total expectation formula）**，即：

    - **离散情形**（$p_i = \mathbb{P}(\xi = x_i)$）：$\mathbb{E}\eta = \sum_i \mathbb{E}(\eta \mid \xi = x_i)\,p_i$；
    - **连续情形**：$\mathbb{E}\eta = \int_{-\infty}^{\infty} \mathbb{E}(\eta \mid \xi = x)\,p_\xi(x)\,\mathrm{d}x$。

*证明（连续情形）*：设 $(\xi, \eta)$ 有联合密度 $p(x, y)$，在 $p_\xi(x) > 0$ 处有 $g(x) = \int_{-\infty}^{\infty} y\,\frac{p(x, y)}{p_\xi(x)}\,\mathrm{d}y$（在 $p_\xi(x) = 0$ 处令 $p_{\eta\mid\xi}(y \mid x) = 0$）。由定理 3.1 与 Fubini 定理，

$$
\begin{aligned}
\mathbb{E}\big[\mathbb{E}(\eta \mid \xi)\big]
&= \int_{-\infty}^{\infty} g(x)\,p_\xi(x)\,\mathrm{d}x \\
&= \int_{-\infty}^{\infty} \left(\int_{-\infty}^{\infty} y\,\frac{p(x, y)}{p_\xi(x)}\,\mathrm{d}y\right) p_\xi(x)\,\mathrm{d}x \\
&= \int_{-\infty}^{\infty}\int_{-\infty}^{\infty} y\,p(x, y)\,\mathrm{d}x\,\mathrm{d}y = \mathbb{E}\eta.
\end{aligned}
$$

特别地，若在全期望公式中取 $\eta = I\{\zeta \in B\}$（$B$ 为 Borel 集），就退化为离散与连续版本的全概率公式。此外，当 $\xi$ 与 $\eta$ 相互独立时，条件分布退化为边际分布，故 $\mathbb{E}(\eta \mid \xi) = \mathbb{E}\eta$。

!!! proposition math-env numbered "命题 3.3（条件期望的基本性质）"
    条件期望 $\mathbb{E}(\cdot \mid \xi = x)$ 继承了数学期望的全部性质（均假定所涉及的条件期望存在）：

    1. **线性性**：$\mathbb{E}(a_1\eta_1 + a_2\eta_2 \mid \xi = x) = a_1\,\mathbb{E}(\eta_1 \mid \xi = x) + a_2\,\mathbb{E}(\eta_2 \mid \xi = x)$。
    2. **复合函数期望**：对 Borel 函数 $g$，

        $$
        \mathbb{E}\big(g(\eta) \mid \xi = x\big) = \int_{-\infty}^{\infty} g(y)\,\mathrm{d}F_{\eta\mid\xi}(y \mid x),
        $$

        离散时为 $\sum_j g(y_j)\,p_{\eta\mid\xi}(y_j \mid x_i)$，连续时为 $\int_{-\infty}^{\infty} g(y)\,p_{\eta\mid\xi}(y \mid x)\,\mathrm{d}y$。
    3. **单调性**：若 $\eta_1 \leqslant \eta_2$，则 $\mathbb{E}(\eta_1 \mid \xi = x) \leqslant \mathbb{E}(\eta_2 \mid \xi = x)$。
    4. **已知因子可提出**：对 Borel 函数 $h$，$\mathbb{E}\big(h(\xi)\eta \mid \xi\big) = h(\xi)\,\mathbb{E}(\eta \mid \xi)$。
    5. **条件 Cauchy–Schwarz 不等式**：$\big|\mathbb{E}(XY \mid Z = z)\big| \leqslant \sqrt{\mathbb{E}(X^2 \mid Z = z)\,\mathbb{E}(Y^2 \mid Z = z)}$。
    6. **条件 Jensen 不等式**：若 $g$ 是（下）凸的 Borel 函数，则 $g\big(\mathbb{E}(\eta \mid \xi = x)\big) \leqslant \mathbb{E}\big(g(\eta) \mid \xi = x\big)$。

---

## 方差、协方差与相关系数

### 方差与 Chebyshev 不等式

均值只刻画取值的平均水平，随机变量 $\xi - \mathbb{E}\xi$ 称为**离差（deviation）**。由于 $\mathbb{E}(\xi - \mathbb{E}\xi) = 0$，且绝对离差 $\mathbb{E}|\xi - \mathbb{E}\xi|$ 不便于解析运算，通常用离差平方的期望衡量取值围绕均值的离散程度。

!!! definition math-env numbered "定义 3.3（方差与标准差）"
    若 $\mathbb{E}(\xi - \mathbb{E}\xi)^2 < \infty$，称它为随机变量 $\xi$ 的**方差（variance）**，记作 $\mathrm{Var}\,\xi$（或 $D\xi$）：

    $$
    \mathrm{Var}\,\xi = \mathrm{Var}(\xi) = \mathbb{E}(\xi - \mathbb{E}\xi)^2.
    $$

    为与 $\xi$ 保持相同量纲，称 $\sqrt{\mathrm{Var}\,\xi}$ 为 $\xi$ 的**标准差（standard deviation）**。

按分布类型展开，方差的计算公式为

$$
\mathrm{Var}\,\xi = \int_{-\infty}^{\infty} (x - \mathbb{E}\xi)^2\,\mathrm{d}F_\xi(x) = \begin{cases}
\displaystyle \sum_i (x_i - \mathbb{E}\xi)^2\,\mathbb{P}(\xi = x_i), & \text{离散情形}, \\
\displaystyle \int_{-\infty}^{\infty} (x - \mathbb{E}\xi)^2 p_\xi(x)\,\mathrm{d}x, & \text{连续情形}.
\end{cases}
$$

实际计算中最常用的是展开式：

$$
\mathrm{Var}\,\xi = \mathbb{E}\big[\xi^2 - 2\xi\,\mathbb{E}\xi + (\mathbb{E}\xi)^2\big] = \mathbb{E}\xi^2 - (\mathbb{E}\xi)^2.
$$

#### 常见分布的数学期望与方差汇总

下表汇总本章前两节中常见离散型与连续型分布的数学期望和方差（其中 $q = 1 - p$）：

| 分布 | 记号 | 数学期望 $\mathbb{E}\xi$ | 方差 $\mathrm{Var}\,\xi$ |
| :--- | :--- | :--- | :--- |
| 退化分布 | $\mathbb{P}(\xi = a) = 1$ | $a$ | $0$ |
| 两点分布 | $\text{0-1}(p)$ | $p$ | $pq$ |
| 二项分布 | $\mathrm{B}(n, p)$ | $np$ | $npq$ |
| 泊松分布 | $\mathrm{P}(\lambda)$ | $\lambda$ | $\lambda$ |
| 几何分布（从 $1$ 起） | $\mathrm{Geo}(p)$ | $1/p$ | $q / p^2$ |
| 超几何分布 | $\mathrm{HGeo}(n, M, N)$ | $nM/N$ | $\frac{nM(N-M)(N-n)}{N^2(N-1)}$ |
| 均匀分布 | $\mathrm{U}[a, b]$ | $(a + b)/2$ | $(b - a)^2 / 12$ |
| 指数分布 | $\mathrm{Exp}(\lambda)$ | $1/\lambda$ | $1/\lambda^2$ |
| 正态分布 | $\mathrm{N}(\mu, \sigma^2)$ | $\mu$ | $\sigma^2$ |
| 标准 Cauchy 分布 | $p(x) = \frac{1}{\pi(1+x^2)}$ | 不存在 | 不存在 |

!!! theorem math-env numbered "定理 3.6（Chebyshev 不等式）"
    设随机变量 $\xi$ 的数学期望与方差存在，则对任意 $\varepsilon > 0$，

    $$
    \mathbb{P}\big(|\xi - \mathbb{E}\xi| \geqslant \varepsilon\big) \leqslant \frac{\mathrm{Var}\,\xi}{\varepsilon^2}.
    $$

*证明*：对随机变量 $(\xi - \mathbb{E}\xi)^2$ 应用 Markov 不等式（阈值为 $\varepsilon^2$），或直接用 Stieltjes 积分放缩：

$$
\begin{aligned}
\mathbb{P}\big(|\xi - \mathbb{E}\xi| \geqslant \varepsilon\big)
&= \int_{|x - \mathbb{E}\xi| \geqslant \varepsilon} \mathrm{d}F(x) \\
&\leqslant \int_{|x - \mathbb{E}\xi| \geqslant \varepsilon} \frac{(x - \mathbb{E}\xi)^2}{\varepsilon^2}\,\mathrm{d}F(x) \leqslant \frac{\mathrm{Var}\,\xi}{\varepsilon^2}.
\end{aligned}
$$

Chebyshev 不等式仅凭均值和方差即可给出区间概率下界。例如取 $\varepsilon = 3\sqrt{\mathrm{Var}\,\xi}$ 得 $\mathbb{P}\big(|\xi - \mathbb{E}\xi| < 3\sqrt{\mathrm{Var}\,\xi}\big) \geqslant 8/9 \approx 0.89$。虽然它比正态分布的 $0.9973$ 粗糙得多，但无需知道分布的具体形态，在极限理论中非常实用。

!!! proposition math-env numbered "命题 3.4（方差的基本性质）"
    1. **零方差刻画**：$\mathrm{Var}\,\xi = 0$ 的充要条件是存在常数 $c$ 使 $\mathbb{P}(\xi = c) = 1$（此时 $c = \mathbb{E}\xi$）。
    2. **仿射变换**：对任意常数 $b, c$，$\mathrm{Var}(c\xi + b) = c^2\,\mathrm{Var}\,\xi$。
    3. **最小均方误差性**：若 $c \neq \mathbb{E}\xi$，则 $\mathrm{Var}\,\xi = \mathbb{E}(\xi - \mathbb{E}\xi)^2 < \mathbb{E}(\xi - c)^2$。这是因为 $\mathbb{E}(\xi - c)^2 = \mathrm{Var}\,\xi + (\mathbb{E}\xi - c)^2$。
    4. **和的方差**：

        $$
        \mathrm{Var}\!\left(\sum_{i=1}^n \xi_i\right) = \sum_{i=1}^n \mathrm{Var}\,\xi_i + 2 \sum_{1 \leqslant i < j \leqslant n} \mathbb{E}\big[(\xi_i - \mathbb{E}\xi_i)(\xi_j - \mathbb{E}\xi_j)\big].
        $$

        特别地，若 $\xi_1, \dots, \xi_n$ 两两独立，则交叉项全为 $0$，于是

        $$
        \mathrm{Var}\!\left(\sum_{i=1}^n \xi_i\right) = \sum_{i=1}^n \mathrm{Var}\,\xi_i.
        $$

!!! remark math-env unnumbered "注（样本均值、标准化与全方差公式）"
    - **独立同分布样本均值**：若 $\xi_1, \dots, \xi_n$ 独立同分布，均值均为 $a$、方差均为 $\sigma^2$，则 $\bar{\xi} = \frac{1}{n}\sum_{i=1}^n \xi_i$ 满足 $\mathbb{E}\bar{\xi} = a$、$\mathrm{Var}\,\bar{\xi} = \sigma^2 / n$。
    - **标准化（standardization）**：若 $\mathrm{Var}\,\xi > 0$，记 $\xi^* = \frac{\xi - \mathbb{E}\xi}{\sqrt{\mathrm{Var}\,\xi}}$，则 $\mathbb{E}\xi^* = 0$、$\mathrm{Var}\,\xi^* = 1$。
    - **全方差公式（law of total variance）**：定义条件方差 $\mathrm{Var}(Y \mid X) = \mathbb{E}(Y^2 \mid X) - [\mathbb{E}(Y \mid X)]^2$。由双期望公式将 $\mathrm{Var}\,Y = \mathbb{E}Y^2 - (\mathbb{E}Y)^2$ 中间配凑 $\mathbb{E}\{[\mathbb{E}(Y \mid X)]^2\}$，得

        $$
        \mathrm{Var}\,Y = \mathbb{E}\big[\mathrm{Var}(Y \mid X)\big] + \mathrm{Var}\big[\mathbb{E}(Y \mid X)\big].
        $$

#### 条件期望的最佳预测性质

性质 3 表明，在所有常数中 $\mathbb{E}\eta$ 使均方误差 $\mathbb{E}(\eta - c)^2$ 最小。如果允许利用另一随机变量 $\xi$ 的信息来预测 $\eta$，那么使均方误差最小的 Borel 函数正是条件期望。

!!! theorem math-env numbered "定理 3.7（最佳预测与回归函数）"
    设 $\mathbb{E}\eta^2 < \infty$，记 $m(\xi) = \mathbb{E}(\eta \mid \xi)$，则对任意 Borel 函数 $g(x)$，有

    $$
    \mathbb{E}\big(\eta - m(\xi)\big)^2 \leqslant \mathbb{E}\big(\eta - g(\xi)\big)^2.
    $$

*证明*：若 $\mathbb{E}g^2(\xi) = \infty$，由 $b^2 \leqslant 2(b - a)^2 + 2a^2$ 可知 $\mathbb{E}(\eta - g(\xi))^2 = \infty$，不等式自动成立。下设 $\mathbb{E}g^2(\xi) < \infty$。由条件 Jensen 不等式，

$$
m^2(\xi) = [\mathbb{E}(\eta \mid \xi)]^2 \leqslant \mathbb{E}(\eta^2 \mid \xi) \implies \mathbb{E}m^2(\xi) \leqslant \mathbb{E}\eta^2 < \infty.
$$

记 $h(\xi) = m(\xi) - g(\xi)$，则 $\mathbb{E}h^2(\xi) \leqslant 2\mathbb{E}m^2(\xi) + 2\mathbb{E}g^2(\xi) < \infty$。展开平方得

$$
\mathbb{E}\big(\eta - g(\xi)\big)^2 = \mathbb{E}\big(\eta - m(\xi)\big)^2 + \mathbb{E}h^2(\xi) + 2\,\mathbb{E}\big[h(\xi)\big(\eta - m(\xi)\big)\big].
$$

由条件期望性质 4，交叉项满足

$$
\mathbb{E}\big[h(\xi)\big(\eta - m(\xi)\big) \mid \xi\big] = h(\xi)\big[\mathbb{E}(\eta \mid \xi) - m(\xi)\big] = 0,
$$

再取期望得 $\mathbb{E}[h(\xi)(\eta - m(\xi))] = 0$，从而 $\mathbb{E}(\eta - g(\xi))^2 = \mathbb{E}(\eta - m(\xi))^2 + \mathbb{E}h^2(\xi) \geqslant \mathbb{E}(\eta - m(\xi))^2$。

在统计学中，$m(\xi) = \mathbb{E}(\eta \mid \xi)$ 称为 $\eta$ 关于 $\xi$ 的**回归函数（regression function）**；正交关系 $\mathbb{E}[h(\xi)(\eta - m(\xi))] = 0$ 表明它是 $\eta$ 在平方可积空间 $\mathscr{L}^2(\xi) = \{h(\xi) : \mathbb{E}h^2(\xi) < \infty\}$ 上的正交投影。

### 协方差与协方差矩阵

!!! definition math-env numbered "定义 3.4（协方差与协方差矩阵）"
    1. 设 $(\xi_i, \xi_j)$ 的联合分布函数为 $F_{ij}(x, y)$。若 $\mathbb{E}|(\xi_i - \mathbb{E}\xi_i)(\xi_j - \mathbb{E}\xi_j)| < \infty$，称

        $$
        \begin{aligned}
        \mathrm{Cov}(\xi_i, \xi_j)
        &:= \mathbb{E}\big[(\xi_i - \mathbb{E}\xi_i)(\xi_j - \mathbb{E}\xi_j)\big] \\
        &= \int_{-\infty}^{\infty}\int_{-\infty}^{\infty} (x - \mathbb{E}\xi_i)(y - \mathbb{E}\xi_j)\,\mathrm{d}F_{ij}(x, y)
        \end{aligned}
        $$

        为 $\xi_i$ 与 $\xi_j$ 的**协方差（covariance）**。显然 $\mathrm{Cov}(\xi_i, \xi_i) = \mathrm{Var}\,\xi_i$。
    2. 对随机向量 $\boldsymbol{X} = (X_1, \dots, X_m)'$ 与 $\boldsymbol{Y} = (Y_1, \dots, Y_n)'$，定义它们的**协方差矩阵（covariance matrix）**为 $m \times n$ 矩阵

        $$
        \begin{aligned}
        \mathrm{Cov}(\boldsymbol{X}, \boldsymbol{Y})
        &:= \mathbb{E}\big[(\boldsymbol{X} - \mathbb{E}\boldsymbol{X})(\boldsymbol{Y} - \mathbb{E}\boldsymbol{Y})'\big] \\
        &= \big(\mathrm{Cov}(X_i, Y_j)\big)_{1 \leqslant i \leqslant m,\, 1 \leqslant j \leqslant n}.
        \end{aligned}
        $$

    3. 对 $n$ 维随机向量 $\boldsymbol{\xi} = (\xi_1, \dots, \xi_n)'$，称 $\mathrm{Cov}(\boldsymbol{\xi}) := \mathrm{Cov}(\boldsymbol{\xi}, \boldsymbol{\xi}) = \boldsymbol{B} = (b_{ij})_{1 \leqslant i, j \leqslant n}$ 为 $\boldsymbol{\xi}$ 的协方差矩阵。

!!! proposition math-env numbered "命题 3.5（协方差与协方差矩阵的性质）"
    1. **对称性与展开式**：$\mathrm{Cov}(\xi, \eta) = \mathrm{Cov}(\eta, \xi) = \mathbb{E}(\xi\eta) - \mathbb{E}\xi\cdot\mathbb{E}\eta$。
    2. **双线性性**：对常数 $a, b$，$\mathrm{Cov}(a\xi, b\eta) = ab\,\mathrm{Cov}(\xi, \eta)$；一般地，

        $$
        \mathrm{Cov}\!\left(\sum_{i=1}^n \xi_i,\; \sum_{j=1}^m \eta_j\right) = \sum_{i=1}^n \sum_{j=1}^m \mathrm{Cov}(\xi_i, \eta_j).
        $$

    3. **全协方差公式（law of total covariance）**：定义条件协方差 $\mathrm{Cov}(Y, W \mid X) = \mathbb{E}(YW \mid X) - \mathbb{E}(Y \mid X)\,\mathbb{E}(W \mid X)$，由双期望公式可得

        $$
        \mathrm{Cov}(Y, W) = \mathbb{E}\big[\mathrm{Cov}(Y, W \mid X)\big] + \mathrm{Cov}\big(\mathbb{E}(Y \mid X),\; \mathbb{E}(W \mid X)\big).
        $$

    4. **对称非负定性**：随机向量 $\boldsymbol{\xi}$ 的协方差矩阵 $\boldsymbol{B}$ 对称且非负定。事实上，对任意 $\boldsymbol{a} = (a_1, \dots, a_n)' \in \mathbb{R}^n$，

        $$
        \boldsymbol{a}'\boldsymbol{B}\boldsymbol{a} = \sum_{i=1}^n \sum_{j=1}^n a_i a_j\,\mathrm{Cov}(\xi_i, \xi_j) = \mathbb{E}\!\left[\sum_{i=1}^n a_i(\xi_i - \mathbb{E}\xi_i)\right]^2 \geqslant 0.
        $$

    5. **线性变换公式**：若 $\boldsymbol{C}$ 为 $m \times n$ 常数矩阵，则 $\mathrm{Cov}(\boldsymbol{C}\boldsymbol{\xi}) = \boldsymbol{C}\boldsymbol{B}\boldsymbol{C}'$。更一般地，对适维常数矩阵 $\boldsymbol{A}, \boldsymbol{B}, \boldsymbol{C}, \boldsymbol{D}$，

        $$
        \mathrm{Cov}(\boldsymbol{A}\boldsymbol{\xi} + \boldsymbol{C},\; \boldsymbol{B}\boldsymbol{\eta} + \boldsymbol{D}) = \boldsymbol{A}\,\mathrm{Cov}(\boldsymbol{\xi}, \boldsymbol{\eta})\,\boldsymbol{B}'.
        $$

### 相关系数

协方差的数值受变量量纲影响，对其作标准化即得无量纲的线性关联度量。

!!! definition math-env numbered "定义 3.5（相关系数）"
    设随机变量 $\xi, \eta$ 的方差均存在且大于零，称它们标准化后的协方差

    $$
    r_{\xi\eta} = \mathrm{Cov}(\xi^*, \eta^*) = \mathbb{E}(\xi^* \eta^*) = \frac{\mathrm{Cov}(\xi, \eta)}{\sqrt{\mathrm{Var}\,\xi \cdot \mathrm{Var}\,\eta}}
    $$

    为 $\xi$ 与 $\eta$ 的**相关系数（correlation coefficient）**。当 $r_{\xi\eta} = 0$ 时，称 $\xi$ 与 $\eta$ **不相关（uncorrelated）**。

!!! proposition math-env numbered "命题 3.6（相关系数的性质）"
    假定 $\mathrm{Var}\,\xi, \mathrm{Var}\,\eta$ 均存在且大于零：

    1. **有界性与线性刻画**：恒有 $|r_{\xi\eta}| \leqslant 1$。且 $r_{\xi\eta} = 1$ 当且仅当 $\mathbb{P}(\eta^* = \xi^*) = 1$（正斜率线性关系）；$r_{\xi\eta} = -1$ 当且仅当 $\mathbb{P}(\eta^* = -\xi^*) = 1$（负斜率线性关系）。
    2. **不相关的等价刻画**：以下四个命题等价：
        - $\mathrm{Cov}(\xi, \eta) = 0$；
        - $\xi$ 与 $\eta$ 不相关（$r_{\xi\eta} = 0$）；
        - $\mathbb{E}(\xi\eta) = \mathbb{E}\xi \cdot \mathbb{E}\eta$；
        - $\mathrm{Var}(\xi + \eta) = \mathrm{Var}\,\xi + \mathrm{Var}\,\eta$。
    3. **独立与不相关的关系**：若 $\xi, \eta$ 相互独立，则它们必不相关；反之一般不成立。例如取 $\theta \sim \mathrm{U}[0, 2\pi]$，令 $\xi = \cos\theta, \eta = \sin\theta$，易算得 $\mathbb{E}\xi = \mathbb{E}\eta = \mathbb{E}(\xi\eta) = 0$，故两者不相关，但它们满足确定性非线性关系 $\xi^2 + \eta^2 = 1$，显然不独立。
    4. **二维正态的例外**：若 $(\xi, \eta) \sim \mathrm{N}(\mu_1, \mu_2, \sigma_1^2, \sigma_2^2, r)$（$\sigma_1^2, \sigma_2^2 > 0$），则 $\mathrm{Cov}(\xi, \eta) = r\sigma_1\sigma_2$，即分布参数 $r$ 恰好等于相关系数 $r_{\xi\eta}$；从而对二维正态分布而言，**不相关与相互独立等价**。

*性质 1 证明*：对 $\xi^*, \eta^*$ 应用 Cauchy–Schwarz 不等式得 $|r_{\xi\eta}| = |\mathbb{E}(\xi^*\eta^*)| \leqslant \sqrt{\mathrm{Var}\,\xi^* \cdot \mathrm{Var}\,\eta^*} = 1$。等号成立当且仅当 $\mathbb{P}(\eta^* = t_0\xi^*) = 1$，其中 $t_0$ 是 $f(t) = t^2\mathbb{E}(\xi^*)^2 - 2t\mathbb{E}(\xi^*\eta^*) + \mathbb{E}(\eta^*)^2 = 0$ 的重根，即 $t_0 = \mathbb{E}(\xi^*\eta^*) = r_{\xi\eta} = \pm 1$。

*性质 4 证明（条件期望法）*：由 $\mathbb{E}(\eta - \mu_2 \mid \xi = x) = r\frac{\sigma_2}{\sigma_1}(x - \mu_1)$ 与双期望公式，

$$
\begin{aligned}
\mathrm{Cov}(\xi, \eta)
&= \mathbb{E}\Big[\mathbb{E}\big((\xi - \mu_1)(\eta - \mu_2) \mid \xi\big)\Big] \\
&= \mathbb{E}\!\left[r\frac{\sigma_2}{\sigma_1}(\xi - \mu_1)^2\right] = r\sigma_1\sigma_2.
\end{aligned}
$$

故 $(\xi, \eta)'$ 的协方差矩阵为 $\begin{pmatrix} \sigma_1^2 & r\sigma_1\sigma_2 \\ r\sigma_1\sigma_2 & \sigma_2^2 \end{pmatrix}$，相关系数 $r_{\xi\eta} = r$；再由第二章中二维正态独立当且仅当 $r = 0$ 即得证。

### 矩

期望、方差和协方差都属于更一般的**矩（moment）**。

!!! definition math-env numbered "定义 3.6（原点矩、中心矩与绝对矩）"
    对正整数 $k$（也可推广为实数 $k \geqslant 0$），当相应期望存在时定义：

    - **$k$ 阶原点矩（origin moment）**：$m_k = \mathbb{E}\xi^k$；
    - **$k$ 阶中心矩（central moment）**：$c_k = \mathbb{E}(\xi - \mathbb{E}\xi)^k$；
    - **$\alpha$ 阶绝对矩（absolute moment）**：$M_\alpha = \mathbb{E}|\xi|^\alpha$（$\alpha \geqslant 0$）。

由二项式展开，原点矩与中心矩可相互表示：

$$
c_k = \sum_{r=0}^k (-1)^r \mathrm{C}_k^r m_1^r m_{k-r}, \qquad m_k = \sum_{r=0}^k \mathrm{C}_k^r m_1^r c_{k-r}.
$$

除了均值 $m_1$ 和方差 $c_2$，三阶与四阶中心矩常用于刻画分布形状：

- **偏态系数（skewness coefficient）**：$c_3 / c_2^{3/2}$，大于 $0$ 为正偏态（右偏），小于 $0$ 为负偏态（左偏）；
- **峰态系数（kurtosis coefficient）**：$c_4 / c_2^2 - 3$，大于 $0$ 表示分布峰部比正态分布更尖峭。

!!! remark math-env unnumbered "注（正态分布与指数分布的高阶矩）"
    - 若 $\xi \sim \mathrm{N}(0, \sigma^2)$，则奇数阶原点矩 $m_{2k+1} = 0$，偶数阶原点矩 $m_{2k} = 1 \times 3 \times \cdots \times (2k - 1)\sigma^{2k}$；绝对矩为

        $$
        \mathbb{E}|\xi|^n = \begin{cases}
        \sqrt{\dfrac{2}{\pi}}\, 2^k k!\,\sigma^{2k+1}, & n = 2k + 1, \\
        1 \times 3 \times \cdots \times (n - 1)\sigma^n, & n = 2k.
        \end{cases}
        $$

        特别地，$c_3 = 0, c_4 = 3\sigma^4$，故正态分布的偏态系数与峰态系数均为 $0$。
    - 若 $\xi \sim \mathrm{Exp}(\lambda)$，反复分部积分可得 $\mathbb{E}\xi^k = \frac{k}{\lambda}\mathbb{E}\xi^{k-1} = \frac{k!}{\lambda^k}$（$k \in \mathbb{N}^+$），任意阶矩均存在。

---

## 特征函数

数字特征只反映分布的局部侧面，一般不能唯一确定分布。特征函数既与分布函数一一对应，又拥有极好的分析性质。

### 复值随机变量与特征函数的定义

设 $\xi, \eta$ 为实值随机变量，称 $\zeta = \xi + \mathrm{i}\eta$ 为**复值随机变量**，并定义其数学期望 $\mathbb{E}\zeta = \mathbb{E}\xi + \mathrm{i}\mathbb{E}\eta$。若二维实随机向量 $(\xi_1, \eta_1)$ 与 $(\xi_2, \eta_2)$ 相互独立，则称 $\zeta_1 = \xi_1 + \mathrm{i}\eta_1$ 与 $\zeta_2 = \xi_2 + \mathrm{i}\eta_2$ 相互独立；独立复值随机变量乘积的期望同样等于各自期望的乘积。

!!! definition math-env numbered "定义 3.7（特征函数）"
    设 $\xi$ 为实值随机变量，分布函数为 $F(x)$，称

    $$
    f(t) = \mathbb{E}\mathrm{e}^{\mathrm{i}t\xi} = \int_{-\infty}^{\infty} \mathrm{e}^{\mathrm{i}tx}\,\mathrm{d}F(x), \qquad t \in \mathbb{R}
    $$

    为 $\xi$（或分布函数 $F$）的**特征函数（characteristic function）**。

因为 $|\mathrm{e}^{\mathrm{i}t\xi}| \equiv 1$，所以 $\mathbb{E}|\mathrm{e}^{\mathrm{i}t\xi}| = 1 < \infty$，**任何随机变量的特征函数都存在**。按分布类型具体写开：

- **离散情形**：$f(t) = \sum_k \mathrm{e}^{\mathrm{i}t x_k} p_k$；
- **连续情形**：$f(t) = \int_{-\infty}^{\infty} \mathrm{e}^{\mathrm{i}tx} p(x)\,\mathrm{d}x$，即密度函数 $p(x)$ 的 Fourier 变换。若 $p(x)$ 为偶函数，则 $\sin(tx)p(x)$ 积分为 $0$，$f(t)$ 为实函数。

#### 常见分布的特征函数汇总

| 分布 | 记号 | 特征函数 $f(t)$（$t \in \mathbb{R}$） |
| :--- | :--- | :--- |
| 退化分布 | $\mathbb{P}(\xi = c) = 1$ | $\mathrm{e}^{\mathrm{i}tc}$ |
| 两点分布 | $\text{0-1}(p)$ | $p\mathrm{e}^{\mathrm{i}t} + q$ |
| 二项分布 | $\mathrm{B}(n, p)$ | $(p\mathrm{e}^{\mathrm{i}t} + q)^n$ |
| 泊松分布 | $\mathrm{P}(\lambda)$ | $\exp\big\{\lambda(\mathrm{e}^{\mathrm{i}t} - 1)\big\}$ |
| 均匀分布 | $\mathrm{U}[a, b]$ | $\frac{\mathrm{e}^{\mathrm{i}tb} - \mathrm{e}^{\mathrm{i}ta}}{(b - a)\mathrm{i}t}$（特例 $\mathrm{U}[-b, b]$ 为 $\frac{\sin(bt)}{bt}$） |
| 指数分布 | $\mathrm{Exp}(\lambda)$ | $(1 - \mathrm{i}t/\lambda)^{-1}$ |
| 标准 Cauchy 分布 | $p(x) = \frac{1}{\pi(1+x^2)}$ | $\mathrm{e}^{-\lvert t \rvert}$ |
| 正态分布 | $\mathrm{N}(\mu, \sigma^2)$ | $\exp\big\{\mathrm{i}\mu t - \sigma^2 t^2 / 2\big\}$ |

*若干典型推导要点*：

- **指数分布**：把 $f(t)$ 拆为实部 $J_1(t) = \int_0^\infty \cos(tx)\lambda\mathrm{e}^{-\lambda x}\,\mathrm{d}x$ 与虚部 $J_2(t) = \int_0^\infty \sin(tx)\lambda\mathrm{e}^{-\lambda x}\,\mathrm{d}x$，分部积分得 $J_1 = 1 - \frac{t}{\lambda}J_2$、$J_2 = \frac{t}{\lambda}J_1$，联立解得 $f(t) = \frac{\lambda}{\lambda - \mathrm{i}t}$。
- **标准正态分布**：$\xi \sim \mathrm{N}(0, 1)$ 时 $f_\xi(t) = \frac{1}{\sqrt{2\pi}}\int_{-\infty}^\infty \cos(tx)\mathrm{e}^{-x^2/2}\,\mathrm{d}x$，求导并分部积分得 $f'_\xi(t) = -t f_\xi(t)$，结合 $f_\xi(0) = 1$ 解得 $f_\xi(t) = \mathrm{e}^{-t^2/2}$；再由线性变换性质（见下文“特征函数的性质”）得 $\mathrm{N}(\mu, \sigma^2)$ 的特征函数为 $\mathrm{e}^{\mathrm{i}\mu t - \sigma^2 t^2/2}$。
- **标准 Cauchy 分布**：利用 $\frac{1}{1+x^2} = \int_0^\infty \mathrm{e}^{-xy}\sin y\,\mathrm{d}y$ 与 $\int_0^\infty \mathrm{e}^{-xy}\cos(\beta x)\,\mathrm{d}x = \frac{y}{\beta^2+y^2}$（$\beta = |t|$），对 $J(\beta) = \int_0^\infty \frac{\cos(\beta x)}{1+x^2}\,\mathrm{d}x$ 交换积分次序并换元得 $\frac{\mathrm{d}J}{\mathrm{d}\beta} = -J$，由 $J(0) = \pi/2$ 解得 $f(t) = \frac{2}{\pi}J(|t|) = \mathrm{e}^{-|t|}$。

### 特征函数的性质

!!! proposition math-env numbered "命题 3.7（一元特征函数的六条性质）"
    设 $f(t)$ 为随机变量 $\xi$ 的特征函数，则：

    1. **有界性与共轭对称性**：$|f(t)| \leqslant f(0) = 1$，$f(-t) = \overline{f(t)}$。
    2. **一致连续性**：$f(t)$ 在 $(-\infty, \infty)$ 上一致连续。
    3. **非负定性**：对任意正整数 $n$、实数 $t_1, \dots, t_n$ 和复数 $\lambda_1, \dots, \lambda_n$，有

        $$
        \sum_{k=1}^n \sum_{j=1}^n f(t_k - t_j)\lambda_k \overline{\lambda_j} = \mathbb{E}\left|\sum_{k=1}^n \mathrm{e}^{\mathrm{i}t_k\xi}\lambda_k\right|^2 \geqslant 0.
        $$

    4. **独立和的乘积性**：若 $\xi_1, \dots, \xi_n$ 相互独立，特征函数分别为 $f_1(t), \dots, f_n(t)$，则 $\eta = \xi_1 + \cdots + \xi_n$ 的特征函数为

        $$
        f_\eta(t) = f_1(t) f_2(t) \cdots f_n(t).
        $$

    5. **可微性与各阶矩**：若 $\mathbb{E}\xi^n$ 存在，则 $f(t)$ 在 $\mathbb{R}$ 上 $n$ 次可微，且对 $0 \leqslant k \leqslant n$，

        $$
        f^{(k)}(0) = \mathrm{i}^k\,\mathbb{E}\xi^k.
        $$

        特别地，当 $\mathbb{E}\xi^2$ 存在时，$\mathbb{E}\xi = -\mathrm{i}f'(0)$，$\mathbb{E}\xi^2 = -f''(0)$，$\mathrm{Var}\,\xi = -f''(0) + [f'(0)]^2$。
    6. **线性变换**：若 $\eta = a\xi + b$（$a, b$ 为常数），则 $f_\eta(t) = \mathrm{e}^{\mathrm{i}tb} f_\xi(at)$。

*性质 2 证明要点*：对任意 $t \in \mathbb{R}$ 与 $\varepsilon > 0$，

$$
|f(t + h) - f(t)| \leqslant \left(\int_{|x| \geqslant A} + \int_{|x| < A}\right) |\mathrm{e}^{\mathrm{i}hx} - 1|\,\mathrm{d}F(x) =: I_1 + I_2.
$$

先取足够大的 $A$ 使 $\int_{|x| \geqslant A} \mathrm{d}F(x) < \varepsilon/4$，则 $I_1 \leqslant 2\int_{|x| \geqslant A} \mathrm{d}F(x) < \varepsilon/2$；再由 $|\mathrm{e}^{\mathrm{i}hx} - 1| = 2|\sin(hx/2)| \leqslant |hx|$，取 $\delta = \varepsilon / (2A)$，当 $|h| < \delta$ 时 $I_2 \leqslant \frac{\varepsilon}{2}\int_{-A}^A \mathrm{d}F(x) \leqslant \varepsilon/2$。由于 $\delta$ 与 $t$ 无关，故 $f$ 一致连续。

*性质 5 证明要点*：对 $0 \leqslant k \leqslant n$，$\int_{-\infty}^{\infty} \left|\frac{\mathrm{d}^k}{\mathrm{d}t^k}\mathrm{e}^{\mathrm{i}tx}\right|\mathrm{d}F(x) = \mathbb{E}|\xi|^k < \infty$，积分对 $t$ 一致收敛，允许积分号下逐次求导，令 $t = 0$ 即得 $f^{(k)}(0) = \mathrm{i}^k\mathbb{E}\xi^k$。

!!! theorem math-env numbered "定理 3.8（Bochner–Khinchine 定理）"
    函数 $f(t)$ 是某个随机变量的特征函数的充要条件是：$f(t)$ 非负定、连续且 $f(0) = 1$。

!!! remark math-env unnumbered "注（特征函数的封闭性）"
    若 $f(t)$ 是随机变量 $\xi$ 的特征函数，则 $\overline{f(t)} = f(-t)$ 是 $-\xi$ 的特征函数，$|f(t)|^2 = f(t)\overline{f(t)}$ 是独立同分布差 $\xi_1 - \xi_2$ 的特征函数，$f^n(t)$（$n \geqslant 1$）是独立同分布和 $\xi_1 + \cdots + \xi_n$ 的特征函数。

### 逆转公式、唯一性定理与逆 Fourier 变换

为了从特征函数反推分布函数，先需要狄利克雷积分引理。

!!! lemma math-env numbered "引理 3.1（狄利克雷积分与示性截断）"
    1. 对任意实数 $a$，$\displaystyle \lim_{x \to \infty} \int_0^x \frac{\sin(au)}{u}\,\mathrm{d}u = \frac{\pi}{2}\,\mathrm{sgn}\{a\}$。
    2. 设 $x_1 < x_2$，记

        $$
        g(T, x, x_1, x_2) = \frac{1}{\pi}\int_0^T \left[\frac{\sin\big(t(x - x_1)\big)}{t} - \frac{\sin\big(t(x - x_2)\big)}{t}\right]\mathrm{d}t,
        $$

        则 $g$ 关于 $(T, x)$ 一致有界，且

        $$
        \lim_{T \to \infty} g(T, x, x_1, x_2) =: h(x, x_1, x_2) = \begin{cases}
        0, & x < x_1 \text{ 或 } x > x_2, \\
        \tfrac{1}{2}, & x = x_1 \text{ 或 } x = x_2, \\
        1, & x_1 < x < x_2.
        \end{cases}
        $$

!!! theorem math-env numbered "定理 3.9（逆转公式）"
    设分布函数 $F(x)$ 的特征函数为 $f(t)$，$x_1 < x_2$ 为 $F(x)$ 的两个连续点，则

    $$
    F(x_2) - F(x_1) = \lim_{T \to \infty} \frac{1}{2\pi} \int_{-T}^{T} \frac{\mathrm{e}^{-\mathrm{i}tx_1} - \mathrm{e}^{-\mathrm{i}tx_2}}{\mathrm{i}t}\,f(t)\,\mathrm{d}t.
    $$

*证明*：由 $|\mathrm{e}^{\mathrm{i}\alpha} - 1| \leqslant |\alpha|$ 知被积函数绝对值以 $x_2 - x_1$ 为界，故可交换积分次序：

$$
\begin{aligned}
I_T &:= \frac{1}{2\pi}\int_{-T}^T \int_{-\infty}^{\infty} \frac{\mathrm{e}^{-\mathrm{i}tx_1} - \mathrm{e}^{-\mathrm{i}tx_2}}{\mathrm{i}t}\,\mathrm{e}^{\mathrm{i}tx}\,\mathrm{d}F(x)\,\mathrm{d}t \\
&= \int_{-\infty}^{\infty} \left\{\frac{1}{\pi}\int_0^T \left[\frac{\sin\big(t(x - x_1)\big)}{t} - \frac{\sin\big(t(x - x_2)\big)}{t}\right]\mathrm{d}t\right\}\mathrm{d}F(x) \\
&= \int_{-\infty}^{\infty} g(T, x, x_1, x_2)\,\mathrm{d}F(x).
\end{aligned}
$$

由 $g$ 的一致有界性与 Lebesgue 控制收敛定理，

$$
\begin{aligned}
\lim_{T \to \infty} I_T
&= \int_{-\infty}^{\infty} h(x, x_1, x_2)\,\mathrm{d}F(x) \\
&= \mathbb{P}(x_1 < \xi < x_2) + \frac{1}{2}\mathbb{P}(\xi = x_1 \text{ 或 } \xi = x_2).
\end{aligned}
$$

因 $x_1, x_2$ 是 $F$ 的连续点，$\mathbb{P}(\xi = x_1) = \mathbb{P}(\xi = x_2) = 0$，从而极限等于 $F(x_2) - F(x_1)$。

!!! theorem math-env numbered "定理 3.10（唯一性定理）"
    分布函数可由特征函数唯一确定；换言之，分布函数与特征函数之间一一对应。

*证明*：在逆转公式中取 $x_2 = x$（$F$ 的连续点），令 $y = x_1$ 沿 $F$ 的连续点趋向 $-\infty$，即由 $f(t)$ 唯一确定 $F(x)$。对 $F$ 的间断点，利用右连续性沿连续点取右极限即可唯一确定。

!!! theorem math-env numbered "定理 3.11（逆 Fourier 变换）"
    设 $f(t)$ 是分布函数 $F(x)$ 的特征函数，且绝对可积，即 $\int_{-\infty}^{\infty} |f(t)|\,\mathrm{d}t < \infty$，则 $F(x)$ 的导数处处存在且连续，从而对应的随机变量必为连续型，密度函数为

    $$
    p(x) = F'(x) = \frac{1}{2\pi}\int_{-\infty}^{\infty} \mathrm{e}^{-\mathrm{i}tx} f(t)\,\mathrm{d}t.
    $$

*证明思路*：先对任意 $x \in \mathbb{R}$ 取使 $x \pm \delta$ 均为连续点的 $\delta > 0$，由逆转公式与 $f$ 的绝对可积性得 $F(x+\delta) - F(x-\delta) = \frac{1}{2\pi}\int_{-\infty}^{\infty} \frac{\mathrm{e}^{-\mathrm{i}t(x-\delta)} - \mathrm{e}^{-\mathrm{i}t(x+\delta)}}{\mathrm{i}t}f(t)\,\mathrm{d}t$，令 $\delta \to 0$ 由控制收敛定理得 $F$ 处处连续；于是逆转公式对任意两点 $x, x + \Delta x$ 均适用，除以 $\Delta x$ 后再次用控制收敛定理即得 $F'(x) = \frac{1}{2\pi}\int_{-\infty}^{\infty} \mathrm{e}^{-\mathrm{i}tx}f(t)\,\mathrm{d}t$ 存在且连续。此外，此时还有 $\sup_{x\in\mathbb{R}}|p(x)| \leqslant \frac{1}{2\pi}\int_{-\infty}^{\infty}|f(t)|\,\mathrm{d}t$，故 $F$ 绝对连续。

对于取非负整数值的离散型随机变量 $\mathbb{P}(\xi = k) = p_k$（$k = 0, 1, \dots, n$，$n \leqslant \infty$），利用正交性 $\int_0^{2\pi}\mathrm{e}^{\mathrm{i}tm}\,\mathrm{d}t = 2\pi\delta_{m0}$，也可由特征函数 $f(t) = \sum_{k=0}^n \mathrm{e}^{\mathrm{i}tk}p_k$ 反解分布列：

$$
p_k = \frac{1}{2\pi}\int_0^{2\pi} \mathrm{e}^{-\mathrm{i}tk} f(t)\,\mathrm{d}t, \qquad k = 0, 1, \dots, n.
$$

#### 利用特征函数证明分布的可加性

结合性质 4（独立和特征函数等于乘积）与唯一性定理，可以一行推出常见分布的可加性：若 $\xi_1, \dots, \xi_k$ 相互独立，则

- **二项分布**：$\xi_j \sim \mathrm{B}(n_j, p) \implies \prod_{j=1}^k (p\mathrm{e}^{\mathrm{i}t} + q)^{n_j} = (p\mathrm{e}^{\mathrm{i}t} + q)^{\sum n_j} \implies \sum_{j=1}^k \xi_j \sim \mathrm{B}\!\left(\sum_{j=1}^k n_j,\; p\right)$。
- **泊松分布**：$\xi_j \sim \mathrm{P}(\lambda_j) \implies \prod_{j=1}^k \exp\{\lambda_j(\mathrm{e}^{\mathrm{i}t} - 1)\} = \exp\!\left\{\left(\sum \lambda_j\right)(\mathrm{e}^{\mathrm{i}t} - 1)\right\} \implies \sum_{j=1}^k \xi_j \sim \mathrm{P}\!\left(\sum_{j=1}^k \lambda_j\right)$。
- **正态分布**：$\xi_j \sim \mathrm{N}(\mu_j, \sigma_j^2) \implies \sum_{j=1}^k \xi_j \sim \mathrm{N}\!\left(\sum_{j=1}^k \mu_j,\; \sum_{j=1}^k \sigma_j^2\right)$。

### 多元特征函数

!!! definition math-env numbered "定义 3.8（多元特征函数）"
    设 $n$ 维随机向量 $\boldsymbol{\xi} = (\xi_1, \dots, \xi_n)'$ 的分布函数为 $F(x_1, \dots, x_n)$，记 $\boldsymbol{t} = (t_1, \dots, t_n)' \in \mathbb{R}^n$，称

    $$
    f(\boldsymbol{t}) = f(t_1, \dots, t_n) = \mathbb{E}\mathrm{e}^{\mathrm{i}\boldsymbol{t}'\boldsymbol{\xi}} = \int_{\mathbb{R}^n} \mathrm{e}^{\mathrm{i}\boldsymbol{t}'\boldsymbol{x}}\,\mathrm{d}F(\boldsymbol{x})
    $$

    为 $\boldsymbol{\xi}$ 的**多元特征函数**。

多元特征函数同样具有一致连续性与唯一性定理，并具备以下常用性质：

!!! proposition math-env numbered "命题 3.8（多元特征函数的性质）"
    设 $\boldsymbol{\xi} = (\xi_1, \dots, \xi_n)'$ 的特征函数为 $f_{\boldsymbol{\xi}}(\boldsymbol{t}) = f(t_1, \dots, t_n)$：

    1. **线性组合**：$\eta = a_1\xi_1 + \cdots + a_n\xi_n$ 的特征函数为 $f_\eta(t) = f(a_1 t, \dots, a_n t)$。
    2. **边际子向量**：$k$ 维子向量 $(\xi_{l_1}, \dots, \xi_{l_k})'$ 的特征函数为将 $f(t_1, \dots, t_n)$ 中除 $t_{l_1}, \dots, t_{l_k}$ 外的其余分量全置 $0$ 所得函数。
    3. **仿射变换**：设 $\boldsymbol{L}$ 为 $m \times n$ 常数矩阵，$\boldsymbol{a} \in \mathbb{R}^m$，$\boldsymbol{\eta} = \boldsymbol{L}\boldsymbol{\xi} + \boldsymbol{a}$，则对 $\boldsymbol{t} \in \mathbb{R}^m$，

        $$
        f_{\boldsymbol{\eta}}(\boldsymbol{t}) = f_{\boldsymbol{\xi}}(\boldsymbol{L}'\boldsymbol{t})\,\mathrm{e}^{\mathrm{i}\boldsymbol{t}'\boldsymbol{a}}.
        $$

    4. **分量独立的充要条件**：$\xi_1, \dots, \xi_n$ 相互独立当且仅当对一切 $(t_1, \dots, t_n) \in \mathbb{R}^n$，

        $$
        f(t_1, \dots, t_n) = f_1(t_1) f_2(t_2) \cdots f_n(t_n),
        $$

        其中 $f_j$ 为 $\xi_j$ 的特征函数。
    5. **子向量独立的充要条件**：子向量 $(\xi_1, \dots, \xi_k)'$ 与 $(\xi_{k+1}, \dots, \xi_n)'$ 相互独立，当且仅当它们的特征函数之积等于 $\boldsymbol{\xi}$ 的特征函数。
    6. **混合矩公式**：若 $\mathbb{E}\prod_{l=1}^m \xi_{i_l}$（$1 \leqslant m \leqslant n$）存在，则

        $$
        \left.\frac{\partial^m f(t_1, \dots, t_n)}{\partial t_{i_1}\partial t_{i_2}\cdots \partial t_{i_m}}\right|_{t_1=\cdots=t_n=0} = \mathrm{i}^m\,\mathbb{E}\prod_{l=1}^m \xi_{i_l}.
        $$

---

## 多元正态分布

### 密度函数、特征函数与奇异正态分布

第二章给出了 $\boldsymbol{\Sigma}$ 为 $n$ 阶正定对称矩阵时，$n$ 元正态分布 $\boldsymbol{\xi} \sim \mathrm{N}(\boldsymbol{\mu}, \boldsymbol{\Sigma})$ 的密度函数：

$$
p(\boldsymbol{x}) = \frac{1}{(2\pi)^{n/2}|\boldsymbol{\Sigma}|^{1/2}} \exp\!\left\{-\frac{1}{2}(\boldsymbol{x} - \boldsymbol{\mu})'\boldsymbol{\Sigma}^{-1}(\boldsymbol{x} - \boldsymbol{\mu})\right\}, \qquad \boldsymbol{x} \in \mathbb{R}^n.
$$

为求其特征函数，作对称正定分解 $\boldsymbol{\Sigma} = \boldsymbol{B}\boldsymbol{B}'$（如取 $\boldsymbol{B} = \boldsymbol{\Sigma}^{1/2}$），令 $\boldsymbol{\eta} = \boldsymbol{B}^{-1}(\boldsymbol{\xi} - \boldsymbol{\mu})$。由多维 Jacobi 变换，$\boldsymbol{\eta}$ 的密度为

$$
p_{\boldsymbol{\eta}}(\boldsymbol{y}) = p(\boldsymbol{x})|\boldsymbol{B}| = \frac{1}{(2\pi)^{n/2}}\exp\!\left\{-\frac{1}{2}\boldsymbol{y}'\boldsymbol{y}\right\} = \prod_{i=1}^n \frac{1}{\sqrt{2\pi}}\mathrm{e}^{-y_i^2/2},
$$

即 $\eta_1, \dots, \eta_n$ 独立同分布于 $\mathrm{N}(0, 1)$，故 $f_{\boldsymbol{\eta}}(\boldsymbol{t}) = \exp\big\{-\frac{1}{2}\boldsymbol{t}'\boldsymbol{t}\big\}$。再由 $\boldsymbol{\xi} = \boldsymbol{B}\boldsymbol{\eta} + \boldsymbol{\mu}$ 与命题 3.8 性质 3，得 $\boldsymbol{\xi}$ 的特征函数：

$$
\begin{aligned}
f_{\boldsymbol{\xi}}(\boldsymbol{t})
&= \mathrm{e}^{\mathrm{i}\boldsymbol{t}'\boldsymbol{\mu}}\,f_{\boldsymbol{\eta}}(\boldsymbol{B}'\boldsymbol{t}) \\
&= \exp\!\left\{\mathrm{i}\boldsymbol{\mu}'\boldsymbol{t} - \frac{1}{2}\boldsymbol{t}'\boldsymbol{\Sigma}\boldsymbol{t}\right\} \\
&= \exp\!\left\{\mathrm{i}\sum_{k=1}^n \mu_k t_k - \frac{1}{2}\sum_{j=1}^n \sum_{k=1}^n \sigma_{jk} t_j t_k\right\}.
\end{aligned}
$$

!!! remark math-env unnumbered "注（奇异正态分布 / 退化正态分布）"
    当 $\boldsymbol{\Sigma}$ 仅为非负定对称矩阵（秩 $r < n$）时，密度函数因 $|\boldsymbol{\Sigma}| = 0$ 而无意义，但特征函数 $\exp\big\{\mathrm{i}\boldsymbol{\mu}'\boldsymbol{t} - \frac{1}{2}\boldsymbol{t}'\boldsymbol{\Sigma}\boldsymbol{t}\big\}$ 仍然良定义：令 $\boldsymbol{\Sigma} = \boldsymbol{B}\boldsymbol{B}'$、$\boldsymbol{\xi} \sim \mathrm{N}(\boldsymbol{0}, \boldsymbol{I}_n)$，则 $\boldsymbol{\eta} = \boldsymbol{B}\boldsymbol{\xi} + \boldsymbol{\mu}$ 恰以此为特征函数。此时称其为**奇异正态分布（singular normal distribution）**或**退化正态分布**，概率质量集中在 $r$ 维子空间上。因此常用特征函数来统一定义一般多元正态分布。

### 多元正态分布的性质

以下总假定 $\boldsymbol{\xi} = (\xi_1, \dots, \xi_n)' \sim \mathrm{N}(\boldsymbol{\mu}, \boldsymbol{\Sigma})$。

!!! theorem math-env numbered "定理 3.12（多元正态分布的基本性质）"
    1. **边际正态性**：$\boldsymbol{\xi}$ 的任意子向量 $(\xi_{l_1}, \dots, \xi_{l_k})'$ 仍服从正态分布 $\mathrm{N}(\tilde{\boldsymbol{\mu}}, \tilde{\boldsymbol{\Sigma}})$，其中 $\tilde{\boldsymbol{\mu}} = (\mu_{l_1}, \dots, \mu_{l_k})'$，$\tilde{\boldsymbol{\Sigma}}$ 为 $\boldsymbol{\Sigma}$ 取第 $l_1, \dots, l_k$ 行与第 $l_1, \dots, l_k$ 列交叉所得的 $k$ 阶子矩阵。特别地，单个分量 $\xi_j \sim \mathrm{N}(\mu_j, \sigma_{jj})$。
    2. **参数的矩意义**：$\boldsymbol{\xi}$ 的均值向量为 $\mathbb{E}\boldsymbol{\xi} = \boldsymbol{\mu}$，协方差矩阵为 $\mathrm{Cov}(\boldsymbol{\xi}) = \boldsymbol{\Sigma}$。即多元正态分布由前两阶矩完全确定。
    3. **分量独立与两两不相关等价**：$\xi_1, \dots, \xi_n$ 相互独立 $\iff$ 它们两两不相关（$\sigma_{ij} = 0, \forall i \neq j$）。
    4. **子向量独立判别**：将 $\boldsymbol{\xi}$ 分块为 $(\boldsymbol{\xi}_1', \boldsymbol{\xi}_2')'$，相应地将 $\boldsymbol{\Sigma}$ 分块为

        $$
        \boldsymbol{\Sigma} = \begin{pmatrix} \boldsymbol{\Sigma}_{11} & \boldsymbol{\Sigma}_{12} \\ \boldsymbol{\Sigma}_{21} & \boldsymbol{\Sigma}_{22} \end{pmatrix},
        $$

        则子向量 $\boldsymbol{\xi}_1$ 与 $\boldsymbol{\xi}_2$ 相互独立的充要条件是互协方差矩阵 $\boldsymbol{\Sigma}_{12} = \boldsymbol{0}$。
    5. **线性组合刻画**：$\boldsymbol{\xi} \sim \mathrm{N}(\boldsymbol{\mu}, \boldsymbol{\Sigma})$ 的充要条件是其分量的任意非退化线性组合均服从一元正态分布，即对任意 $\boldsymbol{l} = (l_1, \dots, l_n)' \neq \boldsymbol{0}$，

        $$
        \boldsymbol{\xi} \sim \mathrm{N}(\boldsymbol{\mu}, \boldsymbol{\Sigma}) \iff \zeta = \boldsymbol{l}'\boldsymbol{\xi} \sim \mathrm{N}(\boldsymbol{l}'\boldsymbol{\mu},\; \boldsymbol{l}'\boldsymbol{\Sigma}\boldsymbol{l}).
        $$

    6. **线性变换不变性**：设 $\boldsymbol{C}$ 为 $m \times n$ 常数矩阵，则 $\boldsymbol{\eta} = \boldsymbol{C}\boldsymbol{\xi} \sim \mathrm{N}(\boldsymbol{C}\boldsymbol{\mu},\; \boldsymbol{C}\boldsymbol{\Sigma}\boldsymbol{C}')$。

*证明要点*：

- 性质 1：由命题 3.8 性质 2，将其余 $t_i$ 置 $0$ 得 $\tilde{f}(\tilde{\boldsymbol{t}}) = \exp\big\{\mathrm{i}\tilde{\boldsymbol{\mu}}'\tilde{\boldsymbol{t}} - \frac{1}{2}\tilde{\boldsymbol{t}}'\tilde{\boldsymbol{\Sigma}}\tilde{\boldsymbol{t}}\big\}$，由唯一性定理即得。
- 性质 2：对特征函数求二阶混合偏导 $\frac{\partial^2 f}{\partial t_j \partial t_k}\big|_{\boldsymbol{t}=\boldsymbol{0}} = -\sigma_{jk} - \mu_j\mu_k$，由命题 3.8 性质 6 得 $\mathbb{E}(\xi_j\xi_k) = \sigma_{jk} + \mu_j\mu_k$，故 $\mathrm{Cov}(\xi_j, \xi_k) = \sigma_{jk}$。
- 性质 3 与 4：分别利用多元特征函数在 $\sigma_{ij} = 0$（或 $\boldsymbol{\Sigma}_{12} = \boldsymbol{0}$）时二次型 $\boldsymbol{t}'\boldsymbol{\Sigma}\boldsymbol{t}$ 拆分为独立项之和，从而 $f_{\boldsymbol{\xi}}$ 分解为边际特征函数之积，再由命题 3.8 性质 4 与 5 即得。
- 性质 5：必要性由 $f_\zeta(u) = f_{\boldsymbol{\xi}}(u\boldsymbol{l}) = \exp\big\{\mathrm{i}(\boldsymbol{\mu}'\boldsymbol{l})u - \frac{1}{2}(\boldsymbol{l}'\boldsymbol{\Sigma}\boldsymbol{l})u^2\big\}$ 立得；充分性在 $f_\zeta(u)$ 表达式中取 $u = 1$ 即得 $f_{\boldsymbol{\xi}}(\boldsymbol{l}) = \exp\big\{\mathrm{i}\boldsymbol{\mu}'\boldsymbol{l} - \frac{1}{2}\boldsymbol{l}'\boldsymbol{\Sigma}\boldsymbol{l}\big\}$，对一切 $\boldsymbol{l}$ 成立。
- 性质 6：直接计算 $f_{\boldsymbol{\eta}}(\boldsymbol{t}) = f_{\boldsymbol{\xi}}(\boldsymbol{C}'\boldsymbol{t}) = \exp\big\{\mathrm{i}(\boldsymbol{C}\boldsymbol{\mu})'\boldsymbol{t} - \frac{1}{2}\boldsymbol{t}'(\boldsymbol{C}\boldsymbol{\Sigma}\boldsymbol{C}')\boldsymbol{t}\big\}$。

由性质 6 可以推出数理统计中极为常用的三个推论：

!!! proposition math-env numbered "推论 3.1（正交变换与二次型的 $\chi^2$ 分布）"
    1. **正交对角化**：若 $\boldsymbol{\xi} \sim \mathrm{N}(\boldsymbol{\mu}, \boldsymbol{\Sigma})$，则存在正交矩阵 $\boldsymbol{U}$（其行向量为 $\boldsymbol{\Sigma}$ 的标准正交特征向量，使 $\boldsymbol{U}\boldsymbol{\Sigma}\boldsymbol{U}' = \mathrm{diag}(d_1, \dots, d_n)$），使得 $\boldsymbol{\eta} = \boldsymbol{U}\boldsymbol{\xi}$ 的各分量相互独立，均值向量为 $\boldsymbol{U}\boldsymbol{\mu}$，各分量方差为 $\boldsymbol{\Sigma}$ 的特征值 $d_1, \dots, d_n$。
    2. **正交不变性**：若 $\boldsymbol{\xi} \sim \mathrm{N}(\boldsymbol{\mu}, \sigma^2 \boldsymbol{I}_n)$ 且 $\boldsymbol{U}$ 为正交矩阵，则 $\boldsymbol{U}\boldsymbol{\xi} \sim \mathrm{N}(\boldsymbol{U}\boldsymbol{\mu}, \sigma^2 \boldsymbol{I}_n)$，即正交变换保持多元正态变量的独立性与同方差性不变。
    3. **马氏距离平方的分布**：若 $\boldsymbol{\xi} \sim \mathrm{N}(\boldsymbol{\mu}, \boldsymbol{\Sigma})$ 且 $\boldsymbol{\Sigma}$ 正定，则

        $$
        (\boldsymbol{\xi} - \boldsymbol{\mu})'\boldsymbol{\Sigma}^{-1}(\boldsymbol{\xi} - \boldsymbol{\mu}) \sim \chi^2(n).
        $$

*推论 3 证明*：作分解 $\boldsymbol{\Sigma} = \boldsymbol{B}\boldsymbol{B}'$（$\boldsymbol{B}$ 可逆），令 $\boldsymbol{\zeta} = \boldsymbol{B}^{-1}(\boldsymbol{\xi} - \boldsymbol{\mu})$。由线性变换不变性，$\boldsymbol{\zeta} \sim \mathrm{N}(\boldsymbol{0}, \boldsymbol{I}_n)$，各分量独立且均服从 $\mathrm{N}(0, 1)$，于是 $(\boldsymbol{\xi} - \boldsymbol{\mu})'\boldsymbol{\Sigma}^{-1}(\boldsymbol{\xi} - \boldsymbol{\mu}) = \boldsymbol{\zeta}'\boldsymbol{\zeta} = \sum_{i=1}^n \zeta_i^2 \sim \chi^2(n)$。

### 多元正态分布的条件分布

!!! theorem math-env numbered "定理 3.13（多元正态的条件分布）"
    设 $\boldsymbol{\xi} = (\boldsymbol{\xi}_1', \boldsymbol{\xi}_2')' \sim \mathrm{N}(\boldsymbol{\mu}, \boldsymbol{\Sigma})$ 非奇异（$|\boldsymbol{\Sigma}| \neq 0$，从而 $|\boldsymbol{\Sigma}_{11}| \neq 0$），均值分块为 $\boldsymbol{\mu} = (\boldsymbol{\mu}_1', \boldsymbol{\mu}_2')'$，协方差矩阵分块同定理 3.12。则在给定 $\boldsymbol{\xi}_1 = \boldsymbol{x}_1$ 的条件下，$\boldsymbol{\xi}_2$ 的条件分布仍为正态分布 $\mathrm{N}(\boldsymbol{\mu}_{2\cdot 1}, \boldsymbol{\Sigma}_{22\cdot 1})$，其中条件数学期望与条件协方差矩阵分别为

    $$
    \boldsymbol{\mu}_{2\cdot 1} = \mathbb{E}(\boldsymbol{\xi}_2 \mid \boldsymbol{\xi}_1 = \boldsymbol{x}_1) = \boldsymbol{\mu}_2 + \boldsymbol{\Sigma}_{21}\boldsymbol{\Sigma}_{11}^{-1}(\boldsymbol{x}_1 - \boldsymbol{\mu}_1),
    $$

    $$
    \boldsymbol{\Sigma}_{22\cdot 1} = \boldsymbol{\Sigma}_{22} - \boldsymbol{\Sigma}_{21}\boldsymbol{\Sigma}_{11}^{-1}\boldsymbol{\Sigma}_{12}.
    $$

*证明*：构造线性变换 $\boldsymbol{\eta}_1 = \boldsymbol{\xi}_1$、$\boldsymbol{\eta}_2 = \boldsymbol{T}\boldsymbol{\xi}_1 + \boldsymbol{\xi}_2$，选取矩阵 $\boldsymbol{T}$ 使 $\boldsymbol{\eta}_1$ 与 $\boldsymbol{\eta}_2$ 独立。由互协方差条件

$$
\mathrm{Cov}(\boldsymbol{\eta}_1, \boldsymbol{\eta}_2) = \boldsymbol{\Sigma}_{11}\boldsymbol{T}' + \boldsymbol{\Sigma}_{12} = \boldsymbol{0},
$$

解得 $\boldsymbol{T} = -\boldsymbol{\Sigma}_{21}\boldsymbol{\Sigma}_{11}^{-1}$。此时变换矩阵 $\begin{pmatrix} \boldsymbol{I} & \boldsymbol{0} \\ -\boldsymbol{\Sigma}_{21}\boldsymbol{\Sigma}_{11}^{-1} & \boldsymbol{I} \end{pmatrix}$ 的行列式为 $1$，且

$$
\begin{aligned}
\mathbb{E}\boldsymbol{\eta}_2 &= \boldsymbol{\mu}_2 - \boldsymbol{\Sigma}_{21}\boldsymbol{\Sigma}_{11}^{-1}\boldsymbol{\mu}_1, \\
\mathrm{Cov}(\boldsymbol{\eta}_2) &= \boldsymbol{\Sigma}_{22} - \boldsymbol{\Sigma}_{21}\boldsymbol{\Sigma}_{11}^{-1}\boldsymbol{\Sigma}_{12}.
\end{aligned}
$$

由 $\boldsymbol{\eta}_1$ 与 $\boldsymbol{\eta}_2$ 独立及 Jacobi 行列式为 $1$，得 $p_{\boldsymbol{\xi}}(\boldsymbol{x}_1, \boldsymbol{x}_2) = p_{\boldsymbol{\eta}_1}(\boldsymbol{x}_1)\,p_{\boldsymbol{\eta}_2}(\boldsymbol{x}_2 - \boldsymbol{\Sigma}_{21}\boldsymbol{\Sigma}_{11}^{-1}\boldsymbol{x}_1)$，从而

$$
\begin{aligned}
p_{\boldsymbol{\xi}_2 \mid \boldsymbol{\xi}_1}(\boldsymbol{x}_2 \mid \boldsymbol{\xi}_1 = \boldsymbol{x}_1)
&= \frac{p_{\boldsymbol{\xi}}(\boldsymbol{x}_1, \boldsymbol{x}_2)}{p_{\boldsymbol{\xi}_1}(\boldsymbol{x}_1)} \\
&= p_{\boldsymbol{\eta}_2}\!\left(\boldsymbol{x}_2 - \boldsymbol{\Sigma}_{21}\boldsymbol{\Sigma}_{11}^{-1}\boldsymbol{x}_1\right),
\end{aligned}
$$

这正是 $\mathrm{N}\big(\boldsymbol{\mu}_2 + \boldsymbol{\Sigma}_{21}\boldsymbol{\Sigma}_{11}^{-1}(\boldsymbol{x}_1 - \boldsymbol{\mu}_1),\; \boldsymbol{\Sigma}_{22} - \boldsymbol{\Sigma}_{21}\boldsymbol{\Sigma}_{11}^{-1}\boldsymbol{\Sigma}_{12}\big)$ 的密度函数。

!!! remark math-env unnumbered "注（线性回归与二元特例）"
    - 对多元正态分布，回归函数 $\mathbb{E}(\boldsymbol{\xi}_2 \mid \boldsymbol{\xi}_1)$ 是 $\boldsymbol{\xi}_1$ 的线性函数，条件协方差矩阵 $\boldsymbol{\Sigma}_{22\cdot 1}$ 与 $\boldsymbol{\xi}_1$ 无关，且 $\boldsymbol{\xi}_1$ 与残差 $\boldsymbol{\xi}_2 - \boldsymbol{\Sigma}_{21}\boldsymbol{\Sigma}_{11}^{-1}\boldsymbol{\xi}_1$ 相互独立。
    - 二元情形 $(\xi_1, \xi_2) \sim \mathrm{N}(\mu_1, \mu_2, \sigma_1^2, \sigma_2^2, r)$ 代入上式，立即还原为 $\mathbb{E}(\xi_2 \mid \xi_1 = x_1) = \mu_2 + r\frac{\sigma_2}{\sigma_1}(x_1 - \mu_1)$ 与条件方差 $\sigma_2^2(1 - r^2)$。

---

## 相关笔记

- 数学分析的[含参变量积分](../analysis/15-parametric-integrals.md)为特征函数在积分号下求导得到各阶矩提供理论依据。
- 研究记录[卷积：从数学到深度学习](../../notes/convolution.md)从 Fourier 变换与卷积定理角度解释了独立随机变量之和的分布与特征函数乘积。
