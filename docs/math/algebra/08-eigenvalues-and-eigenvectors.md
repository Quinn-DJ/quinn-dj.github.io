---
title: 方阵的特征值与特征向量
up: 07-inner-product-spaces.md
tags:
  - 高等代数
  - 特征值
  - 矩阵相似
  - 实对称矩阵
---

# 第8章：方阵的特征值与特征向量

> 方阵的特征值与特征向量刻画了矩阵作用下的不变方向与伸缩比例，是矩阵理论与线性变换分析的核心工具。本章在[线性空间](06-linear-spaces.md)与[内积空间](07-inner-product-spaces.md)的基础上，讨论特征值与特征向量的计算与基本性质、Hamilton-Cayley 定理、矩阵相似及其对角化条件，并最终证明实对称矩阵总可正交相似对角化。

!!! note math-env unnumbered "记号约定"
    若没有特别说明，本章采用以下记号：

    - $\mathbb{F}$ 表示数域（常见为 $\mathbb{R}$ 或 $\mathbb{C}$），$A \in \mathbb{F}^{n \times n}$ 表示数域 $\mathbb{F}$ 上的 $n$ 阶方阵。
    - $E$ 或 $E_n$ 表示 $n$ 阶单位矩阵，$O$ 表示零矩阵，$\theta$ 表示零向量。
    - $f_A(\lambda) = |\lambda E - A|$（简记为 $f(\lambda)$）表示方阵 $A$ 的特征多项式，$V_{\lambda_0}$ 表示 $A$ 属于特征值 $\lambda_0$ 的特征子空间。
    - $\operatorname{tr}(A) = \sum_{i=1}^{n} a_{ii}$ 表示方阵 $A$ 的迹，$r(A)$ 表示矩阵 $A$ 的秩。
    - $A \sim B$ 表示同阶方阵 $A$ 与 $B$ 相似，$\operatorname{diag}(\lambda_1, \lambda_2, \dots, \lambda_n)$ 表示主对角元为 $\lambda_1, \lambda_2, \dots, \lambda_n$ 的对角矩阵。
    - 在欧氏空间 $\mathbb{R}^n$ 中采用标准内积 $(\alpha, \beta) = \alpha^T \beta$；对复向量 $\xi \in \mathbb{C}^n$，$\bar{\xi}$ 表示逐分量取共轭得到的向量，$|\xi| = \sqrt{\bar{\xi}^T \xi}$ 表示其模长。

---

## 1. 特征值与特征向量的定义及计算

矩阵左乘一个列向量通常会同时改变该向量的方向与长度。若某个非零向量经矩阵作用后仍保持在原直线上，仅发生数乘伸缩，则这个方向与伸缩倍数直接反映了矩阵的内在几何与代数结构。

### 1.1 基本定义与特征子空间

!!! definition math-env numbered "定义 8.1.1（特征值与特征向量）"
    设 $A \in \mathbb{F}^{n \times n}$。若存在数 $\lambda_0 \in \mathbb{F}$ 以及非零向量 $\xi \in \mathbb{F}^n$，使得

    $$
    A\xi = \lambda_0 \xi,
    $$

    则称 $\lambda_0$ 为 $A$ 的一个**特征值（eigenvalue）**，称非零向量 $\xi$ 为 $A$ 的属于特征值 $\lambda_0$ 的**特征向量（eigenvector）**。

若非零向量 $\xi \in \mathbb{F}^n$ 同时满足 $A\xi = \lambda_1 \xi$ 与 $A\xi = \lambda_2 \xi$（$\lambda_1, \lambda_2 \in \mathbb{F}$），则 $(\lambda_2 - \lambda_1)\xi = \theta$。因 $\xi \neq \theta$，必有 $\lambda_1 = \lambda_2$。这说明一个非零向量不可能同时属于 $A$ 的两个不同特征值。

将方程 $A\xi = \lambda_0 \xi$ 改写为齐次线性方程组 $(\lambda_0 E - A)\xi = \theta$，立即得到以下等价刻画：

1. $\xi \in \mathbb{F}^n$ 是 $A$ 属于特征值 $\lambda_0$ 的特征向量，当且仅当 $\xi$ 是齐次线性方程组 $(\lambda_0 E - A)X = \theta$ 的非零解向量。
2. $\lambda_0 \in \mathbb{F}$ 是 $A$ 的特征值，当且仅当齐次线性方程组 $(\lambda_0 E - A)X = \theta$ 有非零解，即

    $$
    |\lambda_0 E - A| = 0 \quad \Longleftrightarrow \quad r(\lambda_0 E - A) < n.
    $$

关于未定元 $\lambda$ 的行列式

$$
f_A(\lambda) = |\lambda E - A| = \begin{vmatrix}
\lambda - a_{11} & -a_{12} & \cdots & -a_{1n} \\
-a_{21} & \lambda - a_{22} & \cdots & -a_{2n} \\
\vdots & \vdots & & \vdots \\
-a_{n1} & -a_{n2} & \cdots & \lambda - a_{nn}
\end{vmatrix}
$$

是 $\lambda$ 的首一 $n$ 次多项式，称为 $A$ 的**特征多项式（characteristic polynomial）**，方程 $|\lambda E - A| = 0$ 称为 $A$ 的**特征方程（characteristic equation）**。由此可见，$\lambda_0 \in \mathbb{F}$ 是 $A$ 的特征值当且仅当 $\lambda_0$ 是特征多项式 $f_A(\lambda)$ 在 $\mathbb{F}$ 中的零点。

!!! definition math-env numbered "定义 8.1.2（特征子空间）"
    设 $\lambda_0 \in \mathbb{F}$ 是 $A \in \mathbb{F}^{n \times n}$ 的一个特征值，令

    $$
    V_{\lambda_0} = \{ A \text{ 的属于 } \lambda_0 \text{ 的特征向量全体} \} \cup \{\theta\} = \{ \xi \in \mathbb{F}^n \mid (\lambda_0 E - A)\xi = \theta \}.
    $$

    $V_{\lambda_0}$ 恰为齐次线性方程组 $(\lambda_0 E - A)X = \theta$ 的解空间，构成 $\mathbb{F}^n$ 的非零子空间，称为 $A$ 的属于 $\lambda_0$ 的**特征子空间（eigenspace）**。

由齐次线性方程组解空间的维数公式，特征子空间的维数满足

$$
\dim V_{\lambda_0} = n - r(\lambda_0 E - A) \geqslant 1.
$$

因为数域包含无穷多个元素，属于特征值 $\lambda_0$ 的特征向量也有无穷多个（即 $V_{\lambda_0} \setminus \{\theta\}$）。

### 1.2 特征值与特征向量的计算步骤

根据上述等价刻画，求方阵 $A \in \mathbb{F}^{n \times n}$ 在数域 $\mathbb{F}$ 上的全部特征值与特征向量可按以下三步进行：

1. **求特征值**：计算特征多项式 $f_A(\lambda) = |\lambda E - A|$，求出方程 $|\lambda E - A| = 0$ 在数域 $\mathbb{F}$ 中的全部互异根 $\lambda_1, \lambda_2, \dots, \lambda_s$（$1 \leqslant s \leqslant n$；若在 $\mathbb{F}$ 中无根，则 $A$ 在 $\mathbb{F}$ 上没有特征值）。
2. **求基础解系**：对每个特征值 $\lambda_i$（$1 \leqslant i \leqslant s$），解齐次线性方程组 $(\lambda_i E - A)X = \theta$，求出它的一组基础解系 $\eta_{i1}, \eta_{i2}, \dots, \eta_{i, n - r_i}$，其中 $r_i = r(\lambda_i E - A)$。
3. **写出全部特征向量**：属于 $\lambda_i$ 的全部特征向量为

    $$
    \xi_i = t_1 \eta_{i1} + t_2 \eta_{i2} + \cdots + t_{n - r_i} \eta_{i, n - r_i},
    $$

    其中 $t_1, t_2, \dots, t_{n - r_i} \in \mathbb{F}$ 且不全为零。

!!! example math-env numbered "例 8.1.1（三阶实矩阵的特征值与特征向量）"
    求实矩阵

    $$
    A = \begin{pmatrix}
    6 & 2 & 4 \\
    2 & 3 & 2 \\
    4 & 2 & 6
    \end{pmatrix}
    $$

    的所有特征值及特征向量。

    *解*：先计算特征多项式：

    $$
    |\lambda E - A| = \begin{vmatrix}
    \lambda - 6 & -2 & -4 \\
    -2 & \lambda - 3 & -2 \\
    -4 & -2 & \lambda - 6
    \end{vmatrix}.
    $$

    将第 1 行的 $(-1)$ 倍加到第 3 行，再将第 3 列加到第 1 列，化简得

    $$
    |\lambda E - A| = \begin{vmatrix}
    \lambda - 10 & -2 & -4 \\
    -4 & \lambda - 3 & -2 \\
    0 & 0 & \lambda - 2
    \end{vmatrix} = (\lambda - 2)(\lambda^2 - 13\lambda + 22) = (\lambda - 2)^2(\lambda - 11).
    $$

    令 $|\lambda E - A| = 0$，得特征值 $\lambda_1 = \lambda_2 = 2$，$\lambda_3 = 11$。

    当 $\lambda = 2$ 时，方程组 $(2E - A)X = \theta$ 为

    $$
    \begin{cases}
    -4x_1 - 2x_2 - 4x_3 = 0, \\
    -2x_1 - x_2 - 2x_3 = 0, \\
    -4x_1 - 2x_2 - 4x_3 = 0,
    \end{cases}
    $$

    等价于 $2x_1 + x_2 + 2x_3 = 0$，其一组基础解系为 $\eta_1 = (1, -2, 0)^T$，$\eta_2 = (0, -2, 1)^T$。因此 $A$ 属于 $\lambda = 2$ 的全部特征向量为

    $$
    t_1 \begin{pmatrix} 1 \\ -2 \\ 0 \end{pmatrix} + t_2 \begin{pmatrix} 0 \\ -2 \\ 1 \end{pmatrix} \qquad (t_1, t_2 \in \mathbb{R} \text{ 不全为零}).
    $$

    当 $\lambda = 11$ 时，方程组 $(11E - A)X = \theta$ 为

    $$
    \begin{cases}
    5x_1 - 2x_2 - 4x_3 = 0, \\
    -2x_1 + 8x_2 - 2x_3 = 0, \\
    -4x_1 - 2x_2 + 5x_3 = 0,
    \end{cases}
    $$

    经初等行变换化简得 $x_1 = 2x_2$，$x_3 = 2x_2$，其一组基础解系为 $\eta_3 = (2, 1, 2)^T$。因此 $A$ 属于 $\lambda = 11$ 的全部特征向量为

    $$
    t \begin{pmatrix} 2 \\ 1 \\ 2 \end{pmatrix} \qquad (t \in \mathbb{R},\ t \neq 0).
    $$

!!! example math-env numbered "例 8.1.2（实数域上无特征值的实矩阵）"
    求矩阵 $A = \begin{pmatrix} 0 & a \\ -a & 0 \end{pmatrix}$（$a \in \mathbb{R}, a \neq 0$）在实数域 $\mathbb{R}$ 上的特征值。

    *解*：计算特征多项式得

    $$
    |\lambda E - A| = \begin{vmatrix} \lambda & -a \\ a & \lambda \end{vmatrix} = \lambda^2 + a^2.
    $$

    因 $a \neq 0$，方程 $\lambda^2 + a^2 = 0$ 在实数域 $\mathbb{R}$ 中无解，故 $A$ 在 $\mathbb{R}$ 上没有特征值。

!!! remark math-env unnumbered "注（特征值对数域的依赖）"
    特征值是否存在与所讨论的数域 $\mathbb{F}$ 密切相关。在例 8.1.2 中，若将数域扩大到复数域 $\mathbb{C}$，则方程 $\lambda^2 + a^2 = 0$ 有两个复根 $\lambda = \pm ai$。由代数基本定理，任何复方阵（包括实方阵在 $\mathbb{C}$ 中考虑时）在复数域 $\mathbb{C}$ 上总有 $n$ 个特征值（计入重数）。

---

## 2. 特征值与特征向量的性质、Hamilton-Cayley 定理

本节研究特征值与矩阵自身不变量（迹、行列式）之间的联系、特征向量的线性无关性以及矩阵满足自身特征方程的 Hamilton-Cayley 定理。

### 2.1 迹、行列式与特征值的关系

!!! proposition math-env numbered "性质 8.2.1（特征值与行列式、迹的关系）"
    设 $\lambda_1, \lambda_2, \dots, \lambda_n$ 为 $n$ 阶方阵 $A \in \mathbb{F}^{n \times n}$ 在 $\mathbb{F}$ 中的 $n$ 个特征值（计入重数），即 $f_A(\lambda)$ 在 $\mathbb{F}$ 上完全分解为 $f_A(\lambda) = (\lambda - \lambda_1)(\lambda - \lambda_2)\cdots(\lambda - \lambda_n)$，则

    $$
    \operatorname{tr}(A) = \sum_{i=1}^{n} \lambda_i, \qquad |A| = \prod_{i=1}^{n} \lambda_i.
    $$

*证明*：设 $A = (a_{ij})_{n \times n}$。按行列式定义展开 $|\lambda E - A|$，主对角元乘积 $\prod_{i=1}^{n}(\lambda - a_{ii})$ 给出 $\lambda^n$ 与 $\lambda^{n-1}$ 的全部贡献，其余各项至多含 $n - 2$ 个对角因子，次数不超过 $n - 2$。因此

$$
f_A(\lambda) = |\lambda E - A| = \lambda^n - (a_{11} + a_{22} + \cdots + a_{nn})\lambda^{n-1} + \cdots + |-A|,
$$

其中常数项 $f_A(0) = |-A| = (-1)^n |A|$。另一方面，由完全分解式展开并应用韦达定理，得

$$
\lambda_1 + \lambda_2 + \cdots + \lambda_n = a_{11} + a_{22} + \cdots + a_{nn} = \operatorname{tr}(A), \qquad (-1)^n \lambda_1 \lambda_2 \cdots \lambda_n = |-A| = (-1)^n |A|,
$$

即 $\operatorname{tr}(A) = \sum_{i=1}^{n} \lambda_i$ 且 $|A| = \prod_{i=1}^{n} \lambda_i$。

由性质 8.2.1 可立即看出，在复数域 $\mathbb{C}$ 上，方阵 $A$ 可逆（即 $|A| \neq 0$）当且仅当 $A$ 的所有特征值均非零。此外，因为 $|\lambda E - A^T| = |(\lambda E - A)^T| = |\lambda E - A|$，转置矩阵 $A^T$ 与原矩阵 $A$ 具有完全相同的特征多项式，从而具有相同的特征值（含重数）。

### 2.2 特征向量的线性无关性与重数不等式

!!! proposition math-env numbered "性质 8.2.2（不同特征值的特征向量线性无关）"
    方阵 $A \in \mathbb{F}^{n \times n}$ 的属于互不相同特征值的特征向量线性无关。

*证明*：设 $\lambda_1, \lambda_2, \dots, \lambda_s \in \mathbb{F}$ 是 $A$ 的 $s$ 个两两互异的特征值，$\xi_1, \xi_2, \dots, \xi_s$ 是分别属于它们的特征向量。对向量个数 $k$（$1 \leqslant k \leqslant s$）作数学归纳。

当 $k = 1$ 时，$\xi_1 \neq \theta$，显然线性无关。假设 $\xi_1, \xi_2, \dots, \xi_{k-1}$ 线性无关，若存在 $l_1, l_2, \dots, l_k \in \mathbb{F}$ 使得

$$
l_1 \xi_1 + l_2 \xi_2 + \cdots + l_k \xi_k = \theta,
$$

用矩阵 $A$ 左乘上式两边得

$$
l_1 \lambda_1 \xi_1 + l_2 \lambda_2 \xi_2 + \cdots + l_k \lambda_k \xi_k = \theta.
$$

将后式减去前式的 $\lambda_k$ 倍，消去 $\xi_k$ 得

$$
l_1(\lambda_1 - \lambda_k)\xi_1 + l_2(\lambda_2 - \lambda_k)\xi_2 + \cdots + l_{k-1}(\lambda_{k-1} - \lambda_k)\xi_{k-1} = \theta.
$$

由归纳假设有 $l_j(\lambda_j - \lambda_k) = 0$（$j = 1, \dots, k-1$）。因 $\lambda_1, \dots, \lambda_k$ 两两互异，故 $l_1 = l_2 = \cdots = l_{k-1} = 0$。代回原线性组合式得 $l_k \xi_k = \theta$，又 $\xi_k \neq \theta$，从而 $l_k = 0$。因此 $\xi_1, \dots, \xi_k$ 线性无关，归纳完成。

!!! corollary math-env numbered "推论 8.2.3（不同特征子空间的线性无关向量组的合并）"
    设 $\lambda_1, \lambda_2, \dots, \lambda_s$ 为 $A$ 的 $s$ 个两两互异的特征值，$\xi_{i1}, \xi_{i2}, \dots, \xi_{i t_i}$ 为特征子空间 $V_{\lambda_i}$ 中的线性无关向量组（$1 \leqslant t_i \leqslant \dim V_{\lambda_i}$，$i = 1, 2, \dots, s$），则合并后的向量组

    $$
    \xi_{11}, \dots, \xi_{1 t_1}, \xi_{21}, \dots, \xi_{2 t_2}, \dots, \xi_{s1}, \dots, \xi_{s t_s}
    $$

    仍线性无关。

*证明要点*：设 $\sum_{i=1}^{s} \eta_i = \theta$，其中 $\eta_i = \sum_{j=1}^{t_i} c_{ij} \xi_{ij} \in V_{\lambda_i}$。若某些 $\eta_i$ 非零，则它们是属于不同特征值的特征向量，由性质 8.2.2 必线性无关，矛盾。故每个 $\eta_i = \theta$，再由各 $V_{\lambda_i}$ 内向量组的线性无关性即得所有系数 $c_{ij} = 0$。

对于单个特征值 $\lambda_0$，称 $\lambda_0$ 作为特征多项式 $f_A(\lambda)$ 零点的重数为 $\lambda_0$ 的**代数重数（algebraic multiplicity）**，称特征子空间的维数 $\dim V_{\lambda_0}$ 为 $\lambda_0$ 的**几何重数（geometric multiplicity）**。两者满足如下基本不等式。

!!! proposition math-env numbered "性质 8.2.4（几何重数不超过代数重数）"
    设 $\lambda_0 \in \mathbb{F}$ 是方阵 $A \in \mathbb{F}^{n \times n}$ 的特征值，则

    $$
    1 \leqslant \dim V_{\lambda_0} \leqslant \lambda_0 \text{ 的代数重数}.
    $$

*证明*：设 $\dim V_{\lambda_0} = r$，取 $V_{\lambda_0}$ 的一组基 $\xi_1, \xi_2, \dots, \xi_r$，将其扩充为 $\mathbb{F}^n$ 的一组基 $\xi_1, \dots, \xi_r, \xi_{r+1}, \dots, \xi_n$。令 $Q = (\xi_1, \xi_2, \dots, \xi_n)$，则 $Q$ 列满秩从而可逆。因 $A\xi_j = \lambda_0 \xi_j$（$1 \leqslant j \leqslant r$），按分块矩阵乘法有

$$
AQ = Q \begin{pmatrix} \lambda_0 E_r & C \\ O & D \end{pmatrix}, \quad \text{即} \quad A = Q \begin{pmatrix} \lambda_0 E_r & C \\ O & D \end{pmatrix} Q^{-1},
$$

其中 $C \in \mathbb{F}^{r \times (n-r)}$，$D \in \mathbb{F}^{(n-r) \times (n-r)}$。于是

$$
\begin{aligned}
|\lambda E - A| &= \left| Q \left( \lambda E - \begin{pmatrix} \lambda_0 E_r & C \\ O & D \end{pmatrix} \right) Q^{-1} \right| \\
&= |Q| \begin{vmatrix} (\lambda - \lambda_0)E_r & -C \\ O & \lambda E_{n-r} - D \end{vmatrix} |Q^{-1}| \\
&= (\lambda - \lambda_0)^r |\lambda E_{n-r} - D|.
\end{aligned}
$$

这表明 $(\lambda - \lambda_0)^r$ 整除 $f_A(\lambda)$，故 $r = \dim V_{\lambda_0}$ 不超过 $\lambda_0$ 的代数重数。

### 2.3 Hamilton-Cayley 定理与矩阵多项式的特征值

将特征多项式 $f_A(\lambda) = \lambda^n + a_{n-1}\lambda^{n-1} + \cdots + a_1 \lambda + a_0$ 中的未定元 $\lambda$ 替换为矩阵 $A$（常数项 $a_0$ 对应 $a_0 E$），得到矩阵多项式 $f_A(A) = A^n + a_{n-1}A^{n-1} + \cdots + a_1 A + a_0 E$。著名的 Hamilton-Cayley 定理指出，每个方阵都满足自身的特征方程。

!!! theorem math-env numbered "定理 8.2.5（Hamilton-Cayley 定理）"
    设 $A$ 为数域 $\mathbb{F}$ 上的 $n$ 阶方阵，$f(\lambda) = |\lambda E - A|$ 为 $A$ 的特征多项式，则

    $$
    f(A) = O.
    $$

*证明*：设 $f(\lambda) = \lambda^n + a_{n-1}\lambda^{n-1} + \cdots + a_1 \lambda + a_0$，记 $B(\lambda)$ 为矩阵 $\lambda E - A$ 的伴随矩阵（当 $n = 1$ 时定理显然成立，下面设 $n \geqslant 2$）。由伴随矩阵恒等式有

$$
B(\lambda)(\lambda E - A) = |\lambda E - A| E = f(\lambda)E = \lambda^n E + a_{n-1}\lambda^{n-1}E + \cdots + a_1 \lambda E + a_0 E.
$$

因为 $B(\lambda)$ 的每个元素都是 $\lambda E - A$ 的 $n - 1$ 阶代数余子式，关于 $\lambda$ 的次数不超过 $n - 1$，故可将 $B(\lambda)$ 按 $\lambda$ 的幂次合并写成

$$
B(\lambda) = \lambda^{n-1} B_{n-1} + \lambda^{n-2} B_{n-2} + \cdots + \lambda B_1 + B_0,
$$

其中 $B_0, B_1, \dots, B_{n-1} \in \mathbb{F}^{n \times n}$。代入上述恒等式左边展开得

$$
\begin{aligned}
B(\lambda)(\lambda E - A) &= \lambda^n B_{n-1} + \lambda^{n-1}(B_{n-2} - B_{n-1}A) + \cdots + \lambda(B_0 - B_1 A) - B_0 A \\
&= \lambda^n E + a_{n-1}\lambda^{n-1}E + \cdots + a_1 \lambda E + a_0 E.
\end{aligned}
$$

比较等式两端 $\lambda$ 同次幂的矩阵系数，得到 $n + 1$ 个矩阵等式：

$$
\begin{aligned}
B_{n-1} &= E, \\
B_{n-2} - B_{n-1}A &= a_{n-1}E, \\
&\ \ \vdots \\
B_0 - B_1 A &= a_1 E, \\
-B_0 A &= a_0 E.
\end{aligned}
$$

将上述第 $1, 2, \dots, n, n+1$ 式分别右乘 $A^n, A^{n-1}, \dots, A, E$ 后全部相加，左边各项两两抵消为零矩阵 $O$，右边恰好为 $A^n + a_{n-1}A^{n-1} + \cdots + a_1 A + a_0 E = f(A)$，因此 $f(A) = O$。

!!! remark math-env unnumbered "注（避免错误的“直接代入”证法）"
    不能把 $\lambda = A$ 直接代入 $f(\lambda) = |\lambda E - A|$ 来得出 $f(A) = |AE - A| = |O| = 0$。原因在于等式左边 $f(A)$ 是 $n$ 阶矩阵，而右边 $|O|$ 是一个数，两者类型不同；且行列式运算对矩阵变量并不满足直接代入的同态性。证明中引入矩阵系数多项式并右乘 $A^k$ 求和，正是严格处理这一点的关键。

Hamilton-Cayley 定理的一个直接应用是降次计算矩阵高次幂与逆矩阵：由 $A^n = -a_{n-1}A^{n-1} - \cdots - a_1 A - a_0 E$，任意 $A^m$（$m \geqslant n$）均可化为次数不超过 $n - 1$ 的 $A$ 的多项式；当 $A$ 可逆（即 $a_0 = (-1)^n |A| \neq 0$）时，还可得

$$
A^{-1} = -\frac{1}{a_0}\left(A^{n-1} + a_{n-1}A^{n-2} + \cdots + a_1 E\right).
$$

!!! theorem math-env numbered "定理 8.2.6（矩阵多项式与逆矩阵的特征值）"
    设 $\lambda$ 是数域 $\mathbb{F}$ 上 $n$ 阶方阵 $A$ 的特征值，$g(x) \in \mathbb{F}[x]$ 是一个多项式，则 $g(\lambda)$ 是 $g(A)$ 的一个特征值。若 $A$ 可逆，则 $\lambda \neq 0$ 且 $\lambda^{-1}$ 是 $A^{-1}$ 的一个特征值。

*证明*：设 $\xi \in \mathbb{F}^n$ 是 $A$ 属于 $\lambda$ 的特征向量，即 $A\xi = \lambda \xi$（$\xi \neq \theta$）。由归纳法易得对任意非负整数 $k$ 有 $A^k \xi = \lambda^k \xi$。若 $g(x) = \sum_{k=0}^{m} c_k x^k$，则

$$
g(A)\xi = \sum_{k=0}^{m} c_k A^k \xi = \sum_{k=0}^{m} c_k \lambda^k \xi = g(\lambda)\xi,
$$

故 $g(\lambda)$ 是 $g(A)$ 的特征值（仍以 $\xi$ 为特征向量）。若 $A$ 可逆，若 $\lambda = 0$ 则 $A\xi = \theta$ 与 $A$ 可逆、$\xi \neq \theta$ 矛盾，故 $\lambda \neq 0$；对 $A\xi = \lambda \xi$ 两边左乘 $\lambda^{-1}A^{-1}$ 得 $A^{-1}\xi = \lambda^{-1}\xi$，故 $\lambda^{-1}$ 是 $A^{-1}$ 的特征值。

下表汇总了常用矩阵运算下特征值的对应变化（设 $\lambda$ 为 $A$ 的特征值，$\xi$ 为对应的特征向量）：

| 矩阵 | 对应特征值 | 对应特征向量（或说明） |
| :--- | :--- | :--- |
| $kA$（$k \in \mathbb{F}$） | $k\lambda$ | $\xi$ |
| $A^m$（$m \in \mathbb{N}$） | $\lambda^m$ | $\xi$ |
| $g(A)$（$g \in \mathbb{F}[x]$） | $g(\lambda)$ | $\xi$ |
| $A^{-1}$（$A$ 可逆） | $\lambda^{-1}$ | $\xi$ |
| $A^*$（$A$ 可逆，$n \geqslant 2$） | $(\det A)\lambda^{-1}$ | $\xi$（由 $A^* = (\det A)A^{-1}$） |
| $A^T$ | $\lambda$ | 特征多项式相同，特征向量一般不同 |

---

## 3. 矩阵的相似及其性质

从线性空间的角度看，同一线性变换在不同基下的矩阵满足形如 $B = M^{-1}AM$ 的变换关系。本节引入矩阵的相似概念，并总结相似变换下保持不变的核心性质。

### 3.1 矩阵相似的定义与等价关系

!!! definition math-env numbered "定义 8.3.1（矩阵的相似）"
    设 $A, B \in \mathbb{F}^{n \times n}$。若存在可逆矩阵 $M \in \mathbb{F}^{n \times n}$ 使得

    $$
    B = M^{-1}AM \quad \text{（等价地，} MB = AM \text{）},
    $$

    则称 $A$ 与 $B$ **相似（similar）**，记作 $A \sim B$。

容易验证，矩阵的相似满足等价关系的全部三条性质：

- **自反性**：$A = E^{-1}AE$，故 $A \sim A$。
- **对称性**：若 $B = M^{-1}AM$，则 $A = (M^{-1})^{-1} B M^{-1}$，故 $A \sim B \implies B \sim A$。
- **传递性**：若 $B = M_1^{-1} A M_1$ 且 $C = M_2^{-1} B M_2$，则 $C = (M_1 M_2)^{-1} A (M_1 M_2)$，故 $A \sim B, B \sim C \implies A \sim C$。

因此，同阶方阵按相似关系被划分为互不相交的**相似类（similarity class）**。

### 3.2 相似不变量与特征子空间的对应

!!! proposition math-env numbered "性质 8.3.1（相似矩阵的秩、等价性与行列式）"
    相似的矩阵必等价，从而具有相同的秩；相似矩阵还具有相同的行列式。

*证明要点*：由 $B = M^{-1}AM$，可逆矩阵左乘和右乘不改变矩阵的秩，故 $r(B) = r(A)$ 且 $A$ 与 $B$ 等价；两边取行列式得 $|B| = |M^{-1}||A||M| = |A|$。

!!! proposition math-env numbered "性质 8.3.2（相似矩阵的特征多项式与特征子空间）"
    设 $A, B, M \in \mathbb{F}^{n \times n}$ 满足 $B = M^{-1}AM$（$M$ 可逆），则：

    1. $A$ 与 $B$ 具有相同的特征多项式，从而具有相同的特征值（含代数重数）以及相同的迹；
    2. 若 $\lambda$ 为 $A$ 与 $B$ 的特征值，$V_\lambda^A$ 和 $V_\lambda^B$ 分别表示 $A$ 与 $B$ 属于 $\lambda$ 的特征子空间，则

        $$
        V_\lambda^A = M V_\lambda^B = \{ M\xi \mid \xi \in V_\lambda^B \},
        $$

        特别地，$\dim V_\lambda^A = \dim V_\lambda^B$。

*证明*：
(1) 直接计算特征多项式：

$$
|\lambda E - B| = |\lambda E - M^{-1}AM| = |M^{-1}(\lambda E - A)M| = |M^{-1}||\lambda E - A||M| = |\lambda E - A|.
$$

因特征多项式完全相同，比较 $\lambda^{n-1}$ 项系数即得 $\operatorname{tr}(A) = \operatorname{tr}(B)$，且所有特征值及代数重数均一致。

(2) 对任意 $\xi \in V_\lambda^B$，有 $B\xi = \lambda \xi$，于是

$$
A(M\xi) = (AM)\xi = (MB)\xi = M(B\xi) = \lambda (M\xi),
$$

故 $M\xi \in V_\lambda^A$，即 $M V_\lambda^B \subseteq V_\lambda^A$。反之，对任意 $\eta \in V_\lambda^A$，有

$$
B(M^{-1}\eta) = (BM^{-1})\eta = (M^{-1}A)\eta = M^{-1}(A\eta) = \lambda(M^{-1}\eta),
$$

故 $M^{-1}\eta \in V_\lambda^B$，从而 $\eta = M(M^{-1}\eta) \in M V_\lambda^B$，即 $V_\lambda^A \subseteq M V_\lambda^B$。综上 $V_\lambda^A = M V_\lambda^B$。因 $M$ 可逆，左乘 $M$ 是同构映射，故 $\dim V_\lambda^A = \dim V_\lambda^B$。

对比[第3章](03-invertible-matrices-and-rank.md)中的矩阵等价关系与本章的矩阵相似关系，可以更清晰地把握相似不变量的意义：

| 对比维度 | 矩阵等价（$B = PAQ$） | 矩阵相似（$B = M^{-1}AM$） |
| :--- | :--- | :--- |
| 适用对象 | 同型 $m \times n$ 矩阵 | 同阶 $n \times n$ 方阵 |
| 变换矩阵 | 任意可逆阵 $P \in \mathbb{F}^{m \times m}, Q \in \mathbb{F}^{n \times n}$ | 同一可逆阵 $M \in \mathbb{F}^{n \times n}$ 及其逆 |
| 常见不变量 | 秩 $r(A)$ | 秩、行列式、迹、特征多项式、特征值、各特征子空间维数 |
| 完备判别条件 | 秩相等即等价 | 特征多项式相同仅是必要条件（一般需下册 Jordan 标准形） |
| 典型标准形 | 分块对角阵 $\operatorname{diag}(E_r, O)$ | 可对角化时为对角阵；一般情形为 Jordan 阵 |

---

## 4. 矩阵的相似对角化

在所有方阵中，对角矩阵的结构最为简洁，其幂次与多项式运算只需对主对角元逐个计算。本节回答一个基本问题：一个方阵何时与某个对角矩阵相似？

### 4.1 可对角化的充要条件

若存在可逆矩阵 $M \in \mathbb{F}^{n \times n}$ 使得 $M^{-1}AM$ 为对角矩阵，则称 $A$ 在数域 $\mathbb{F}$ 上**可对角化（diagonalizable）**（或可相似对角化）。

!!! theorem math-env numbered "定理 8.4.1（矩阵可相似对角化的等价刻画）"
    设 $A \in \mathbb{F}^{n \times n}$，则下列五个命题等价：

    1. $A$ 与某个对角矩阵相似；
    2. $A$ 有 $n$ 个线性无关的特征向量；
    3. $\mathbb{F}^n$ 中存在一组由 $A$ 的特征向量构成的基；
    4. $A$ 的所有特征子空间的维数之和等于 $n$；
    5. $A$ 在 $\mathbb{F}$ 上有 $n$ 个特征值（计入重数），且对每个特征值 $\lambda$，其几何重数等于代数重数，即 $\dim V_\lambda = \lambda$ 的代数重数。

*证明*：(2) 与 (3) 显然等价（$\mathbb{F}^n$ 中 $n$ 个线性无关的向量即构成一组基）。下面依次证明 $(1) \Leftrightarrow (2)$、$(3) \Leftrightarrow (4)$ 与 $(4) \Leftrightarrow (5)$。

- **$(1) \Leftrightarrow (2)$**：设 $M = (\beta_1, \beta_2, \dots, \beta_n) \in \mathbb{F}^{n \times n}$，$\Lambda = \operatorname{diag}(\lambda_1, \lambda_2, \dots, \lambda_n)$。矩阵等式 $AM = M\Lambda$ 按列展开等价于

    $$
    A(\beta_1, \beta_2, \dots, \beta_n) = (\beta_1, \beta_2, \dots, \beta_n)\begin{pmatrix}
    \lambda_1 & & \\
    & \ddots & \\
    & & \lambda_n
    \end{pmatrix} = (\lambda_1 \beta_1, \lambda_2 \beta_2, \dots, \lambda_n \beta_n),
    $$

    即 $A\beta_i = \lambda_i \beta_i$（$i = 1, 2, \dots, n$）。若 $M^{-1}AM = \Lambda$，则 $M$ 可逆保证了列向量 $\beta_1, \dots, \beta_n$ 线性无关（因而非零），从而是 $A$ 的 $n$ 个线性无关的特征向量。反之，若 $\beta_1, \dots, \beta_n$ 是 $A$ 的 $n$ 个线性无关的特征向量，分别属于 $\lambda_1, \dots, \lambda_n$，则 $M = (\beta_1, \dots, \beta_n)$ 可逆且 $AM = M\Lambda$，故 $M^{-1}AM = \Lambda$。

- **$(3) \Leftrightarrow (4)$**：设 $\lambda_1, \lambda_2, \dots, \lambda_s$ 是 $A$ 在 $\mathbb{F}$ 上的全部互异特征值。对每个 $V_{\lambda_i}$ 取一组基，共含 $d = \sum_{i=1}^{s} \dim V_{\lambda_i}$ 个向量。由推论 8.2.3，这 $d$ 个向量线性无关，因而 $d \leqslant n$，并且 $A$ 的任意特征向量均可由它们线性表出。若 (3) 成立，则存在 $n$ 个线性无关的特征向量，它们都能由上述 $d$ 个向量线性表出，故 $n \leqslant d$，从而 $d = n$，即 (4) 成立。反之，若 $d = n$，则把各 $V_{\lambda_i}$ 的基合在一起恰好得到 $n$ 个线性无关的特征向量，构成 $\mathbb{F}^n$ 的一组基，即 (3) 成立。

- **$(4) \Leftrightarrow (5)$**：设 $\lambda_1, \dots, \lambda_s$ 的代数重数分别为 $k_1, \dots, k_s$。由性质 8.2.4 及 $n$ 次多项式根的重数之和不超过 $n$，总有

    $$
    \sum_{i=1}^{s} \dim V_{\lambda_i} \leqslant \sum_{i=1}^{s} k_i \leqslant n.
    $$

    若 (4) 成立，则上式两端均为 $n$，迫使所有不等号均取等号，即 $\sum_{i=1}^{s} k_i = n$ 且对每个 $i$ 有 $\dim V_{\lambda_i} = k_i$，得 (5)。由 (5) 推 (4) 显然成立。

!!! corollary math-env numbered "推论 8.4.2（互异特征值充分条件）"
    若 $n$ 阶方阵 $A \in \mathbb{F}^{n \times n}$ 在数域 $\mathbb{F}$ 上有 $n$ 个两两互异的特征值，则 $A$ 在 $\mathbb{F}$ 上必可对角化。

*证明*：此时每个特征值的代数重数均为 $1$，而 $1 \leqslant \dim V_{\lambda_i} \leqslant 1$，故 $\dim V_{\lambda_i} = 1$，满足定理 8.4.1 的条件 (5)。

注意推论 8.4.2 只是充分条件而非必要条件：即使有重特征值，只要每个特征值的几何重数等于代数重数（例如单位矩阵 $E$ 或例 8.1.1 中的矩阵），矩阵依然可对角化。

### 4.2 对角化的计算步骤与应用

由定理 8.4.1，判定方阵 $A \in \mathbb{F}^{n \times n}$ 在 $\mathbb{F}$ 上是否可对角化，并在可对角化时求出可逆阵 $M$ 与对角阵 $\Lambda$ 使 $M^{-1}AM = \Lambda$，可按如下步骤操作：

1. **求全部特征值与特征子空间基**：求出 $A$ 在 $\mathbb{F}$ 上的全部互异特征值 $\lambda_1, \lambda_2, \dots, \lambda_s$，并分别求出方程组 $(\lambda_i E - A)X = \theta$ 的一组基础解系 $\eta_{i1}, \eta_{i2}, \dots, \eta_{i d_i}$，其中 $d_i = n - r(\lambda_i E - A)$。
2. **检验维数之和**：检查是否满足 $d_1 + d_2 + \cdots + d_s = n$（等价于 $f_A(\lambda)$ 在 $\mathbb{F}$ 上完全分解且每个特征值都有 $d_i$ 等于其代数重数）。若成立，则 $A$ 可对角化，进入第 3 步；否则 $A$ 在 $\mathbb{F}$ 上不可对角化。
3. **构造 $M$ 与 $\Lambda$**：将全部基础解系按顺序拼成 $n$ 阶可逆矩阵

    $$
    M = (\eta_{11}, \dots, \eta_{1 d_1}, \eta_{21}, \dots, \eta_{2 d_2}, \dots, \eta_{s1}, \dots, \eta_{s d_s}),
    $$

    并构造对应的分块对角矩阵

    $$
    \Lambda = \operatorname{diag}(\underbrace{\lambda_1, \dots, \lambda_1}_{d_1 \text{ 个}}, \underbrace{\lambda_2, \dots, \lambda_2}_{d_2 \text{ 个}}, \dots, \underbrace{\lambda_s, \dots, \lambda_s}_{d_s \text{ 个}}),
    $$

    即有 $M^{-1}AM = \Lambda$。

!!! remark math-env unnumbered "注（列顺序与对角元顺序的对应）"
    构造 $M$ 与 $\Lambda$ 时，特征向量在 $M$ 中的列次序必须与对应特征值在 $\Lambda$ 主对角线上的位置一一对应。对角化结果中的 $M$ 与 $\Lambda$ 并不唯一，改变排列顺序或更换特征子空间的基都会得到不同的 $M$，但 $\Lambda$ 主对角线上各特征值出现的次数由 $A$ 唯一确定。

!!! example math-env numbered "例 8.4.1（可对角化实矩阵的验证与对角化）"
    验证例 8.1.1 中的矩阵 $A = \begin{pmatrix} 6 & 2 & 4 \\ 2 & 3 & 2 \\ 4 & 2 & 6 \end{pmatrix}$ 是否可对角化，并求出 $M$ 与 $\Lambda$。

    *解*：由例 8.1.1 知 $A$ 的特征值为 $\lambda_1 = \lambda_2 = 2$（代数重数为 $2$）和 $\lambda_3 = 11$（代数重数为 $1$），对应的特征子空间维数分别为 $\dim V_2 = 2$ 与 $\dim V_{11} = 1$，满足 $\dim V_2 + \dim V_{11} = 3$。由定理 8.4.1，$A$ 可对角化。取

    $$
    M = \begin{pmatrix} 1 & 0 & 2 \\ -2 & -2 & 1 \\ 0 & 1 & 2 \end{pmatrix}, \quad \text{则} \quad M^{-1}AM = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 11 \end{pmatrix}.
    $$

!!! example math-env numbered "例 8.4.2（实数域不可对角化但复数域可对角化）"
    说明例 8.1.2 中的矩阵 $A = \begin{pmatrix} 0 & a \\ -a & 0 \end{pmatrix}$（$a \in \mathbb{R}, a \neq 0$）在 $\mathbb{R}$ 上不可对角化，但在复数域 $\mathbb{C}$ 上可对角化。

    *解*：由例 8.1.2，$A$ 在 $\mathbb{R}$ 上没有特征值，因而在 $\mathbb{R}$ 上不可对角化。在复数域 $\mathbb{C}$ 中，$|\lambda E - A| = \lambda^2 + a^2 = (\lambda - ai)(\lambda + ai) = 0$，得两个互异特征值 $\lambda_1 = ai$，$\lambda_2 = -ai$。

    - 对 $\lambda_1 = ai$，解 $(aiE - A)X = \theta$ 得 $x_2 = ix_1$，基础解系为 $(1, i)^T$；
    - 对 $\lambda_2 = -ai$，解 $(-aiE - A)X = \theta$ 得 $x_2 = -ix_1$，基础解系为 $(1, -i)^T$。

    令 $M = \begin{pmatrix} 1 & 1 \\ i & -i \end{pmatrix}$，则 $M$ 可逆且

    $$
    M^{-1}AM = \begin{pmatrix} ai & 0 \\ 0 & -ai \end{pmatrix}.
    $$

若 $A = M \Lambda M^{-1}$，则对任意正整数 $k$ 有 $A^k = M \Lambda^k M^{-1}$，对任意多项式 $g(x)$ 有 $g(A) = M g(\Lambda) M^{-1}$。这是相似对角化最常用的计算应用。

!!! example math-env numbered "例 8.4.3（利用相似对角化计算高次幂与矩阵多项式）"
    设 $A = \begin{pmatrix} 1 & 4 & 2 \\ 0 & -3 & 4 \\ 0 & 4 & 3 \end{pmatrix}$，求：

    1. $A^{1000}$；
    2. $g(A)$，其中 $g(x) = 3x^{10} + 5x^7 + 4x^6 + 2x^4 + 1$。

    *解*：(1) 计算特征多项式：

    $$
    |\lambda E - A| = \begin{vmatrix}
    \lambda - 1 & -4 & -2 \\
    0 & \lambda + 3 & -4 \\
    0 & -4 & \lambda - 3
    \end{vmatrix} = (\lambda - 1)(\lambda^2 - 25) = (\lambda - 1)(\lambda - 5)(\lambda + 5).
    $$

    特征值为 $\lambda_1 = 1, \lambda_2 = 5, \lambda_3 = -5$，两两互异，故 $A$ 可对角化。分别解齐次方程组 $(\lambda_i E - A)X = \theta$：

    - $\lambda_1 = 1$：基础解系 $\eta_1 = (1, 0, 0)^T$；
    - $\lambda_2 = 5$：基础解系 $\eta_2 = (2, 1, 2)^T$；
    - $\lambda_3 = -5$：基础解系 $\eta_3 = (1, -2, 1)^T$。

    令

    $$
    M = \begin{pmatrix} 1 & 2 & 1 \\ 0 & 1 & -2 \\ 0 & 2 & 1 \end{pmatrix}, \quad \text{求得} \quad M^{-1} = \begin{pmatrix} 1 & 0 & -1 \\ 0 & \frac{1}{5} & \frac{2}{5} \\ 0 & -\frac{2}{5} & \frac{1}{5} \end{pmatrix},
    $$

    满足 $A = M \operatorname{diag}(1, 5, -5) M^{-1}$。对任意正整数 $k$，

    $$
    A^k = M \begin{pmatrix} 1 & 0 & 0 \\ 0 & 5^k & 0 \\ 0 & 0 & (-5)^k \end{pmatrix} M^{-1}.
    $$

    当 $k$ 为偶数时，$(-5)^k = 5^k$，直接乘出得

    $$
    A^k = \begin{pmatrix} 1 & 0 & 5^k - 1 \\ 0 & 5^k & 0 \\ 0 & 0 & 5^k \end{pmatrix},
    $$

    特别地，取 $k = 1000$ 得

    $$
    A^{1000} = \begin{pmatrix} 1 & 0 & 5^{1000} - 1 \\ 0 & 5^{1000} & 0 \\ 0 & 0 & 5^{1000} \end{pmatrix}.
    $$

    (2) 当 $k$ 为奇数时，$(-5)^k = -5^k$，乘出得

    $$
    A^k = \begin{pmatrix} 1 & 4 \cdot 5^{k-1} & 3 \cdot 5^{k-1} - 1 \\ 0 & -3 \cdot 5^{k-1} & 4 \cdot 5^{k-1} \\ 0 & 4 \cdot 5^{k-1} & 3 \cdot 5^{k-1} \end{pmatrix}.
    $$

    将 $k = 10, 7, 6, 4$ 的表达式代入 $g(A) = 3A^{10} + 5A^7 + 4A^6 + 2A^4 + E$，合并各项系数得

    $$
    g(A) = \begin{pmatrix}
    15 & 20 \cdot 5^6 & 3 \cdot 5^{10} + 19 \cdot 5^6 + 2 \cdot 5^4 - 14 \\
    0 & 3 \cdot 5^{10} - 11 \cdot 5^6 + 2 \cdot 5^4 + 1 & 20 \cdot 5^6 \\
    0 & 20 \cdot 5^6 & 3 \cdot 5^{10} + 19 \cdot 5^6 + 2 \cdot 5^4 + 1
    \end{pmatrix}.
    $$

---

## 5. 实对称矩阵的相似对角化

一般方阵即使在复数域上也未必可对角化（例如 $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$）。但是，实对称矩阵拥有极为良好的谱结构：它的特征值全为实数，不同特征值对应的特征向量天然正交，并且总能用正交矩阵将其相似对角化。

### 5.1 实对称矩阵的特征值与特征向量性质

!!! proposition math-env numbered "性质 8.5.1（实对称矩阵的特征值均为实数）"
    设 $A \in \mathbb{R}^{n \times n}$ 为实对称矩阵（即 $A^T = A$），则 $A$ 的特征值都是实数。从而 $n$ 阶实对称矩阵在 $\mathbb{R}$ 中有 $n$ 个实特征值（计入重数）。

*证明*：设 $\lambda \in \mathbb{C}$ 是 $A$ 在复数域上的任意一个特征值，$\xi \in \mathbb{C}^n$ 为对应的非零特征向量，即 $A\xi = \lambda \xi$（$\xi \neq \theta$）。左乘 $\bar{\xi}^T$ 得

$$
\bar{\xi}^T A \xi = \lambda \bar{\xi}^T \xi = \lambda |\xi|^2.
$$

另一方面，因为 $A$ 是实对称矩阵（$\bar{A} = A$ 且 $A^T = A$），有

$$
\bar{\xi}^T A \xi = (A^T \bar{\xi})^T \xi = (A \bar{\xi})^T \xi = (\overline{A\xi})^T \xi = (\overline{\lambda \xi})^T \xi = \bar{\lambda} \bar{\xi}^T \xi = \bar{\lambda} |\xi|^2.
$$

比较两式得 $(\lambda - \bar{\lambda})|\xi|^2 = 0$。因 $\xi \neq \theta$，故 $|\xi|^2 > 0$，从而 $\lambda = \bar{\lambda}$，即 $\lambda \in \mathbb{R}$。

!!! proposition math-env numbered "性质 8.5.2（实对称矩阵的特征向量可取实向量）"
    实对称矩阵的属于任意特征值的特征向量都可以取为 $\mathbb{R}^n$ 中的实向量。

*证明*：设 $\lambda_0$ 是实对称矩阵 $A$ 的特征值。由性质 8.5.1，$\lambda_0 \in \mathbb{R}$，故齐次线性方程组 $(\lambda_0 E - A)X = \theta$ 是实系数齐次线性方程组且系数行列式为零，它在 $\mathbb{R}^n$ 中必有非零解。

!!! remark math-env unnumbered "注"
    若将方程组 $(\lambda_0 E - A)X = \theta$ 放在复数域 $\mathbb{C}$ 中求解，它同样存在非实复向量解（例如实特征向量乘以虚数单位 $i$），因此在讨论实对称矩阵的实对角化时，默认在 $\mathbb{R}^n$ 中选取实特征向量。

在欧氏空间 $\mathbb{R}^n$ 中配备标准内积 $(\alpha, \beta) = \alpha^T \beta$，实对称矩阵不同特征值的特征向量满足更强的正交性。

!!! proposition math-env numbered "性质 8.5.3（实对称矩阵不同特征值的特征向量正交）"
    设 $A \in \mathbb{R}^{n \times n}$ 为实对称矩阵，$\lambda_1, \lambda_2$ 为 $A$ 的两个互异特征值，$\xi_1, \xi_2 \in \mathbb{R}^n$ 分别为属于 $\lambda_1, \lambda_2$ 的特征向量，则 $(\xi_1, \xi_2) = 0$，即 $\xi_1 \perp \xi_2$。

*证明*：由 $A\xi_1 = \lambda_1 \xi_1$，$A\xi_2 = \lambda_2 \xi_2$ 及 $A^T = A$，直接计算内积得

$$
\lambda_1 (\xi_1, \xi_2) = (\lambda_1 \xi_1)^T \xi_2 = (A\xi_1)^T \xi_2 = \xi_1^T A^T \xi_2 = \xi_1^T (A\xi_2) = \xi_1^T (\lambda_2 \xi_2) = \lambda_2 (\xi_1, \xi_2),
$$

即 $(\lambda_1 - \lambda_2)(\xi_1, \xi_2) = 0$。因为 $\lambda_1 \neq \lambda_2$，所以 $(\xi_1, \xi_2) = 0$。

### 5.2 实对称矩阵的正交相似对角化定理

回顾[第7章](07-inner-product-spaces.md)，实方阵 $U \in \mathbb{R}^{n \times n}$ 称为正交矩阵，如果 $U^T U = E$（即 $U^{-1} = U^T$），等价于 $U$ 的列向量组构成 $\mathbb{R}^n$ 的标准正交基。

!!! theorem math-env numbered "定理 8.5.4（实对称矩阵的正交对角化定理）"
    任何一个 $n$ 阶实对称矩阵 $A$ 都可对角化，并且存在 $n$ 阶正交矩阵 $U$ 使得

    $$
    U^T A U = U^{-1} A U = \Lambda
    $$

    为对角矩阵（$\Lambda$ 的主对角元为 $A$ 的全部特征值）。

*证明*：对矩阵阶数 $n$ 作数学归纳。

当 $n = 1$ 时，$A$ 本身就是对角矩阵，取 $U = (1)$ 即满足结论。

假设命题对所有 $n - 1$ 阶实对称矩阵成立。现设 $A$ 为 $n$ 阶实对称矩阵。由性质 8.5.1 与性质 8.5.2，$A$ 至少有一个实特征值 $\lambda_1 \in \mathbb{R}$ 及对应的实特征向量，将其单位化得到单位特征向量 $\xi_1 \in \mathbb{R}^n$（$|\xi_1| = 1$，$A\xi_1 = \lambda_1 \xi_1$）。

将 $\xi_1$ 扩充为 $\mathbb{R}^n$ 的一组基，并利用 Schmidt 正交化方法改造为 $\mathbb{R}^n$ 的一组标准正交基 $\xi_1, \xi_2, \dots, \xi_n$。令 $U_0 = (\xi_1, \xi_2, \dots, \xi_n)$，则 $U_0$ 为 $n$ 阶正交矩阵。因为 $A\xi_1 = \lambda_1 \xi_1$，且 $A\xi_2, \dots, A\xi_n$ 均可由这组基线性表出，故有分块矩阵表示

$$
A U_0 = U_0 \begin{pmatrix} \lambda_1 & \alpha \\ \theta & A_1 \end{pmatrix}, \quad \text{即} \quad U_0^T A U_0 = \begin{pmatrix} \lambda_1 & \alpha \\ \theta & A_1 \end{pmatrix},
$$

其中 $\alpha$ 为 $1 \times (n-1)$ 实行向量，$A_1 \in \mathbb{R}^{(n-1) \times (n-1)}$。

计算左端的转置：$(U_0^T A U_0)^T = U_0^T A^T U_0 = U_0^T A U_0$，说明 $U_0^T A U_0$ 仍是实对称矩阵。因此右端矩阵也对称，从而 $\alpha = \theta^T$ 且 $A_1^T = A_1$ 是 $n - 1$ 阶实对称矩阵，即

$$
U_0^T A U_0 = \begin{pmatrix} \lambda_1 & 0 \\ 0 & A_1 \end{pmatrix}.
$$

由归纳假设，存在 $n - 1$ 阶正交矩阵 $U_1$ 及 $n - 1$ 阶对角矩阵 $\Lambda_1$ 使得 $U_1^T A_1 U_1 = \Lambda_1$。令

$$
U = U_0 \begin{pmatrix} 1 & 0 \\ 0 & U_1 \end{pmatrix}.
$$

因为两个正交矩阵的乘积仍是正交矩阵，$U$ 是 $n$ 阶正交矩阵，且

$$
U^T A U = \begin{pmatrix} 1 & 0 \\ 0 & U_1^T \end{pmatrix} U_0^T A U_0 \begin{pmatrix} 1 & 0 \\ 0 & U_1 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & U_1^T \end{pmatrix} \begin{pmatrix} \lambda_1 & 0 \\ 0 & A_1 \end{pmatrix} \begin{pmatrix} 1 & 0 \\ 0 & U_1 \end{pmatrix} = \begin{pmatrix} \lambda_1 & 0 \\ 0 & \Lambda_1 \end{pmatrix},
$$

为对角矩阵。由数学归纳法，定理对一切 $n \geqslant 1$ 成立。

### 5.3 正交对角化的计算步骤与例题

实际求正交矩阵 $U$ 与对角矩阵 $\Lambda$ 使 $U^T A U = \Lambda$ 时，不需要按定理 8.5.4 的归纳证明逐步降阶，而是直接利用特征子空间之间的自动正交性：

1. **求全部特征值与各特征子空间的基**：求出 $A$ 的全部互异实特征值 $\lambda_1, \lambda_2, \dots, \lambda_s$，并分别求出 $(\lambda_i E - A)X = \theta$ 的一组实基础解系 $\xi_{i1}, \xi_{i2}, \dots, \xi_{i r_i}$（$r_i = n - r(\lambda_i E - A)$，由定理 8.5.4 与定理 8.4.1，必有 $r_1 + \cdots + r_s = n$）。
2. **在每个特征子空间内正交单位化**：对每个 $\lambda_i$，利用 Schmidt 正交化方法将 $\xi_{i1}, \dots, \xi_{i r_i}$ 改造为 $V_{\lambda_i}$ 的标准正交基 $\eta_{i1}, \dots, \eta_{i r_i}$（单重特征值只需直接单位化）。由性质 8.5.3，不同特征子空间的向量天然正交，因此合在一起的 $\eta_{11}, \dots, \eta_{1 r_1}, \dots, \eta_{s1}, \dots, \eta_{s r_s}$ 构成 $\mathbb{R}^n$ 的标准正交基。
3. **拼装 $U$ 与 $\Lambda$**：令

    $$
    U = (\eta_{11}, \dots, \eta_{1 r_1}, \dots, \eta_{s1}, \dots, \eta_{s r_s}), \qquad \Lambda = \operatorname{diag}(\underbrace{\lambda_1, \dots, \lambda_1}_{r_1 \text{ 个}}, \dots, \underbrace{\lambda_s, \dots, \lambda_s}_{r_s \text{ 个}}),
    $$

    则 $U$ 为正交矩阵且 $U^T A U = \Lambda$。

!!! remark math-env unnumbered "注（顺序匹配与正交化范围）"
    与一般对角化相同，$U$ 的列向量次序必须与 $\Lambda$ 主对角线上的特征值一一对应。由于不同特征值的特征向量已经自动正交，第 2 步中只需对重特征值对应的基础解系各自做 Schmidt 正交化，切勿把不同特征值的特征向量混在一起做正交化（否则会破坏特征向量性质）。

!!! example math-env numbered "例 8.5.1（三阶实对称矩阵的正交对角化）"
    设实对称矩阵

    $$
    A = \begin{pmatrix}
    0 & -1 & 1 \\
    -1 & 0 & 1 \\
    1 & 1 & 0
    \end{pmatrix},
    $$

    求一个正交矩阵 $U$ 及对角矩阵 $\Lambda$，使得 $U^T A U = \Lambda$。

    *解*：先计算特征多项式：

    $$
    |\lambda E - A| = \begin{vmatrix}
    \lambda & 1 & -1 \\
    1 & \lambda & -1 \\
    -1 & -1 & \lambda
    \end{vmatrix} = (\lambda - 1)^2(\lambda + 2).
    $$

    得 $A$ 的特征值为 $\lambda_1 = -2$，$\lambda_2 = \lambda_3 = 1$。

    对 $\lambda_1 = -2$，解 $(-2E - A)X = \theta$，得一组基础解系 $\xi_1 = (1, 1, -1)^T$。将其单位化得

    $$
    \eta_1 = \frac{1}{\sqrt{3}}\begin{pmatrix} 1 \\ 1 \\ -1 \end{pmatrix}.
    $$

    对 $\lambda_2 = \lambda_3 = 1$，解 $(E - A)X = \theta$（等价于 $x_1 + x_2 - x_3 = 0$），得一组基础解系

    $$
    \xi_2 = \begin{pmatrix} 1 \\ -1 \\ 0 \end{pmatrix}, \qquad \xi_3 = \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}.
    $$

    对 $\xi_2, \xi_3$ 进行 Schmidt 正交化：令 $\beta_2 = \xi_2 = (1, -1, 0)^T$，

    $$
    \beta_3 = \xi_3 - \frac{(\xi_3, \beta_2)}{(\beta_2, \beta_2)}\beta_2 = \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix} - \frac{1}{2}\begin{pmatrix} 1 \\ -1 \\ 0 \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 1 \\ 1 \\ 2 \end{pmatrix}.
    $$

    将 $\beta_2, \beta_3$ 单位化得

    $$
    \eta_2 = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 \\ -1 \\ 0 \end{pmatrix}, \qquad \eta_3 = \frac{1}{\sqrt{6}}\begin{pmatrix} 1 \\ 1 \\ 2 \end{pmatrix}.
    $$

    检验易见 $\eta_1, \eta_2, \eta_3$ 两两正交且为单位向量。令

    $$
    U = (\eta_1, \eta_2, \eta_3) = \begin{pmatrix}
    \frac{1}{\sqrt{3}} & \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{6}} \\
    \frac{1}{\sqrt{3}} & -\frac{1}{\sqrt{2}} & \frac{1}{\sqrt{6}} \\
    -\frac{1}{\sqrt{3}} & 0 & \frac{2}{\sqrt{6}}
    \end{pmatrix},
    $$

    则 $U$ 为正交矩阵，且

    $$
    U^T A U = \begin{pmatrix}
    -2 & 0 & 0 \\
    0 & 1 & 0 \\
    0 & 0 & 1
    \end{pmatrix} = \Lambda.
    $$

最后将一般方阵的相似对角化与实对称矩阵的正交相似对角化对照汇总如下：

| 对比项目 | 一般方阵 $A \in \mathbb{F}^{n \times n}$ | 实对称矩阵 $A \in \mathbb{R}^{n \times n}$（$A^T = A$） |
| :--- | :--- | :--- |
| 特征值所在数域 | 未必全在 $\mathbb{F}$ 中 | 全部为实数 |
| 是否必可对角化 | 未必（需检验几何重数等于代数重数） | 恒可对角化 |
| 不同特征值的特征向量 | 线性无关（未必正交） | 两两正交 |
| 相似变换矩阵 | 可逆矩阵 $M$（$M^{-1}AM = \Lambda$） | 正交矩阵 $U$（$U^T A U = \Lambda$） |
| 关键计算步骤 | 求各特征子空间基并直接拼装 | 求各特征子空间基，再在各子空间内正交单位化 |

---

## 参考资料

1. 盛为民、李方主编：《高等代数与解析几何》（上册），科学出版社，2024 年第 1 版，第 8 章（第 208–228 页）。
