---
title: 极限定理
up: 03-numerical-characteristics-and-characteristic-functions.md
tags:
  - 概率论
  - 大数定律
  - 中心极限定理
  - 收敛性
---

# 第四章：极限定理

> 前三章讨论的都是有限个随机变量的分布与数字特征，而概率论之所以能刻画大量重复试验中的统计规律，靠的正是随机变量序列在样本量趋于无穷时的极限行为。本章围绕三条主线展开：大数定律刻画样本均值向期望稳定的规律（弱大数定律对应依概率收敛，强大数定律对应以概率 1 收敛），中心极限定理刻画标准化部分和向正态分布逼近的规律（对应依分布收敛），同时系统梳理四种随机收敛模式及其相互关系。

!!! note math-env unnumbered "记号与约定"
    - 本章中随机变量序列 $\{\xi_n\}_{n \geqslant 1}$ 的部分和统一记为 $S_n = \sum_{k=1}^n \xi_k$，样本均值记为 $\bar{\xi}_n = S_n / n$。
    - 标准正态分布函数记为 $\Phi(x) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{x} \mathrm{e}^{-t^2/2}\,\mathrm{d}t$。
    - 示性函数记为 $I_A$ 或 $I\{A\}$：事件 $A$ 发生时取 $1$，否则取 $0$。
    - 粗体字母 $\boldsymbol{\xi}, \boldsymbol{x}, \boldsymbol{\lambda}$ 表示列向量，向量范数 $\|\boldsymbol{x}\| = \big(\sum_{i=1}^p x_i^2\big)^{1/2}$ 为欧氏范数。

---

## 弱大数定律与依概率收敛

### 弱大数定律

频率稳定性在公理化体系里需要一个严格的数学表述：在独立重复试验中，事件发生的频率 $S_n/n$ 与概率 $p$ 的偏差超过任意正数 $\varepsilon$ 的概率，随着试验次数 $n$ 增大趋于 $0$。最早给出这一结果的是伯努利。

!!! theorem math-env numbered "定理 4.1（伯努利弱大数定律）"
    设 $\{\xi_n\}_{n \geqslant 1}$ 独立同分布，且 $\xi_1 \sim \text{0-1}(p)$（$0 < p < 1$），$S_n = \sum_{k=1}^n \xi_k$。则对任意 $\varepsilon > 0$，有

    $$
    \lim_{n \to \infty} \mathbb{P}\left(\left|\frac{S_n}{n} - p\right| \geqslant \varepsilon\right) = 0.
    $$

*证明*：$\mathbb{E}(S_n/n) = p$，$\mathrm{Var}(S_n/n) = \frac{p(1-p)}{n}$。由切比雪夫不等式，

$$
\begin{aligned}
0 \leqslant \mathbb{P}\left(\left|\frac{S_n}{n} - p\right| \geqslant \varepsilon\right)
&\leqslant \frac{\mathrm{Var}(S_n/n)}{\varepsilon^2} \\
&= \frac{p(1-p)}{n\varepsilon^2} \xrightarrow{n \to \infty} 0. \qquad \square
\end{aligned}
$$

把这种“经适当缩放和平移后的部分和在概率意义下趋于稳定”的现象抽象出来，就得到一般的弱大数定律定义。

!!! definition math-env numbered "定义 4.1（弱大数定律）"
    设 $\{\xi_n\}_{n \geqslant 1}$ 为随机变量序列，$S_n = \sum_{k=1}^n \xi_k$。若存在常数列 $\{a_n\}$（$a_n > 0$）和 $\{b_n\}$，使得对任意 $\varepsilon > 0$，均有

    $$
    \lim_{n \to \infty} \mathbb{P}\left(\left|\frac{S_n}{a_n} - b_n\right| \geqslant \varepsilon\right) = 0,
    $$

    则称 $\{\xi_n\}$ 服从**弱大数定律（weak law of large numbers, WLLN）**。

伯努利弱大数定律的证明只用到了方差与切比雪夫不等式，并不依赖两点分布的具体形式，因此可以推广到一般独立随机变量序列。

!!! theorem math-env numbered "定理 4.2（切比雪夫弱大数定律）"
    设 $\{\xi_n\}_{n \geqslant 1}$ 为相互独立的随机变量序列，$\mathbb{E}\xi_n = \mu_n$，$\mathrm{Var}\,\xi_n = \sigma_n^2$。若

    $$
    \lim_{n \to \infty} \frac{1}{n^2} \sum_{k=1}^n \sigma_k^2 = 0,
    $$

    则对任意 $\varepsilon > 0$，有

    $$
    \lim_{n \to \infty} \mathbb{P}\left(\left|\frac{S_n}{n} - \frac{1}{n}\sum_{k=1}^n \mu_k\right| \geqslant \varepsilon\right) = 0.
    $$

*证明*：记 $\bar{\mu}_n = \frac{1}{n}\sum_{k=1}^n \mu_k$。由独立性，$\mathrm{Var}(S_n/n) = \frac{1}{n^2}\sum_{k=1}^n \sigma_k^2$。应用切比雪夫不等式即得

$$
\begin{aligned}
\mathbb{P}\left(\left|\frac{S_n}{n} - \bar{\mu}_n\right| \geqslant \varepsilon\right)
&\leqslant \frac{\mathrm{Var}(S_n/n)}{\varepsilon^2} \\
&= \frac{1}{n^2 \varepsilon^2}\sum_{k=1}^n \sigma_k^2 \xrightarrow{n \to \infty} 0. \qquad \square
\end{aligned}
$$

!!! note math-env unnumbered "注（马尔可夫弱大数定律）"
    定理 4.2 的证明只用到了 $\mathrm{Var}\,S_n = \sum_{k=1}^n \mathrm{Var}\,\xi_k$，因此“相互独立”可以放宽为“两两不相关”。更一般地，即使取消不相关假设，只要满足马尔可夫条件 $\frac{1}{n^2}\mathrm{Var}\,S_n \to 0$，同样有 $\frac{S_n - \mathbb{E}S_n}{n} \xrightarrow{P} 0$，这称为**马尔可夫弱大数定律**。

切比雪夫弱大数定律要求二阶矩存在。在独立同分布情形下，仅要求一阶矩有限就能保证弱大数定律成立，这需要借助截尾技巧去掉极端大值的影响。

!!! theorem math-env numbered "定理 4.3（辛钦弱大数定律）"
    设 $\{\xi_n\}_{n \geqslant 1}$ 独立同分布，且 $\mathbb{E}|\xi_1| < \infty$，记 $\mathbb{E}\xi_1 = \mu$。则对任意 $\varepsilon > 0$，有

    $$
    \lim_{n \to \infty} \mathbb{P}\left(\left|\frac{S_n}{n} - \mu\right| \geqslant \varepsilon\right) = 0.
    $$

*证明（截尾法）*：取单调趋于无穷的正数列 $\{c_n\}$，满足 $c_n \uparrow \infty$ 且 $c_n / n \to 0$（例如 $c_n = \sqrt{n}$）。对每个 $k = 1, \dots, n$，作截尾分解 $\xi_k = \eta_k + \zeta_k$，其中

$$
\eta_k = \xi_k I\{|\xi_k| \leqslant c_n\}, \qquad \zeta_k = \xi_k I\{|\xi_k| > c_n\}.
$$

分别记 $S_n^{(1)} = \sum_{k=1}^n \eta_k$，$S_n^{(2)} = \sum_{k=1}^n \zeta_k$。对任意 $\varepsilon > 0$，有

$$
\begin{aligned}
\mathbb{P}\left(\left|\frac{S_n}{n} - \mu\right| \geqslant \varepsilon\right)
&\leqslant \mathbb{P}\left(\left|\frac{S_n^{(1)} - \mathbb{E}S_n^{(1)}}{n}\right| \geqslant \frac{\varepsilon}{2}\right) \\
&\quad + \mathbb{P}\left(\left|\frac{S_n^{(2)} - \mathbb{E}S_n^{(2)}}{n}\right| \geqslant \frac{\varepsilon}{2}\right).
\end{aligned}
$$

对第一项，由于 $\eta_1, \dots, \eta_n$ 独立同分布且 $|\eta_k| \leqslant c_n$，由切比雪夫不等式得

$$
\begin{aligned}
\mathbb{P}\left(\left|\frac{S_n^{(1)} - \mathbb{E}S_n^{(1)}}{n}\right| \geqslant \frac{\varepsilon}{2}\right)
&\leqslant \frac{4\,\mathrm{Var}\,\eta_1}{n\varepsilon^2} \leqslant \frac{4\,\mathbb{E}\eta_1^2}{n\varepsilon^2} \\
&\leqslant \frac{4 c_n}{n\varepsilon^2}\,\mathbb{E}|\xi_1| \xrightarrow{n \to \infty} 0.
\end{aligned}
$$

对第二项，由马尔可夫不等式与三角不等式，

$$
\begin{aligned}
\mathbb{P}\left(\left|\frac{S_n^{(2)} - \mathbb{E}S_n^{(2)}}{n}\right| \geqslant \frac{\varepsilon}{2}\right)
&\leqslant \frac{2}{n\varepsilon}\,\mathbb{E}\left|S_n^{(2)} - \mathbb{E}S_n^{(2)}\right| \\
&\leqslant \frac{4}{\varepsilon}\,\mathbb{E}|\zeta_1|
= \frac{4}{\varepsilon}\,\mathbb{E}\big(|\xi_1| I\{|\xi_1| > c_n\}\big).
\end{aligned}
$$

因为 $\mathbb{E}|\xi_1| < \infty$ 且 $c_n \to \infty$，尾部期望 $\mathbb{E}\big(|\xi_1| I\{|\xi_1| > c_n\}\big) \to 0$。两项均趋于 $0$，定理得证。$\square$

---

### 依概率收敛与 $L_r$ 收敛

弱大数定律中出现的收敛方式就是依概率收敛。

!!! definition math-env numbered "定义 4.2（依概率收敛）"
    设 $\{\xi_n\}_{n \geqslant 1}$ 与 $\xi$ 是定义在同一概率空间上的随机变量。若对任意 $\varepsilon > 0$，均有

    $$
    \lim_{n \to \infty} \mathbb{P}(|\xi_n - \xi| \geqslant \varepsilon) = 0,
    $$

    则称 $\{\xi_n\}$ **依概率收敛（convergence in probability）**于 $\xi$，记作 $\xi_n \xrightarrow{P} \xi$（或 $\operatorname{p-lim}_{n \to \infty} \xi_n = \xi$）。

    对于 $p$ 维随机向量列 $\{\boldsymbol{\xi}_n\}$ 与 $\boldsymbol{\xi}$，若 $\|\boldsymbol{\xi}_n - \boldsymbol{\xi}\| \xrightarrow{P} 0$，则称 $\boldsymbol{\xi}_n \xrightarrow{P} \boldsymbol{\xi}$；这等价于每个分量分别依概率收敛。

依概率收敛具有以下基本性质：

1. **极限几乎必然唯一**：若 $\xi_n \xrightarrow{P} \xi$ 且 $\xi_n \xrightarrow{P} \eta$，则 $\mathbb{P}(\xi = \eta) = 1$。

    *证明*：对任意 $m \geqslant 1$，有

    $$
    \mathbb{P}\left(|\xi - \eta| \geqslant \frac{1}{m}\right)
    \leqslant \mathbb{P}\left(|\xi_n - \xi| \geqslant \frac{1}{2m}\right)
    + \mathbb{P}\left(|\xi_n - \eta| \geqslant \frac{1}{2m}\right).
    $$

    令 $n \to \infty$ 得 $\mathbb{P}(|\xi - \eta| \geqslant 1/m) = 0$。从而

    $$
    \begin{aligned}
    \mathbb{P}(\xi \neq \eta)
    &= \mathbb{P}\left(\bigcup_{m=1}^{\infty} \left\{|\xi - \eta| \geqslant \frac{1}{m}\right\}\right) \\
    &\leqslant \sum_{m=1}^{\infty} \mathbb{P}\left(|\xi - \eta| \geqslant \frac{1}{m}\right) = 0. \qquad \square
    \end{aligned}
    $$

2. **连续映射保持依概率收敛**：若 $\xi_n \xrightarrow{P} \xi$，且 $g(x)$ 在 $\mathbb{R}$ 上连续，则 $g(\xi_n) \xrightarrow{P} g(\xi)$。更一般地，若 $\boldsymbol{\xi}_n \xrightarrow{P} \boldsymbol{\xi}$ 且 $g$ 在 $\mathbb{R}^p$ 上连续，则 $g(\boldsymbol{\xi}_n) \xrightarrow{P} g(\boldsymbol{\xi})$。

    *证明（一维情形）*：对任意 $\varepsilon > 0$ 与 $\eta > 0$，因 $\lim_{M \to \infty} \mathbb{P}(|\xi| > M) = 0$，可选 $M > 0$ 使 $\mathbb{P}(|\xi| > M) < \eta / 2$。由于 $g$ 在闭区间 $[-M-1, M+1]$ 上一致连续，存在 $\delta \in (0, 1)$ 使得当 $x, y \in [-M-1, M+1]$ 且 $|x - y| < \delta$ 时 $|g(x) - g(y)| < \varepsilon$。于是

    $$
    \begin{aligned}
    \mathbb{P}(|g(\xi_n) - g(\xi)| \geqslant \varepsilon)
    &\leqslant \mathbb{P}(|\xi| > M) + \mathbb{P}(|\xi| \leqslant M,\; |g(\xi_n) - g(\xi)| \geqslant \varepsilon) \\
    &\leqslant \frac{\eta}{2} + \mathbb{P}(|\xi_n - \xi| \geqslant \delta).
    \end{aligned}
    $$

    当 $n$ 充分大时 $\mathbb{P}(|\xi_n - \xi| \geqslant \delta) < \eta / 2$，故 $\mathbb{P}(|g(\xi_n) - g(\xi)| \geqslant \varepsilon) < \eta$。$\square$

下面的广义马尔可夫不等式常用来把尾概率估计转化为期望估计。

!!! lemma math-env numbered "引理 4.1（广义马尔可夫不等式）"
    设 $g(x)$ 是 $[0, \infty)$ 上的非负单调不减函数。对任意 $x > 0$（满足 $g(x) > 0$），若 $\mathbb{E}g(|\xi|) < \infty$，则

    $$
    \mathbb{P}(|\xi| \geqslant x) \leqslant \frac{\mathbb{E}g(|\xi|)}{g(x)}.
    $$

利用 $g(x) = \frac{x}{1+x}$ 这一有界递增函数，可以把依概率收敛刻画为单一数学期望趋于 $0$，说明依概率收敛可由度量 $d(\xi, \eta) = \mathbb{E}\frac{|\xi - \eta|}{1 + |\xi - \eta|}$ 诱导。

!!! theorem math-env numbered "定理 4.4（依概率收敛的等价度量刻画）"
    $\xi_n \xrightarrow{P} \xi$ 当且仅当

    $$
    \lim_{n \to \infty} \mathbb{E}\frac{|\xi_n - \xi|}{1 + |\xi_n - \xi|} = 0.
    $$

*证明*：函数 $g(x) = \frac{x}{1+x}$ 在 $[0, \infty)$ 上单调递增且取值于 $[0, 1)$。

- **充分性**：对任意 $\varepsilon > 0$，由引理 4.1 得

    $$
    \mathbb{P}(|\xi_n - \xi| \geqslant \varepsilon) \leqslant \frac{1 + \varepsilon}{\varepsilon}\,\mathbb{E}\frac{|\xi_n - \xi|}{1 + |\xi_n - \xi|} \xrightarrow{n \to \infty} 0.
    $$

- **必要性**：对任意 $\varepsilon > 0$，将期望拆分为 $\{|\xi_n - \xi| < \varepsilon\}$ 与 $\{|\xi_n - \xi| \geqslant \varepsilon\}$ 两部分：

    $$
    \begin{aligned}
    \mathbb{E}\frac{|\xi_n - \xi|}{1 + |\xi_n - \xi|}
    &= \mathbb{E}\left(\frac{|\xi_n - \xi|}{1 + |\xi_n - \xi|} I\{|\xi_n - \xi| < \varepsilon\}\right)
     + \mathbb{E}\left(\frac{|\xi_n - \xi|}{1 + |\xi_n - \xi|} I\{|\xi_n - \xi| \geqslant \varepsilon\}\right) \\
    &\leqslant \frac{\varepsilon}{1 + \varepsilon} + \mathbb{P}(|\xi_n - \xi| \geqslant \varepsilon).
    \end{aligned}
    $$

    令 $n \to \infty$ 得 $\limsup_{n \to \infty} \mathbb{E}\frac{|\xi_n - \xi|}{1 + |\xi_n - \xi|} \leqslant \frac{\varepsilon}{1 + \varepsilon}$。由 $\varepsilon > 0$ 的任意性即得结论。$\square$

借助向量形式的连续映射定理，依概率收敛对四则运算封闭，且**不要求**两个序列相互独立。

!!! proposition math-env numbered "命题 4.1（依概率收敛的四则运算）"
    设 $\xi_n \xrightarrow{P} \xi$，$\eta_n \xrightarrow{P} \eta$，则：

    1. $\xi_n \pm \eta_n \xrightarrow{P} \xi \pm \eta$；
    2. $\xi_n \eta_n \xrightarrow{P} \xi \eta$；
    3. 若 $\eta_n \xrightarrow{P} c$（$c \neq 0$ 为常数）且 $\eta_n \neq 0$，则 $\xi_n / \eta_n \xrightarrow{P} \xi / c$。

!!! note math-env unnumbered "注（样本方差的相合性）"
    设 $\{\xi_n\}$ 独立同分布，期望为 $\mu$，方差为 $\sigma^2 \in (0, \infty)$。由辛钦弱大数定律，样本均值 $\bar{\xi}_n \xrightarrow{P} \mu$ 且 $\frac{1}{n}\sum_{k=1}^n \xi_k^2 \xrightarrow{P} \mathbb{E}\xi_1^2 = \sigma^2 + \mu^2$。再结合命题 4.1 与连续映射，样本方差满足

    $$
    S_n^2 = \frac{1}{n - 1}\sum_{k=1}^n (\xi_k - \bar{\xi}_n)^2
    = \frac{n}{n - 1}\left(\frac{1}{n}\sum_{k=1}^n \xi_k^2 - \bar{\xi}_n^2\right)
    \xrightarrow{P} \sigma^2.
    $$

除了依概率收敛，在矩估计与均方逼近中还常用到 $L_r$ 收敛。

!!! definition math-env numbered "定义 4.3（$r$ 阶平均收敛 / $L_r$ 收敛）"
    设 $0 < r < \infty$，若随机变量序列 $\{\xi_n\}$ 与 $\xi$ 满足 $\mathbb{E}|\xi_n|^r < \infty$、$\mathbb{E}|\xi|^r < \infty$，且

    $$
    \lim_{n \to \infty} \mathbb{E}|\xi_n - \xi|^r = 0,
    $$

    则称 $\{\xi_n\}$ **$r$ 阶平均收敛**于 $\xi$，记作 $\xi_n \xrightarrow{L_r} \xi$。当 $r = 2$ 时称为**均方收敛（mean-square convergence）**。

由马尔可夫不等式，对任意 $\varepsilon > 0$ 有 $\mathbb{P}(|\xi_n - \xi| \geqslant \varepsilon) \leqslant \varepsilon^{-r}\,\mathbb{E}|\xi_n - \xi|^r$，因此

$$
\xi_n \xrightarrow{L_r} \xi \implies \xi_n \xrightarrow{P} \xi.
$$

但反过来不成立。例如取 $\mathbb{P}(\xi_n = n) = \frac{1}{\ln(n+3)}$，$\mathbb{P}(\xi_n = 0) = 1 - \frac{1}{\ln(n+3)}$：对任意 $\varepsilon > 0$，$\mathbb{P}(|\xi_n| \geqslant \varepsilon) = \frac{1}{\ln(n+3)} \to 0$，故 $\xi_n \xrightarrow{P} 0$；然而对任意 $r > 0$，$\mathbb{E}|\xi_n|^r = \frac{n^r}{\ln(n+3)} \to \infty$，因此 $\xi_n$ 不 $L_r$ 收敛于 $0$。

---

## 中心极限定理与依分布收敛

### 中心极限定理

大数定律说明了样本均值 $\bar{\xi}_n$ 趋于总体期望 $\mu$，但没有回答偏差 $\bar{\xi}_n - \mu$ 以多快的速度缩减、放大之后服从什么分布。**中心极限定理（central limit theorem, CLT）**给出的结论是：在相当宽泛的条件下，大量独立随机变量之和经中心化与标准化后，其分布近似于标准正态分布。

最早的结果针对二项分布，即独立重复伯努利试验的成功次数。

!!! theorem math-env numbered "定理 4.5（棣莫弗–拉普拉斯中心极限定理）"
    设 $S_n \sim \mathrm{B}(n, p)$（$0 < p < 1$，$q = 1 - p$），则对任意 $x \in \mathbb{R}$，有

    $$
    \lim_{n \to \infty} \mathbb{P}\left(\frac{S_n - np}{\sqrt{npq}} \leqslant x\right)
    = \Phi(x) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{x} \mathrm{e}^{-t^2 / 2}\,\mathrm{d}t.
    $$

!!! note math-env unnumbered "注（二项分布的正态逼近与泊松逼近）"
    对 $S_n \sim \mathrm{B}(n, p)$：当 $p$ 固定且不太靠近 $0$ 或 $1$、$n$ 较大时，使用正态逼近 $\mathrm{N}(np, npq)$ 精度良好；当 $p$ 很小（或很接近 $1$）而 $np$ 保持适中（$np_n \to \lambda > 0$）时，泊松逼近 $\mathrm{P}(np)$ 更为贴合。

一般中心极限定理的定义如下。

!!! definition math-env numbered "定义 4.4（中心极限定理）"
    设 $\{\xi_n\}_{n \geqslant 1}$ 为随机变量序列，$S_n = \sum_{k=1}^n \xi_k$。若存在常数列 $\{A_n\}$ 与 $\{B_n\}$（$B_n > 0$），使得对任意 $x \in \mathbb{R}$ 有

    $$
    \lim_{n \to \infty} \mathbb{P}\left(\frac{S_n - A_n}{B_n} \leqslant x\right) = \Phi(x),
    $$

    则称 $\{\xi_n\}$ 服从**中心极限定理**，其中 $A_n$ 称为**中心化因子**，$B_n$ 称为**正则化因子**。当 $\xi_n$ 的二阶矩存在时，通常取 $A_n = \mathbb{E}S_n$，$B_n = \sqrt{\mathrm{Var}\,S_n}$。

在独立同分布且方差有限的条件下，中心极限定理无须额外条件即成立。

!!! theorem math-env numbered "定理 4.6（林德伯格–莱维中心极限定理）"
    设 $\{\xi_n\}_{n \geqslant 1}$ 独立同分布，$\mathbb{E}\xi_1 = a$，$\mathrm{Var}\,\xi_1 = \sigma^2 \in (0, \infty)$。则对任意 $x \in \mathbb{R}$，有

    $$
    \lim_{n \to \infty} \mathbb{P}\left(\frac{S_n - na}{\sqrt{n}\sigma} \leqslant x\right) = \Phi(x).
    $$

    更一般地，若允许 $\sigma^2 = 0$（退化分布 $\mathrm{N}(0, 0)$ 理解为常数 $0$），则统一写成

    $$
    \frac{S_n - na}{\sqrt{n}} \xrightarrow{d} \mathrm{N}(0, \sigma^2).
    $$

*证明*：令 $\eta_k = \frac{\xi_k - a}{\sigma}$，则 $\{\eta_k\}$ 独立同分布，且 $\mathbb{E}\eta_1 = 0$，$\mathrm{Var}\,\eta_1 = 1$。设 $\eta_1$ 的特征函数为 $f(t)$，则标准化和 $Z_n = \frac{S_n - na}{\sqrt{n}\sigma} = \frac{1}{\sqrt{n}}\sum_{k=1}^n \eta_k$ 的特征函数为

$$
f_n(t) = \left[f\left(\frac{t}{\sqrt{n}}\right)\right]^n.
$$

由第三章特征函数的泰勒展开，因 $\mathbb{E}\eta_1^2 = 1 < \infty$，当 $u \to 0$ 时有

$$
f(u) = 1 + \mathrm{i}(\mathbb{E}\eta_1)u - \frac{1}{2}(\mathbb{E}\eta_1^2)u^2 + o(u^2) = 1 - \frac{u^2}{2} + o(u^2).
$$

对任意固定的 $t \in \mathbb{R}$，令 $u = t/\sqrt{n}$，当 $n$ 充分大时 $f(t/\sqrt{n}) \neq 0$，取主枝对数得

$$
\begin{aligned}
\ln f_n(t)
&= n \ln\left(1 - \frac{t^2}{2n} + o\left(\frac{1}{n}\right)\right) \\
&= n\left(-\frac{t^2}{2n} + o\left(\frac{1}{n}\right)\right)
= -\frac{t^2}{2} + o(1) \xrightarrow{n \to \infty} -\frac{t^2}{2}.
\end{aligned}
$$

故对任意 $t \in \mathbb{R}$，有 $\lim_{n \to \infty} f_n(t) = \mathrm{e}^{-t^2/2}$，而 $\mathrm{e}^{-t^2/2}$ 正是标准正态分布 $\mathrm{N}(0, 1)$ 的特征函数。由后文的逆极限定理（定理 4.13），$Z_n$ 的分布函数逐点收敛于 $\Phi(x)$。$\square$

当 $\{\xi_n\}$ 独立但**不同分布**时，中心极限定理成立的关键是不能由少数几个方差极大的项主导整个部分和。下面的林德伯格–费勒定理刻画了这一现象的充要条件。

!!! theorem math-env numbered "定理 4.7（林德伯格–费勒中心极限定理）"
    设 $\{\xi_n\}_{n \geqslant 1}$ 相互独立，$\mathbb{E}\xi_k = \mu_k$，$\mathrm{Var}\,\xi_k = \sigma_k^2 \in (0, \infty)$，$F_k(x)$ 为 $\xi_k$ 的分布函数，记 $B_n^2 = \sum_{k=1}^n \sigma_k^2$。则以下两条同时成立：

    1. **费勒（Feller）条件**：$\lim_{n \to \infty} \max_{1 \leqslant k \leqslant n} \frac{\sigma_k^2}{B_n^2} = 0$；
    2. **中心极限定理**：$\lim_{n \to \infty} \mathbb{P}\left(\frac{S_n - \mathbb{E}S_n}{B_n} \leqslant x\right) = \Phi(x)$（$\forall x \in \mathbb{R}$），

    当且仅当满足**林德伯格（Lindeberg）条件**：对任意 $\tau > 0$，有

    $$
    \lim_{n \to \infty} \frac{1}{B_n^2} \sum_{k=1}^n \int_{|x - \mu_k| \geqslant \tau B_n} (x - \mu_k)^2\,\mathrm{d}F_k(x) = 0.
    $$

林德伯格条件中的截尾积分有时不便直接计算，在实际验证中更常用它的一类充分条件：李雅普诺夫条件。

!!! theorem math-env numbered "定理 4.8（李雅普诺夫中心极限定理）"
    设 $\{\xi_n\}_{n \geqslant 1}$ 相互独立，$\mathbb{E}\xi_k = \mu_k$，$\mathrm{Var}\,\xi_k = \sigma_k^2 \in (0, \infty)$，$B_n^2 = \sum_{k=1}^n \sigma_k^2$。若存在 $\delta > 0$，使得

    $$
    \lim_{n \to \infty} \frac{1}{B_n^{2 + \delta}} \sum_{k=1}^n \mathbb{E}|\xi_k - \mu_k|^{2 + \delta} = 0,
    $$

    则 $\{\xi_n\}$ 满足林德伯格条件，从而服从中心极限定理：

    $$
    \lim_{n \to \infty} \mathbb{P}\left(\frac{S_n - \mathbb{E}S_n}{B_n} \leqslant x\right) = \Phi(x), \qquad \forall x \in \mathbb{R}.
    $$

*证明（李雅普诺夫条件蕴含林德伯格条件）*：对任意 $\tau > 0$，在区域 $|x - \mu_k| \geqslant \tau B_n$ 上有 $\frac{|x - \mu_k|^{\delta}}{(\tau B_n)^{\delta}} \geqslant 1$，故

$$
\begin{aligned}
\frac{1}{B_n^2} \sum_{k=1}^n \int_{|x - \mu_k| \geqslant \tau B_n} (x - \mu_k)^2\,\mathrm{d}F_k(x)
&\leqslant \frac{1}{\tau^{\delta} B_n^{2 + \delta}} \sum_{k=1}^n \int_{|x - \mu_k| \geqslant \tau B_n} |x - \mu_k|^{2 + \delta}\,\mathrm{d}F_k(x) \\
&\leqslant \frac{1}{\tau^{\delta} B_n^{2 + \delta}} \sum_{k=1}^n \mathbb{E}|\xi_k - \mu_k|^{2 + \delta} \xrightarrow{n \to \infty} 0. \qquad \square
\end{aligned}
$$

---

### 分布函数弱收敛与依分布收敛

中心极限定理的结论是分布函数逐点收敛。如果强行要求在一切 $x \in \mathbb{R}$ 上收敛，连最简单的退化序列 $\xi_n \equiv 1/n$ 都无法收敛到 $\xi \equiv 0$：因为 $F_n(0) = I\{0 \geqslant 1/n\} = 0$，而 $F(0) = I\{0 \geqslant 0\} = 1$，两者在跳跃点 $x = 0$ 处不相等，却在 $x \neq 0$ 处全部相等。因此，分布函数弱收敛只在极限分布函数的连续点上要求收敛。

!!! definition math-env numbered "定义 4.5（分布函数弱收敛与依分布收敛）"
    设 $\{F_n(x)\}_{n \geqslant 1}$ 与 $F(x)$ 是一维分布函数，$C(F)$ 表示 $F(x)$ 的全体连续点集合。若对任意 $x \in C(F)$，均有

    $$
    \lim_{n \to \infty} F_n(x) = F(x),
    $$

    则称 $\{F_n\}$ **弱收敛（weak convergence）**于 $F$，记作 $F_n \xrightarrow{w} F$。

    若随机变量序列 $\{\xi_n\}$ 与 $\xi$ 的分布函数分别为 $F_n$ 与 $F$，且 $F_n \xrightarrow{w} F$，则称 $\{\xi_n\}$ **依分布收敛（convergence in distribution）**于 $\xi$，记作 $\xi_n \xrightarrow{d} \xi$（或 $\xi_n \xrightarrow{\mathcal{L}} \xi$）。

!!! note math-env unnumbered "注"
    1. 分布函数列在实数轴上逐点收敛时，其极限未必仍是分布函数。例如 $F_n(x) = I\{x \geqslant n\}$ 满足 $\lim_{n \to \infty} F_n(x) = 0$，极限在 $+\infty$ 处不趋于 $1$，相当于质量“逃逸到了无穷远”。
    2. 依分布收敛只涉及各自的分布函数，因此 $\{\xi_n\}$ 与 $\xi$ **不需要**定义在同一个概率空间上。

依概率收敛与依分布收敛之间有如下关系。

!!! theorem math-env numbered "定理 4.9（依概率收敛与依分布收敛的关系）"
    1. 若 $\xi_n \xrightarrow{P} \xi$，则 $\xi_n \xrightarrow{d} \xi$；反之一般不成立。
    2. 当极限为常数 $c$ 时，两者等价：$\xi_n \xrightarrow{d} c \iff \xi_n \xrightarrow{P} c$。

*证明*：

1. 设 $x \in C(F)$，对任意 $\varepsilon > 0$，由事件包含关系

    $$
    \{\xi_n \leqslant x\} \subset \{\xi \leqslant x + \varepsilon\} \cup \{|\xi_n - \xi| > \varepsilon\},
    $$

    得 $F_n(x) \leqslant F(x + \varepsilon) + \mathbb{P}(|\xi_n - \xi| > \varepsilon)$。同理，由 $\{\xi \leqslant x - \varepsilon\} \subset \{\xi_n \leqslant x\} \cup \{|\xi_n - \xi| > \varepsilon\}$，得

    $$
    F(x - \varepsilon) - \mathbb{P}(|\xi_n - \xi| > \varepsilon) \leqslant F_n(x) \leqslant F(x + \varepsilon) + \mathbb{P}(|\xi_n - \xi| > \varepsilon).
    $$

    令 $n \to \infty$，利用 $\xi_n \xrightarrow{P} \xi$ 得

    $$
    F(x - \varepsilon) \leqslant \liminf_{n \to \infty} F_n(x) \leqslant \limsup_{n \to \infty} F_n(x) \leqslant F(x + \varepsilon).
    $$

    再令 $\varepsilon \downarrow 0$，由 $F$ 在 $x$ 处连续，即得 $\lim_{n \to \infty} F_n(x) = F(x)$。

    反例说明逆命题不成立：在区间 $[0, 1]$ 上取均匀分布，令 $\xi_n \equiv \xi = I_{[0, 1/2]}$，$\eta = I_{(1/2, 1]}$。显然 $\xi_n$ 与 $\eta$ 同服从 $\text{0-1}(1/2)$ 分布，故 $\xi_n \xrightarrow{d} \eta$；但 $|\xi_n - \eta| \equiv 1$，从而 $\mathbb{P}(|\xi_n - \eta| \geqslant 1/2) = 1 \not\to 0$。

2. 设 $\xi_n \xrightarrow{d} c$，常数 $c$ 的分布函数为 $F(x) = I\{x \geqslant c\}$，在 $x \neq c$ 处连续。对任意 $\varepsilon > 0$，点 $c - \varepsilon$ 与 $c + \varepsilon$ 都是 $F$ 的连续点，于是

    $$
    \begin{aligned}
    \mathbb{P}(|\xi_n - c| \geqslant \varepsilon)
    &\leqslant \mathbb{P}(\xi_n \leqslant c - \varepsilon) + \mathbb{P}(\xi_n > c + \varepsilon / 2) \\
    &= F_n(c - \varepsilon) + 1 - F_n(c + \varepsilon / 2) \\
    &\xrightarrow{n \to \infty} F(c - \varepsilon) + 1 - F(c + \varepsilon / 2) = 0 + 1 - 1 = 0.
    \end{aligned}
    $$

    故 $\xi_n \xrightarrow{P} c$。$\square$

把分布函数弱收敛与特征函数逐点收敛联系起来的桥梁，是两个赫利（Helly）定理。

!!! theorem math-env numbered "定理 4.10（赫利第一定理 / 选择定理）"
    任意分布函数列 $\{F_n(x)\}_{n \geqslant 1}$ 都存在子列 $\{F_{n_k}(x)\}$ 以及单调不减、右连续且取值在 $[0, 1]$ 的函数 $F(x)$，使得在 $F$ 的一切连续点处有 $\lim_{k \to \infty} F_{n_k}(x) = F(x)$。（注意极限函数 $F$ 未必满足 $F(-\infty) = 0$ 与 $F(+\infty) = 1$。）

!!! theorem math-env numbered "定理 4.11（赫利第二定理）"
    设分布函数列 $\{F_n\}$ 弱收敛于分布函数 $F$，则：

    1. 若 $g(x)$ 在闭区间 $[a, b]$ 上连续，且 $a, b \in C(F)$，则 $\lim_{n \to \infty} \int_a^b g(x)\,\mathrm{d}F_n(x) = \int_a^b g(x)\,\mathrm{d}F(x)$；
    2. 若 $g(x)$ 在 $\mathbb{R}$ 上有界连续，则

        $$
        \lim_{n \to \infty} \int_{-\infty}^{\infty} g(x)\,\mathrm{d}F_n(x) = \int_{-\infty}^{\infty} g(x)\,\mathrm{d}F(x).
        $$

借助赫利定理，可以建立分布函数弱收敛与特征函数收敛之间的完整对应，即莱维连续性定理（正极限定理）与逆极限定理。

!!! theorem math-env numbered "定理 4.12（莱维连续性定理 / 正极限定理）"
    设分布函数列 $\{F_n\}$ 与分布函数 $F$ 对应的特征函数分别为 $\{f_n(t)\}$ 与 $f(t)$。若 $F_n \xrightarrow{w} F$，则对任意 $t \in \mathbb{R}$ 有 $\lim_{n \to \infty} f_n(t) = f(t)$，且该收敛在任意有限闭区间 $[-T, T]$ 上一致成立。

!!! theorem math-env numbered "定理 4.13（逆极限定理）"
    设分布函数列 $\{F_n\}$ 的特征函数为 $\{f_n(t)\}$。若对任意 $t \in \mathbb{R}$ 极限 $\lim_{n \to \infty} f_n(t) = f(t)$ 存在，且极限函数 $f(t)$ 在 $t = 0$ 处连续，则 $f(t)$ 必为某个分布函数 $F(x)$ 的特征函数，且 $F_n \xrightarrow{w} F$。

把正、逆极限定理合在一起，就得到判别依分布收敛最常用的等价关系：对随机变量序列 $\{\xi_n\}$ 与 $\xi$（分布函数为 $F_n, F$，特征函数为 $f_n, f$），有

$$
F_n \xrightarrow{w} F \iff \xi_n \xrightarrow{d} \xi \iff \lim_{n \to \infty} f_n(t) = f(t),\quad \forall t \in \mathbb{R}.
$$

!!! note math-env unnumbered "注（特征函数法的两个典型应用）"
    1. **泊松逼近**：若 $\xi_n \sim \mathrm{B}(n, p_n)$ 且 $np_n \to \lambda > 0$，则 $f_n(t) = \big(1 + p_n(\mathrm{e}^{\mathrm{i}t} - 1)\big)^n \to \exp\big(\lambda(\mathrm{e}^{\mathrm{i}t} - 1)\big)$，由逆极限定理立刻得 $\xi_n \xrightarrow{d} \mathrm{P}(\lambda)$。
    2. **辛钦弱大数定律的特征函数证明**：设 $\{\xi_n\}$ 独立同分布，$\mathbb{E}\xi_1 = \mu$，特征函数为 $f(t)$。由一阶泰勒展开，$f(t) = 1 + \mathrm{i}\mu t + o(t)$（$t \to 0$），于是 $S_n/n$ 的特征函数满足 $\big[f(t/n)\big]^n = \big(1 + \frac{\mathrm{i}\mu t}{n} + o(1/n)\big)^n \to \mathrm{e}^{\mathrm{i}\mu t}$。这说明 $S_n/n \xrightarrow{d} \mu$，再由定理 4.9 的第 2 条即得 $S_n/n \xrightarrow{P} \mu$。

当随机变量序列的分布列或密度函数本身逐点收敛时，无需计算特征函数，也可直接推出依分布收敛（Scheffé 定理）。

!!! theorem math-env numbered "定理 4.14（分布列 / 密度函数逐点收敛蕴含依分布收敛）"
    1. **离散型**：设 $\{\xi_n\}$ 与 $\xi$ 取值于同一可数集 $\{x_j\}$，分布列分别为 $p_n(x_j)$ 与 $p(x_j)$。若对每个 $j$ 均有 $\lim_{n \to \infty} p_n(x_j) = p(x_j)$，则 $\xi_n \xrightarrow{d} \xi$。
    2. **连续型**：设 $\{\xi_n\}$ 与 $\xi$ 的密度函数分别为 $p_n(x)$ 与 $p(x)$。若对几乎处处 $x \in \mathbb{R}$ 有 $\lim_{n \to \infty} p_n(x) = p(x)$，则 $\xi_n \xrightarrow{d} \xi$。

*证明（连续型）*：记 $h_n(y) = \max\{p(y) - p_n(y), 0\}$，则 $0 \leqslant h_n(y) \leqslant p(y)$ 且 $h_n(y) \to 0$。由于 $\int_{-\infty}^{\infty} p(y)\,\mathrm{d}y = \int_{-\infty}^{\infty} p_n(y)\,\mathrm{d}y = 1$，有

$$
\int_{-\infty}^{\infty} |p(y) - p_n(y)|\,\mathrm{d}y
= 2 \int_{-\infty}^{\infty} h_n(y)\,\mathrm{d}y.
$$

由控制收敛定理，$\int_{-\infty}^{\infty} h_n(y)\,\mathrm{d}y \to 0$。从而对任意 $x \in \mathbb{R}$，

$$
|F(x) - F_n(x)|
= \left|\int_{-\infty}^{x} (p(y) - p_n(y))\,\mathrm{d}y\right|
\leqslant \int_{-\infty}^{\infty} |p(y) - p_n(y)|\,\mathrm{d}y \xrightarrow{n \to \infty} 0. \qquad \square
$$

作为直接推论，由于 $t(n)$ 分布的密度函数逐点收敛于标准正态密度，因此 $t(n) \xrightarrow{d} \mathrm{N}(0, 1)$。

---

### 依分布收敛的性质与多维推广

当极限分布函数连续（如正态分布）时，弱收敛会自动加强为全实轴上的一致收敛。

!!! theorem math-env numbered "定理 4.15（波利亚定理）"
    若 $F_n \xrightarrow{w} F$ 且极限分布函数 $F(x)$ 在 $\mathbb{R}$ 上处处连续，则收敛是全实轴一致的：

    $$
    \lim_{n \to \infty} \sup_{x \in \mathbb{R}} |F_n(x) - F(x)| = 0.
    $$

*证明*：对任意 $\varepsilon > 0$，取正整数 $m$ 使 $1/m < \varepsilon / 2$。因 $F$ 连续且单调不减，存在分点 $-\infty = x_0 < x_1 < \dots < x_{m-1} < x_m = +\infty$，使得 $F(x_k) = k/m$（$k = 1, \dots, m-1$）。对每个 $k = 1, \dots, m-1$，都有 $F_n(x_k) \to F(x_k)$，故存在 $N$ 使得当 $n \geqslant N$ 时

$$
\max_{1 \leqslant k \leqslant m-1} |F_n(x_k) - F(x_k)| < \frac{\varepsilon}{2}.
$$

对任意 $x \in \mathbb{R}$，必存在 $k$ 使 $x_{k-1} \leqslant x \leqslant x_k$。利用 $F_n$ 与 $F$ 的单调性，

$$
\begin{aligned}
F_n(x) - F(x) &\leqslant F_n(x_k) - F(x_{k-1}) = \big(F_n(x_k) - F(x_k)\big) + \frac{1}{m} < \varepsilon, \\
F_n(x) - F(x) &\geqslant F_n(x_{k-1}) - F(x_k) = \big(F_n(x_{k-1}) - F(x_{k-1})\big) - \frac{1}{m} > -\varepsilon.
\end{aligned}
$$

故当 $n \geqslant N$ 时 $\sup_{x \in \mathbb{R}} |F_n(x) - F(x)| < \varepsilon$。$\square$

!!! theorem math-env numbered "定理 4.16（连续映射定理）"
    若 $\xi_n \xrightarrow{d} \xi$，且 $g(x)$ 在 $\mathbb{R}$ 上连续，则 $g(\xi_n) \xrightarrow{d} g(\xi)$。

*证明*：对任意 $t \in \mathbb{R}$，实部 $\cos(t g(x))$ 与虚部 $\sin(t g(x))$ 都是 $\mathbb{R}$ 上的有界连续函数。由赫利第二定理（定理 4.11），

$$
\begin{aligned}
\mathbb{E}\mathrm{e}^{\mathrm{i}t g(\xi_n)}
&= \int_{-\infty}^{\infty} \mathrm{e}^{\mathrm{i}t g(x)}\,\mathrm{d}F_n(x) \\
&\xrightarrow{n \to \infty} \int_{-\infty}^{\infty} \mathrm{e}^{\mathrm{i}t g(x)}\,\mathrm{d}F(x)
= \mathbb{E}\mathrm{e}^{\mathrm{i}t g(\xi)}.
\end{aligned}
$$

由逆极限定理即得 $g(\xi_n) \xrightarrow{d} g(\xi)$。$\square$

!!! proposition math-env numbered "命题 4.2（线性变换下的弱收敛）"
    设 $F_n \xrightarrow{w} F$，实数列 $a_n \to a$，$b_n \to b$。若 $ax + b \in C(F)$，则 $\lim_{n \to \infty} F_n(a_n x + b_n) = F(ax + b)$。特别地，若 $\xi_n \xrightarrow{d} \xi$，则 $a_n \xi_n + b_n \xrightarrow{d} a\xi + b$。

将上述常数列换成依概率收敛于常数的随机变量列，便得到数理统计中最常用的工具之一：斯卢茨基引理。

!!! theorem math-env numbered "定理 4.17（斯卢茨基引理 / Slutsky's Lemma）"
    设 $\xi_n \xrightarrow{d} \xi$，$\eta_n \xrightarrow{d} c$（$c$ 为常数，等价于 $\eta_n \xrightarrow{P} c$），则（**不要求 $\xi_n$ 与 $\eta_n$ 独立**）：

    1. $\xi_n \pm \eta_n \xrightarrow{d} \xi \pm c$；
    2. $\xi_n \eta_n \xrightarrow{d} c\xi$；
    3. 当 $c \neq 0$ 且 $\eta_n \neq 0$ 时，$\xi_n / \eta_n \xrightarrow{d} \xi / c$。

*证明（以加法 $\xi_n + \eta_n \xrightarrow{d} \xi + c$ 为例）*：对任意 $t \in \mathbb{R}$，比较特征函数差值：

$$
\begin{aligned}
\left|\mathbb{E}\mathrm{e}^{\mathrm{i}t(\xi_n + \eta_n)} - \mathbb{E}\mathrm{e}^{\mathrm{i}t(\xi + c)}\right|
&\leqslant \left|\mathbb{E}\big[\mathrm{e}^{\mathrm{i}t\xi_n}(\mathrm{e}^{\mathrm{i}t\eta_n} - \mathrm{e}^{\mathrm{i}tc})\big]\right|
 + \left|\mathrm{e}^{\mathrm{i}tc}\big(\mathbb{E}\mathrm{e}^{\mathrm{i}t\xi_n} - \mathbb{E}\mathrm{e}^{\mathrm{i}t\xi}\big)\right| \\
&\leqslant \mathbb{E}\left|\mathrm{e}^{\mathrm{i}t(\eta_n - c)} - 1\right|
 + \left|\mathbb{E}\mathrm{e}^{\mathrm{i}t\xi_n} - \mathbb{E}\mathrm{e}^{\mathrm{i}t\xi}\right|.
\end{aligned}
$$

第二项由 $\xi_n \xrightarrow{d} \xi$ 趋于 $0$。对第一项，利用 $|\mathrm{e}^{\mathrm{i}u} - 1| \leqslant \min(|u|, 2)$，对任意 $\varepsilon > 0$ 分段估计：

$$
\mathbb{E}\left|\mathrm{e}^{\mathrm{i}t(\eta_n - c)} - 1\right|
\leqslant |t|\varepsilon + 2\,\mathbb{P}(|\eta_n - c| \geqslant \varepsilon).
$$

因 $\eta_n \xrightarrow{P} c$，令 $n \to \infty$ 后再令 $\varepsilon \downarrow 0$，即得第一项趋于 $0$。由逆极限定理，$\xi_n + \eta_n \xrightarrow{d} \xi + c$。乘法与除法类似可证。$\square$

!!! note math-env unnumbered "注"
    在斯卢茨基引理中，“$\eta_n$ 收敛于常数 $c$”这一条件不可删去。若只知道 $\xi_n \xrightarrow{d} \xi$ 与 $\eta_n \xrightarrow{d} \eta$（$\eta$ 非退化），一般不能推出 $\xi_n + \eta_n \xrightarrow{d} \xi + \eta$（除非 $\xi_n$ 与 $\eta_n$ 相互独立且 $\xi$ 与 $\eta$ 相互独立）。

把一阶泰勒展开与斯卢茨基引理结合起来，就得到求非线性函数渐近分布的 Delta 方法。

!!! theorem math-env numbered "定理 4.18（Delta 方法）"
    设数列 $a_n \to \infty$，随机变量序列满足 $a_n(\xi_n - c) \xrightarrow{d} \xi$（$c$ 为常数）。若实函数 $f$ 在 $\mathbb{R}$ 上连续且在 $c$ 处可导，则

    $$
    a_n\big(f(\xi_n) - f(c)\big) \xrightarrow{d} f'(c)\,\xi.
    $$

*证明*：因为 $a_n \to \infty$，由斯卢茨基引理知 $\xi_n - c = \frac{1}{a_n} \cdot a_n(\xi_n - c) \xrightarrow{d} 0$，即 $\xi_n \xrightarrow{P} c$。定义函数

$$
g(x) = \begin{cases}
\dfrac{f(x) - f(c)}{x - c}, & x \neq c, \\[6pt]
f'(c), & x = c.
\end{cases}
$$

由于 $f$ 在 $\mathbb{R}$ 上连续且在 $c$ 处可导，$g(x)$ 在 $\mathbb{R}$ 上处处连续，故 $g(\xi_n) \xrightarrow{P} g(c) = f'(c)$。写成

$$
a_n\big(f(\xi_n) - f(c)\big) = g(\xi_n) \cdot a_n(\xi_n - c),
$$

再由斯卢茨基引理即得结论。$\square$

一维弱收敛可以自然推广到 $p$ 维随机向量。设 $p$ 维分布函数列 $\{F_n(\boldsymbol{x})\}$ 与 $F(\boldsymbol{x})$，其边缘分布函数记为 $F_1, \dots, F_p$。若对 $F$ 的每个连续点 $\boldsymbol{x} = (x_1, \dots, x_p)'$（满足每个边缘分布函数在对应分量处左连续，即 $F_j(x_j) = F_j(x_j - 0)$，$j = 1, \dots, p$）均有 $\lim_{n \to \infty} F_n(\boldsymbol{x}) = F(\boldsymbol{x})$，则称 $F_n \xrightarrow{w} F$，对应随机向量列称为**依分布收敛**，记作 $\boldsymbol{\xi}_n \xrightarrow{d} \boldsymbol{\xi}$。

多维情形下正、逆极限定理同样成立：$\boldsymbol{\xi}_n \xrightarrow{d} \boldsymbol{\xi}$ 当且仅当特征函数逐点收敛 $f_n(\boldsymbol{t}) \to f(\boldsymbol{t})$（$\forall \boldsymbol{t} \in \mathbb{R}^p$）。由此立即得到将高维依分布收敛化归为一维情形的 Cramér–Wold 装置，以及多维中心极限定理。

!!! theorem math-env numbered "定理 4.19（多维中心极限定理）"
    设 $\{\boldsymbol{\xi}_n\}_{n \geqslant 1}$ 是独立同分布的 $p$ 维随机向量序列，$\mathbb{E}\boldsymbol{\xi}_1 = \boldsymbol{a}$，协方差矩阵 $\mathrm{Cov}(\boldsymbol{\xi}_1) = \boldsymbol{\Sigma}$ 存在有限，则

    $$
    \frac{1}{\sqrt{n}}\left(\sum_{k=1}^n \boldsymbol{\xi}_k - n\boldsymbol{a}\right) \xrightarrow{d} \mathrm{N}(\boldsymbol{0}, \boldsymbol{\Sigma}).
    $$

!!! theorem math-env numbered "定理 4.20（Cramér–Wold 装置）"
    设 $\{\boldsymbol{\xi}_n\}_{n \geqslant 1}$ 与 $\boldsymbol{\xi}$ 为 $p$ 维随机向量，则

    $$
    \boldsymbol{\xi}_n \xrightarrow{d} \boldsymbol{\xi}
    \iff
    \boldsymbol{\lambda}'\boldsymbol{\xi}_n \xrightarrow{d} \boldsymbol{\lambda}'\boldsymbol{\xi}, \qquad \forall \boldsymbol{\lambda} \in \mathbb{R}^p.
    $$

*证明*：$\boldsymbol{\xi}_n$ 的特征函数在 $\boldsymbol{t} \in \mathbb{R}^p$ 处的值为 $\mathbb{E}\mathrm{e}^{\mathrm{i}\boldsymbol{t}'\boldsymbol{\xi}_n}$，这恰好是一维随机变量 $\boldsymbol{t}'\boldsymbol{\xi}_n$ 的特征函数在 $u = 1$ 处的取值；而对任意 $u \in \mathbb{R}$ 与 $\boldsymbol{\lambda} \in \mathbb{R}^p$，$\boldsymbol{\lambda}'\boldsymbol{\xi}_n$ 的特征函数为 $\mathbb{E}\mathrm{e}^{\mathrm{i}(u\boldsymbol{\lambda})'\boldsymbol{\xi}_n}$。

- **必要性**：若 $\boldsymbol{\xi}_n \xrightarrow{d} \boldsymbol{\xi}$，则对任意 $\boldsymbol{\lambda} \in \mathbb{R}^p$ 与 $u \in \mathbb{R}$，有 $\mathbb{E}\mathrm{e}^{\mathrm{i}u\boldsymbol{\lambda}'\boldsymbol{\xi}_n} \to \mathbb{E}\mathrm{e}^{\mathrm{i}u\boldsymbol{\lambda}'\boldsymbol{\xi}}$，故 $\boldsymbol{\lambda}'\boldsymbol{\xi}_n \xrightarrow{d} \boldsymbol{\lambda}'\boldsymbol{\xi}$。
- **充分性**：若对任意 $\boldsymbol{\lambda} \in \mathbb{R}^p$ 有 $\boldsymbol{\lambda}'\boldsymbol{\xi}_n \xrightarrow{d} \boldsymbol{\lambda}'\boldsymbol{\xi}$，则取 $u = 1$ 即得 $\mathbb{E}\mathrm{e}^{\mathrm{i}\boldsymbol{\lambda}'\boldsymbol{\xi}_n} \to \mathbb{E}\mathrm{e}^{\mathrm{i}\boldsymbol{\lambda}'\boldsymbol{\xi}}$。因 $\boldsymbol{\lambda} \in \mathbb{R}^p$ 任意，由多维逆极限定理得 $\boldsymbol{\xi}_n \xrightarrow{d} \boldsymbol{\xi}$。$\square$

利用 Cramér–Wold 装置，定理 4.19 只需对任意 $\boldsymbol{\lambda} \in \mathbb{R}^p$ 验证一维随机变量 $\boldsymbol{\lambda}'\boldsymbol{\xi}_k$ 满足林德伯格–莱维中心极限定理即可立得。

---

## 以概率 1 收敛与强大数定律

### 以概率 1 收敛与四种收敛模式的关系

依概率收敛只保证每个充分大的 $n$ 发生大偏差的概率很小，但并不排除沿着无穷多个 $n$ 反复出现大偏差的可能。若要求随机变量序列对几乎每一个样本点 $\omega$ 都像普通实数列一样收敛，就得到最贴近经典分析的收敛概念。

!!! definition math-env numbered "定义 4.6（以概率 1 收敛与几乎必然柯西列）"
    设 $\{\xi_n\}_{n \geqslant 1}$ 与 $\xi$ 是定义在同一概率空间 $(\Omega, \mathcal{F}, \mathbb{P})$ 上的随机变量。

    1. 若 $\mathbb{P}\big(\{\omega \in \Omega : \lim_{n \to \infty} \xi_n(\omega) = \xi(\omega)\}\big) = 1$，则称 $\{\xi_n\}$ **以概率 1 收敛**（或**几乎必然收敛**, almost sure convergence）于 $\xi$，记作 $\xi_n \to \xi\text{ a.s.}$（或 $\xi_n \xrightarrow{\text{a.s.}} \xi$）。
    2. 若 $\mathbb{P}\big(\{\omega \in \Omega : \{\xi_n(\omega)\} \text{ 为实数柯西列}\}\big) = 1$，则称 $\{\xi_n\}$ 为**几乎必然柯西列**。由实数的完备性，$\{\xi_n\}$ 几乎必然收敛于某个随机变量，当且仅当它是几乎必然柯西列。

直接按样本点验证极限往往不现实，下面的充要判别准则把它转化成了尾事件概率的极限。

!!! theorem math-env numbered "定理 4.21（以概率 1 收敛的充要判别准则）"
    1. $\xi_n \to \xi\text{ a.s.}$ 当且仅当对任意 $\varepsilon > 0$，有

        $$
        \lim_{n \to \infty} \mathbb{P}\left(\bigcup_{k=n}^{\infty} \{|\xi_k - \xi| \geqslant \varepsilon\}\right)
        = \lim_{n \to \infty} \mathbb{P}\left(\sup_{k \geqslant n} |\xi_k - \xi| \geqslant \varepsilon\right) = 0.
        $$

    2. $\{\xi_n\}$ 为几乎必然柯西列（从而几乎必然收敛）当且仅当对任意 $\varepsilon > 0$，有

        $$
        \lim_{n \to \infty} \mathbb{P}\left(\sup_{k \geqslant 0} |\xi_{n+k} - \xi_n| \geqslant \varepsilon\right) = 0.
        $$

*证明（第 1 条）*：记 $A = \{\lim_{n \to \infty} \xi_n = \xi\}$，则其补集可表为

$$
A^c = \bigcup_{m=1}^{\infty} \bigcap_{n=1}^{\infty} \bigcup_{k=n}^{\infty} \left\{|\xi_k - \xi| \geqslant \frac{1}{m}\right\}.
$$

对每个固定的 $\varepsilon > 0$，事件列 $B_n(\varepsilon) = \bigcup_{k=n}^{\infty} \{|\xi_k - \xi| \geqslant \varepsilon\}$ 单调递减，故由概率的连续性，

$$
\mathbb{P}\left(\bigcap_{n=1}^{\infty} B_n(\varepsilon)\right) = \lim_{n \to \infty} \mathbb{P}\big(B_n(\varepsilon)\big).
$$

从而 $\mathbb{P}(A^c) = 0$ 当且仅当对一切正整数 $m$ 有 $\lim_{n \to \infty} \mathbb{P}\big(B_n(1/m)\big) = 0$，这又等价于对任意 $\varepsilon > 0$ 有 $\lim_{n \to \infty} \mathbb{P}\big(B_n(\varepsilon)\big) = 0$。第 2 条由柯西准则类似可得。$\square$

利用次可加性 $\mathbb{P}\big(\bigcup_{k=n}^{\infty} \{|\xi_k - \xi| \geqslant \varepsilon\}\big) \leqslant \sum_{k=n}^{\infty} \mathbb{P}(|\xi_k - \xi| \geqslant \varepsilon)$，立得一个非常实用的充分条件。

!!! theorem math-env numbered "定理 4.22（完全收敛蕴含以概率 1 收敛）"
    若对任意 $\varepsilon > 0$，级数

    $$
    \sum_{n=1}^{\infty} \mathbb{P}(|\xi_n - \xi| \geqslant \varepsilon) < \infty,
    $$

    则称 $\{\xi_n\}$ **完全收敛（complete convergence）**于 $\xi$（Hsu–Robbins, 1947），此时必有 $\xi_n \to \xi\text{ a.s.}$

把全章涉及的四种随机收敛模式放到一起比较，可以得到以下关系汇总表。

| 收敛模式 | 记号 | 定义表达式 | 蕴含关系 |
| --- | --- | --- | --- |
| $r$ 阶平均收敛 | $\xi_n \xrightarrow{L_r} \xi$ | $\lim_{n \to \infty} \mathbb{E}\lvert\xi_n - \xi\rvert^r = 0$ | 蕴含 $\xrightarrow{P}$，与 $\xrightarrow{\text{a.s.}}$ 互不蕴含 |
| 以概率 1 收敛 | $\xi_n \xrightarrow{\text{a.s.}} \xi$ | $\mathbb{P}(\lim_{n \to \infty} \xi_n = \xi) = 1$ | 蕴含 $\xrightarrow{P}$，与 $\xrightarrow{L_r}$ 互不蕴含 |
| 依概率收敛 | $\xi_n \xrightarrow{P} \xi$ | $\forall \varepsilon > 0,\;\lim_{n \to \infty} \mathbb{P}(\lvert\xi_n - \xi\rvert \geqslant \varepsilon) = 0$ | 蕴含 $\xrightarrow{d}$ |
| 依分布收敛 | $\xi_n \xrightarrow{d} \xi$ | $\forall x \in C(F),\;\lim_{n \to \infty} F_n(x) = F(x)$ | 极限为常数 $c$ 时等价于 $\xrightarrow{P}$ |

整个蕴含结构可以概括为：

$$
\left.
\begin{array}{c}
\xi_n \xrightarrow{L_r} \xi \\
\xi_n \xrightarrow{\text{a.s.}} \xi
\end{array}
\right\}
\implies \xi_n \xrightarrow{P} \xi \implies \xi_n \xrightarrow{d} \xi.
$$

其中每个箭头均不可逆（除极限为常数时 $\xrightarrow{d}$ 与 $\xrightarrow{P}$ 等价外），且 $\xrightarrow{L_r}$ 与 $\xrightarrow{\text{a.s.}}$ 互不蕴含。证明 $\xrightarrow{P}$ 和 $\xrightarrow{L_r}$ 都不能推出 $\xrightarrow{\text{a.s.}}$ 的经典反例是**打字机序列**：在 $(0, 1]$ 上取均匀分布，将 $(0, 1]$ 依次等分为 $1, 2, 4, \dots, 2^k, \dots$ 段，令第 $n$ 个区间 $I_n$ 依次遍历这些小区间，取 $\xi_n = I_{I_n}$。当区间长度 $|I_n| = 2^{-k} \to 0$ 时，对任意 $r > 0$ 有 $\mathbb{E}|\xi_n|^r = |I_n| \to 0$，故 $\xi_n \xrightarrow{L_r} 0$ 且 $\xi_n \xrightarrow{P} 0$；但对每个 $\omega \in (0, 1]$，$\xi_n(\omega)$ 无穷多次取 $1$ 也无穷多次取 $0$，因此处处不收敛。

---

### 强大数定律与核心证明工具

把弱大数定律中的依概率收敛加强为以概率 1 收敛，就得到强大数定律。

!!! definition math-env numbered "定义 4.7（强大数定律）"
    设 $\{\xi_n\}_{n \geqslant 1}$ 为随机变量序列，$S_n = \sum_{k=1}^n \xi_k$。若存在常数列 $\{a_n\}$（$a_n > 0$）和 $\{b_n\}$，使得

    $$
    \frac{S_n}{a_n} - b_n \to 0 \quad \text{a.s.},
    $$

    则称 $\{\xi_n\}$ 服从**强大数定律（strong law of large numbers, SLLN）**。

历史上最早的强大数定律是博雷尔在 1909 年对伯努利试验给出的结果，可用四阶中心矩配合完全收敛直接证出。

!!! theorem math-env numbered "定理 4.23（博雷尔强大数定律）"
    设 $\{\xi_n\}_{n \geqslant 1}$ 独立同分布，且 $\xi_1 \sim \text{0-1}(p)$（$0 < p < 1$），则

    $$
    \frac{S_n}{n} \to p \quad \text{a.s.}
    $$

*证明*：令 $\eta_k = \xi_k - p$，则 $\mathbb{E}\eta_k = 0$，且 $|\eta_k| \leqslant 1$。展开 $\big(\sum_{k=1}^n \eta_k\big)^4$ 并取期望，含奇数次幂的项因独立性与零均值全为 $0$，只剩 $\sum_{k=1}^n \mathbb{E}\eta_k^4$ 和 $3 \sum_{i \neq j} \mathbb{E}\eta_i^2 \mathbb{E}\eta_j^2$ 两类项：

$$
\mathbb{E}(S_n - np)^4
= n\,\mathbb{E}\eta_1^4 + 3n(n - 1)\,(\mathbb{E}\eta_1^2)^2
\leqslant n + 3n^2 \leqslant 4n^2.
$$

对任意 $\varepsilon > 0$，由马尔可夫不等式得

$$
\sum_{n=1}^{\infty} \mathbb{P}\left(\left|\frac{S_n}{n} - p\right| \geqslant \varepsilon\right)
\leqslant \sum_{n=1}^{\infty} \frac{\mathbb{E}(S_n - np)^4}{n^4 \varepsilon^4}
\leqslant \frac{4}{\varepsilon^4} \sum_{n=1}^{\infty} \frac{1}{n^2} < \infty.
$$

由定理 4.22 即得 $S_n/n \to p\text{ a.s.}$ $\square$

博雷尔强大数定律随后被柯尔莫哥洛夫推广到了一般独立同分布与独立不同分布情形，其中独立同分布情形给出了完美的一阶矩充要条件。

!!! theorem math-env numbered "定理 4.24（柯尔莫哥洛夫独立同分布强大数定律）"
    设 $\{\xi_n\}_{n \geqslant 1}$ 独立同分布，则存在常数 $\mu$ 使得

    $$
    \frac{S_n}{n} \to \mu \quad \text{a.s.}
    $$

    当且仅当 $\mathbb{E}|\xi_1| < \infty$，且此时必有 $\mu = \mathbb{E}\xi_1$。

!!! theorem math-env numbered "定理 4.25（柯尔莫哥洛夫独立不同分布强大数定律）"
    设 $\{\xi_n\}_{n \geqslant 1}$ 相互独立，$\mathrm{Var}\,\xi_n < \infty$。若满足柯尔莫哥洛夫级数条件

    $$
    \sum_{n=1}^{\infty} \frac{\mathrm{Var}\,\xi_n}{n^2} < \infty,
    $$

    则有

    $$
    \frac{S_n - \mathbb{E}S_n}{n} \to 0 \quad \text{a.s.}
    $$

为证明上述两个柯尔莫哥洛夫强大数定律，需要引入概率论中三件基础而锋利的工具：博雷尔–坎泰利引理、期望的尾部级数刻画，以及哈耶克–雷尼（柯尔莫哥洛夫）极大值不等式。

先回忆事件列 $\{A_n\}_{n \geqslant 1}$ 的上下极限：

$$
\limsup_{n \to \infty} A_n = \bigcap_{k=1}^{\infty} \bigcup_{n=k}^{\infty} A_n = \{A_n \text{ 发生无穷多次}\},
\qquad
\liminf_{n \to \infty} A_n = \bigcup_{k=1}^{\infty} \bigcap_{n=k}^{\infty} A_n.
$$

由定理 4.21 立即看出：$\xi_n \to \xi\text{ a.s.}$ 当且仅当对任意 $\varepsilon > 0$，有 $\mathbb{P}\big(\limsup_{n \to \infty} \{|\xi_n - \xi| \geqslant \varepsilon\}\big) = 0$。

!!! lemma math-env numbered "引理 4.2（博雷尔–坎泰利引理 / Borel–Cantelli Lemma）"
    设 $\{A_n\}_{n \geqslant 1}$ 为事件列，则：

    1. **第一引理**：若 $\sum_{n=1}^{\infty} \mathbb{P}(A_n) < \infty$，则 $\mathbb{P}(\limsup_{n \to \infty} A_n) = 0$（不要求独立）。
    2. **第二引理**：若 $\{A_n\}$ 相互独立且 $\sum_{n=1}^{\infty} \mathbb{P}(A_n) = \infty$，则 $\mathbb{P}(\limsup_{n \to \infty} A_n) = 1$。

*证明*：

1. 对任意 $k \geqslant 1$，$\mathbb{P}(\limsup_{n \to \infty} A_n) \leqslant \mathbb{P}\big(\bigcup_{n=k}^{\infty} A_n\big) \leqslant \sum_{n=k}^{\infty} \mathbb{P}(A_n)$。因为级数收敛，令 $k \to \infty$ 右端趋于 $0$。
2. 取补集得 $\big(\limsup_{n \to \infty} A_n\big)^c = \bigcup_{k=1}^{\infty} \bigcap_{n=k}^{\infty} A_n^c$。对任意固定 $k$ 与 $N \geqslant k$，利用独立性与基本不等式 $1 - x \leqslant \mathrm{e}^{-x}$，

    $$
    \mathbb{P}\left(\bigcap_{n=k}^{N} A_n^c\right)
    = \prod_{n=k}^{N} \big(1 - \mathbb{P}(A_n)\big)
    \leqslant \exp\left(-\sum_{n=k}^{N} \mathbb{P}(A_n)\right)
    \xrightarrow{N \to \infty} 0.
    $$

    故对每个 $k$ 有 $\mathbb{P}\big(\bigcap_{n=k}^{\infty} A_n^c\big) = 0$，再由可数次可加性得 $\mathbb{P}\big((\limsup A_n)^c\big) = 0$。$\square$

!!! lemma math-env numbered "引理 4.3（期望有限的尾部级数等价刻画）"
    对任意随机变量 $\xi$，以下三条等价：

    1. $\mathbb{E}|\xi| < \infty$；
    2. $\sum_{n=0}^{\infty} \mathbb{P}(|\xi| \geqslant n) < \infty$；
    3. $\sum_{n=1}^{\infty} n\,\mathbb{P}(n - 1 \leqslant |\xi| < n) < \infty$。

*证明*：按区间 $[n-1, n)$ 拆分区间积分，对每个 $n \geqslant 1$ 有

$$
(n - 1)\,\mathbb{P}(n - 1 \leqslant |\xi| < n)
\leqslant \mathbb{E}\big(|\xi| I\{n - 1 \leqslant |\xi| < n\}\big)
\leqslant n\,\mathbb{P}(n - 1 \leqslant |\xi| < n).
$$

对 $n \geqslant 1$ 求和，两边仅相差不超过 $1$，立得第 1 条与第 3 条等价。又由交换求和次序，

$$
\sum_{n=1}^{\infty} \mathbb{P}(|\xi| \geqslant n)
= \sum_{n=1}^{\infty} \sum_{k=n}^{\infty} \mathbb{P}(k \leqslant |\xi| < k + 1)
= \sum_{k=1}^{\infty} k\,\mathbb{P}(k \leqslant |\xi| < k + 1),
$$

故第 2 条与第 3 条等价。$\square$

!!! lemma math-env numbered "引理 4.4（哈耶克–雷尼不等式与柯尔莫哥洛夫不等式）"
    设 $\{\xi_n\}_{n \geqslant 1}$ 相互独立，$\mathbb{E}\xi_k = 0$，$\mathrm{Var}\,\xi_k = \sigma_k^2 < \infty$，$S_k = \sum_{j=1}^k \xi_j$。若正数列 $\{c_k\}$ 单调不增（$c_1 \geqslant c_2 \geqslant \dots > 0$），则对任意正整数 $m \leqslant n$ 及任意 $\varepsilon > 0$，有**哈耶克–雷尼（Hájek–Rényi）不等式**：

    $$
    \mathbb{P}\left(\max_{m \leqslant k \leqslant n} c_k |S_k| \geqslant \varepsilon\right)
    \leqslant \frac{1}{\varepsilon^2}\left(c_m^2 \sum_{k=1}^{m} \sigma_k^2 + \sum_{k=m+1}^{n} c_k^2 \sigma_k^2\right).
    $$

    特别地，取 $m = 1$、$c_1 = c_2 = \dots = c_n = 1$，就得到**柯尔莫哥洛夫不等式**：

    $$
    \mathbb{P}\left(\max_{1 \leqslant k \leqslant n} |S_k| \geqslant \varepsilon\right)
    \leqslant \frac{1}{\varepsilon^2} \sum_{k=1}^{n} \sigma_k^2.
    $$

下面利用上述工具完成两个柯尔莫哥洛夫强大数定律的证明。

*定理 4.25 的证明*：不妨设 $\mathbb{E}\xi_k = 0$（否则以 $\xi_k - \mathbb{E}\xi_k$ 代替），记 $\sigma_k^2 = \mathrm{Var}\,\xi_k$。在哈耶克–雷尼不等式中取 $c_k = 1/k$，对任意正整数 $m \leqslant n$ 与 $\varepsilon > 0$ 有

$$
\mathbb{P}\left(\max_{m \leqslant k \leqslant n} \frac{|S_k|}{k} \geqslant \varepsilon\right)
\leqslant \frac{1}{\varepsilon^2}\left(\frac{1}{m^2} \sum_{k=1}^{m} \sigma_k^2 + \sum_{k=m+1}^{n} \frac{\sigma_k^2}{k^2}\right).
$$

先令 $n \to \infty$，由事件单调递增性得

$$
\mathbb{P}\left(\sup_{k \geqslant m} \frac{|S_k|}{k} \geqslant \varepsilon\right)
\leqslant \frac{1}{\varepsilon^2}\left(\frac{1}{m^2} \sum_{k=1}^{m} \sigma_k^2 + \sum_{k=m+1}^{\infty} \frac{\sigma_k^2}{k^2}\right).
$$

因为 $\sum_{k=1}^{\infty} \sigma_k^2 / k^2 < \infty$，右端第二项随 $m \to \infty$ 趋于 $0$；对第一项，由分析中的 Kronecker 引理（若 $\sum_{k=1}^{\infty} a_k / b_k < \infty$ 且 $0 < b_k \uparrow \infty$，则 $\frac{1}{b_m}\sum_{k=1}^{m} a_k \to 0$，此处取 $a_k = \sigma_k^2$、$b_k = k^2$），也有 $\frac{1}{m^2}\sum_{k=1}^{m} \sigma_k^2 \to 0$。从而

$$
\lim_{m \to \infty} \mathbb{P}\left(\sup_{k \geqslant m} \frac{|S_k|}{k} \geqslant \varepsilon\right) = 0,
$$

由定理 4.21 即得 $S_n/n \to 0\text{ a.s.}$ $\square$

*定理 4.24 的证明*：

- **必要性**：若 $S_n/n \to \mu\text{ a.s.}$，则

    $$
    \frac{\xi_n}{n} = \frac{S_n}{n} - \frac{n - 1}{n}\cdot\frac{S_{n-1}}{n - 1} \to \mu - \mu = 0 \quad \text{a.s.}
    $$

    因此事件列 $A_n = \{|\xi_n| \geqslant n\}$ 只能发生有限次，即 $\mathbb{P}(\limsup_{n \to \infty} A_n) = 0$。由于 $\{A_n\}$ 相互独立，由第二博雷尔–坎泰利引理的逆否命题，必有 $\sum_{n=1}^{\infty} \mathbb{P}(|\xi_n| \geqslant n) < \infty$。由同分布性与引理 4.3，即得 $\mathbb{E}|\xi_1| < \infty$。再由充分性知极限必为 $\mu = \mathbb{E}\xi_1$。

- **充分性**：设 $\mathbb{E}|\xi_1| < \infty$，不妨设 $\mathbb{E}\xi_1 = 0$。作截尾变量 $\xi_n^* = \xi_n I\{|\xi_n| < n\}$，记 $S_n^* = \sum_{k=1}^n \xi_k^*$。

    第一步，由同分布性与引理 4.3，

    $$
    \sum_{n=1}^{\infty} \mathbb{P}(\xi_n \neq \xi_n^*)
    = \sum_{n=1}^{\infty} \mathbb{P}(|\xi_1| \geqslant n) < \infty.
    $$

    根据第一博雷尔–坎泰利引理，以概率 1 仅有有限个 $n$ 满足 $\xi_n \neq \xi_n^*$，故 $(S_n - S_n^*)/n \to 0\text{ a.s.}$

    第二步，验证 $\{\xi_n^*\}$ 满足定理 4.25 的级数条件：

    $$
    \begin{aligned}
    \sum_{n=1}^{\infty} \frac{\mathrm{Var}\,\xi_n^*}{n^2}
    &\leqslant \sum_{n=1}^{\infty} \frac{\mathbb{E}(\xi_n^*)^2}{n^2}
     = \sum_{n=1}^{\infty} \frac{1}{n^2} \sum_{k=1}^{n} \mathbb{E}\big(\xi_1^2 I\{k - 1 \leqslant |\xi_1| < k\}\big) \\
    &= \sum_{k=1}^{\infty} \mathbb{E}\big(\xi_1^2 I\{k - 1 \leqslant |\xi_1| < k\}\big) \sum_{n=k}^{\infty} \frac{1}{n^2}.
    \end{aligned}
    $$

    利用 $\sum_{n=k}^{\infty} \frac{1}{n^2} \leqslant \frac{2}{k}$ 以及在 $k - 1 \leqslant |\xi_1| < k$ 上 $\xi_1^2 / k \leqslant |\xi_1|$，得

    $$
    \sum_{n=1}^{\infty} \frac{\mathrm{Var}\,\xi_n^*}{n^2}
    \leqslant 2 \sum_{k=1}^{\infty} \mathbb{E}\big(|\xi_1| I\{k - 1 \leqslant |\xi_1| < k\}\big)
    = 2\,\mathbb{E}|\xi_1| < \infty.
    $$

    由定理 4.25，$\frac{S_n^* - \mathbb{E}S_n^*}{n} \to 0\text{ a.s.}$

    第三步，由控制收敛定理，$\mathbb{E}\xi_n^* = \mathbb{E}\big(\xi_1 I\{|\xi_1| < n\}\big) \to \mathbb{E}\xi_1 = 0$，从而算术平均 $\frac{1}{n}\mathbb{E}S_n^* = \frac{1}{n}\sum_{k=1}^n \mathbb{E}\xi_k^* \to 0$。合并三步即得

    $$
    \frac{S_n}{n} = \frac{S_n - S_n^*}{n} + \frac{S_n^* - \mathbb{E}S_n^*}{n} + \frac{\mathbb{E}S_n^*}{n} \to 0 \quad \text{a.s.} \qquad \square
    $$

---

## 相关笔记

- 数学分析的[数列极限](../analysis/02-sequence-limits.md)与[数项级数](../analysis/09-numerical-series.md)为极限定理中的几乎必然收敛、Borel-Cantelli 引理与级数判别提供分析基础。
