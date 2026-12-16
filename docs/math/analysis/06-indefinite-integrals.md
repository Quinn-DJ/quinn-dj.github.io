---
title: 不定积分
up: 05-mean-value-theorems.md
tags:
  - 数学分析
  - 不定积分
  - 换元与分部积分
  - 有理函数积分
---

# 第六章：不定积分

!!! note math-env unnumbered "记号约定"
    若没有特别说明，本章采用以下记号：

    - $C$ 表示任意积分常数，不定积分等式理解为两端所代表的函数族相同。
    - $R(u, v)$ 表示关于 $u, v$ 的有理函数（分子、分母均为 $u, v$ 的多项式）。

---

## 不定积分的概念和运算法则

!!! definition math-env numbered "定义 6.1.1–6.1.2（原函数与不定积分）"
    - 若在某区间上 $F'(x) = f(x)$（等价于 $\mathrm{d}F(x) = f(x)\,\mathrm{d}x$），称 $F(x)$ 是 $f(x)$ 在该区间上的一个**原函数（primitive / antiderivative）**。
    - 若 $F(x)$ 是 $f(x)$ 的一个原函数，由定理 5.1.4 知 $f(x)$ 的全部原函数必形如 $F(x) + C$。全体原函数称为 $f(x)$ 的**不定积分（indefinite integral）**，记作 $\int f(x)\,\mathrm{d}x = F(x) + C$。

微分运算与不定积分运算互为逆运算：

$$
\mathrm{d}\left(\int f(x)\,\mathrm{d}x\right) = f(x)\,\mathrm{d}x, \qquad \int \mathrm{d}F(x) = F(x) + C.
$$

!!! theorem math-env numbered "定理 6.1.1（线性性）"
    若 $f(x), g(x)$ 的原函数存在，则对任意常数 $k_1, k_2$，

    $$
    \int [k_1 f(x) + k_2 g(x)]\,\mathrm{d}x = k_1 \int f(x)\,\mathrm{d}x + k_2 \int g(x)\,\mathrm{d}x
    $$

    （当 $k_1 = k_2 = 0$ 时右端理解为常数 $C$）。

---

## 换元积分法和分部积分法

### 换元积分法

1. **第一类换元积分法（凑微分法）**：若被积表达式可写为 $\tilde{f}(g(x))g'(x)\,\mathrm{d}x = \tilde{f}(g(x))\,\mathrm{d}g(x)$，令 $u = g(x)$，若 $\int \tilde{f}(u)\,\mathrm{d}u = \widetilde{F}(u) + C$，则

    $$
    \int \tilde{f}(g(x))g'(x)\,\mathrm{d}x = \widetilde{F}(g(x)) + C.
    $$

2. **第二类换元积分法**：令 $x = \varphi(t)$（存在反函数 $t = \varphi^{-1}(x)$ 且可微），若 $\int f(\varphi(t))\varphi'(t)\,\mathrm{d}t = \widetilde{F}(t) + C$，则

    $$
    \int f(x)\,\mathrm{d}x = \widetilde{F}\big(\varphi^{-1}(x)\big) + C.
    $$

    含二次根式的常用三角代换：$\sqrt{a^2 - x^2}$ 取 $x = a\sin t$；$\sqrt{x^2 - a^2}$ 取 $x = a\sec t$；$\sqrt{x^2 + a^2}$ 取 $x = a\tan t$。

### 分部积分法

由乘积微分公式 $\mathrm{d}(uv) = v\,\mathrm{d}u + u\,\mathrm{d}v$ 两边积分并移项得**分部积分公式**：

$$
\int u(x)\,\mathrm{d}v(x) = u(x)v(x) - \int v(x)\,\mathrm{d}u(x), \qquad \int u(x)v'(x)\,\mathrm{d}x = u(x)v(x) - \int v(x)u'(x)\,\mathrm{d}x.
$$

四种常见使用模式：

| 被积函数类型 | $u(x)$ 与 $\mathrm{d}v(x)$ 选取策略 | 说明 |
|--------------|------------------------------------|------|
| $p_n(x)\mathrm{e}^{\lambda x}$、$p_n(x)\sin\alpha x$、$p_n(x)\cos\beta x$ | 取 $u = p_n(x)$ | 反复降次直至多项式变为常数 |
| $p_n(x)\ln x$、$p_n(x)\arcsin x$、$p_n(x)\arctan x$ | 取 $\mathrm{d}v = p_n(x)\,\mathrm{d}x$ | 求导消去对数或反三角函数 |
| $\mathrm{e}^{\lambda x}\sin\alpha x$、$\mathrm{e}^{\lambda x}\cos\beta x$、$\sqrt{x^2 \pm a^2}$ | 分部两次（或一次）后重现原积分 | 移项解线性方程（系数不为 $1$） |
| $\dfrac{1}{(x^2 + a^2)^n}$、$\sin^n x$ 等幂次族 | 拆项后分部降幂 | 建立 $I_n$ 关于 $I_{n-1}$ 的递推公式 |

!!! example math-env numbered "例 6.2.18（$I_n = \int \frac{\mathrm{d}x}{(x^2 + a^2)^n}$ 的递推公式）"
    $I_1 = \frac{1}{a}\arctan\frac{x}{a} + C$；对 $n \geqslant 2$，将分子写为 $\frac{1}{a^2}[(x^2 + a^2) - x^2]$ 并对后一项分部积分得

    $$
    I_n = \frac{2n - 3}{2a^2(n - 1)} I_{n-1} + \frac{1}{2a^2(n - 1)} \cdot \frac{x}{(x^2 + a^2)^{n - 1}}.
    $$

### 基本积分表

| 积分 | 结果 | 积分 | 结果 |
|------|------|------|------|
| $\displaystyle\int x^\alpha\,\mathrm{d}x$（$\alpha \neq -1$） | $\dfrac{x^{\alpha + 1}}{\alpha + 1} + C$ | $\displaystyle\int \frac{\mathrm{d}x}{x}$ | $\ln\lvert x \rvert + C$ |
| $\displaystyle\int a^x\,\mathrm{d}x$（$\mathrm{e}^x$） | $\dfrac{a^x}{\ln a} + C$（$\mathrm{e}^x + C$） | $\displaystyle\int \ln x\,\mathrm{d}x$ | $x(\ln x - 1) + C$ |
| $\displaystyle\int \sin x\,\mathrm{d}x$ | $-\cos x + C$ | $\displaystyle\int \cos x\,\mathrm{d}x$ | $\sin x + C$ |
| $\displaystyle\int \tan x\,\mathrm{d}x$ | $-\ln\lvert\cos x\rvert + C$ | $\displaystyle\int \cot x\,\mathrm{d}x$ | $\ln\lvert\sin x\rvert + C$ |
| $\displaystyle\int \sec x\,\mathrm{d}x$ | $\ln\lvert\sec x + \tan x\rvert + C$ | $\displaystyle\int \csc x\,\mathrm{d}x$ | $\ln\lvert\csc x - \cot x\rvert + C$ |
| $\displaystyle\int \sec^2 x\,\mathrm{d}x$ | $\tan x + C$ | $\displaystyle\int \csc^2 x\,\mathrm{d}x$ | $-\cot x + C$ |
| $\displaystyle\int \sec x\tan x\,\mathrm{d}x$ | $\sec x + C$ | $\displaystyle\int \csc x\cot x\,\mathrm{d}x$ | $-\csc x + C$ |
| $\displaystyle\int \operatorname{sh} x\,\mathrm{d}x$ | $\operatorname{ch} x + C$ | $\displaystyle\int \operatorname{ch} x\,\mathrm{d}x$ | $\operatorname{sh} x + C$ |
| $\displaystyle\int \frac{\mathrm{d}x}{\sqrt{a^2 - x^2}}$ | $\arcsin\dfrac{x}{a} + C$ | $\displaystyle\int \frac{\mathrm{d}x}{\sqrt{x^2 \pm a^2}}$ | $\ln\left\lvert x + \sqrt{x^2 \pm a^2}\right\rvert + C$ |
| $\displaystyle\int \frac{\mathrm{d}x}{x^2 - a^2}$ | $\dfrac{1}{2a}\ln\left\lvert\dfrac{x - a}{x + a}\right\rvert + C$ | $\displaystyle\int \frac{\mathrm{d}x}{x^2 + a^2}$ | $\dfrac{1}{a}\arctan\dfrac{x}{a} + C$ |
| $\displaystyle\int \sqrt{a^2 - x^2}\,\mathrm{d}x$ | $\dfrac{x}{2}\sqrt{a^2 - x^2} + \dfrac{a^2}{2}\arcsin\dfrac{x}{a} + C$ | $\displaystyle\int \sqrt{x^2 \pm a^2}\,\mathrm{d}x$ | $\dfrac{x}{2}\sqrt{x^2 \pm a^2} \pm \dfrac{a^2}{2}\ln\left\lvert x + \sqrt{x^2 \pm a^2}\right\rvert + C$ |

---

## 有理函数的不定积分及其应用

初等函数的原函数未必仍是初等函数（例如 $\int \frac{\sin x}{x}\,\mathrm{d}x$、$\int \mathrm{e}^{\pm x^2}\,\mathrm{d}x$、$\int \frac{\mathrm{d}x}{\ln x}$、$\int \sqrt{1 - k^2\sin^2 x}\,\mathrm{d}x$ 等原函数存在，但不能表示为初等函数）。但**任意有理函数的原函数必为初等函数**。

### 部分分式分解

对有理函数 $\frac{p_m(x)}{q_n(x)}$，若 $m \geqslant n$，先作带余除法化为多项式与真分式之和。设分母 $q_n(x)$ 为首一实多项式，在实数域上分解为

$$
q_n(x) = \prod_{k=1}^i (x - \alpha_k)^{m_k} \cdot \prod_{k=1}^j (x^2 + 2\xi_k x + \eta_k^2)^{n_k} \qquad (\xi_k^2 < \eta_k^2).
$$

!!! theorem math-env numbered "定理 6.3.1–6.3.2（有理真分式的部分分式分解）"
    1. 若 $q(x) = (x - \alpha)^k q_1(x)$（$q_1(\alpha) \neq 0$），则存在实数 $\lambda = \frac{p(\alpha)}{q_1(\alpha)}$ 及次数低于 $(x - \alpha)^{k-1}q_1(x)$ 的多项式 $p_1(x)$，使 $\frac{p(x)}{q(x)} = \frac{\lambda}{(x - \alpha)^k} + \frac{p_1(x)}{(x - \alpha)^{k-1}q_1(x)}$。
    2. 若 $q(x) = (x^2 + 2\xi x + \eta^2)^l q^*(x)$（$\xi^2 < \eta^2$，$q^*(\beta \pm \mathrm{i}\gamma) \neq 0$），则存在实数 $\mu, \nu$ 及低次多项式 $p^*(x)$，使 $\frac{p(x)}{q(x)} = \frac{\mu x + \nu}{(x^2 + 2\xi x + \eta^2)^l} + \frac{p^*(x)}{(x^2 + 2\xi x + \eta^2)^{l-1}q^*(x)}$。

反复应用以上两定理，任意有理真分式可唯一分解为简单分式之和：

$$
\frac{p_m(x)}{q_n(x)} = \sum_{k=1}^i \sum_{r=1}^{m_k} \frac{\lambda_{kr}}{(x - \alpha_k)^r} + \sum_{k=1}^j \sum_{r=1}^{n_k} \frac{\mu_{kr} x + \nu_{kr}}{(x^2 + 2\xi_k x + \eta_k^2)^r}.
$$

两类简单分式的积分均落入基本积分表与递推公式：

- $\int \frac{\mathrm{d}x}{(x - \alpha)^n} = \ln|x - \alpha| + C$（$n = 1$）或 $-\frac{1}{(n - 1)(x - \alpha)^{n - 1}} + C$（$n \geqslant 2$）；
- $\int \frac{\mu x + \nu}{(x^2 + 2\xi x + \eta^2)^n}\,\mathrm{d}x = \frac{\mu}{2}\int \frac{\mathrm{d}(x^2 + 2\xi x + \eta^2)}{(x^2 + 2\xi x + \eta^2)^n} + (\nu - \mu\xi)\int \frac{\mathrm{d}(x + \xi)}{[(x + \xi)^2 + (\eta^2 - \xi^2)]^n}$，后者按例 6.2.18 递推求得。

### 两类可化为有理函数的积分

1. **分式线性根式型** $\int R\left(x, \sqrt[n]{\frac{\xi x + \eta}{\mu x + \nu}}\right)\mathrm{d}x$：令 $t = \sqrt[n]{\frac{\xi x + \eta}{\mu x + \nu}}$，解出 $x = \frac{-\nu t^n + \eta}{\mu t^n - \xi}$ 为 $t$ 的有理函数，代入即化为有理函数积分。
2. **三角函数有理式** $\int R(\sin x, \cos x)\,\mathrm{d}x$：作万能代换 $t = \tan\frac{x}{2}$，有

    $$
    \sin x = \frac{2t}{1 + t^2}, \qquad \cos x = \frac{1 - t^2}{1 + t^2}, \qquad \mathrm{d}x = \frac{2\,\mathrm{d}t}{1 + t^2},
    $$

    可确保化为 $t$ 的有理函数积分（实算时优先考虑凑 $\mathrm{d}(\sin x)$、$\mathrm{d}(\cos x)$ 或 $\mathrm{d}(\tan x)$，避免滥用万能代换增加次数）。

---

## 参考资料

1. 陈纪修、於崇华、金路，《数学分析》（第三版，上册），高等教育出版社，2019：第六章（第 205–231 页）。
