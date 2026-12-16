---
title: 微分
up: 03-function-limits-and-continuity.md
tags:
  - 数学分析
  - 微分
  - 导数
  - 高阶导数
---

# 第四章：微分

!!! note math-env unnumbered "记号约定"
    若没有特别说明，本章采用以下记号：

    - $\Delta x$ 表示自变量增量，$\Delta y = f(x_0 + \Delta x) - f(x_0)$ 表示因变量差分（增量）。
    - $\mathrm{d}y = \mathrm{d}f(x)$ 表示一阶微分，$\mathrm{d}^n y$ 表示 $n$ 阶微分；注意区分 $\mathrm{d}(x^2) = 2x\,\mathrm{d}x$、$\mathrm{d}x^2 = (\mathrm{d}x)^2$ 与 $\mathrm{d}^2 x = \mathrm{d}(\mathrm{d}x)$。
    - $f'(x)$、$\frac{\mathrm{d}f}{\mathrm{d}x}$ 表示一阶导数，$f_-'(x_0)$、$f_+'(x_0)$ 表示左右导数，$f^{(n)}(x)$、$\frac{\mathrm{d}^n f}{\mathrm{d}x^n}$ 表示 $n$ 阶导数。

---

## 微分和导数

### 微分与导数的定义

!!! definition math-env numbered "定义 4.1.1（微分）"
    设函数 $y = f(x)$ 在 $x_0$ 的某邻域内有定义。若存在只与 $x_0$ 有关而与 $\Delta x$ 无关的常数 $g(x_0)$，使得当 $\Delta x \to 0$ 时恒有

    $$
    \Delta y = f(x_0 + \Delta x) - f(x_0) = g(x_0)\Delta x + o(\Delta x),
    $$

    则称 $f(x)$ 在 $x_0$ 处**可微（differentiable）**，称 $\Delta y$ 的线性主要部分 $g(x_0)\Delta x$ 为 $f$ 在 $x_0$ 处的**微分（differential）**，记作 $\mathrm{d}y = g(x_0)\,\mathrm{d}x$（其中 $\mathrm{d}x = \Delta x$）。

可微必连续（$\Delta x \to 0 \Rightarrow \Delta y \to 0$），但连续未必可微，例如 $f(x) = \sqrt[3]{x^2}$ 在 $x = 0$ 处连续，但 $\Delta y = (\Delta x)^{2/3}$ 关于 $\Delta x$ 是低阶无穷小，故不可微。

!!! definition math-env numbered "定义 4.1.2（导数）"
    若极限

    $$
    \lim_{\Delta x \to 0} \frac{\Delta y}{\Delta x} = \lim_{\Delta x \to 0} \frac{f(x_0 + \Delta x) - f(x_0)}{\Delta x} = \lim_{x \to x_0} \frac{f(x) - f(x_0)}{x - x_0}
    $$

    存在且有限，称 $f(x)$ 在 $x_0$ 处**可导（derivable）**，称该极限值为 $f$ 在 $x_0$ 处的**导数（derivative）**，记作 $f'(x_0)$ 或 $\left.\frac{\mathrm{d}y}{\mathrm{d}x}\right|_{x = x_0}$。

!!! theorem math-env numbered "定理 4.1.1（一元函数可微与可导的等价性）"
    一元函数 $y = f(x)$ 在 $x_0$ 处可微的充分必要条件是它在 $x_0$ 处可导，且此时必有 $g(x_0) = f'(x_0)$，即

    $$
    \mathrm{d}y = f'(x_0)\,\mathrm{d}x, \qquad \frac{\mathrm{d}y}{\mathrm{d}x} = f'(x_0).
    $$

*证明*：若可微，将 $\Delta y = g(x_0)\Delta x + o(\Delta x)$ 两边同除以 $\Delta x$ 并令 $\Delta x \to 0$ 即得 $f'(x_0) = g(x_0)$。反之，若可导，则 $\frac{\Delta y}{\Delta x} - f'(x_0) = o(1)$，乘以 $\Delta x$ 即得 $\Delta y = f'(x_0)\Delta x + o(\Delta x)$。

---

## 导数的意义和性质

### 几何意义与单侧导数

曲线 $y = f(x)$ 在点 $P_0(x_0, f(x_0))$ 处的切线定义为割线在 $\Delta x \to 0$ 时的唯一极限位置，其斜率即为 $f'(x_0)$。

- **切线方程**：$y - f(x_0) = f'(x_0)(x - x_0)$；
- **法线方程**（$f'(x_0) \neq 0$）：$y - f(x_0) = -\frac{1}{f'(x_0)}(x - x_0)$。

**单侧导数**：分别定义 $f$ 在 $x_0$ 处的左导数与右导数为

$$
f_-'(x_0) = \lim_{\Delta x \to 0^-} \frac{f(x_0 + \Delta x) - f(x_0)}{\Delta x}, \qquad f_+'(x_0) = \lim_{\Delta x \to 0^+} \frac{f(x_0 + \Delta x) - f(x_0)}{\Delta x}.
$$

函数 $f$ 在 $x_0$ 可导，当且仅当 $f_-'(x_0)$ 与 $f_+'(x_0)$ 均存在且相等。若 $f$ 在 $(a, b)$ 可导，且 $f_+'(a)$ 与 $f_-'(b)$ 均存在有限，称 $f$ 在闭区间 $[a, b]$ 上可导。

- 例 4.2.3：$f(x) = |x|$ 在 $x = 0$ 处 $f_-'(0) = -1 \neq 1 = f_+'(0)$，不可导。
- 例 4.2.4：$f(x) = x\sin\frac{1}{x}$（$x > 0$），$f(x) = 0$（$x \leqslant 0$）在 $x = 0$ 处 $f_-'(0) = 0$，但右导数极限 $\lim_{\Delta x \to 0^+} \sin\frac{1}{\Delta x}$ 不存在，不可导。

---

## 导数四则运算和反函数求导法则

### 四则运算法则与反函数求导定理

!!! theorem math-env numbered "定理 4.3.1–4.3.3（求导的四则运算法则）"
    设 $f(x), g(x)$ 在区间上可导，则：

    1. **线性**：$(c_1 f + c_2 g)' = c_1 f' + c_2 g'$，$\mathrm{d}(c_1 f + c_2 g) = c_1\,\mathrm{d}f + c_2\,\mathrm{d}g$；
    2. **乘积**：$(fg)' = f'g + fg'$，$\mathrm{d}(fg) = g\,\mathrm{d}f + f\,\mathrm{d}g$；推广到 $n$ 项为 $\left(\prod_{i=1}^n f_i\right)' = \sum_{j=1}^n f_j' \prod_{i \neq j} f_i$；
    3. **倒数与商**（$g(x) \neq 0$）：

        $$
        \left(\frac{1}{g}\right)' = -\frac{g'}{g^2}, \qquad \left(\frac{f}{g}\right)' = \frac{f'g - fg'}{g^2}, \qquad \mathrm{d}\left(\frac{f}{g}\right) = \frac{g\,\mathrm{d}f - f\,\mathrm{d}g}{g^2}.
        $$

!!! theorem math-env numbered "定理 4.3.4（反函数求导定理）"
    若 $y = f(x)$ 在 $(a, b)$ 上连续、严格单调、可导且 $f'(x) \neq 0$，记 $\alpha = \min(f(a+), f(b-))$，$\beta = \max(f(a+), f(b-))$，则其反函数 $x = f^{-1}(y)$ 在 $(\alpha, \beta)$ 上可导，且

    $$
    \big[f^{-1}(y)\big]' = \frac{1}{f'(x)}.
    $$

*证明*：由反函数连续性定理，$f^{-1}$ 在 $(\alpha, \beta)$ 连续且严格单调，故 $\Delta y \neq 0 \iff \Delta x \neq 0$ 且 $\Delta y \to 0 \Rightarrow \Delta x \to 0$，从而

$$
\big[f^{-1}(y)\big]' = \lim_{\Delta y \to 0} \frac{\Delta x}{\Delta y} = \frac{1}{\lim_{\Delta x \to 0} \frac{f(x + \Delta x) - f(x)}{\Delta x}} = \frac{1}{f'(x)}.
$$

### 基本初等函数导数与微分表

| 函数 | 导数 | 函数 | 导数 |
|------|------|------|------|
| $C$ | $0$ | $\arcsin x$ | $\dfrac{1}{\sqrt{1 - x^2}}$ |
| $x^\alpha$ | $\alpha x^{\alpha - 1}$ | $\arccos x$ | $-\dfrac{1}{\sqrt{1 - x^2}}$ |
| $a^x$（$\mathrm{e}^x$） | $a^x \ln a$（$\mathrm{e}^x$） | $\arctan x$ | $\dfrac{1}{1 + x^2}$ |
| $\log_a x$（$\ln x$） | $\dfrac{1}{x \ln a}$（$\dfrac{1}{x}$） | $\operatorname{arccot} x$ | $-\dfrac{1}{1 + x^2}$ |
| $\sin x$ | $\cos x$ | $\operatorname{sh} x$ | $\operatorname{ch} x$ |
| $\cos x$ | $-\sin x$ | $\operatorname{ch} x$ | $\operatorname{sh} x$ |
| $\tan x$ | $\sec^2 x$ | $\operatorname{th} x$ | $\operatorname{sech}^2 x$ |
| $\cot x$ | $-\csc^2 x$ | $\operatorname{cth} x$ | $-\operatorname{csch}^2 x$ |
| $\sec x$ | $\tan x \sec x$ | $\operatorname{sh}^{-1} x$ | $\dfrac{1}{\sqrt{1 + x^2}}$ |
| $\csc x$ | $-\cot x \csc x$ | $\operatorname{ch}^{-1} x$ | $\dfrac{1}{\sqrt{x^2 - 1}}$ |
| | | $\operatorname{th}^{-1} x,\ \operatorname{cth}^{-1} x$ | $\dfrac{1}{1 - x^2}$ |

对应的微分公式均为 $\mathrm{d}y = y'\,\mathrm{d}x$。

---

## 复合函数求导法则及其应用

### 链式法则与一阶微分的形式不变性

!!! theorem math-env numbered "定理 4.4.1（复合函数求导法则 / 链式法则）"
    若 $u = g(x)$ 在 $x_0$ 可导，$y = f(u)$ 在 $u_0 = g(x_0)$ 可导，则复合函数 $y = f(g(x))$ 在 $x_0$ 可导，且

    $$
    \big[f(g(x))\big]'_{x = x_0} = f'(u_0) g'(x_0) = f'(g(x_0)) g'(x_0), \qquad \frac{\mathrm{d}y}{\mathrm{d}x} = \frac{\mathrm{d}y}{\mathrm{d}u}\cdot\frac{\mathrm{d}u}{\mathrm{d}x}.
    $$

*证明*：因 $f$ 在 $u_0$ 可微，有 $f(u_0 + \Delta u) - f(u_0) = f'(u_0)\Delta u + \alpha\Delta u$，其中 $\lim_{\Delta u \to 0} \alpha = 0$；补充规定 $\Delta u = 0$ 时 $\alpha = 0$，则该式对一切 $\Delta u$ 成立（回避了 $\Delta u = 0$ 时不能除以 $\Delta u$ 的漏洞）。令 $\Delta u = g(x_0 + \Delta x) - g(x_0)$，两边除以 $\Delta x \neq 0$：

$$
\frac{f(g(x_0 + \Delta x)) - f(g(x_0))}{\Delta x} = f'(u_0)\frac{\Delta u}{\Delta x} + \alpha \frac{\Delta u}{\Delta x}.
$$

当 $\Delta x \to 0$ 时 $\Delta u \to 0$ 且 $\alpha \to 0$，$\frac{\Delta u}{\Delta x} \to g'(x_0)$，取极限即得 $f'(u_0)g'(x_0)$。

**一阶微分的形式不变性**：由 $\mathrm{d}y = f'(u)g'(x)\,\mathrm{d}x$ 及 $\mathrm{d}u = g'(x)\,\mathrm{d}x$，立得

$$
\mathrm{d}[f(u)] = f'(u)\,\mathrm{d}u.
$$

无论 $u$ 是自变量还是中间变量，一阶微分的形式保持一致。

### 对数求导法、隐函数与参数方程求导

1. **幂指函数对数求导法**：对 $y = u(x)^{v(x)}$（$u(x) > 0$），取对数 $\ln y = v(x)\ln u(x)$ 两边求导得 $\frac{y'}{y} = v'(x)\ln u(x) + v(x)\frac{u'(x)}{u(x)}$，从而

    $$
    y' = u(x)^{v(x)}\left[v'(x)\ln u(x) + v(x)\frac{u'(x)}{u(x)}\right].
    $$

2. **隐函数求导**：对方程 $F(x, y) = 0$ 两边视 $y = y(x)$ 为中间函数关于 $x$ 求导（或利用一阶微分形式不变性两边求微分），解出 $y'$ 即可，结果中允许保留 $y$。
3. **参数方程求导**：设 $\begin{cases} x = \varphi(t), \\ y = \psi(t) \end{cases}$（$t \in [\alpha, \beta]$），$\varphi, \psi$ 可微且 $\varphi$ 严格单调、$\varphi'(t) \neq 0$，由反函数与复合函数求导法则得

    $$
    \frac{\mathrm{d}y}{\mathrm{d}x} = \frac{\mathrm{d}y / \mathrm{d}t}{\mathrm{d}x / \mathrm{d}t} = \frac{\psi'(t)}{\varphi'(t)}.
    $$

---

## 高阶导数和高阶微分

### 高阶导数与 Leibniz 公式

!!! definition math-env numbered "定义 4.5.1（$n$ 阶导数）"
    递归定义 $f^{(n)}(x) = \big[f^{(n-1)}(x)\big]'$（$n \geqslant 2$），记作 $f^{(n)}(x)$ 或 $\frac{\mathrm{d}^n f}{\mathrm{d}x^n}$。

常用基本函数的 $n$ 阶导数：

| 函数 | $n$ 阶导数 |
|------|------------|
| $a^x$（$\mathrm{e}^x$） | $(\ln a)^n a^x$（$\mathrm{e}^x$） |
| $\sin x$ | $\sin\left(x + \frac{n\pi}{2}\right)$ |
| $\cos x$ | $\cos\left(x + \frac{n\pi}{2}\right)$ |
| $x^m$（$m \in \mathbb{N}^+$） | $m(m - 1)\cdots(m - n + 1)x^{m - n}$（$n \leqslant m$）；$0$（$n > m$）；特别 $(x^m)^{(m)} = m!$ |
| $\ln x$ | $(-1)^{n - 1}\dfrac{(n - 1)!}{x^n}$ |
| $\dfrac{1}{x}$ | $(-1)^n \dfrac{n!}{x^{n + 1}}$ |

!!! theorem math-env numbered "定理 4.5.1–4.5.2（高阶导数的线性与 Leibniz 公式）"
    设 $f, g$ 均 $n$ 阶可导，则：

    1. $(c_1 f + c_2 g)^{(n)} = c_1 f^{(n)} + c_2 g^{(n)}$；
    2. **Leibniz 公式**：

        $$
        (fg)^{(n)} = \sum_{k=0}^n \mathrm{C}_n^k f^{(n-k)} g^{(k)},
        $$

        其中约定 $f^{(0)} = f,\ g^{(0)} = g$。

*证明（Leibniz 公式）*：对 $n$ 用数学归纳法，$n = 1$ 为乘积法则；设 $n = m$ 成立，求导后拆分两项并利用组合恒等式 $\mathrm{C}_m^{k-1} + \mathrm{C}_m^k = \mathrm{C}_{m+1}^k$ 即得 $n = m + 1$。

**复合函数与参数方程的二阶导数**：

- 对复合函数 $y = f(u),\ u = g(x)$：

    $$
    \frac{\mathrm{d}^2 y}{\mathrm{d}x^2} = \frac{\mathrm{d}^2 y}{\mathrm{d}u^2}\left(\frac{\mathrm{d}u}{\mathrm{d}x}\right)^2 + \frac{\mathrm{d}y}{\mathrm{d}u}\cdot\frac{\mathrm{d}^2 u}{\mathrm{d}x^2}.
    $$

- 对参数方程 $x = \varphi(t),\ y = \psi(t)$（$\varphi'(t) \neq 0$）：

    $$
    \frac{\mathrm{d}^2 y}{\mathrm{d}x^2} = \frac{\frac{\mathrm{d}}{\mathrm{d}t}\left(\frac{\psi'(t)}{\varphi'(t)}\right)}{\varphi'(t)} = \frac{\psi''(t)\varphi'(t) - \psi'(t)\varphi''(t)}{[\varphi'(t)]^3} \neq \frac{\psi''(t)}{\varphi''(t)}.
    $$

### 高阶微分与形式不变性的失效

递归定义 $\mathrm{d}^n y = \mathrm{d}(\mathrm{d}^{n-1} y)$（$n \geqslant 2$）。当 $x$ 为自变量时，$\mathrm{d}x$ 视为常量从而 $\mathrm{d}^2 x = \mathrm{d}(\mathrm{d}x) = 0$，于是

$$
\mathrm{d}^n y = f^{(n)}(x)\,\mathrm{d}x^n \qquad (n \geqslant 2).
$$

!!! remark math-env unnumbered "注（高阶微分不具有形式不变性）"
    若 $y = f(u)$ 且 $u = g(x)$ 为中间变量，则 $\mathrm{d}^2 u = g''(x)\,\mathrm{d}x^2$ 一般不为 $0$。对 $\mathrm{d}y = f'(u)\,\mathrm{d}u$ 再求微分得

    $$
    \mathrm{d}^2 y = f''(u)\,\mathrm{d}u^2 + f'(u)\,\mathrm{d}^2 u.
    $$

    因此微分形式不变性仅对一阶微分成真，求高阶微分时必须区分自变量与中间变量。

---

## 参考资料

1. 陈纪修、於崇华、金路，《数学分析》（第三版，上册），高等教育出版社，2019：第四章（第 100–139 页）。
