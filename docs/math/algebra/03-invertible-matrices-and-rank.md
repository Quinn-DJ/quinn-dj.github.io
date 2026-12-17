---
title: 可逆矩阵与矩阵的秩
up: 02-determinants.md
tags:
  - 高等代数
  - 矩阵
  - 矩阵的秩
  - 线性方程组
---

# 第3章：可逆矩阵与矩阵的秩

> 可逆矩阵将数的除法推广到矩阵，初等矩阵将初等变换转化为矩阵乘法，分块运算则把高阶矩阵拆解为低阶子块处理。本章引入矩阵的秩并建立标准形与非零子式两种等价刻画，据此给出线性方程组有解性的完整判别与矩阵运算下的秩不等式，为后续[线性空间](06-linear-spaces.md)与线性变换理论奠定核心工具。

!!! note math-env unnumbered "记号约定"
    若没有特别说明，本章采用以下记号：

    - $\mathbb{F}$ 表示数域，$\mathbb{F}^{m \times n}$ 表示数域 $\mathbb{F}$ 上全体 $m \times n$ 矩阵构成的集合。
    - $E$ 或 $E_n$ 表示 $n$ 阶单位矩阵，$O$ 表示零矩阵，$|A|$ 表示方阵 $A$ 的行列式。
    - $A^{-1}$ 表示可逆方阵 $A$ 的逆矩阵，$A^*$ 表示 $n$ 阶方阵（$n \geqslant 2$）的伴随矩阵，$r(A)$ 表示矩阵 $A$ 的秩。
    - $A \cong B$ 表示同型矩阵 $A$ 与 $B$ 等价。

---

## 1. 可逆矩阵

在数域中，除以非零数 $a$ 等价于乘以它的倒数 $a^{-1}$。矩阵中承担这一角色的概念是逆矩阵。

### 1.1 定义与唯一性

!!! definition math-env numbered "定义 3.1.1（可逆矩阵与逆矩阵）"
    设 $A \in \mathbb{F}^{n \times n}$，$E$ 为 $n$ 阶单位矩阵。若存在方阵 $B \in \mathbb{F}^{n \times n}$ 使得

    $$
    AB = BA = E,
    $$

    则称 $A$ **可逆（invertible）**或**非奇异（nonsingular）**，称 $B$ 为 $A$ 的**逆矩阵（inverse matrix）**。若对所有 $B \in \mathbb{F}^{n \times n}$ 上式均不成立，则称 $A$ **不可逆**或**奇异（singular）**。

由定义对称性可见，若 $AB = BA = E$，则 $A$ 与 $B$ 互为逆矩阵。

!!! theorem math-env numbered "定理 3.1.1（逆矩阵的唯一性）"
    若数域 $\mathbb{F}$ 上的 $n$ 阶方阵 $A$ 可逆，则 $A$ 的逆矩阵唯一。

*证明*：设 $B, C \in \mathbb{F}^{n \times n}$ 均满足 $AB = BA = E$ 且 $AC = CA = E$，利用矩阵乘法结合律得

$$
B = BE = B(AC) = (AB)C = EC = C.
$$

故逆矩阵唯一，记作 $A^{-1}$。

### 1.2 伴随矩阵与可逆判别

对于 $n$ 阶方阵 $A = (a_{ij})$（$n \geqslant 2$），设 $A_{ij}$ 是元素 $a_{ij}$ 的代数余子式（参见[第2章](02-determinants.md)），构造矩阵

$$
A^* = \begin{pmatrix}
A_{11} & A_{21} & \cdots & A_{n1} \\
A_{12} & A_{22} & \cdots & A_{n2} \\
\vdots & \vdots & & \vdots \\
A_{1n} & A_{2n} & \cdots & A_{nn}
\end{pmatrix},
$$

称为 $A$ 的**伴随矩阵（adjugate matrix）**。注意 $A^*$ 的第 $(i, j)$ 位置放置的是第 $(j, i)$ 元素的代数余子式 $A_{ji}$，即代数余子式矩阵的转置。伴随矩阵通常只对二阶及以上的方阵定义。

由行列式按行（列）展开定理及其推论，直接计算乘积即得伴随矩阵的基本恒等式：

$$
AA^* = A^*A = |A|E.
$$

!!! theorem math-env numbered "定理 3.1.2（方阵可逆的行列式判别法）"
    设 $A \in \mathbb{F}^{n \times n}$，则 $A$ 可逆当且仅当 $|A| \neq 0$。当 $|A| \neq 0$ 且 $n \geqslant 2$ 时，

    $$
    A^{-1} = \frac{1}{|A|} A^*.
    $$

*证明*：若 $A$ 可逆，存在 $B \in \mathbb{F}^{n \times n}$ 使 $AB = E$，两边取行列式得 $|A||B| = |E| = 1$，故 $|A| \neq 0$。反之，若 $|A| \neq 0$，由 $AA^* = A^*A = |A|E$ 两边同除 $|A|$，得

$$
A\left(\frac{1}{|A|}A^*\right) = \left(\frac{1}{|A|}A^*\right)A = E,
$$

故 $A$ 可逆且 $A^{-1} = \frac{1}{|A|}A^*$（当 $n = 1$ 时，$A = (a_{11})$ 可逆当且仅当 $a_{11} \neq 0$，其逆为 $(a_{11}^{-1})$）。

!!! theorem math-env numbered "定理 3.1.3（单侧逆即双侧逆）"
    设 $A, B \in \mathbb{F}^{n \times n}$。若 $AB = E$ 或 $BA = E$，则 $A$ 可逆且 $A^{-1} = B$。

*证明*：无论 $AB = E$ 还是 $BA = E$，取行列式均有 $|A||B| = 1$，故 $|A| \neq 0$，$A^{-1}$ 存在。若 $AB = E$，左乘 $A^{-1}$ 得 $B = A^{-1}E = A^{-1}$；若 $BA = E$，右乘 $A^{-1}$ 同样得 $B = A^{-1}$。

定理 3.1.3 表明，验证同阶方阵 $B$ 是否为 $A$ 的逆矩阵时，只需检验 $AB = E$ 与 $BA = E$ 中的一个等式即可。

### 1.3 逆矩阵的运算规律

设 $A, B \in \mathbb{F}^{n \times n}$ 均可逆，$k \in \mathbb{F} \setminus \{0\}$，则以下运算规律成立：

1. $(A^{-1})^{-1} = A$；
2. $(AB)^{-1} = B^{-1}A^{-1}$（乘积求逆时顺序颠倒，可推广到有限个可逆阵之积）；
3. $(kA)^{-1} = \frac{1}{k} A^{-1}$；
4. $(A^T)^{-1} = (A^{-1})^T$；
5. $|A^{-1}| = |A|^{-1}$。

!!! example math-env numbered "例 3.1.1（二阶矩阵求逆与矩阵方程）"
    设 $A = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}$，$B = \begin{pmatrix} 1 & 2 \\ 1 & 4 \end{pmatrix}$，$C = \begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix}$，求 $A^{-1}$ 及满足 $BXA = C$ 的矩阵 $X$。

    *解*：$|A| = 2 \times 3 - 1 \times 5 = 1 \neq 0$，由伴随矩阵公式得

    $$
    A^{-1} = \frac{1}{1}\begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix} = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}.
    $$

    又 $|B| = 4 - 2 = 2 \neq 0$，故 $B^{-1} = \frac{1}{2}\begin{pmatrix} 4 & -2 \\ -1 & 1 \end{pmatrix}$。在 $BXA = C$ 两端分别左乘 $B^{-1}$、右乘 $A^{-1}$，得

    $$
    X = B^{-1}CA^{-1} = \frac{1}{2}\begin{pmatrix} 4 & -2 \\ -1 & 1 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix}\begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 8 & -2 \\ -2 & 2 \end{pmatrix}\begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix} = \begin{pmatrix} 17 & -6 \\ -8 & 3 \end{pmatrix}.
    $$

!!! example math-env numbered "例 3.1.2（Cramer 法则的矩阵形式）"
    设 $A \in \mathbb{F}^{n \times n}$ 且 $|A| \neq 0$，$b = (b_1, b_2, \dots, b_n)^T \in \mathbb{F}^{n \times 1}$，求 $X \in \mathbb{F}^{n \times 1}$ 使得 $AX = b$。

    *解*：因 $|A| \neq 0$，$A$ 可逆。令 $X_0 = A^{-1}b$，则 $AX_0 = (AA^{-1})b = b$。若另有 $AY = b$，两端左乘 $A^{-1}$ 即得 $Y = A^{-1}b = X_0$，故解唯一。将 $A^{-1} = \frac{1}{|A|}A^*$ 代入 $X_0 = A^{-1}b$，第 $i$ 个分量为

    $$
    x_i = \frac{1}{|A|}\left(b_1 A_{1i} + b_2 A_{2i} + \cdots + b_n A_{ni}\right) = \frac{|A_i|}{|A|} \qquad (i = 1, 2, \dots, n),
    $$

    其中 $A_i$ 是将 $A$ 的第 $i$ 列替换为 $b$ 所得矩阵。这正是 Cramer 法则的矩阵推导。

---

## 2. 矩阵的初等变换与矩阵乘法

本节将[第1章](01-linear-systems-and-matrices.md)中的矩阵初等变换翻译为矩阵乘法，由此给出矩阵标准形与可逆矩阵的等价刻画。

### 2.1 初等矩阵及其性质

!!! definition math-env numbered "定义 3.2.1（初等矩阵）"
    对 $n$ 阶单位矩阵 $E$ 实施一次初等行（或列）变换所得到的矩阵称为**初等矩阵（elementary matrix）**。按变换类型分为三类：

    1. **第一型初等矩阵 $E_{ij}$**：互换 $E$ 的第 $i$ 行与第 $j$ 行（或第 $i$ 列与第 $j$ 列）所得矩阵；
    2. **第二型初等矩阵 $E_i(k)$**（$k \neq 0$）：以非零常数 $k$ 乘以 $E$ 的第 $i$ 行（或第 $i$ 列）所得矩阵；
    3. **第三型初等矩阵 $E_{ij}(k)$**（$i \neq j$）：将 $E$ 的第 $j$ 行的 $k$ 倍加到第 $i$ 行（或第 $i$ 列的 $k$ 倍加到第 $j$ 列）所得矩阵。

三类初等矩阵的矩阵形态、行列式与逆矩阵汇总如下：

| 类型 | 记号 | 对应行变换 | 对应列变换 | 行列式 | 逆矩阵 |
|------|------|------------|------------|--------|--------|
| 第一型（互换） | $E_{ij}$ | $R_{ij}$ | $C_{ij}$ | $-1$ | $E_{ij}$ |
| 第二型（倍乘） | $E_i(k)\ (k \neq 0)$ | $kR_i$ | $kC_i$ | $k$ | $E_i(k^{-1})$ |
| 第三型（倍加） | $E_{ij}(k)\ (i \neq j)$ | $R_i + kR_j$ | $C_j + kC_i$ | $1$ | $E_{ij}(-k)$ |

由于 $E_{ij}(0) = E$，单位矩阵本身也是初等矩阵。

!!! proposition math-env numbered "性质 3.2.1（初等矩阵的可逆性）"
    所有初等矩阵均可逆，且其逆矩阵仍是同类型的初等矩阵：

    $$
    E_{ij}^{-1} = E_{ij}, \qquad E_i(k)^{-1} = E_i\left(\frac{1}{k}\right)\ (k \neq 0), \qquad E_{ij}(k)^{-1} = E_{ij}(-k).
    $$

    也就是说，初等变换与其逆变换对应的初等矩阵互为逆矩阵。

!!! theorem math-env numbered "定理 3.2.2（初等变换与初等矩阵乘法）"
    对矩阵 $A \in \mathbb{F}^{m \times n}$ 实施一次初等行（或列）变换所得的新矩阵，等于用该初等变换对应的 $m$ 阶（或 $n$ 阶）初等矩阵左乘（或右乘）$A$ 所得的乘积。

*证明要点*：将 $A$ 按行分块写成 $A = (\alpha_1^T, \alpha_2^T, \dots, \alpha_m^T)^T$（其中 $\alpha_t^T$ 为 $A$ 的第 $t$ 行）。直接按分块乘法计算：
- $E_{ij}A$ 交换 $\alpha_i^T$ 与 $\alpha_j^T$；
- $E_i(k)A$ 将第 $i$ 行变为 $k\alpha_i^T$；
- $E_{ij}(k)A$ 将第 $i$ 行变为 $\alpha_i^T + k\alpha_j^T$。

对初等列变换，将 $A$ 按列分块右乘 $n$ 阶初等矩阵同理可证。

### 2.2 矩阵的标准形与可逆矩阵的等价刻画

结合 Gauss 消元法与列消元，任意矩阵 $A \in \mathbb{F}^{m \times n}$ 经初等行变换与列互换可化为阶梯形，再用初等列变换消去非主元列的元素，最终可化为只含 $r$ 个主对角线元素 $1$、其余全为 $0$ 的分块矩阵。用定理 3.2.2 写成矩阵乘积形式，即得下述定理。

!!! theorem math-env numbered "定理 3.2.3（矩阵化为标准形）"
    对任意 $A \in \mathbb{F}^{m \times n}$，存在正整数 $s, t$ 及 $m$ 阶初等矩阵 $P_1, \dots, P_s$ 与 $n$ 阶初等矩阵 $Q_1, \dots, Q_t$，使得

    $$
    P_1 \cdots P_s A Q_1 \cdots Q_t = \begin{pmatrix} E_r & O \\ O & O \end{pmatrix}.
    $$

    右端矩阵称为 $A$ 的**标准形（canonical form）**。

第 4 节将证明标准形中的非负整数 $r$ 由 $A$ 唯一决定，并记作 $r(A)$。当 $A$ 为 $n$ 阶方阵时，标准形给出了可逆矩阵的完整等价刻画。

!!! theorem math-env numbered "定理 3.2.4（方阵可逆的等价条件）"
    设 $A \in \mathbb{F}^{n \times n}$，则下列六个命题等价：

    1. $r(A) = n$（称 $A$ 为**满秩矩阵**）；
    2. $A$ 可逆；
    3. 存在正整数 $l$ 及 $n$ 阶初等矩阵 $R_1, \dots, R_l$ 使得 $R_1 \cdots R_l A = E$；
    4. $A$ 可表示为有限个初等矩阵的乘积；
    5. 存在正整数 $l$ 及 $n$ 阶初等矩阵 $R_1, \dots, R_l$ 使得 $A R_1 \cdots R_l = E$；
    6. 存在可逆矩阵 $P, Q \in \mathbb{F}^{n \times n}$ 使得 $PAQ = E$。

*证明*：按 $(1) \Rightarrow (2) \Rightarrow (3) \Rightarrow (4) \Rightarrow (5) \Rightarrow (6) \Rightarrow (1)$ 循环证明：
- $(1) \Rightarrow (2)$：由 $P_1 \cdots P_s A Q_1 \cdots Q_t = E$ 及初等矩阵均可逆，得 $A = P_s^{-1} \cdots P_1^{-1} Q_t^{-1} \cdots Q_1^{-1}$，故 $A$ 可逆。
- $(2) \Rightarrow (3)$：若 $r(A) = r < n$，则 $P_1 \cdots P_s A Q_1 \cdots Q_t = \begin{pmatrix} E_r & O \\ O & O \end{pmatrix}$ 不可逆，与左侧各因子均可逆矛盾，故 $r = n$。从而 $P_1 \cdots P_s A = Q_t^{-1} \cdots Q_1^{-1}$，左乘 $Q_1 \cdots Q_t$ 即得 $Q_1 \cdots Q_t P_1 \cdots P_s A = E$。
- $(3) \Rightarrow (4)$：由 $R_1 \cdots R_l A = E$ 得 $A = R_l^{-1} \cdots R_1^{-1}$，由性质 3.2.1 知各 $R_i^{-1}$ 仍为初等矩阵。
- $(4) \Rightarrow (5)$：若 $A = S_1 \cdots S_l$，则 $A S_l^{-1} \cdots S_1^{-1} = E$。
- $(5) \Rightarrow (6)$：取 $P = E$，$Q = R_1 \cdots R_l$，显然 $P, Q$ 可逆且 $PAQ = E$。
- $(6) \Rightarrow (1)$：由 $PAQ = E$ 得 $A = P^{-1}Q^{-1}$ 可逆，如 $(2) \Rightarrow (3)$ 所示，若 $r < n$ 将导出矛盾，故 $r(A) = n$。

---

## 3. 分块矩阵的运算

将矩阵用若干条横线和竖线划分为若干子块，把每个子块视作单个“元素”进行运算，这就是**分块矩阵（block matrix）**方法。对结构稀疏或含大量单位块、零块的矩阵，分块能大幅简化计算与证明。

### 3.1 分块矩阵的和、差、数乘与乘积

设 $A, B \in \mathbb{F}^{m \times n}$ 按**完全相同**的行、列方式分块为 $A = (A_{ij})_{s \times t}$、$B = (B_{ij})_{s \times t}$，其中 $A_{ij}, B_{ij}$ 均为 $m_i \times n_j$ 子块（$\sum_{i=1}^s m_i = m$，$\sum_{j=1}^t n_j = n$），则

$$
A \pm B = (A_{ij} \pm B_{ij})_{s \times t}, \qquad kA = (kA_{ij})_{s \times t}\ (k \in \mathbb{F}).
$$

设 $A \in \mathbb{F}^{m \times s}$ 与 $B \in \mathbb{F}^{s \times n}$ 分别分块为 $A = (A_{ij})_{p \times t}$ 与 $B = (B_{jk})_{t \times q}$，要求**左矩阵 $A$ 的列分块方式与右矩阵 $B$ 的行分块方式一致**（即 $A_{ij}$ 为 $m_i \times s_j$ 矩阵，$B_{jk}$ 为 $s_j \times n_k$ 矩阵），则分块乘积为 $AB = (C_{ik})_{p \times q}$，其中

$$
C_{ik} = \sum_{j=1}^t A_{ij} B_{jk} \qquad (i = 1, \dots, p;\ k = 1, \dots, q).
$$

直接按元素展开可验证，分块运算结果与不分块直接运算完全相同，且矩阵加减、数乘与乘法的运算律对分块矩阵照样成立。

!!! example math-env numbered "例 3.3.1（对角矩阵的左乘与右乘）"
    设 $B = \operatorname{diag}(\lambda_1, \lambda_2, \dots, \lambda_m)$，$C = \operatorname{diag}(\mu_1, \mu_2, \dots, \mu_n)$，$A \in \mathbb{F}^{m \times n}$。将 $A$ 分别按行分块为 $A = (\alpha_1^T, \dots, \alpha_m^T)^T$ 和按列分块为 $A = (\beta_1, \dots, \beta_n)$，则

    $$
    BA = \begin{pmatrix} \lambda_1 \alpha_1^T \\ \lambda_2 \alpha_2^T \\ \vdots \\ \lambda_m \alpha_m^T \end{pmatrix}, \qquad AC = (\mu_1 \beta_1,\ \mu_2 \beta_2,\ \dots,\ \mu_n \beta_n).
    $$

    可见左乘对角阵相当于用对角元分别数乘各行，右乘对角阵相当于用对角元分别数乘各列。

!!! example math-env numbered "例 3.3.2（利用分块计算乘积）"
    设

    $$
    A = \begin{pmatrix}
    1 & 0 & 1 & 3 \\
    0 & 1 & 2 & 4 \\
    0 & 0 & -1 & 0 \\
    0 & 0 & 0 & -1
    \end{pmatrix}, \qquad
    B = \begin{pmatrix}
    1 & 2 & 0 & 0 \\
    2 & 0 & 0 & 0 \\
    6 & 3 & 1 & 0 \\
    0 & -2 & 0 & 1
    \end{pmatrix},
    $$

    按 $2 \times 2$ 子块分块计算 $AB$。

    *解*：记 $A_1 = \begin{pmatrix} 1 & 3 \\ 2 & 4 \end{pmatrix}$，$B_1 = \begin{pmatrix} 1 & 2 \\ 2 & 0 \end{pmatrix}$，$B_2 = \begin{pmatrix} 6 & 3 \\ 0 & -2 \end{pmatrix}$，则 $A = \begin{pmatrix} E_2 & A_1 \\ O & -E_2 \end{pmatrix}$，$B = \begin{pmatrix} B_1 & O \\ B_2 & E_2 \end{pmatrix}$。由分块乘法得

    $$
    AB = \begin{pmatrix} B_1 + A_1 B_2 & A_1 \\ -B_2 & -E_2 \end{pmatrix}.
    $$

    只需计算一个二阶乘积 $A_1 B_2 = \begin{pmatrix} 6 & -3 \\ 12 & -2 \end{pmatrix}$，于是 $B_1 + A_1 B_2 = \begin{pmatrix} 7 & -1 \\ 14 & -2 \end{pmatrix}$，从而

    $$
    AB = \begin{pmatrix}
    7 & -1 & 1 & 3 \\
    14 & -2 & 2 & 4 \\
    -6 & -3 & -1 & 0 \\
    0 & 2 & 0 & -1
    \end{pmatrix}.
    $$

### 3.2 分块矩阵的转置

设 $A = (A_{ij})_{s \times t}$，则其转置不仅要交换子块的行、列位置，还要对每个子块自身取转置：

$$
A^T = \begin{pmatrix}
A_{11}^T & A_{21}^T & \cdots & A_{s1}^T \\
A_{12}^T & A_{22}^T & \cdots & A_{s2}^T \\
\vdots & \vdots & & \vdots \\
A_{1t}^T & A_{2t}^T & \cdots & A_{st}^T
\end{pmatrix}.
$$

!!! example math-env numbered "例 3.3.3（按列分块计算 $AA^T$ 与 $A^TA$）"
    将 $A \in \mathbb{F}^{m \times n}$ 按列分块为 $A = (\alpha_1, \alpha_2, \dots, \alpha_n)$，则 $A^T = (\alpha_1^T, \alpha_2^T, \dots, \alpha_n^T)^T$。由分块乘法得

    $$
    AA^T = \alpha_1 \alpha_1^T + \alpha_2 \alpha_2^T + \cdots + \alpha_n \alpha_n^T, \qquad
    A^T A = \begin{pmatrix}
    \alpha_1^T \alpha_1 & \alpha_1^T \alpha_2 & \cdots & \alpha_1^T \alpha_n \\
    \alpha_2^T \alpha_1 & \alpha_2^T \alpha_2 & \cdots & \alpha_2^T \alpha_n \\
    \vdots & \vdots & & \vdots \\
    \alpha_n^T \alpha_1 & \alpha_n^T \alpha_2 & \cdots & \alpha_n^T \alpha_n
    \end{pmatrix}.
    $$

    其中 $AA^T$ 是 $n$ 个秩不超过 $1$ 的 $m$ 阶矩阵之和，而 $A^TA$ 的 $(i, j)$ 元素是列向量 $\alpha_i$ 与 $\alpha_j$ 的点积。

### 3.3 分块矩阵的求逆

对于具有零子块的特殊方阵，设出分块逆矩阵并用待定子块求解方程组，常能直接写出逆矩阵公式。

!!! example math-env numbered "例 3.3.4（分块下三角矩阵的求逆）"
    设 $A \in \mathbb{F}^{r \times r}$ 与 $B \in \mathbb{F}^{s \times s}$ 均可逆，$C \in \mathbb{F}^{s \times r}$，证明 $\begin{pmatrix} A & O \\ C & B \end{pmatrix}$ 可逆并求其逆。

    *解*：由 Laplace 展开，行列式 $\begin{vmatrix} A & O \\ C & B \end{vmatrix} = |A||B| \neq 0$，故矩阵可逆。设其逆为 $\begin{pmatrix} X_{11} & X_{12} \\ X_{21} & X_{22} \end{pmatrix}$，按定义有

    $$
    \begin{pmatrix} A & O \\ C & B \end{pmatrix}
    \begin{pmatrix} X_{11} & X_{12} \\ X_{21} & X_{22} \end{pmatrix}
    = \begin{pmatrix} E_r & O \\ O & E_s \end{pmatrix},
    $$

    展开得四个子块方程：$AX_{11} = E_r$，$AX_{12} = O$，$CX_{11} + BX_{21} = O$，$CX_{12} + BX_{22} = E_s$。依次解得 $X_{11} = A^{-1}$，$X_{12} = O$，$X_{22} = B^{-1}$，$X_{21} = -B^{-1}CA^{-1}$，因此

    $$
    \begin{pmatrix} A & O \\ C & B \end{pmatrix}^{-1} = \begin{pmatrix} A^{-1} & O \\ -B^{-1}CA^{-1} & B^{-1} \end{pmatrix}.
    $$

!!! remark math-env unnumbered "注（常用分块矩阵求逆公式）"
    同理可证以下两个常用公式（其中 $A, B$ 为可逆方阵）：

    $$
    \begin{pmatrix} A & C \\ O & B \end{pmatrix}^{-1} = \begin{pmatrix} A^{-1} & -A^{-1}CB^{-1} \\ O & B^{-1} \end{pmatrix}, \qquad
    \begin{pmatrix} O & A \\ B & O \end{pmatrix}^{-1} = \begin{pmatrix} O & B^{-1} \\ A^{-1} & O \end{pmatrix}.
    $$

### 3.4 准对角阵及其运算

设 $A \in \mathbb{F}^{n \times n}$ 可分块为

$$
A = \begin{pmatrix}
A_1 & & & \\
& A_2 & & \\
& & \ddots & \\
& & & A_s
\end{pmatrix} = \operatorname{diag}(A_1, A_2, \dots, A_s),
$$

其中每个 $A_i \in \mathbb{F}^{n_i \times n_i}$ 为方阵（$\sum_{i=1}^s n_i = n$），非对角子块全为零矩阵，则称 $A$ 为**准对角阵（quasi-diagonal matrix）**或**分块对角阵（block diagonal matrix）**。

当两个准对角阵 $A = \operatorname{diag}(A_1, \dots, A_s)$ 与 $B = \operatorname{diag}(B_1, \dots, B_s)$ 的对应对角块同阶时，运算完全逐块进行：
1. $A \pm B = \operatorname{diag}(A_1 \pm B_1, \dots, A_s \pm B_s)$；
2. $AB = \operatorname{diag}(A_1 B_1, \dots, A_s B_s)$；
3. $|A| = |A_1||A_2|\cdots|A_s|$；当所有 $|A_i| \neq 0$ 时，$A$ 可逆且 $A^{-1} = \operatorname{diag}(A_1^{-1}, \dots, A_s^{-1})$。

---

## 4. 矩阵的秩

矩阵的秩衡量矩阵所含“独立信息”的多少，它首先通过标准形的唯一性来严格定义。

### 4.1 标准形的唯一性与秩的定义

!!! theorem math-env numbered "定理 3.4.1（标准形的唯一性）"
    任意矩阵 $A \in \mathbb{F}^{m \times n}$ 的标准形是唯一的。

*证明*：只需证标准形中单位子块的阶数 $r$ 唯一。设 $A$ 既等价于 $\begin{pmatrix} E_r & O \\ O & O \end{pmatrix}$，又等价于 $\begin{pmatrix} E_s & O \\ O & O \end{pmatrix}$，即存在可逆阵 $P_1, P_2 \in \mathbb{F}^{m \times m}$ 与 $Q_1, Q_2 \in \mathbb{F}^{n \times n}$ 使

$$
P_1 \begin{pmatrix} E_r & O \\ O & O \end{pmatrix} Q_1 = A = P_2 \begin{pmatrix} E_s & O \\ O & O \end{pmatrix} Q_2.
$$

不妨反设 $s > r$。令可逆阵 $M = P_2^{-1}P_1$，$N = Q_2 Q_1^{-1}$，则

$$
M \begin{pmatrix} E_r & O \\ O & O \end{pmatrix} = \begin{pmatrix} E_s & O \\ O & O \end{pmatrix} N.
$$

将 $M$ 按行分成 $s$ 与 $m-s$、按列分成 $r$ 与 $m-r$，将 $N$ 按行、列均分成 $s$ 与 $n-s$：

$$
M = \begin{pmatrix} M_{11} & M_{12} \\ M_{21} & M_{22} \end{pmatrix}, \qquad
N = \begin{pmatrix} N_{11} & N_{12} \\ N_{21} & N_{22} \end{pmatrix}.
$$

代入上式比较各子块，得

$$
\begin{pmatrix} M_{11} & O_{s \times (n-r)} \\ M_{21} & O_{(m-s) \times (n-r)} \end{pmatrix}
= \begin{pmatrix} N_{11} & N_{12} \\ O_{(m-s) \times s} & O_{(m-s) \times (n-s)} \end{pmatrix}.
$$

由此推出 $N_{12} = O$，且 $N_{11} = (M_{11},\ O_{s \times (s-r)})$（因 $s > r$，右侧至少有一列全为零）。从而 $N = \begin{pmatrix} (M_{11}, O) & O \\ N_{21} & N_{22} \end{pmatrix}$。记 $N^{-1} = \begin{pmatrix} L_{11} & L_{12} \\ L_{21} & L_{22} \end{pmatrix}$，由 $LN = E_n$ 得 $L_{11}(M_{11}, O) = E_s$，但左端最后一列全为零，不可能等于 $E_s$，矛盾。故 $s \leqslant r$，对称地 $r \leqslant s$，即 $r = s$。

!!! definition math-env numbered "定义 3.4.1（矩阵的秩）"
    若 $B = \begin{pmatrix} E_r & O \\ O & O \end{pmatrix}$ 是矩阵 $A \in \mathbb{F}^{m \times n}$ 的标准形，称 $r$ 为 $A$ 的**秩（rank）**，记作 $r(A) = r$。

显然 $0 \leqslant r(A) \leqslant \min\{m, n\}$，且 $r(A) = 0 \iff A = O$。

!!! theorem math-env numbered "定理 3.4.2（标准形的可逆阵分解）"
    对任意 $A \in \mathbb{F}^{m \times n}$，存在可逆矩阵 $P \in \mathbb{F}^{m \times m}$ 与 $Q \in \mathbb{F}^{n \times n}$，使得

    $$
    PAQ = \begin{pmatrix} E_r & O \\ O & O \end{pmatrix}, \qquad r = r(A).
    $$

!!! corollary math-env numbered "推论 3.4.3"
    定理 3.2.3 与定理 3.4.2 等价。

*证明要点*：由定理 3.2.3 令 $P = P_1 \cdots P_s$、$Q = Q_1 \cdots Q_t$ 即得定理 3.4.2；反之，由定理 3.2.4 将可逆阵 $P, Q$ 分解为有限个初等矩阵之积即回到定理 3.2.3。

!!! theorem math-env numbered "定理 3.4.4（初等变换的秩不变性）"
    矩阵的秩是初等变换下的不变量，即若 $A$ 可经初等变换化为 $B$，则 $r(A) = r(B)$。

*证明*：若 $C$ 是 $A$ 的标准形，由于初等变换可逆，$B$ 也可经初等变换先变为 $A$ 再变为 $C$，故 $C$ 也是 $B$ 的标准形，从而 $r(B) = r(A)$。

### 4.2 用初等变换求矩阵的秩

计算 $r(A)$ 时不必把 $A$ 一直化到标准形，只需用初等行变换将其化为**阶梯形矩阵（row echelon matrix）**：

$$
A \xrightarrow{\text{初等行变换}}
\begin{pmatrix}
c_{1, i_1} & \cdots & c_{1, i_2} & \cdots & c_{1, i_r} & \cdots & c_{1n} \\
0 & \cdots & c_{2, i_2} & \cdots & c_{2, i_r} & \cdots & c_{2n} \\
\vdots & & \vdots & \ddots & \vdots & & \vdots \\
0 & \cdots & 0 & \cdots & c_{r, i_r} & \cdots & c_{rn} \\
0 & \cdots & 0 & \cdots & 0 & \cdots & 0
\end{pmatrix},
$$

其中 $1 \leqslant i_1 < i_2 < \cdots < i_r \leqslant n$ 且 $\prod_{k=1}^r c_{k, i_k} \neq 0$。每个非零行的首个非零元素 $c_{k, i_k}$ 称为**阶梯头（pivot）**，其左侧、下侧与左下侧元素全为零。若再配合列互换，可将各阶梯头移至主对角线 $(1, 1), \dots, (r, r)$ 位置。

阶梯形矩阵的秩等于阶梯头的个数（即非零行的行数），因此仅用初等行变换化为阶梯形即可直接读出 $r(A)$，乘除法总次数为 $O(N^3)$（$N = \max\{m, n\}$）。

!!! example math-env numbered "例 3.4.1（初等行变换求矩阵的秩）"
    求矩阵 $A = \begin{pmatrix} 1 & 2 & 1 & -2 & -5 \\ 2 & 4 & 1 & -2 & -4 \\ 1 & 2 & 2 & -4 & -11 \end{pmatrix}$ 的秩。

    *解*：仅实施初等行变换：

    $$
    A \xrightarrow{\substack{R_2 - 2R_1 \\ R_3 - R_1}}
    \begin{pmatrix}
    1 & 2 & 1 & -2 & -5 \\
    0 & 0 & -1 & 2 & 6 \\
    0 & 0 & 1 & -2 & -6
    \end{pmatrix}
    \xrightarrow{\substack{R_3 + R_2 \\ (-1)R_2}}
    \begin{pmatrix}
    1 & 2 & 1 & -2 & -5 \\
    0 & 0 & 1 & -2 & -6 \\
    0 & 0 & 0 & 0 & 0
    \end{pmatrix}.
    $$

    右端已是阶梯形矩阵，阶梯头位于 $(1, 1)$ 与 $(2, 3)$，共 $2$ 个，故 $r(A) = 2$。若再交换第 $2$ 列与第 $3$ 列，两个阶梯头便位于主对角线上。

---

## 5. 逆矩阵的计算

对三阶及以上的矩阵，直接套用伴随矩阵公式需要计算 $n^2$ 个 $(n-1)$ 阶行列式，计算量过大。利用定理 3.2.4 中的初等行变换法（Gauss–Jordan 消元法）则高效得多。

### 5.1 初等变换求逆与矩阵方程求解

由定理 3.2.4，$n$ 阶方阵 $A$ 可逆当且仅当存在初等矩阵 $R_1, \dots, R_l$ 使 $R_1 \cdots R_l A = E$。该式等价于 $R_1 \cdots R_l E = A^{-1}$，合写为分块形式：

$$
R_1 \cdots R_l (A \mid E) = (E \mid A^{-1}).
$$

用初等变换语言表述：将 $A$ 与 $E$ 并排拼成 $n \times 2n$ 矩阵 $(A \mid E)$，仅实施初等行变换，当左半块 $A$ 化为单位矩阵 $E$ 时，右半块 $E$ 同步化为 $A^{-1}$：

$$
(A \mid E) \xrightarrow{\text{初等行变换}} (E \mid A^{-1}).
$$

若在化简过程中左半块出现全零行，说明 $r(A) < n$，即可直接断定 $A$ 不可逆。对称地，使用初等列变换有

$$
\begin{pmatrix} A \\ E \end{pmatrix} \xrightarrow{\text{初等列变换}} \begin{pmatrix} E \\ A^{-1} \end{pmatrix}.
$$

将右侧的 $E$ 替换为与 $A$ 同行数的矩阵 $C$，即得求解矩阵方程 $AX = C$（$A$ 可逆）的同步算法：

$$
(A \mid C) \xrightarrow{\text{初等行变换}} (E \mid A^{-1}C).
$$

类似地，对 $XA = C$ 可用初等列变换将 $\begin{pmatrix} A \\ C \end{pmatrix}$ 化为 $\begin{pmatrix} E \\ CA^{-1} \end{pmatrix}$；对 $BXA = C$（$A, B$ 可逆），可先令 $D = B^{-1}C$ 用初等行变换由 $(B \mid C)$ 求出 $D$，再用初等列变换由 $\begin{pmatrix} A \\ D \end{pmatrix}$ 求出 $X = DA^{-1}$。

!!! example math-env numbered "例 3.5.1（初等行变换求三阶矩阵的逆）"
    求矩阵 $B = \begin{pmatrix} 1 & 2 & 3 \\ 2 & 2 & 1 \\ 3 & 4 & 3 \end{pmatrix}$ 的逆矩阵。

    *解*：构造增广分块矩阵 $(B \mid E)$ 并实施初等行变换：

    $$
    \begin{aligned}
    (B \mid E) &=
    \left(\begin{array}{ccc|ccc}
    1 & 2 & 3 & 1 & 0 & 0 \\
    2 & 2 & 1 & 0 & 1 & 0 \\
    3 & 4 & 3 & 0 & 0 & 1
    \end{array}\right)
    \xrightarrow{\substack{R_2 - 2R_1 \\ R_3 - 3R_1}}
    \left(\begin{array}{ccc|ccc}
    1 & 2 & 3 & 1 & 0 & 0 \\
    0 & -2 & -5 & -2 & 1 & 0 \\
    0 & -2 & -6 & -3 & 0 & 1
    \end{array}\right) \\
    &\xrightarrow{\substack{R_3 - R_2 \\ (-1)R_3}}
    \left(\begin{array}{ccc|ccc}
    1 & 2 & 3 & 1 & 0 & 0 \\
    0 & -2 & -5 & -2 & 1 & 0 \\
    0 & 0 & 1 & 1 & 1 & -1
    \end{array}\right)
    \xrightarrow{\substack{R_1 - 3R_3 \\ R_2 + 5R_3}}
    \left(\begin{array}{ccc|ccc}
    1 & 2 & 0 & -2 & -3 & 3 \\
    0 & -2 & 0 & 3 & 6 & -5 \\
    0 & 0 & 1 & 1 & 1 & -1
    \end{array}\right) \\
    &\xrightarrow{\substack{R_1 + R_2 \\ \left(-\frac{1}{2}\right)R_2}}
    \left(\begin{array}{ccc|ccc}
    1 & 0 & 0 & 1 & 3 & -2 \\
    0 & 1 & 0 & -\frac{3}{2} & -3 & \frac{5}{2} \\
    0 & 0 & 1 & 1 & 1 & -1
    \end{array}\right).
    \end{aligned}
    $$

    因此

    $$
    B^{-1} = \begin{pmatrix}
    1 & 3 & -2 \\
    -\frac{3}{2} & -3 & \frac{5}{2} \\
    1 & 1 & -1
    \end{pmatrix}.
    $$

!!! example math-env numbered "例 3.5.2（初等变换求解矩阵方程 $BXA = C$）"
    设 $B$ 如例 3.5.1，$A = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}$，$C = \begin{pmatrix} 1 & 2 \\ 0 & 2 \\ 1 & 2 \end{pmatrix}$，求满足 $BXA = C$ 的矩阵 $X$。

    *解*：记 $D = B^{-1}C$，则 $X = DA^{-1}$。第一步对 $(B \mid C)$ 实施初等行变换（与例 3.5.1 相同的行变换步骤）：

    $$
    \left(\begin{array}{ccc|cc}
    1 & 2 & 3 & 1 & 2 \\
    2 & 2 & 1 & 0 & 2 \\
    3 & 4 & 3 & 1 & 2
    \end{array}\right)
    \xrightarrow{\text{初等行变换}}
    \left(\begin{array}{ccc|cc}
    1 & 0 & 0 & -1 & 4 \\
    0 & 1 & 0 & 1 & -4 \\
    0 & 0 & 1 & 0 & 2
    \end{array}\right),
    $$

    得 $D = \begin{pmatrix} -1 & 4 \\ 1 & -4 \\ 0 & 2 \end{pmatrix}$。第二步对 $\begin{pmatrix} A \\ D \end{pmatrix}$ 实施初等列变换：

    $$
    \begin{pmatrix}
    2 & 1 \\
    5 & 3 \\
    \hline
    -1 & 4 \\
    1 & -4 \\
    0 & 2
    \end{pmatrix}
    \xrightarrow{C_1 - 2C_2}
    \begin{pmatrix}
    0 & 1 \\
    -1 & 3 \\
    \hline
    -9 & 4 \\
    9 & -4 \\
    -4 & 2
    \end{pmatrix}
    \xrightarrow{\substack{C_2 + 3C_1 \\ (-1)C_1}}
    \begin{pmatrix}
    0 & 1 \\
    1 & 0 \\
    \hline
    9 & -23 \\
    -9 & 23 \\
    4 & -10
    \end{pmatrix}
    \xrightarrow{C_{12}}
    \begin{pmatrix}
    1 & 0 \\
    0 & 1 \\
    \hline
    -23 & 9 \\
    23 & -9 \\
    -10 & 4
    \end{pmatrix},
    $$

    故 $X = \begin{pmatrix} -23 & 9 \\ 23 & -9 \\ -10 & 4 \end{pmatrix}$。

---

## 6. 矩阵秩的等价刻画

前面通过标准形定义了矩阵的秩，本节证明它与“最高阶非零子式的阶数”完全一致，并建立矩阵的等价关系。

### 6.1 最高阶非零子式刻画

!!! lemma math-env numbered "引理 3.6.1（最高阶非零子式阶数的不变性）"
    任一矩阵的最高阶非零子式的阶数是初等变换下的不变量，即若 $A$ 可经初等变换化为 $B$，则 $A$ 与 $B$ 的最高阶非零子式的阶数相等。

*证明要点*：设 $r, t$ 分别是 $A, B$ 的最高阶非零子式的阶数。对三种初等行变换 $A \to B$ 逐一考察 $B$ 的任意 $k$ 阶子式（$k > r$）：
1. **互换 $R_{ij}$**：$B$ 的任意 $k$ 阶子式要么不含第 $i, j$ 行（即 $A$ 的 $k$ 阶子式），要么同时含第 $i, j$ 行（即 $A$ 的 $k$ 阶子式换两行），要么只含其中一行（经若干次行互换变为 $A$ 的 $k$ 阶子式）。因 $A$ 的所有 $k$ 阶子式均为 $0$，故 $B$ 的所有 $k$ 阶子式也为 $0$，从而 $t \leqslant r$。
2. **倍乘 $kR_i$（$k \neq 0$）**：$B$ 的子式或者等于 $A$ 的同阶子式，或者等于 $A$ 的同阶子式乘以非零常数 $k$，故 $t \leqslant r$。
3. **倍加 $R_i + kR_j$**：若子式不含第 $i$ 行，它就是 $A$ 的子式；若含第 $i$ 行，按行列式线性性质拆为两项之和，第一项是 $A$ 的同阶子式，第二项（至多差一个符号）也是 $A$ 的同阶子式（若同时含第 $j$ 行则第二项为 $0$）。因此 $k > r$ 时仍全为 $0$，得 $t \leqslant r$。

由于初等行变换可逆，对 $B \to A$ 重复同样论证得 $r \leqslant t$，故 $r = t$。对初等列变换同理可证。

!!! theorem math-env numbered "定理 3.6.2（矩阵秩的子式刻画）"
    矩阵 $A$ 的秩 $r(A)$ 等于 $A$ 的最高阶非零子式的阶数。特别地，$A$ 的所有子式均为零当且仅当 $r(A) = 0$。

*证明*：标准形 $\begin{pmatrix} E_r & O \\ O & O \end{pmatrix}$ 的最高阶非零子式恰为左上角 $r$ 阶子式 $|E_r| = 1$，阶数为 $r$。由引理 3.6.1，初等变换不改变最高阶非零子式的阶数，故 $A$ 的最高阶非零子式阶数等于 $r = r(A)$。

由此直接得到若干常用推论：

!!! proposition math-env numbered "命题 3.6.3（子矩阵的秩）"
    若 $A_1$ 是矩阵 $A$ 的子矩阵，则 $r(A_1) \leqslant r(A)$。

!!! theorem math-env numbered "定理 3.6.4（秩的不等式子式判别）"
    设 $A \in \mathbb{F}^{m \times n}$，$1 \leqslant s \leqslant \min\{m, n\}$，则：

    1. $r(A) \geqslant s \iff A$ 至少存在一个非零的 $s$ 阶子式；
    2. $r(A) \leqslant s \iff A$ 的所有 $s+1$ 阶子式（若有）全为零 $\iff A$ 的所有 $k$ 阶子式（$k \geqslant s+1$，若有）全为零。

!!! corollary math-env numbered "推论 3.6.5"
    $r(A) = r$ 当且仅当 $A$ 存在一个非零的 $r$ 阶子式，且 $A$ 的所有 $r+1$ 阶子式（若有）全为零。

!!! theorem math-env numbered "定理 3.6.6（增行增列与满秩方阵）"
    1. 矩阵添加一行或一列后，其秩不变或增加 $1$；
    2. 设 $A \in \mathbb{F}^{n \times n}$，则 $r(A) = n \iff |A| \neq 0$。

*证明要点*：对 (1)，设原矩阵 $A$ 的秩为 $r$，增广后得 $B$。因 $A$ 是 $B$ 的子矩阵，有 $r(B) \geqslant r$。另一方面，$B$ 的任意 $r+2$ 阶子式按新增行（或列）展开，是 $A$ 的若干 $r+1$ 阶子式的线性组合，必全为零，故 $r(B) \leqslant r + 1$。(2) 由定理 3.6.2 直接得出。

!!! example math-env numbered "例 3.6.1（由子式直接求秩）"
    设 $A = \begin{pmatrix} 1 & 2 & 0 & 0 \\ 0 & 1 & 3 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix}$。矩阵存在二阶非零子式 $\begin{vmatrix} 1 & 2 \\ 0 & 1 \end{vmatrix} = 1$，而第三行全为零导致所有三阶子式均为 $0$，由推论 3.6.5 知 $r(A) = 2$。

### 6.2 矩阵的等价关系与等价类

!!! definition math-env numbered "定义 3.6.1（矩阵等价）"
    设 $A, B \in \mathbb{F}^{m \times n}$。若 $r(A) = r(B)$，则称 $A$ 与 $B$ **等价（equivalent）**，记作 $A \cong B$。

!!! theorem math-env numbered "定理 3.6.8（矩阵等价的初等变换刻画）"
    对 $A, B \in \mathbb{F}^{m \times n}$，$A \cong B$ 当且仅当 $A$ 可经初等变换化为 $B$。

*证明*：若 $A$ 可经初等变换化为 $B$，由定理 3.4.4 知 $r(A) = r(B)$，即 $A \cong B$。反之，若 $r(A) = r(B) = r$，则 $A$ 与 $B$ 均可经初等变换化为同一标准形 $\begin{pmatrix} E_r & O \\ O & O \end{pmatrix}$，利用初等变换的可逆性即得 $A$ 可经初等变换化为 $B$。

!!! corollary math-env numbered "推论 3.6.9"
    $A, B \in \mathbb{F}^{m \times n}$ 等价当且仅当存在可逆矩阵 $P \in \mathbb{F}^{m \times m}$ 与 $Q \in \mathbb{F}^{n \times n}$ 使得 $PAQ = B$。

矩阵等价满足**自反性**（$A \cong A$）、**对称性**（$A \cong B \Rightarrow B \cong A$）和**传递性**（$A \cong B, B \cong C \Rightarrow A \cong C$），因此在 $\mathbb{F}^{m \times n}$ 上构成一个**等价关系（equivalence relation）**。按秩分类，$\mathbb{F}^{m \times n}$ 恰好划分为 $\min\{m, n\} + 1$ 个不相交的**等价类（equivalence classes）**，第 $r$ 类以标准形 $\begin{pmatrix} E_r & O \\ O & O \end{pmatrix}$ 为唯一代表（$r = 0, 1, \dots, \min\{m, n\}$）。

---

## 7. 矩阵的秩与线性方程组的解

回到[第1章](01-linear-systems-and-matrices.md)中的线性方程组

$$
\begin{cases}
a_{11}x_1 + a_{12}x_2 + \cdots + a_{1n}x_n = b_1, \\
a_{21}x_1 + a_{22}x_2 + \cdots + a_{2n}x_n = b_2, \\
\qquad\qquad \vdots \\
a_{m1}x_1 + a_{m2}x_2 + \cdots + a_{mn}x_n = b_m,
\end{cases}
$$

记系数矩阵 $A = (a_{ij})_{m \times n}$，未知量列向量 $X = (x_1, \dots, x_n)^T$，常数项列向量 $b = (b_1, \dots, b_m)^T$，增广矩阵 $\tilde{A} = (A \mid b)$，则方程组简记为 $AX = b$。

由定理 3.4.4，消元法化出的阶梯形方程组中非零方程的个数等于 $r(\tilde{A})$，与具体消元步骤无关。

!!! theorem math-env numbered "定理 3.7.1（线性方程组解的判定定理 / Rouché–Capelli 定理）"
    对线性方程组 $AX = b$（$A \in \mathbb{F}^{m \times n}$）：

    1. 方程组有解 $\iff r(A) = r(\tilde{A})$；方程组无解 $\iff r(A) + 1 = r(\tilde{A})$；
    2. 当方程组有解时，未知量总数 $n = r(A) + t$（$t$ 为自由未知量个数），从而：
        - 有唯一解 $\iff t = 0 \iff r(A) = n$；
        - 有无穷多解 $\iff t \geqslant 1 \iff r(A) < n$。

*证明*：对增广矩阵 $(A \mid b)$ 仅实施初等行变换及前 $n$ 列间的列互换（第 $n+1$ 列不参与列互换），将其化为阶梯形 $(C \mid d)$，其中 $C$ 的前 $r$ 行非零（阶梯头均非零），后 $m - r$ 行全为零。由于这些变换不改变 $A$ 与 $\tilde{A}$ 各自的秩，故 $r(A) = r(C) = r$。
- 若 $d_{r+1} = \cdots = d_m = 0$，则 $r(\tilde{A}) = r(C \mid d) = r = r(A)$，方程组有解，且自由未知量个数 $t = n - r = n - r(A)$。
- 若 $d_{r+1}, \dots, d_m$ 中至少有一个非零，则出现矛盾方程 $0 = d_k$（$d_k \neq 0$），方程组无解，此时 $r(\tilde{A}) = r + 1 = r(A) + 1$。

对于齐次线性方程组 $AX = O$，由于总有 $r(A \mid O) = r(A)$，方程组必有零解。将定理 3.7.1 应用于齐次情形，得到：
- $AX = O$ 仅有零解 $\iff r(A) = n$；
- $AX = O$ 有非零解 $\iff r(A) < n$。

特别地，当方程个数 $m < n$ 时，必有 $r(A) \leqslant m < n$，因此齐次线性方程组必有非零解。

两类方程组的解的判定汇总如下：

| 方程组类型 | 无解 | 有唯一解 | 有无穷多解 |
|------------|------|----------|------------|
| 非齐次 $AX = b$ | $r(A) < r(\tilde{A})$（即 $r(\tilde{A}) = r(A) + 1$） | $r(A) = r(\tilde{A}) = n$ | $r(A) = r(\tilde{A}) < n$ |
| 齐次 $AX = O$ | 不可能 | $r(A) = n$（仅有零解） | $r(A) < n$（有非零解） |

!!! example math-env numbered "例 3.7.1（含参数线性方程组解的讨论）"
    问 $a, b$ 为何值时，线性方程组

    $$
    \begin{cases}
    x_1 + x_2 + x_3 + x_4 = 0, \\
    x_2 + 2x_3 + 2x_4 = 1, \\
    -x_2 + (a - 3)x_3 - 2x_4 = b, \\
    3x_1 + 2x_2 + x_3 + a x_4 = -1
    \end{cases}
    $$

    有唯一解、无解、有无穷多解？

    *解*：对增广矩阵 $\tilde{A}$ 仅实施初等行变换：

    $$
    \tilde{A} =
    \left(\begin{array}{cccc|c}
    1 & 1 & 1 & 1 & 0 \\
    0 & 1 & 2 & 2 & 1 \\
    0 & -1 & a-3 & -2 & b \\
    3 & 2 & 1 & a & -1
    \end{array}\right)
    \xrightarrow{R_4 - 3R_1}
    \left(\begin{array}{cccc|c}
    1 & 1 & 1 & 1 & 0 \\
    0 & 1 & 2 & 2 & 1 \\
    0 & -1 & a-3 & -2 & b \\
    0 & -1 & -2 & a-3 & -1
    \end{array}\right)
    \xrightarrow{\substack{R_3 + R_2 \\ R_4 + R_2}}
    \left(\begin{array}{cccc|c}
    1 & 1 & 1 & 1 & 0 \\
    0 & 1 & 2 & 2 & 1 \\
    0 & 0 & a-1 & 0 & b+1 \\
    0 & 0 & 0 & a-1 & 0
    \end{array}\right).
    $$

    按参数分情况讨论：
    - 当 $a \neq 1$ 时，$r(A) = r(\tilde{A}) = 4 = n$，方程组有唯一解；
    - 当 $a = 1$ 且 $b \neq -1$ 时，$r(A) = 2 < 3 = r(\tilde{A})$，方程组无解；
    - 当 $a = 1$ 且 $b = -1$ 时，$r(A) = r(\tilde{A}) = 2 < 4$，方程组有无穷多解。

!!! example math-env numbered "例 3.7.2（Cramer 法则的充要性）"
    当方程个数等于未知量个数（$m = n$）时，方程组 $AX = b$ 有唯一解当且仅当 $r(A) = n$（等价于 $|A| \neq 0$）。

    *证明*：若 $AX = b$ 有唯一解，由定理 3.7.1 得 $r(A) = n$；反之，若 $r(A) = n$，由定理 3.6.6 知 $|A| \neq 0$，由 Cramer 法则即知有唯一解。

    Cramer 法则本身只说明 $|A| \neq 0$ 是有唯一解的充分条件，结合矩阵的秩便补齐了必要性。

---

## 8. 矩阵运算对矩阵秩的影响

本节研究矩阵乘法、分块对角拼合以及矩阵加法前后秩的变化规律。证明普遍采用“标准形分解 + 分块初等变换”的技巧。

### 8.1 乘以可逆阵与一般乘积的秩

!!! proposition math-env numbered "性质 3.8.1（乘可逆阵不改变秩）"
    设 $A \in \mathbb{F}^{m \times n}$，$P \in \mathbb{F}^{m \times m}$ 与 $Q \in \mathbb{F}^{n \times n}$ 均可逆，则

    $$
    r(PA) = r(AQ) = r(PAQ) = r(A).
    $$

*证明*：由定理 3.2.4，$P$ 与 $Q$ 均可表为有限个初等矩阵的乘积，故 $PA$、$AQ$、$PAQ$ 均由 $A$ 经有限次初等变换得到，由定理 3.4.4 知它们的秩都等于 $r(A)$。

!!! proposition math-env numbered "性质 3.8.2（矩阵乘积的秩上界）"
    设 $A \in \mathbb{F}^{m \times n}$，$B \in \mathbb{F}^{n \times s}$，则

    $$
    r(AB) \leqslant \min\{r(A),\ r(B)\}.
    $$

*证明*：设 $r(A) = r$，由定理 3.4.2 存在可逆阵 $P \in \mathbb{F}^{m \times m}$ 与 $Q \in \mathbb{F}^{n \times n}$ 使得 $PAQ = \begin{pmatrix} E_r & O \\ O & O \end{pmatrix}$。将 $Q^{-1}B$ 按行分块为 $Q^{-1}B = \begin{pmatrix} B_1 \\ B_2 \end{pmatrix}$，其中 $B_1$ 为 $r \times s$ 矩阵。计算

$$
PAB = (PAQ)(Q^{-1}B) = \begin{pmatrix} E_r & O \\ O & O \end{pmatrix} \begin{pmatrix} B_1 \\ B_2 \end{pmatrix} = \begin{pmatrix} B_1 \\ O \end{pmatrix}.
$$

由性质 3.8.1 得 $r(AB) = r(PAB) = r(B_1)$。一方面 $B_1$ 只有 $r$ 行，故 $r(B_1) \leqslant r = r(A)$；另一方面 $B_1$ 是 $Q^{-1}B$ 的子矩阵，由命题 3.6.3 与性质 3.8.1 得 $r(B_1) \leqslant r(Q^{-1}B) = r(B)$。合并即得 $r(AB) \leqslant \min\{r(A), r(B)\}$。

### 8.2 分块对角阵与矩阵和的秩

!!! lemma math-env numbered "引理 3.8.3（准对角阵的秩）"
    设 $A \in \mathbb{F}^{m \times p}$，$B \in \mathbb{F}^{n \times q}$，$C = \begin{pmatrix} A & O \\ O & B \end{pmatrix}$，则

    $$
    r(C) = r(A) + r(B).
    $$

*证明*：设 $r(A) = r$，$r(B) = s$，存在可逆阵 $P_1, Q_1, P_2, Q_2$ 使 $P_1 A Q_1 = \begin{pmatrix} E_r & O \\ O & O \end{pmatrix}$，$P_2 B Q_2 = \begin{pmatrix} E_s & O \\ O & O \end{pmatrix}$。于是

$$
\begin{pmatrix} P_1 & O \\ O & P_2 \end{pmatrix}
\begin{pmatrix} A & O \\ O & B \end{pmatrix}
\begin{pmatrix} Q_1 & O \\ O & Q_2 \end{pmatrix}
= \begin{pmatrix} E_r & O & O & O \\ O & O & O & O \\ O & O & E_s & O \\ O & O & O & O \end{pmatrix}.
$$

经若干次行互换与列互换，可将右端化为标准形 $\begin{pmatrix} E_{r+s} & O \\ O & O \end{pmatrix}$。由性质 3.8.1 知 $r(C) = r + s = r(A) + r(B)$。

!!! proposition math-env numbered "性质 3.8.4（矩阵和的秩上界）"
    设 $A, B \in \mathbb{F}^{m \times n}$，则

    $$
    r(A + B) \leqslant r(A) + r(B).
    $$

*证明*：构造分块恒等式

$$
\begin{pmatrix} A & O \\ A + B & B \end{pmatrix}
= \begin{pmatrix} E_m & O \\ E_m & E_m \end{pmatrix}
\begin{pmatrix} A & O \\ O & B \end{pmatrix}
\begin{pmatrix} E_n & O \\ E_n & E_n \end{pmatrix}.
$$

左右两个分块三角阵均可逆。由于 $A + B$ 是左端矩阵的子矩阵，结合命题 3.6.3、性质 3.8.1 与引理 3.8.3 得

$$
r(A + B) \leqslant r\begin{pmatrix} A & O \\ A + B & B \end{pmatrix} = r\begin{pmatrix} A & O \\ O & B \end{pmatrix} = r(A) + r(B).
$$

### 8.3 Sylvester 不等式与 Frobenius 不等式

下述两个乘积秩的下界不等式既可通过分块初等变换直接证明，也能结合[第6章](06-linear-spaces.md)线性映射的维数公式给出几何解释。

!!! proposition math-env numbered "性质 3.8.5（Sylvester 不等式与 Frobenius 不等式）"
    设 $A, B, C \in \mathbb{F}^{n \times n}$，则：

    1. **Sylvester 不等式**：

        $$
        r(AB) \geqslant r(A) + r(B) - n;
        $$

    2. **Frobenius 不等式**：

        $$
        r(ABC) \geqslant r(AB) + r(BC) - r(B).
        $$

*证明*：先证 Sylvester 不等式（对一般相容矩阵 $A \in \mathbb{F}^{m \times n},\ B \in \mathbb{F}^{n \times k}$ 同样成立）。设 $r(B) = s$，由定理 3.4.2 存在可逆阵 $P, Q$ 使得 $PBQ = \begin{pmatrix} E_s & O \\ O & O \end{pmatrix}$。将 $AP^{-1}$ 按列分块为 $(A_1, A_2)$，其中 $A_1$ 有 $s$ 列、$A_2$ 有 $n - s$ 列。则

$$
ABQ = (AP^{-1})(PBQ) = (A_1, A_2)\begin{pmatrix} E_s & O \\ O & O \end{pmatrix} = (A_1, O),
$$

故 $r(AB) = r(ABQ) = r(A_1)$。由于 $AP^{-1} = (A_1, A_2)$ 是在 $A_1$ 右侧添加 $n - s$ 列所得，反复应用定理 3.6.6(1) 得

$$
r(A) = r(AP^{-1}) \leqslant r(A_1) + (n - s) = r(AB) + n - r(B),
$$

移项即得 $r(AB) \geqslant r(A) + r(B) - n$。

再证 Frobenius 不等式。保持上述 $PBQ = \begin{pmatrix} E_s & O \\ O & O \end{pmatrix}$ 与 $AP^{-1} = (A_1, A_2)$，同时将 $Q^{-1}C$ 按行分块为 $\begin{pmatrix} C_1 \\ C_2 \end{pmatrix}$（$C_1$ 有 $s$ 行）。于是 $ABQ = (A_1, O)$、$PBC = \begin{pmatrix} C_1 \\ O \end{pmatrix}$、$ABC = (AP^{-1})(PBQ)(Q^{-1}C) = A_1 C_1$，从而 $r(AB) = r(A_1)$，$r(BC) = r(C_1)$，$r(ABC) = r(A_1 C_1)$。对 $A_1 \in \mathbb{F}^{n \times s}$ 与 $C_1 \in \mathbb{F}^{s \times n}$ 应用已证的 Sylvester 不等式，立得

$$
r(ABC) = r(A_1 C_1) \geqslant r(A_1) + r(C_1) - s = r(AB) + r(BC) - r(B).
$$

特别地，在 Frobenius 不等式中取 $B = E_n$ 即退化为 Sylvester 不等式。

!!! remark math-env unnumbered "常用秩等式与不等式速查"
    结合本章性质与基本推论，解题中高频使用的秩结论整理如下（设各矩阵尺寸相容，$n \geqslant 2$）：

    | 名称或条件 | 结论 |
    |------------|------|
    | 转置不变性 | $r(A^T) = r(A)$ |
    | 乘可逆阵不变性 | $r(PA) = r(AQ) = r(PAQ) = r(A)$ |
    | 乘积上界 | $r(AB) \leqslant \min\{r(A), r(B)\}$ |
    | 和的上界 | $r(A + B) \leqslant r(A) + r(B)$ |
    | Sylvester 不等式 | $r(AB) \geqslant r(A) + r(B) - n$（$A \in \mathbb{F}^{m \times n},\ B \in \mathbb{F}^{n \times s}$） |
    | 零乘积推论 | 若 $AB = O$，则 $r(A) + r(B) \leqslant n$ |
    | Frobenius 不等式 | $r(ABC) \geqslant r(AB) + r(BC) - r(B)$ |
    | 伴随矩阵的秩 | $r(A^*) = n$（$r(A) = n$）；$r(A^*) = 1$（$r(A) = n - 1$）；$r(A^*) = 0$（$r(A) \leqslant n - 2$） |

---

## 参考资料

1. 盛为民、李方主编，《高等代数与解析几何》（上册），科学出版社，2024 年第 1 版，第 3 章（3.1–3.8 节，第 54–89 页）。
