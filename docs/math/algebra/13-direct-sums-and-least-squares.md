---
title: 直和理论与方程组的通解公式
up: 12-multivariate-polynomials.md
tags:
  - 高等代数
  - 线性空间
  - 直和
  - 最小二乘
---

# 第13章：直和理论与方程组的通解公式

> 在[第6章](06-linear-spaces.md)线性空间与[第7章](07-inner-product-spaces.md)内积空间的基础上，本章通过子空间的交、和、直和与正交补刻画整体空间的分解结构，并将正交投影的最短距离性质应用于矛盾线性方程组的最小二乘求解。

!!! note math-env unnumbered "记号约定"
    若无特别说明，本章采用以下记号：

    - $\mathbb{F}$ 表示数域（讨论内积空间与最小二乘问题时取 $\mathbb{F} = \mathbb{R}$ 或 $\mathbb{C}$），$V$ 表示 $\mathbb{F}$ 上的线性空间，$\theta$ 表示 $V$ 中的零向量。
    - $L(S)$ 或 $L(\alpha_1, \dots, \alpha_s)$ 表示由子集 $S$ 或向量组 $\alpha_1, \dots, \alpha_s$ 生成的子空间。
    - $V_1 \cap V_2$、$V_1 + V_2$、$V_1 \oplus V_2$ 分别表示子空间的交、和与直和。
    - 在内积空间中，$(\alpha, \beta)$ 表示向量 $\alpha, \beta$ 的内积，$|\alpha| = \sqrt{(\alpha, \alpha)}$ 表示向量长度，$d(\alpha, \beta) = |\alpha - \beta|$ 表示距离，$V_1^\perp$ 表示子空间 $V_1$ 的正交补。
    - $A^T$ 表示矩阵 $A$ 的转置，$A^H = \overline{A}^T$ 表示复矩阵 $A$ 的共轭转置，$\operatorname{rank}(A)$ 表示矩阵 $A$ 的秩。

---

## 1. 子空间的交与和

回顾[第6章](06-linear-spaces.md)的子空间概念：线性空间 $V$ 的非空子集 $W$ 在 $V$ 原有的加法与数乘下仍构成线性空间，等价于 $W$ 对加法和数乘封闭。若 $V$ 是内积空间（欧氏空间或酉空间），则 $V$ 的任一子空间在原空间的内积限制下同样是内积空间。

通过考察不同子空间之间的运算与维数关系，可以将整体空间拆解为更简单的子空间来研究。下面从最基本的交运算与和运算出发。

### 1.1 子空间的交与和的定义及基本性质

!!! theorem math-env numbered "定理 13.1（子空间的交）"
    若 $V_1, V_2$ 是数域 $\mathbb{F}$ 上线性空间 $V$ 的两个子空间，则它们作为集合的交 $V_1 \cap V_2$ 也是 $V$ 的子空间。

*证明*：由于 $V_1, V_2$ 都是子空间，零向量 $\theta$ 同时属于 $V_1$ 和 $V_2$，故 $\theta \in V_1 \cap V_2$，从而 $V_1 \cap V_2$ 非空。对任意 $k, l \in \mathbb{F}$ 与 $\alpha, \beta \in V_1 \cap V_2$，有 $\alpha, \beta \in V_1$ 且 $\alpha, \beta \in V_2$。由 $V_1, V_2$ 对线性运算封闭，得 $k\alpha + l\beta \in V_1$ 且 $k\alpha + l\beta \in V_2$，于是 $k\alpha + l\beta \in V_1 \cap V_2$。故 $V_1 \cap V_2$ 是 $V$ 的子空间。

由集合交的交换律 $V_1 \cap V_2 = V_2 \cap V_1$ 与结合律 $(V_1 \cap V_2) \cap V_3 = V_1 \cap (V_2 \cap V_3)$，可以自然定义有限多个子空间的交 $\bigcap_{i=1}^s V_i$，乃至任意指标集 $\Lambda$ 上一族子空间 $\{V_\lambda\}_{\lambda \in \Lambda}$ 的交 $\bigcap_{\lambda \in \Lambda} V_\lambda$。用与定理 13.1 完全相同的方法可证，任意多个子空间的交仍是 $V$ 的子空间。

需要注意的是，两个子空间的并 $V_1 \cup V_2$ 通常不是子空间（除非其中一个包含另一个）。为了得到包含 $V_1$ 和 $V_2$ 的子空间，需要引入子空间的和。

!!! definition math-env numbered "定义 13.1（子空间的和）"
    设 $V_1, V_2$ 是数域 $\mathbb{F}$ 上线性空间 $V$ 的子空间，称集合

    $$
    V_1 + V_2 = \{\alpha_1 + \alpha_2 : \alpha_1 \in V_1,\ \alpha_2 \in V_2\}
    $$

    为 $V_1$ 与 $V_2$ 的**和（sum of subspaces）**。

!!! theorem math-env numbered "定理 13.2（子空间的和）"
    若 $V_1, V_2$ 是线性空间 $V$ 的子空间，则 $V_1 + V_2$ 也是 $V$ 的子空间。

*证明*：因为 $\theta = \theta + \theta \in V_1 + V_2$，故 $V_1 + V_2$ 非空。对任意 $k, l \in \mathbb{F}$ 与 $\alpha, \beta \in V_1 + V_2$，存在 $\alpha_1, \beta_1 \in V_1$ 及 $\alpha_2, \beta_2 \in V_2$，使 $\alpha = \alpha_1 + \alpha_2$，$\beta = \beta_1 + \beta_2$。由 $V_1, V_2$ 为子空间知 $k\alpha_1 + l\beta_1 \in V_1$ 且 $k\alpha_2 + l\beta_2 \in V_2$，从而

$$
k\alpha + l\beta = (k\alpha_1 + l\beta_1) + (k\alpha_2 + l\beta_2) \in V_1 + V_2.
$$

故 $V_1 + V_2$ 是 $V$ 的子空间。

由向量加法的交换律与结合律，可唯一定义有限个子空间的和

$$
\sum_{i=1}^s V_i = V_1 + V_2 + \dots + V_s = \{\alpha_1 + \alpha_2 + \dots + \alpha_s : \alpha_i \in V_i,\ i = 1, \dots, s\},
$$

以及任意指标集 $\Lambda$ 上无限多个子空间的和

$$
\sum_{\lambda \in \Lambda} V_\lambda = \{\alpha_{\lambda_1} + \dots + \alpha_{\lambda_s} : s \in \mathbb{N}_+,\ \lambda_i \in \Lambda,\ \alpha_{\lambda_i} \in V_{\lambda_i}\}.
$$

无限和中的每个向量仍定义为至多有限个子空间中元素之和，其“无限性”体现在可选子空间的范围上。仿照定理 13.2 易证，有限和与无限和均是 $V$ 的子空间。

!!! proposition math-env numbered "命题 13.1（交与和的基本性质）"
    设 $V_1, V_2, W$ 是线性空间 $V$ 的子空间，则：

    1. **极大性与极小性**：
       - 若 $W \subseteq V_1$ 且 $W \subseteq V_2$，则 $W \subseteq V_1 \cap V_2$，即 $V_1 \cap V_2$ 是同时包含于 $V_1$ 与 $V_2$ 的最大子空间；
       - 若 $V_1 \subseteq W$ 且 $V_2 \subseteq W$，则 $V_1 + V_2 \subseteq W$，即 $V_1 + V_2$ 是同时包含 $V_1$ 与 $V_2$ 的最小子空间。
    2. **生成关系**：$V_1 + V_2 = L(V_1 \cup V_2)$。特别地，对有限个向量 $\alpha_1, \dots, \alpha_s, \beta_1, \dots, \beta_t \in V$，有

        $$
        L(\alpha_1, \dots, \alpha_s) + L(\beta_1, \dots, \beta_t) = L(\alpha_1, \dots, \alpha_s, \beta_1, \dots, \beta_t).
        $$

    3. **包含关系的等价刻画**：以下三个条件等价：
       - (a) $V_1 \subseteq V_2$；
       - (b) $V_1 \cap V_2 = V_1$；
       - (c) $V_1 + V_2 = V_2$。

!!! example math-env numbered "例 13.1（几何解释与齐次线性方程组解空间的交）"
    1. 在 $V = \mathbb{R}^3$ 中，设 $V_1, V_2$ 是过原点的两个不重合平面，则 $V_1 + V_2 = \mathbb{R}^3$，而 $V_1 \cap V_2$ 是过原点的一条直线。若 $L_1, L_2$ 是过原点的两条不重合直线，则 $L_1 + L_2$ 是由它们确定的过原点的平面，$L_1 \cap L_2 = \{\theta\}$。
    2. 在 $V = \mathbb{F}^n$ 中，每个子空间都可表示为某个 $n$ 元齐次线性方程组的解空间。若 $V_1$ 是 $AX = 0$ 的解空间，$V_2$ 是 $BX = 0$ 的解空间，其中 $A \in \mathbb{F}^{s \times n}$，$B \in \mathbb{F}^{t \times n}$，则向量 $X \in V_1 \cap V_2$ 当且仅当 $X$ 同时满足 $AX = 0$ 与 $BX = 0$。因此，$V_1 \cap V_2$ 正是联立齐次线性方程组

        $$
        \begin{pmatrix} A \\ B \end{pmatrix} X = 0
        $$

        的解空间。

### 1.2 维数公式与基的求法

两个有限维子空间的交与和的维数之间满足一条核心恒等式，它在线性空间分解中扮演容斥原理的角色。

!!! theorem math-env numbered "定理 13.3（维数公式 / Grassmann 公式）"
    设 $V_1, V_2$ 是线性空间 $V$ 的两个有限维子空间，则 $V_1 + V_2$ 与 $V_1 \cap V_2$ 也都是有限维子空间，且满足

    $$
    \dim V_1 + \dim V_2 = \dim(V_1 + V_2) + \dim(V_1 \cap V_2).
    \tag{13.1}
    $$

*证明*：设 $\dim V_1 = n_1$，$\dim V_2 = n_2$，$\dim(V_1 \cap V_2) = m$。取 $V_1 \cap V_2$ 的一组基 $\alpha_1, \dots, \alpha_m$（当 $m = 0$ 时取空集，以下证明只需略去 $\alpha_i$ 项即可）。由于 $V_1 \cap V_2$ 是 $V_1$ 和 $V_2$ 的子空间，可将 $\alpha_1, \dots, \alpha_m$ 分别扩充为 $V_1$ 与 $V_2$ 的基：

$$
\alpha_1, \dots, \alpha_m, \beta_1, \dots, \beta_{n_1 - m} \quad (V_1\text{ 的基}),
$$

$$
\alpha_1, \dots, \alpha_m, \gamma_1, \dots, \gamma_{n_2 - m} \quad (V_2\text{ 的基}).
$$

下面证明向量组 $\alpha_1, \dots, \alpha_m, \beta_1, \dots, \beta_{n_1 - m}, \gamma_1, \dots, \gamma_{n_2 - m}$ 是 $V_1 + V_2$ 的一组基。

首先，由命题 13.1 的生成关系可知

$$
V_1 + V_2 = L(\alpha_1, \dots, \alpha_m, \beta_1, \dots, \beta_{n_1 - m}, \gamma_1, \dots, \gamma_{n_2 - m}).
$$

其次验证线性无关性。设存在数域 $\mathbb{F}$ 中的数 $k_i, p_j, q_l$ 使得

$$
\sum_{i=1}^m k_i \alpha_i + \sum_{j=1}^{n_1 - m} p_j \beta_j + \sum_{l=1}^{n_2 - m} q_l \gamma_l = \theta.
$$

移项得

$$
\sum_{i=1}^m k_i \alpha_i + \sum_{j=1}^{n_1 - m} p_j \beta_j = -\sum_{l=1}^{n_2 - m} q_l \gamma_l.
$$

上式左边属于 $V_1$，右边属于 $V_2$，因此两边共同代表的向量属于 $V_1 \cap V_2$。于是它可由 $V_1 \cap V_2$ 的基线性表出，即存在 $l_1, \dots, l_m \in \mathbb{F}$ 使得

$$
-\sum_{l=1}^{n_2 - m} q_l \gamma_l = \sum_{i=1}^m l_i \alpha_i, \quad\text{即}\quad \sum_{i=1}^m l_i \alpha_i + \sum_{l=1}^{n_2 - m} q_l \gamma_l = \theta.
$$

由 $\alpha_1, \dots, \alpha_m, \gamma_1, \dots, \gamma_{n_2 - m}$ 线性无关，得 $q_1 = \dots = q_{n_2 - m} = 0$。代回原等式有

$$
\sum_{i=1}^m k_i \alpha_i + \sum_{j=1}^{n_1 - m} p_j \beta_j = \theta.
$$

再由 $\alpha_1, \dots, \alpha_m, \beta_1, \dots, \beta_{n_1 - m}$ 线性无关，得 $k_1 = \dots = k_m = p_1 = \dots = p_{n_1 - m} = 0$。从而该向量组线性无关，构成 $V_1 + V_2$ 的一组基。于是

$$
\dim(V_1 + V_2) = m + (n_1 - m) + (n_2 - m) = n_1 + n_2 - m = \dim V_1 + \dim V_2 - \dim(V_1 \cap V_2).
$$

!!! corollary math-env numbered "推论 13.1"
    设 $V$ 是 $n$ 维线性空间，$V_1, V_2$ 是 $V$ 的两个子空间。若 $\dim V_1 + \dim V_2 > n$，则 $V_1 \cap V_2 \neq \{\theta\}$，即 $V_1$ 与 $V_2$ 必含非零公共向量。

*证明*：因为 $V_1 + V_2$ 是 $V$ 的子空间，故 $\dim(V_1 + V_2) \leqslant n$。由维数公式得

$$
\dim(V_1 \cap V_2) = \dim V_1 + \dim V_2 - \dim(V_1 + V_2) > n - n = 0,
$$

故 $V_1 \cap V_2 \neq \{\theta\}$。

在具体计算中，求两个生成子空间 $W_1 = L(\alpha_1, \dots, \alpha_s)$ 与 $W_2 = L(\beta_1, \dots, \beta_t)$ 的和与交的基与维数，通常采用**矩阵初等行变换法**：

1. 将向量 $\alpha_1, \dots, \alpha_s, \beta_1, \dots, \beta_t$ 按列排成矩阵 $A = (\alpha_1, \dots, \alpha_s, \beta_1, \dots, \beta_t)$；
2. 对 $A$ 施以初等行变换化为行最简形（reduced row echelon form）。由于初等行变换不改变列向量之间的线性关系，主元所在列对应的原向量即构成 $W_1 + W_2$ 的一组基，从而直接读出 $\dim(W_1 + W_2)$、$\dim W_1$、$\dim W_2$ 以及 $\dim(W_1 \cap W_2) = \dim W_1 + \dim W_2 - \dim(W_1 + W_2)$；
3. 利用行最简形读出自由列与主元列的线性关系，将属于 $W_1$ 与属于 $W_2$ 的项分别移到等号两侧，即得到 $W_1 \cap W_2$ 中的向量；或者设 $\gamma = \sum x_i \alpha_i = \sum y_j \beta_j$，解齐次线性方程组 $\sum x_i \alpha_i - \sum y_j \beta_j = \theta$ 的基础解系，代回 $\sum x_i \alpha_i$ 即得 $W_1 \cap W_2$ 的一组基。

!!! example math-env numbered "例 13.2（求两个子空间的和与交的基与维数）"
    在 $V = \mathbb{R}^4$ 中，设 $W_1 = L(\alpha_1, \alpha_2, \alpha_3)$，$W_2 = L(\beta_1, \beta_2)$，其中

    $$
    \alpha_1 = (1, 2, -1, -3)^T, \quad \alpha_2 = (-1, -1, 2, 1)^T, \quad \alpha_3 = (-1, -3, 0, 5)^T,
    $$

    $$
    \beta_1 = (-1, 0, 4, -2)^T, \quad \beta_2 = (0, 5, 9, -14)^T.
    $$

    求 $W_1 + W_2$ 与 $W_1 \cap W_2$ 的一组基及维数。

    *解*：构造以这五个向量为列的矩阵 $A = (\alpha_1, \alpha_2, \alpha_3, \beta_1, \beta_2)$，对其进行初等行变换化为行最简形：

    $$
    A = \begin{pmatrix}
    1 & -1 & -1 & -1 & 0 \\
    2 & -1 & -3 & 0 & 5 \\
    -1 & 2 & 0 & 4 & 9 \\
    -3 & 1 & 5 & -2 & -14
    \end{pmatrix}
    \longrightarrow
    \begin{pmatrix}
    1 & 0 & -2 & 0 & 1 \\
    0 & 1 & -1 & 0 & -3 \\
    0 & 0 & 0 & 1 & 4 \\
    0 & 0 & 0 & 0 & 0
    \end{pmatrix}.
    $$

    从行最简形的主元列位置（第 1、2、4 列）立得：

    - $\alpha_1, \alpha_2, \beta_1$ 是 $W_1 + W_2$ 的一组基，故 $\dim(W_1 + W_2) = 3$；
    - 在前三列中，$\alpha_1, \alpha_2$ 线性无关且 $\alpha_3 = -2\alpha_1 - \alpha_2$，故 $\alpha_1, \alpha_2$ 是 $W_1$ 的一组基，$\dim W_1 = 2$；
    - 易见 $\beta_1, \beta_2$ 不成比例，故 $\beta_1, \beta_2$ 是 $W_2$ 的一组基，$\dim W_2 = 2$。

    由维数公式得 $\dim(W_1 \cap W_2) = 2 + 2 - 3 = 1$。再由行最简形的第 5 列读出列向量间的线性关系

    $$
    \beta_2 = \alpha_1 - 3\alpha_2 + 4\beta_1.
    $$

    将属于 $W_1$ 和 $W_2$ 的项分置等号两边，得

    $$
    \gamma = \alpha_1 - 3\alpha_2 = -4\beta_1 + \beta_2 = (4, 5, -7, -6)^T \in W_1 \cap W_2.
    $$

    由于 $\gamma \neq \theta$ 且 $\dim(W_1 \cap W_2) = 1$，故 $\gamma = (4, 5, -7, -6)^T$ 构成 $W_1 \cap W_2$ 的一组基。

---

## 2. 直和与正交

由维数公式 (13.1) 可见，当两个子空间的交越大时，它们的和空间就越小；反之，只有当两个子空间没有非零公共向量时，它们的和空间维数才达到最大值 $\dim V_1 + \dim V_2$。这种情形对应子空间的直和分解。

### 2.1 两个子空间的直和与补空间

!!! definition math-env numbered "定义 13.2（两个子空间的直和）"
    设 $V_1, V_2$ 是线性空间 $V$ 的子空间。若 $V_1 \cap V_2 = \{\theta\}$，则称和空间 $V_1 + V_2$ 为 $V_1$ 与 $V_2$ 的**直和（direct sum）**，记作 $V_1 \oplus V_2$。

由维数公式 (13.1) 立即可得有限维情形的维数判别法。

!!! proposition math-env numbered "命题 13.2（两个子空间直和的维数判别）"
    设 $V_1, V_2$ 是线性空间 $V$ 的有限维子空间，则 $V_1 + V_2$ 是直和 $V_1 \oplus V_2$ 当且仅当

    $$
    \dim(V_1 + V_2) = \dim V_1 + \dim V_2.
    $$

定义 13.2 从子空间的整体交集出发定义了直和，下面的定理给出了从向量分解唯一性角度出发的等价刻画。

!!! theorem math-env numbered "定理 13.4（两个子空间直和的等价条件）"
    设 $V_1, V_2$ 是数域 $\mathbb{F}$ 上线性空间 $V$ 的子空间，则以下三个条件等价：

    1. $V_1 + V_2$ 是直和，即 $V_1 \cap V_2 = \{\theta\}$；
    2. 零向量在 $V_1 + V_2$ 中的表示法唯一，即若 $\alpha_1 \in V_1, \alpha_2 \in V_2$ 满足 $\alpha_1 + \alpha_2 = \theta$，则必有 $\alpha_1 = \alpha_2 = \theta$；
    3. $V_1 + V_2$ 中任一向量 $\alpha$ 都可唯一地分解为 $\alpha = \alpha_1 + \alpha_2$（$\alpha_1 \in V_1,\ \alpha_2 \in V_2$）。

*证明*：

- $(1) \Rightarrow (2)$：若 $\alpha_1 \in V_1, \alpha_2 \in V_2$ 满足 $\alpha_1 + \alpha_2 = \theta$，则 $\alpha_1 = -\alpha_2 \in V_1 \cap V_2 = \{\theta\}$，故 $\alpha_1 = \alpha_2 = \theta$。
- $(2) \Rightarrow (3)$：设 $\alpha \in V_1 + V_2$ 有两种分解 $\alpha = \alpha_1 + \alpha_2 = \alpha_1' + \alpha_2'$，其中 $\alpha_1, \alpha_1' \in V_1$，$\alpha_2, \alpha_2' \in V_2$。两式相减得 $(\alpha_1 - \alpha_1') + (\alpha_2 - \alpha_2') = \theta$。由于 $\alpha_1 - \alpha_1' \in V_1$ 且 $\alpha_2 - \alpha_2' \in V_2$，由 (2) 得 $\alpha_1 - \alpha_1' = \theta$ 且 $\alpha_2 - \alpha_2' = \theta$，即 $\alpha_1 = \alpha_1'$，$\alpha_2 = \alpha_2'$。
- $(3) \Rightarrow (1)$：任取 $\alpha \in V_1 \cap V_2$，则 $\alpha \in V_1$ 且 $-\alpha \in V_2$。因为 $\theta = \alpha + (-\alpha) = \theta + \theta$ 是零向量在 $V_1 + V_2$ 中的两种分解，由 (3) 的唯一性必有 $\alpha = \theta$，故 $V_1 \cap V_2 = \{\theta\}$。

在有限维线性空间中，任给一个子空间，总能找到另一个子空间与它构成整个空间的直和。

!!! theorem math-env numbered "定理 13.5（直和补的存在性）"
    设 $U$ 是有限维线性空间 $V$ 的任意一个子空间，则一定存在 $V$ 的子空间 $W$，使得

    $$
    V = U \oplus W.
    $$

    此时称 $W$ 为 $U$ 在 $V$ 中的**直和补（direct sum complement）**，称 $U$ 与 $W$ 互为**补空间（complementary subspaces）**。

*证明*：设 $\dim V = n$，$\dim U = m$，取 $U$ 的一组基 $\alpha_1, \dots, \alpha_m$（当 $U = \{\theta\}$ 时直接取 $W = V$）。将其扩充为 $V$ 的一组基 $\alpha_1, \dots, \alpha_m, \alpha_{m+1}, \dots, \alpha_n$，令 $W = L(\alpha_{m+1}, \dots, \alpha_n)$。显然 $V = U + W$。若 $\alpha \in U \cap W$，则存在 $k_1, \dots, k_n \in \mathbb{F}$ 使得

$$
\alpha = k_1 \alpha_1 + \dots + k_m \alpha_m = k_{m+1} \alpha_{m+1} + \dots + k_n \alpha_n.
$$

移项后由 $\alpha_1, \dots, \alpha_n$ 线性无关，得 $k_1 = \dots = k_n = 0$，从而 $\alpha = \theta$。故 $U \cap W = \{\theta\}$，即 $V = U \oplus W$。

!!! example math-env numbered "例 13.3（对称矩阵与反对称矩阵空间的直和分解）"
    设 $W_1$ 是数域 $\mathbb{F}$ 上全体 $n$ 阶对称方阵构成的子空间，$W_2$ 是全体 $n$ 阶反对称方阵构成的子空间，证明 $\mathbb{F}^{n \times n} = W_1 \oplus W_2$。

    *证明*：对任意 $A \in \mathbb{F}^{n \times n}$，有分解

    $$
    A = \frac{1}{2}(A + A^T) + \frac{1}{2}(A - A^T).
    $$

    直接验证可知 $\frac{1}{2}(A + A^T) \in W_1$（对称矩阵），$\frac{1}{2}(A - A^T) \in W_2$（反对称矩阵），故 $\mathbb{F}^{n \times n} = W_1 + W_2$。又若 $B \in W_1 \cap W_2$，则 $B^T = B$ 且 $B^T = -B$，从而 $2B = O$，得 $B = O$。因此 $W_1 \cap W_2 = \{O\}$，即 $\mathbb{F}^{n \times n} = W_1 \oplus W_2$。

!!! remark math-env unnumbered "注"
    一个子空间的补空间一般并不唯一，因为基扩充的方式有无穷多种。例如，在 $V = \mathbb{R}^3$ 中，取 $V_1$ 为 $xOy$ 坐标平面，则任意一条过原点但不落在 $xOy$ 平面内的直线 $V_2$ 都满足 $V_1 \cap V_2 = \{\theta\}$ 与 $\dim V_1 + \dim V_2 = 3$，从而都是 $V_1$ 的补空间。

### 2.2 多个子空间的直和

将两个子空间的直和推广到有限多个子空间时，必须准确把握“彼此独立”的条件。

!!! definition math-env numbered "定义 13.3（多个子空间的直和）"
    设 $V_1, V_2, \dots, V_s$ 是线性空间 $V$ 的子空间。若对每个 $i = 1, 2, \dots, s$ 均有

    $$
    V_i \cap \left(\sum_{j \neq i} V_j\right) = \{\theta\},
    \tag{13.2}
    $$

    则称和空间 $V_1 + V_2 + \dots + V_s$ 为 $V_1, V_2, \dots, V_s$ 的**直和**，记作 $V_1 \oplus V_2 \oplus \dots \oplus V_s$，或简记为 $\bigoplus_{i=1}^s V_i$。

!!! theorem math-env numbered "定理 13.6（多个子空间直和的等价刻画）"
    设 $V_1, V_2, \dots, V_s$ 是数域 $\mathbb{F}$ 上线性空间 $V$ 的子空间，令 $W = V_1 + V_2 + \dots + V_s$，则以下论断等价：

    1. $W = V_1 \oplus V_2 \oplus \dots \oplus V_s$；
    2. 零向量在 $W$ 中的表示法唯一，即若 $\alpha_i \in V_i$（$i = 1, \dots, s$）满足 $\alpha_1 + \alpha_2 + \dots + \alpha_s = \theta$，则 $\alpha_1 = \alpha_2 = \dots = \alpha_s = \theta$；
    3. $W$ 中任一向量 $\alpha$ 分解为 $\alpha = \alpha_1 + \alpha_2 + \dots + \alpha_s$（$\alpha_i \in V_i$）的表示法唯一。

    当 $\dim W < +\infty$ 时，以上各论断还分别等价于：

    4. $\dim W = \dim V_1 + \dim V_2 + \dots + \dim V_s$；
    5. 将 $V_1, \dots, V_s$ 各自的基合并在一起，恰构成 $W$ 的一组基。

*证明要点*：$(1) \Rightarrow (2) \Rightarrow (3) \Rightarrow (1)$ 的推证与定理 13.4 类似：若 $\sum_{i=1}^s \alpha_i = \theta$，则对每个 $i$ 有 $\alpha_i = -\sum_{j \neq i} \alpha_j \in V_i \cap \sum_{j \neq i} V_j = \{\theta\}$，得 $\alpha_i = \theta$；反之，若分解唯一，取 $\alpha \in V_i \cap \sum_{j \neq i} V_j$，写成 $\alpha = \sum_{j \neq i} \alpha_j$ 并移项即得 $\alpha = \theta$。

对于有限维情形的 $(1) \iff (4)$，对 $s$ 作数学归纳。反复应用维数公式 (13.1) 有

$$
\dim\left(\sum_{i=1}^s V_i\right) = \sum_{i=1}^s \dim V_i - \sum_{k=2}^s \dim\left(V_k \cap \sum_{j=1}^{k-1} V_j\right) \leqslant \sum_{i=1}^s \dim V_i,
$$

等号成立当且仅当对所有 $k = 2, \dots, s$ 均有 $V_k \cap \sum_{j=1}^{k-1} V_j = \{\theta\}$。由 (2) 易验证，这一条件等价于每个 $V_i \cap \sum_{j \neq i} V_j = \{\theta\}$，也等价于各子空间的基合并后仍线性无关，从而得到 (5)。

!!! remark math-env unnumbered "注（两两交为零不足以推出直和）"
    当 $s \geqslant 3$ 时，定义 13.3 要求每个 $V_i$ 与其余所有子空间之和的交为零，而不能弱化为“两两交为零（$V_i \cap V_j = \{\theta\},\ i \neq j$）”。

    反例：在 $\mathbb{R}^3$ 中取同一平面内过原点的三条互不重合的直线 $L_1, L_2, L_3$。它们作为一维子空间满足两两交均为 $\{\theta\}$，但它们的和空间就是所在平面，维数为 $2$，不等于 $\dim L_1 + \dim L_2 + \dim L_3 = 3$，因此 $L_1 + L_2 + L_3$ 不是直和。

下表汇总了两个与多个子空间构成直和的常用判定条件，便于做题时快速选用。

| 判定角度 | 两个子空间 $V_1 + V_2$ | 多个子空间 $V_1 + \dots + V_s$ |
| :--- | :--- | :--- |
| 交集定义 | $V_1 \cap V_2 = \{\theta\}$ | 对每个 $i$，$V_i \cap \sum_{j \neq i} V_j = \{\theta\}$（或逐次 $V_k \cap \sum_{j=1}^{k-1} V_j = \{\theta\}$） |
| 零向量分解 | $\alpha_1 + \alpha_2 = \theta \implies \alpha_1 = \alpha_2 = \theta$ | $\sum_{i=1}^s \alpha_i = \theta \implies \alpha_1 = \dots = \alpha_s = \theta$ |
| 一般向量分解 | 每个 $\alpha \in V_1 + V_2$ 分解唯一 | 每个 $\alpha \in \sum V_i$ 分解唯一 |
| 维数条件（有限维） | $\dim(V_1 + V_2) = \dim V_1 + \dim V_2$ | $\dim(\sum_{i=1}^s V_i) = \sum_{i=1}^s \dim V_i$ |
| 基的合并（有限维） | $V_1, V_2$ 的基合并为 $V_1 + V_2$ 的基 | $V_1, \dots, V_s$ 的基合并为 $\sum V_i$ 的基 |

### 2.3 正交和与正交补

在一般线性空间中，子空间的补空间不唯一。引入内积后，几何上的“垂直”约束使补空间变得唯一，这就是正交补。本小节中，$V$ 均指 $\mathbb{F} = \mathbb{R}$ 上的欧氏空间或 $\mathbb{F} = \mathbb{C}$ 上的酉空间。

!!! definition math-env numbered "定义 13.4（子空间的正交与正交和）"
    设 $V$ 是内积空间，$V_1, V_2, \dots, V_s$ 是 $V$ 的子空间，$\alpha \in V$：

    1. 若对任意 $\alpha_1 \in V_1$ 与 $\alpha_2 \in V_2$ 均有 $(\alpha_1, \alpha_2) = 0$，则称 $V_1$ 与 $V_2$ **正交（orthogonal）**，记作 $V_1 \perp V_2$；
    2. 若对任意 $\beta \in V_1$ 均有 $(\alpha, \beta) = 0$，则称向量 $\alpha$ 与子空间 $V_1$ **正交**，记作 $\alpha \perp V_1$；
    3. 若对任意 $i \neq j$ 均有 $V_i \perp V_j$，则称和空间 $V_1 + V_2 + \dots + V_s$ 为**正交和（orthogonal sum）**。

由内积的正定性与定义 13.4 直接可得以下基本性质。

!!! proposition math-env numbered "命题 13.3（正交的基本性质）"
    设 $V$ 是内积空间，$\alpha \in V$，$V_1, V_2$ 是 $V$ 的子空间，则：

    1. $\alpha \perp \alpha \iff \alpha = \theta$；
    2. 若 $\alpha \perp V_1$ 且 $\alpha \in V_1$，则 $\alpha = \theta$；
    3. 若 $V_1 \perp V_2$，则 $V_1 \cap V_2 = \{\theta\}$。

命题 13.3 的第 3 条表明两个子空间的正交和必为直和。对有限多个子空间，两两正交这一看似“两两”的条件已经足够保证整体构成直和。

!!! theorem math-env numbered "定理 13.7（正交和必为直和）"
    设 $V_1, V_2, \dots, V_s$ 是内积空间 $V$ 的子空间。若 $V_1 + V_2 + \dots + V_s$ 是正交和，则它必是直和 $V_1 \oplus V_2 \oplus \dots \oplus V_s$。

*证明*：由定理 13.6，只需证零向量表示唯一。设 $\alpha_i \in V_i$（$i = 1, \dots, s$）满足 $\alpha_1 + \alpha_2 + \dots + \alpha_s = \theta$。对任意固定的 $i$，将等式两边与 $\alpha_i$ 作内积，并利用 $j \neq i$ 时 $(\alpha_j, \alpha_i) = 0$，得

$$
0 = (\theta, \alpha_i) = \left(\sum_{j=1}^s \alpha_j, \alpha_i\right) = \sum_{j=1}^s (\alpha_j, \alpha_i) = (\alpha_i, \alpha_i).
$$

由内积正定性得 $\alpha_i = \theta$（$i = 1, \dots, s$），从而 $V_1 + \dots + V_s$ 是直和。

!!! definition math-env numbered "定义 13.5（正交补）"
    在内积空间 $V$ 中，若子空间 $V_1, V_2$ 满足 $V = V_1 + V_2$ 且 $V_1 \perp V_2$，则称 $V_1$ 与 $V_2$ 互为**正交补（orthogonal complement）**。

由于此时 $V = V_1 + V_2$ 是正交和，它自动是直和 $V = V_1 \oplus V_2$。与一般补空间不同，有限维内积空间中每个子空间的正交补不仅存在，而且唯一。

!!! theorem math-env numbered "定理 13.8（正交补的存在性与唯一性）"
    有限维内积空间 $V$ 的每个子空间 $V_1$ 都有唯一的正交补空间，记作 $V_1^\perp$。因此

    $$
    V = V_1 \oplus V_1^\perp, \qquad \dim V_1 + \dim V_1^\perp = \dim V.
    \tag{13.3}
    $$

*证明*：

**存在性**：若 $V_1 = \{\theta\}$，取 $V_2 = V$ 即为 $V_1$ 的正交补。若 $V_1 \neq \{\theta\}$，则 $V_1$ 自身是有限维内积空间，由[第7章](07-inner-product-spaces.md)可取 $V_1$ 的一组正交基 $\varepsilon_1, \dots, \varepsilon_m$，并将其扩充为 $V$ 的一组正交基 $\varepsilon_1, \dots, \varepsilon_m, \varepsilon_{m+1}, \dots, \varepsilon_n$。令 $V_2 = L(\varepsilon_{m+1}, \dots, \varepsilon_n)$，则 $V = V_1 + V_2$ 且 $V_1 \perp V_2$，故 $V_2$ 是 $V_1$ 的正交补。

**唯一性**：设 $V_2, V_3$ 都是 $V_1$ 的正交补，即 $V = V_1 \oplus V_2 = V_1 \oplus V_3$，且 $V_1 \perp V_2$，$V_1 \perp V_3$。任取 $\alpha \in V_2$，因 $\alpha \in V = V_1 \oplus V_3$，可写为 $\alpha = \alpha_1 + \alpha_3$（$\alpha_1 \in V_1,\ \alpha_3 \in V_3$）。由 $\alpha_1 \perp \alpha$ 与 $\alpha_1 \perp \alpha_3$ 得

$$
0 = (\alpha, \alpha_1) = (\alpha_1 + \alpha_3, \alpha_1) = (\alpha_1, \alpha_1) + (\alpha_3, \alpha_1) = (\alpha_1, \alpha_1),
$$

故 $\alpha_1 = \theta$，于是 $\alpha = \alpha_3 \in V_3$，即 $V_2 \subseteq V_3$。同理 $V_3 \subseteq V_2$，因此 $V_2 = V_3$。

下面的命题表明，$V_1^\perp$ 囊括了 $V$ 中所有与 $V_1$ 正交的向量，没有任何遗漏。

!!! proposition math-env numbered "命题 13.4（正交补的集合刻画与基本运算性质）"
    设 $V$ 是有限维内积空间，$V_1, W_1, W_2$ 是 $V$ 的子空间，则：

    1. $V_1^\perp = \{\alpha \in V : \alpha \perp V_1\}$；
    2. $(V_1^\perp)^\perp = V_1$；
    3. $(W_1 + W_2)^\perp = W_1^\perp \cap W_2^\perp$，$(W_1 \cap W_2)^\perp = W_1^\perp + W_2^\perp$。

*证明*：仅证 (1)，其余可由 (1) 与维数关系直接推出。令 $W = \{\alpha \in V : \alpha \perp V_1\}$。由 $V_1 \perp V_1^\perp$ 显然有 $V_1^\perp \subseteq W$。反之，任取 $\alpha \in W$，由 $V = V_1 \oplus V_1^\perp$ 可分解为 $\alpha = \alpha_1 + \alpha_2$（$\alpha_1 \in V_1,\ \alpha_2 \in V_1^\perp$）。因为 $\alpha \perp V_1$ 且 $\alpha_2 \perp V_1$，有

$$
(\alpha_1, \alpha_1) = (\alpha - \alpha_2, \alpha_1) = (\alpha, \alpha_1) - (\alpha_2, \alpha_1) = 0 - 0 = 0,
$$

故 $\alpha_1 = \theta$，从而 $\alpha = \alpha_2 \in V_1^\perp$，即 $W \subseteq V_1^\perp$。因此 $V_1^\perp = W$。

借助直和分解 $V = V_1 \oplus V_1^\perp$，对任一向量 $\alpha \in V$，都存在唯一的分解

$$
\alpha = \alpha_1 + \alpha_2, \qquad \alpha_1 \in V_1,\quad \alpha_2 \in V_1^\perp.
$$

称 $\alpha_1$ 为向量 $\alpha$ 在子空间 $V_1$ 上的**内射影（orthogonal projection）**，简称**投影**。在 $\mathbb{R}^3$ 中，若取 $V_1$ 为 $xOy$ 平面，则 $V_1^\perp$ 为 $z$ 轴所在的一维子空间，任意向量 $\alpha$ 在 $V_1$ 上的内射影 $\alpha_1$ 正是从 $\alpha$ 终点向 $xOy$ 平面作垂线所得垂足对应的向量。

!!! example math-env numbered "例 13.4（求向量在子空间上的正交投影）"
    在欧氏空间 $\mathbb{R}^3$（配标准内积）中，设 $\alpha_1 = (1, 1, 0)^T$，$\alpha_2 = (1, 0, 0)^T$，$\alpha_3 = (0, 0, 1)^T$，$\alpha = (1, 2, 3)^T$，令 $W_1 = L(\alpha_1, \alpha_2)$。求 $\alpha$ 在 $W_1$ 上的投影。

    *解*：直接计算可知 $\alpha_3 \perp \alpha_1$ 且 $\alpha_3 \perp \alpha_2$，故 $\alpha_3 \in W_1^\perp$。将 $\alpha$ 表示为

    $$
    \alpha = (1, 2, 3)^T = 2(1, 1, 0)^T - (1, 0, 0)^T + 3(0, 0, 1)^T = (2\alpha_1 - \alpha_2) + 3\alpha_3.
    $$

    其中 $2\alpha_1 - \alpha_2 = (1, 2, 0)^T \in W_1$，$3\alpha_3 = (0, 0, 3)^T \in W_1^\perp$。由直和分解的唯一性，向量 $\alpha$ 在 $W_1$ 上的投影为 $2\alpha_1 - \alpha_2 = (1, 2, 0)^T$。

---

## 3. 矛盾方程组的最小二乘解

在实际问题中，由实验数据建立的线性方程组 $AX = b$（$\mathbb{F} = \mathbb{R}$ 或 $\mathbb{C}$）往往方程个数远多于未知量个数，导致方程组无解，称为**矛盾方程组（inconsistent linear system）**。此时虽找不到精确解使误差为零，却可以寻找使误差平方和最小的近似解。内积空间中的正交投影理论恰好为这一问题提供了清晰的几何解释与代数求法。

### 3.1 距离、垂线与最佳逼近

!!! definition math-env numbered "定义 13.6（内积空间中的距离）"
    设 $V$ 是内积空间。

    1. 对任意 $\alpha, \beta \in V$，称

        $$
        d(\alpha, \beta) = |\alpha - \beta| = \sqrt{(\alpha - \beta, \alpha - \beta)}
        $$

        为向量 $\alpha$ 与 $\beta$ 之间的**距离（distance）**。
    2. 设 $W$ 是 $V$ 的子空间，$\beta \in V$，定义 $\beta$ 到 $W$ 的距离为

        $$
        d(\beta, W) = \min\{d(\alpha, \beta) : \alpha \in W\}
        $$

        （当最小值存在时，例如 $W$ 为有限维子空间）。

由内积性质与 Cauchy-Schwarz 不等式，距离满足三条基本性质：

1. **对称性**：$d(\alpha, \beta) = d(\beta, \alpha)$；
2. **正定性**：$d(\alpha, \beta) \geqslant 0$，且 $d(\alpha, \beta) = 0 \iff \alpha = \beta$；
3. **三角形不等式**：$d(\alpha, \beta) \leqslant d(\alpha, \gamma) + d(\beta, \gamma)$。

显然 $d(\beta, W) = 0 \iff \beta \in W$。当 $W = L(\alpha_1, \dots, \alpha_k)$ 为有限维子空间且 $\beta \in V \setminus W$ 时，考虑有限维子空间 $V_1 = L(\alpha_1, \dots, \alpha_k, \beta)$。由定理 13.8，$W$ 在 $V_1$ 中有唯一正交补 $W^\perp$（满足 $V_1 = W \oplus W^\perp$ 且 $\dim W^\perp = 1$），从而 $\beta$ 有唯一分解

$$
\beta = \gamma + \rho, \qquad \gamma \in W,\quad \rho \in W^\perp.
$$

由于 $\rho \perp W$，称 $\rho$ 为 $\beta$ 到 $W$ 的**垂线（perpendicular）**，$\gamma$ 为 $\beta$ 在 $W$ 上的**内射影（投影）**。下面的定理将立体几何中“点到平面垂线段最短”的事实推广到任意内积空间。

!!! theorem math-env numbered "定理 13.9（最佳逼近定理）"
    设 $W$ 是内积空间 $V$ 的有限维子空间，$\beta \in V \setminus W$，$\gamma \in W$ 是 $\beta$ 在 $W$ 上的投影，$\rho = \beta - \gamma \in W^\perp$ 是 $\beta$ 到 $W$ 的垂线。则对任意 $\delta \in W$，恒有

    $$
    |\rho| = |\beta - \gamma| \leqslant |\beta - \delta|,
    \tag{13.4}
    $$

    且等号成立当且仅当 $\delta = \gamma$。因此 $d(\beta, W) = |\rho| = |\beta - \gamma|$。

*证明*：对任意 $\delta \in W$，将 $\beta - \delta$ 改写为

$$
\beta - \delta = (\beta - \gamma) + (\gamma - \delta) = \rho + (\gamma - \delta).
$$

因为 $\gamma, \delta \in W$，所以 $\gamma - \delta \in W$，从而 $\rho \perp (\gamma - \delta)$。由[第7章](07-inner-product-spaces.md)勾股定理得

$$
|\beta - \delta|^2 = |\rho|^2 + |\gamma - \delta|^2 = |\beta - \gamma|^2 + |\gamma - \delta|^2 \geqslant |\beta - \gamma|^2.
$$

开方即得 $|\beta - \gamma| \leqslant |\beta - \delta|$，且等号成立当且仅当 $|\gamma - \delta| = 0$，即 $\delta = \gamma$。

### 3.2 最小二乘解与正规方程组

考虑数域 $\mathbb{F}$（$\mathbb{F} = \mathbb{R}$ 或 $\mathbb{C}$）上的线性方程组 $AX = b$，展开为

$$
\begin{cases}
a_{11} x_1 + a_{12} x_2 + \dots + a_{1s} x_s = b_1, \\
a_{21} x_1 + a_{22} x_2 + \dots + a_{2s} x_s = b_2, \\
\cdots \\
a_{n1} x_1 + a_{n2} x_2 + \dots + a_{ns} x_s = b_n,
\end{cases}
\tag{13.5}
$$

其中 $A = (a_{ij}) \in \mathbb{F}^{n \times s}$，$X = (x_1, \dots, x_s)^T \in \mathbb{F}^s$，$b = (b_1, \dots, b_n)^T \in \mathbb{F}^n$。

方程组 (13.5) 有解当且仅当存在 $x_1, \dots, x_s \in \mathbb{F}$ 使误差平方和

$$
d(X) = \sum_{i=1}^n \left(a_{i1} x_1 + \dots + a_{is} x_s - b_i\right)\overline{\left(a_{i1} x_1 + \dots + a_{is} x_s - b_i\right)} = |AX - b|^2
\tag{13.6}
$$

等于 $0$。无论 (13.5) 是否有解，都可以寻找 $X^0 \in \mathbb{F}^s$ 使 $d(X) = |AX - b|^2$ 达到最小值。

!!! definition math-env numbered "定义 13.7（最小二乘解与正规方程组）"
    1. 使 $|AX - b|^2$ 达到最小值的向量 $X^0 \in \mathbb{F}^s$ 称为线性方程组 $AX = b$ 的**最小二乘解（least-squares solution）**。
    2. 称线性方程组

        $$
        A^H A X = A^H b
        \tag{13.7}
        $$

        为由 $AX = b$ 导出的**正规方程组（normal equations）**。在实数域 $\mathbb{F} = \mathbb{R}$ 上，正规方程组写作 $A^T A X = A^T b$。

当 $AX = b$ 有解时，最小误差平方和为 $0$，最小二乘解恰好就是方程组的精确解；当 $AX = b$ 无解时，最小二乘解是在欧氏/酉距离意义下使 $AX$ 最逼近 $b$ 的向量。

将系数矩阵 $A$ 按列分块为 $A = (\alpha_1, \alpha_2, \dots, \alpha_s)$，则对任意 $X \in \mathbb{F}^s$，向量

$$
Y = AX = x_1 \alpha_1 + x_2 \alpha_2 + \dots + x_s \alpha_s
$$

遍历 $A$ 的列空间 $W = L(\alpha_1, \alpha_2, \dots, \alpha_s) \subseteq \mathbb{F}^n$。在配备标准内积的 $\mathbb{F}^n$ 中，$d(X) = |Y - b|^2$。由定理 13.9，$|Y - b|$ 取最小值当且仅当 $Y^0 = AX^0$ 是 $b$ 在列空间 $W$ 上的投影。由此可列出如下完全等价的推导链：

$$
\begin{aligned}
X^0 \text{ 是 } AX = b \text{ 的最小二乘解}
&\iff Y^0 = AX^0 \text{ 是 } b \text{ 在 } W = L(\alpha_1, \dots, \alpha_s) \text{ 上的投影} \\
&\iff (b - Y^0) \perp W \\
&\iff (b - Y^0) \perp \alpha_i \quad (i = 1, 2, \dots, s) \\
&\iff \alpha_i^H (b - Y^0) = 0 \quad (i = 1, 2, \dots, s) \\
&\iff A^H (b - Y^0) = 0 \\
&\iff A^H Y^0 = A^H b \\
&\iff A^H A X^0 = A^H b \\
&\iff X^0 \text{ 是正规方程组 } A^H A X = A^H b \text{ 的解}.
\end{aligned}
$$

于是得到最小二乘问题的核心定理。

!!! theorem math-env numbered "定理 13.10（最小二乘解的存在性与正规方程组刻画）"
    对 $\mathbb{F} = \mathbb{R}$ 或 $\mathbb{C}$ 上的任意线性方程组 $AX = b$，其导出的正规方程组 $A^H A X = A^H b$ 必有解；向量 $X^0$ 是 $AX = b$ 的最小二乘解，当且仅当 $X^0$ 是正规方程组 $A^H A X = A^H b$ 的解。

*证明*：等价性已由上述推导链证明。对于存在性，除几何理由（$b$ 在有限维子空间 $W$ 上的投影 $Y^0 \in W$ 必然存在，从而存在 $X^0$ 使 $AX^0 = Y^0$）外，也可以直接用矩阵的秩给出纯代数证明：

记 $L(A^H)$ 与 $L(A^H A)$ 分别为 $A^H$ 与 $A^H A$ 的列空间，显然有 $L(A^H A) \subseteq L(A^H)$。对任意复矩阵 $A$，因为齐次方程组 $AX = 0$ 与 $A^H A X = 0$ 同解（$A^H A X = 0 \implies X^H A^H A X = |AX|^2 = 0 \implies AX = 0$），故 $\operatorname{rank}(A^H A) = \operatorname{rank}(A) = \operatorname{rank}(A^H)$。于是

$$
\dim L(A^H A) = \operatorname{rank}(A^H A) = \operatorname{rank}(A^H) = \dim L(A^H),
$$

从而 $L(A^H A) = L(A^H)$。由于 $A^H b \in L(A^H) = L(A^H A)$，必存在 $X^0$ 使得 $A^H A X^0 = A^H b$。

!!! note math-env unnumbered "最小二乘解的唯一性与求解步骤"
    尽管 $b$ 在 $A$ 的列空间上的投影 $Y^0 = AX^0$ 总是唯一的，但最小二乘解 $X^0$ 未必唯一：

    - 当 $A$ 列满秩（即 $\operatorname{rank}(A) = s$）时，$A^H A$ 是 $s$ 阶可逆矩阵，此时最小二乘解唯一，且有显式公式 $X^0 = (A^H A)^{-1} A^H b$（实数域上为 $X^0 = (A^T A)^{-1} A^T b$）。
    - 当 $\operatorname{rank}(A) < s$ 时，正规方程组 $A^H A X = A^H b$ 有无穷多个解，所有最小二乘解构成一个解族，但它们对应的 $AX^0$ 均等于同一个投影向量 $Y^0$。

    求解 $AX = b$ 的最小二乘解的标准步骤为：（1）写出系数矩阵 $A$ 与右端列向量 $b$；（2）计算 $A^H A$ 与 $A^H b$（实方程组算 $A^T A$ 与 $A^T b$）；（3）用初等行变换解线性方程组 $A^H A X = A^H b$，其通解即为全部最小二乘解。

### 3.3 最小二乘法的应用与计算

!!! example math-env numbered "例 13.5（经验直线拟合：废品率与化学成分）"
    某工厂测得材料生产中的废品率 $u$ 与某化学成分含量 $x$ 的 7 组实测数据如下表所示，试求 $u$ 关于 $x$ 的近似线性公式 $u = ax + b$。

    | $x / \%$ | 3.6 | 3.7 | 3.8 | 3.9 | 4.0 | 4.1 | 4.2 |
    | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
    | $u / \%$ | 1.00 | 0.90 | 0.90 | 0.81 | 0.60 | 0.56 | 0.35 |

    *解*：将 7 组数据代入直线方程 $ax + b = u$，得到关于未知量 $a, b$ 的线性方程组

    $$
    \begin{cases}
    3.6 a + b = 1.00, \\
    3.7 a + b = 0.90, \\
    3.8 a + b = 0.90, \\
    3.9 a + b = 0.81, \\
    4.0 a + b = 0.60, \\
    4.1 a + b = 0.56, \\
    4.2 a + b = 0.35.
    \end{cases}
    $$

    该方程组显然是矛盾方程组（由第 2、3 式相减得 $a = 0$，代入第 1、2 式即得 $1.00 = 0.90$ 的矛盾）。记其为 $AX = c$，其中

    $$
    A = \begin{pmatrix}
    3.6 & 1 \\
    3.7 & 1 \\
    3.8 & 1 \\
    3.9 & 1 \\
    4.0 & 1 \\
    4.1 & 1 \\
    4.2 & 1
    \end{pmatrix}, \qquad
    X = \begin{pmatrix} a \\ b \end{pmatrix}, \qquad
    c = \begin{pmatrix}
    1.00 \\ 0.90 \\ 0.90 \\ 0.81 \\ 0.60 \\ 0.56 \\ 0.35
    \end{pmatrix}.
    $$

    计算正规方程组 $A^T A X = A^T c$ 的系数矩阵与右端项：

    $$
    A^T A = \begin{pmatrix}
    \sum x_i^2 & \sum x_i \\
    \sum x_i & 7
    \end{pmatrix}
    = \begin{pmatrix}
    106.75 & 27.3 \\
    27.3 & 7
    \end{pmatrix}, \qquad
    A^T c = \begin{pmatrix}
    \sum x_i u_i \\
    \sum u_i
    \end{pmatrix}
    = \begin{pmatrix}
    19.675 \\
    5.12
    \end{pmatrix}.
    $$

    即解二元线性方程组

    $$
    \begin{cases}
    106.75 a + 27.3 b = 19.675, \\
    27.3 a + 7 b = 5.12.
    \end{cases}
    $$

    解得精确值 $a = -\frac{293}{280} \approx -1.05$，$b = \frac{77}{16} = 4.8125 \approx 4.81$（保留三位有效数字）。于是废品率 $u$ 对化学成分 $x$ 的最小二乘近似直线为

    $$
    u = -1.05 x + 4.81.
    $$

!!! example math-env numbered "例 13.6（列不满秩情形的最小二乘解）"
    求实线性方程组 $AX = b$ 的全部最小二乘解及对应的最小误差平方和，其中

    $$
    A = \begin{pmatrix}
    1 & 0 & 1 \\
    0 & 1 & 1 \\
    1 & 1 & 2
    \end{pmatrix}, \qquad
    b = \begin{pmatrix} 1 \\ 2 \\ 0 \end{pmatrix}.
    $$

    *解*：易见 $A$ 的第 3 行等于前两行之和，而 $b$ 的第 3 分量 $0 \neq 1 + 2$，故原方程组无解；同时第 3 列等于前两列之和，故 $\operatorname{rank}(A) = 2 < 3$。

    构造正规方程组 $A^T A X = A^T b$：

    $$
    A^T A = \begin{pmatrix}
    2 & 1 & 3 \\
    1 & 2 & 3 \\
    3 & 3 & 6
    \end{pmatrix}, \qquad
    A^T b = \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}.
    $$

    对增广矩阵 $(A^T A \mid A^T b)$ 作初等行变换：

    $$
    \left(\begin{array}{ccc|c}
    2 & 1 & 3 & 1 \\
    1 & 2 & 3 & 2 \\
    3 & 3 & 6 & 3
    \end{array}\right)
    \longrightarrow
    \left(\begin{array}{ccc|c}
    1 & 0 & 1 & 0 \\
    0 & 1 & 1 & 1 \\
    0 & 0 & 0 & 0
    \end{array}\right).
    $$

    取 $x_3 = t$ 为自由未知量，得全部最小二乘解为

    $$
    X^0 = \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix} + t \begin{pmatrix} -1 \\ -1 \\ 1 \end{pmatrix}, \qquad t \in \mathbb{R}.
    $$

    无论 $t$ 取何值，对应的投影向量均为 $Y^0 = A X^0 = (0, 1, 1)^T$，残差为 $b - Y^0 = (1, 1, -1)^T$（满足 $A^T(b - Y^0) = 0$），最小误差平方和为 $|b - Y^0|^2 = 1^2 + 1^2 + (-1)^2 = 3$。

---

## 参考资料

1. 盛为民、李方主编，《高等代数与解析几何》（下册），第 1 版，科学出版社，2024 年：第 3 章（3.1 节至 3.3 节）。
