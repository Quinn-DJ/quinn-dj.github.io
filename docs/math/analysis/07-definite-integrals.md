---
title: 定积分
up: 06-indefinite-integrals.md
tags:
  - 数学分析
  - 定积分
  - 数值积分
---

# 第7章：定积分

!!! note math-env unnumbered "记号约定"
    本章始终设 $[a, b]$ 为有限闭区间（$a < b$）。记 $R[a, b]$ 为 $[a, b]$ 上 Riemann 可积函数的全体，$C[a, b]$ 为 $[a, b]$ 上连续函数的全体。对区间划分 $P: a = x_0 < x_1 < \dots < x_n = b$，记 $\Delta x_i = x_i - x_{i-1}$，划分的细度（模）为 $\|P\| = \lambda = \max_{1 \leqslant i \leqslant n} \Delta x_i$。

## 1. 定积分的概念和可积条件

### 1.1 Riemann 可积与定积分的定义

!!! definition math-env numbered "定义 7.1.1（Riemann 可积与定积分）"
    设函数 $f$ 定义在闭区间 $[a, b]$ 上。在 $[a, b]$ 中任意插入 $n - 1$ 个分点

    $$a = x_0 < x_1 < \dots < x_{n-1} < x_n = b,$$

    构成 $[a, b]$ 的一个划分 $P$。在每个小区间 $[x_{i-1}, x_i]$ 上任取一点 $\xi_i$（称为介点），作 Riemann 和（积分和）

    $$\sigma(P, \xi) = \sum_{i=1}^n f(\xi_i)\Delta x_i.$$

    若存在实数 $I$，使得对任意 $\varepsilon > 0$，存在 $\delta > 0$，只要划分 $P$ 的细度 $\|P\| < \delta$，不论介点 $\xi_i \in [x_{i-1}, x_i]$ 如何选取，总有

    $$\left| \sum_{i=1}^n f(\xi_i)\Delta x_i - I \right| < \varepsilon,$$

    则称 $f$ 在 $[a, b]$ 上 **Riemann 可积**（简称为可积），记作 $f \in R[a, b]$，并称 $I$ 为 $f$ 在 $[a, b]$ 上的**定积分**（definite integral），记为

    $$I = \int_a^b f(x)\,\mathrm{d}x.$$

定积分的值只依赖于被积函数 $f$ 与积分区间 $[a, b]$，与积分变量的字母无关。

!!! theorem math-env numbered "定理 7.1.1（可积的必要条件）"
    若 $f \in R[a, b]$，则 $f$ 在 $[a, b]$ 上必有界。

*证明*：取 $\varepsilon = 1$，由可积定义存在 $\delta > 0$ 及某个细度 $\|P\| < \delta$ 的划分 $P$，对任意介点取法有 $|\sigma(P, \xi) - I| < 1$。若 $f$ 在 $[a, b]$ 上无界，则至少存在某个小区间 $[x_{k-1}, x_k]$ 上 $f$ 无界。固定其余小区间上的介点 $\xi_i$（$i \ne k$），令 $\xi_k$ 在 $[x_{k-1}, x_k]$ 内变化，可使 $|f(\xi_k)|\Delta x_k$ 任意大，从而 $|\sigma(P, \xi)|$ 任意大，矛盾。

有界只是可积的必要条件，而非充分条件。例如 Dirichlet 函数

$$D(x) = \begin{cases} 1, & x \in \mathbb{Q}, \\ 0, & x \notin \mathbb{Q} \end{cases}$$

在 $[0, 1]$ 上有界，但对任意划分 $P$，若介点全取有理点则 $\sigma = 1$，全取无理点则 $\sigma = 0$，故 $D(x) \notin R[0, 1]$。

### 1.2 Darboux 和与 Darboux 定理

设 $f$ 在 $[a, b]$ 上有界，记 $M = \sup_{[a, b]} f$，$m = \inf_{[a, b]} f$。对划分 $P$，记每个小区间 $[x_{i-1}, x_i]$ 上的上确界、下确界和振幅分别为

$$M_i = \sup_{x \in [x_{i-1}, x_i]} f(x), \quad m_i = \inf_{x \in [x_{i-1}, x_i]} f(x), \quad \omega_i = M_i - m_i.$$

称

$$\overline{S}(P) = \sum_{i=1}^n M_i \Delta x_i, \qquad \underline{S}(P) = \sum_{i=1}^n m_i \Delta x_i$$

分别为 $f$ 关于划分 $P$ 的 **Darboux 大和**（上和）与 **Darboux 小和**（下和）。对同一划分 $P$ 的任意介点取法 $\xi$，恒有

$$m(b - a) \leqslant \underline{S}(P) \leqslant \sigma(P, \xi) \leqslant \overline{S}(P) \leqslant M(b - a),$$

且 $\overline{S}(P) - \underline{S}(P) = \sum_{i=1}^n \omega_i \Delta x_i$。

!!! lemma math-env numbered "引理 7.1.1（加分点对 Darboux 和的影响）"
    若划分 $P'$ 是划分 $P$ 的加细（即 $P \subset P'$），则

    $$\underline{S}(P) \leqslant \underline{S}(P') \leqslant \overline{S}(P') \leqslant \overline{S}(P).$$

    特别地，若 $P'$ 比 $P$ 多了 $k$ 个分点，则

    $$0 \leqslant \overline{S}(P) - \overline{S}(P') \leqslant k(M - m)\|P\|, \qquad 0 \leqslant \underline{S}(P') - \underline{S}(P) \leqslant k(M - m)\|P\|.$$

!!! lemma math-env numbered "引理 7.1.2（任意两划分的大和与小和比较）"
    对 $[a, b]$ 的任意两个划分 $P_1, P_2$，恒有

    $$m(b - a) \leqslant \underline{S}(P_2) \leqslant \overline{S}(P_1) \leqslant M(b - a).$$

*证明*：取共同加细 $P = P_1 \cup P_2$，由引理 7.1.1 得 $\underline{S}(P_2) \leqslant \underline{S}(P) \leqslant \overline{S}(P) \leqslant \overline{S}(P_1)$。

由引理 7.1.2，所有大和的集合有下界，所有小和的集合有上界。称

$$L = \inf_P \overline{S}(P), \qquad l = \sup_P \underline{S}(P)$$

分别为 $f$ 在 $[a, b]$ 上的**上积分**与**下积分**，且恒有 $l \leqslant L$。

!!! lemma math-env numbered "引理 7.1.3（Darboux 定理）"
    设 $f$ 在 $[a, b]$ 上有界，则当划分的细度 $\|P\| \to 0$ 时，大和与小和分别收敛于上积分与下积分：

    $$\lim_{\|P\| \to 0} \overline{S}(P) = L, \qquad \lim_{\|P\| \to 0} \underline{S}(P) = l.$$

*证明*（以大和为例）：对任意 $\varepsilon > 0$，由下确界定义存在划分 $P_0$（设其有 $k$ 个内分点），使 $\overline{S}(P_0) < L + \frac{\varepsilon}{2}$。若 $M = m$ 则结论平凡；否则取 $\delta = \frac{\varepsilon}{2k(M - m)}$。对任意满足 $\|P\| < \delta$ 的划分 $P$，令 $P' = P \cup P_0$，则 $P'$ 比 $P$ 至多多出 $k$ 个分点。由引理 7.1.1 得

$$L \leqslant \overline{S}(P) \leqslant \overline{S}(P') + k(M - m)\|P\| \leqslant \overline{S}(P_0) + \frac{\varepsilon}{2} < L + \varepsilon.$$

下积分的证明完全对称。

### 1.3 可积的充要条件与三大可积函数类

!!! theorem math-env numbered "定理 7.1.2（Riemann 可积充要条件）"
    设 $f$ 在 $[a, b]$ 上有界，则以下四个命题等价：

    1. $f \in R[a, b]$；
    2. 上积分等于下积分，即 $L = l$（此时 $\int_a^b f(x)\,\mathrm{d}x = L = l$）；
    3. $\lim_{\|P\| \to 0} \sum_{i=1}^n \omega_i \Delta x_i = 0$；
    4. 对任意 $\varepsilon > 0$，存在划分 $P$，使 $\sum_{i=1}^n \omega_i \Delta x_i < \varepsilon$。

*证明*：

- $(1) \implies (2)$：若 $f \in R[a, b]$ 且积分为 $I$，对任意 $\varepsilon > 0$，当 $\|P\| < \delta$ 时，在每个小区间内适当选取介点可使 $\overline{S}(P) - \sigma(P, \xi) < \varepsilon$，进而 $|\overline{S}(P) - I| < 2\varepsilon$，故 $L = \lim_{\|P\| \to 0}\overline{S}(P) = I$；同理 $l = I$，得 $L = l$。
- $(2) \implies (3)$：由 Darboux 定理，$\lim_{\|P\| \to 0}\sum \omega_i \Delta x_i = \lim_{\|P\| \to 0}(\overline{S}(P) - \underline{S}(P)) = L - l = 0$。
- $(3) \implies (4)$：取充分细的划分即得。
- $(4) \implies (2)$：$0 \leqslant L - l \leqslant \overline{S}(P) - \underline{S}(P) = \sum \omega_i \Delta x_i < \varepsilon$，由 $\varepsilon$ 任意性得 $L = l$。
- $(2) \implies (1)$：由 $\underline{S}(P) \leqslant \sigma(P, \xi) \leqslant \overline{S}(P)$ 及 Darboux 定理，当 $\|P\| \to 0$ 时两端均趋于 $L = l$，由夹逼准则知 $f \in R[a, b]$。

定理 7.1.2 的条件 (4) 还有一个常用的等价表述（小区间分类准则）：$f \in R[a, b]$ 当且仅当对任意 $\varepsilon > 0$ 与 $\eta > 0$，存在划分 $P$，使得振幅 $\omega_i \geqslant \eta$ 的所有小区间长度之和小于 $\varepsilon$。

!!! theorem math-env numbered "定理 7.1.3（三大可积函数类）"
    以下三类函数在闭区间 $[a, b]$ 上均 Riemann 可积：

    1. $[a, b]$ 上的连续函数；
    2. $[a, b]$ 上的单调函数；
    3. $[a, b]$ 上有界且仅有有限个间断点的函数。

*证明要点*：

- **连续函数**：由 Cantor 定理，$f$ 在 $[a, b]$ 上一致连续。对任意 $\varepsilon > 0$，存在 $\delta > 0$ 使 $\|P\| < \delta$ 时每个小区间上 $\omega_i < \frac{\varepsilon}{b - a}$，于是 $\sum \omega_i \Delta x_i < \varepsilon$。
- **单调函数**（不妨设单调递增）：对任意等距划分 $\|P\| = \frac{b-a}{n}$，有 $\sum_{i=1}^n \omega_i \Delta x_i = \frac{b-a}{n}\sum_{i=1}^n (f(x_i) - f(x_{i-1})) = \frac{b-a}{n}(f(b) - f(a)) \to 0$。
- **有限个间断点的有界函数**：设 $|f(x)| \leqslant K$ 且有 $m$ 个间断点。用总长度小于 $\frac{\varepsilon}{4K}$ 的有限个小区间盖住这些间断点，余下的有限个闭子区间上 $f$ 均一致连续，可细分使其上的 $\sum \omega_i \Delta x_i < \frac{\varepsilon}{2}$，两类小区间相加即小于 $\varepsilon$。

!!! example math-env numbered "例 7.1.1（Riemann 函数的可积性）"
    考察 $[0, 1]$ 上的 Riemann 函数

    $$R(x) = \begin{cases} \dfrac{1}{q}, & x = \dfrac{p}{q}\ \text{（}p, q \in \mathbb{N}_+,\ (p, q) = 1\text{）}, \\[6pt] 0, & x = 0\ \text{或}\ x \in [0, 1] \setminus \mathbb{Q}. \end{cases}$$

    对任意 $\varepsilon > 0$，满足 $R(x) \geqslant \frac{\varepsilon}{2}$ 的点要求 $q \leqslant \frac{2}{\varepsilon}$，这样的有理点在 $[0, 1]$ 中仅有有限个（设为 $N$ 个）。取包含这 $N$ 个点的有限个小区间，使它们的总长度小于 $\frac{\varepsilon}{2}$（每个此类小区间上 $\omega_i \leqslant 1$）；在其余小区间上恒有 $0 \leqslant R(x) < \frac{\varepsilon}{2}$，故 $\omega_i \leqslant \frac{\varepsilon}{2}$。由此

    $$\sum \omega_i \Delta x_i < 1 \cdot \frac{\varepsilon}{2} + \frac{\varepsilon}{2} \cdot 1 = \varepsilon.$$

    故 $R \in R[0, 1]$。又每个小区间都含无理点，故 $\underline{S}(P) = 0$，从而 $\int_0^1 R(x)\,\mathrm{d}x = 0$。

例 7.1.1 说明，间断点稠密的有界函数仍可能可积。

---

## 2. 定积分的基本性质

### 2.1 线性性、乘积、保序性与区间可加性

为叙述统一，当 $a = b$ 时规定 $\int_a^a f(x)\,\mathrm{d}x = 0$；当 $a > b$ 且 $f \in R[b, a]$ 时规定 $\int_a^b f(x)\,\mathrm{d}x = -\int_b^a f(x)\,\mathrm{d}x$。

!!! theorem math-env numbered "定理 7.2.1（定积分的代数与序性质）"
    设 $f, g \in R[a, b]$，$\alpha, \beta \in \mathbb{R}$，则：

    1. **线性性**：$\alpha f + \beta g \in R[a, b]$，且

        $$\int_a^b (\alpha f(x) + \beta g(x))\,\mathrm{d}x = \alpha \int_a^b f(x)\,\mathrm{d}x + \beta \int_a^b g(x)\,\mathrm{d}x.$$

    2. **有限点修改不变性**：改变 $f$ 在 $[a, b]$ 上有限个点处的函数值，不改变其可积性与定积分值。
    3. **乘积可积性**：$fg \in R[a, b]$；若还存在 $c > 0$ 使 $|g(x)| \geqslant c$，则 $f / g \in R[a, b]$。
    4. **保序性**：若在 $[a, b]$ 上 $f(x) \leqslant g(x)$，则 $\int_a^b f(x)\,\mathrm{d}x \leqslant \int_a^b g(x)\,\mathrm{d}x$。特别地，若 $f \in C[a, b]$，$f(x) \geqslant 0$ 且存在 $x_0 \in [a, b]$ 使 $f(x_0) > 0$，则 $\int_a^b f(x)\,\mathrm{d}x > 0$。
    5. **绝对可积性**：$|f| \in R[a, b]$，且

        $$\left| \int_a^b f(x)\,\mathrm{d}x \right| \leqslant \int_a^b |f(x)|\,\mathrm{d}x.$$

    6. **区间可加性**：对任意 $c \in (a, b)$，$f \in R[a, b]$ 当且仅当 $f \in R[a, c]$ 且 $f \in R[c, b]$，此时

        $$\int_a^b f(x)\,\mathrm{d}x = \int_a^c f(x)\,\mathrm{d}x + \int_c^b f(x)\,\mathrm{d}x.$$

        结合上下限倒置规定，上式对任意 $a, b, c$ 只要相关区间上 $f$ 可积均成立。

*证明要点*：

- 乘积可积性：设 $|f| \leqslant K, |g| \leqslant K$，对任意 $x', x'' \in [x_{i-1}, x_i]$，有 $|f(x')g(x') - f(x'')g(x'')| \leqslant K|f(x') - f(x'')| + K|g(x') - g(x'')|$，故 $\omega_i(fg) \leqslant K(\omega_i(f) + \omega_i(g))$，由定理 7.1.2 即得。
- 绝对可积性：由 $||f(x')| - |f(x'')|| \leqslant |f(x') - f(x'')|$ 得 $\omega_i(|f|) \leqslant \omega_i(f)$，故 $|f| \in R[a, b]$；再由 $-|f| \leqslant f \leqslant |f|$ 与保序性得积分不等式。注意逆命题不成立：取 $f(x) = 2D(x) - 1$，则 $|f(x)| \equiv 1$ 可积，但 $f$ 不可积。

### 2.2 积分第一中值定理与常用积分不等式

!!! theorem math-env numbered "定理 7.2.2（积分第一中值定理）"
    设 $f, g \in R[a, b]$，$g(x)$ 在 $[a, b]$ 上不变号，$m = \inf_{[a, b]} f$，$M = \sup_{[a, b]} f$，则存在常数 $\eta \in [m, M]$，使得

    $$\int_a^b f(x)g(x)\,\mathrm{d}x = \eta \int_a^b g(x)\,\mathrm{d}x.$$

    若进一步 $f \in C[a, b]$，则存在 $\xi \in [a, b]$，使得

    $$\int_a^b f(x)g(x)\,\mathrm{d}x = f(\xi) \int_a^b g(x)\,\mathrm{d}x.$$

*证明*：不妨设 $g(x) \geqslant 0$。由 $m g(x) \leqslant f(x)g(x) \leqslant M g(x)$ 与保序性，有

$$m \int_a^b g(x)\,\mathrm{d}x \leqslant \int_a^b f(x)g(x)\,\mathrm{d}x \leqslant M \int_a^b g(x)\,\mathrm{d}x.$$

若 $\int_a^b g(x)\,\mathrm{d}x = 0$，则 $\eta$ 可任取 $[m, M]$ 中的值；否则令 $\eta = \frac{\int_a^b fg}{\int_a^b g} \in [m, M]$。当 $f \in C[a, b]$ 时，由介值定理存在 $\xi \in [a, b]$ 使 $f(\xi) = \eta$。

取 $g(x) \equiv 1$ 即得常见特例：对 $f \in C[a, b]$，存在 $\xi \in [a, b]$ 使 $\int_a^b f(x)\,\mathrm{d}x = f(\xi)(b - a)$，称 $\frac{1}{b-a}\int_a^b f(x)\,\mathrm{d}x$ 为 $f$ 在 $[a, b]$ 上的平均值。

!!! theorem math-env numbered "定理 7.2.3（积分 Jensen 不等式与 Hölder 不等式）"
    1. **积分 Jensen 不等式**：设 $f \in R[a, b]$ 且值域落在区间 $I$ 内，$\varphi$ 是 $I$ 上的下凸函数且 $\varphi \circ f \in R[a, b]$，则

        $$\varphi\!\left( \frac{1}{b - a} \int_a^b f(x)\,\mathrm{d}x \right) \leqslant \frac{1}{b - a} \int_a^b \varphi(f(x))\,\mathrm{d}x.$$

    2. **积分 Hölder 不等式**：设 $f, g \in R[a, b]$，$p > 1, q > 1$ 且 $\frac{1}{p} + \frac{1}{q} = 1$，则

        $$\int_a^b |f(x)g(x)|\,\mathrm{d}x \leqslant \left( \int_a^b |f(x)|^p\,\mathrm{d}x \right)^{1/p} \left( \int_a^b |g(x)|^q\,\mathrm{d}x \right)^{1/q}.$$

    3. **积分 Cauchy-Schwarz 不等式**（$p = q = 2$ 的特例）：

        $$\left( \int_a^b f(x)g(x)\,\mathrm{d}x \right)^2 \leqslant \left( \int_a^b f^2(x)\,\mathrm{d}x \right) \left( \int_a^b g^2(x)\,\mathrm{d}x \right).$$

*证明要点*：对等距划分的 Riemann 和分别套用离散 Jensen 不等式与离散 Hölder 不等式，令 $n \to \infty$ 取极限即得（也可对 Young 不等式 $uv \leqslant \frac{u^p}{p} + \frac{v^q}{q}$ 直接积分证明 Hölder 不等式）。

---

## 3. 微积分基本定理

### 3.1 变上限积分与 Newton-Leibniz 公式

!!! theorem math-env numbered "定理 7.3.1（变上限积分的连续性与可微性）"
    设 $f \in R[a, b]$，定义变上限积分函数

    $$F(x) = \int_a^x f(t)\,\mathrm{d}t, \qquad x \in [a, b].$$

    1. $F$ 在 $[a, b]$ 上连续（实际上满足 Lipschitz 条件：$|F(x_1) - F(x_2)| \leqslant K|x_1 - x_2|$，其中 $K = \sup_{[a, b]} |f|$）；
    2. 若 $f$ 在点 $x_0 \in [a, b]$ 处连续，则 $F$ 在 $x_0$ 处可导，且

        $$F'(x_0) = f(x_0).$$

        （端点处理解为相应的单侧导数。）

*证明*：对 (1)，$|F(x + \Delta x) - F(x)| = \left|\int_x^{x+\Delta x} f(t)\,\mathrm{d}t\right| \leqslant K|\Delta x|$。对 (2)，对任意 $\varepsilon > 0$，存在 $\delta > 0$ 使 $|t - x_0| < \delta$ 时 $|f(t) - f(x_0)| < \varepsilon$。当 $0 < |\Delta x| < \delta$ 时，

$$\left| \frac{F(x_0 + \Delta x) - F(x_0)}{\Delta x} - f(x_0) \right| = \left| \frac{1}{\Delta x} \int_{x_0}^{x_0 + \Delta x} (f(t) - f(x_0))\,\mathrm{d}t \right| \leqslant \varepsilon,$$

故 $F'(x_0) = f(x_0)$。

由此立得推论：闭区间 $[a, b]$ 上的连续函数必存在原函数，$F(x) = \int_a^x f(t)\,\mathrm{d}t$ 就是它的一个原函数。若上下限均为可微函数 $\varphi(x), \psi(x)$，由复合函数求导法则有

$$\frac{\mathrm{d}}{\mathrm{d}x} \int_{\varphi(x)}^{\psi(x)} f(t)\,\mathrm{d}t = f(\psi(x))\psi'(x) - f(\varphi(x))\varphi'(x).$$

!!! theorem math-env numbered "定理 7.3.2（微积分基本定理 / Newton-Leibniz 公式）"
    若 $f \in R[a, b]$，且 $F$ 是 $f$ 在 $[a, b]$ 上的一个原函数（即对所有 $x \in [a, b]$ 有 $F'(x) = f(x)$），则

    $$\int_a^b f(x)\,\mathrm{d}x = F(b) - F(a) = F(x)\Big|_a^b.$$

*证明*：对 $[a, b]$ 的任意划分 $P: a = x_0 < x_1 < \dots < x_n = b$，在每个小区间 $[x_{i-1}, x_i]$ 上对 $F$ 应用 Lagrange 中值定理，存在 $\xi_i \in (x_{i-1}, x_i)$ 使得

$$F(x_i) - F(x_{i-1}) = F'(\xi_i)\Delta x_i = f(\xi_i)\Delta x_i.$$

对 $i = 1, \dots, n$ 求和得 $F(b) - F(a) = \sum_{i=1}^n f(\xi_i)\Delta x_i$。因 $f \in R[a, b]$，令 $\|P\| \to 0$ 取极限即得 $F(b) - F(a) = \int_a^b f(x)\,\mathrm{d}x$。

!!! remark math-env unnumbered "注（Newton-Leibniz 公式的适用条件）"
    定理 7.3.2 要求 $F$ 在**整个**闭区间 $[a, b]$ 上都是 $f$ 的原函数（从而至少在 $[a, b]$ 上连续）。若直接套用不定积分表中的分式/反三角表达式，必须检查它在积分区间内部有无间断点。例如计算 $\int_0^{2\pi} \frac{\mathrm{d}x}{2 + \cos x}$ 时，若盲目取 $F(x) = \frac{2}{\sqrt{3}}\arctan\left(\frac{1}{\sqrt{3}}\tan\frac{x}{2}\right)$ 并代入 $0$ 与 $2\pi$，会得到错误结果 $0$，因为 $F$ 在 $x = \pi$ 处有第一类间断点。正确做法是按 $x = \pi$ 拆分区间取单侧极限，或利用周期性与偶性化为 $2\int_0^{\pi} \frac{\mathrm{d}x}{2 + \cos x} = \frac{2\pi}{\sqrt{3}}$。

### 3.2 定积分的分部积分法与换元法

!!! theorem math-env numbered "定理 7.3.3（定积分分部积分法）"
    若 $u, v$ 在 $[a, b]$ 上可导且 $u', v' \in R[a, b]$，则

    $$\int_a^b u(x)v'(x)\,\mathrm{d}x = u(x)v(x)\Big|_a^b - \int_a^b u'(x)v(x)\,\mathrm{d}x.$$

*证明*：因 $u, v$ 连续（从而可积），$u', v' \in R[a, b]$，故 $uv', u'v \in R[a, b]$。对 $(uv)' = u'v + uv'$ 应用 Newton-Leibniz 公式即得。

!!! example math-env numbered "例 7.3.1（Wallis 公式）"
    设 $I_n = \int_0^{\pi/2} \sin^n x\,\mathrm{d}x = \int_0^{\pi/2} \cos^n x\,\mathrm{d}x$（$n \in \mathbb{N}$）。当 $n \geqslant 2$ 时分部积分得

    $$I_n = \left[-\sin^{n-1} x \cos x\right]_0^{\pi/2} + (n - 1)\int_0^{\pi/2} \sin^{n-2} x \cos^2 x\,\mathrm{d}x = (n - 1)(I_{n-2} - I_n),$$

    解出递推公式 $I_n = \frac{n - 1}{n} I_{n-2}$。由 $I_0 = \frac{\pi}{2}$ 与 $I_1 = 1$ 得

    $$I_n = \begin{cases} \dfrac{(n - 1)!!}{n!!}\cdot\dfrac{\pi}{2}, & n\ \text{为偶数}, \\[8pt] \dfrac{(n - 1)!!}{n!!}, & n\ \text{为奇数}. \end{cases}$$

!!! definition math-env numbered "定义 7.3.1（正交函数列）"
    设函数列 $\{\varphi_n(x)\}$ 在 $[a, b]$ 上可积。若对任意 $m \ne n$ 有 $\int_a^b \varphi_m(x)\varphi_n(x)\,\mathrm{d}x = 0$，且对任意 $n$ 有 $\int_a^b \varphi_n^2(x)\,\mathrm{d}x > 0$，则称 $\{\varphi_n(x)\}$ 为 $[a, b]$ 上的**正交函数列**（orthogonal sequence of functions）。

!!! example math-env numbered "例 7.3.2（Legendre 多项式的正交性）"
    定义 $n$ 次 Legendre 多项式为

    $$p_n(x) = \frac{1}{2^n n!} \frac{\mathrm{d}^n}{\mathrm{d}x^n}(x^2 - 1)^n, \qquad n = 0, 1, 2, \dots$$

    记 $u_n(x) = (x^2 - 1)^n$，则 $u_n^{(k)}(\pm 1) = 0$（$k = 0, 1, \dots, n - 1$）。对 $m \leqslant n$ 连续使用 $n$ 次分部积分，边值项全部为零：

    $$\int_{-1}^1 p_m(x)p_n(x)\,\mathrm{d}x = \frac{(-1)^n}{2^{m+n} m! n!} \int_{-1}^1 u_m^{(m+n)}(x) u_n(x)\,\mathrm{d}x.$$

    当 $m < n$ 时，$u_m$ 次数为 $2m < m + n$，故 $u_m^{(m+n)} \equiv 0$，积分为 $0$；当 $m = n$ 时，$u_n^{(2n)} = (2n)!$，利用换元 $x = \cos\theta$ 及 Wallis 公式算得

    $$\int_{-1}^1 p_m(x)p_n(x)\,\mathrm{d}x = \frac{2}{2n + 1} \delta_{mn},$$

    其中 $\delta_{mn}$ 为 Kronecker 记号（$m = n$ 时为 $1$，否则为 $0$）。特别地，对任意次数低于 $n$ 的多项式 $q(x)$，恒有 $\int_{-1}^1 q(x)p_n(x)\,\mathrm{d}x = 0$。

!!! theorem math-env numbered "定理 7.3.4（定积分换元法）"
    设 $f \in C[a, b]$，函数 $x = \varphi(t)$ 在以 $\alpha, \beta$ 为端点的闭区间上具有连续导数，$\varphi(t)$ 的值域含于 $[a, b]$，且 $\varphi(\alpha) = a, \varphi(\beta) = b$，则

    $$\int_a^b f(x)\,\mathrm{d}x = \int_\alpha^\beta f(\varphi(t))\varphi'(t)\,\mathrm{d}t.$$

*证明*：记 $F(x) = \int_a^x f(u)\,\mathrm{d}u$，则 $F'(x) = f(x)$。令 $G(t) = F(\varphi(t))$，则 $G'(t) = f(\varphi(t))\varphi'(t)$ 连续。由 Newton-Leibniz 公式得 $\int_\alpha^\beta f(\varphi(t))\varphi'(t)\,\mathrm{d}t = G(\beta) - G(\alpha) = F(b) - F(a) = \int_a^b f(x)\,\mathrm{d}x$。

注意定积分换元法**不要求 $\varphi$ 单调**，但必须满足 $\varphi(t)$ 的像落在 $f$ 的连续区间 $[a, b]$ 内，且换元同时改变上下限，无需回代原变量。

### 3.3 对称性与周期性积分性质

!!! theorem math-env numbered "定理 7.3.5（奇偶函数与周期函数的定积分）"
    1. **对称区间上的奇偶函数**：设 $f \in R[-a, a]$，则当 $f$ 为偶函数时 $\int_{-a}^a f(x)\,\mathrm{d}x = 2\int_0^a f(x)\,\mathrm{d}x$；当 $f$ 为奇函数时 $\int_{-a}^a f(x)\,\mathrm{d}x = 0$。
    2. **周期函数**：设 $f$ 是周期为 $T$ 的函数且在任意有限闭区间上可积，则对任意 $a \in \mathbb{R}$，

        $$\int_a^{a+T} f(x)\,\mathrm{d}x = \int_0^T f(x)\,\mathrm{d}x.$$

    3. **三角函数系的正交性**：函数列 $\{1, \cos x, \sin x, \cos 2x, \sin 2x, \dots\}$ 在 $[-\pi, \pi]$ 上两两正交，且对任意 $n \in \mathbb{N}_+$ 有

        $$\int_{-\pi}^\pi \cos^2 nx\,\mathrm{d}x = \int_{-\pi}^\pi \sin^2 nx\,\mathrm{d}x = \pi, \qquad \int_{-\pi}^\pi 1^2\,\mathrm{d}x = 2\pi.$$

---

## 4. 定积分在几何计算中的应用

### 4.1 平面图形的面积与曲线弧长

**平面图形面积**：

- 直角坐标：由连续曲线 $y = f_1(x), y = f_2(x)$ 与直线 $x = a, x = b$ 围成的面积为 $S = \int_a^b |f_2(x) - f_1(x)|\,\mathrm{d}x$。
- 参数方程：若 $x = x(t), y = y(t)$（$t \in [\alpha, \beta]$）给出分段光滑简单闭曲线且正向绕行（区域在左侧），则面积公式为

    $$S = \frac{1}{2}\oint_C (x\,\mathrm{d}y - y\,\mathrm{d}x) = \int_\alpha^\beta y(t)x'(t)\,\mathrm{d}t\ \text{（顺时针方向，若 } y \geqslant 0\text{）}.$$

- 极坐标：由连续曲线 $r = r(\theta) \geqslant 0$ 与射线 $\theta = \alpha, \theta = \beta$（$\alpha < \beta$）围成的曲边扇形面积为

    $$S = \frac{1}{2} \int_\alpha^\beta r^2(\theta)\,\mathrm{d}\theta.$$

!!! definition math-env numbered "定义 7.4.1（光滑曲线与可求长曲线）"
    设平面曲线 $L$ 的参数方程为 $x = x(t), y = y(t)$（$t \in [\alpha, \beta]$）。若 $x'(t), y'(t)$ 在 $[\alpha, \beta]$ 上连续，且 $x'^2(t) + y'^2(t) > 0$，则称 $L$ 为**光滑曲线**（smooth curve）。

    对 $[\alpha, \beta]$ 的任意划分 $P: \alpha = t_0 < t_1 < \dots < t_n = \beta$，记对应内接折线长为 $l(P) = \sum_{i=1}^n \sqrt{(x(t_i) - x(t_{i-1}))^2 + (y(t_i) - y(t_{i-1}))^2}$。若 $\sup_P l(P) < +\infty$，则称 $L$ **可求长**，称 $s = \sup_P l(P)$ 为 $L$ 的弧长。

!!! theorem math-env numbered "定理 7.4.1（光滑曲线的弧长公式）"
    光滑曲线 $x = x(t), y = y(t)$（$t \in [\alpha, \beta]$）可求长，且弧长为

    $$s = \int_\alpha^\beta \sqrt{x'^2(t) + y'^2(t)}\,\mathrm{d}t.$$

*证明思路*：在每个小区间 $[t_{i-1}, t_i]$ 上分别对 $x, y$ 用 Lagrange 中值定理，存在 $\xi_i, \eta_i \in (t_{i-1}, t_i)$ 使

$$l(P) = \sum_{i=1}^n \sqrt{x'^2(\xi_i) + y'^2(\eta_i)}\,\Delta t_i.$$

由 $|\sqrt{x'^2(\xi_i) + y'^2(\eta_i)} - \sqrt{x'^2(\xi_i) + y'^2(\xi_i)}| \leqslant |y'(\eta_i) - y'(\xi_i)|$ 及 $y'$ 在 $[\alpha, \beta]$ 上的一致连续性，当 $\|P\| \to 0$ 时 $l(P)$ 与 Riemann 和 $\sum \sqrt{x'^2(\xi_i) + y'^2(\xi_i)}\,\Delta t_i$ 之差趋于 $0$，且增加分点使 $l(P)$ 不减，故 $\sup_P l(P) = \lim_{\|P\| \to 0} l(P) = \int_\alpha^\beta \sqrt{x'^2(t) + y'^2(t)}\,\mathrm{d}t$。

### 4.2 体积、旋转曲面面积与曲线曲率

- **平行截面体积**：若立体介于 $x = a$ 与 $x = b$ 之间，且垂直于 $x$ 轴的截面面积 $A(x)$ 在 $[a, b]$ 上连续，则立体体积为

    $$V = \int_a^b A(x)\,\mathrm{d}x.$$

- **旋转体体积**：连续曲线 $y = f(x) \geqslant 0$（$x \in [a, b]$）绕 $x$ 轴旋转一周所得旋转体体积为 $V_x = \pi \int_a^b f^2(x)\,\mathrm{d}x$；绕 $y$ 轴旋转（$0 \leqslant a < b$）的柱壳法公式为 $V_y = 2\pi \int_a^b x f(x)\,\mathrm{d}x$。

常用几何量在三种坐标系下的公式汇总如下：

| 几何量 | 直角坐标 $y = f(x)$ | 参数方程 $x = x(t), y = y(t)$ | 极坐标 $r = r(\theta)$ |
| :--- | :--- | :--- | :--- |
| 弧长微元 $\mathrm{d}s$ | $\sqrt{1 + y'^2}\,\mathrm{d}x$ | $\sqrt{x'^2 + y'^2}\,\mathrm{d}t$ | $\sqrt{r^2 + r'^2}\,\mathrm{d}\theta$ |
| 绕 $x$ 轴旋转曲面面积 | $2\pi\int_a^b \lvert y \rvert\sqrt{1 + y'^2}\,\mathrm{d}x$ | $2\pi\int_\alpha^\beta \lvert y(t) \rvert\sqrt{x'^2 + y'^2}\,\mathrm{d}t$ | $2\pi\int_\alpha^\beta \lvert r\sin\theta \rvert\sqrt{r^2 + r'^2}\,\mathrm{d}\theta$ |
| 曲率 $K$ | $\dfrac{\lvert y'' \rvert}{(1 + y'^2)^{3/2}}$ | $\dfrac{\lvert x'y'' - x''y' \rvert}{(x'^2 + y'^2)^{3/2}}$ | $\dfrac{\lvert r^2 + 2r'^2 - rr'' \rvert}{(r^2 + r'^2)^{3/2}}$ |

!!! definition math-env numbered "定义 7.4.2（平面曲线的曲率与曲率半径）"
    设光滑曲线 $L$ 具有二阶导数，$s$ 为弧长参数，$\varphi$ 为切线倾角。称切线倾角对弧长的变化率之绝对值

    $$K = \left| \frac{\mathrm{d}\varphi}{\mathrm{d}s} \right|$$

    为曲线在对应点处的**曲率**（curvature）。当 $K > 0$ 时，称 $R = \frac{1}{K}$ 为该点处的**曲率半径**（radius of curvature）。

*推导*：由 $\tan\varphi = \frac{y'}{x'}$ 两边对参数 $t$ 求导得 $\sec^2\varphi \cdot \frac{\mathrm{d}\varphi}{\mathrm{d}t} = \frac{x'y'' - x''y'}{x'^2}$，而 $\sec^2\varphi = 1 + \frac{y'^2}{x'^2} = \frac{x'^2 + y'^2}{x'^2}$，故 $\frac{\mathrm{d}\varphi}{\mathrm{d}t} = \frac{x'y'' - x''y'}{x'^2 + y'^2}$。结合 $\frac{\mathrm{d}s}{\mathrm{d}t} = \sqrt{x'^2 + y'^2}$ 即得参数方程下的曲率公式 $K = \frac{|x'y'' - x''y'|}{(x'^2 + y'^2)^{3/2}}$；取 $x(t) = t$ 即得直角坐标下的公式 $K = \frac{|y''|}{(1 + y'^2)^{3/2}}$。

---

## 5. 微元法与实际应用

当所求的整体量 $Q$ 对应于区间 $[a, b]$ 且对区间具有可加性时，将其按微元法转化为定积分包含三个步骤：

1. **取微元**：在 $[a, b]$ 上任取典型小区间 $[x, x + \mathrm{d}x]$；
2. **以匀代变**：在局部用常量（或线性主部）近似，写出微元 $\mathrm{d}Q = f(x)\,\mathrm{d}x$，要求误差满足 $\Delta Q - f(x)\,\mathrm{d}x = o(\mathrm{d}x)$；
3. **积分求和**：将微元在 $[a, b]$ 上累加得 $Q = \int_a^b f(x)\,\mathrm{d}x$。

常见物理与建模场景包括：

- **变力沿直线做功**：$W = \int_a^b F(x)\,\mathrm{d}x$；
- **液体静压力**：浸没在密度为 $\rho$ 的液体中的铅直平板，水深 $x$ 处宽度为 $l(x)$，总压力 $P = \rho g \int_a^b x l(x)\,\mathrm{d}x$；
- **细杆引力与质心**：线密度 $\rho(x)$ 的细杆质心坐标 $\bar{x} = \frac{\int_a^b x\rho(x)\,\mathrm{d}x}{\int_a^b \rho(x)\,\mathrm{d}x}$；
- **可分离变量的微分方程模型**：例如 Malthus 指数增长模型 $\frac{\mathrm{d}N}{\mathrm{d}t} = rN$、Logistic 阻滞增长模型 $\frac{\mathrm{d}N}{\mathrm{d}t} = rN\left(1 - \frac{N}{K}\right)$ 及变质量火箭的 Tsiolkovsky 速度方程，均可通过分离变量后两边定积分求解。

---

## 6. 数值积分

当被积函数的原函数不是初等函数，或函数仅以离散采样表给出时，需构造形如

$$\int_a^b f(x)\,\mathrm{d}x \approx \sum_{i=0}^n A_i f(x_i)$$

的**数值求积公式**（quadrature formula），其中 $x_i$ 称为求积节点，$A_i$ 称为求积系数（权重）。

!!! definition math-env numbered "定义 7.6.1（代数精度）"
    若数值求积公式对所有次数不超过 $m$ 的多项式都精确成立（余项为零），而对某个 $m + 1$ 次多项式不精确成立，则称该求积公式具有 $m$ 次**代数精度**（degree of algebraic precision）。

### 6.1 Newton-Cotes 求积公式

将 $[a, b]$ 作 $n$ 等分，步长 $h = \frac{b - a}{n}$，取等距节点 $x_i = a + ih$（$i = 0, 1, \dots, n$），用 $f$ 在这些节点上的 $n$ 次 Lagrange 插值多项式 $L_n(x)$ 代替 $f(x)$ 进行积分，得到 **Newton-Cotes 求积公式**：

$$\int_a^b f(x)\,\mathrm{d}x \approx (b - a)\sum_{i=0}^n C_i^{(n)} f(x_i),$$

其中 **Cotes 系数**仅依赖于 $n$ 与 $i$，与被积函数及区间无关：

$$C_i^{(n)} = \frac{(-1)^{n-i}}{n \cdot i!(n - i)!} \int_0^n \prod_{\substack{j=0 \\ j \ne i}}^n (t - j)\,\mathrm{d}t, \qquad \sum_{i=0}^n C_i^{(n)} = 1.$$

常用低阶 Newton-Cotes 公式汇总如下：

| 公式名称 | 阶数 $n$ | 求积公式 | 代数精度 | 截断误差 $R_n[f]$ |
| :--- | :--- | :--- | :--- | :--- |
| 梯形公式 | $1$ | $\dfrac{b-a}{2}[f(a) + f(b)]$ | $1$ | $-\dfrac{(b-a)^3}{12} f''(\xi)$ |
| Simpson 公式 | $2$ | $\dfrac{b-a}{6}\left[f(a) + 4f\!\left(\dfrac{a+b}{2}\right) + f(b)\right]$ | $3$ | $-\dfrac{(b-a)^5}{2880} f^{(4)}(\xi)$ |
| Cotes 公式 | $4$ | $\dfrac{b-a}{90}[7f(x_0) + 32f(x_1) + 12f(x_2) + 32f(x_3) + 7f(x_4)]$ | $5$ | $-\dfrac{2(b-a)^7}{945 \cdot 4^6} f^{(6)}(\xi)$ |

!!! theorem math-env numbered "定理 7.6.1（Newton-Cotes 公式的代数精度）"
    $n$ 阶 Newton-Cotes 求积公式当 $n$ 为奇数时具有 $n$ 次代数精度；当 $n$ 为偶数时具有 $n + 1$ 次代数精度。

当 $n \geqslant 8$ 时，Cotes 系数 $C_i^{(n)}$ 中会出现负数，导致舍入误差放大且高阶插值可能出现 Runge 现象，因此实际计算中不提高单区间阶数，而是采用复化求积法。

### 6.2 复化求积公式与 Romberg 算法

将 $[a, b]$ 分为 $m$ 个子区间，在每个子区间上分别应用低阶求积公式再求和，称为**复化求积公式**：

- **复化梯形公式**（步长 $h = \frac{b-a}{m}$，$x_k = a + kh$）：

    $$T_m = \frac{h}{2}\left[f(a) + 2\sum_{k=1}^{m-1} f(x_k) + f(b)\right], \qquad R = -\frac{b - a}{12} h^2 f''(\xi) = O(h^2).$$

- **复化 Simpson 公式**（将 $[a, b]$ 分成 $2m$ 等份，半步长 $h = \frac{b-a}{2m}$，$x_k = a + kh$）：

    $$S_m = \frac{h}{3}\left[f(a) + 4\sum_{k=1}^m f(x_{2k-1}) + 2\sum_{k=1}^{m-1} f(x_{2k}) + f(b)\right], \qquad R = -\frac{b - a}{180} h^4 f^{(4)}(\xi) = O(h^4).$$

将步长逐次折半（$m \to 2m$），利用 Richardson 外推消除误差展开中的低阶项，即得 **Romberg 求积算法**：记 $T_m^{(0)} = T_m$，则

$$T_m^{(k+1)} = \frac{4^{k+1} T_{2m}^{(k)} - T_m^{(k)}}{4^{k+1} - 1}, \qquad k = 0, 1, 2, \dots$$

其中 $T_m^{(1)} = \frac{4T_{2m} - T_m}{3}$ 恰好是复化 Simpson 公式 $S_m$，$T_m^{(2)} = \frac{16S_{2m} - S_m}{15}$ 恰好是复化 Cotes 公式，误差阶逐次提升为 $O(h^{2k+2})$。

### 6.3 Gauss 型求积公式

Newton-Cotes 公式固定了等距节点，只利用 $n + 1$ 个权系数的自由度；若同时把 $n + 1$ 个节点 $x_0, x_1, \dots, x_n$ 也作为待定参数，共有 $2n + 2$ 个自由度，最高可达到 $2n + 1$ 次代数精度。

!!! definition math-env numbered "定义 7.6.2（Gauss 型求积公式）"
    若 $n + 1$ 个节点的求积公式 $\int_a^b f(x)\,\mathrm{d}x \approx \sum_{i=0}^n A_i f(x_i)$ 具有 $2n + 1$ 次代数精度，则称其为 **Gauss 型求积公式**，节点 $x_0, \dots, x_n$ 称为 **Gauss 点**。

!!! theorem math-env numbered "定理 7.6.2（Gauss-Legendre 求积公式）"
    在标准区间 $[-1, 1]$ 上，$n + 1$ 个节点构成 Gauss 型求积公式的充要条件是：节点 $x_0, x_1, \dots, x_n$ 恰好为 $n + 1$ 次 Legendre 多项式 $p_{n+1}(x)$ 的 $n + 1$ 个互异实零点（均落在开区间 $(-1, 1)$ 内，不含端点），且所有权系数 $A_i > 0$，满足 $\sum_{i=0}^n A_i = 2$。其截断误差为

    $$R_n[f] = \frac{2^{2n+3} [(n+1)!]^4}{(2n+3)[(2n+2)!]^3} f^{(2n+2)}(\xi), \qquad \xi \in (-1, 1).$$

对一般区间 $[a, b]$，只需作线性变换 $x = \frac{b-a}{2}t + \frac{a+b}{2}$ 将积分化归到 $[-1, 1]$ 后套用 Gauss-Legendre 公式。因所有权系数恒正，Gauss 型公式数值稳定性好，且在相同函数求值次数下精度远高于等距求积公式。

---

## 参考资料

1. 陈纪修、於崇华、金路：《数学分析》（第三版，上册），高等教育出版社，第七章「定积分」。
