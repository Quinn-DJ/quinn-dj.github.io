---
title: 集合与映射
up: index.md
tags:
  - 数学分析
  - 集合论
  - 映射与函数
  - 不等式
---

# 第一章：集合与映射

!!! note math-env unnumbered "记号约定"
    若没有特别说明，本章及后续章节采用以下记号：

    - $\mathbb{N}^+$ 表示全体正整数的集合，$\mathbb{Z}$ 表示全体整数的集合，$\mathbb{Q}$ 表示全体有理数的集合，$\mathbb{R}$ 表示全体实数的集合，$\mathbb{R}^+$ 表示全体正实数的集合，$\mathbb{R}^-$ 表示全体负实数的集合。
    - $\varnothing$ 表示空集；$x \in S$ 表示 $x$ 属于集合 $S$，$x \notin S$ 表示 $x$ 不属于集合 $S$。
    - $\Rightarrow$ 表示“蕴含”（由左边推出右边），$\Leftrightarrow$ 表示“当且仅当”（左右两命题等价）。
    - $D_f$ 与 $R_f$ 分别表示映射（或函数）$f$ 的定义域与值域。

---

## 集合

### 集合的概念与表示

具有某种特定性质的具体的或抽象的对象汇集成的总体称为**集合（set）**，组成集合的对象称为**元素（element）**。通常用大写字母 $A, B, S, T$ 表示集合，小写字母 $a, b, x, y$ 表示元素。

集合的表示方式通常有两种：

- **枚举法**：逐一列举元素，或按规律写出，如 $A = \{a, b, c, d\}$，$\mathbb{N}^+ = \{1, 2, 3, \dots, n, \dots\}$，$\mathbb{Z} = \{0, \pm 1, \pm 2, \dots, \pm n, \dots\}$。
- **描述法**：通过元素的公共性质 $P$ 刻画，记作 $S = \{x \mid x \text{ 具有性质 } P\}$，如
  
    $$
    \mathbb{Q} = \left\{x \,\middle|\, x = \frac{q}{p},\ p \in \mathbb{N}^+,\ q \in \mathbb{Z}\right\}, \qquad \mathbb{R}^+ = \{x \mid x \in \mathbb{R} \text{ 且 } x > 0\}.
    $$

集合中的元素满足无序性与互异性：重复书写或调整顺序不改变集合本身，例如 $\{a, b\} = \{b, a\} = \{a, b, a\}$。不含任何元素的集合称为**空集（empty set）**，记作 $\varnothing$。

集合之间的包含与相等关系：

- **子集（subset）**：若 $x \in S \Rightarrow x \in T$，则称 $S$ 是 $T$ 的子集，记作 $S \subset T$；否则记作 $S \not\subset T$。对任意集合 $S$，恒有 $S \subset S$ 与 $\varnothing \subset S$。常用数集满足 $\mathbb{N}^+ \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}$。
- **真子集（proper subset）**：若 $S \subset T$ 且 $T \not\subset S$，则称 $S$ 是 $T$ 的真子集。由 $n$ 个元素组成的集合共有 $2^n$ 个子集，其中 $2^n - 1$ 个为真子集。
- **集合相等**：两集合元素完全相同，记作 $S = T$，等价于

    $$
    S = T \iff S \subset T \text{ 且 } T \subset S.
    $$

实数集 $\mathbb{R}$ 中最常用的子集是各类**区间（interval）**（设 $a < b$）：

| 类型 | 名称 | 记号 | 集合表示 |
|------|------|------|----------|
| 有限区间 | 开区间 | $(a, b)$ | $\{x \mid a < x < b\}$ |
| 有限区间 | 闭区间 | $[a, b]$ | $\{x \mid a \leqslant x \leqslant b\}$ |
| 有限区间 | 半开半闭区间 | $(a, b]$ / $[a, b)$ | $\{x \mid a < x \leqslant b\}$ / $\{x \mid a \leqslant x < b\}$ |
| 无限区间 | 无界开区间 | $(a, +\infty)$ / $(-\infty, b)$ | $\{x \mid x > a\}$ / $\{x \mid x < b\}$ |
| 无限区间 | 无界闭区间 | $[a, +\infty)$ / $(-\infty, b]$ | $\{x \mid x \geqslant a\}$ / $\{x \mid x \leqslant b\}$ |
| 无限区间 | 全体实数 | $(-\infty, +\infty)$ | $\mathbb{R}$ |

### 集合运算

设 $S, T$ 为集合（在讨论补集时设 $S \subset X$），集合的四种基本运算如下：

| 运算 | 记号 | 定义 |
|------|------|------|
| 并（union） | $S \cup T$ | $\{x \mid x \in S \text{ 或 } x \in T\}$ |
| 交（intersection） | $S \cap T$ | $\{x \mid x \in S \text{ 且 } x \in T\}$ |
| 差（difference） | $S \setminus T$ | $\{x \mid x \in S \text{ 且 } x \notin T\}$（不要求 $T \subset S$） |
| 补（complement） | $S_X^c$ 或 $S^c$ | $X \setminus S$ |

补集与差运算满足 $S \cup S_X^c = X$，$S \cap S_X^c = \varnothing$，以及 $S \setminus T = S \cap T^c$。

集合运算满足以下基本定律：

1. **交换律**：$A \cup B = B \cup A$，$A \cap B = B \cap A$。
2. **结合律**：$A \cup (B \cup D) = (A \cup B) \cup D$，$A \cap (B \cap D) = (A \cap B) \cap D$。
3. **分配律**：$A \cap (B \cup D) = (A \cap B) \cup (A \cap D)$，$A \cup (B \cap D) = (A \cup B) \cap (A \cup D)$。
4. **对偶律（De Morgan 公式）**：

    $$
    (A \cup B)^c = A^c \cap B^c, \qquad (A \cap B)^c = A^c \cup B^c.
    $$

*证（以第二分配律与第二对偶律为例）*：

- 对 $A \cup (B \cap D) = (A \cup B) \cap (A \cup D)$：
  若 $x \in A \cup (B \cap D)$，则 $x \in A$，或同时满足 $x \in B$ 与 $x \in D$；无论哪种情形都有 $x \in A \cup B$ 且 $x \in A \cup D$，故 $x \in (A \cup B) \cap (A \cup D)$。反之，若 $x \in (A \cup B) \cap (A \cup D)$，则当 $x \in A$ 时显然 $x \in A \cup (B \cap D)$，当 $x \notin A$ 时必有 $x \in B$ 且 $x \in D$，即 $x \in B \cap D \subset A \cup (B \cap D)$。两向包含结合即得等式。
- 对 $(A \cap B)^c = A^c \cup B^c$：
  $x \in (A \cap B)^c \iff x \notin A \cap B \iff x \notin A \text{ 或 } x \notin B \iff x \in A^c \text{ 或 } x \in B^c \iff x \in A^c \cup B^c$。

!!! remark math-env unnumbered "注"
    集合的并与交运算不满足消去律：$A \cup B = A \cup C$ 不能推出 $B = C$，$A \cap B = A \cap C$ 也不能推出 $B = C$。

### 有限集与无限集

若集合 $S$ 由确定的非负整数 $n$ 个元素组成，则称 $S$ 为**有限集（finite set）**；不是有限集的集合称为**无限集（infinite set）**。

!!! definition math-env unnumbered "定义（可列集）"
    如果一个无限集中的元素可以按某种规律排成一个序列，即该集合可表示为

    $$
    \{a_1, a_2, \dots, a_n, \dots\},
    $$

    则称其为**可列集（countable / denumerable set）**。

每个无限集必包含一个可列子集，但并非每个无限集都是可列集（第二章将证明 $\mathbb{R}$ 不是可列集）。证明一个无限集是可列集，关键在于构造一种排列规则，使所有元素既无重复又无遗漏地排成一列。

!!! example math-env numbered "例 1.1.2（整数集的可列性）"
    整数集 $\mathbb{Z}$ 是可列集，因为全体整数可以按如下规则排成一列：

    $$
    0,\ 1,\ -1,\ 2,\ -2,\ \dots,\ n,\ -n,\ \dots
    $$

设 $A_n$（$n = 1, 2, 3, \dots$）为可列个集合，其并定义为

$$
\bigcup_{n=1}^{\infty} A_n = \{x \mid \text{存在 } n \in \mathbb{N}^+ \text{ 使 } x \in A_n\}.
$$

!!! theorem math-env numbered "定理 1.1.1（可列个可列集之并）"
    可列个可列集之并也是可列集。

*证明*：对每个 $n \in \mathbb{N}^+$，记 $A_n = \{x_{n1}, x_{n2}, x_{n3}, \dots, x_{nk}, \dots\}$，将 $\bigcup_{n=1}^{\infty} A_n$ 的元素排成无穷矩阵：

$$
\begin{array}{ccccc}
x_{11} & x_{12} & x_{13} & x_{14} & \cdots \\
x_{21} & x_{22} & x_{23} & x_{24} & \cdots \\
x_{31} & x_{32} & x_{33} & x_{34} & \cdots \\
x_{41} & x_{42} & x_{43} & x_{44} & \cdots \\
\vdots & \vdots & \vdots & \vdots & \ddots
\end{array}
$$

采用**对角线法则**，按指标之和 $n + k = 2, 3, 4, \dots$ 从右上至左下逐条排列：

$$
x_{11},\ x_{12},\ x_{21},\ x_{13},\ x_{22},\ x_{31},\ x_{14},\ x_{23},\ x_{32},\ x_{41},\ \dots
$$

该排列覆盖矩阵中所有元素。由于不同集合 $A_i$ 与 $A_j$（$i \neq j$）可能有公共元素，在排列中对重复出现的元素只保留首次出现者并删去其余，即得 $\bigcup_{n=1}^{\infty} A_n$ 的无重复排列。因此 $\bigcup_{n=1}^{\infty} A_n$ 是可列集。

!!! theorem math-env numbered "定理 1.1.2（有理数集的可列性）"
    有理数集 $\mathbb{Q}$ 是可列集。

*证明*：因为 $(-\infty, +\infty) = \bigcup_{n \in \mathbb{Z}} (n, n + 1]$ 是可列个左开右闭区间之并，由定理 1.1.1，只需证明 $(0, 1]$ 中的有理数全体是可列集。

$(0, 1]$ 中每个有理数可唯一表示为既约分数 $\frac{q}{p}$，其中 $p, q \in \mathbb{N}^+$，$q \leqslant p$ 且 $p, q$ 互素。按分母 $p = n$ 从小到大排列：

- $p = 1$：$x_{11} = 1$；
- $p = 2$：$x_{21} = \frac{1}{2}$；
- $p = 3$：$x_{31} = \frac{1}{3},\ x_{32} = \frac{2}{3}$；
- $p = 4$：$x_{41} = \frac{1}{4},\ x_{42} = \frac{3}{4}$；
- 一般地，分母 $p = n$ 的既约分数至多有 $n$ 个（当 $n \geqslant 2$ 时不超过 $n - 1$ 个），记为 $x_{n1}, x_{n2}, \dots, x_{nk(n)}$，其中 $k(n) \leqslant n$。

将这些有限段依次首尾相接排成一列：

$$
x_{11},\ x_{21},\ x_{31},\ x_{32},\ x_{41},\ x_{42},\ \dots,\ x_{n1},\ \dots,\ x_{nk(n)},\ \dots
$$

即证明 $(0, 1] \cap \mathbb{Q}$ 可列，从而 $\mathbb{Q}$ 是可列集。

### Descartes 乘积集合

设 $A, B$ 是两个集合。由一切有序对 $(x, y)$（$x \in A, y \in B$）组成的集合称为 $A$ 与 $B$ 的**Descartes 乘积集合（Cartesian product）**，记作

$$
A \times B = \{(x, y) \mid x \in A \text{ 且 } y \in B\}.
$$

类似可定义有限个集合的 Descartes 乘积 $A_1 \times A_2 \times \cdots \times A_n$。特别地，$\mathbb{R}^2 = \mathbb{R} \times \mathbb{R}$ 表示平面直角坐标系下的点集，$\mathbb{R}^3 = \mathbb{R} \times \mathbb{R} \times \mathbb{R}$ 表示空间直角坐标系下的点集；若 $A = [a, b]$、$B = [c, d]$、$C = [e, f]$，则 $A \times B$ 为 $Oxy$ 平面上的闭矩形，$A \times B \times C$ 为 $Oxyz$ 空间中的闭长方体。

---

## 映射与函数

### 映射、逆映射与复合映射

!!! definition math-env numbered "定义 1.2.1（映射）"
    设 $X, Y$ 是两个给定的集合。若按某种规则 $f$，对 $X$ 中的每一个元素 $x$，都存在 $Y$ 中唯一确定的元素 $y$ 与之对应，则称 $f$ 是 $X$ 到 $Y$ 的一个**映射（mapping）**，记作

    $$
    \begin{aligned}
    f \colon X &\to Y, \\
    x &\mapsto y = f(x).
    \end{aligned}
    $$

    其中 $y$ 称为 $x$ 在映射 $f$ 下的**像（image）**，$x$ 称为 $y$ 的一个**逆像（inverse image / 原像）**；$X$ 称为 $f$ 的**定义域（domain）**，记作 $D_f$；$X$ 中所有元素的像组成的集合称为 $f$ 的**值域（range）**，记作

    $$
    R_f = \{y \in Y \mid \text{存在 } x \in X \text{ 使 } y = f(x)\}.
    $$

构成映射的三要素为定义域 $X$、到达域 $Y$（满足 $R_f \subset Y$）与对应规则 $f$。映射要求像唯一，但不要求逆像唯一：

- 对应规则 $x \mapsto y$（$y^2 = x$，$X = \mathbb{R}^+$，$Y = \mathbb{R}$）不是映射，因为每个 $x > 0$ 对应 $\pm\sqrt{x}$ 两个值；若将到达域限制为 $Y = \mathbb{R}^-$，则成为映射。
- $f \colon \mathbb{R} \to \mathbb{R}$，$x \mapsto x^2$ 是映射，尽管 $y = 4$ 有 $x = \pm 2$ 两个逆像。

!!! definition math-env numbered "定义 1.2.2（单射、满射与双射）"
    设 $f \colon X \to Y$ 是一个映射：

    - **单射（injective）**：逆像也唯一，即对任意 $x_1, x_2 \in X$，$x_1 \neq x_2 \Rightarrow f(x_1) \neq f(x_2)$；
    - **满射（surjective）**：$R_f = Y$；
    - **双射（bijective / 一一对应）**：既是单射又是满射。

**逆映射（inverse mapping）**：设 $f \colon X \to Y$ 是单射，则对每个 $y \in R_f$，满足 $f(x) = y$ 的 $x \in X$ 唯一确定。由此定义的映射

$$
\begin{aligned}
f^{-1} \colon R_f &\to X, \\
y &\mapsto x \quad (f(x) = y)
\end{aligned}
$$

称为 $f$ 的逆映射，满足 $D_{f^{-1}} = R_f$，$R_{f^{-1}} = X$。只要逆映射 $f^{-1}$ 存在，它必是 $R_f$ 到 $X$ 上的双射。

**复合映射（composite mapping）**：设有两个映射 $g \colon X \to U_1$（$x \mapsto u = g(x)$）与 $f \colon U_2 \to Y$（$u \mapsto y = f(u)$）。若 $R_g \subset U_2 = D_f$，则可定义复合映射

$$
\begin{aligned}
f \circ g \colon X &\to Y, \\
x &\mapsto y = f(g(x)).
\end{aligned}
$$

复合运算的关键条件是 $R_g \subset D_f$，且复合顺序不可随意交换（即使 $f \circ g$ 与 $g \circ f$ 均有意义，两者一般也不同）。

!!! example math-env numbered "例 1.2.6（限制定义域以构成复合映射）"
    设 $g \colon \mathbb{R} \to \mathbb{R}$，$u = 1 - x^2$；$f \colon \mathbb{R}^+ \to \mathbb{R}$，$y = \lg u$。因为 $R_g = (-\infty, 1] \not\subset D_f = \mathbb{R}^+$，不能直接构成 $f \circ g$。

    若将 $g$ 的定义域限制为 $X = (-1, 1)$，记新映射为 $g^*$，则 $R_{g^*} = (0, 1] \subset D_f$，从而得到复合映射 $f \circ g^* \colon (-1, 1) \to \mathbb{R}$，$x \mapsto \lg(1 - x^2)$。

特别地，单射 $f \colon X \to Y$ 与其逆映射 $f^{-1}$ 复合满足两个恒等式：

$$
(f \circ f^{-1})(y) = y \quad (y \in R_f), \qquad (f^{-1} \circ f)(x) = x \quad (x \in X).
$$

例如对双射 $y = \sin x \colon \left[-\frac{\pi}{2}, \frac{\pi}{2}\right] \to [-1, 1]$ 与逆映射 $x = \arcsin y$，有 $\sin(\arcsin y) = y$（$y \in [-1, 1]$）与 $\arcsin(\sin x) = x$（$x \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$）。

### 一元实函数与初等函数

在定义 1.2.1 中取 $X \subset \mathbb{R}$、$Y = \mathbb{R}$，所得映射称为**一元实函数（real function of one variable）**，简称函数，记作

$$
y = f(x), \qquad x \in X (= D_f),
$$

其中 $x$ 为自变量，$y$ 为因变量。

六类**基本初等函数（basic elementary functions）**：

| 类别 | 表达式 | 自然定义域 |
|------|--------|------------|
| 常数函数 | $y = c$ | $\mathbb{R}$ |
| 幂函数 | $y = x^\alpha$（$\alpha \in \mathbb{R}$） | 视 $\alpha$ 而定（如 $x^{1/3}$ 为 $\mathbb{R}$，$x^{3/2}$ 为 $[0, +\infty)$，$x^{-1/4}$ 为 $\mathbb{R}^+$） |
| 指数函数 | $y = a^x$（$a > 0,\ a \neq 1$） | $\mathbb{R}$ |
| 对数函数 | $y = \log_a x$（$a > 0,\ a \neq 1$） | $(0, +\infty)$ |
| 三角函数 | $\sin x, \cos x, \tan x, \cot x$ 等 | $\sin x, \cos x$ 为 $\mathbb{R}$；$\tan x$ 为 $\mathbb{R} \setminus \{k\pi + \frac{\pi}{2} \mid k \in \mathbb{Z}\}$ |
| 反三角函数 | $\arcsin x, \arccos x, \arctan x, \operatorname{arccot} x$ | $\arcsin x, \arccos x$ 为 $[-1, 1]$；$\arctan x, \operatorname{arccot} x$ 为 $\mathbb{R}$ |

由基本初等函数经过有限次四则运算与复合运算所产生的函数称为**初等函数（elementary function）**。初等函数未显式指明定义域时，默认取其**自然定义域**（使表达式有意义的自变量最大取值范围）。

!!! remark math-env unnumbered "注（函数的等同性）"
    两个函数相等，当且仅当它们的对应规则与定义域均相同，与自变量、因变量所用的字母无关。例如 $f(x) = \sin x$（$D_f = \mathbb{R}$）与 $g(x) = \frac{x \sin x}{x}$（$D_g = \mathbb{R} \setminus \{0\}$）不是同一个函数。

### 函数的表示方法

除显式表示 $y = f(x)$ 外，常见函数表示方法还有三类。

**分段表示**：将定义域拆分为互不相交的子集，在各子集上分别给出对应规则（可为有限段或无限多段）。三个常用分段函数：

- 符号函数：$D = \mathbb{R}$，$R = \{-1, 0, 1\}$，

    $$
    \operatorname{sgn} x = \begin{cases}
    1, & x > 0, \\
    0, & x = 0, \\
    -1, & x < 0.
    \end{cases}
    $$

- 整数部分函数（取整函数）：$y = [x] = n$（$n \leqslant x < n + 1,\ n \in \mathbb{Z}$），$D = \mathbb{R}$，$R = \mathbb{Z}$。
- 非负小数部分函数：$y = (x) = x - [x]$，$D = \mathbb{R}$，$R = [0, 1)$。对任意 $x \in \mathbb{R}$，恒有 $[x] + (x) = x$（例如 $[-2.7] = -3$，$(-2.7) = 0.3$）。

**隐式表示**：通过方程 $F(x, y) = 0$ 确定 $y$ 与 $x$ 之间的函数关系。

- 圆方程 $x^2 + y^2 = R^2$ 在整体上不满足像的唯一性；附加 $y \geqslant 0$（或 $y \leqslant 0$）后即隐式确定上半圆周 $y = \sqrt{R^2 - x^2}$（或下半圆周 $y = -\sqrt{R^2 - x^2}$），$x \in [-R, R]$。
- 天体力学中的 Kepler 方程 $y = x + \varepsilon \sin y$（$\varepsilon \in (0, 1)$ 为常数）隐式确定了 $y$ 关于 $x$ 的函数关系。

**参数表示**：引入参数 $t$，通过

$$
\begin{cases}
x = x(t), \\
y = y(t),
\end{cases}
\qquad t \in [a, b]
$$

间接给出 $x$ 与 $y$ 之间的对应关系。

- 半径为 $R$ 的上半圆周（或下半圆周）：$x = R\cos t,\ y = R\sin t$，$t \in [0, \pi]$（或 $t \in [\pi, 2\pi]$）。
- **旋轮线（摆线 / cycloid）**：半径为 $1$ 的圆轮沿水平地面滚动时，轮缘初始接触地面一点的轨迹方程为

    $$
    \begin{cases}
    x = t - \sin t, \\
    y = 1 - \cos t,
    \end{cases}
    \qquad t \in [0, +\infty),
    $$

    其中 $t$ 为圆轮转过的弧度角。

### 函数的简单特性

!!! definition math-env numbered "定义 1.2.3（有界性）"
    若存在两个常数 $m, M$，使函数 $y = f(x)$（$x \in D$）满足

    $$
    m \leqslant f(x) \leqslant M, \qquad x \in D,
    $$

    则称 $f$ 在 $D$ 上**有界（bounded）**，其中 $m$ 为下界，$M$ 为上界。

    该定义等价于：存在常数 $M > 0$，使对一切 $x \in D$ 有 $|f(x)| \leqslant M$。有界函数的上界与下界均不唯一。

!!! definition math-env numbered "定义 1.2.4（单调性）"
    对函数 $y = f(x)$（$x \in D$），若对任意 $x_1, x_2 \in D$ 且 $x_1 < x_2$：

    - 恒有 $f(x_1) \leqslant f(x_2)$（或 $f(x_1) < f(x_2)$），则称 $f$ 在 $D$ 上**单调增加**（或**严格单调增加**），记作 $f \uparrow$（或 $f$ 严格 $\uparrow$）；
    - 恒有 $f(x_1) \geqslant f(x_2)$（或 $f(x_1) > f(x_2)$），则称 $f$ 在 $D$ 上**单调减少**（或**严格单调减少**），记作 $f \downarrow$（或 $f$ 严格 $\downarrow$）。

函数可能在自然定义域上不单调，但在部分子区间上单调（如 $y = x^2$ 在 $(-\infty, 0]$ 上严格单调减少，在 $[0, +\infty)$ 上严格单调增加；$y = [x]$ 单调增加但非严格单调增加）。

!!! definition math-env numbered "定义 1.2.5（奇偶性）"
    设函数 $f$ 的定义域 $D$ 关于原点对称（即 $x \in D \Leftrightarrow -x \in D$）：

    - 若对一切 $x \in D$ 有 $f(-x) = f(x)$，则称 $f$ 为**偶函数（even function）**，其图像关于 $y$ 轴对称；
    - 若对一切 $x \in D$ 有 $f(-x) = -f(x)$，则称 $f$ 为**奇函数（odd function）**，其图像关于原点对称。

!!! example math-env numbered "例 1.2.16（奇偶性判定）"
    设 $f(x) = \frac{1}{1 + a^x} - \frac{1}{2}$（$a > 0,\ a \neq 1$），定义域为 $\mathbb{R}$。因为

    $$
    f(-x) = \frac{1}{1 + a^{-x}} - \frac{1}{2} = \frac{a^x}{1 + a^x} - \frac{1}{2} = \left(1 - \frac{1}{1 + a^x}\right) - \frac{1}{2} = -\left(\frac{1}{1 + a^x} - \frac{1}{2}\right) = -f(x),
    $$

    故 $f(x)$ 是奇函数。

!!! definition math-env numbered "定义 1.2.6（周期性）"
    设函数 $f$ 的定义域为 $D$。若存在常数 $T > 0$，使对一切 $x \in D$ 有 $x \pm T \in D$ 且

    $$
    f(x + T) = f(x),
    $$

    则称 $f$ 为**周期函数（periodic function）**，$T$ 称为它的一个周期。若存在满足上述条件的最小正数 $T$，则称其为 $f$ 的**最小周期（最小正周期）**。

并非每个周期函数都存在最小周期。

!!! example math-env numbered "例 1.2.17（Dirichlet 函数）"
    定义在 $\mathbb{R}$ 上的 **Dirichlet 函数**

    $$
    D(x) = \begin{cases}
    1, & x \in \mathbb{Q}, \\
    0, & x \in \mathbb{R} \setminus \mathbb{Q}
    \end{cases}
    $$

    是周期函数，任何正有理数都是它的周期（有理数与无理数分别加有理数后仍保持有理或无理）。由于不存在最小的正有理数，Dirichlet 函数没有最小周期。

### 两个常用不等式

!!! theorem math-env numbered "定理 1.2.1（三角不等式）"
    对任意实数 $a, b$，成立

    $$
    \big||a| - |b|\big| \leqslant |a + b| \leqslant |a| + |b|.
    $$

*证明*：对任意 $a, b \in \mathbb{R}$，有 $-|a||b| \leqslant ab \leqslant |a||b|$，故

$$
|a|^2 - 2|a||b| + |b|^2 \leqslant a^2 + 2ab + b^2 \leqslant |a|^2 + 2|a||b| + |b|^2,
$$

即 $(|a| - |b|)^2 \leqslant (a + b)^2 \leqslant (|a| + |b|)^2$。两端开方即得所证不等式。

!!! definition math-env numbered "定义 1.2.7（三种平均值）"
    设 $a_1, a_2, \dots, a_n$ 为 $n$ 个正数，分别称

    $$
    \frac{a_1 + a_2 + \cdots + a_n}{n}, \qquad \sqrt[n]{a_1 a_2 \cdots a_n}, \qquad \frac{n}{\frac{1}{a_1} + \frac{1}{a_2} + \cdots + \frac{1}{a_n}}
    $$

    为它们的**算术平均值（arithmetic mean）**、**几何平均值（geometric mean）**与**调和平均值（harmonic mean）**。

!!! theorem math-env numbered "定理 1.2.2（平均值不等式）"
    对任意 $n$ 个正数 $a_1, a_2, \dots, a_n$，成立

    $$
    \frac{a_1 + a_2 + \cdots + a_n}{n} \geqslant \sqrt[n]{a_1 a_2 \cdots a_n} \geqslant \frac{n}{\frac{1}{a_1} + \frac{1}{a_2} + \cdots + \frac{1}{a_n}},
    $$

    等号当且仅当 $a_1 = a_2 = \cdots = a_n$ 时成立。

*证明*：先证左边不等式（算术-几何平均值不等式）。

1. $n = 1$ 时显然成立；$n = 2$ 时由 $(\sqrt{a_1} - \sqrt{a_2})^2 \geqslant 0$ 得 $\frac{a_1 + a_2}{2} \geqslant \sqrt{a_1 a_2}$，等号当且仅当 $a_1 = a_2$ 时成立。
2. 当 $n = 2^k$（$k \in \mathbb{N}^+$）时，对 $k$ 用数学归纳法：设 $n = 2^{k-1}$ 成立，则对 $2^k$ 个正数分组应用 $n = 2$ 与 $n = 2^{k-1}$ 的结论，有

    $$
    \frac{a_1 + \cdots + a_{2^k}}{2^k} = \frac{1}{2}\left(\frac{a_1 + \cdots + a_{2^{k-1}}}{2^{k-1}} + \frac{a_{2^{k-1}+1} + \cdots + a_{2^k}}{2^{k-1}}\right) \geqslant \sqrt[2^k]{a_1 a_2 \cdots a_{2^k}},
    $$

    等号当且仅当所有 $a_i$ 相等时成立。
3. 当 $n \neq 2^k$ 时，取 $l \in \mathbb{N}^+$ 使 $2^{l-1} < n < 2^l$，记 $\bar{a} = \sqrt[n]{a_1 a_2 \cdots a_n}$。在 $a_1, \dots, a_n$ 后补上 $2^l - n$ 个 $\bar{a}$，对这 $2^l$ 个正数应用第 2 步结论：

    $$
    \frac{1}{2^l}\Big[a_1 + a_2 + \cdots + a_n + (2^l - n)\bar{a}\Big] \geqslant \left(a_1 a_2 \cdots a_n \cdot \bar{a}^{2^l - n}\right)^{\frac{1}{2^l}} = \left(\bar{a}^n \cdot \bar{a}^{2^l - n}\right)^{\frac{1}{2^l}} = \bar{a}.
    $$

    两边同乘 $2^l$ 并移项除以 $n$，即得

    $$
    \frac{a_1 + a_2 + \cdots + a_n}{n} \geqslant \bar{a} = \sqrt[n]{a_1 a_2 \cdots a_n},
    $$

    且等号当且仅当 $a_1 = \cdots = a_n = \bar{a}$ 时成立。

对正数 $\frac{1}{a_1}, \frac{1}{a_2}, \dots, \frac{1}{a_n}$ 应用左边不等式，再取倒数，即得右边不等式及其等号条件。

---

## 参考资料

1. 陈纪修、於崇华、金路，《数学分析》（第三版，上册），高等教育出版社，2019：第一章（第 1–20 页）。
