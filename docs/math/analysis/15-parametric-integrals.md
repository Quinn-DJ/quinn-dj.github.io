---
title: 含参变量积分
up: 14-line-surface-integrals-and-field-theory.md
tags:
  - 数学分析
  - 含参变量积分
  - 一致收敛
  - Euler积分
---

# 第15章：含参变量积分

!!! note math-env unnumbered "记号约定"
    本章记号沿用前几章：闭矩形 $[a, b] \times [c, d]$ 上的二元函数写作 $f(x, y)$，对参变量 $y$ 的偏导数记作 $f_y(x, y)$ 或 $\frac{\partial f}{\partial y}$；第一类与第二类 Euler 积分分别记作 $\mathrm{B}(p, q)$ 与 $\Gamma(s)$。

---

## 1. 含参变量的常义积分

### 1.1 定义

设 $f(x, y)$ 在闭矩形 $[a, b] \times [c, d]$ 上连续，对任意固定的 $y \in [c, d]$，积分

$$
I(y) = \int_a^b f(x, y)\,\mathrm{d}x, \quad y \in [c, d]
$$

确定一个关于参变量 $y$ 的一元函数，称为**含参变量常义积分**（proper parametric integral）。例如椭圆 $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$（$b > a > 0$）的四分之一周长可表为 $b\int_0^{\pi/2}\sqrt{1 - k^2\sin^2 t}\,\mathrm{d}t$（$k = \frac{\sqrt{b^2 - a^2}}{b}$），其中积分即为第二类完全椭圆积分。

### 1.2 分析性质

!!! theorem math-env numbered "定理 15.1.1（连续性定理）"
    设 $f(x, y)$ 在闭矩形 $D = [a, b] \times [c, d]$ 上连续，则 $I(y) = \int_a^b f(x, y)\,\mathrm{d}x$ 在 $[c, d]$ 上连续，即极限与积分可交换：

    $$
    \lim_{y \to y_0} \int_a^b f(x, y)\,\mathrm{d}x = \int_a^b \lim_{y \to y_0} f(x, y)\,\mathrm{d}x, \quad y_0 \in [c, d].
    $$

*证明*：$f$ 在紧集 $D$ 上一致连续。对任意 $\varepsilon > 0$，存在 $\delta > 0$ 使当 $(x_1, y_1), (x_2, y_2) \in D$ 且距离小于 $\delta$ 时有 $|f(x_1, y_1) - f(x_2, y_2)| < \varepsilon$。故当 $|y - y_0| < \delta$ 时，

$$
|I(y) - I(y_0)| \leqslant \int_a^b |f(x, y) - f(x, y_0)|\,\mathrm{d}x < (b - a)\varepsilon,
$$

即 $I(y)$ 在 $[c, d]$ 上连续。$\square$

!!! theorem math-env numbered "定理 15.1.2（积分次序交换定理）"
    设 $f(x, y)$ 在闭矩形 $[a, b] \times [c, d]$ 上连续，则

    $$
    \int_c^d \mathrm{d}y \int_a^b f(x, y)\,\mathrm{d}x = \int_a^b \mathrm{d}x \int_c^d f(x, y)\,\mathrm{d}y.
    $$

*证明*：两端均等于二重积分 $\iint_{[a, b] \times [c, d]} f(x, y)\,\mathrm{d}x\mathrm{d}y$。$\square$

!!! example math-env numbered "例 15.1.1（交换积分次序）"
    计算 $I = \int_0^1 \frac{x^b - x^a}{\ln x}\,\mathrm{d}x$（$b > a > 0$）。

    *解*：注意到 $\frac{x^b - x^a}{\ln x} = \int_a^b x^y\,\mathrm{d}y$，且补充定义 $0^y = 0$ 后 $f(x, y) = x^y$ 在 $[0, 1] \times [a, b]$ 上连续，由定理 15.1.2 得

    $$
    I = \int_0^1 \mathrm{d}x \int_a^b x^y\,\mathrm{d}y = \int_a^b \mathrm{d}y \int_0^1 x^y\,\mathrm{d}x = \int_a^b \frac{\mathrm{d}y}{1 + y} = \ln\frac{1 + b}{1 + a}.
    $$

!!! theorem math-env numbered "定理 15.1.3（积分号下求导定理）"
    设 $f(x, y)$ 与 $f_y(x, y)$ 在闭矩形 $[a, b] \times [c, d]$ 上均连续，则 $I(y) = \int_a^b f(x, y)\,\mathrm{d}x$ 在 $[c, d]$ 上可导，且

    $$
    I'(y) = \frac{\mathrm{d}}{\mathrm{d}y}\int_a^b f(x, y)\,\mathrm{d}x = \int_a^b f_y(x, y)\,\mathrm{d}x.
    $$

*证明*：由 Lagrange 微分中值定理，对任意 $y, y + \Delta y \in [c, d]$，存在 $\theta \in (0, 1)$ 使

$$
\frac{I(y + \Delta y) - I(y)}{\Delta y} = \int_a^b f_y(x, y + \theta\Delta y)\,\mathrm{d}x.
$$

因 $f_y$ 在闭矩形上一致连续，令 $\Delta y \to 0$ 并由定理 15.1.1 即得 $I'(y) = \int_a^b f_y(x, y)\,\mathrm{d}x$。$\square$

!!! theorem math-env numbered "定理 15.1.4（变限含参积分的求导公式）"
    设 $f(x, y), f_y(x, y)$ 在 $[a, b] \times [c, d]$ 上连续，$a(y), b(y)$ 在 $[c, d]$ 上可导且值域落入 $[a, b]$，则 $F(y) = \int_{a(y)}^{b(y)} f(x, y)\,\mathrm{d}x$ 在 $[c, d]$ 上可导，且

    $$
    F'(y) = \int_{a(y)}^{b(y)} f_y(x, y)\,\mathrm{d}x + f\bigl(b(y), y\bigr)b'(y) - f\bigl(a(y), y\bigr)a'(y).
    $$

*证明*：令 $I(y, u, v) = \int_u^v f(x, y)\,\mathrm{d}x$，则 $I_y = \int_u^v f_y(x, y)\,\mathrm{d}x$，$I_u = -f(u, y)$，$I_v = f(v, y)$ 均连续，故 $I$ 可微。对复合函数 $F(y) = I(y, a(y), b(y))$ 应用链式法则即得所求。$\square$

!!! example math-env numbered "例 15.1.2（积分号下求导法）"
    计算 $I(\theta) = \int_0^\pi \ln(1 + \theta\cos x)\,\mathrm{d}x$（$|\theta| < 1$）。

    *解*：对任意 $a \in (0, 1)$，$f(x, \theta) = \ln(1 + \theta\cos x)$ 与 $f_\theta(x, \theta) = \frac{\cos x}{1 + \theta\cos x}$ 在 $[0, \pi] \times [-a, a]$ 上连续，故对 $|\theta| < 1$（先设 $\theta \neq 0$）有

    $$
    I'(\theta) = \int_0^\pi \frac{\cos x}{1 + \theta\cos x}\,\mathrm{d}x = \frac{1}{\theta}\int_0^\pi \left(1 - \frac{1}{1 + \theta\cos x}\right)\mathrm{d}x = \frac{\pi}{\theta} - \frac{\pi}{\theta\sqrt{1 - \theta^2}},
    $$

    其中 $\int_0^\pi \frac{\mathrm{d}x}{1 + \theta\cos x} = \frac{\pi}{\sqrt{1 - \theta^2}}$ 由万能代换 $t = \tan\frac{x}{2}$ 算得。再对 $\theta$ 积分并利用初值 $I(0) = 0$，得

    $$
    I(\theta) = \pi\ln\frac{1 + \sqrt{1 - \theta^2}}{2}.
    $$

---

## 2. 含参变量的反常积分

### 2.1 一致收敛的定义

!!! definition math-env numbered "定义 15.2.1（含参变量反常积分的一致收敛）"
    1. **无穷区间情形**：设 $f(x, y)$ 定义在 $[a, +\infty) \times [c, d]$ 上，且对每个 $y \in [c, d]$ 反常积分 $I(y) = \int_a^{+\infty} f(x, y)\,\mathrm{d}x$ 收敛。若对任意 $\varepsilon > 0$，存在与 $y$ 无关的 $A_0 > a$，使得当 $A > A_0$ 时对所有 $y \in [c, d]$ 均有

        $$
        \left|\int_A^{+\infty} f(x, y)\,\mathrm{d}x\right| < \varepsilon,
        $$

        则称 $\int_a^{+\infty} f(x, y)\,\mathrm{d}x$ 关于 $y$ 在 $[c, d]$ 上**一致收敛**（uniformly convergent）。
    2. **无界函数情形**：设 $b$ 为奇点，$I(y) = \int_a^b f(x, y)\,\mathrm{d}x$ 对每个 $y \in [c, d]$ 收敛。若对任意 $\varepsilon > 0$，存在与 $y$ 无关的 $\delta > 0$，使得当 $0 < \eta < \delta$ 时对所有 $y \in [c, d]$ 均有

        $$
        \left|\int_{b - \eta}^b f(x, y)\,\mathrm{d}x\right| < \varepsilon,
        $$

        则称 $\int_a^b f(x, y)\,\mathrm{d}x$ 关于 $y$ 在 $[c, d]$ 上一致收敛。

若含参反常积分在开区间 $(c, d)$ 的任意闭子区间 $[c_1, d_1] \subset (c, d)$ 上一致收敛，则称它在 $(c, d)$ 上**内闭一致收敛**。例如 $\int_0^{+\infty}\mathrm{e}^{-\alpha x}\,\mathrm{d}x$ 在 $[\alpha_0, +\infty)$（$\alpha_0 > 0$）上一致收敛，从而在 $(0, +\infty)$ 上内闭一致收敛，但在 $(0, +\infty)$ 上不一致收敛（因为对任意 $A > 0$，$\lim_{\alpha \to 0^+}\int_A^{+\infty}\mathrm{e}^{-\alpha x}\,\mathrm{d}x = \lim_{\alpha \to 0^+}\frac{\mathrm{e}^{-\alpha A}}{\alpha} = +\infty$）。

### 2.2 一致收敛的判别法

以下均以无穷区间 $\int_a^{+\infty} f(x, y)\,\mathrm{d}x$ 为例陈述，无界函数情形完全平行。

!!! theorem math-env numbered "定理 15.2.1（Cauchy 收敛原理）"
    $\int_a^{+\infty} f(x, y)\,\mathrm{d}x$ 在 $[c, d]$ 上一致收敛的充分必要条件是：对任意 $\varepsilon > 0$，存在与 $y$ 无关的 $A_0 > a$，使得对任意 $A', A > A_0$ 及任意 $y \in [c, d]$，成立

    $$
    \left|\int_A^{A'} f(x, y)\,\mathrm{d}x\right| < \varepsilon.
    $$

由逆否命题得**非一致收敛判别推论**：若存在 $\varepsilon_0 > 0$，对任意 $A_0 > a$ 均存在 $A', A > A_0$ 与 $y_{A_0} \in [c, d]$ 使 $\left|\int_A^{A'} f(x, y_{A_0})\,\mathrm{d}x\right| \geqslant \varepsilon_0$，则该积分在 $[c, d]$ 上非一致收敛。

!!! theorem math-env numbered "定理 15.2.2（Weierstrass 判别法 / $M$-判别法）"
    若存在与 $y$ 无关的非负函数 $F(x)$，使得 $|f(x, y)| \leqslant F(x)$（$x \geqslant a, y \in [c, d]$）且 $\int_a^{+\infty} F(x)\,\mathrm{d}x$ 收敛，则 $\int_a^{+\infty} f(x, y)\,\mathrm{d}x$ 在 $[c, d]$ 上一致收敛。

*证明*：由 $\int_a^{+\infty} F(x)\,\mathrm{d}x$ 的 Cauchy 准则，对任意 $\varepsilon > 0$ 存在 $A_0$ 使 $A', A > A_0$ 时 $\int_A^{A'} F(x)\,\mathrm{d}x < \varepsilon$，从而对所有 $y \in [c, d]$ 有 $\left|\int_A^{A'} f(x, y)\,\mathrm{d}x\right| \leqslant \int_A^{A'} F(x)\,\mathrm{d}x < \varepsilon$。$\square$

!!! theorem math-env numbered "定理 15.2.3（Abel 判别法与 Dirichlet 判别法）"
    设 $f(x, y), g(x, y)$ 满足以下两组条件之一，则 $\int_a^{+\infty} f(x, y)g(x, y)\,\mathrm{d}x$ 在 $[c, d]$ 上一致收敛：

    1. **Abel 判别法**：(a) $\int_a^{+\infty} f(x, y)\,\mathrm{d}x$ 在 $[c, d]$ 上一致收敛；(b) 对每个固定 $y \in [c, d]$，$g(x, y)$ 关于 $x$ 单调；(c) $g(x, y)$ 在 $[a, +\infty) \times [c, d]$ 上一致有界（$|g(x, y)| \leqslant L$）。
    2. **Dirichlet 判别法**：(a) 变限积分 $\int_a^A f(x, y)\,\mathrm{d}x$ 一致有界（$\left|\int_a^A f(x, y)\,\mathrm{d}x\right| \leqslant L$）；(b) 对每个固定 $y \in [c, d]$，$g(x, y)$ 关于 $x$ 单调；(c) 当 $x \to +\infty$ 时，$g(x, y)$ 关于 $y \in [c, d]$ 一致趋于 $0$。

*证明（Abel 判别法）*：由 $\int_a^{+\infty} f(x, y)\,\mathrm{d}x$ 的一致收敛性，对任意 $\varepsilon > 0$ 存在 $A_0$ 使 $A', A > A_0$ 时对一切 $y \in [c, d]$ 有 $\left|\int_A^{A'} f(x, y)\,\mathrm{d}x\right| < \varepsilon$。对 $g(\cdot, y)$ 应用积分第二中值定理，存在 $\xi \in [A, A']$ 使

$$
\left|\int_A^{A'} f(x, y)g(x, y)\,\mathrm{d}x\right| = \left|g(A, y)\int_A^\xi f(x, y)\,\mathrm{d}x + g(A', y)\int_\xi^{A'} f(x, y)\,\mathrm{d}x\right| < 2L\varepsilon.
$$

由 Cauchy 准则即得一致收敛。Dirichlet 判别法同理，利用 $\left|\int_A^\xi f\right| \leqslant 2L$ 与 $|g(A, y)| < \varepsilon$ 即可。$\square$

!!! theorem math-env numbered "定理 15.2.4（Dini 定理）"
    设 $f(x, y)$ 在 $[a, +\infty) \times [c, d]$ 上连续且**保持定号**。若 $I(y) = \int_a^{+\infty} f(x, y)\,\mathrm{d}x$ 在 $[c, d]$ 上连续，则 $\int_a^{+\infty} f(x, y)\,\mathrm{d}x$ 在 $[c, d]$ 上一致收敛。

*证明*：不妨设 $f \geqslant 0$。反设不一致收敛，则存在 $\varepsilon_0 > 0$ 及点列 $\{y_n\} \subset [c, d]$ 使 $\int_n^{+\infty} f(x, y_n)\,\mathrm{d}x \geqslant \varepsilon_0$（$n > a$）。取收敛子列（仍记作 $\{y_n\}$）设 $y_n \to y_0 \in [c, d]$。因 $\int_a^{+\infty} f(x, y_0)\,\mathrm{d}x$ 收敛，存在 $A > a$ 使 $\int_A^{+\infty} f(x, y_0)\,\mathrm{d}x < \varepsilon_0 / 2$。但由 $I(y)$ 与 $\int_a^A f(x, y)\,\mathrm{d}x$ 均连续，余项 $\int_A^{+\infty} f(x, y)\,\mathrm{d}x$ 在 $y_0$ 连续，从而

$$
\varepsilon_0 \leqslant \lim_{n \to \infty} \int_n^{+\infty} f(x, y_n)\,\mathrm{d}x \leqslant \lim_{n \to \infty} \int_A^{+\infty} f(x, y_n)\,\mathrm{d}x = \int_A^{+\infty} f(x, y_0)\,\mathrm{d}x < \frac{\varepsilon_0}{2},
$$

矛盾。$\square$

| 判别法 | 适用结构 | 关键条件 | 典型例子 |
| :--- | :--- | :--- | :--- |
| Weierstrass | 绝对收敛型 | $\lvert f(x, y) \rvert \leqslant F(x)$ 且 $\int_a^{+\infty} F\,\mathrm{d}x < +\infty$ | $\int_0^{+\infty}\frac{\mathrm{e}^{-\alpha x}}{1 + x^2}\,\mathrm{d}x$（$\alpha \geqslant 0$） |
| Abel | 乘积 $f \cdot g$ | $\int f$ 一致收敛，$g$ 单调且一致有界 | $\int_0^{+\infty}\mathrm{e}^{-\alpha x}\frac{\sin x}{x}\,\mathrm{d}x$（$\alpha \geqslant 0$） |
| Dirichlet | 振荡乘积 $f \cdot g$ | $\int_a^A f$ 一致有界，$g$ 单调且一致趋于 $0$ | $\int_0^{+\infty}\frac{\sin xy}{x}\,\mathrm{d}x$（$y \geqslant y_0 > 0$） |
| Dini | 定号函数 | $f$ 连续定号，且 $I(y)$ 在闭区间连续 | 由极限函数连续性反推一致收敛 |

!!! example math-env numbered "例 15.2.1（混合型反常积分的内闭一致收敛）"
    证明 $\int_0^{+\infty}\frac{\cos x^2}{x^p}\,\mathrm{d}x$ 关于 $p$ 在 $(-1, 1)$ 上内闭一致收敛。

    *解*：任取 $[p_0, p_1] \subset (-1, 1)$，拆分 $\int_0^{+\infty} = \int_0^1 + \int_1^{+\infty} = I_1 + I_2$：

    - 对 $I_1$，在 $(0, 1] \times [p_0, p_1]$ 上有 $\left|\frac{\cos x^2}{x^p}\right| \leqslant \frac{1}{x^{p_1}}$，因 $p_1 < 1$ 故 $\int_0^1 x^{-p_1}\,\mathrm{d}x$ 收敛，由 Weierstrass 判别法知 $I_1$ 一致收敛。
    - 对 $I_2$，作代换 $t = x^2$ 得 $I_2 = \frac{1}{2}\int_1^{+\infty}\frac{\cos t}{t^{(p+1)/2}}\,\mathrm{d}t$。因 $\left|\int_1^A \cos t\,\mathrm{d}t\right| \leqslant 2$，且 $t^{-(p+1)/2}$ 关于 $t$ 单调递减并被 $t^{-(p_0+1)/2}$ 控制（$p_0 + 1 > 0$），一致趋于 $0$，由 Dirichlet 判别法知 $I_2$ 一致收敛。

### 2.3 一致收敛积分的分析性质

任取严格递增数列 $\{a_n\}$ 满足 $a_0 = a, a_n \to +\infty$，置 $u_n(y) = \int_{a_{n-1}}^{a_n} f(x, y)\,\mathrm{d}x$，则 $\int_a^{+\infty} f(x, y)\,\mathrm{d}x = \sum_{n=1}^\infty u_n(y)$。

!!! lemma math-env numbered "引理 15.2.1"
    若 $\int_a^{+\infty} f(x, y)\,\mathrm{d}x$ 在 $[c, d]$ 上一致收敛，则函数项级数 $\sum_{n=1}^\infty u_n(y)$ 在 $[c, d]$ 上一致收敛。

借助引理 15.2.1 与第 10 章函数项级数一致收敛的三大定理，立得以下三条核心性质：

!!! theorem math-env numbered "定理 15.2.5（连续性定理）"
    设 $f(x, y)$ 在 $[a, +\infty) \times [c, d]$ 上连续，$\int_a^{+\infty} f(x, y)\,\mathrm{d}x$ 在 $[c, d]$ 上一致收敛，则 $I(y) = \int_a^{+\infty} f(x, y)\,\mathrm{d}x$ 在 $[c, d]$ 上连续，即 $\lim_{y \to y_0}\int_a^{+\infty} f(x, y)\,\mathrm{d}x = \int_a^{+\infty} f(x, y_0)\,\mathrm{d}x$。

!!! theorem math-env numbered "定理 15.2.6（积分次序交换定理）"
    1. **有限-无穷情形**：设 $f(x, y)$ 在 $[a, +\infty) \times [c, d]$ 上连续，$\int_a^{+\infty} f(x, y)\,\mathrm{d}x$ 在 $[c, d]$ 上一致收敛，则

        $$
        \int_c^d \mathrm{d}y \int_a^{+\infty} f(x, y)\,\mathrm{d}x = \int_a^{+\infty} \mathrm{d}x \int_c^d f(x, y)\,\mathrm{d}y.
        $$

    2. **双无穷情形（定理 15.2.6'）**：设 $f(x, y)$ 在 $[a, +\infty) \times [c, +\infty)$ 上连续，$\int_a^{+\infty} f(x, y)\,\mathrm{d}x$ 在任意 $[c, C]$ 上一致收敛，$\int_c^{+\infty} f(x, y)\,\mathrm{d}y$ 在任意 $[a, A]$ 上一致收敛，且 $\int_a^{+\infty}\mathrm{d}x\int_c^{+\infty} |f(x, y)|\,\mathrm{d}y$ 与 $\int_c^{+\infty}\mathrm{d}y\int_a^{+\infty} |f(x, y)|\,\mathrm{d}x$ 之一收敛，则

        $$
        \int_c^{+\infty}\mathrm{d}y \int_a^{+\infty} f(x, y)\,\mathrm{d}x = \int_a^{+\infty}\mathrm{d}x \int_c^{+\infty} f(x, y)\,\mathrm{d}y.
        $$

!!! theorem math-env numbered "定理 15.2.7（积分号下求导定理）"
    设 $f(x, y), f_y(x, y)$ 在 $[a, +\infty) \times [c, d]$ 上连续，$\int_a^{+\infty} f(x, y)\,\mathrm{d}x$ 在 $[c, d]$ 上逐点收敛，且 $\int_a^{+\infty} f_y(x, y)\,\mathrm{d}x$ 在 $[c, d]$ 上一致收敛，则 $I(y) = \int_a^{+\infty} f(x, y)\,\mathrm{d}x$ 在 $[c, d]$ 上可导，且

    $$
    I'(y) = \int_a^{+\infty} f_y(x, y)\,\mathrm{d}x.
    $$

*证明*：记 $\varphi(y) = \int_a^{+\infty} f_y(x, y)\,\mathrm{d}x$，由定理 15.2.5 知 $\varphi$ 连续。对任意 $y \in [c, d]$，由定理 15.2.6 得

$$
\int_c^y \varphi(z)\,\mathrm{d}z = \int_a^{+\infty}\mathrm{d}x \int_c^y f_z(x, z)\,\mathrm{d}z = \int_a^{+\infty}\bigl[f(x, y) - f(x, c)\bigr]\mathrm{d}x = I(y) - I(c).
$$

两边对 $y$ 求导即得 $I'(y) = \varphi(y)$。$\square$

!!! example math-env numbered "例 15.2.2（Dirichlet 积分）"
    计算 $I = \int_0^{+\infty}\frac{\sin x}{x}\,\mathrm{d}x$。

    *解*：引入收敛因子 $\mathrm{e}^{-\alpha x}$，定义 $I(\alpha) = \int_0^{+\infty}\mathrm{e}^{-\alpha x}\frac{\sin x}{x}\,\mathrm{d}x$（$\alpha \geqslant 0$）。由 Abel 判别法，$I(\alpha)$ 在 $[0, +\infty)$ 上一致收敛，故 $I(\alpha)$ 在 $[0, +\infty)$ 上连续，特别地 $I = I(0) = \lim_{\alpha \to 0^+} I(\alpha)$。对任意 $\alpha_0 > 0$，偏导积分 $-\int_0^{+\infty}\mathrm{e}^{-\alpha x}\sin x\,\mathrm{d}x$ 在 $[\alpha_0, +\infty)$ 上被 $\mathrm{e}^{-\alpha_0 x}$ 控制而一致收敛，故在 $(0, +\infty)$ 上可微且

    $$
    I'(\alpha) = -\int_0^{+\infty}\mathrm{e}^{-\alpha x}\sin x\,\mathrm{d}x = -\frac{1}{1 + \alpha^2} \implies I(\alpha) = -\arctan\alpha + C.
    $$

    又 $|I(\alpha)| \leqslant \int_0^{+\infty}\mathrm{e}^{-\alpha x}\,\mathrm{d}x = \frac{1}{\alpha} \to 0$（$\alpha \to +\infty$），得 $C = \frac{\pi}{2}$，于是 $I = \lim_{\alpha \to 0^+}\left(\frac{\pi}{2} - \arctan\alpha\right) = \frac{\pi}{2}$。由此立得符号函数的积分表示 $\operatorname{sgn}(x) = \frac{2}{\pi}\int_0^{+\infty}\frac{\sin xt}{t}\,\mathrm{d}t$。

!!! example math-env numbered "例 15.2.3（含参 Gauss 积分与常微分方程法）"
    计算 $I(x) = \int_0^{+\infty}\mathrm{e}^{-t^2}\cos(2xt)\,\mathrm{d}t$（$x \in \mathbb{R}$）。

    *解*：因 $\left|-2t\mathrm{e}^{-t^2}\sin(2xt)\right| \leqslant 2t\mathrm{e}^{-t^2}$ 且 $\int_0^{+\infty} t\mathrm{e}^{-t^2}\,\mathrm{d}t$ 收敛，可在 $\mathbb{R}$ 上积分号下求导并分部积分：

    $$
    I'(x) = -2\int_0^{+\infty} t\mathrm{e}^{-t^2}\sin(2xt)\,\mathrm{d}t = \bigl[\mathrm{e}^{-t^2}\sin(2xt)\bigr]_0^{+\infty} - 2x\int_0^{+\infty}\mathrm{e}^{-t^2}\cos(2xt)\,\mathrm{d}t = -2x I(x).
    $$

    解此一阶线性微分方程得 $I(x) = C\mathrm{e}^{-x^2}$，代入 $I(0) = \int_0^{+\infty}\mathrm{e}^{-t^2}\,\mathrm{d}t = \frac{\sqrt{\pi}}{2}$，得 $I(x) = \frac{\sqrt{\pi}}{2}\mathrm{e}^{-x^2}$。

---

## 3. Euler 积分

### 3.1 Beta 函数（第一类 Euler 积分）

!!! definition math-env numbered "定义 15.3.1（Beta 函数）"
    定义第一类 Euler 积分（**Beta 函数**）为

    $$
    \mathrm{B}(p, q) = \int_0^1 x^{p-1}(1 - x)^{q-1}\,\mathrm{d}x.
    $$

    将积分拆为 $\int_0^{1/2} + \int_{1/2}^1$，易见其在 $x = 0$ 处收敛当且仅当 $p > 0$，在 $x = 1$ 处收敛当且仅当 $q > 0$，故定义域为 $(0, +\infty) \times (0, +\infty)$。

Beta 函数的基本性质：

1. **连续性**：在任意 $[p_0, +\infty) \times [q_0, +\infty)$（$p_0, q_0 > 0$）上被 $x^{p_0-1}(1 - x)^{q_0-1}$ 控制，由 Weierstrass 判别法一致收敛，从而 $\mathrm{B}(p, q)$ 在 $(0, +\infty)^2$ 上连续。
2. **对称性**：作代换 $x = 1 - t$，得 $\mathrm{B}(p, q) = \mathrm{B}(q, p)$。
3. **递推公式**：对 $p > 0, q > 1$ 分部积分并移项，得

    $$
    \mathrm{B}(p, q) = \frac{q - 1}{p + q - 1}\mathrm{B}(p, q - 1), \qquad \mathrm{B}(p, q) = \frac{(p - 1)(q - 1)}{(p + q - 1)(p + q - 2)}\mathrm{B}(p - 1, q - 1)\quad (p, q > 1).
    $$

4. **常用等价表示**：
    - 三角形式（$x = \cos^2\varphi$）：$\mathrm{B}(p, q) = 2\int_0^{\pi/2}\cos^{2p-1}\varphi\sin^{2q-1}\varphi\,\mathrm{d}\varphi$，特别地 $\mathrm{B}\left(\frac{1}{2}, \frac{1}{2}\right) = \pi$。
    - 无穷区间形式（$x = \frac{1}{1 + t}$）：

        $$
        \mathrm{B}(p, q) = \int_0^{+\infty}\frac{t^{q-1}}{(1 + t)^{p+q}}\,\mathrm{d}t = \int_0^1 \frac{t^{p-1} + t^{q-1}}{(1 + t)^{p+q}}\,\mathrm{d}t.
        $$

### 3.2 Gamma 函数（第二类 Euler 积分）

!!! definition math-env numbered "定义 15.3.2（Gamma 函数）"
    定义第二类 Euler 积分（**Gamma 函数**）为

    $$
    \Gamma(s) = \int_0^{+\infty} x^{s-1}\mathrm{e}^{-x}\,\mathrm{d}x, \quad s > 0.
    $$

    拆分 $\int_0^1 + \int_1^{+\infty}$，前者收敛当且仅当 $s > 0$，后者对一切 $s \in \mathbb{R}$ 收敛，故定义域为 $(0, +\infty)$。

Gamma 函数的基本性质：

1. **连续性与无穷次可微性**：在任意 $[a, b] \subset (0, +\infty)$ 上，$\int_0^1$ 被 $x^{a-1}\mathrm{e}^{-x}$ 控制、$\int_1^{+\infty}$ 被 $x^{b-1}\mathrm{e}^{-x}$ 控制，一致收敛；同理可证各阶偏导积分在 $[a, b]$ 上均一致收敛，故 $\Gamma \in C^\infty(0, +\infty)$ 且

    $$
    \Gamma^{(n)}(s) = \int_0^{+\infty} x^{s-1}\mathrm{e}^{-x}(\ln x)^n\,\mathrm{d}x, \quad s > 0.
    $$

2. **递推公式与阶乘推广**：分部积分得 $\Gamma(s + 1) = s\Gamma(s)$（$s > 0$）。因 $\Gamma(1) = 1$，对正整数 $n$ 有 $\Gamma(n + 1) = n!$；又 $\lim_{s \to 0^+}\Gamma(s) = \lim_{s \to 0^+}\frac{\Gamma(s + 1)}{s} = +\infty$。
3. **常用变量代换表示**：
    - 令 $x = t^2$：$\Gamma(s) = 2\int_0^{+\infty} t^{2s-1}\mathrm{e}^{-t^2}\,\mathrm{d}t$，特别地 $\Gamma\left(\frac{1}{2}\right) = 2\int_0^{+\infty}\mathrm{e}^{-t^2}\,\mathrm{d}t = \sqrt{\pi}$。
    - 令 $x = \alpha t$（$\alpha > 0$）：$\Gamma(s) = \alpha^s\int_0^{+\infty} t^{s-1}\mathrm{e}^{-\alpha t}\,\mathrm{d}t$。
4. **定义域延拓**：反复利用 $\Gamma(s) = \frac{\Gamma(s + 1)}{s}$ 可将 $\Gamma(s)$ 逐段延拓到 $\mathbb{R} \setminus \{0, -1, -2, \dots\}$ 上。

### 3.3 Beta 与 Gamma 函数的关系及重要公式

!!! theorem math-env numbered "定理 15.3.1（Beta 与 Gamma 函数的关系）"
    对任意 $p > 0, q > 0$，成立

    $$
    \mathrm{B}(p, q) = \frac{\Gamma(p)\Gamma(q)}{\Gamma(p + q)}.
    $$

*证明*：在第一象限 $\Omega = [0, +\infty)^2$ 上将乘积化为反常二重积分，再作极坐标变换 $s = r\cos\theta, t = r\sin\theta$：

$$
\Gamma(p)\Gamma(q) = 4\iint_\Omega s^{2p-1}t^{2q-1}\mathrm{e}^{-(s^2 + t^2)}\,\mathrm{d}s\mathrm{d}t = \left(2\int_0^{\pi/2}\cos^{2p-1}\theta\sin^{2q-1}\theta\,\mathrm{d}\theta\right)\left(2\int_0^{+\infty} r^{2(p+q)-1}\mathrm{e}^{-r^2}\,\mathrm{d}r\right) = \mathrm{B}(p, q)\Gamma(p + q). \quad \square
$$

结合定理 15.3.1 可直接写出常用三角积分与 $n$ 维球体体积公式（$\alpha > -1$）：

$$
\int_0^{\pi/2}\sin^\alpha x\,\mathrm{d}x = \frac{\sqrt{\pi}}{2}\frac{\Gamma\left(\frac{\alpha + 1}{2}\right)}{\Gamma\left(\frac{\alpha + 2}{2}\right)}, \qquad V_n(R) = \frac{\pi^{n/2}}{\Gamma\left(\frac{n}{2} + 1\right)}R^n.
$$

!!! theorem math-env numbered "定理 15.3.2（Legendre 倍元公式）"
    对任意 $s > 0$，成立

    $$
    \Gamma(s)\Gamma\left(s + \frac{1}{2}\right) = \frac{\sqrt{\pi}}{2^{2s - 1}}\Gamma(2s).
    $$

*证明*：在 $\mathrm{B}(s, s) = 2\int_0^{1/2}\left[\frac{1}{4} - \left(\frac{1}{2} - x\right)^2\right]^{s-1}\mathrm{d}x$ 中作代换 $\frac{1}{2} - x = \frac{1}{2}\sqrt{t}$，得 $\mathrm{B}(s, s) = 2^{1-2s}\mathrm{B}\left(\frac{1}{2}, s\right)$。两端用定理 15.3.1 改写并消去 $\Gamma(s)$ 即得结论。$\square$

!!! lemma math-env numbered "引理 15.3.1（控制收敛型极限与积分交换）"
    设连续可积函数列 $\{u_n(x)\}$ 在 $[a, b)$ 上收敛于 $u(x)$，存在可积函数 $\varphi(x)$ 使 $0 \leqslant u_n(x) \leqslant \varphi(x)$（$x \in [a, b)$），且对任意 $\varepsilon > 0$，$\{u_n\}$ 在 $[a, b - \varepsilon]$ 上一致收敛，则 $\lim_{n \to \infty}\int_a^b u_n(x)\,\mathrm{d}x = \int_a^b u(x)\,\mathrm{d}x$。（将 $[a, b)$ 换为 $(a, b]$ 或 $(a, b)$ 时同样成立。）

!!! theorem math-env numbered "定理 15.3.3（余元公式）"
    对任意 $s \in (0, 1)$，成立

    $$
    \Gamma(s)\Gamma(1 - s) = \frac{\pi}{\sin\pi s}.
    $$

*证明*：由定理 15.3.1 及 Beta 函数的无穷区间表示，

$$
\Gamma(s)\Gamma(1 - s) = \mathrm{B}(s, 1 - s) = \int_0^1 \frac{t^{s-1}}{1 + t}\,\mathrm{d}t + \int_1^{+\infty}\frac{t^{s-1}}{1 + t}\,\mathrm{d}t.
$$

对第一项展开 $\frac{t^{s-1}}{1 + t} = \sum_{n=0}^\infty (-1)^n t^{s+n-1}$，其部分和满足 $0 < u_n(t) = \frac{t^{s-1}(1 - (-t)^n)}{1 + t} \leqslant t^{s-1}$ 且在 $(0, 1)$ 内闭一致收敛，由引理 15.3.1 逐项积分得 $\int_0^1 \frac{t^{s-1}}{1 + t}\,\mathrm{d}t = \sum_{n=0}^\infty \frac{(-1)^n}{s + n}$。对第二项令 $t = 1/u$ 化为第一项（$s$ 换为 $1 - s$），得 $\sum_{n=0}^\infty \frac{(-1)^n}{1 - s + n} = \sum_{n=1}^\infty \frac{(-1)^n}{s - n}$。两项相加并应用余割展开（引理 15.3.2，由 $\sin x = x\prod_{n=1}^\infty\left(1 - \frac{x^2}{n^2\pi^2}\right)$ 取对数逐项求导再结合 $\frac{1}{\sin x} = \frac{1}{2}\left(\tan\frac{x}{2} + \cot\frac{x}{2}\right)$ 导出）即得

$$
\Gamma(s)\Gamma(1 - s) = \frac{1}{s} + \sum_{n=1}^\infty (-1)^n\left(\frac{1}{s + n} + \frac{1}{s - n}\right) = \frac{\pi}{\sin\pi s}. \quad \square
$$

!!! theorem math-env numbered "定理 15.3.4（Stirling 公式）"
    对任意 $s > 0$，存在 $\theta \in (0, 1)$ 使得

    $$
    \Gamma(s + 1) = \sqrt{2\pi s}\left(\frac{s}{\mathrm{e}}\right)^s \mathrm{e}^{\frac{\theta}{12s}}.
    $$

    特别地，当 $s = n \in \mathbb{N}_+$ 时，有 $n! = \sqrt{2\pi n}\left(\frac{n}{\mathrm{e}}\right)^n \mathrm{e}^{\frac{\theta}{12n}} \sim \sqrt{2\pi n}\left(\frac{n}{\mathrm{e}}\right)^n$。

!!! example math-env numbered "例 15.3.1（用 Euler 积分计算反常二重积分）"
    求正数 $\alpha, \beta$ 的取值范围，使 $I = \iint_{x \geqslant 0, y \geqslant 0} \frac{\mathrm{d}x\mathrm{d}y}{1 + x^\alpha + y^\beta}$ 收敛，并求其值。

    *解*：作变换 $x = u^{2/\alpha}, y = v^{2/\beta}$ 再转极坐标 $u = r\cos\theta, v = r\sin\theta$，非负被积函数可直接分离变量：

    $$
    I = \frac{4}{\alpha\beta}\left(\int_0^{\pi/2}\cos^{\frac{2}{\alpha}-1}\theta\sin^{\frac{2}{\beta}-1}\theta\,\mathrm{d}\theta\right)\left(\int_0^{+\infty}\frac{r^{\frac{2}{\alpha} + \frac{2}{\beta} - 1}}{1 + r^2}\,\mathrm{d}r\right).
    $$

    第一因子等于 $\frac{1}{2}\mathrm{B}\left(\frac{1}{\alpha}, \frac{1}{\beta}\right)$；第二因子作代换 $r^2 = t$ 化为 $\frac{1}{2}\int_0^{+\infty}\frac{t^{\frac{1}{\alpha} + \frac{1}{\beta} - 1}}{1 + t}\,\mathrm{d}t$，其收敛当且仅当 $\frac{1}{\alpha} + \frac{1}{\beta} < 1$，此时值为 $\frac{1}{2}\mathrm{B}\left(\frac{1}{\alpha} + \frac{1}{\beta}, 1 - \frac{1}{\alpha} - \frac{1}{\beta}\right)$。化简得

    $$
    I = \frac{1}{\alpha\beta}\Gamma\left(\frac{1}{\alpha}\right)\Gamma\left(\frac{1}{\beta}\right)\Gamma\left(1 - \frac{1}{\alpha} - \frac{1}{\beta}\right).
    $$

---

## 相关笔记

- 概率论的[数字特征与特征函数](../prob/03-numerical-characteristics-and-characteristic-functions.md)利用含参变量积分求导从特征函数导出各阶矩，并常用 Gamma 与 Beta 函数计算分布常数。

---

## 参考资料

1. 陈纪修、於崇华、金路：《数学分析》（第三版，下册），高等教育出版社，第十五章（第 1 节至第 3 节）。
