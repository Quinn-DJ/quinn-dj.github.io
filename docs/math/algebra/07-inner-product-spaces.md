---
title: 内积空间
up: 06-linear-spaces.md
tags:
  - 高等代数
  - 内积空间
  - 欧氏空间
  - 酉空间
---

# 第7章：内积空间

> [第6章](06-linear-spaces.md)建立了抽象线性空间的代数框架，只涉及向量的加法与数乘；本章在此基础上引入内积运算，使实线性空间与复线性空间中的向量获得长度、夹角与正交等几何概念，并进一步建立标准正交基、Schmidt 正交化方法以及正交矩阵与酉矩阵理论。

!!! note math-env unnumbered "记号约定"
    若无特别说明，本章采用以下记号：

    - $\mathbb{R}, \mathbb{C}$ 分别表示实数域与复数域，$V$ 表示 $\mathbb{R}$ 或 $\mathbb{C}$ 上的线性空间，$\theta$ 表示零向量。
    - $(\alpha, \beta)$ 表示向量 $\alpha, \beta$ 的内积；在 $\mathbb{R}^2$ 或 $\mathbb{R}^3$ 的常用内积中，也沿用点积记号 $\alpha \cdot \beta$。
    - $|\alpha| = \sqrt{(\alpha, \alpha)}$ 表示向量 $\alpha$ 的长度；$\alpha \perp \beta$ 表示 $\alpha$ 与 $\beta$ 正交，即 $(\alpha, \beta) = 0$。
    - $L(\alpha_1, \dots, \alpha_s)$ 表示由向量组 $\alpha_1, \dots, \alpha_s$ 张成的子空间。
    - $\overline{z}$ 表示复数 $z$ 的共轭，$\overline{A}$ 表示复矩阵 $A$ 的共轭矩阵，$A^H = \overline{A}^T$ 表示 $A$ 的共轭转置。
    - $E_n$（简记为 $E$）表示 $n$ 阶单位阵。

---

## 1. 欧氏空间的定义及其初步性质

### 1.1 欧氏空间与内积

在解析几何中，$\mathbb{R}^2$ 与 $\mathbb{R}^3$ 上的点积给出了向量的长度与夹角。将点积满足的核心代数性质抽象到一般的实线性空间上，就得到内积与欧氏空间的定义。本节总假定 $V$ 是实数域 $\mathbb{R}$ 上的线性空间。

!!! definition math-env numbered "定义 7.1（内积与欧氏空间）"
    设 $V$ 是实数域 $\mathbb{R}$ 上的线性空间。从 $V \times V$ 到 $\mathbb{R}$ 的映射 $(\cdot, \cdot)$ 称为 $V$ 上的一个**内积（inner product）**，如果对任意 $\alpha, \beta, \gamma \in V$ 与任意 $k \in \mathbb{R}$，它满足以下四条公理：

    1. **正定性（positive definiteness）**：$(\alpha, \alpha) \geqslant 0$，且 $(\alpha, \alpha) = 0 \iff \alpha = \theta$；
    2. **对称性（symmetry）**：$(\alpha, \beta) = (\beta, \alpha)$；
    3. **数乘线性性**：$(k\alpha, \beta) = k(\alpha, \beta)$；
    4. **加法线性性**：$(\alpha + \beta, \gamma) = (\alpha, \gamma) + (\beta, \gamma)$。

    实数域 $\mathbb{R}$ 上定义了内积的线性空间称为**欧氏空间（Euclidean space）**，或称实数域上的内积空间。

在对称性成立的前提下，内积对第二个变元也自动满足线性性，即

$$
(\beta, k\alpha) = k(\beta, \alpha), \qquad (\gamma, \alpha + \beta) = (\gamma, \alpha) + (\gamma, \beta).
$$

合并数乘与加法线性性，对任意 $k_1, k_2 \in \mathbb{R}$ 与 $\alpha, \beta, \gamma \in V$ 均有

$$
(k_1\alpha + k_2\beta, \gamma) = k_1(\alpha, \gamma) + k_2(\beta, \gamma), \qquad (\alpha, k_1\beta + k_2\gamma) = k_1(\alpha, \beta) + k_2(\alpha, \gamma),
$$

这一性质称为内积的**双线性性（bilinearity）**。特别地，取 $k = 0$ 立得 $(\theta, \beta) = (\beta, \theta) = 0$。

同一个实线性空间上可以定义不同的内积，从而形成不同的欧氏空间。另一方面，若 $W \subseteq V$ 是欧氏空间 $V$ 的子空间，则将 $V$ 的内积限制在 $W \times W$ 上时，四条公理自然保持，故欧氏空间的子空间仍是欧氏空间。

!!! example math-env numbered "例 7.1（两类典型的欧氏空间）"
    1. **$\mathbb{R}^n$ 上的内积**：设 $\varepsilon_1, \varepsilon_2, \dots, \varepsilon_n$ 是 $\mathbb{R}^n$ 的一组基，向量 $\alpha, \beta$ 在该基下的坐标分别为列向量 $X, Y$。定义

        $$
        (\alpha, \beta)_1 = X^T Y, \qquad (\alpha, \beta)_2 = 2X^T Y,
        $$

        则 $(\cdot, \cdot)_1$ 与 $(\cdot, \cdot)_2$ 均满足定义 7.1 的四条公理。习惯上称 $(\cdot, \cdot)_1$（取标准基时即 $\sum_{i=1}^n x_i y_i$）为 $\mathbb{R}^n$ 上的**标准内积（standard inner product）**或常用内积。此后若未特别说明，欧氏空间 $\mathbb{R}^n$ 均指配备标准内积的 $\mathbb{R}^n$。
    2. **连续函数空间 $C[a, b]$ 上的内积**：设 $C[a, b]$ 是闭区间 $[a, b]$ 上全体实连续函数构成的实线性空间，定义

        $$
        (f, g) = \int_a^b f(x)g(x)\,\mathrm{d}x, \qquad \forall f, g \in C[a, b].
        $$

        对称性与双线性性由定积分性质直接得出；对正定性，有 $\int_a^b f^2(x)\,\mathrm{d}x \geqslant 0$，且因 $f$ 连续，积分等于 $0$ 当且仅当 $f(x) \equiv 0$。于是 $C[a, b]$ 关于该积分内积构成一个无限维欧氏空间。

### 1.2 度量矩阵与基变换

在有限维欧氏空间中，利用内积的双线性性，任意两个向量的内积都完全由基向量两两之间的内积以及坐标决定。

!!! definition math-env numbered "定义 7.2（度量矩阵）"
    设 $\varepsilon_1, \varepsilon_2, \dots, \varepsilon_n$ 是 $n$ 维欧氏空间 $V$ 的一组基，称 $n$ 阶方阵

    $$
    A = \bigl((\varepsilon_i, \varepsilon_j)\bigr)_{n \times n} = \begin{pmatrix}
    (\varepsilon_1, \varepsilon_1) & (\varepsilon_1, \varepsilon_2) & \dots & (\varepsilon_1, \varepsilon_n) \\
    (\varepsilon_2, \varepsilon_1) & (\varepsilon_2, \varepsilon_2) & \dots & (\varepsilon_2, \varepsilon_n) \\
    \vdots & \vdots & \ddots & \vdots \\
    (\varepsilon_n, \varepsilon_1) & (\varepsilon_n, \varepsilon_2) & \dots & (\varepsilon_n, \varepsilon_n)
    \end{pmatrix}
    \tag{7.1}
    $$

    为内积在基 $\varepsilon_1, \varepsilon_2, \dots, \varepsilon_n$ 下的**度量矩阵（metric matrix）**。

若 $\alpha = \sum_{i=1}^n x_i \varepsilon_i$ 与 $\beta = \sum_{j=1}^n y_j \varepsilon_j$ 在该基下的坐标分别为 $X = (x_1, \dots, x_n)^T$ 与 $Y = (y_1, \dots, y_n)^T$，则由双线性性直接展开得

$$
(\alpha, \beta) = \sum_{i=1}^n \sum_{j=1}^n x_i y_j (\varepsilon_i, \varepsilon_j) = X^T A Y.
\tag{7.2}
$$

由内积的对称性可知 $a_{ij} = (\varepsilon_i, \varepsilon_j) = (\varepsilon_j, \varepsilon_i) = a_{ji}$，因此度量矩阵 $A$ 必为实对称矩阵。进一步，对任意非零列向量 $X \in \mathbb{R}^n$，对应的向量 $\alpha \neq \theta$，故 $X^T A X = (\alpha, \alpha) > 0$（即 $A$ 是正定矩阵，详见后续二次型章节）。

向量内积 $(\alpha, \beta)$ 的值与基的选取无关，但度量矩阵依赖于所选的基。

!!! proposition math-env numbered "命题 7.1（不同基下度量矩阵的关系）"
    设 $\varepsilon_1, \dots, \varepsilon_n$ 与 $\beta_1, \dots, \beta_n$ 是 $n$ 维欧氏空间 $V$ 的两组基，从基 $\varepsilon_1, \dots, \varepsilon_n$ 到基 $\beta_1, \dots, \beta_n$ 的过渡矩阵为 $M$。若内积在这两组基下的度量矩阵分别为 $A$ 与 $B$，则

    $$
    B = M^T A M.
    \tag{7.3}
    $$

*证明*：设任意向量 $\alpha, \beta \in V$ 在两组基下的坐标分别为 $X, Y$ 与 $X', Y'$，由基变换下的坐标变换公式有 $X = MX'$，$Y = MY'$。代入 (7.2) 得

$$
(X')^T B Y' = (\alpha, \beta) = X^T A Y = (MX')^T A (MY') = (X')^T (M^T A M) Y'.
$$

由于上式对任意 $X', Y' \in \mathbb{R}^n$ 恒成立，令 $X', Y'$ 取标准单位列向量即得 $B = M^T A M$。

式 (7.3) 表明同一内积在不同基下的度量矩阵彼此合同（后续将在二次型一章深入讨论合同关系）。

!!! example math-env numbered "例 7.2（计算度量矩阵与内积）"
    在配备标准内积的欧氏空间 $\mathbb{R}^4$ 中，已知

    $$
    \varepsilon_1 = \begin{pmatrix} 1 \\ 1 \\ 0 \\ 0 \end{pmatrix}, \quad
    \varepsilon_2 = \begin{pmatrix} 1 \\ 0 \\ 1 \\ 0 \end{pmatrix}, \quad
    \varepsilon_3 = \begin{pmatrix} -1 \\ 0 \\ 0 \\ 1 \end{pmatrix}, \quad
    \varepsilon_4 = \begin{pmatrix} 1 \\ -1 \\ -1 \\ 1 \end{pmatrix}
    $$

    是 $\mathbb{R}^4$ 的一组基，向量 $\alpha, \beta$ 在该基下的坐标分别为 $X = (1, 2, 3, 4)^T$ 与 $Y = (2, 0, 1, 0)^T$。求：（1）内积在这组基下的度量矩阵 $A$；（2）$(\alpha, \beta)$ 的值。

    *解*：

    1. 逐项计算基向量之间的标准内积：$(\varepsilon_1, \varepsilon_1) = (\varepsilon_2, \varepsilon_2) = (\varepsilon_3, \varepsilon_3) = 2$，$(\varepsilon_4, \varepsilon_4) = 4$，$(\varepsilon_1, \varepsilon_2) = 1$，$(\varepsilon_1, \varepsilon_3) = (\varepsilon_2, \varepsilon_3) = -1$，且 $\varepsilon_4$ 与 $\varepsilon_1, \varepsilon_2, \varepsilon_3$ 的内积均为 $0$。于是度量矩阵为

        $$
        A = \begin{pmatrix}
        2 & 1 & -1 & 0 \\
        1 & 2 & -1 & 0 \\
        -1 & -1 & 2 & 0 \\
        0 & 0 & 0 & 4
        \end{pmatrix}.
        $$

    2. 由公式 (7.2) 得

        $$
        (\alpha, \beta) = X^T A Y = (1, 2, 3, 4) \begin{pmatrix}
        2 & 1 & -1 & 0 \\
        1 & 2 & -1 & 0 \\
        -1 & -1 & 2 & 0 \\
        0 & 0 & 0 & 4
        \end{pmatrix} \begin{pmatrix} 2 \\ 0 \\ 1 \\ 0 \end{pmatrix} = (1, 2, 3, 16) \begin{pmatrix} 2 \\ 0 \\ 1 \\ 0 \end{pmatrix} = 5.
        $$

### 1.3 向量的长度、夹角与正交性

有了内积之后，就可以在一般欧氏空间中定义向量的长度与夹角。

!!! definition math-env numbered "定义 7.3（向量的长度）"
    设 $V$ 是欧氏空间，对任意 $\alpha \in V$，称非负实数

    $$
    |\alpha| = \sqrt{(\alpha, \alpha)}
    $$

    为向量 $\alpha$ 的**长度（length）**或**范数（norm）**。长度为 $1$ 的向量称为**单位向量（unit vector）**。

对任意非零向量 $\alpha$，向量 $\dfrac{\alpha}{|\alpha|}$ 是与 $\alpha$ 同向的单位向量，把非零向量除以自身长度的操作称为**单位化（normalization）**。

要使夹角的定义合理，必须先保证 $\left|\dfrac{(\alpha, \beta)}{|\alpha||\beta|}\right| \leqslant 1$，这正是著名的 Cauchy–Schwarz 不等式。

!!! theorem math-env numbered "定理 7.1（Cauchy–Schwarz 不等式）"
    在欧氏空间 $V$ 中，对任意 $\alpha, \beta \in V$ 均有

    $$
    |(\alpha, \beta)| \leqslant |\alpha||\beta|,
    \tag{7.4}
    $$

    且等号成立的充分必要条件是 $\alpha$ 与 $\beta$ 线性相关。

*证明*：若 $\alpha = \beta = \theta$，不等式两侧均为 $0$，且 $\alpha, \beta$ 线性相关，结论成立。若 $\alpha, \beta$ 不全为零向量，不妨设 $\alpha \neq \theta$。对任意实数 $t \in \mathbb{R}$，由内积的正定性与双线性性有

$$
|\alpha|^2 t^2 + 2(\alpha, \beta)t + |\beta|^2 = (\beta + t\alpha, \beta + t\alpha) \geqslant 0.
\tag{7.5}
$$

这是一个关于 $t$ 的实系数二次多项式（因 $|\alpha|^2 > 0$），恒非负意味着判别式非正：

$$
\Delta = 4(\alpha, \beta)^2 - 4|\alpha|^2 |\beta|^2 \leqslant 0,
$$

开方即得 (7.4)。

下面考察取等号的条件。若 (7.4) 取等号且 $\alpha \neq \theta$，则 $\Delta = 0$，二次方程 (7.5) 有实重根 $t_0 = -\dfrac{(\alpha, \beta)}{|\alpha|^2}$，此时 $(\beta + t_0\alpha, \beta + t_0\alpha) = 0$，由正定性得 $\beta + t_0\alpha = \theta$，从而 $\alpha, \beta$ 线性相关。反之，若 $\alpha, \beta$ 线性相关，则存在不全为 $0$ 的实数 $k_1, k_2$ 使 $k_1\alpha + k_2\beta = \theta$；不妨设 $k_1 \neq 0$，记 $c = -k_2/k_1$，则 $\alpha = c\beta$，直接代入得 $|(\alpha, \beta)| = |c||\beta|^2 = |\alpha||\beta|$，等号成立。

将定理 7.1 应用于例 7.1 中的两个空间，立得两条经典不等式：

- 在标准欧氏空间 $\mathbb{R}^n$ 中：

    $$
    \left(\sum_{i=1}^n x_i y_i\right)^2 \leqslant \left(\sum_{i=1}^n x_i^2\right)\left(\sum_{i=1}^n y_i^2\right).
    $$

- 在连续函数空间 $C[a, b]$ 中：

    $$
    \left(\int_a^b f(x)g(x)\,\mathrm{d}x\right)^2 \leqslant \left(\int_a^b f^2(x)\,\mathrm{d}x\right)\left(\int_a^b g^2(x)\,\mathrm{d}x\right).
    $$

由定理 7.1，对任意两个非零向量 $\alpha, \beta \in V$，比值 $\dfrac{(\alpha, \beta)}{|\alpha||\beta|}$ 落在 $[-1, 1]$ 内，因而如下夹角定义良定。

!!! definition math-env numbered "定义 7.4（夹角与正交）"
    设 $\alpha, \beta$ 为欧氏空间 $V$ 中的两个非零向量，称

    $$
    \langle \alpha, \beta \rangle = \arccos \frac{(\alpha, \beta)}{|\alpha||\beta|} \in [0, \pi]
    $$

    为 $\alpha$ 与 $\beta$ 的**夹角（angle）**。若 $(\alpha, \beta) = 0$（对非零向量即 $\langle \alpha, \beta \rangle = \dfrac{\pi}{2}$），则称 $\alpha$ 与 $\beta$ **正交（orthogonal）**，记作 $\alpha \perp \beta$。

按上述约定，零向量与 $V$ 中任意向量都正交。在 $\mathbb{R}^3$ 的标准内积下，两非零向量正交就是解析几何中的垂直；在 $C[-\pi, \pi]$ 中，三角函数系 $\{1, \sin x, \cos x, \dots, \sin nx, \cos nx, \dots\}$ 内任意两个不同函数的积分内积均为 $0$，它们构成 $[-\pi, \pi]$ 上的正交函数系，是 Fourier 级数展开的代数基础。

结合内积公理与 Cauchy–Schwarz 不等式，向量的长度满足与三维欧氏几何完全一致的度量性质。

!!! proposition math-env numbered "命题 7.2（长度的基本性质）"
    对欧氏空间 $V$ 中任意向量 $\alpha, \beta$ 与任意实数 $k$，有：

    1. **非负性与正定性**：$|\alpha| \geqslant 0$，且 $|\alpha| = 0 \iff \alpha = \theta$；
    2. **齐次性**：$|k\alpha| = |k||\alpha|$；
    3. **三角不等式（triangle inequality）**：$|\alpha + \beta| \leqslant |\alpha| + |\beta|$；
    4. **勾股定理（Pythagorean theorem）**：若 $\alpha \perp \beta$，则 $|\alpha + \beta|^2 = |\alpha|^2 + |\beta|^2$。

*证明要点*：性质 1、2 与 4 由定义直接展开即得。对性质 3，利用 (7.4) 有

$$
|\alpha + \beta|^2 = (\alpha + \beta, \alpha + \beta) = |\alpha|^2 + 2(\alpha, \beta) + |\beta|^2 \leqslant |\alpha|^2 + 2|\alpha||\beta| + |\beta|^2 = (|\alpha| + |\beta|)^2,
$$

两边开平方即得三角不等式。

此外，直接展开内积还可得到两条常用恒等式：**平行四边形法则（parallelogram law）** $|\alpha + \beta|^2 + |\alpha - \beta|^2 = 2|\alpha|^2 + 2|\beta|^2$，以及**极化恒等式（polarization identity）** $(\alpha, \beta) = \dfrac{1}{4}\bigl(|\alpha + \beta|^2 - |\alpha - \beta|^2\bigr)$，后者说明欧氏空间的内积可由长度唯一还原。

!!! theorem math-env numbered "定理 7.2（两两正交的非零向量组线性无关）"
    设 $\alpha_1, \alpha_2, \dots, \alpha_s$ 是欧氏空间 $V$ 中的一组非零向量，若它们两两正交，即 $(\alpha_i, \alpha_j) = 0$（$i \neq j$），则 $\alpha_1, \alpha_2, \dots, \alpha_s$ 线性无关。

*证明*：设存在实数 $k_1, k_2, \dots, k_s$ 使得 $k_1\alpha_1 + k_2\alpha_2 + \dots + k_s\alpha_s = \theta$。对每个 $i = 1, 2, \dots, s$，用 $\alpha_i$ 与等式两端作内积，由正交性得

$$
k_i(\alpha_i, \alpha_i) = (k_1\alpha_1 + k_2\alpha_2 + \dots + k_s\alpha_s, \alpha_i) = (\theta, \alpha_i) = 0.
$$

因 $\alpha_i \neq \theta$，故 $(\alpha_i, \alpha_i) = |\alpha_i|^2 > 0$，从而 $k_i = 0$（$i = 1, 2, \dots, s$）。因此 $\alpha_1, \alpha_2, \dots, \alpha_s$ 线性无关。

---

## 2. 标准正交基

### 2.1 正交基与标准正交基

度量矩阵越简单，内积计算越省力。当基向量两两正交且为单位向量时，度量矩阵退化为单位阵。

!!! definition math-env numbered "定义 7.5（正交基与标准正交基）"
    设 $\eta_1, \eta_2, \dots, \eta_n$ 是 $n$ 维欧氏空间 $V$ 的一组基：

    - 若它们两两正交，即 $(\eta_i, \eta_j) = 0$（$i \neq j$），则称 $\eta_1, \eta_2, \dots, \eta_n$ 为 $V$ 的一组**正交基（orthogonal basis）**；
    - 若在此基础上还满足 $|\eta_i| = 1$（$i = 1, 2, \dots, n$），则称 $\eta_1, \eta_2, \dots, \eta_n$ 为 $V$ 的一组**标准正交基（orthonormal basis）**，或称单位正交基。

!!! proposition math-env numbered "命题 7.3（标准正交基的刻画与坐标公式）"
    设 $\eta_1, \eta_2, \dots, \eta_n$ 是 $n$ 维欧氏空间 $V$ 的一组基，则以下三条等价：

    1. $\eta_1, \eta_2, \dots, \eta_n$ 是 $V$ 的一组标准正交基；
    2. 内积在该基下的度量矩阵为单位阵 $E_n$；
    3. 对任意 $\alpha, \beta \in V$，若它们在该基下的坐标分别为 $X = (x_1, \dots, x_n)^T$ 与 $Y = (y_1, \dots, y_n)^T$，则 $(\alpha, \beta) = X^T Y = \sum_{i=1}^n x_i y_i$。

    进一步，在标准正交基 $\eta_1, \dots, \eta_n$ 下，任意向量 $\alpha \in V$ 的坐标可直接由内积给出：

    $$
    \alpha = (\alpha, \eta_1)\eta_1 + (\alpha, \eta_2)\eta_2 + \dots + (\alpha, \eta_n)\eta_n, \qquad |\alpha|^2 = \sum_{i=1}^n (\alpha, \eta_i)^2.
    \tag{7.6}
    $$

*证明要点*：1 与 2 的等价性由度量矩阵定义直接看出；2 与 3 的等价性由公式 (7.2) 即得。将 $\alpha = \sum_{j=1}^n x_j \eta_j$ 两端与 $\eta_i$ 作内积，因 $(\eta_j, \eta_i) = \delta_{ij}$，立得 $x_i = (\alpha, \eta_i)$，从而得到 (7.6)。

### 2.2 Schmidt 正交化方法

任意有限维欧氏空间是否都存在标准正交基？下面的定理给出肯定的回答，并提供了显式的构造算法。

!!! theorem math-env numbered "定理 7.3（Schmidt 正交化与标准正交基的存在性）"
    设 $\varepsilon_1, \varepsilon_2, \dots, \varepsilon_n$ 是 $n$ 维欧氏空间 $V$ 的一组基，则存在 $V$ 的一组正交基 $\beta_1, \beta_2, \dots, \beta_n$，使得

    $$
    L(\varepsilon_1, \varepsilon_2, \dots, \varepsilon_i) = L(\beta_1, \beta_2, \dots, \beta_i), \qquad i = 1, 2, \dots, n.
    \tag{7.7}
    $$

    将 $\beta_1, \beta_2, \dots, \beta_n$ 逐个单位化，即得 $V$ 的一组标准正交基。

*证明*：对维数 $n$ 施数学归纳法。当 $n = 1$ 时，取 $\beta_1 = \varepsilon_1$，结论显然成立。

设结论对所有 $n - 1$ 维欧氏空间成立。对 $n$ 维欧氏空间 $V$，令 $V_1 = L(\varepsilon_1, \dots, \varepsilon_{n-1})$，则 $V_1$ 是 $V$ 的 $n - 1$ 维子空间，关于 $V$ 的内积构成欧氏空间。由归纳假设，存在 $V_1$ 的一组正交基 $\beta_1, \dots, \beta_{n-1}$ 满足 $L(\varepsilon_1, \dots, \varepsilon_i) = L(\beta_1, \dots, \beta_i)$（$i = 1, \dots, n - 1$）。

令

$$
\beta_n = \varepsilon_n - l_1\beta_1 - l_2\beta_2 - \dots - l_{n-1}\beta_{n-1},
$$

要求 $\beta_n \perp \beta_i$（$i = 1, \dots, n - 1$）。将上式两端与 $\beta_i$ 作内积，利用 $\beta_1, \dots, \beta_{n-1}$ 两两正交得

$$
(\varepsilon_n, \beta_i) - l_i(\beta_i, \beta_i) = (\beta_n, \beta_i) = 0 \implies l_i = \frac{(\varepsilon_n, \beta_i)}{(\beta_i, \beta_i)}, \qquad i = 1, \dots, n - 1.
$$

由此唯一确定了 $\beta_n$。由于 $\varepsilon_n \notin V_1 = L(\beta_1, \dots, \beta_{n-1})$，必有 $\beta_n \neq \theta$。于是 $\beta_1, \dots, \beta_n$ 是 $n$ 个两两正交的非零向量，依定理 7.2 线性无关，从而构成 $V$ 的一组正交基，且 $L(\beta_1, \dots, \beta_n) = V = L(\varepsilon_1, \dots, \varepsilon_n)$。由数学归纳法，定理对任意 $n$ 成立。

上述逐步减去投影分量的构造过程称为 **Schmidt 正交化（Gram–Schmidt orthogonalization）**，具体计算步骤汇总如下：

1. **正交化**：从已知基 $\varepsilon_1, \varepsilon_2, \dots, \varepsilon_n$ 出发，依次令

    $$
    \begin{aligned}
    \beta_1 &= \varepsilon_1, \\
    \beta_2 &= \varepsilon_2 - \frac{(\varepsilon_2, \beta_1)}{(\beta_1, \beta_1)}\beta_1, \\
    &\ \ \vdots \\
    \beta_k &= \varepsilon_k - \sum_{i=1}^{k-1} \frac{(\varepsilon_k, \beta_i)}{(\beta_i, \beta_i)}\beta_i \qquad (k = 2, \dots, n).
    \end{aligned}
    \tag{7.8}
    $$

2. **单位化**：令 $\eta_k = \dfrac{\beta_k}{|\beta_k|}$（$k = 1, 2, \dots, n$），即得标准正交基 $\eta_1, \eta_2, \dots, \eta_n$。

在实际构造标准正交基时，若只给定一组线性无关向量，可先将其扩充为 $V$ 的一组基，再施 Schmidt 正交化；若未给定任何向量组，则先任取 $V$ 的一组基再正交化。计算中若希望避免分数运算，可以在每一步将 $\beta_k$ 乘以一个正实数（改变长度不改变正交性），最后统一单位化。

!!! example math-env numbered "例 7.3（用 Schmidt 正交化构造 $\mathbb{R}^3$ 的标准正交基）"
    将 $\mathbb{R}^3$ 的基

    $$
    \varepsilon_1 = \begin{pmatrix} 1 \\ 2 \\ -1 \end{pmatrix}, \qquad
    \varepsilon_2 = \begin{pmatrix} 1 \\ 3 \\ -1 \end{pmatrix}, \qquad
    \varepsilon_3 = \begin{pmatrix} 1 \\ -1 \\ 1 \end{pmatrix}
    $$

    转化为 $\mathbb{R}^3$ 的一组标准正交基。

    *解*：按式 (7.8) 依次正交化：

    1. 取 $\beta_1 = \varepsilon_1 = (1, 2, -1)^T$，有 $(\beta_1, \beta_1) = 6$。
    2. 计算 $(\varepsilon_2, \beta_1) = 1 + 6 + 1 = 8$，故

        $$
        \beta_2 = \varepsilon_2 - \frac{(\varepsilon_2, \beta_1)}{(\beta_1, \beta_1)}\beta_1 = \begin{pmatrix} 1 \\ 3 \\ -1 \end{pmatrix} - \frac{8}{6}\begin{pmatrix} 1 \\ 2 \\ -1 \end{pmatrix} = \begin{pmatrix} -\frac{1}{3} \\ \frac{1}{3} \\ \frac{1}{3} \end{pmatrix},
        $$

        有 $(\beta_2, \beta_2) = \dfrac{1}{3}$。
    3. 计算 $(\varepsilon_3, \beta_1) = 1 - 2 - 1 = -2$，$(\varepsilon_3, \beta_2) = -\dfrac{1}{3} - \dfrac{1}{3} + \dfrac{1}{3} = -\dfrac{1}{3}$，故

        $$
        \beta_3 = \varepsilon_3 - \frac{(\varepsilon_3, \beta_1)}{(\beta_1, \beta_1)}\beta_1 - \frac{(\varepsilon_3, \beta_2)}{(\beta_2, \beta_2)}\beta_2 = \begin{pmatrix} 1 \\ -1 \\ 1 \end{pmatrix} + \frac{1}{3}\begin{pmatrix} 1 \\ 2 \\ -1 \end{pmatrix} + \begin{pmatrix} -\frac{1}{3} \\ \frac{1}{3} \\ \frac{1}{3} \end{pmatrix} = \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}.
        $$

    最后将 $\beta_1, \beta_2, \beta_3$ 分别单位化，得标准正交基

    $$
    \eta_1 = \frac{1}{\sqrt{6}}\begin{pmatrix} 1 \\ 2 \\ -1 \end{pmatrix}, \qquad
    \eta_2 = \frac{1}{\sqrt{3}}\begin{pmatrix} -1 \\ 1 \\ 1 \end{pmatrix}, \qquad
    \eta_3 = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}.
    $$

!!! remark math-env unnumbered "Gram 矩阵与向量组的线性相关性"
    对欧氏空间 $V$ 中任意一组向量 $\alpha_1, \alpha_2, \dots, \alpha_m$（不必构成基），称 $m$ 阶实对称矩阵 $G = \bigl((\alpha_i, \alpha_j)\bigr)_{m \times m}$ 为它们的 **Gram 矩阵（Gram matrix）**，其行列式 $G(\alpha_1, \dots, \alpha_m) = \det G$ 称为 **Gram 行列式（Gram determinant）**。

    齐次线性方程组 $G x = 0$ 有非零解 $x = (x_1, \dots, x_m)^T$ 当且仅当 $\sum_{j=1}^m x_j (\alpha_i, \alpha_j) = 0$（$i = 1, \dots, m$），两端乘以 $x_i$ 求和得 $\left|\sum_{j=1}^m x_j \alpha_j\right|^2 = 0$，即 $\sum_{j=1}^m x_j \alpha_j = \theta$。由此可得判定准则：

    $$
    \alpha_1, \alpha_2, \dots, \alpha_m \text{ 线性相关} \iff G(\alpha_1, \alpha_2, \dots, \alpha_m) = 0.
    $$

    当 $\alpha_1, \dots, \alpha_n$ 构成 $V$ 的一组基时，Gram 矩阵就是该基下的度量矩阵，此时其行列式恒大于 $0$。

### 2.3 正交矩阵与标准正交基的过渡矩阵

考察 $n$ 维欧氏空间中两组标准正交基之间的过渡矩阵，自然引出正交矩阵的概念。

!!! definition math-env numbered "定义 7.6（正交矩阵）"
    设 $U$ 为 $n$ 阶实方阵，若满足

    $$
    U U^T = E \quad (\text{等价于 } U^{-1} = U^T \text{ 或 } U^T U = E),
    $$

    则称 $U$ 为一个 $n$ 阶**正交矩阵（orthogonal matrix）**。

对 $U U^T = E$ 两端取行列式，得 $(\det U)^2 = 1$，故正交矩阵的行列式只能为 $1$ 或 $-1$，且正交矩阵必然可逆。利用定义可直接验证：若 $A, B$ 均为 $n$ 阶正交矩阵，则 $AB$、$A^{-1}$、$A^T$ 以及伴随矩阵 $A^* = (\det A) A^{-1}$ 也都是正交矩阵。

!!! theorem math-env numbered "定理 7.4（正交矩阵与标准正交基的等价刻画）"
    设 $V$ 为 $n$ 维欧氏空间，则：

    1. $V$ 中任意两组标准正交基之间的过渡矩阵必为正交矩阵；
    2. 若从 $V$ 的一组标准正交基 (I) 到基 (II) 的过渡矩阵是正交矩阵，则基 (II) 也是标准正交基；
    3. 一个 $n$ 阶实方阵是正交矩阵，当且仅当它是 $V$ 中某两组标准正交基之间的过渡矩阵；
    4. 一个 $n$ 阶实方阵 $U$ 是正交矩阵，当且仅当 $U$ 的列向量组（或行向量组）是标准欧氏空间 $\mathbb{R}^n$ 的一组标准正交基。

*证明*：设基 (I) 与基 (II) 下的度量矩阵分别为 $A$ 与 $B$，过渡矩阵为 $M$，由命题 7.1 有 $B = M^T A M$。

- （1）若基 (I)、(II) 均为标准正交基，由命题 7.3 知 $A = B = E$，故 $M^T M = E$，即 $M$ 为正交矩阵。
- （2）若基 (I) 为标准正交基（$A = E$）且 $M$ 为正交矩阵（$M^T M = E$），则 $B = M^T E M = E$，故基 (II) 也是标准正交基。
- （3）必要性：对任意正交矩阵 $U$，取 $V$ 的一组标准正交基 (I)（由定理 7.3 存在），以 $U$ 为过渡矩阵定义新基 (II)，由（2）知 (II) 也是标准正交基；充分性即（1）。
- （4）将 $U$ 按列分块写为 $U = (\beta_1, \beta_2, \dots, \beta_n)$，则 $U^T U$ 的 $(i, j)$ 元恰为 $\beta_i^T \beta_j = (\beta_i, \beta_j)$。于是 $U^T U = E \iff (\beta_i, \beta_j) = \delta_{ij}$，即列向量组构成 $\mathbb{R}^n$ 的标准正交基。由于 $U$ 正交等价于 $U^T$ 正交，把结论施于 $U^T$ 即得行向量组的等价刻画。

!!! example math-env numbered "例 7.4（Householder 反射矩阵）"
    设 $z \in \mathbb{R}^n$ 是单位列向量（即 $z^T z = 1$），令 $H = E - 2zz^T$，证明 $H$ 是对称的正交矩阵。

    *证明*：首先验证对称性：

    $$
    H^T = (E - 2zz^T)^T = E - 2(zz^T)^T = E - 2zz^T = H.
    $$

    再验证正交性，利用 $z^T z = 1$ 得

    $$
    H H^T = H^2 = (E - 2zz^T)(E - 2zz^T) = E - 4zz^T + 4z(z^T z)z^T = E - 4zz^T + 4zz^T = E.
    $$

    因此 $H$ 是对称的正交矩阵（几何上表示关于超平面 $z^\perp$ 的镜面反射）。

---

## 3. 酉空间

### 3.1 酉空间与复内积

若试图在复数域 $\mathbb{C}$ 上的线性空间定义内积，同时保持实数域上的对称性与双线性性，就会遇到矛盾：对任意非零向量 $\alpha$，有 $(i\alpha, i\alpha) = i^2(\alpha, \alpha) = -(\alpha, \alpha)$，无法使 $(\alpha, \alpha)$ 恒为正实数。解决这一障碍的办法，是将对称性修改为共轭对称性。

!!! definition math-env numbered "定义 7.7（复内积与酉空间）"
    设 $V$ 是复数域 $\mathbb{C}$ 上的线性空间。从 $V \times V$ 到 $\mathbb{C}$ 的映射 $(\cdot, \cdot)$ 称为 $V$ 上的一个**内积（Hermitian inner product）**，如果对任意 $\alpha, \beta, \gamma \in V$ 与任意 $k \in \mathbb{C}$，它满足：

    1. **正定性**：$(\alpha, \alpha) \geqslant 0$，且 $(\alpha, \alpha) = 0 \iff \alpha = \theta$；
    2. **共轭对称性（Hermite 对称性）**：$(\alpha, \beta) = \overline{(\beta, \alpha)}$；
    3. **第一变元数乘线性性**：$(k\alpha, \beta) = k(\alpha, \beta)$；
    4. **第一变元加法线性性**：$(\alpha + \beta, \gamma) = (\alpha, \gamma) + (\beta, \gamma)$。

    复数域 $\mathbb{C}$ 上定义了内积的线性空间称为**酉空间（unitary space）**，或称复数域上的内积空间。

由共轭对称性可知 $(\alpha, \alpha) = \overline{(\alpha, \alpha)}$，故 $(\alpha, \alpha)$ 自动是实数，从而公理 1 中的不等号有意义。同时，内积对第二个变元呈**共轭线性（antilinear）**，即对任意 $k_1, k_2 \in \mathbb{C}$ 与 $\alpha, \beta, \gamma \in V$ 有

$$
(k_1\alpha + k_2\beta, \gamma) = k_1(\alpha, \gamma) + k_2(\beta, \gamma), \qquad (\alpha, k_1\beta + k_2\gamma) = \overline{k_1}(\alpha, \beta) + \overline{k_2}(\alpha, \gamma).
\tag{7.9}
$$

这种第一变元线性、第二变元共轭线性的性质称为**半双线性性（sesquilinearity）**。

!!! example math-env numbered "例 7.5（$\mathbb{C}^n$ 上的标准内积）"
    对任意列向量 $X = (x_1, \dots, x_n)^T \in \mathbb{C}^n$ 与 $Y = (y_1, \dots, y_n)^T \in \mathbb{C}^n$，定义

    $$
    (X, Y) = X^T \overline{Y} = \sum_{i=1}^n x_i \overline{y_i}.
    $$

    容易验证它满足定义 7.7 的四条公理（特别地，$(X, X) = \sum_{i=1}^n |x_i|^2 \geqslant 0$，且等于 $0$ 当且仅当 $X = 0$）。称该内积为 $\mathbb{C}^n$ 上的**标准内积**，$\mathbb{C}^n$ 关于它构成酉空间。

### 3.2 度量矩阵、Cauchy–Schwarz 不等式与酉矩阵

设 $\varepsilon_1, \varepsilon_2, \dots, \varepsilon_n$ 是 $n$ 维酉空间 $V$ 的一组基，同样定义内积在该基下的度量矩阵为 $A = \bigl((\varepsilon_i, \varepsilon_j)\bigr)_{n \times n}$。若 $\alpha, \beta \in V$ 的坐标分别为列向量 $X, Y \in \mathbb{C}^n$，由式 (7.9) 展开得

$$
(\alpha, \beta) = X^T A \overline{Y}.
\tag{7.10}
$$

由共轭对称性，度量矩阵满足 $a_{ij} = (\varepsilon_i, \varepsilon_j) = \overline{(\varepsilon_j, \varepsilon_i)} = \overline{a_{ji}}$，即 $\overline{A} = A^T$（等价于 $A^H = A$），满足这一条件的复方阵称为 **Hermite 矩阵（Hermitian matrix）**。若从基 $\varepsilon_1, \dots, \varepsilon_n$ 到另一组基的过渡矩阵为 $M$，则新基下的度量矩阵为 $B = M^T A \overline{M}$。

在酉空间中，同样定义向量的长度为 $|\alpha| = \sqrt{(\alpha, \alpha)}$，当 $(\alpha, \beta) = 0$ 时称 $\alpha$ 与 $\beta$ 正交。由于内积一般取复数值，不再定义复向量间的几何夹角，但 Cauchy–Schwarz 不等式与三角不等式依然成立。

!!! theorem math-env numbered "定理 7.5（酉空间上的 Cauchy–Schwarz 不等式）"
    在酉空间 $V$ 中，对任意 $\alpha, \beta \in V$ 均有

    $$
    |(\alpha, \beta)| \leqslant |\alpha||\beta|,
    \tag{7.11}
    $$

    其中左端 $|\cdot|$ 为复数的模，且等号成立的充分必要条件是 $\alpha$ 与 $\beta$ 线性相关。

*证明*：若 $\alpha = \theta$，两侧均为 $0$ 且 $\alpha, \beta$ 线性相关，结论成立。若 $\alpha \neq \theta$，令 $t = -\dfrac{(\beta, \alpha)}{|\alpha|^2} \in \mathbb{C}$，则由正定性与半双线性性有

$$
\begin{aligned}
0 \leqslant (\beta + t\alpha, \beta + t\alpha)
&= (\beta, \beta) + t(\alpha, \beta) + \overline{t}(\beta, \alpha) + t\overline{t}(\alpha, \alpha) \\
&= |\beta|^2 - \frac{(\beta, \alpha)(\alpha, \beta)}{|\alpha|^2} - \frac{\overline{(\beta, \alpha)}(\beta, \alpha)}{|\alpha|^2} + \frac{|(\beta, \alpha)|^2}{|\alpha|^4}|\alpha|^2 \\
&= |\beta|^2 - \frac{|(\alpha, \beta)|^2}{|\alpha|^2}.
\end{aligned}
$$

整理即得 $|(\alpha, \beta)|^2 \leqslant |\alpha|^2|\beta|^2$，开方即得 (7.11)。等号成立当且仅当 $(\beta + t\alpha, \beta + t\alpha) = 0$，即 $\beta + t\alpha = \theta$，等价于 $\alpha, \beta$ 线性相关。

由 (7.11) 立得酉空间中的三角不等式 $|\alpha + \beta| \leqslant |\alpha| + |\beta|$（只需注意 $\operatorname{Re}(\alpha, \beta) \leqslant |(\alpha, \beta)| \leqslant |\alpha||\beta|$）。

类似于欧氏空间，酉空间中两两正交的单位基向量构成**标准正交基**，等价于其度量矩阵为单位阵 $E_n$。任意 $n$ 维酉空间都存在标准正交基，且可用与式 (7.8) 完全相同形式的 Schmidt 正交化过程构造（需保持内积中 $(\varepsilon_k, \beta_i)$ 的先后顺序，因为第一变元线性、第二变元共轭线性）。

!!! definition math-env numbered "定义 7.8（酉矩阵）"
    设 $U$ 为 $n$ 阶复方阵，若满足

    $$
    U \overline{U}^T = E \quad (\text{即 } U U^H = E \text{ 或 } U^{-1} = U^H),
    $$

    则称 $U$ 为一个 $n$ 阶**酉矩阵（unitary matrix）**。

对 $U \overline{U}^T = E$ 两端取行列式，得 $\det U \cdot \overline{\det U} = |\det U|^2 = 1$，故酉矩阵的行列式模长为 $1$。与定理 7.4 平行，酉矩阵具有如下等价刻画。

!!! proposition math-env numbered "命题 7.4（酉空间的标准正交基与酉矩阵）"
    设 $V$ 为 $n$ 维酉空间，则：

    1. $V$ 中任意两组标准正交基之间的过渡矩阵必为酉矩阵；
    2. 若从 $V$ 的一组标准正交基 (I) 到基 (II) 的过渡矩阵是酉矩阵，则基 (II) 也是标准正交基；
    3. 一个 $n$ 阶复方阵是酉矩阵，当且仅当它是 $V$ 中某两组标准正交基之间的过渡矩阵；
    4. 一个 $n$ 阶复方阵 $U$ 是酉矩阵，当且仅当 $U$ 的列向量组（或行向量组）是标准酉空间 $\mathbb{C}^n$ 的一组标准正交基。

*证明要点*：与定理 7.4 完全平行，只需将 $B = M^T A M$ 替换为 $B = M^T A \overline{M}$，并注意到 $M^T \overline{M} = E \iff \overline{M}^T M = E \iff M \overline{M}^T = E$。

### 3.3 欧氏空间与酉空间的对照

将本章核心概念在实数域与复数域上的异同汇总如下，便于复习与区分：

| 对比项目 | 欧氏空间 | 酉空间 |
|----------|----------|--------|
| 基础数域 | 实数域 $\mathbb{R}$ | 复数域 $\mathbb{C}$ |
| 对称性 | $(\alpha, \beta) = (\beta, \alpha)$ | $(\alpha, \beta) = \overline{(\beta, \alpha)}$ |
| 第二变元线性性 | $(\alpha, k\beta) = k(\alpha, \beta)$ | $(\alpha, k\beta) = \overline{k}(\alpha, \beta)$ |
| 空间 $\mathbb{F}^n$ 的标准内积 | $(X, Y) = X^T Y$ | $(X, Y) = X^T \overline{Y}$ |
| 内积的坐标表示 | $(\alpha, \beta) = X^T A Y$ | $(\alpha, \beta) = X^T A \overline{Y}$ |
| 度量矩阵 $A$ 的性质 | 实对称矩阵（$A^T = A$） | Hermite 矩阵（$\overline{A}^T = A$） |
| 过渡矩阵 $M$ 下的度量矩阵 | $B = M^T A M$ | $B = M^T A \overline{M}$ |
| 标准正交基间的过渡矩阵 | 正交矩阵（$U U^T = E$） | 酉矩阵（$U \overline{U}^T = E$） |
| 过渡矩阵行列式 | $\det U = \pm 1$ | $\lvert\det U\rvert = 1$ |

---

## 参考资料

1. 盛为民、李方主编，《高等代数与解析几何》（上册），科学出版社，2024 年第 1 版，第 7 章（7.1 至 7.3 节，第 195–207 页）。
