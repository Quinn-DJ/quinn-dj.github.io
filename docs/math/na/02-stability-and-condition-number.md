---
title: 稳定性与条件数
up: index.md
tags:
  - 数值分析
  - 误差分析
  - 条件数
---

# 第 2 讲：稳定性与条件数

> 计算结果偏差很大时，问题可能出在算法本身不够稳定，也可能出在原问题对输入扰动天生敏感。本讲建立前向误差、后向误差与条件数的分析框架，区分算法的后向稳定性与问题的病态性，并具体推导浮点减法、多项式求根和线性方程组三类核心问题的条件数与扰动界。

---

## 前向误差与后向误差

### 基本定义与模型问题

把一个数值问题抽象为数学模型 $y = f(x)$，其中 $x$ 是输入，$y$ 是精确解；将计算机上运行的数值算法记为 $\hat{y} = f_A(x)$。衡量算法输出 $\hat{y}$ 与精确解 $y$ 偏差的直接方式是**前向误差（forward error）**，而从“算法结果恰好是哪个略微扰动过的输入的精确解”出发衡量偏差的方式，称为**后向误差（backward error）**。

!!! definition math-env numbered "Definition 2.1（前向误差与后向误差）"
    对标量模型 $y = f(x)$（$x \neq 0,\ y \neq 0$）及算法 $\hat{y} = f_A(x)$，定义：

    - **前向绝对误差（forward absolute error）**：$|\hat{y} - y|$；
    - **前向相对误差（forward relative error）**：$\dfrac{|\hat{y} - y|}{|y|}$；
    - **后向相对误差（backward relative error）**：

        $$
        \inf_{f_A(x) = f(x_A)} \frac{|x_A - x|}{|x|}.
        $$

    对于向量值模型 $\vec{y} = f(\vec{x})$ 与算法 $\hat{y} = f_A(\vec{x})$，将绝对值替换为向量范数即可：

    $$
    \text{前向相对误差} = \frac{\|\hat{y} - \vec{y}\|}{\|\vec{y}\|}, \qquad
    \text{后向相对误差} = \inf_{f_A(\vec{x}) = f(\vec{x}_A)} \frac{\|\vec{x}_A - \vec{x}\|}{\|\vec{x}\|}.
    $$

如果对所有允许输入，算法 $f_A$ 的后向误差都很小（通常与机器精度同量级，即 $O(\epsilon_u)$），就称算法 $f_A$ 是**后向稳定的（backward stable）**。

本讲围绕四类典型数值问题展开分析：

1. **函数求值（function evaluation）**：计算 $f(x)$，如 $\sin, \log, \sqrt{\cdot}, \exp$ 等；
2. **二元算术运算（binary operation）**：如减法 $f(x_1, x_2) = x_1 - x_2$；
3. **多项式求根（polynomial root-finding）**：给定首一多项式 $p(\lambda) = \lambda^n + a_{n-1}\lambda^{n-1} + \cdots + a_1\lambda + a_0$，系数向量 $\vec{x} = (a_0, a_1, \dots, a_{n-1})$ 映射到根 $r$；
4. **线性方程组求解**：给定非奇异矩阵 $A \in \mathbb{R}^{n \times n}$，右端项 $\vec{b}$ 映射到解 $\vec{u} = A^{-1}\vec{b}$。

### 向量范数回顾

讨论向量值模型的误差前，先回顾常用的向量 $p$-范数（$p \ge 1$）：

$$
\|\vec{x}\|_p = \bigl(|x_1|^p + |x_2|^p + \cdots + |x_n|^p\bigr)^{1/p}.
$$

最常用的三种特例为：

| 名称 | 记号 | 定义 | $\mathbb{R}^2$ 中的单位球 $\{\|\vec{x}\| \le 1\}$ |
| --- | --- | --- | --- |
| 1-范数 | $\|\vec{x}\|_1$ | $|x_1| + \cdots + |x_n|$ | 顶点在 $(\pm 1, 0), (0, \pm 1)$ 的菱形 |
| 2-范数（欧氏范数） | $\|\vec{x}\|_2$ | $\sqrt{x_1^2 + \cdots + x_n^2}$ | 半径为 $1$ 的单位圆 |
| $\infty$-范数 | $\|\vec{x}\|_\infty$ | $\max_{1 \le i \le n} |x_i|$ | $[-1, 1]^2$ 正方形 |

### 浮点减法的后向稳定性

以二元减法 $f(\vec{x}) = x_1 - x_2$ 为例，考察浮点算法 $f_A(\vec{x}) = \mathrm{fl}\bigl(\mathrm{fl}(x_1) - \mathrm{fl}(x_2)\bigr)$。第 1 讲已经看到，当 $x_1 \approx x_2$ 时，前向相对误差 $\frac{|f(\vec{x}) - f_A(\vec{x})|}{|f(\vec{x})|}$ 可能大到完全失真。但从后向误差来看，结果出人意料。

!!! example math-env numbered "Example 2.1（浮点减法是后向稳定的）"
    由机器算术模型，存在 $|\delta_1|, |\delta_2|, |\delta_3| \le \epsilon_u$，使得

    $$
    \begin{aligned}
    f_A(\vec{x})
    &= \mathrm{fl}\bigl(x_1(1 + \delta_1) - x_2(1 + \delta_2)\bigr) \\
    &= x_1(1 + \delta_1)(1 + \delta_3) - x_2(1 + \delta_2)(1 + \delta_3)
    = f(\vec{x}_A),
    \end{aligned}
    $$

    其中扰动后的输入为

    $$
    \vec{x}_A = \bigl(x_1(1 + \delta_1)(1 + \delta_3),\; x_2(1 + \delta_2)(1 + \delta_3)\bigr).
    $$

    在 2-范数下估计相对输入扰动（记 $\eta_i = \delta_i + \delta_3 + \delta_i\delta_3$，有 $|\eta_i| \le 2\epsilon_u + \epsilon_u^2$）：

    $$
    \begin{aligned}
    \frac{\|\vec{x}_A - \vec{x}\|_2}{\|\vec{x}\|_2}
    &= \frac{\sqrt{x_1^2 \eta_1^2 + x_2^2 \eta_2^2}}{\sqrt{x_1^2 + x_2^2}} \\
    &\le \frac{|x_1|\,|\eta_1| + |x_2|\,|\eta_2|}{\sqrt{x_1^2 + x_2^2}}
    \le |\eta_1| + |\eta_2| \le 4\epsilon_u + 2\epsilon_u^2.
    \end{aligned}
    $$

    （上述推导使用了 $\sqrt{a^2 + b^2} \le |a| + |b|$ 与 $\frac{|x_i|}{\sqrt{x_1^2 + x_2^2}} \le 1$；直接提公因子 $\max(|\eta_1|, |\eta_2|)$ 还能把常数收紧到 $2\epsilon_u + \epsilon_u^2$。）

    因此，无论 $x_1$ 与 $x_2$ 多么接近，后向误差总满足

    $$
    \inf_{f(\vec{x}_A) = f_A(\vec{x})} \frac{\|\vec{x}_A - \vec{x}\|_2}{\|\vec{x}\|_2} \le 4\epsilon_u + \text{h.o.t.},
    $$

    浮点减法 $f_A$ 是后向稳定的。

这说明当 $x_1 \approx x_2$ 时前向误差爆表，错不在浮点减法算法，而在减法问题本身对输入极其敏感。刻画这种敏感度的量就是条件数。

---

## 条件数与误差基本关系

### 标量与向量问题的条件数

考察精确模型 $y = f(x)$ 在输入产生微小扰动 $\hat{x}$ 后的输出变化 $\hat{y} = f(\hat{x})$。在一阶近似下，我们希望找到常数 $C_f$，使得

$$
\frac{\|\hat{y} - y\|}{\|y\|} \le C_f \frac{\|\hat{x} - x\|}{\|x\|} + \text{h.o.t.},
$$

其中 $\text{h.o.t.}$（higher order term）表示关于输入扰动的高阶无穷小项。

对可微标量函数 $f$ 做 Taylor 展开 $f(\hat{x}) = f(x) + f'(x)(\hat{x} - x) + O(|\hat{x} - x|^2)$，两边减 $f(x)$ 再除以 $|f(x)|$，得

$$
\frac{|f(\hat{x}) - f(x)|}{|f(x)|} \le \left(\frac{|f'(x)|\,|x|}{|f(x)|}\right) \frac{|\hat{x} - x|}{|x|} + \text{h.o.t.}
$$

!!! definition math-env numbered "Definition 2.2（条件数）"
    - 对可微标量函数 $y = f(x)$，其在 $x$ 处的**条件数（condition number）**定义为

        $$
        C_f(x) = \left|\frac{x f'(x)}{f(x)}\right|.
        $$

    - 对可微向量值函数 $\vec{y} = f(\vec{x})$，记 $Df(\vec{x})$ 为其 Jacobi 矩阵，则条件数推广为

        $$
        C_f(\vec{x}) = \frac{\|\vec{x}\|\,\|Df(\vec{x})\|}{\|f(\vec{x})\|}.
        $$

    若 $C_f$ 较小，称问题 $f$ 是**良态的（well-conditioned）**；若 $C_f$ 很大，称问题 $f$ 是**病态的（ill-conditioned）**。

!!! example math-env numbered "Example 2.2（典型函数的条件数）"
    1. **平方函数** $f(x) = x^2$：

        $$
        C_f(x) = \left|\frac{2x \cdot x}{x^2}\right| = 2.
        $$

        条件数恒为 $2$，处处良态。

    2. **反正弦函数** $f(x) = \arcsin x$：导数为 $f'(x) = \frac{1}{\sqrt{1 - x^2}}$，故

        $$
        C_f(x) = \left|\frac{x}{\arcsin x\,\sqrt{1 - x^2}}\right|.
        $$

        当 $x \approx \pm 1$ 时分母趋于 $0$，$C_f(x) \gg 1$，问题在端点附近高度病态。

    3. **二元减法** $f(\vec{x}) = x_1 - x_2$：梯度为 $Df(\vec{x}) = \nabla f(\vec{x}) = (1, -1)$，2-范数 $\|\nabla f(\vec{x})\|_2 = \sqrt{2}$，于是

        $$
        C_f(\vec{x}) = \frac{\sqrt{x_1^2 + x_2^2}\,\sqrt{2}}{|x_1 - x_2|}.
        $$

        当 $x_1 \approx x_2$ 时 $C_f(\vec{x}) \gg 1$，减法本身就是病态问题。

### 前向误差、条件数与后向误差的关系

把算法输出写回精确模型的扰动输入 $f_A(x) = f(x_A)$，立刻可以把三者联系起来：

$$
\frac{|f_A(x) - f(x)|}{|f(x)|} = \frac{|f(x_A) - f(x)|}{|f(x)|} \le C_f(x)\,\frac{|x_A - x|}{|x|} + \text{h.o.t.}
$$

对所有满足 $f(x_A) = f_A(x)$ 的 $x_A$ 取下确界，得到数值分析中最核心的一条经验法则：

$$
\text{前向误差} \;\lesssim\; \text{条件数} \times \text{后向误差}.
$$

这个不等式把责任划分得很清楚：条件数只取决于数学问题本身，后向误差只取决于算法实现。如果问题良态且算法后向稳定，前向误差必然很小；如果问题本身病态，即便算法后向稳定（如浮点减法），前向误差依然可能很大。

---

## 多项式求根的条件数与 Wilkinson 例子

### 单根扰动的一阶公式

考虑首一多项式

$$
p(\lambda) = \lambda^n + a_{n-1}\lambda^{n-1} + \cdots + a_1\lambda + a_0,
$$

设 $r$ 是 $p$ 的一个**单根（simple root）**，即 $p(r) = 0$ 且 $p'(r) \neq 0$。给多项式施加微小扰动 $\hat{p}(\lambda) = p(\lambda) + \varepsilon g(\lambda)$（$\varepsilon \ll 1$），记扰动后的根为 $\hat{r} = r + \delta r$，满足 $\hat{p}(\hat{r}) = 0$。

先确认 $\delta r = O(\varepsilon)$ 成立：定义二元函数 $H(\hat{r}, \varepsilon) = p(\hat{r}) + \varepsilon g(\hat{r})$，则 $H(r, 0) = p(r) = 0$ 且

$$
\frac{\partial H}{\partial \hat{r}}(r, 0) = p'(r) \neq 0.
$$

由**隐函数定理（implicit function theorem）**，在 $\varepsilon = 0$ 的邻域内存在光滑函数 $\hat{r} = \hat{r}(\varepsilon)$ 满足 $H(\hat{r}(\varepsilon), \varepsilon) = 0$，于是

$$
\hat{r}(\varepsilon) = \hat{r}(0) + \hat{r}'(0)\varepsilon + O(\varepsilon^2)
\implies \delta r = \hat{r} - r = O(\varepsilon).
$$

将 $p(r + \delta r) + \varepsilon g(r + \delta r) = 0$ 展开并保留到 $O(\varepsilon)$ 项：

$$
\underbrace{p(r)}_{0} + p'(r)\delta r + \underbrace{O(\delta r^2)}_{O(\varepsilon^2)} + \varepsilon g(r) + \underbrace{\varepsilon g'(r)\delta r}_{O(\varepsilon^2)} = 0,
$$

从而得到单根扰动的一阶主部：

$$
\delta r \approx -\varepsilon\,\frac{g(r)}{p'(r)}.
$$

### 系数扰动下的条件数

把多项式系数写成向量 $\vec{a} = (a_0, a_1, \dots, a_{n-1})$，系数扰动 $\delta\vec{a} = (\delta a_0, \dots, \delta a_{n-1})$ 对应多项式扰动 $(\delta p)(\lambda) = \sum_{k=0}^{n-1} \delta a_k \lambda^k$。令 $\varepsilon g = \delta p$，代入一阶公式并应用 Cauchy-Schwarz 不等式：

$$
\begin{aligned}
\frac{|\delta r|}{|r|}
&\approx \frac{|(\delta p)(r)|}{|r|\,|p'(r)|}
= \frac{|\delta a_{n-1} r^{n-1} + \cdots + \delta a_1 r + \delta a_0|}{|r|\,|p'(r)|} \\
&\le \frac{\bigl(\delta a_{n-1}^2 + \cdots + \delta a_0^2\bigr)^{1/2}\bigl(r^{2n-2} + \cdots + r^2 + 1\bigr)^{1/2}}{|r|\,|p'(r)|} \\
&= \underbrace{\frac{\bigl(r^{2n-2} + \cdots + r^2 + 1\bigr)^{1/2}\|\vec{a}\|_2}{|r|\,|p'(r)|}}_{\text{条件数}} \cdot \frac{\|\delta\vec{a}\|_2}{\|\vec{a}\|_2}.
\end{aligned}
$$

当 $|r| > 1$ 且次数 $n$ 较大时，分子中的 $r^{2n-2}$ 会极其庞大，高次多项式求根极易成为病态问题。

!!! example math-env numbered "Example 2.3（Wilkinson 多项式）"
    考察具有 $n$ 个互异整数单根的多项式

    $$
    p(\lambda) = (\lambda - 1)(\lambda - 2)\cdots(\lambda - n),
    $$

    并取扰动 $\hat{p}(\lambda) = p(\lambda) + \varepsilon \lambda^n$（即 $g(\lambda) = \lambda^n$）。

    对于最大根 $r = n$，易得 $p'(n) = (n - 1)!$，代入一阶公式：

    $$
    \delta r \approx -\varepsilon\,\frac{n^n}{p'(n)} = -\varepsilon\,\frac{n^n}{(n - 1)!}.
    $$

    借助 Stirling 近似 $n! \sim \sqrt{2\pi n}\left(\frac{n}{e}\right)^n$，扰动放大因子满足

    $$
    \frac{n^n}{(n - 1)!} = \frac{n^{n+1}}{n!} \sim \sqrt{\frac{n}{2\pi}}\,e^n,
    $$

    随次数 $n$ 呈指数增长：

    - 当 $n = 20$ 时，$\dfrac{20^{20}}{19!} \approx 8.6 \times 10^8$（约 $10^9$ 量级）；
    - 当 $n = 40$ 时，$\dfrac{40^{40}}{39!} \approx 5.9 \times 10^{17}$（约 $10^{17}$ 量级）。

    这意味着在 $n = 40$ 时，哪怕系数上仅有双精度机器精度量级（$\varepsilon \approx 10^{-16}$）的舍入扰动，也会把根 $r = 40$ 彻底冲毁。

---

## 线性方程组的条件数与扰动分析

### 算子范数与矩阵条件数

考虑非奇异线性方程组 $A\vec{u} = \vec{b}$（$A \in \mathbb{R}^{n \times n}$），求解映射为 $f(\vec{b}) = A^{-1}\vec{b}$，其 Jacobi 矩阵恒为 $Df = A^{-1}$。按 Definition 2.2，在特定右端项 $\vec{b}$ 处的条件数为

$$
C_f(\vec{b}) = \frac{\|\vec{b}\|\,\|A^{-1}\|}{\|A^{-1}\vec{b}\|}.
$$

为得到不依赖具体 $\vec{b}$ 的最坏情况上界，对所有非零 $\vec{b}$ 取上确界，再作变量代换 $\vec{u} = A^{-1}\vec{b}$（即 $\vec{b} = A\vec{u}$）：

$$
\kappa(A) = \left(\sup_{\vec{b} \neq \vec{0}} \frac{\|\vec{b}\|}{\|A^{-1}\vec{b}\|}\right)\|A^{-1}\|
= \underbrace{\left(\sup_{\vec{u} \neq \vec{0}} \frac{\|A\vec{u}\|}{\|\vec{u}\|}\right)}_{\triangleq \|A\|}\|A^{-1}\| = \|A\|\,\|A^{-1}\|.
$$

!!! definition math-env numbered "Definition 2.3（算子范数与矩阵条件数）"
    由向量范数 $\|\cdot\|$ 诱导出的**算子范数（operator norm）**定义为

    $$
    \|A\| = \sup_{\vec{u} \neq \vec{0}} \frac{\|A\vec{u}\|}{\|\vec{u}\|}.
    $$

    它满足三角不等式 $\|A + B\| \le \|A\| + \|B\|$、有限性 $\|A\| < +\infty$（有限维空间上）以及相容性 $\|A\vec{x}\| \le \|A\|\,\|\vec{x}\|$、$\|AB\| \le \|A\|\,\|B\|$。

    非奇异矩阵 $A$ 的**条件数（matrix condition number）**定义为 $\kappa(A) = \|A\|\,\|A^{-1}\|$。若 $\kappa(A)$ 较小称 $A$ 良态，若 $\kappa(A)$ 很大称 $A$ 病态。

三种常见向量范数诱导出的矩阵范数如下：

- 由 2-范数诱导：**谱范数（spectral norm）** $\|A\|_2$；
- 由 1-范数诱导：**列和范数** $\|A\|_1 = \max_{1 \le j \le n} \sum_{i=1}^{n} |a_{ij}|$；
- 由 $\infty$-范数诱导：**行和范数** $\|A\|_\infty = \max_{1 \le i \le n} \sum_{j=1}^{n} |a_{ij}|$。

!!! example math-env numbered "Example 2.4（Hilbert 矩阵）"
    $n$ 阶 **Hilbert 矩阵**定义为 $A = \left(\dfrac{1}{i + j - 1}\right)_{1 \le i, j \le n}$。例如 $n = 3$ 时为

    $$
    A = \begin{bmatrix}
    1 & \tfrac{1}{2} & \tfrac{1}{3} \\
    \tfrac{1}{2} & \tfrac{1}{3} & \tfrac{1}{4} \\
    \tfrac{1}{3} & \tfrac{1}{4} & \tfrac{1}{5}
    \end{bmatrix}.
    $$

    它的 2-范数条件数随维数 $n$ 呈指数爆炸：

    $$
    \kappa_2(A) \approx \frac{(1 + \sqrt{2})^{4n + 4}}{2^{15/4}\sqrt{\pi n}}.
    $$

    Hilbert 矩阵是数值线性代数中最著名的病态矩阵例子之一。

### 同时扰动矩阵与右端项的误差界

如果线性方程组 $Au = b$ 的系数矩阵和右端项同时存在扰动，即求解的是 $\hat{A}\hat{u} = \hat{b}$，其中 $\hat{A} = A + \delta A$、$\hat{b} = b + \delta b$、$\hat{u} = u + \delta u$，解的相对误差受如下定理控制。

证明需要用到一个关于矩阵求逆的常用引理（Neumann 级数界）。

!!! lemma math-env numbered "Lemma 2.1（Neumann 级数界）"
    若方阵 $B$ 满足 $\|B\| < 1$（算子范数），则 $I - B$ 可逆，其逆矩阵可展开为级数 $(I - B)^{-1} = I + B + B^2 + B^3 + \cdots$，且

    $$
    \|(I - B)^{-1}\| \le \|I\| + \|B\| + \|B\|^2 + \cdots = \frac{1}{1 - \|B\|}.
    $$

!!! theorem math-env numbered "Theorem 2.1（线性方程组扰动定理）"
    设 $A \in \mathbb{R}^{n \times n}$ 非奇异，$Au = b$（$b \neq 0$），$(A + \delta A)(u + \delta u) = b + \delta b$。若扰动足够小使得 $\kappa(A)\dfrac{\|\delta A\|}{\|A\|} < 1$，则

    $$
    \frac{\|\delta u\|}{\|u\|} \le \frac{\kappa(A)}{1 - \kappa(A)\dfrac{\|\delta A\|}{\|A\|}} \left(\frac{\|\delta A\|}{\|A\|} + \frac{\|\delta b\|}{\|b\|}\right).
    $$

**证明**：将 $(A + \delta A)(u + \delta u) = b + \delta b$ 展开并消去 $Au = b$，得

$$
A\delta u + (\delta A)u + (\delta A)(\delta u) = \delta b
\implies (A + \delta A)\delta u = \delta b - (\delta A)u.
$$

把左端改写为 $A + \delta A = A(I + A^{-1}\delta A)$。由条件 $\kappa(A)\frac{\|\delta A\|}{\|A\|} = \|A^{-1}\|\,\|\delta A\| < 1$，有

$$
\|A^{-1}\delta A\| \le \|A^{-1}\|\,\|\delta A\| < 1.
$$

对 $B = -A^{-1}\delta A$ 应用 Lemma 2.1，可知 $I + A^{-1}\delta A$ 可逆，且

$$
\|(I + A^{-1}\delta A)^{-1}\| \le \frac{1}{1 - \|A^{-1}\delta A\|} \le \frac{1}{1 - \|A^{-1}\|\,\|\delta A\|}.
$$

解出 $\delta u = (I + A^{-1}\delta A)^{-1} A^{-1}\bigl(\delta b - (\delta A)u\bigr)$，两边取范数并用相容性与三角不等式：

$$
\begin{aligned}
\|\delta u\|
&\le \|(I + A^{-1}\delta A)^{-1}\|\,\|A^{-1}\|\,\|\delta b - (\delta A)u\| \\
&\le \frac{1}{1 - \|A^{-1}\|\,\|\delta A\|}\,\|A^{-1}\|\bigl(\|\delta b\| + \|\delta A\|\,\|u\|\bigr).
\end{aligned}
$$

两边同除以 $\|u\|$，并在分母和括号外配出 $\|A\|\,\|A^{-1}\| = \kappa(A)$：

$$
\begin{aligned}
\frac{\|\delta u\|}{\|u\|}
&\le \frac{1}{1 - \|A\|\,\|A^{-1}\|\dfrac{\|\delta A\|}{\|A\|}}\,\|A^{-1}\|\left(\frac{\|\delta b\|}{\|u\|} + \|\delta A\|\right) \\
&= \frac{\kappa(A)}{1 - \kappa(A)\dfrac{\|\delta A\|}{\|A\|}}\left(\frac{\|\delta b\|}{\|A\|\,\|u\|} + \frac{\|\delta A\|}{\|A\|}\right).
\end{aligned}
$$

最后利用 $\|b\| = \|Au\| \le \|A\|\,\|u\|$（即 $\frac{1}{\|A\|\,\|u\|} \le \frac{1}{\|b\|}$），即得证。$\square$

当矩阵扰动 $\frac{\|\delta A\|}{\|A\|}$ 远小于 $\kappa(A)^{-1}$ 时，分母接近 $1$，定理简化为直觉上好记的一阶估计 $\frac{\|\delta u\|}{\|u\|} \lesssim \kappa(A)\left(\frac{\|\delta A\|}{\|A\|} + \frac{\|\delta b\|}{\|b\|}\right)$。

---

## 参考资料

1. 课堂手写笔记：`Sep-24-2026.pdf`（本讲主体结构、前向/后向误差定义、向量范数回顾、浮点减法后向稳定性证明、条件数算例、隐函数定理推导单根扰动、Wilkinson 例子、Hilbert 矩阵及线性方程组扰动定理证明均取自课堂板书；对第 6 页底部前向误差分母笔误、第 8 页相对根误差推导漏写分母 $|r|$ 做了勘误，并明确区分了第 9 页 Wilkinson 例子的扰动放大因子与 $\delta r$）。
2. 课程讲义：Qinghai Zhang, *Notes on Numerical Analysis and Numerical Methods for Differential Equations* (Spring 2026)（用于核对术语译名与扰动界表述）。
