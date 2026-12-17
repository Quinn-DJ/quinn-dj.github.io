---
title: 行列式的定义与展开
up: 01-linear-systems-and-matrices.md
tags:
  - 高等代数
  - 行列式
  - 矩阵
---

# 第2章：行列式的定义与展开

> 在[第1章](01-linear-systems-and-matrices.md)引入线性方程组与矩阵运算之后，本章建立方阵行列式的完整理论。行列式既是刻画线性方程组唯一解（Cramer 法则）的工具，也是后续定义矩阵的秩与讨论矩阵可逆性的基础。

!!! note math-env unnumbered "记号约定"
    若无特别说明，本章统一使用如下记号：

    - $\mathbb{F}$ 表示一个数域，$\mathbb{F}^{n\times n}$ 表示数域 $\mathbb{F}$ 上全体 $n$ 阶方阵组成的集合。
    - 对 $n$ 阶方阵 $A = (a_{ij})_{n\times n}$，记 $B_{ij}$ 为划去 $A$ 的第 $i$ 行和第 $j$ 列后，其余元素保持原有相对位置不变所构成的 $n-1$ 阶方阵。
    - 方阵 $A$ 的行列式记作 $\det(A)$ 或 $|A|$，有时也简记为 $|a_{ij}|_n$。
    - $n$-排列 $i_1 i_2 \cdots i_n$ 的逆序数记作 $\tau(i_1 i_2 \cdots i_n)$。
    - $E$（或 $E_n$）表示 $n$ 阶单位矩阵，$O$ 表示零矩阵；行、列变换分别记作 $R_i$ 与 $C_j$。

---

## 1. 行列式的定义与等价刻画

### 1.1 归纳定义与余子式

历史上，行列式（determinant）在研究线性方程组求解的过程中早于矩阵诞生。为了将行列式作为方阵上的函数严格定义下来，先采用按第一行递归的方式给出归纳定义。

!!! definition math-env numbered "定义 2.1（行列式的归纳定义）"
    设 $\mathbb{F}^{n\times n}$ 为数域 $\mathbb{F}$ 上全体 $n$ 阶方阵的集合。映射

    $$
    \det : \mathbb{F}^{n\times n} \to \mathbb{F}, \qquad A \mapsto \det(A)
    $$

    按如下规则归纳定义：

    1. 当 $n = 1$ 时，$\det(a_{11}) = a_{11}$；
    2. 当 $n > 1$ 时，

        $$
        \det(A) = a_{11}(-1)^{1+1}\det(B_{11}) + \cdots + a_{1j}(-1)^{1+j}\det(B_{1j}) + \cdots + a_{1n}(-1)^{1+n}\det(B_{1n}).
        $$

    称 $\det(A)$ 为 $n$ 阶方阵 $A$ 的**行列式**（或 $n$ 阶行列式），记作 $\det(A) = |A|$。

对 $A = (a_{ij})_{n\times n}$ 中任意元素 $a_{ij}$，称 $n-1$ 阶行列式 $M_{ij} = |B_{ij}|$ 为 $a_{ij}$ 的**余子式**（minor），称

$$
A_{ij} = (-1)^{i+j} M_{ij}
$$

为 $a_{ij}$ 的**代数余子式**（algebraic cofactor）。借助这一记号，定义 2.1 的递推式可以简写为

$$
\det(A) = a_{11} A_{11} + a_{12} A_{12} + \cdots + a_{1n} A_{1n}.
$$

在方阵或行列式中，连接 $a_{11}$ 与 $a_{nn}$ 的对角线称为**主对角线**（main diagonal），连接 $a_{1n}$ 与 $a_{n1}$ 的对角线称为**副对角线**（anti-diagonal）。

低阶行列式可以直接由定义展开得到：

- **一阶行列式**：$|a_{11}| = a_{11}$，注意与数的绝对值区分。
- **二阶行列式**：

    $$
    \begin{vmatrix}
    a_{11} & a_{12} \\
    a_{21} & a_{22}
    \end{vmatrix}
    = a_{11} a_{22} - a_{12} a_{21},
    $$

    即主对角线元素之积减去副对角线元素之积。
- **三阶行列式**：

    $$
    \begin{aligned}
    \begin{vmatrix}
    a_{11} & a_{12} & a_{13} \\
    a_{21} & a_{22} & a_{23} \\
    a_{31} & a_{32} & a_{33}
    \end{vmatrix}
    &= a_{11}(a_{22}a_{33} - a_{23}a_{32}) - a_{12}(a_{21}a_{33} - a_{23}a_{31}) + a_{13}(a_{21}a_{32} - a_{22}a_{31}) \\
    &= (a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32}) \\
    &\quad - (a_{13}a_{22}a_{31} + a_{11}a_{23}a_{32} + a_{12}a_{21}a_{33}).
    \end{aligned}
    $$

!!! remark math-env unnumbered "注"
    二阶与三阶行列式都可以用对角线法则直观记忆，但四阶及以上的行列式不再存在类似的简单对角线法则。

---

### 1.2 排列、逆序数与对换

为了把递归定义改写为显式求和，需要引入排列及其奇偶性。

设 $n \geqslant 1$ 为正整数。由 $1, 2, \dots, n$ 这 $n$ 个数排成的一个有序数组 $i_1 i_2 \cdots i_n$，若每个数恰好出现一次，则称为一个 **$n$-排列**（permutation）。给定 $n$，共有 $n!$ 个不同的 $n$-排列。

!!! definition math-env numbered "定义 2.2（逆序、逆序数与奇偶排列）"
    在 $n$-排列 $i_1 i_2 \cdots i_n$ 中，若 $1 \leqslant k < l \leqslant n$ 且 $i_k > i_l$，则称 $i_k$ 与 $i_l$ 构成该排列的一个**逆序**（inversion）。排列中逆序的总数称为该排列的**逆序数**（inversion number），记作 $\tau(i_1 i_2 \cdots i_n)$。

    - 逆序数为奇数的排列称为**奇排列**（odd permutation）。
    - 逆序数为偶数的排列称为**偶排列**（even permutation）。
    - 特别地，称 $12\cdots n$ 为**自然序排列**（standard permutation），其逆序数 $\tau(12\cdots n) = 0$。

计算逆序数有两种等价的统计方式：

- 向后统计：记 $\tau(i_j)$ 为排列中排在 $i_j$ 后面且比 $i_j$ 小的数的个数（$1 \leqslant j \leqslant n-1$），则 $\tau(i_1 i_2 \cdots i_n) = \sum_{j=1}^{n-1} \tau(i_j)$。
- 向前统计：记 $\tau'(i_j)$ 为排列中排在 $i_j$ 前面且比 $i_j$ 大的数的个数（$2 \leqslant j \leqslant n$），则 $\tau(i_1 i_2 \cdots i_n) = \sum_{j=2}^{n} \tau'(i_j)$。

例如，对 $5$-排列 $53412$，向后统计各数的逆序数为 $4 + 2 + 2 + 0 = 8$，故 $\tau(53412) = 8$，它是一个偶排列。

将排列 $i_1 \cdots i_k \cdots i_l \cdots i_n$ 中第 $k$ 个位置与第 $l$ 个位置上的数互换、其余位置不变的过程，称为一次**对换**（transposition）。

!!! theorem math-env numbered "定理 2.1（对换改变排列的奇偶性）"
    设 $n \geqslant 2$，则任意一次对换都会改变 $n$-排列的奇偶性。

*证明*：设对换交换的是第 $k$ 位与第 $l$ 位上的数（$k < l$），分两步讨论。

1. **相邻对换**（$l = k + 1$）：交换 $i_k$ 与 $i_{k+1}$ 后，它们各自与其余元素之间的大小先后关系完全不变，仅 $i_k$ 与 $i_{k+1}$ 之间的相对次序发生反转。因此若 $i_k < i_{k+1}$，逆序数增加 $1$；若 $i_k > i_{k+1}$，逆序数减少 $1$。无论哪种情形，逆序数变化 $\pm 1$，奇偶性改变。
2. **一般对换**（$l \geqslant k + 2$）：先把 $i_k$ 逐次与右邻元素对换，经过 $l - k$ 次相邻对换将其移至第 $l$ 位，此时 $i_l$ 位于第 $l-1$ 位；再把 $i_l$ 逐次与左邻元素对换，经过 $l - k - 1$ 次相邻对换将其移至第 $k$ 位。整个过程共执行了

    $$
    (l - k) + (l - k - 1) = 2(l - k) - 1
    $$

    次相邻对换。因为 $2(l-k)-1$ 是奇数，每次相邻对换都改变一次奇偶性，所以最终排列的奇偶性与原排列相反。 $\square$

!!! theorem math-env numbered "定理 2.2（奇偶排列个数相等）"
    设 $n \geqslant 2$，则在全体 $n$-排列中，偶排列与奇排列的个数相等，均为 $\dfrac{n!}{2}$。

*证明*：记全体 $n$ 元偶排列组成的集合为 $\mathcal{A}_n$，全体 $n$ 元奇排列组成的集合为 $\mathcal{B}_n$。定义映射 $f : \mathcal{A}_n \to \mathcal{B}_n$ 为交换排列的前两个位置（对换第 $1, 2$ 位）。由定理 2.1，$f$ 把偶排列映为奇排列，且对任意排列连做两次该对换都会回到自身。由此易验证 $f$ 既是单射又是满射，即 $f$ 为双射，因此 $|\mathcal{A}_n| = |\mathcal{B}_n|$。又 $|\mathcal{A}_n| + |\mathcal{B}_n| = n!$，故 $|\mathcal{A}_n| = |\mathcal{B}_n| = \dfrac{n!}{2}$。 $\square$

---

### 1.3 行列式的完全展开式与等价刻画

!!! theorem math-env numbered "定理 2.3（行列式的完全展开式）"
    设 $A = (a_{ij})_{n\times n} \in \mathbb{F}^{n\times n}$，则

    $$
    \det(A) = \sum_{j_1 j_2 \cdots j_n} (-1)^{\tau(j_1 j_2 \cdots j_n)} a_{1 j_1} a_{2 j_2} \cdots a_{n j_n},
    $$

    其中求和号遍历所有 $n$-排列 $j_1 j_2 \cdots j_n$。

*证明*：对阶数 $n$ 施数学归纳法。当 $n = 1$ 时结论显然成立。假设对 $n - 1$ 阶方阵结论成立，考虑 $n$ 阶方阵 $A$。记 $\langle n \rangle = \{1, 2, \dots, n\}$，对每个 $1 \leqslant j \leqslant n$，由归纳假设有

$$
\det(B_{1j}) = \sum_{j_2 \cdots j_n \text{ 为 } \langle n \rangle \setminus \{j\} \text{ 的排列}} (-1)^{\tau(j_2 \cdots j_n)} a_{2 j_2} \cdots a_{n j_n}.
$$

在排列 $j j_2 \cdots j_n$ 中，排在首位 $j$ 后面且比 $j$ 小的数恰好是 $1, 2, \dots, j-1$，共 $j - 1$ 个，因此

$$
\tau(j j_2 \cdots j_n) = (j - 1) + \tau(j_2 \cdots j_n).
$$

于是 $(-1)^{1+j} (-1)^{\tau(j_2 \cdots j_n)} = (-1)^{j-1+\tau(j_2 \cdots j_n)} = (-1)^{\tau(j j_2 \cdots j_n)}$。代入定义 2.1，得到

$$
\det(A) = \sum_{j=1}^n \sum_{j_2 \cdots j_n} (-1)^{\tau(j j_2 \cdots j_n)} a_{1j} a_{2 j_2} \cdots a_{n j_n} = \sum_{j_1 j_2 \cdots j_n} (-1)^{\tau(j_1 j_2 \cdots j_n)} a_{1 j_1} a_{2 j_2} \cdots a_{n j_n}.
$$

由数学归纳法，定理对一切 $n \geqslant 1$ 成立。 $\square$

完全展开式揭示了行列式的组合结构：共有 $n!$ 项，每一项恰好从 $A$ 的每一行与每一列中各取一个元素相乘，行标按自然序排列，列标构成一个 $n$-排列，符号由列标排列的奇偶性决定。

!!! example math-env numbered "例 2.1（三角形行列式）"
    证明上三角形行列式与下三角形行列式的值都等于其主对角线上元素之积：

    $$
    \begin{vmatrix}
    a_{11} & a_{12} & \cdots & a_{1n} \\
    0 & a_{22} & \cdots & a_{2n} \\
    \vdots & \vdots & \ddots & \vdots \\
    0 & 0 & \cdots & a_{nn}
    \end{vmatrix}
    = \prod_{i=1}^n a_{ii} =
    \begin{vmatrix}
    a_{11} & 0 & \cdots & 0 \\
    a_{21} & a_{22} & \cdots & 0 \\
    \vdots & \vdots & \ddots & \vdots \\
    a_{n1} & a_{n2} & \cdots & a_{nn}
    \end{vmatrix}.
    $$

    *证明*：对上三角形行列式，在完全展开式的乘积项 $a_{1 j_1} a_{2 j_2} \cdots a_{n j_n}$ 中，第 $n$ 行只有 $a_{nn}$ 可能非零，故只需考虑 $j_n = n$ 的项；此时第 $n-1$ 行只能在 $1, \dots, n-1$ 列中选取，只有 $a_{n-1, n-1}$ 可能非零，故 $j_{n-1} = n-1$。依次向前递推，唯一可能非零的项对应自然序排列 $j_1 j_2 \cdots j_n = 12\cdots n$，因此行列式的值为 $(-1)^{\tau(12\cdots n)} a_{11} a_{22} \cdots a_{nn} = \prod_{i=1}^n a_{ii}$。下三角形行列式同理可证。 $\square$

!!! remark math-env unnumbered "注（副对角线三角形行列式）"
    若矩阵元素仅在副对角线及其上方（或下方）可能非零，则唯一可能非零的项对应列标排列 $n, n-1, \dots, 1$，其逆序数为 $\frac{n(n-1)}{2}$，故这类行列式的值为

    $$
    (-1)^{\frac{n(n-1)}{2}} a_{1n} a_{2, n-1} \cdots a_{n1}.
    $$

直接按完全展开式计算 $n$ 阶行列式需要 $(n-1)n!$ 次乘法，阶数稍大就难以手算。为推导行列式的简化性质，先建立完全展开式的几种等价形式。

!!! lemma math-env numbered "引理 2.1"
    对两个 $n$-排列 $i_1 \cdots i_s \cdots i_t \cdots i_n$ 和 $j_1 \cdots j_s \cdots j_t \cdots j_n$（$s < t$）同时对换第 $s$ 位与第 $t$ 位上的数，其逆序数之和的奇偶性保持不变：

    $$
    (-1)^{\tau(i_1 \cdots i_t \cdots i_s \cdots i_n) + \tau(j_1 \cdots j_t \cdots j_s \cdots j_n)} = (-1)^{\tau(i_1 \cdots i_s \cdots i_t \cdots i_n) + \tau(j_1 \cdots j_s \cdots j_t \cdots j_n)}.
    $$

*证明*：由定理 2.1，每个排列做一次对换都会使奇偶性反转一次，两个排列同时做一次对换，逆序数之和的奇偶性共改变两次，因此总符号不变。 $\square$

!!! theorem math-env numbered "定理 2.4（行列式的等价展开形式）"
    设 $A = (a_{ij})_{n\times n} \in \mathbb{F}^{n\times n}$，则有如下三种等价展开式：

    1. 固定任意一个行标排列 $i_1 i_2 \cdots i_n$，列标取遍所有 $n$-排列：

        $$
        |A| = \sum_{j_1 j_2 \cdots j_n} (-1)^{\tau(i_1 i_2 \cdots i_n) + \tau(j_1 j_2 \cdots j_n)} a_{i_1 j_1} a_{i_2 j_2} \cdots a_{i_n j_n}.
        $$

    2. 固定列标为自然序排列 $12\cdots n$，行标取遍所有 $n$-排列：

        $$
        |A| = \sum_{i_1 i_2 \cdots i_n} (-1)^{\tau(i_1 i_2 \cdots i_n)} a_{i_1 1} a_{i_2 2} \cdots a_{i_n n}.
        $$

    3. 固定任意一个列标排列 $j_1 j_2 \cdots j_n$，行标取遍所有 $n$-排列：

        $$
        |A| = \sum_{i_1 i_2 \cdots i_n} (-1)^{\tau(i_1 i_2 \cdots i_n) + \tau(j_1 j_2 \cdots j_n)} a_{i_1 j_1} a_{i_2 j_2} \cdots a_{i_n j_n}.
        $$

*证明要点*：
对 (1)，任一排列 $i_1 i_2 \cdots i_n$ 都可以由自然序 $12\cdots n$ 经有限次位置对换得到。对完全展开式中的每一项 $a_{1 t_1} \cdots a_{n t_n}$，按同一组位置对换重排其因子次序，行标变为 $i_1 \cdots i_n$，列标 $t_1 \cdots t_n$ 变为新的排列 $j_1 \cdots j_n$。由引理 2.1，$(-1)^{\tau(12\cdots n)+\tau(t_1\cdots t_n)} = (-1)^{\tau(i_1\cdots i_n)+\tau(j_1\cdots j_n)}$；而且当 $t_1 \cdots t_n$ 取遍所有 $n$-排列时，$j_1 \cdots j_n$ 也恰好取遍所有 $n$-排列，故 (1) 成立。

对 (2)，对每个 $n$-排列 $j_1 \cdots j_n$，取将其化为自然序 $12\cdots n$ 的一系列对换，同时作用于自然序 $12\cdots n$ 得到唯一对应的排列 $i_1 \cdots i_n$。不同的列标排列对应不同的行标排列，再结合引理 2.1 即得 (2)。(3) 由 (2) 仿照 (1) 的证法即得。 $\square$

---

## 2. 行列式的性质

利用完全展开式及其等价形式，可以系统导出行列式的 6 条基本性质。下表先做总览，随后给出具体表述与证明要点。

| 编号 | 性质名称 | 核心结论 |
|------|----------|----------|
| 性质 2.1 | 转置不变性 | $\|A^T\| = \|A\|$，行与列地位完全对称 |
| 性质 2.2 | 换行（列）变号 | 交换两行（列），行列式变号；两行（列）相同则值为 $0$ |
| 性质 2.3 | 数乘性质 | 某行（列）乘以 $k$，行列式乘以 $k$；特别地 $\|kA\| = k^n\|A\|$ |
| 性质 2.4 | 成比例为零 | 两行（列）对应元素成比例，行列式值为 $0$ |
| 性质 2.5 | 分拆性质 | 某行（列）为两向量之和时，可拆为两个行列式之和 |
| 性质 2.6 | 倍加不变性 | 某行（列）的 $c$ 倍加到另一行（列），行列式不变 |

!!! proposition math-env numbered "性质 2.1（转置不变性）"
    对任意 $A \in \mathbb{F}^{n\times n}$，有 $|A| = |A^T|$。

*证明*：设 $A = (a_{ij})_{n\times n}$，$A^T = (b_{ij})_{n\times n}$，则 $b_{ij} = a_{ji}$。由定理 2.3 与定理 2.4 (2)，

$$
|A^T| = \sum_{j_1 j_2 \cdots j_n} (-1)^{\tau(j_1 j_2 \cdots j_n)} b_{1 j_1} b_{2 j_2} \cdots b_{n j_n} = \sum_{j_1 j_2 \cdots j_n} (-1)^{\tau(j_1 j_2 \cdots j_n)} a_{j_1 1} a_{j_2 2} \cdots a_{j_n n} = |A|. \quad \square
$$

性质 2.1 说明行列式中行与列具有完全对称的地位，凡是对行成立的性质，对列也同样成立。因此下文仅给出行方向的证明。

!!! proposition math-env numbered "性质 2.2（换行变号）"
    交换行列式的两行（列），行列式的值变号。

*证明*：设交换 $A$ 的第 $l$ 行与第 $k$ 行（$l < k$）得到 $B = (b_{ij})$。则 $b_{lj} = a_{kj}$，$b_{kj} = a_{lj}$，其余元素不变。于是

$$
\begin{aligned}
|B| &= \sum_{j_1 \cdots j_n} (-1)^{\tau(j_1 \cdots j_n)} a_{1 j_1} \cdots a_{k j_l} \cdots a_{l j_k} \cdots a_{n j_n} \\
&= (-1)^{\tau(1 \cdots k \cdots l \cdots n)} \sum_{j_1 \cdots j_n} (-1)^{\tau(1 \cdots k \cdots l \cdots n) + \tau(j_1 \cdots j_n)} a_{1 j_1} \cdots a_{k j_l} \cdots a_{l j_k} \cdots a_{n j_n} \\
&= -|A|,
\end{aligned}
$$

其中最后一步用到了定理 2.4 (1) 以及一次对换使 $\tau(1 \cdots k \cdots l \cdots n)$ 为奇数。 $\square$

!!! corollary math-env numbered "推论 2.1"
    若行列式中有两行（列）的对应元素完全相同，则该行列式的值为 $0$。

*证明*：交换这两行，一方面行列式本身未变，另一方面由性质 2.2 应变为 $-|A|$，即 $|A| = -|A|$，故 $|A| = 0$。 $\square$

!!! proposition math-env numbered "性质 2.3（数乘性质）"
    用常数 $k$ 乘以行列式的某一行（列）的所有元素，所得新行列式等于原行列式的 $k$ 倍。

*证明*：把 $A$ 的第 $i$ 行乘以 $k$ 后，完全展开式中的每一项恰好含有一个第 $i$ 行的元素，因而都多出因子 $k$，提取公因子 $k$ 即得原行列式的 $k$ 倍。 $\square$

由性质 2.3 立即得到两个常用结论：
- 若某一行（列）元素全为 $0$，则行列式的值为 $0$。
- 对任意 $n$ 阶方阵 $A$ 与常数 $k$，将每行的公因子 $k$ 依次提出，有 $|kA| = k^n |A|$（注意不是 $k|A|$）。

!!! proposition math-env numbered "性质 2.4（成比例为零）"
    若行列式的某一行（列）元素都是另一行（列）对应元素的 $k$ 倍，则行列式的值为 $0$。

*证明*：先由性质 2.3 提出该行的公因子 $k$，剩下的行列式有两行完全相同，再由推论 2.1 即知其值为 $0$。 $\square$

!!! proposition math-env numbered "性质 2.5（分拆性质）"
    若行列式 $|a_{ij}|_n$ 的第 $i$ 行元素可写为 $a_{ij} = b_{ij} + c_{ij}$（$j = 1, \dots, n$），则该行列式等于两个行列式之和，其中第 $i$ 行分别为 $(b_{i1}, \dots, b_{in})$ 与 $(c_{i1}, \dots, c_{in})$，其余各行保持不变：

    $$
    \begin{vmatrix}
    a_{11} & \cdots & a_{1n} \\
    \vdots & & \vdots \\
    b_{i1} + c_{i1} & \cdots & b_{in} + c_{in} \\
    \vdots & & \vdots \\
    a_{n1} & \cdots & a_{nn}
    \end{vmatrix}
    =
    \begin{vmatrix}
    a_{11} & \cdots & a_{1n} \\
    \vdots & & \vdots \\
    b_{i1} & \cdots & b_{in} \\
    \vdots & & \vdots \\
    a_{n1} & \cdots & a_{nn}
    \end{vmatrix}
    +
    \begin{vmatrix}
    a_{11} & \cdots & a_{1n} \\
    \vdots & & \vdots \\
    c_{i1} & \cdots & c_{in} \\
    \vdots & & \vdots \\
    a_{n1} & \cdots & a_{nn}
    \end{vmatrix}.
    $$

*证明*：在完全展开式中，将每项中的因子 $a_{i j_i} = b_{i j_i} + c_{i j_i}$ 按分配律拆为两项并分别求和，即得右端两行列式之和。 $\square$

!!! proposition math-env numbered "性质 2.6（倍加不变性）"
    把行列式某一行（列）的所有元素乘以常数 $c$ 后加到另一行（列）的对应元素上，行列式的值不变。

*证明*：由性质 2.5 将新行列式按被加行拆成两个行列式之和：第一个即为原行列式 $|A|$，第二个的两行对应元素成 $c$ 倍关系，由性质 2.4 其值为 $0$，故新行列式等于 $|A|$。 $\square$

将初等行变换对行列式的影响整理如下，这是化三角形法计算行列式的直接依据：

| 初等行变换 | 记号 | 对行列式值的影响 |
|------------|------|------------------|
| 交换第 $i, j$ 行 | $R_i \leftrightarrow R_j$ | 乘以 $-1$ |
| 第 $i$ 行乘以非零常数 $k$ | $k R_i$ | 乘以 $k$（提公因子时外部乘 $k$） |
| 第 $j$ 行的 $c$ 倍加到第 $i$ 行 | $R_i + c R_j$ | 值不变 |

!!! example math-env numbered "例 2.2（化三角形法计算数字行列式）"
    计算四阶行列式

    $$
    D = \begin{vmatrix}
    1 & 2 & 3 & 4 \\
    2 & 3 & 4 & 1 \\
    3 & 4 & 1 & 2 \\
    4 & 1 & 2 & 3
    \end{vmatrix}.
    $$

    *解法一（直接化上三角）*：反复利用倍加性质将主对角线下方化为 $0$：

    $$
    \begin{aligned}
    D &\xlongequal[\substack{R_3 - 3R_1 \\ R_4 - 4R_1}]{R_2 - 2R_1}
    \begin{vmatrix}
    1 & 2 & 3 & 4 \\
    0 & -1 & -2 & -7 \\
    0 & -2 & -8 & -10 \\
    0 & -7 & -10 & -13
    \end{vmatrix}
    = -2 \begin{vmatrix}
    1 & 2 & 3 & 4 \\
    0 & -1 & -2 & -7 \\
    0 & 1 & 4 & 5 \\
    0 & -7 & -10 & -13
    \end{vmatrix} \\
    &\xlongequal[R_4 - 7R_2]{R_3 + R_2}
    -2 \begin{vmatrix}
    1 & 2 & 3 & 4 \\
    0 & -1 & -2 & -7 \\
    0 & 0 & 2 & -2 \\
    0 & 0 & 4 & 36
    \end{vmatrix}
    \xlongequal{R_4 - 2R_3}
    -2 \begin{vmatrix}
    1 & 2 & 3 & 4 \\
    0 & -1 & -2 & -7 \\
    0 & 0 & 2 & -2 \\
    0 & 0 & 0 & 40
    \end{vmatrix} \\
    &= -2 \times 1 \times (-1) \times 2 \times 40 = 160.
    \end{aligned}
    $$

    *解法二（利用行和相等）*：观察到各行元素之和均为 $10$，将后三列全部加到第 $1$ 列并提出公因子 $10$：

    $$
    D = 10 \begin{vmatrix}
    1 & 2 & 3 & 4 \\
    1 & 3 & 4 & 1 \\
    1 & 4 & 1 & 2 \\
    1 & 1 & 2 & 3
    \end{vmatrix}
    \xlongequal[\substack{R_3 - R_1 \\ R_4 - R_1}]{R_2 - R_1}
    10 \begin{vmatrix}
    1 & 2 & 3 & 4 \\
    0 & 1 & 1 & -3 \\
    0 & 2 & -2 & -2 \\
    0 & -1 & -1 & -1
    \end{vmatrix}
    \xlongequal[R_4 + R_2]{R_3 - 2R_2}
    10 \begin{vmatrix}
    1 & 2 & 3 & 4 \\
    0 & 1 & 1 & -3 \\
    0 & 0 & -4 & 4 \\
    0 & 0 & 0 & -4
    \end{vmatrix}
    = 10 \times 16 = 160.
    $$

!!! example math-env numbered "例 2.3（利用分拆性质化简行列式）"
    化简三阶行列式

    $$
    D = \begin{vmatrix}
    b + c & c + a & a + b \\
    b_1 + c_1 & c_1 + a_1 & a_1 + b_1 \\
    b_2 + c_2 & c_2 + a_2 & a_2 + b_2
    \end{vmatrix}.
    $$

    *解*：将第 $1$ 列按性质 2.5 分拆为两列之和，再对两个行列式分别施以列倍加消元：

    $$
    \begin{aligned}
    D &=
    \begin{vmatrix}
    b & c + a & a + b \\
    b_1 & c_1 + a_1 & a_1 + b_1 \\
    b_2 & c_2 + a_2 & a_2 + b_2
    \end{vmatrix}
    +
    \begin{vmatrix}
    c & c + a & a + b \\
    c_1 & c_1 + a_1 & a_1 + b_1 \\
    c_2 & c_2 + a_2 & a_2 + b_2
    \end{vmatrix} \\
    &\xlongequal[\text{右式: } C_2 - C_1]{\text{左式: } C_3 - C_1}
    \begin{vmatrix}
    b & c + a & a \\
    b_1 & c_1 + a_1 & a_1 \\
    b_2 & c_2 + a_2 & a_2
    \end{vmatrix}
    +
    \begin{vmatrix}
    c & a & a + b \\
    c_1 & a_1 & a_1 + b_1 \\
    c_2 & a_2 & a_2 + b_2
    \end{vmatrix} \\
    &\xlongequal[\text{右式: } C_3 - C_2]{\text{左式: } C_2 - C_3}
    \begin{vmatrix}
    b & c & a \\
    b_1 & c_1 & a_1 \\
    b_2 & c_2 & a_2
    \end{vmatrix}
    +
    \begin{vmatrix}
    c & a & b \\
    c_1 & a_1 & b_1 \\
    c_2 & a_2 & b_2
    \end{vmatrix}.
    \end{aligned}
    $$

    对第一个行列式做两次列交换（将 $a$ 列依次移到第 $1$ 列），对第二个行列式也做两次列交换（将 $c$ 列依次移到第 $3$ 列），符号均不变，因此

    $$
    D = 2 \begin{vmatrix}
    a & b & c \\
    a_1 & b_1 & c_1 \\
    a_2 & b_2 & c_2
    \end{vmatrix}.
    $$

---

## 3. 行列式的展开与 Laplace 定理

定义 2.1 仅给出了按第 $1$ 行降阶展开的公式。借助第 2 节的性质，可以将其推广到按任意一行（列）展开，进而推广到按任意多行（列）展开。

### 3.1 按某一行（列）展开

!!! theorem math-env numbered "定理 2.5（行列式按行、列展开定理）"
    设 $A = (a_{ij})_{n\times n} \in \mathbb{F}^{n\times n}$，$A_{ij}$ 为元素 $a_{ij}$ 的代数余子式。则对任意 $1 \leqslant i \leqslant n$，有

    $$
    |A| = a_{i1} A_{i1} + a_{i2} A_{i2} + \cdots + a_{in} A_{in} = \sum_{j=1}^n a_{ij} A_{ij} \qquad (\text{按第 } i \text{ 行展开}),
    $$

    $$
    |A| = a_{1i} A_{1i} + a_{2i} A_{2i} + \cdots + a_{ni} A_{ni} = \sum_{j=1}^n a_{ji} A_{ji} \qquad (\text{按第 } i \text{ 列展开}).
    $$

*证明*：将 $|A|$ 的第 $i$ 行依次与其前一行交换，共做 $i - 1$ 次相邻行交换，将其移到第 $1$ 行，同时保持其余各行的相对次序不变。记所得矩阵为 $\widetilde{A}$，由性质 2.2 有 $|A| = (-1)^{i-1} |\widetilde{A}|$。再将 $|\widetilde{A}|$ 按定义 2.1 沿第 $1$ 行展开，注意到 $\widetilde{A}$ 中第 $1$ 行第 $j$ 列元素 $a_{ij}$ 的余子式恰好就是 $A$ 中 $a_{ij}$ 的余子式 $M_{ij}$，于是

$$
|A| = (-1)^{i-1} \sum_{j=1}^n a_{ij} (-1)^{1+j} M_{ij} = \sum_{j=1}^n a_{ij} (-1)^{i+j} M_{ij} = \sum_{j=1}^n a_{ij} A_{ij}.
$$

由性质 2.1（$|A| = |A^T|$），将上述结论应用于 $A^T$ 即得按列展开公式。 $\square$

进一步考虑某一行元素与另一行对应元素的代数余子式相乘求和的结果。引入 **Kronecker $\delta$ 记号**（Kronecker delta）：

$$
\delta_{ij} = \begin{cases}
1, & i = j, \\
0, & i \neq j.
\end{cases}
$$

!!! corollary math-env numbered "推论 2.2（代数余子式的正交性）"
    对任意 $1 \leqslant i, j \leqslant n$，有

    $$
    \sum_{k=1}^n a_{ik} A_{jk} = \delta_{ij} |A|, \qquad \sum_{k=1}^n a_{ki} A_{kj} = \delta_{ij} |A|.
    $$

*证明*：当 $i = j$ 时即为定理 2.5。当 $i \neq j$ 时，将 $|A|$ 的第 $j$ 行替换为第 $i$ 行的元素得到新行列式 $D'$。由于 $D'$ 的第 $i$ 行与第 $j$ 行完全相同，由推论 2.1 有 $D' = 0$；另一方面，将 $D'$ 按第 $j$ 行展开，由于第 $j$ 行各位置的代数余子式与第 $j$ 行自身元素无关，仍为 $A_{j1}, \dots, A_{jn}$，故 $\sum_{k=1}^n a_{ik} A_{jk} = D' = 0$。列方向同理可证。 $\square$

在实际计算中，通常先用倍加性质在某一行（列）制造出尽可能多的 $0$，再沿该行（列）展开降阶。

!!! example math-env numbered "例 2.4（消零降阶法）"
    计算四阶行列式

    $$
    D = \begin{vmatrix}
    4 & 1 & 0 & 4 \\
    1 & 0 & 1 & 2 \\
    3 & -1 & 1 & 0 \\
    1 & 2 & -4 & -5
    \end{vmatrix}.
    $$

    *解*：利用第 $3$ 行第 $2$ 列的 $-1$，将第 $2$ 列其余非零元素全部消为 $0$，再按第 $2$ 列展开：

    $$
    \begin{aligned}
    D &\xlongequal[R_4 + 2R_3]{R_1 + R_3}
    \begin{vmatrix}
    7 & 0 & 1 & 4 \\
    1 & 0 & 1 & 2 \\
    3 & -1 & 1 & 0 \\
    7 & 0 & -2 & -5
    \end{vmatrix}
    = (-1) \cdot (-1)^{3+2}
    \begin{vmatrix}
    7 & 1 & 4 \\
    1 & 1 & 2 \\
    7 & -2 & -5
    \end{vmatrix} \\
    &\xlongequal[R_3 + 2R_2]{R_1 - R_2}
    \begin{vmatrix}
    6 & 0 & 2 \\
    1 & 1 & 2 \\
    9 & 0 & -1
    \end{vmatrix}
    = 1 \cdot (-1)^{2+2}
    \begin{vmatrix}
    6 & 2 \\
    9 & -1
    \end{vmatrix}
    = -6 - 18 = -24.
    \end{aligned}
    $$

下面两个经典例子分别展示了利用展开定理建立递推关系的两种常见手法。

!!! example math-env numbered "例 2.5（Vandermonde 行列式）"
    证明 $n$ 阶 **Vandermonde 行列式**（范德蒙德行列式，$n \geqslant 2$）满足

    $$
    D_n = \begin{vmatrix}
    1 & 1 & \cdots & 1 \\
    x_1 & x_2 & \cdots & x_n \\
    x_1^2 & x_2^2 & \cdots & x_n^2 \\
    \vdots & \vdots & & \vdots \\
    x_1^{n-1} & x_2^{n-1} & \cdots & x_n^{n-1}
    \end{vmatrix}
    = \prod_{1 \leqslant i < j \leqslant n} (x_j - x_i).
    $$

    *证明*：从最后一行开始，由下至上依次将上一行的 $x_n$ 倍减去，即依次执行 $R_n - x_n R_{n-1}, R_{n-1} - x_n R_{n-2}, \dots, R_2 - x_n R_1$，得

    $$
    D_n = \begin{vmatrix}
    1 & 1 & \cdots & 1 & 1 \\
    x_1 - x_n & x_2 - x_n & \cdots & x_{n-1} - x_n & 0 \\
    x_1(x_1 - x_n) & x_2(x_2 - x_n) & \cdots & x_{n-1}(x_{n-1} - x_n) & 0 \\
    \vdots & \vdots & & \vdots & \vdots \\
    x_1^{n-2}(x_1 - x_n) & x_2^{n-2}(x_2 - x_n) & \cdots & x_{n-1}^{n-2}(x_{n-1} - x_n) & 0
    \end{vmatrix}.
    $$

    按第 $n$ 列展开，再从第 $1, 2, \dots, n-1$ 列分别提出公因子 $x_1 - x_n, x_2 - x_n, \dots, x_{n-1} - x_n$，得到

    $$
    \begin{aligned}
    D_n &= (-1)^{1+n} (x_1 - x_n)(x_2 - x_n) \cdots (x_{n-1} - x_n)
    \begin{vmatrix}
    1 & 1 & \cdots & 1 \\
    x_1 & x_2 & \cdots & x_{n-1} \\
    \vdots & \vdots & & \vdots \\
    x_1^{n-2} & x_2^{n-2} & \cdots & x_{n-1}^{n-2}
    \end{vmatrix} \\
    &= (x_n - x_1)(x_n - x_2) \cdots (x_n - x_{n-1}) D_{n-1}.
    \end{aligned}
    $$

    反复使用该递推关系直至 $D_2 = x_2 - x_1$，即得

    $$
    D_n = \prod_{1 \leqslant i < j \leqslant n} (x_j - x_i). \quad \square
    $$

    由该公式立即可见：Vandermonde 行列式非零的充要条件是 $x_1, x_2, \dots, x_n$ 两两互不相等。

!!! example math-env numbered "例 2.6（分拆与递推法）"
    计算 $n$ 阶行列式

    $$
    D_n = \begin{vmatrix}
    a + x_1 & a & \cdots & a \\
    a & a + x_2 & \cdots & a \\
    \vdots & \vdots & \ddots & \vdots \\
    a & a & \cdots & a + x_n
    \end{vmatrix}.
    $$

    *解*：把最后一列拆成 $(a, a, \dots, a)^T$ 与 $(0, 0, \dots, x_n)^T$ 两列之和：

    $$
    D_n = \begin{vmatrix}
    a + x_1 & a & \cdots & a & a \\
    a & a + x_2 & \cdots & a & a \\
    \vdots & \vdots & \ddots & \vdots & \vdots \\
    a & a & \cdots & a + x_{n-1} & a \\
    a & a & \cdots & a & a
    \end{vmatrix}
    +
    \begin{vmatrix}
    a + x_1 & a & \cdots & a & 0 \\
    a & a + x_2 & \cdots & a & 0 \\
    \vdots & \vdots & \ddots & \vdots & \vdots \\
    a & a & \cdots & a + x_{n-1} & 0 \\
    a & a & \cdots & a & x_n
    \end{vmatrix}.
    $$

    对第一个行列式，用前 $n-1$ 行依次减去第 $n$ 行，化为上三角形行列式，其值为 $x_1 x_2 \cdots x_{n-1} a$；对第二个行列式，按第 $n$ 列展开，得 $x_n D_{n-1}$。于是建立递推式

    $$
    D_n = x_1 x_2 \cdots x_{n-1} a + x_n D_{n-1}.
    $$

    依次向下展开直至 $D_1 = a + x_1$，即得

    $$
    D_n = x_1 x_2 \cdots x_n + a \sum_{i=1}^n \prod_{j \neq i} x_j.
    $$

---

### 3.2 Cramer 法则

考虑方程个数与未知数个数相等的 $n$ 元线性方程组

$$
\begin{cases}
a_{11} x_1 + a_{12} x_2 + \cdots + a_{1n} x_n = b_1, \\
a_{21} x_1 + a_{22} x_2 + \cdots + a_{2n} x_n = b_2, \\
\qquad\qquad \vdots \\
a_{n1} x_1 + a_{n2} x_2 + \cdots + a_{nn} x_n = b_n,
\end{cases}
$$

记其系数行列式为 $D = |a_{ij}|_n$，并将 $D$ 的第 $j$ 列替换为常数项列 $(b_1, b_2, \dots, b_n)^T$ 后得到的行列式记为 $D_j$（$j = 1, 2, \dots, n$）。

!!! theorem math-env numbered "定理 2.6（Cramer 法则）"
    若上述 $n$ 元线性方程组的系数行列式 $D \neq 0$，则方程组有且仅有唯一解

    $$
    x_j = \frac{D_j}{D}, \qquad j = 1, 2, \dots, n.
    $$

*证明*：分存在性与唯一性两部分证明。

1. **存在性**：将 $x_j = \dfrac{D_j}{D}$ 代入第 $i$ 个方程左端，并把每个 $D_j$ 按第 $j$ 列展开（$D_j = \sum_{k=1}^n b_k A_{kj}$），交换求和次序，利用推论 2.2 得

    $$
    \sum_{j=1}^n a_{ij} \frac{D_j}{D} = \frac{1}{D} \sum_{j=1}^n a_{ij} \sum_{k=1}^n b_k A_{kj} = \frac{1}{D} \sum_{k=1}^n b_k \left( \sum_{j=1}^n a_{ij} A_{kj} \right) = \frac{1}{D} \sum_{k=1}^n b_k \delta_{ik} D = b_i.
    $$

    因此 $(D_1/D, \dots, D_n/D)$ 满足所有方程，是方程组的解。

2. **唯一性**：设 $(c_1, c_2, \dots, c_n)$ 是方程组的任意一个解，则 $\sum_{j=1}^n a_{ij} c_j = b_i$（$i = 1, \dots, n$）。对任意 $1 \leqslant k \leqslant n$，由性质 2.3 与性质 2.6，把 $c_k D$ 的第 $k$ 列写成 $c_k (a_{1k}, \dots, a_{nk})^T$，再把其余各列 $C_j$ 乘以 $c_j$ 加到第 $k$ 列上，得

    $$
    c_k D = \begin{vmatrix}
    a_{11} & \cdots & \sum_{j=1}^n a_{1j} c_j & \cdots & a_{1n} \\
    \vdots & & \vdots & & \vdots \\
    a_{n1} & \cdots & \sum_{j=1}^n a_{nj} c_j & \cdots & a_{nn}
    \end{vmatrix}
    = \begin{vmatrix}
    a_{11} & \cdots & b_1 & \cdots & a_{1n} \\
    \vdots & & \vdots & & \vdots \\
    a_{n1} & \cdots & b_n & \cdots & a_{nn}
    \end{vmatrix}
    = D_k.
    $$

    由于 $D \neq 0$，必有 $c_k = \dfrac{D_k}{D}$（$k = 1, \dots, n$），故解唯一。 $\square$

!!! remark math-env unnumbered "注"
    - 对齐次线性方程组（$b_1 = \cdots = b_n = 0$），所有 $D_j = 0$。由 Cramer 法则立得：若系数行列式 $D \neq 0$，则齐次方程组只有零解；逆否命题即：若齐次线性方程组有非零解，必有 $D = 0$。
    - Cramer 法则需要计算 $n + 1$ 个 $n$ 阶行列式，高阶数值求解时远不如高斯消元法高效，但它在理论证明以及低阶含参数方程组求解中非常顺手。

---

### 3.3 按多行（列）展开与 Laplace 定理

把按单行（列）展开推广到同时选定 $k$ 行（列），便得到 Laplace 展开定理。

!!! definition math-env numbered "定义 2.3（$k$ 阶子式、余子式与代数余子式）"
    在 $n$ 阶行列式 $|A|$ 中任取 $k$ 行与 $k$ 列（$1 \leqslant k \leqslant n$），设所选行指标为 $1 \leqslant i_1 < i_2 < \cdots < i_k \leqslant n$，列指标为 $1 \leqslant j_1 < j_2 < \cdots < j_k \leqslant n$。

    - 这些行、列交叉位置上的元素保持原有相对次序构成的 $k$ 阶行列式，称为 $|A|$ 的一个 **$k$ 阶子式**（$k$-th order minor），记作 $D\binom{i_1 i_2 \cdots i_k}{j_1 j_2 \cdots j_k}$。
    - 划去这 $k$ 行与 $k$ 列后，剩余元素保持原有相对次序构成的 $n - k$ 阶行列式，称为该子式的**余子式**，记作 $M\binom{i_1 i_2 \cdots i_k}{j_1 j_2 \cdots j_k}$。
    - 称

        $$
        A\binom{i_1 i_2 \cdots i_k}{j_1 j_2 \cdots j_k} = (-1)^{(i_1 + i_2 + \cdots + i_k) + (j_1 + j_2 + \cdots + j_k)} M\binom{i_1 i_2 \cdots i_k}{j_1 j_2 \cdots j_k}
        $$

        为该 $k$ 阶子式的**代数余子式**。

当 $k = 1$ 时，上述定义退化为元素的余子式 $M_{ij}$ 与代数余子式 $A_{ij}$。选定 $k$ 行后，由这 $k$ 行可以构成 $\binom{n}{k}$ 个 $k$ 阶子式。

!!! theorem math-env numbered "定理 2.7（Laplace 展开定理）"
    设 $|A|$ 为 $n$ 阶行列式，$1 \leqslant k \leqslant n$。

    1. 取定 $k$ 个行指标 $1 \leqslant i_1 < i_2 < \cdots < i_k \leqslant n$，则

        $$
        |A| = \sum_{1 \leqslant j_1 < j_2 < \cdots < j_k \leqslant n} D\binom{i_1 i_2 \cdots i_k}{j_1 j_2 \cdots j_k} A\binom{i_1 i_2 \cdots i_k}{j_1 j_2 \cdots j_k}.
        $$

    2. 取定 $k$ 个列指标 $1 \leqslant j_1 < j_2 < \cdots < j_k \leqslant n$，则

        $$
        |A| = \sum_{1 \leqslant i_1 < i_2 < \cdots < i_k \leqslant n} D\binom{i_1 i_2 \cdots i_k}{j_1 j_2 \cdots j_k} A\binom{i_1 i_2 \cdots i_k}{j_1 j_2 \cdots j_k}.
        $$

*证明要点*：只需证 (1)（(2) 由转置性质立得）。将等式右端完全展开，共有 $\binom{n}{k} \cdot k! \cdot (n-k)! = n!$ 项，与左端 $|A|$ 的项数一致，且各项互不相同。因此只需核对右端任意一项的符号与左端对应项的符号相同。

记余下的行指标（升序）为 $i'_1 < \cdots < i'_{n-k}$，余下的列指标（升序）为 $j'_1 < \cdots < j'_{n-k}$。在排列 $i_1 \cdots i_k i'_1 \cdots i'_{n-k}$ 中，每个 $i_m$ 后面比它小的数恰好是 $1, \dots, i_m - 1$ 中未出现在前 $m-1$ 位的那些，共有 $i_m - m$ 个，从而

$$
\tau(i_1 \cdots i_k i'_1 \cdots i'_{n-k}) = \sum_{m=1}^k (i_m - m) = \sum_{m=1}^k i_m - \frac{k(k+1)}{2}.
$$

同理，$\tau(j_1 \cdots j_k j'_1 \cdots j'_{n-k}) = \sum_{m=1}^k j_m - \frac{k(k+1)}{2}$。设 $p_1 \cdots p_k$ 是 $j_1, \dots, j_k$ 的一个排列，$v_1 \cdots v_{n-k}$ 是 $j'_1, \dots, j'_{n-k}$ 的一个排列，则

$$
\tau(p_1 \cdots p_k v_1 \cdots v_{n-k}) \equiv \tau(j_1 \cdots j_k j'_1 \cdots j'_{n-k}) + \tau(p_1 \cdots p_k) + \tau(v_1 \cdots v_{n-k}) \pmod{2}.
$$

把两式相加，常数项 $-k(k+1)$ 为偶数消去，即得

$$
(-1)^{\tau(i_1 \cdots i_k i'_1 \cdots i'_{n-k}) + \tau(p_1 \cdots p_k v_1 \cdots v_{n-k})} = (-1)^{(i_1+\cdots+i_k)+(j_1+\cdots+j_k)} (-1)^{\tau(p_1 \cdots p_k)} (-1)^{\tau(v_1 \cdots v_{n-k})}.
$$

右端正是乘积 $D\binom{i_1 \cdots i_k}{j_1 \cdots j_k} A\binom{i_1 \cdots i_k}{j_1 \cdots j_k}$ 中对应项的符号，而左端正是定理 2.4 (1) 中 $|A|$ 对应项的符号。两式逐项相等，定理得证。 $\square$

Laplace 定理最直接的威力体现在分块行列式与矩阵乘积行列式的推导中。

!!! corollary math-env numbered "推论 2.3（分块三角形行列式）"
    设 $A \in \mathbb{F}^{r\times r}$，$B \in \mathbb{F}^{s\times s}$，则

    $$
    \begin{vmatrix}
    A_{r\times r} & O_{r\times s} \\
    C_{s\times r} & B_{s\times s}
    \end{vmatrix}
    = |A||B|,
    \qquad
    \begin{vmatrix}
    O_{r\times s} & A_{r\times r} \\
    B_{s\times s} & C_{s\times r}
    \end{vmatrix}
    = (-1)^{rs} |A||B|.
    $$

*证明*：对左式按前 $r$ 行施用 Laplace 展开，唯一可能非零的 $r$ 阶子式取自前 $r$ 列，即 $|A|$，其代数余子式为 $(-1)^{2(1+\cdots+r)} |B| = |B|$，故结果为 $|A||B|$。对右式按前 $r$ 行展开，唯一可能非零的 $r$ 阶子式取自第 $s+1, \dots, s+r$ 列，即 $|A|$，其符号指数为

$$
(1 + \cdots + r) + \big((s+1) + \cdots + (s+r)\big) = 2(1 + \cdots + r) + rs \equiv rs \pmod{2},
$$

因此结果为 $(-1)^{rs} |A||B|$。 $\square$

!!! theorem math-env numbered "定理 2.8（矩阵乘积的行列式公式）"
    设 $A, B \in \mathbb{F}^{n\times n}$，则

    $$
    |AB| = |A||B|.
    $$

*证明*：构造 $2n$ 阶分块行列式，由推论 2.3 有

$$
|A||B| = \begin{vmatrix}
A & O \\
-E & B
\end{vmatrix}.
$$

设 $A = (a_{ij})$，$B = (b_{ij})$，$C = AB = (c_{ij})$。对上述 $2n$ 阶行列式的第 $n+j$ 列（$j = 1, \dots, n$），依次加上第 $1$ 列的 $b_{1j}$ 倍、第 $2$ 列的 $b_{2j}$ 倍，直至第 $n$ 列的 $b_{nj}$ 倍。

- 右上角第 $(i, j)$ 位置变为 $0 + \sum_{k=1}^n a_{ik} b_{kj} = c_{ij}$，故右上角子块变为 $C = AB$。
- 右下角第 $(i, j)$ 位置变为 $b_{ij} + \sum_{k=1}^n (-\delta_{ik}) b_{kj} = b_{ij} - b_{ij} = 0$，故右下角子块变为 $O$。

由倍加不变性与推论 2.3，

$$
|A||B| = \begin{vmatrix}
A & C \\
-E & O
\end{vmatrix}
= (-1)^{n^2} |-E| |C| = (-1)^{n^2} (-1)^n |C| = (-1)^{n(n+1)} |C| = |C| = |AB|,
$$

其中 $n(n+1)$ 恒为偶数。 $\square$

!!! example math-env numbered "例 2.7（乘积行列式公式的应用）"
    设 $n$ 阶方阵 $A, B$ 满足 $AB + E = O$，且 $|A| = 2$，求 $|B|$。

    *解*：由 $AB = -E$ 两边取行列式，结合定理 2.8 与性质 2.3，

    $$
    |A||B| = |AB| = |-E| = (-1)^n.
    $$

    因为 $|A| = 2$，所以 $|B| = \dfrac{(-1)^n}{2}$。

---

## 4. 行列式的常用计算技巧总结

面对具体的行列式计算题，可根据矩阵的结构特征选用对应方法：

| 行列式特征 | 推荐方法 | 核心思路 |
|------------|----------|----------|
| 一般低阶数字行列式 | 化三角形法 | 用倍加变换将主对角线下方化为 $0$，取对角线乘积 |
| 某行或某列已有较多 $0$ | 消零降阶法 | 先用倍加在该行（列）多造 $0$，再按该行（列）展开 |
| 各行（列）元素之和相等 | 行（列）和提取法 | 将其余各列（行）全加到第 $1$ 列（行），提出公因子后消元 |
| 元素呈幂次递增结构 | Vandermonde 公式 | 化归为标准 Vandermonde 行列式或利用递推消元 |
| 对角线加常数、三对角或箭形结构 | 分拆与递推法 | 拆分某行（列）或展开建立 $D_n$ 与 $D_{n-1}, D_{n-2}$ 的递推式 |
| 含有大块零子矩阵 | Laplace 展开 / 分块公式 | 按零块所在的行（列）用 Laplace 定理降为低阶分块乘积 |
| 求代数余子式的线性组合 $\sum c_k A_{ik}$ | 替换行（列）法 | 将原行列式第 $i$ 行替换为 $(c_1, \dots, c_n)$ 再计算新行列式 |

---

## 参考资料

1. 盛为民、李方主编，《高等代数与解析几何》（上册），第 1 版，科学出版社，2024 年：第 2 章（第 24–51 页）。
