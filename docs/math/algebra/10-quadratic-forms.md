---
title: 二次型
up: 09-quadric-surfaces.md
tags:
  - 高等代数
  - 二次型
  - 正定矩阵
  - 二次曲面
---

# 第10章：二次型

> 本章围绕数域上二次齐次多项式的化简与分类展开，先用配方法与矩阵合同建立标准形、复规范形与实规范形（惯性定理），再借实对称矩阵的正交对角化导出正交替换与正定性判别法，最后将理论落到三维空间直角坐标变换与一般二次曲面的 17 类标准方程分类上。

!!! note math-env unnumbered "记号约定"
    若无特别说明，本章采用以下记号：

    - $\mathbb{F}$ 表示给定的数域，重点讨论实数域 $\mathbb{R}$ 与复数域 $\mathbb{C}$。
    - $X = (x_1, x_2, \dots, x_n)^T \in \mathbb{F}^n$ 表示列向量，$\theta$ 或 $0$ 表示零向量，$E_n$（简记为 $E$）表示 $n$ 阶单位阵。
    - $A \simeq B$ 表示矩阵 $A$ 与 $B$ 合同；$\operatorname{rank}(A)$ 或 $r(A)$ 表示矩阵 $A$ 的秩；$|A|$ 或 $\det A$ 表示矩阵 $A$ 的行列式；$\operatorname{tr}(A)$ 表示矩阵 $A$ 的迹。
    - 空间直角坐标系记为 $I = \{O;\, e_1, e_2, e_3\}$（或 $Oxyz$），新坐标系记为 $I^* = \{O^*;\, e_1^*, e_2^*, e_3^*\}$（或 $O^*x^*y^*z^*$）。

---

## 1. 二次型的定义及标准形

### 1.1 二次型与非退化线性替换

!!! definition math-env numbered "定义 10.1（二次型与线性替换）"
    数域 $\mathbb{F}$ 上 $n$ 个变元 $x_1, x_2, \dots, x_n$ 的一个**二次型（quadratic form）**定义为如下二次齐次多项式：

    $$
    f(x_1, x_2, \dots, x_n) = \sum_{i=1}^n a_{ii} x_i^2 + 2 \sum_{1 \leqslant i < j \leqslant n} a_{ij} x_i x_j,
    \tag{10.1}
    $$

    其中 $a_{ij} \in \mathbb{F}$（$1 \leqslant i \leqslant j \leqslant n$）。当 $\mathbb{F} = \mathbb{R}$ 时称为**实二次型（real quadratic form）**，在 $\mathbb{C}$ 上考虑时称为**复二次型（complex quadratic form）**。

    形如

    $$
    \begin{cases}
    x_1 = c_{11}y_1 + c_{12}y_2 + \dots + c_{1n}y_n, \\
    x_2 = c_{21}y_1 + c_{22}y_2 + \dots + c_{2n}y_n, \\
    \qquad\qquad\qquad \vdots \\
    x_n = c_{n1}y_1 + c_{n2}y_2 + \dots + c_{nn}y_n
    \end{cases}
    \tag{10.2}
    $$

    的变元代换称为数域 $\mathbb{F}$ 上的**线性替换（linear substitution）**，其中 $c_{ij} \in \mathbb{F}$。若系数行列式 $|c_{ij}|_n \neq 0$，则称 (10.2) 是**非退化的（non-degenerate）**，否则称为退化的。

非退化线性替换的合成依然是非退化线性替换，因此化简二次型时可以分步实施若干次非退化线性替换，最后把各步合成。

如果经过非退化线性替换 (10.2) 后，二次型 (10.1) 化为仅含平方项的和

$$
f(x_1, x_2, \dots, x_n) = d_1 y_1^2 + d_2 y_2^2 + \dots + d_r y_r^2,
\tag{10.3}
$$

其中 $d_i \in \mathbb{F}$，$0 \leqslant r \leqslant n$ 且 $d_1 d_2 \cdots d_r \neq 0$（约定 $r=0$ 时为零二次型），则称 (10.3) 为二次型 (10.1) 在数域 $\mathbb{F}$ 上的一个**标准形（standard form）**。

### 1.2 配方法（Lagrange 方法）

!!! theorem math-env numbered "定理 10.1（标准形存在定理）"
    数域 $\mathbb{F}$ 上任意 $n$ 元二次型 (10.1) 都存在 $\mathbb{F}$ 上的非退化线性替换 (10.2)，将其化为标准形 (10.3)。

*证明要点*：对变元个数 $n$ 施数学归纳法。当 $n = 1$ 时，$f(x_1) = a_{11}x_1^2$ 本身就是标准形。假设结论对 $n - 1$ 元二次型成立，考察 $n$ 元二次型 (10.1)，分两种情形处理：

1. **平方项系数不全为零**：不妨设 $a_{11} \neq 0$（若 $a_{11} = 0$ 而某个 $a_{kk} \neq 0$，只需互换 $x_1$ 与 $x_k$，这是一次非退化线性替换）。将含 $x_1$ 的项全部集中配方：

    $$
    \begin{aligned}
    f(x_1, \dots, x_n) &= a_{11}\left(x_1 + \frac{a_{12}}{a_{11}}x_2 + \dots + \frac{a_{1n}}{a_{11}}x_n\right)^2 \\
    &\quad - a_{11}\left(\frac{a_{12}}{a_{11}}x_2 + \dots + \frac{a_{1n}}{a_{11}}x_n\right)^2 + \sum_{i=2}^n a_{ii}x_i^2 + 2\sum_{2 \leqslant i < j \leqslant n} a_{ij}x_i x_j.
    \end{aligned}
    $$

    作非退化线性替换

    $$
    z_1 = x_1 + \frac{a_{12}}{a_{11}}x_2 + \dots + \frac{a_{1n}}{a_{11}}x_n, \quad z_2 = x_2, \quad \dots, \quad z_n = x_n,
    $$

    则 $f = a_{11}z_1^2 + g(z_2, \dots, z_n)$，其中 $g$ 是关于 $z_2, \dots, z_n$ 的 $n - 1$ 元二次型。由归纳假设，$g$ 可经非退化线性替换化为标准形，再令 $z_1 = y_1$ 并与前一步替换合成，即得 $f$ 的标准形。

2. **所有平方项系数全为零（$a_{ii} = 0,\ i = 1, \dots, n$）**：若 $f \equiv 0$ 则已为标准形；否则必有某个交叉项系数 $a_{i_0 j_0} \neq 0$（$i_0 < j_0$）。作非退化线性替换

    $$
    x_{i_0} = z_{i_0} + z_{j_0}, \quad x_{j_0} = z_{i_0} - z_{j_0}, \quad x_k = z_k \ (k \neq i_0, j_0),
    $$

    代入后项 $2a_{i_0 j_0}x_{i_0}x_{j_0}$ 化为 $2a_{i_0 j_0}(z_{i_0}^2 - z_{j_0}^2)$，从而出现非零平方项，归结为情形 1。

上述证明过程给出了化二次型为标准形的实用算法，称为**配方法（Lagrange's method）**。配方时不必拘泥于 $x_1$，优先挑选平方项系数最简单的变元，计算量更小。

!!! example math-env numbered "例 10.1（有平方项的配方法）"
    用配方法化二次型

    $$
    f(x_1, x_2, x_3, x_4) = x_1^2 + 2x_2^2 + x_4^2 + 4x_1 x_2 + 4x_1 x_3 + 2x_1 x_4 + 2x_2 x_3 + 2x_2 x_4 + 2x_3 x_4
    $$

    为标准形，并写出所用的非退化线性替换。

    *解*：先将含 $x_1$ 的项配成完全平方，再依次对 $x_2, x_3$ 配方：

    $$
    \begin{aligned}
    f &= (x_1 + 2x_2 + 2x_3 + x_4)^2 - 2x_2^2 - 4x_3^2 - 6x_2 x_3 - 2x_2 x_4 - 2x_3 x_4 \\
    &= (x_1 + 2x_2 + 2x_3 + x_4)^2 - 2\left(x_2 + \frac{3}{2}x_3 + \frac{1}{2}x_4\right)^2 + \frac{1}{2}x_3^2 + x_3 x_4 + \frac{1}{2}x_4^2 \\
    &= (x_1 + 2x_2 + 2x_3 + x_4)^2 - 2\left(x_2 + \frac{3}{2}x_3 + \frac{1}{2}x_4\right)^2 + \frac{1}{2}(x_3 + x_4)^2.
    \end{aligned}
    $$

    令

    $$
    \begin{cases}
    y_1 = x_1 + 2x_2 + 2x_3 + x_4, \\
    y_2 = x_2 + \dfrac{3}{2}x_3 + \dfrac{1}{2}x_4, \\
    y_3 = x_3 + x_4, \\
    y_4 = x_4,
    \end{cases}
    \quad \Longleftrightarrow \quad
    \begin{cases}
    x_1 = y_1 - 2y_2 + y_3 - y_4, \\
    x_2 = y_2 - \dfrac{3}{2}y_3 + y_4, \\
    x_3 = y_3 - y_4, \\
    x_4 = y_4.
    \end{cases}
    $$

    替换矩阵为上三角矩阵且主对角元全为 $1$，行列式为 $1 \neq 0$，故是非退化线性替换，所得标准形为

    $$
    f = y_1^2 - 2y_2^2 + \frac{1}{2}y_3^2.
    $$

!!! example math-env numbered "例 10.2（无平方项的配方法）"
    用配方法化二次型

    $$
    f(x_1, x_2, x_3, x_4) = 2x_1 x_2 - x_1 x_3 + x_1 x_4 - x_2 x_3 + x_2 x_4 - 2x_3 x_4
    $$

    为标准形，并写出所用的非退化线性替换。

    *解*：先令 $x_1 = y_1 + y_2,\ x_2 = y_1 - y_2,\ x_3 = y_3,\ x_4 = y_4$，代入得

    $$
    \begin{aligned}
    f &= 2(y_1^2 - y_2^2) - 2y_1 y_3 + 2y_1 y_4 - 2y_3 y_4 \\
    &= 2\left(y_1 - \frac{1}{2}y_3 + \frac{1}{2}y_4\right)^2 - 2y_2^2 - \frac{1}{2}(y_3 + y_4)^2.
    \end{aligned}
    $$

    再令 $z_1 = y_1 - \frac{1}{2}y_3 + \frac{1}{2}y_4,\ z_2 = y_2,\ z_3 = y_3 + y_4,\ z_4 = y_4$，反解得 $y_1 = z_1 + \frac{1}{2}z_3 - z_4,\ y_2 = z_2,\ y_3 = z_3 - z_4,\ y_4 = z_4$。合成两步变换，得到非退化线性替换

    $$
    \begin{cases}
    x_1 = z_1 + z_2 + \dfrac{1}{2}z_3 - z_4, \\
    x_2 = z_1 - z_2 + \dfrac{1}{2}z_3 - z_4, \\
    x_3 = z_3 - z_4, \\
    x_4 = z_4,
    \end{cases}
    $$

    在此替换下，二次型化为标准形 $f = 2z_1^2 - 2z_2^2 - \dfrac{1}{2}z_3^2$。

---

## 2. 二次型的矩阵形式与矩阵的合同

### 2.1 二次型的矩阵表达式

在 (10.1) 中补充令 $a_{ji} = a_{ij}$（$1 \leqslant i < j \leqslant n$），记列向量 $X = (x_1, x_2, \dots, x_n)^T \in \mathbb{F}^n$ 与对称矩阵 $A = (a_{ij})_{n \times n} \in \mathbb{F}^{n \times n}$（满足 $A^T = A$），则二次型可紧凑地写为

$$
f(x_1, x_2, \dots, x_n) = X^T A X.
\tag{10.4}
$$

称 $A$ 为二次型 $f$ 的**矩阵（matrix of the quadratic form）**。对角元 $a_{ii}$ 就是 $x_i^2$ 的系数，非对角元 $a_{ij} = a_{ji}$ 是 $x_i x_j$ 系数的一半。

!!! proposition math-env numbered "命题 10.1（二次型与对称矩阵的一一对应）"
    数域 $\mathbb{F}$ 上 $n$ 个变元的二次型与 $\mathbb{F}$ 上 $n$ 阶对称矩阵之间存在一一对应关系。

线性替换 (10.2) 写成矩阵形式即 $X = CY$，其中 $C = (c_{ij})_{n \times n} \in \mathbb{F}^{n \times n}$。替换非退化当且仅当 $C$ 可逆（$|C| \neq 0$）。将 $X = CY$ 代入 (10.4)，得

$$
f(X) = X^T A X = (CY)^T A (CY) = Y^T (C^T A C) Y.
$$

新矩阵 $B = C^T A C$ 仍是对称矩阵（$B^T = C^T A^T C = C^T A C = B$）。由此自然引出矩阵合同的概念。

### 2.2 矩阵的合同与二次型的秩

!!! definition math-env numbered "定义 10.2（矩阵的合同）"
    设 $A, B \in \mathbb{F}^{n \times n}$。若存在 $\mathbb{F}$ 上的 $n$ 阶可逆矩阵 $C$ 使得

    $$
    B = C^T A C,
    $$

    则称 $A$ 与 $B$ **合同（congruent）**，记作 $A \simeq B$。

与矩阵的等价、相似一样，合同关系满足反身性（$A \simeq A$）、对称性（$A \simeq B \Rightarrow B \simeq A$）与传递性（$A \simeq B,\ B \simeq D \Rightarrow A \simeq D$），因此是 $\mathbb{F}^{n \times n}$ 上的一个等价关系。

将定理 10.1 翻译为矩阵语言，即得如下结果。

!!! theorem math-env numbered "定理 10.2（对称矩阵的合同对角化）"
    数域 $\mathbb{F}$ 上任意 $n$ 阶对称矩阵 $A$ 都与 $\mathbb{F}$ 上的某个对角矩阵合同，即存在可逆阵 $C \in \mathbb{F}^{n \times n}$ 使得

    $$
    C^T A C = \operatorname{diag}(d_1, d_2, \dots, d_r, 0, \dots, 0),
    $$

    其中 $d_1, \dots, d_r \in \mathbb{F}$ 均非零，$r = \operatorname{rank}(A)$。

因为可逆矩阵乘积不改变矩阵的秩，故 $B = C^T A C$ 必满足 $\operatorname{rank}(B) = \operatorname{rank}(A)$。这说明无论选取何种非退化线性替换，标准形 (10.3) 中非零平方项的个数 $r$ 恒等于 $\operatorname{rank}(A)$，称为二次型的**秩（rank）**。

!!! remark math-env unnumbered "注（初等合同变换法）"
    把可逆矩阵 $C$ 分解为初等矩阵的乘积 $C = P_1 P_2 \cdots P_s$，则 $C^T A C = P_s^T \cdots P_1^T A P_1 \cdots P_s$。对矩阵 $A$ 每次先施一种初等列变换，再紧接着施**同一种**初等行变换，称为一次**初等合同变换**。在实际计算中，可构造分块矩阵 $\begin{pmatrix} A \\ E_n \end{pmatrix}$，对上半块 $A$ 成对施行初等行、列变换，同时仅对下半块 $E_n$ 施行对应的初等列变换；当上半块化为对角阵 $D$ 时，下半块即得可逆替换阵 $C$，满足 $C^T A C = D$。

回顾例 10.1，该二次型的矩阵与替换阵分别为

$$
A = \begin{pmatrix}
1 & 2 & 2 & 1 \\
2 & 2 & 1 & 1 \\
2 & 1 & 0 & 1 \\
1 & 1 & 1 & 1
\end{pmatrix}, \qquad
C = \begin{pmatrix}
1 & -2 & 1 & -1 \\
0 & 1 & -\frac{3}{2} & 1 \\
0 & 0 & 1 & -1 \\
0 & 0 & 0 & 1
\end{pmatrix},
$$

直接计算可验证 $C^T A C = \operatorname{diag}(1, -2, \frac{1}{2}, 0)$，故该二次型的秩为 $3$。

---

## 3. 二次型的规范形

同一个二次型的标准形并不唯一（例如例 10.1 换一种配方顺序会得到不同系数）。若把标准形中的非零系数进一步归一化为 $1$ 或 $-1$，就会得到由二次型唯一决定的**规范形（canonical form）**。

### 3.1 复二次型的规范形

设 $f(x_1, \dots, x_n)$ 是 $\mathbb{C}$ 上秩为 $r$ 的复二次型，经非退化线性替换 $X = CY$ 化为标准形 $d_1 y_1^2 + \dots + d_r y_r^2$（$d_i \neq 0$）。在复数域上任意非零复数均可开平方，令

$$
y_i = \frac{1}{\sqrt{d_i}} z_i \quad (1 \leqslant i \leqslant r), \qquad y_i = z_i \quad (r + 1 \leqslant i \leqslant n),
$$

记该对角替换阵为 $D = \operatorname{diag}\bigl(d_1^{-1/2}, \dots, d_r^{-1/2}, 1, \dots, 1\bigr)$，则在非退化复线性替换 $X = CDZ$ 下，$f$ 化为

$$
f(x_1, \dots, x_n) = z_1^2 + z_2^2 + \dots + z_r^2.
\tag{10.5}
$$

称 (10.5) 为复二次型的**规范形**。由于秩 $r$ 在非退化线性替换下不变，不计变元编号，复二次型的规范形由其秩 $r$ 唯一确定。

用矩阵语言表述：

- 任意秩为 $r$ 的 $n$ 阶复对称矩阵都与 $\begin{pmatrix} E_r & O \\ O & O \end{pmatrix}$ 在 $\mathbb{C}$ 上合同。
- 两个 $n$ 阶复对称矩阵在 $\mathbb{C}$ 上合同，当且仅当它们的秩相等。

### 3.2 实二次型的规范形与惯性定理

对实二次型 $f(x_1, \dots, x_n) = X^T A X$，经实非退化线性替换 $X = CY$（$C \in \mathbb{R}^{n \times n},\ |C| \neq 0$）化为标准形后，重排变元使正系数项排在前面、负系数项排在后面，可写为

$$
f(x_1, \dots, x_n) = d_1 y_1^2 + \dots + d_p y_p^2 - d_{p+1} y_{p+1}^2 - \dots - d_r y_r^2,
\tag{10.6}
$$

其中 $d_i > 0$（$i = 1, \dots, r$），$0 \leqslant p \leqslant r$。

!!! theorem math-env numbered "定理 10.3（惯性定理 / Sylvester's Law of Inertia）"
    实二次型经实非退化线性替换化为标准形 (10.6) 时，其中正项的个数 $p$（以及负项的个数 $r - p$）与所选实非退化线性替换无关。

*证明*：设 $f$ 经另一实非退化线性替换 $X = DZ$ 化为

$$
f(x_1, \dots, x_n) = l_1 z_1^2 + \dots + l_q z_q^2 - l_{q+1} z_{q+1}^2 - \dots - l_r z_r^2,
$$

其中 $l_i > 0$（$i = 1, \dots, r$），$0 \leqslant q \leqslant r$。由 $Y = C^{-1}DZ$，将 $Y$ 的分量写为 $y_i = \sum_{j=1}^n b_{ij} z_j$（$i = 1, \dots, n$），则有恒等式

$$
d_1 y_1^2 + \dots + d_p y_p^2 - d_{p+1} y_{p+1}^2 - \dots - d_r y_r^2 = l_1 z_1^2 + \dots + l_q z_q^2 - l_{q+1} z_{q+1}^2 - \dots - l_r z_r^2.
\tag{10.7}
$$

若 $p < q$，考虑关于 $z_1, \dots, z_n$ 的齐次线性方程组

$$
\begin{cases}
b_{11}z_1 + b_{12}z_2 + \dots + b_{1n}z_n = 0, \\
\qquad\qquad\qquad \vdots \\
b_{p1}z_1 + b_{p2}z_2 + \dots + b_{pn}z_n = 0, \\
z_{q+1} = 0,\ \dots,\ z_n = 0.
\end{cases}
$$

该方程组共有 $p + (n - q) = n - (q - p) < n$ 个方程，因此必有非零实解 $Z_0 = (z_1^0, \dots, z_q^0, 0, \dots, 0)^T$，其中 $z_1^0, \dots, z_q^0$ 不全为零。对应的 $Y_0 = C^{-1}D Z_0$ 满足前 $p$ 个分量 $y_1^0 = \dots = y_p^0 = 0$。将 $Y_0, Z_0$ 代入 (10.7)：

- 左端 $= -d_{p+1}(y_{p+1}^0)^2 - \dots - d_r(y_r^0)^2 \leqslant 0$；
- 右端 $= l_1(z_1^0)^2 + \dots + l_q(z_q^0)^2 > 0$。

产生矛盾，故 $p \geqslant q$。同理可得 $q \geqslant p$，从而 $p = q$。$\square$

在 (10.6) 中，称 $p$ 为实二次型（及其实对称矩阵 $A$）的**正惯性指数（positive index of inertia）**，$r - p$ 为**负惯性指数（negative index of inertia）**，$2p - r$ 为**符号差（signature）**。

再对 (10.6) 作实非退化线性替换 $y_i = \dfrac{1}{\sqrt{d_i}} z_i$（$1 \leqslant i \leqslant r$），$y_i = z_i$（$r + 1 \leqslant i \leqslant n$），即得实二次型的**规范形**：

$$
f(x_1, \dots, x_n) = z_1^2 + \dots + z_p^2 - z_{p+1}^2 - \dots - z_r^2.
\tag{10.8}
$$

由惯性定理，不计变元次序，实二次型的规范形由 $(r, p)$（或正、负惯性指数）唯一确定。用矩阵语言表述：

- 任意秩为 $r$、正惯性指数为 $p$ 的 $n$ 阶实对称矩阵都与 $\operatorname{diag}(E_p, -E_{r-p}, O_{n-r})$ 在 $\mathbb{R}$ 上合同。
- 两个 $n$ 阶实对称矩阵在 $\mathbb{R}$ 上合同，当且仅当它们有相同的秩与正惯性指数（等价地，相同的正、负惯性指数）。

!!! example math-env numbered "例 10.3（求复规范形与实规范形）"
    求例 10.1 中二次型的复规范形与实规范形。

    *解*：例 10.1 已求得标准形 $f = y_1^2 - 2y_2^2 + \frac{1}{2}y_3^2$，其秩 $r = 3$，正惯性指数 $p = 2$，负惯性指数 $r - p = 1$。

    - **复规范形**：令 $z_1 = y_1,\ z_2 = \sqrt{2}\,\mathrm{i}\,y_2,\ z_3 = \frac{\sqrt{2}}{2}y_3,\ z_4 = y_4$，得 $f = z_1^2 + z_2^2 + z_3^2$。
    - **实规范形**：令 $w_1 = y_1,\ w_2 = \frac{\sqrt{2}}{2}y_3,\ w_3 = \sqrt{2}\,y_2,\ w_4 = y_4$，得 $f = w_1^2 + w_2^2 - w_3^2$。

---

## 4. 实二次型的正交替换

一般的非退化线性替换虽然能把实二次型化为标准形，但在欧氏空间中会改变向量的长度与夹角，导致二次曲面（线）发生拉伸或剪切变形。要在**保持几何形状不变**的前提下化简方程，必须使用**正交替换**。

### 4.1 主轴定理与正交标准化

若 $U$ 为 $n$ 阶正交矩阵（$U^T U = E$），则称 $X = UY$ 为**正交（线性）替换（orthogonal substitution）**。此时 $U^T = U^{-1}$，矩阵 $U^T A U = U^{-1} A U$ 既与 $A$ 合同又与 $A$ 相似。

由实对称矩阵的正交对角化定理（实对称矩阵的特征值全为实数，且必存在正交矩阵 $U$ 使 $U^T A U$ 为对角阵），直接得到实二次型的正交标准化定理，在几何上称为**主轴定理（principal axis theorem）**。

!!! theorem math-env numbered "定理 10.4（实二次型的正交标准化）"
    任意 $n$ 元实二次型 $f(x_1, \dots, x_n) = X^T A X$ 都存在正交替换 $X = UY$，使其化为标准形

    $$
    f(x_1, \dots, x_n) = \lambda_1 y_1^2 + \lambda_2 y_2^2 + \dots + \lambda_n y_n^2,
    $$

    其中 $\lambda_1, \lambda_2, \dots, \lambda_n$ 是实对称矩阵 $A$ 的全部 $n$ 个特征值（按代数重数计）。

**正交替换化实二次型为标准形的步骤**：

1. 写出二次型对应的实对称矩阵 $A$。
2. 解特征方程 $|\lambda E - A| = 0$，求出 $A$ 的全部特征值 $\lambda_1, \dots, \lambda_n$。
3. 对每个互异特征值 $\lambda_i$，求齐次线性方程组 $(\lambda_i E - A)X = 0$ 的基础解系。
4. 对重特征值对应的基础解系作 Schmidt 正交化，再将所有特征向量单位化，得到 $n$ 个两两正交的单位特征向量 $u_1, \dots, u_n$（不同特征值对应的特征向量已自动正交）。
5. 令 $U = (u_1, u_2, \dots, u_n)$，则 $U$ 为正交阵；作正交替换 $X = UY$，即得标准形 $\lambda_1 y_1^2 + \dots + \lambda_n y_n^2$。

### 4.2 正交替换的几何意义

设 $\mathbb{R}^n$ 中标准正交基 $(e_1, \dots, e_n)$ 构成坐标系 $O_1$，经正交矩阵 $U$ 变为另一组标准正交基 $(\beta_1, \dots, \beta_n) = (e_1, \dots, e_n)U$，构成坐标系 $O_2$。任一向量 $\alpha \in \mathbb{R}^n$ 在 $O_1, O_2$ 下的坐标分别为 $X_\alpha, Y_\alpha$，满足 $X_\alpha = U Y_\alpha$。

!!! proposition math-env numbered "命题 10.2（正交替换保持内积）"
    对任意 $\alpha, \gamma \in \mathbb{R}^n$，在坐标系 $O_1$ 与 $O_2$ 下按坐标计算的内积相等：

    $$
    (\alpha, \gamma)_{O_1} = X_\alpha^T X_\gamma = (U Y_\alpha)^T (U Y_\gamma) = Y_\alpha^T (U^T U) Y_\gamma = Y_\alpha^T Y_\gamma = (\alpha, \gamma)_{O_2}.
    $$

由于内积不变，向量的长度与两向量间的夹角均保持不变，从而空间的几何体在正交替换下保持原有形状。

!!! example math-env numbered "例 10.4（用正交替换化三元实二次型为标准形）"
    用正交替换化实二次型 $f(x_1, x_2, x_3) = -2x_1 x_2 + 2x_1 x_3 + 2x_2 x_3$ 为标准形，并写出所用的正交替换。

    *解*：二次型的矩阵为

    $$
    A = \begin{pmatrix}
    0 & -1 & 1 \\
    -1 & 0 & 1 \\
    1 & 1 & 0
    \end{pmatrix}.
    $$

    计算特征多项式：

    $$
    |\lambda E - A| = \begin{vmatrix}
    \lambda & 1 & -1 \\
    1 & \lambda & -1 \\
    -1 & -1 & \lambda
    \end{vmatrix} = \lambda^3 - 3\lambda + 2 = (\lambda + 2)(\lambda - 1)^2,
    $$

    得特征值 $\lambda_1 = -2,\ \lambda_2 = \lambda_3 = 1$。

    - 对 $\lambda_1 = -2$，解 $(-2E - A)X = 0$ 得基础解系 $(1, 1, -1)^T$，单位化得 $u_1 = \frac{1}{\sqrt{3}}(1, 1, -1)^T$。
    - 对 $\lambda_2 = \lambda_3 = 1$，解 $(E - A)X = 0$ 即 $x_1 + x_2 - x_3 = 0$，取两个正交的解 $(1, -1, 0)^T$ 与 $(1, 1, 2)^T$，单位化得 $u_2 = \frac{1}{\sqrt{2}}(1, -1, 0)^T$，$u_3 = \frac{1}{\sqrt{6}}(1, 1, 2)^T$。

    构成正交矩阵

    $$
    U = \begin{pmatrix}
    \frac{1}{\sqrt{3}} & \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{6}} \\
    \frac{1}{\sqrt{3}} & -\frac{1}{\sqrt{2}} & \frac{1}{\sqrt{6}} \\
    -\frac{1}{\sqrt{3}} & 0 & \frac{2}{\sqrt{6}}
    \end{pmatrix}.
    $$

    作正交替换 $X = UY$，原二次型化为标准形 $f = -2y_1^2 + y_2^2 + y_3^2$。

!!! example math-env numbered "例 10.5（正交替换识别二次曲线）"
    判别平面二次曲线 $2x^2 + 2xy + 2y^2 = 3$ 的形状并求其标准方程。

    *解*：左端二次型的矩阵为 $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$，特征多项式为 $(\lambda - 2)^2 - 1 = (\lambda - 1)(\lambda - 3)$，特征值为 $\lambda_1 = 1,\ \lambda_2 = 3$。对应的单位特征向量分别为 $u_1 = \frac{1}{\sqrt{2}}(1, -1)^T$ 与 $u_2 = \frac{1}{\sqrt{2}}(1, 1)^T$。令正交矩阵 $U = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 & 1 \\ -1 & 1 \end{pmatrix}$（注意 $|U| = 1$，对应坐标轴顺时针旋转 $\frac{\pi}{4}$），作正交替换 $\begin{pmatrix} x \\ y \end{pmatrix} = U \begin{pmatrix} x' \\ y' \end{pmatrix}$，原方程化为

    $$
    x'^2 + 3y'^2 = 3 \quad \Longleftrightarrow \quad \frac{x'^2}{3} + y'^2 = 1,
    $$

    这是一个长半轴为 $\sqrt{3}$、短半轴为 $1$ 的椭圆。

---

## 5. 实二次型的正定性

### 5.1 定性分类与顺序主子式

!!! definition math-env numbered "定义 10.3（实二次型的定性分类）"
    设 $A$ 为 $n$ 阶实对称矩阵，实二次型 $f(X) = X^T A X$。按 $f(X)$ 在所有非零实向量 $X \in \mathbb{R}^n \setminus \{0\}$ 上的取值符号，将 $f$（及矩阵 $A$）分为五类：

    | 名称 | 英文术语 | 定义条件（$\forall X \in \mathbb{R}^n \setminus \{0\}$） | 惯性指数刻画 | 特征值刻画 |
    |------|----------|------------------------------------------------------------|--------------|------------|
    | 正定 | positive definite | $X^T A X > 0$ | $p = n$ | 全为正数 |
    | 半正定 | positive semidefinite | $X^T A X \geqslant 0$ | $p = r$（负惯性指数为 $0$） | 全非负 |
    | 负定 | negative definite | $X^T A X < 0$ | $r - p = n$（$p = 0, r = n$） | 全为负数 |
    | 半负定 | negative semidefinite | $X^T A X \leqslant 0$ | $p = 0$ | 全非正 |
    | 不定 | indefinite | 既非半正定也非半负定 | $p > 0$ 且 $r - p > 0$ | 既有正也有负 |

对于 $n$ 阶方阵 $A$，任取 $1 \leqslant k \leqslant n$，取 $A$ 的前 $k$ 行与前 $k$ 列构成的 $k$ 阶子矩阵 $A_k$，称为 $A$ 的 **$k$ 阶顺序主子块（leading principal submatrix）**，其行列式 $|A_k|$ 称为 $A$ 的 **$k$ 阶顺序主子式（leading principal minor）**。

### 5.2 正定性与半正定性的等价刻画

!!! theorem math-env numbered "定理 10.5（正定矩阵的等价条件与 Sylvester 判别法）"
    设 $A$ 为 $n$ 阶实对称矩阵，则以下六个命题等价：

    1. 实二次型 $f(X) = X^T A X$（或矩阵 $A$）正定；
    2. $f(X)$ 的正惯性指数 $p = n$；
    3. $A$ 的所有特征值均严格大于 $0$；
    4. $A$ 与单位矩阵 $E_n$ 在 $\mathbb{R}$ 上合同；
    5. 存在 $n$ 阶实可逆矩阵 $B$，使得 $A = B^T B$；
    6. **Sylvester 判别法（Sylvester's criterion）**：$A$ 的所有顺序主子式均大于 $0$，即 $|A_k| > 0$（$k = 1, 2, \dots, n$）。

*证明要点*：

- $(1) \Rightarrow (2)$：若在某非退化替换 $X = CY$ 下 $f$ 化为规范形 $y_1^2 + \dots + y_p^2 - y_{p+1}^2 - \dots - y_r^2$ 且 $p < n$，取 $Y_0 = e_n$，则 $X_0 = CY_0 \neq 0$ 而 $f(X_0) \leqslant 0$，与正定矛盾。
- $(2) \Rightarrow (3)$：作正交替换得 $f = \sum_{i=1}^n \lambda_i y_i^2$，由惯性定理正系数个数为 $n$，故 $\lambda_i > 0$（$i = 1, \dots, n$）。
- $(3) \Rightarrow (4)$：取正交阵 $D$ 使 $D^T A D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$，再令 $Q = \operatorname{diag}(\lambda_1^{-1/2}, \dots, \lambda_n^{-1/2})$，则 $(DQ)^T A (DQ) = E_n$。
- $(4) \Rightarrow (5)$：若 $P^T A P = E_n$，取 $B = P^{-1}$，则 $A = B^T B$。
- $(5) \Rightarrow (1)$：对任意 $X \neq 0$，因 $B$ 可逆故 $BX \neq 0$，于是 $X^T A X = (BX)^T(BX) = \|BX\|^2 > 0$。
- $(1) \Rightarrow (6)$：对任一 $1 \leqslant k \leqslant n$ 及非零 $X_k \in \mathbb{R}^k$，取 $X = \begin{pmatrix} X_k \\ 0 \end{pmatrix} \in \mathbb{R}^n \setminus \{0\}$，则 $X_k^T A_k X_k = X^T A X > 0$，说明 $A_k$ 也是正定阵。由 $(1) \Rightarrow (3)$ 知 $A_k$ 的特征值全正，故 $|A_k| > 0$。
- $(6) \Rightarrow (4)$：对阶数 $n$ 施数学归纳法。$n = 1$ 时 $a_{11} > 0$ 显然成立。假设对 $n - 1$ 阶成立，将 $A$ 分块为

    $$
    A = \begin{pmatrix} A_{n-1} & b \\ b^T & a_{nn} \end{pmatrix}, \qquad b \in \mathbb{R}^{n-1}.
    $$

    $A_{n-1}$ 的各阶顺序主子式均大于 $0$，由归纳假设存在可逆阵 $P_1$ 使 $P_1^T A_{n-1} P_1 = E_{n-1}$。构造可逆分块矩阵

    $$
    P_2 = \begin{pmatrix} P_1 & 0 \\ 0 & 1 \end{pmatrix}, \qquad
    P_3 = \begin{pmatrix} E_{n-1} & -P_1^T b \\ 0 & 1 \end{pmatrix},
    $$

    直接分块相乘可得

    $$
    P_3^T P_2^T A P_2 P_3 = \begin{pmatrix} E_{n-1} & 0 \\ 0 & a_{nn} - b^T P_1 P_1^T b \end{pmatrix}.
    $$

    两边取行列式，因 $|A| > 0$ 且 $|P_2|, |P_3| \neq 0$，有

    $$
    c := a_{nn} - b^T P_1 P_1^T b = |A|\,|P_2|^2 |P_3|^2 > 0.
    $$

    再令 $P = P_2 P_3 \operatorname{diag}(E_{n-1}, c^{-1/2})$，即得 $P^T A P = E_n$。$\square$

将定理 10.5 应用于 $-A$，立刻得到负定性的判别准则。

!!! corollary math-env numbered "推论 10.1（负定矩阵的顺序主子式判别法）"
    $n$ 阶实对称矩阵 $A$ 负定，当且仅当其奇数阶顺序主子式为负、偶数阶顺序主子式为正，即

    $$
    (-1)^k |A_k| > 0 \qquad (k = 1, 2, \dots, n).
    $$

!!! theorem math-env numbered "定理 10.6（半正定矩阵的等价条件）"
    设 $A$ 为 $n$ 阶实对称矩阵，$r = \operatorname{rank}(A)$，则以下五个命题等价：

    1. 实二次型 $f(X) = X^T A X$（或矩阵 $A$）半正定；
    2. $f(X)$ 的负惯性指数为 $0$（即正惯性指数 $p = r$）；
    3. $A$ 的所有特征值均非负；
    4. $A$ 与 $\operatorname{diag}(E_r, O_{n-r})$ 在 $\mathbb{R}$ 上合同；
    5. 存在 $n$ 阶实矩阵 $B$（不必可逆），使得 $A = B^T B$。

!!! remark math-env unnumbered "注（半正定与顺序主子式的陷阱）"
    各阶顺序主子式 $|A_k| \geqslant 0$ 是 $A$ 半正定的**必要条件**，但**不是充分条件**。例如 $A = \begin{pmatrix} 0 & 0 \\ 0 & -1 \end{pmatrix}$ 满足 $|A_1| = 0 \geqslant 0,\ |A_2| = 0 \geqslant 0$，却是半负定的。实对称矩阵 $A$ 半正定的充要条件是 $A$ 的**所有主子式**（不仅是顺序主子式）均非负。

!!! example math-env numbered "例 10.6（用 Sylvester 判别法判别正定性）"
    判断实对称矩阵 $A = \begin{pmatrix} 3 & 0 & 3 \\ 0 & 1 & -2 \\ 3 & -2 & 8 \end{pmatrix}$ 是否正定。

    *解*：依次计算顺序主子式：

    $$
    |A_1| = 3 > 0, \qquad
    |A_2| = \begin{vmatrix} 3 & 0 \\ 0 & 1 \end{vmatrix} = 3 > 0, \qquad
    |A_3| = |A| = 3(8 - 4) + 3(0 - 3) = 3 > 0.
    $$

    所有顺序主子式均为正，由定理 10.5 可知 $A$ 是正定矩阵。

---

## 6. 坐标变换

为了将一般二次曲面方程（含交叉项与一次项）通过刚体运动化为标准方程，需要先建立欧氏空间 $\mathbb{R}^3$ 中的直角坐标变换公式。

### 6.1 空间直角坐标变换与平面直角坐标变换

设 $\mathbb{R}^3$ 中有两个空间直角坐标系 $I = \{O;\, e_1, e_2, e_3\}$ 与 $I^* = \{O^*;\, e_1^*, e_2^*, e_3^*\}$，其中新原点 $O^*$ 在原坐标系 $I$ 中的坐标为 $(x_0, y_0, z_0)$，新基向量由过渡矩阵 $C = (c_{ij})_{3 \times 3}$ 表示：

$$
\overrightarrow{OO^*} = (e_1, e_2, e_3) \begin{pmatrix} x_0 \\ y_0 \\ z_0 \end{pmatrix}, \qquad
(e_1^*, e_2^*, e_3^*) = (e_1, e_2, e_3) C.
$$

因为两组基均为标准正交基，由 $e_i^* \cdot e_j^* = \delta_{ij}$ 可得 $C^T C = E_3$，即过渡矩阵 $C$ 必为 $3$ 阶**正交矩阵**。其第 $j$ 列 $(c_{1j}, c_{2j}, c_{3j})^T$ 正是单位向量 $e_j^*$ 在原坐标系 $I$ 中的方向余弦（$c_{ij} = e_i \cdot e_j^*$）。

对空间任意一点 $M$，设其在 $I$ 中的坐标为 $(x, y, z)$，在 $I^*$ 中的坐标为 $(x^*, y^*, z^*)$。由向量等式 $\overrightarrow{OM} = \overrightarrow{OO^*} + \overrightarrow{O^*M}$ 及同一基下坐标的唯一性，得到从 $I$ 到 $I^*$ 的**空间直角坐标点变换公式**：

$$
\begin{pmatrix} x \\ y \\ z \end{pmatrix} = C \begin{pmatrix} x^* \\ y^* \\ z^* \end{pmatrix} + \begin{pmatrix} x_0 \\ y_0 \\ z_0 \end{pmatrix},
\tag{10.9}
$$

展开即为

$$
\begin{cases}
x = c_{11}x^* + c_{12}y^* + c_{13}z^* + x_0, \\
y = c_{21}x^* + c_{22}y^* + c_{23}z^* + y_0, \\
z = c_{31}x^* + c_{32}y^* + c_{33}z^* + z_0.
\end{cases}
$$

反过来，因为 $C^{-1} = C^T$，从 $I^*$ 到 $I$ 的逆变换公式为 $\begin{pmatrix} x^* \\ y^* \\ z^* \end{pmatrix} = C^T \begin{pmatrix} x - x_0 \\ y - y_0 \\ z - z_0 \end{pmatrix}$。

常见特例如下：

| 变换类型 | 条件 | 坐标变换公式 | 说明 |
|----------|------|--------------|------|
| 空间坐标轴平移 | $C = E_3$ | $x = x^* + x_0,\ y = y^* + y_0,\ z = z^* + z_0$ | 仅移动原点，坐标轴方向不变 |
| 空间坐标轴旋转 | $O^* = O$（$x_0 = y_0 = z_0 = 0$） | $X = CX^*$（$C^T C = E_3$） | $\det C = 1$ 时保持右手系定向 |
| 平面坐标轴平移 | $z_0 = 0,\ e_3^* = e_3,\ C = E_2$ | $x = x^* + x_0,\ y = y^* + y_0$ | 限制在 $Oxy$ 平面上 |
| 平面坐标轴旋转 | $O^* = O,\ e_3^* = e_3,\ \det C = 1$ | $x = x^*\cos\theta - y^*\sin\theta,\ y = x^*\sin\theta + y^*\cos\theta$ | 新坐标轴由原轴逆时针旋转 $\theta$ 角得到 |

在平面情形下，二阶正交矩阵 $C$ 仅有两类：$|C| = 1$ 时 $C = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$（右手系旋转）；$|C| = -1$ 时 $C = \begin{pmatrix} \cos\theta & \sin\theta \\ \sin\theta & -\cos\theta \end{pmatrix}$（左手系，含一次反射）。

### 6.2 欧拉角

三维正交矩阵 $C$ 虽有 $9$ 个元素，但受正交条件 $C^T C = E_3$ 的 $6$ 个独立约束，实际上只有 **$3$ 个独立自由度**。欧拉（Euler）指出，空间中任意保持原点的右手系旋转都可以分解为连续三次绕坐标轴的平面旋转，对应的三个旋转角 $\theta, \varphi, \psi$ 称为**欧拉角（Euler angles）**。

设右手系 $I = \{O;\, e_1, e_2, e_3\}$ 与 $I^* = \{O;\, e_1^*, e_2^*, e_3^*\}$ 满足 $Oz$ 与 $Oz^*$ 不重合。记 $Oxy$ 平面与 $Ox^*y^*$ 平面的交线为 $l$（节线），选定 $l$ 的正向为 $O\xi$ 轴，使 $(O\xi, Oz, Oz^*)$ 构成右手系。分三步旋转：

1. **绕 $Oz$ 轴逆时针旋转 $\theta$ 角**：将 $Ox$ 轴转到 $O\xi$ 轴，$Oy$ 轴转到 $O\eta$ 轴，$Oz$ 轴不动（记 $O\zeta = Oz$），过渡矩阵为

    $$
    R_z(\theta) = \begin{pmatrix} \cos\theta & -\sin\theta & 0 \\ \sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{pmatrix}.
    $$

2. **绕 $O\xi$ 轴逆时针旋转 $\varphi$ 角**：$O\xi$ 轴不动（记 $O\xi' = O\xi$），将 $O\zeta$ 轴转到 $Oz^*$ 轴（记 $O\zeta' = Oz^*$），$O\eta$ 轴转到 $O\eta'$ 轴，过渡矩阵为

    $$
    R_x(\varphi) = \begin{pmatrix} 1 & 0 & 0 \\ 0 & \cos\varphi & -\sin\varphi \\ 0 & \sin\varphi & \cos\varphi \end{pmatrix}.
    $$

3. **绕 $Oz^*$ 轴逆时针旋转 $\psi$ 角**：$Oz^*$ 轴不动，将 $O\xi'$ 轴转到 $Ox^*$ 轴，$O\eta'$ 轴转到 $Oy^*$ 轴，过渡矩阵为

    $$
    R_z(\psi) = \begin{pmatrix} \cos\psi & -\sin\psi & 0 \\ \sin\psi & \cos\psi & 0 \\ 0 & 0 & 1 \end{pmatrix}.
    $$

将三步合成，总过渡矩阵为 $C = R_z(\theta) R_x(\varphi) R_z(\psi)$，展开得到用欧拉角表示的空间旋转点坐标变换公式：

$$
\begin{cases}
x = (\cos\psi\cos\theta - \sin\psi\cos\varphi\sin\theta)x^* - (\sin\psi\cos\theta + \cos\psi\cos\varphi\sin\theta)y^* + \sin\varphi\sin\theta\,z^*, \\
y = (\cos\psi\sin\theta + \sin\psi\cos\varphi\cos\theta)x^* + (-\sin\psi\sin\theta + \cos\psi\cos\varphi\cos\theta)y^* - \sin\varphi\cos\theta\,z^*, \\
z = \sin\psi\sin\varphi\,x^* + \cos\psi\sin\varphi\,y^* + \cos\varphi\,z^*.
\end{cases}
\tag{10.10}
$$

!!! example math-env numbered "例 10.7（由坐标平面求空间直角坐标变换）"
    设 $I = \{O;\, e_1, e_2, e_3\}$ 与 $I^* = \{O^*;\, e_1^*, e_2^*, e_3^*\}$ 为两个右手直角坐标系，已知 $I^*$ 的三张坐标平面在 $I$ 中的方程为

    $$
    O^*y^*z^*:\ x - y + z + 1 = 0, \qquad
    O^*x^*z^*:\ x + 2y + z - 5 = 0, \qquad
    O^*x^*y^*:\ x - z - 1 = 0.
    $$

    求：(1) 从 $I$ 到 $I^*$ 的点坐标变换公式；(2) $I$ 中平面 $2x + 3y + z + 5 = 0$ 在 $I^*$ 中的方程；(3) $I^*$ 中平面 $2x^* + \sqrt{2}\,y^* = 0$ 在 $I$ 中的方程。

    *解*：(1) 三张坐标平面的法向量依次为 $n_1 = (1, -1, 1)^T,\ n_2 = (1, 2, 1)^T,\ n_3 = (1, 0, -1)^T$，易验两两正交。单位化并使 $(e_1^*, e_2^*, e_3^*)$ 成右手系（注意 $n_1 \times n_2 = (-3, 0, 3)^T = -3n_3$，故 $e_3^*$ 取 $-n_3$ 方向）：

    $$
    e_1^* = \frac{1}{\sqrt{3}}(1, -1, 1)^T, \qquad
    e_2^* = \frac{1}{\sqrt{6}}(1, 2, 1)^T, \qquad
    e_3^* = \frac{1}{\sqrt{2}}(-1, 0, 1)^T.
    $$

    联立三张平面方程解得新原点 $O^*$ 在 $I$ 中的坐标为 $(1, 2, 0)$。于是从 $I$ 到 $I^*$ 的点坐标变换公式为

    $$
    \begin{cases}
    x = \dfrac{1}{\sqrt{3}}x^* + \dfrac{1}{\sqrt{6}}y^* - \dfrac{1}{\sqrt{2}}z^* + 1, \\[6pt]
    y = -\dfrac{1}{\sqrt{3}}x^* + \dfrac{2}{\sqrt{6}}y^* + 2, \\[6pt]
    z = \dfrac{1}{\sqrt{3}}x^* + \dfrac{1}{\sqrt{6}}y^* + \dfrac{1}{\sqrt{2}}z^*.
    \end{cases}
    $$

    (2) 将上述公式代入 $2x + 3y + z + 5 = 0$，得 $\frac{9}{\sqrt{6}}y^* - \frac{1}{\sqrt{2}}z^* + 13 = 0$，两端同乘 $\sqrt{2}$ 化简为 $3\sqrt{3}\,y^* - z^* + 13\sqrt{2} = 0$。

    (3) 由逆变换公式 $X^* = C^T(X - X_0)$，得

    $$
    x^* = \frac{1}{\sqrt{3}}(x - y + z + 1), \qquad
    y^* = \frac{1}{\sqrt{6}}(x + 2y + z - 5), \qquad
    z^* = \frac{1}{\sqrt{2}}(-x + z + 1).
    $$

    代入 $2x^* + \sqrt{2}\,y^* = 0$，化简得 $x + z = 1$。

---

## 7. 二次曲面的分类

在 [第9章](09-quadric-surfaces.md) 中我们从标准方程出发研究了常见二次曲面的几何形状。本节将二次型理论与空间直角坐标变换结合起来，完成三维空间一般二次曲面方程的化简与完全分类。

### 7.1 一般二次曲面方程的化简思路

空间直角坐标系 $I = \{O;\, e_1, e_2, e_3\}$ 中，一般三元二次方程

$$
F(x, y, z) = a_{11}x^2 + 2a_{12}xy + a_{22}y^2 + 2a_{13}xz + 2a_{23}yz + a_{33}z^2 + 2a_{14}x + 2a_{24}y + 2a_{34}z + a_{44} = 0
\tag{10.11}
$$

（其中 $a_{11}, a_{12}, a_{22}, a_{13}, a_{23}, a_{33}$ 不全为零）所表示的曲面称为**二次曲面（quadric surface）**。记其二次齐次部分的实对称矩阵与增广对称矩阵分别为

$$
A = \begin{pmatrix}
a_{11} & a_{12} & a_{13} \\
a_{12} & a_{22} & a_{23} \\
a_{13} & a_{23} & a_{33}
\end{pmatrix}, \qquad
\widetilde{A} = \begin{pmatrix}
a_{11} & a_{12} & a_{13} & a_{14} \\
a_{12} & a_{22} & a_{23} & a_{24} \\
a_{13} & a_{23} & a_{33} & a_{34} \\
a_{14} & a_{24} & a_{34} & a_{44}
\end{pmatrix}.
$$

化简方程 (10.11) 分两步进行：

1. **旋转消去交叉项**：由定理 10.4，存在 $3$ 阶正交矩阵 $C$ 使得 $C^T A C = \operatorname{diag}(\lambda_1, \lambda_2, \lambda_3)$，其中 $\lambda_1, \lambda_2, \lambda_3$ 为 $A$ 的三个实特征值（至少一个非零）。作坐标轴旋转 $Y = CY^*$（$Y = (x, y, z)^T$），方程 (10.11) 化为

    $$
    \lambda_1 x^{*2} + \lambda_2 y^{*2} + \lambda_3 z^{*2} + 2a_{14}^* x^* + 2a_{24}^* y^* + 2a_{34}^* z^* + a_{44}^* = 0.
    \tag{10.12}
    $$

2. **平移配方消去一次项与多余常数项**：对 (10.12) 中 $\lambda_i \neq 0$ 的变量作配方平移，对 $\lambda_i = 0$ 的变量利用线性项（若非零）作平移或面内旋转，即可化为标准方程。

### 7.2 二次曲面的不变量与半不变量

为了不经坐标变换就能直接判别曲面类型并写出标准方程，引进以下六个由方程 (10.11) 的系数构造的代数表达式：

$$
\begin{aligned}
I_1 &= a_{11} + a_{22} + a_{33} = \operatorname{tr}(A), \\
I_2 &= \begin{vmatrix} a_{11} & a_{12} \\ a_{12} & a_{22} \end{vmatrix} + \begin{vmatrix} a_{11} & a_{13} \\ a_{13} & a_{33} \end{vmatrix} + \begin{vmatrix} a_{22} & a_{23} \\ a_{23} & a_{33} \end{vmatrix}, \\
I_3 &= |A| = \begin{vmatrix} a_{11} & a_{12} & a_{13} \\ a_{12} & a_{22} & a_{23} \\ a_{13} & a_{23} & a_{33} \end{vmatrix}, \qquad
I_4 = |\widetilde{A}| = \begin{vmatrix}
a_{11} & a_{12} & a_{13} & a_{14} \\
a_{12} & a_{22} & a_{23} & a_{24} \\
a_{13} & a_{23} & a_{33} & a_{34} \\
a_{14} & a_{24} & a_{34} & a_{44}
\end{vmatrix}, \\
K_1 &= \begin{vmatrix} a_{11} & a_{14} \\ a_{14} & a_{44} \end{vmatrix} + \begin{vmatrix} a_{22} & a_{24} \\ a_{24} & a_{44} \end{vmatrix} + \begin{vmatrix} a_{33} & a_{34} \\ a_{34} & a_{44} \end{vmatrix}, \\
K_2 &= \begin{vmatrix} a_{11} & a_{12} & a_{14} \\ a_{12} & a_{22} & a_{24} \\ a_{14} & a_{24} & a_{44} \end{vmatrix} + \begin{vmatrix} a_{11} & a_{13} & a_{14} \\ a_{13} & a_{33} & a_{34} \\ a_{14} & a_{34} & a_{44} \end{vmatrix} + \begin{vmatrix} a_{22} & a_{23} & a_{24} \\ a_{23} & a_{33} & a_{34} \\ a_{24} & a_{34} & a_{44} \end{vmatrix}.
\end{aligned}
$$

展开 $A$ 的特征多项式 $|A - \lambda E| = -\lambda^3 + I_1 \lambda^2 - I_2 \lambda + I_3$，由 Vieta 定理有

$$
I_1 = \lambda_1 + \lambda_2 + \lambda_3, \qquad
I_2 = \lambda_1 \lambda_2 + \lambda_1 \lambda_3 + \lambda_2 \lambda_3, \qquad
I_3 = \lambda_1 \lambda_2 \lambda_3.
$$

!!! theorem math-env numbered "定理 10.7（不变量与半不变量定理）"
    1. $I_1, I_2, I_3, I_4$ 在空间直角坐标轴的旋转与平移下均保持不变，称为二次曲面的**不变量（invariants）**。
    2. $K_1, K_2$ 在坐标轴的旋转下保持不变，称为二次曲面的**半不变量（semi-invariants）**；而且：
        - 当 $I_3 = I_4 = 0$ 时，$K_2$ 在坐标轴的平移下也不变；
        - 当 $I_2 = I_3 = I_4 = K_2 = 0$ 时，$K_1$ 在坐标轴的平移下也不变。

### 7.3 五大类型与 17 种二次曲面分类表

按 $A$ 的非零特征值个数（即 $I_3, I_2$ 是否为零）以及 $I_4, K_2, K_1$ 的取值，方程 (10.12) 经平移（及必要时在零特征值平面内的旋转）可精确归为五大类型：

1. **第一类（$I_3 \neq 0$，三个特征值均非零）**：配方平移 $x' = x^* + \frac{a_{14}^*}{\lambda_1},\ y' = y^* + \frac{a_{24}^*}{\lambda_2},\ z' = z^* + \frac{a_{34}^*}{\lambda_3}$，利用不变量 $I_4 = I_3 c$，得标准方程

    $$
    \lambda_1 x'^2 + \lambda_2 y'^2 + \lambda_3 z'^2 + \frac{I_4}{I_3} = 0.
    \tag{10.13}
    $$

    按 $\lambda_1, \lambda_2, \lambda_3$ 与 $I_4/I_3$ 的符号组合，共分 $6$ 种曲面。

2. **第二类（$I_3 = 0,\ I_2 \neq 0,\ I_4 \neq 0$，恰有一个特征值为零）**：不妨设 $\lambda_3 = 0$，则 $\lambda_1\lambda_2 = I_2 \neq 0$，且 $I_4 = -I_2(a_{34}^*)^2 \neq 0$，故 $a_{34}^* = \pm\sqrt{-I_4/I_2} \neq 0$。配方并平移 $z^*$ 消去常数项，得标准方程

    $$
    \lambda_1 x'^2 + \lambda_2 y'^2 \pm 2\sqrt{-\frac{I_4}{I_2}}\,z' = 0.
    \tag{10.14}
    $$

    按 $\lambda_1, \lambda_2$ 同号或异号，共分 $2$ 种抛物面。

3. **第三类（$I_3 = 0,\ I_2 \neq 0,\ I_4 = 0$，恰有一个特征值为零且 $a_{34}^* = 0$）**：对 $x^*, y^*$ 配方平移，此时 $K_2$ 在平移下不变且 $K_2 = I_2 c$，得标准方程

    $$
    \lambda_1 x'^2 + \lambda_2 y'^2 + \frac{K_2}{I_2} = 0.
    \tag{10.15}
    $$

    按 $\lambda_1, \lambda_2$ 与 $K_2/I_2$ 的符号组合，共分 $5$ 种柱面及退化情形。

4. **第四类（$I_3 = 0,\ I_2 = 0,\ K_2 \neq 0$，有两个特征值为零）**：不妨设 $\lambda_2 = \lambda_3 = 0$，则 $I_1 = \lambda_1 \neq 0,\ I_4 = 0$，且 $K_2 = -I_1\bigl((a_{24}^*)^2 + (a_{34}^*)^2\bigr) \neq 0$。对 $x^*$ 配方并在 $y^*Oz^*$ 平面内旋转使两一次项合并为一项，再平移消去常数项，得标准方程

    $$
    \lambda_1 x'^2 \pm 2\sqrt{-\frac{K_2}{I_1}}\,y' = 0,
    \tag{10.16}
    $$

    表示抛物柱面（$1$ 种）。

5. **第五类（$I_3 = 0,\ I_2 = 0,\ K_2 = 0$，有两个特征值为零且 $a_{24}^* = a_{34}^* = 0$）**：此时 $I_1 = \lambda_1 \neq 0,\ I_4 = 0$，对 $x^*$ 配方平移并利用 $K_1 = I_1 c$，得标准方程

    $$
    \lambda_1 x'^2 + \frac{K_1}{I_1} = 0.
    \tag{10.17}
    $$

    按 $K_1/I_1$ 与 $\lambda_1$ 的符号关系，共分 $3$ 种平行或重合平面情形。

汇总上述五类，三维空间中全体二次曲面共有 $6 + 2 + 5 + 1 + 3 = 17$ 种标准类型：

| 类型 | 判定条件与不变量标准方程 | 标准方程（$a, b, c, p > 0$） | 曲面名称 |
|------|--------------------------|------------------------------|----------|
| 第一类 | $I_3 \neq 0$，$\lambda_1 x'^2 + \lambda_2 y'^2 + \lambda_3 z'^2 + \dfrac{I_4}{I_3} = 0$ | $\dfrac{x'^2}{a^2} + \dfrac{y'^2}{b^2} + \dfrac{z'^2}{c^2} = 1$ | 椭球面 |
| 第一类 | $I_3 \neq 0$ | $\dfrac{x'^2}{a^2} + \dfrac{y'^2}{b^2} + \dfrac{z'^2}{c^2} = -1$ | 虚椭球面 |
| 第一类 | $I_3 \neq 0$ | $\dfrac{x'^2}{a^2} + \dfrac{y'^2}{b^2} - \dfrac{z'^2}{c^2} = 1$ | 单叶双曲面 |
| 第一类 | $I_3 \neq 0$ | $\dfrac{x'^2}{a^2} + \dfrac{y'^2}{b^2} - \dfrac{z'^2}{c^2} = -1$ | 双叶双曲面 |
| 第一类 | $I_3 \neq 0,\ I_4 = 0$ | $\dfrac{x'^2}{a^2} + \dfrac{y'^2}{b^2} - \dfrac{z'^2}{c^2} = 0$ | 二次锥面 |
| 第一类 | $I_3 \neq 0,\ I_4 = 0$ | $\dfrac{x'^2}{a^2} + \dfrac{y'^2}{b^2} + \dfrac{z'^2}{c^2} = 0$ | 退化的一点（虚锥面） |
| 第二类 | $I_3 = 0,\ I_2 \neq 0,\ I_4 \neq 0$，$\lambda_1 x'^2 + \lambda_2 y'^2 \pm 2\sqrt{-\dfrac{I_4}{I_2}}\,z' = 0$ | $\dfrac{x'^2}{a^2} + \dfrac{y'^2}{b^2} = 2z'$ | 椭圆抛物面 |
| 第二类 | $I_3 = 0,\ I_2 \neq 0,\ I_4 \neq 0$ | $\dfrac{x'^2}{a^2} - \dfrac{y'^2}{b^2} = 2z'$ | 双曲抛物面 |
| 第三类 | $I_3 = 0,\ I_2 \neq 0,\ I_4 = 0$，$\lambda_1 x'^2 + \lambda_2 y'^2 + \dfrac{K_2}{I_2} = 0$ | $\dfrac{x'^2}{a^2} + \dfrac{y'^2}{b^2} = 1$ | 椭圆柱面 |
| 第三类 | $I_3 = 0,\ I_2 \neq 0,\ I_4 = 0$ | $\dfrac{x'^2}{a^2} + \dfrac{y'^2}{b^2} = -1$ | 虚椭圆柱面 |
| 第三类 | $I_3 = 0,\ I_2 \neq 0,\ I_4 = 0$ | $\dfrac{x'^2}{a^2} - \dfrac{y'^2}{b^2} = 1$ | 双曲柱面 |
| 第三类 | $I_3 = 0,\ I_2 \neq 0,\ I_4 = 0,\ K_2 = 0$ | $\dfrac{x'^2}{a^2} - \dfrac{y'^2}{b^2} = 0$ | 两张相交的平面 |
| 第三类 | $I_3 = 0,\ I_2 \neq 0,\ I_4 = 0,\ K_2 = 0$ | $\dfrac{x'^2}{a^2} + \dfrac{y'^2}{b^2} = 0$ | 退化为一条直线 |
| 第四类 | $I_3 = 0,\ I_2 = 0,\ K_2 \neq 0$，$\lambda_1 x'^2 \pm 2\sqrt{-\dfrac{K_2}{I_1}}\,y' = 0$ | $x'^2 = 2py'$ | 抛物柱面 |
| 第五类 | $I_3 = 0,\ I_2 = 0,\ K_2 = 0$，$\lambda_1 x'^2 + \dfrac{K_1}{I_1} = 0$ | $x'^2 - a^2 = 0$ | 一对平行平面 |
| 第五类 | $I_3 = 0,\ I_2 = 0,\ K_2 = 0$ | $x'^2 + a^2 = 0$ | 一对虚平行平面 |
| 第五类 | $I_3 = 0,\ I_2 = 0,\ K_2 = 0,\ K_1 = 0$ | $x'^2 = 0$ | 一对重合平面 |

### 7.4 典型例题

!!! example math-env numbered "例 10.8（正交变换加平移化简二次曲面方程）"
    化二次曲面方程

    $$
    3x^2 + 2y^2 + z^2 - 4xy - 4yz + 6x + 4y - 4z + 12 = 0
    $$

    为标准方程，指出曲面类型，并写出坐标变换公式。

    *解*：二次齐次部分的矩阵为

    $$
    A = \begin{pmatrix}
    3 & -2 & 0 \\
    -2 & 2 & -2 \\
    0 & -2 & 1
    \end{pmatrix}.
    $$

    特征多项式为 $|A - \lambda E| = -(\lambda - 5)(\lambda - 2)(\lambda + 1)$，得特征值 $\lambda_1 = 5,\ \lambda_2 = 2,\ \lambda_3 = -1$。分别求对应的特征向量并单位化：

    $$
    e_1^* = \frac{1}{3}(2, -2, 1)^T, \qquad
    e_2^* = \frac{1}{3}(2, 1, -2)^T, \qquad
    e_3^* = \frac{1}{3}(1, 2, 2)^T.
    $$

    作坐标轴旋转

    $$
    \begin{pmatrix} x \\ y \\ z \end{pmatrix} = \frac{1}{3} \begin{pmatrix}
    2 & 2 & 1 \\
    -2 & 1 & 2 \\
    1 & -2 & 2
    \end{pmatrix} \begin{pmatrix} x^* \\ y^* \\ z^* \end{pmatrix},
    $$

    代入原方程，一次项化为 $6x + 4y - 4z = 8y^* + 2z^*$，故原方程变为

    $$
    5x^{*2} + 2y^{*2} - z^{*2} + 8y^* + 2z^* + 12 = 0.
    $$

    配方得 $5x^{*2} + 2(y^* + 2)^2 - (z^* - 1)^2 + 5 = 0$。作坐标轴平移 $x' = x^*,\ y' = y^* + 2,\ z' = z^* - 1$，得标准方程

    $$
    5x'^2 + 2y'^2 - z'^2 + 5 = 0 \quad \Longleftrightarrow \quad x'^2 + \frac{2}{5}y'^2 - \frac{1}{5}z'^2 = -1,
    $$

    这是一个双叶双曲面。将旋转与平移合成，总坐标变换公式为

    $$
    \begin{cases}
    x = \dfrac{2}{3}x' + \dfrac{2}{3}y' + \dfrac{1}{3}z' - 1, \\[6pt]
    y = -\dfrac{2}{3}x' + \dfrac{1}{3}y' + \dfrac{2}{3}z', \\[6pt]
    z = \dfrac{1}{3}x' - \dfrac{2}{3}y' + \dfrac{2}{3}z' + 2.
    \end{cases}
    $$

!!! example math-env numbered "例 10.9（利用不变量直接判别曲面并写标准方程）"
    利用不变量与半不变量判定下列二次曲面的类型，并写出其标准方程：

    1. $2x^2 + 2y^2 - 4z^2 - 5xy - 2xz - 2yz - 2x - 2y + z = 0$；
    2. $4x^2 + y^2 + z^2 + 4xy + 2yz + 4xz - 24x + 32 = 0$。

    *解*：

    1. 写出矩阵 $A = \begin{pmatrix} 2 & -\frac{5}{2} & -1 \\ -\frac{5}{2} & 2 & -1 \\ -1 & -1 & -4 \end{pmatrix}$，直接计算不变量：

        $$
        I_1 = 0, \qquad
        I_2 = -\frac{81}{4}, \qquad
        I_3 = 0, \qquad
        I_4 = \begin{vmatrix}
        2 & -\frac{5}{2} & -1 & -1 \\
        -\frac{5}{2} & 2 & -1 & -1 \\
        -1 & -1 & -4 & \frac{1}{2} \\
        -1 & -1 & \frac{1}{2} & 0
        \end{vmatrix} = \frac{729}{16} \neq 0.
        $$

        属于第二类。由特征方程 $-\lambda^3 + \frac{81}{4}\lambda = 0$ 得特征值 $\lambda_1 = \frac{9}{2},\ \lambda_2 = -\frac{9}{2},\ \lambda_3 = 0$，又 $\sqrt{-I_4/I_2} = \frac{3}{2}$，故标准方程为

        $$
        \frac{9}{2}x'^2 - \frac{9}{2}y'^2 \pm 3z' = 0 \quad \Longleftrightarrow \quad 3(x'^2 - y'^2) = \pm 2z',
        $$

        表示双曲抛物面。

    2. 写出矩阵 $A = \begin{pmatrix} 4 & 2 & 2 \\ 2 & 1 & 1 \\ 2 & 1 & 1 \end{pmatrix}$，计算得 $I_1 = 6,\ I_2 = 0,\ I_3 = 0,\ I_4 = 0$，再算半不变量 $K_2$：

        $$
        K_2 = \begin{vmatrix} 4 & 2 & -12 \\ 2 & 1 & 0 \\ -12 & 0 & 32 \end{vmatrix}
        + \begin{vmatrix} 4 & 2 & -12 \\ 2 & 1 & 0 \\ -12 & 0 & 32 \end{vmatrix}
        + \begin{vmatrix} 1 & 1 & 0 \\ 1 & 1 & 0 \\ 0 & 0 & 32 \end{vmatrix}
        = -144 - 144 + 0 = -288 \neq 0.
        $$

        属于第四类。特征值为 $\lambda_1 = 6,\ \lambda_2 = \lambda_3 = 0$，且 $\sqrt{-K_2/I_1} = \sqrt{48} = 4\sqrt{3}$，故标准方程为

        $$
        6x'^2 \pm 8\sqrt{3}\,y' = 0 \quad \Longleftrightarrow \quad x'^2 = \pm \frac{4\sqrt{3}}{3}y',
        $$

        表示抛物柱面。

---

## 参考资料

1. 盛为民、李方主编：《高等代数与解析几何》（上册），第 1 版，科学出版社，2024 年 8 月，第 10 章（10.1 节至 10.7 节，第 258–305 页）。
