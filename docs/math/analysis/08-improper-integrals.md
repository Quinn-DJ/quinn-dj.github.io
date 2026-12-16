---
title: 反常积分
up: 07-definite-integrals.md
tags:
  - 数学分析
  - 反常积分
  - 收敛判别法
---

# 第8章：反常积分

!!! note math-env unnumbered "记号约定"
    本章讨论两类突破 Riemann 积分限制的反常积分（广义积分）：积分区间无界的**无穷限反常积分**与被积函数在局部无界的**无界函数反常积分**。此前讨论的有限闭区间上有界函数的 Riemann 积分相应称为**正常积分**。

## 1. 反常积分的概念和计算

### 1.1 无穷限反常积分与无界函数反常积分

!!! definition math-env numbered "定义 8.1.1（无穷限反常积分）"
    设函数 $f$ 在 $[a, +\infty)$ 上有定义，且在任意有限闭区间 $[a, A]$（$A > a$）上 Riemann 可积。若极限

    $$\lim_{A \to +\infty} \int_a^A f(x)\,\mathrm{d}x$$

    存在（为有限实数），则称反常积分 $\int_a^{+\infty} f(x)\,\mathrm{d}x$ **收敛**（convergent），并将该极限值记为 $\int_a^{+\infty} f(x)\,\mathrm{d}x$；否则称该反常积分**发散**（divergent）。

    类似定义 $\int_{-\infty}^a f(x)\,\mathrm{d}x = \lim_{B \to -\infty} \int_B^a f(x)\,\mathrm{d}x$。对双侧无穷区间 $(-\infty, +\infty)$，任取 $a \in \mathbb{R}$，规定：当且仅当 $\int_{-\infty}^a f(x)\,\mathrm{d}x$ 与 $\int_a^{+\infty} f(x)\,\mathrm{d}x$ **同时收敛**时，才称 $\int_{-\infty}^{+\infty} f(x)\,\mathrm{d}x$ 收敛，且

    $$\int_{-\infty}^{+\infty} f(x)\,\mathrm{d}x = \int_{-\infty}^a f(x)\,\mathrm{d}x + \int_a^{+\infty} f(x)\,\mathrm{d}x.$$

    这一定义与分割点 $a$ 的选取无关。

若 $f$ 在点 $x_0$ 的任一去心邻域内无界，则称 $x_0$ 为 $f$ 的**奇点**（singularity，或瑕点）。

!!! definition math-env numbered "定义 8.1.2（无界函数的反常积分）"
    设 $x = b$ 为 $f$ 在 $[a, b]$ 上的唯一奇点，且对任意 $\eta \in (0, b - a)$，$f \in R[a, b - \eta]$。若极限

    $$\lim_{\eta \to 0^+} \int_a^{b-\eta} f(x)\,\mathrm{d}x$$

    存在，则称反常积分 $\int_a^b f(x)\,\mathrm{d}x$ **收敛**，并将该极限值记为 $\int_a^b f(x)\,\mathrm{d}x$；否则称其**发散**。

    左端点 $x = a$ 为奇点的情形对称定义。若奇点 $c \in (a, b)$ 在区间内部，则当且仅当 $\int_a^c f(x)\,\mathrm{d}x$ 与 $\int_c^b f(x)\,\mathrm{d}x$ **同时收敛**时，才称 $\int_a^b f(x)\,\mathrm{d}x$ 收敛，且 $\int_a^b f(x)\,\mathrm{d}x = \int_a^c f(x)\,\mathrm{d}x + \int_c^b f(x)\,\mathrm{d}x$。

两类反常积分可以通过倒数代换互相转化：当 $a > 0$ 时，令 $x = \frac{1}{t}$ 得

$$\int_a^{+\infty} f(x)\,\mathrm{d}x = \int_0^{1/a} \frac{1}{t^2} f\!\left(\frac{1}{t}\right)\mathrm{d}t,$$

无穷限反常积分转化为奇点在 $t = 0$ 处的无界函数反常积分。

### 1.2 基准 $p$-积分与收敛的常见误区

两类 $p$-积分是后续比较判别法的基本标尺，其敛散性结论汇总如下：

| 积分形式 | 收敛条件 | 发散条件 | 收敛时的积分值 |
| :--- | :--- | :--- | :--- |
| $\int_a^{+\infty} \dfrac{\mathrm{d}x}{x^p}$（$a > 0$） | $p > 1$ | $p \leqslant 1$ | $\dfrac{a^{1-p}}{p - 1}$ |
| $\int_a^b \dfrac{\mathrm{d}x}{(x - a)^p}$ 或 $\int_a^b \dfrac{\mathrm{d}x}{(b - x)^p}$ | $p < 1$ | $p \geqslant 1$ | $\dfrac{(b - a)^{1-p}}{1 - p}$ |
| $\int_0^{+\infty} \mathrm{e}^{-ax}\,\mathrm{d}x$ | $a > 0$ | $a \leqslant 0$ | $\dfrac{1}{a}$ |

需要注意以下两个与直觉相反的事实：

- $\lim_{x \to +\infty} f(x) = 0$ **不能**保证 $\int_a^{+\infty} f(x)\,\mathrm{d}x$ 收敛（反例：$\int_1^{+\infty} \frac{\mathrm{d}x}{x} = +\infty$）。
- 反过来，$\int_a^{+\infty} f(x)\,\mathrm{d}x$ 收敛**既不能**推出 $\lim_{x \to +\infty} f(x) = 0$，**也不能**推出 $f$ 在 $[a, +\infty)$ 上有界。

!!! example math-env numbered "例 8.1.1（收敛但无界的反常积分）"
    在 $[1, +\infty)$ 上定义分段函数：对每个 $n \in \mathbb{N}_+$，在 $\left[n, n + \frac{1}{n(n+1)^2}\right]$ 上取 $f(x) = n + 1$，在区间 $\left(n + \frac{1}{n(n+1)^2}, n + 1\right)$ 上取 $f(x) = 0$。则

    $$\int_n^{n+1} f(x)\,\mathrm{d}x = \frac{1}{n(n + 1)} = \frac{1}{n} - \frac{1}{n + 1},$$

    对任意 $A \in [n, n + 1)$，因 $f \geqslant 0$ 有 $\int_1^n f \leqslant \int_1^A f \leqslant \int_1^{n+1} f$，两端的裂项和均收敛于 $1$，故 $\int_1^{+\infty} f(x)\,\mathrm{d}x = 1$，但 $f$ 在 $[1, +\infty)$ 上无界。将每个矩形改为光滑窄峰，同样可构造光滑无界但反常积分收敛的函数。

若附加上**一致连续**条件，则可保证趋于零（见本节末尾或 2.4 节例 8.2.3）。

### 1.3 反常积分的计算、性质与 Cauchy 主值

正常积分的线性性、保序性、区间可加性、换元法与分部积分法对收敛的反常积分均相应成立，形式上可沿用 Newton-Leibniz 记号 $\int_a^{+\infty} f(x)\,\mathrm{d}x = F(x)\big|_a^{+\infty} = \lim_{x\to+\infty}F(x) - F(a)$ 及 $\int_a^b f(x)\,\mathrm{d}x = F(b^-) - F(a)$。但**乘积可积性不再成立**（例如 $f(x) = g(x) = x^{-1/2}$ 在 $(0, 1]$ 上反常可积，但 $f(x)g(x) = x^{-1}$ 在 $(0, 1]$ 上发散）。

!!! example math-env numbered "例 8.1.2（经典反常积分计算）"
    1. **Gamma 型递推**：对非负整数 $n$，$I_n = \int_0^{+\infty} x^n \mathrm{e}^{-x}\,\mathrm{d}x$。分部积分得 $I_n = n I_{n-1}$，结合 $I_0 = 1$ 得 $I_n = n!$。
    2. **Euler 对数积分**：$I = \int_0^{\pi/2} \ln\sin x\,\mathrm{d}x$。作代换 $x = 2t$ 并利用 $\sin 2t = 2\sin t\cos t$ 得

        $$I = 2\int_0^{\pi/4} \ln(2\sin t\cos t)\,\mathrm{d}t = \frac{\pi}{2}\ln 2 + 2\int_0^{\pi/4}\ln\sin t\,\mathrm{d}t + 2\int_0^{\pi/4}\ln\cos t\,\mathrm{d}t.$$

        对最后一项作代换 $t = \frac{\pi}{2} - u$ 即合并为 $2I$，故 $I = \frac{\pi}{2}\ln 2 + 2I$，解得 $I = -\frac{\pi}{2}\ln 2$。
    3. **倒数对称技巧**：对任意 $\alpha \in \mathbb{R}$，将 $\int_0^{+\infty}\frac{\mathrm{d}x}{(1 + x^2)(1 + x^\alpha)}$ 拆为 $\int_0^1 + \int_1^{+\infty}$，对第二段令 $x = \frac{1}{t}$ 化为 $\int_0^1 \frac{t^\alpha\,\mathrm{d}t}{(1 + t^2)(1 + t^\alpha)}$，与第一段相加即消去 $1 + x^\alpha$，得 $\int_0^1 \frac{\mathrm{d}x}{1 + x^2} = \frac{\pi}{4}$。

!!! definition math-env numbered "定义 8.1.3（Cauchy 主值）"
    1. 若极限 $\lim_{A \to +\infty} \int_{-A}^A f(x)\,\mathrm{d}x$ 存在，则称该极限为 $\int_{-\infty}^{+\infty} f(x)\,\mathrm{d}x$ 的 **Cauchy 主值**（Cauchy principal value），记为 $(\mathrm{cpv})\int_{-\infty}^{+\infty} f(x)\,\mathrm{d}x$。
    2. 若 $c \in (a, b)$ 为 $f$ 的唯一奇点，且极限 $\lim_{\eta \to 0^+} \left(\int_a^{c-\eta} f(x)\,\mathrm{d}x + \int_{c+\eta}^b f(x)\,\mathrm{d}x\right)$ 存在，则称该极限为 $\int_a^b f(x)\,\mathrm{d}x$ 的 **Cauchy 主值**，记为 $(\mathrm{cpv})\int_a^b f(x)\,\mathrm{d}x$。

当反常积分收敛时，其 Cauchy 主值必存在且等于积分值；反之不成立。例如 $\int_{-\infty}^{+\infty} \sin x\,\mathrm{d}x$ 与 $\int_{-1}^1 \frac{\mathrm{d}x}{x}$ 均发散（因两侧极限须独立存在），但两者的 Cauchy 主值都为 $0$。对非负函数而言，Cauchy 主值存在与反常积分收敛等价。

在数值计算方面，奇点位于端点的无界函数反常积分可直接套用 **Gauss-Legendre 求积公式**，因为其节点全部位于开区间内部，不触及端点奇点；无穷限反常积分则可截断大上限 $A$，或先用 $x = \frac{1}{t}$ 化为有限区间无界函数积分后再用 Gauss 型公式。

---

## 2. 反常积分的收敛判别法

以下定理均以 $\int_a^{+\infty} f(x)\,\mathrm{d}x$ 为主陈述，并在 2.4 节给出无界函数情形的平行结果。

### 2.1 Cauchy 收敛原理与绝对收敛

!!! theorem math-env numbered "定理 8.2.1（反常积分的 Cauchy 收敛原理）"
    反常积分 $\int_a^{+\infty} f(x)\,\mathrm{d}x$ 收敛的充要条件是：对任意 $\varepsilon > 0$，存在 $A_0 \geqslant a$，使得对任意 $A, A' \geqslant A_0$，都有

    $$\left| \int_A^{A'} f(x)\,\mathrm{d}x \right| < \varepsilon.$$

!!! definition math-env numbered "定义 8.2.1（绝对收敛与条件收敛）"
    若 $\int_a^{+\infty} |f(x)|\,\mathrm{d}x$ 收敛，则称 $\int_a^{+\infty} f(x)\,\mathrm{d}x$ **绝对收敛**（absolutely convergent）。若 $\int_a^{+\infty} f(x)\,\mathrm{d}x$ 收敛而 $\int_a^{+\infty} |f(x)|\,\mathrm{d}x$ 发散，则称其**条件收敛**（conditionally convergent）。

!!! theorem math-env numbered "推论（绝对收敛必收敛）"
    若 $\int_a^{+\infty} f(x)\,\mathrm{d}x$ 绝对收敛，则它必收敛，且 $\left|\int_a^{+\infty} f(x)\,\mathrm{d}x\right| \leqslant \int_a^{+\infty} |f(x)|\,\mathrm{d}x$。

*证明*：由 $\left|\int_A^{A'} f(x)\,\mathrm{d}x\right| \leqslant \int_A^{A'} |f(x)|\,\mathrm{d}x$ 与 Cauchy 收敛原理即得。

### 2.2 非负函数反常积分的收敛判别法

当 $f(x) \geqslant 0$ 时，变上限积分 $F(A) = \int_a^A f(x)\,\mathrm{d}x$ 单调递增，故 $\int_a^{+\infty} f(x)\,\mathrm{d}x$ 收敛当且仅当 $F(A)$ 在 $[a, +\infty)$ 上有上界。

!!! theorem math-env numbered "定理 8.2.2（比较判别法及其极限形式）"
    设在 $[A, +\infty)$（某 $A \geqslant a$）上恒有 $f(x) \geqslant 0, \varphi(x) \geqslant 0$：

    1. **不等式形式**：若存在常数 $K > 0$ 使 $0 \leqslant f(x) \leqslant K\varphi(x)$，则 $\int_a^{+\infty} \varphi(x)\,\mathrm{d}x$ 收敛推出 $\int_a^{+\infty} f(x)\,\mathrm{d}x$ 收敛；逆否地，$\int_a^{+\infty} f(x)\,\mathrm{d}x$ 发散推出 $\int_a^{+\infty} \varphi(x)\,\mathrm{d}x$ 发散。
    2. **极限形式**：设 $\lim_{x \to +\infty} \frac{f(x)}{\varphi(x)} = l$（$0 \leqslant l \leqslant +\infty$）。若 $0 \leqslant l < +\infty$ 且 $\int_a^{+\infty} \varphi$ 收敛，则 $\int_a^{+\infty} f$ 收敛；若 $0 < l \leqslant +\infty$ 且 $\int_a^{+\infty} \varphi$ 发散，则 $\int_a^{+\infty} f$ 发散。特别地，当 $0 < l < +\infty$ 时两者同敛散。

取 $\varphi(x) = \frac{1}{x^p}$ 作为比较函数，即得实用性最强的 Cauchy 判别法：

!!! theorem math-env numbered "定理 8.2.3（Cauchy 判别法 / $p$-判别法）"
    设 $f(x) \geqslant 0$ 在 $[a, +\infty) \subset (0, +\infty)$ 上局部可积：

    1. **不等式形式**：若在某 $[A, +\infty)$ 上有 $f(x) \leqslant \frac{K}{x^p}$ 且 $p > 1$，则 $\int_a^{+\infty} f(x)\,\mathrm{d}x$ 收敛；若 $f(x) \geqslant \frac{K}{x^p}$ 且 $p \leqslant 1$，则发散。
    2. **极限形式**：设 $\lim_{x \to +\infty} x^p f(x) = l$。若 $0 \leqslant l < +\infty$ 且 $p > 1$，则收敛；若 $0 < l \leqslant +\infty$ 且 $p \leqslant 1$，则发散。

### 2.3 一般函数反常积分的判别法（Dirichlet 与 Abel 判别法）

对变号函数，先建立积分第二中值定理作为工具。

!!! theorem math-env numbered "定理 8.2.4（积分第二中值定理）"
    设 $f \in R[a, b]$，$g$ 在 $[a, b]$ 上单调，则存在 $\xi \in [a, b]$，使得

    $$\int_a^b f(x)g(x)\,\mathrm{d}x = g(a)\int_a^\xi f(x)\,\mathrm{d}x + g(b)\int_\xi^b f(x)\,\mathrm{d}x.$$

    特别地：
    - 若 $g$ 在 $[a, b]$ 上单调递增且 $g(a) \geqslant 0$，则存在 $\xi \in [a, b]$ 使 $\int_a^b f(x)g(x)\,\mathrm{d}x = g(b)\int_\xi^b f(x)\,\mathrm{d}x$；
    - 若 $g$ 在 $[a, b]$ 上单调递减且 $g(b) \geqslant 0$，则存在 $\xi \in [a, b]$ 使 $\int_a^b f(x)g(x)\,\mathrm{d}x = g(a)\int_a^\xi f(x)\,\mathrm{d}x$。

*证明*（$f \in C[a, b]$ 且 $g' \in R[a, b]$ 的情形）：记 $F(x) = \int_a^x f(t)\,\mathrm{d}t$，则 $F(a) = 0, F'(x) = f(x)$。分部积分得

$$\int_a^b f(x)g(x)\,\mathrm{d}x = F(b)g(b) - \int_a^b F(x)g'(x)\,\mathrm{d}x.$$

因 $g$ 单调故 $g'$ 在 $[a, b]$ 上不变号，对右端第二项应用积分第一中值定理，存在 $\xi \in [a, b]$ 使 $\int_a^b F(x)g'(x)\,\mathrm{d}x = F(\xi)(g(b) - g(a))$，整理即得

$$\int_a^b f(x)g(x)\,\mathrm{d}x = g(a)F(\xi) + g(b)(F(b) - F(\xi)) = g(a)\int_a^\xi f(x)\,\mathrm{d}x + g(b)\int_\xi^b f(x)\,\mathrm{d}x.$$

!!! theorem math-env numbered "定理 8.2.5（Abel 判别法与 Dirichlet 判别法）"
    若下列两个条件之一成立，则反常积分 $\int_a^{+\infty} f(x)g(x)\,\mathrm{d}x$ 收敛：

    1. **Abel 判别法**：$\int_a^{+\infty} f(x)\,\mathrm{d}x$ 收敛，且 $g(x)$ 在 $[a, +\infty)$ 上单调有界；
    2. **Dirichlet 判别法**：变上限积分 $F(A) = \int_a^A f(x)\,\mathrm{d}x$ 在 $[a, +\infty)$ 上有界，且 $g(x)$ 在 $[a, +\infty)$ 上单调并满足 $\lim_{x \to +\infty} g(x) = 0$。

*证明*：对任意 $A, A' \geqslant a$，由积分第二中值定理存在 $\xi$ 介于 $A, A'$ 之间，使得

$$\left| \int_A^{A'} f(x)g(x)\,\mathrm{d}x \right| \leqslant |g(A)|\left|\int_A^\xi f(x)\,\mathrm{d}x\right| + |g(A')|\left|\int_\xi^{A'} f(x)\,\mathrm{d}x\right|.$$

- 在 Abel 条件下：设 $|g(x)| \leqslant G$；对任意 $\varepsilon > 0$，由 $\int_a^{+\infty} f$ 的 Cauchy 收敛原理存在 $A_0$ 使 $A, A' \geqslant A_0$ 时 $\left|\int_A^\xi f\right|, \left|\int_\xi^{A'} f\right| < \frac{\varepsilon}{2G}$，右端小于 $\varepsilon$。
- 在 Dirichlet 条件下：设 $|F(A)| \leqslant M$，则 $\left|\int_A^\xi f\right| = |F(\xi) - F(A)| \leqslant 2M$；由 $\lim_{x\to+\infty}g(x) = 0$ 存在 $A_0$ 使 $x \geqslant A_0$ 时 $|g(x)| < \frac{\varepsilon}{4M}$，右端小于 $2M\cdot\frac{\varepsilon}{4M} + 2M\cdot\frac{\varepsilon}{4M} = \varepsilon$。

由 Cauchy 收敛原理，两种情形下 $\int_a^{+\infty} f(x)g(x)\,\mathrm{d}x$ 均收敛。

!!! example math-env numbered "例 8.2.1（Dirichlet 积分的敛散性）"
    考察 $\int_1^{+\infty} \frac{\sin x}{x}\,\mathrm{d}x$：

    - 因 $\left|\int_1^A \sin x\,\mathrm{d}x\right| = |\cos 1 - \cos A| \leqslant 2$ 有界，且 $\frac{1}{x}$ 在 $[1, +\infty)$ 上单调递减趋于 $0$，由 Dirichlet 判别法知该积分收敛。
    - 考察绝对值：由 $\left|\frac{\sin x}{x}\right| \geqslant \frac{\sin^2 x}{x} = \frac{1}{2x} - \frac{\cos 2x}{2x}$，右端 $\int_1^{+\infty}\frac{\cos 2x}{2x}\,\mathrm{d}x$ 同理收敛而 $\int_1^{+\infty}\frac{\mathrm{d}x}{2x}$ 发散，故 $\int_1^{+\infty}\frac{\sin^2 x}{x}\,\mathrm{d}x$ 发散，从而 $\int_1^{+\infty}\left|\frac{\sin x}{x}\right|\,\mathrm{d}x$ 发散。

    综上，$\int_1^{+\infty} \frac{\sin x}{x}\,\mathrm{d}x$ **条件收敛**。再乘以 $[1, +\infty)$ 上单调有界函数 $\arctan x$，由 Abel 判别法知 $\int_1^{+\infty}\frac{\sin x\arctan x}{x}\,\mathrm{d}x$ 同样条件收敛。

### 2.4 无界函数反常积分的判别法与一致连续性推论

对在 $[a, b]$ 上仅有右端点 $x = b$ 为奇点的无界函数 $f$，全部判别法平行成立（奇点在 $a$ 时只需把 $b - x$ 换为 $x - a$）：

| 判别法 | 无穷限反常积分 $\int_a^{+\infty}$ | 无界函数反常积分 $\int_a^b$（奇点 $b$） |
| :--- | :--- | :--- |
| Cauchy 收敛原理 | $\forall\varepsilon>0,\exists A_0,\forall A,A'\geqslant A_0,\left\lvert\int_A^{A'} f\right\rvert<\varepsilon$ | $\forall\varepsilon>0,\exists\delta>0,\forall\eta,\eta'\in(0,\delta),\left\lvert\int_{b-\eta}^{b-\eta'} f\right\rvert<\varepsilon$ |
| Cauchy 极限判别法（$f \geqslant 0$） | $\lim_{x\to+\infty} x^p f(x) = l$：$p > 1$ 且 $l < +\infty$ 收敛；$p \leqslant 1$ 且 $l > 0$ 发散 | $\lim_{x\to b^-} (b - x)^p f(x) = l$：$p < 1$ 且 $l < +\infty$ 收敛；$p \geqslant 1$ 且 $l > 0$ 发散 |
| Abel 判别法 | $\int_a^{+\infty} f$ 收敛，$g$ 在 $[a, +\infty)$ 单调有界 | $\int_a^b f$ 收敛，$g$ 在 $[a, b)$ 单调有界 |
| Dirichlet 判别法 | $\int_a^A f$ 有界，$g$ 单调且 $\lim_{x\to+\infty} g(x) = 0$ | $\int_a^{b-\eta} f$ 有界，$g$ 单调且 $\lim_{x\to b^-} g(x) = 0$ |

当积分同时包含无穷限与多个有限奇点时，必须先将区间拆分为若干子区间，使每段至多含一个奇点或一个无穷端点，**所有子段同时收敛**时原积分才收敛。

!!! example math-env numbered "例 8.2.2（多奇点混合反常积分）"
    讨论 $\int_0^{+\infty} \frac{x^{1-p}}{|x - 1|^{p+q}}\,\mathrm{d}x$ 的敛散性（$p, q \in \mathbb{R}$）。在 $x = 1$ 处拆分，考察三个边界行为：

    - $x \to 0^+$：被积函数 $\sim \frac{1}{x^{p-1}}$，收敛当且仅当 $p - 1 < 1$，即 $p < 2$；
    - $x \to 1$：被积函数 $\sim \frac{1}{|x - 1|^{p+q}}$，收敛当且仅当 $p + q < 1$；
    - $x \to +\infty$：被积函数 $\sim \frac{1}{x^{2p+q-1}}$，收敛当且仅当 $2p + q - 1 > 1$，即 $2p + q > 2$。

    联立得收敛域为 $p < 2$ 且 $2(1 - p) < q < 1 - p$。

!!! example math-env numbered "例 8.2.3（一致连续且反常可积必趋于零）"
    设 $\int_a^{+\infty} f(x)\,\mathrm{d}x$ 收敛，且 $f$ 在 $[a, +\infty)$ 上一致连续，则 $\lim_{x \to +\infty} f(x) = 0$。

    *证明*：反证。若不然，存在 $\varepsilon_0 > 0$ 及趋于 $+\infty$ 的点列 $\{x_n\}$ 使 $|f(x_n)| \geqslant \varepsilon_0$。由一致连续性，存在 $\delta_0 \in (0, 1)$ 使 $|x' - x''| < \delta_0$ 时 $|f(x') - f(x'')| < \frac{\varepsilon_0}{2}$。对充分大的 $n$（不妨设 $f(x_n) \geqslant \varepsilon_0$），当 $x \in \left[x_n - \frac{\delta_0}{2}, x_n + \frac{\delta_0}{2}\right]$ 时均有 $f(x) > \frac{\varepsilon_0}{2}$，于是

    $$\left| \int_{x_n - \delta_0/2}^{x_n + \delta_0/2} f(x)\,\mathrm{d}x \right| > \frac{\varepsilon_0}{2} \cdot \delta_0,$$

    与反常积分的 Cauchy 收敛原理矛盾。

---

## 相关笔记

- 本系列[含参变量积分](15-parametric-integrals.md)把反常积分推广到含参变量情形，并进一步展开 Euler 积分理论。
- 概率论的[随机变量与分布函数](../prob/02-random-variables-and-distributions.md)中连续型密度积分与抽样分布依赖无穷区间反常积分。

---

## 参考资料

1. 陈纪修、於崇华、金路：《数学分析》（第三版，上册），高等教育出版社，第八章「反常积分」。
