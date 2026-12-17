---
title: 线性映射与线性变换初步
up: 13-direct-sums-and-least-squares.md
tags:
  - 高等代数
  - 线性映射
  - 线性变换
  - 特征值
---

# 第14章：线性映射与线性变换初步

> 线性映射是保持线性空间加法与数乘结构的映射，线性变换则是从线性空间到自身的特殊线性映射。本章在[线性空间](06-linear-spaces.md)、[方阵的特征值与特征向量](08-eigenvalues-and-eigenvectors.md)以及[子空间直和](13-direct-sums-and-least-squares.md)的基础上，建立线性映射的运算与矩阵表示、换基公式以及线性变换的特征理论，将矩阵代数与几何变换统一起来。

!!! note math-env unnumbered "记号约定"
    若没有特别说明，本章采用以下记号：

    - $\mathbb{F}$ 表示数域（常见为 $\mathbb{R}$ 或 $\mathbb{C}$），$V, W, U$ 表示数域 $\mathbb{F}$ 上的线性空间，$\theta$ 表示零向量（必要时写作 $\theta_V, \theta_W$ 以区分所属空间）。
    - $\operatorname{Hom}_{\mathbb{F}}(V, W)$ 表示从 $V$ 到 $W$ 的全体线性映射构成的集合。
    - $\operatorname{End}_{\mathbb{F}}(V)$（也常记作 $\mathcal{L}(V)$）表示 $V$ 上的全体线性变换构成的集合，即 $\operatorname{End}_{\mathbb{F}}(V) = \operatorname{Hom}_{\mathbb{F}}(V, V)$。线性变换常用花体大写字母 $\mathcal{A}, \mathcal{B}, \mathcal{C}$ 表示，零变换记作 $\mathcal{O}$，恒等变换记作 $\mathcal{I}$（或 $I$）。
    - $E$ 或 $E_n$ 表示 $n$ 阶单位矩阵，$O$ 表示零矩阵，$\mathbb{F}^{m \times n}$ 表示数域 $\mathbb{F}$ 上的 $m \times n$ 矩阵空间。
    - 若 $\mathcal{B} = \{\alpha_1, \alpha_2, \dots, \alpha_n\}$ 为 $V$ 的一组基，线性变换 $\mathcal{A}$ 在基 $\mathcal{B}$ 下的矩阵简记为 $\{\mathcal{A}\}_{\mathcal{B}}$。
    - $\mathbb{F}[x]_n$ 表示数域 $\mathbb{F}$ 上次数小于 $n$ 的多项式与零多项式共同构成的 $n$ 维线性空间。

---

## 1. 线性映射的定义及运算

在线性空间中，最核心的运算是向量加法与数量乘法。研究两个线性空间之间的关系时，我们自然关注那些保持这两种运算不变的映射。

### 1.1 线性映射的定义与基本性质

!!! definition math-env numbered "定义 14.1.1（线性映射）"
    设 $V, W$ 是数域 $\mathbb{F}$ 上的线性空间，$\varphi: V \to W$ 是从 $V$ 到 $W$ 的映射。若对任意 $\alpha, \beta \in V$ 和任意 $k \in \mathbb{F}$，满足

    1. （保持加法）$\varphi(\alpha + \beta) = \varphi(\alpha) + \varphi(\beta)$；
    2. （保持数乘）$\varphi(k\alpha) = k\varphi(\alpha)$，

    则称 $\varphi$ 是定义在 $V$ 上取值于 $W$ 中的**线性映射（linear map）**。

上述两个条件显然等价于如下合并条件：对任意 $k, l \in \mathbb{F}$ 与 $\alpha, \beta \in V$，均有

$$
\varphi(k\alpha + l\beta) = k\varphi(\alpha) + l\varphi(\beta).
$$

由定义可直接推出线性映射的几条基本性质：

1. **零向量与负向量**：$\varphi(\theta_V) = \theta_W$，且对任意 $\alpha \in V$ 有 $\varphi(-\alpha) = -\varphi(\alpha)$。事实上，$\varphi(\theta_V) = \varphi(0 \cdot \theta_V) = 0 \cdot \varphi(\theta_V) = \theta_W$，$\varphi(-\alpha) = \varphi((-1)\alpha) = -\varphi(\alpha)$。
2. **保持线性组合**：由数学归纳法，对任意 $k_1, \dots, k_s \in \mathbb{F}$ 及 $\alpha_1, \dots, \alpha_s \in V$，有

    $$
    \varphi\left(\sum_{i=1}^{s} k_i \alpha_i\right) = \sum_{i=1}^{s} k_i \varphi(\alpha_i).
    $$

3. **保持线性相关性**：若 $\alpha_1, \alpha_2, \dots, \alpha_s$ 在 $V$ 中线性相关，则它们的像 $\varphi(\alpha_1), \varphi(\alpha_2), \dots, \varphi(\alpha_s)$ 在 $W$ 中也线性相关。反过来并不成立：若 $\alpha_1, \dots, \alpha_s$ 线性无关，它们的像可能线性相关（例如将所有向量都映到零向量的零映射）。
4. **有限维空间上由基的像唯一确定**：若 $\dim V = n$ 且 $\alpha_1, \dots, \alpha_n$ 为 $V$ 的一组基，则任意 $\alpha = \sum_{i=1}^{n} x_i \alpha_i$ 的像为 $\varphi(\alpha) = \sum_{i=1}^{n} x_i \varphi(\alpha_i)$。因此，$\varphi$ 由基向量在 $\varphi$ 下的像 $\varphi(\alpha_1), \dots, \varphi(\alpha_n)$ 唯一确定。

!!! example math-env numbered "例 14.1.1（常见线性映射）"
    1. **坐标投影与线性组合**：映射 $\varphi_1: \mathbb{R}^3 \to \mathbb{R}^2$，$(x, y, z)^T \mapsto (x, y)^T$，以及 $\varphi_2: \mathbb{R}^3 \to \mathbb{R}^3$，$(x, y, z)^T \mapsto (x + y, y + z, z + x)^T$ 都是线性映射。
    2. **微分映射**：设 $\mathbb{F}[x]$ 为数域 $\mathbb{F}$ 上的一元多项式空间，求导运算

        $$
        D: \mathbb{F}[x] \to \mathbb{F}[x], \qquad D(f(x)) = f'(x)
        $$

        满足 $(kf + lg)' = kf' + lg'$，是 $\mathbb{F}[x]$ 上的线性映射，通常称为**微分映射（differential map）**。
    3. **内积诱导的线性泛函**：设 $V$ 是欧氏空间，$\alpha_0 \in V$ 为取定的向量，定义

        $$
        \varphi: V \to \mathbb{R}, \qquad \varphi(\alpha) = (\alpha_0, \alpha).
        $$

        由内积关于第二变元的线性性，$\varphi$ 是从 $V$ 到 $\mathbb{R}$ 的线性映射。

### 1.2 $\operatorname{Hom}_{\mathbb{F}}(V, W)$ 的线性运算与复合

记 $\operatorname{Hom}_{\mathbb{F}}(V, W)$ 为从 $V$ 到 $W$ 的全体线性映射构成的集合。对任意 $\varphi, \sigma \in \operatorname{Hom}_{\mathbb{F}}(V, W)$ 以及 $k \in \mathbb{F}$，逐点定义加法与数乘：

$$
(\varphi + \sigma)(\alpha) = \varphi(\alpha) + \sigma(\alpha), \qquad (k\varphi)(\alpha) = k\varphi(\alpha), \qquad \forall \alpha \in V.
$$

容易验证 $\varphi + \sigma$ 与 $k\varphi$ 仍保持加法和数乘，因而都属于 $\operatorname{Hom}_{\mathbb{F}}(V, W)$。并且，以零映射 $\mathcal{O}(\alpha) = \theta_W$ 为零元、$(-\varphi)(\alpha) = -\varphi(\alpha)$ 为负元，可以逐条验证线性空间的八条公理均成立。因此，$\operatorname{Hom}_{\mathbb{F}}(V, W)$ 关于上述加法与数乘构成数域 $\mathbb{F}$ 上的线性空间。

进一步，设 $U$ 也是数域 $\mathbb{F}$ 上的线性空间，$\varphi \in \operatorname{Hom}_{\mathbb{F}}(V, W)$，$\psi \in \operatorname{Hom}_{\mathbb{F}}(W, U)$。定义它们的**复合（composition）**（习惯上也称为**乘积**）$\psi \circ \varphi$（简记为 $\psi\varphi$）：

$$
(\psi\varphi)(\alpha) = \psi(\varphi(\alpha)), \qquad \forall \alpha \in V.
$$

对任意 $k, l \in \mathbb{F}$ 与 $\alpha, \beta \in V$，有

$$
(\psi\varphi)(k\alpha + l\beta) = \psi(k\varphi(\alpha) + l\varphi(\beta)) = k\psi(\varphi(\alpha)) + l\psi(\varphi(\beta)) = k(\psi\varphi)(\alpha) + l(\psi\varphi)(\beta),
$$

故 $\psi\varphi \in \operatorname{Hom}_{\mathbb{F}}(V, U)$。线性映射的复合满足以下运算律（在各自有意义的前提下）：

- **结合律**：$(\chi\psi)\varphi = \chi(\psi\varphi)$；
- **左、右分配律**：$\psi(\varphi_1 + \varphi_2) = \psi\varphi_1 + \psi\varphi_2$，$(\psi_1 + \psi_2)\varphi = \psi_1\varphi + \psi_2\varphi$；
- **数乘兼容性**：$(k\psi)\varphi = \psi(k\varphi) = k(\psi\varphi)$。

即使在 $V = W = U$ 时，线性映射的乘法也与矩阵乘法一样**一般不满足交换律**。

!!! example math-env numbered "例 14.1.2（线性映射的乘法不满足交换律）"
    设 $V = \mathbb{R}^3$，标准基为 $e_1, e_2, e_3$。定义 $\varphi, \psi \in \operatorname{Hom}_{\mathbb{R}}(\mathbb{R}^3, \mathbb{R}^3)$：按右手螺旋法则，$\varphi(\alpha)$ 将向量 $\alpha$ 绕 $x$ 轴旋转 $90^\circ$，$\psi(\alpha)$ 将向量 $\alpha$ 绕 $y$ 轴旋转 $90^\circ$。

    考察 $e_3$ 在两种顺序下的像：绕 $x$ 轴转 $90^\circ$ 将 $e_3$ 映为 $-e_2$，再绕 $y$ 轴转 $90^\circ$ 保持 $-e_2$ 不动，故

    $$
    (\psi\varphi)(e_3) = \psi(-e_2) = -e_2.
    $$

    而绕 $y$ 轴转 $90^\circ$ 先将 $e_3$ 映为 $e_1$，再绕 $x$ 轴转 $90^\circ$ 保持 $e_1$ 不动，故

    $$
    (\varphi\psi)(e_3) = \varphi(e_1) = e_1.
    $$

    因此 $\psi\varphi \neq \varphi\psi$。

### 1.3 同构与可逆性

!!! definition math-env numbered "定义 14.1.2（线性空间的同构）"
    设 $\varphi: V \to W$ 是一个线性映射。如果 $\varphi$ 作为集合间的映射是双射（既单又满），则称 $\varphi$ 是 $V$ 到 $W$ 的一个**同构映射（isomorphism）**，简称**同构**。此时称 $V$ 与 $W$ 同构，记作 $V \cong W$。

!!! proposition math-env numbered "命题 14.1.1（同构的逆仍是同构）"
    若 $\varphi \in \operatorname{Hom}_{\mathbb{F}}(V, W)$ 是同构映射，则其逆映射 $\varphi^{-1}: W \to V$ 也是线性映射（因而是 $W$ 到 $V$ 的同构），且满足 $\varphi^{-1}\varphi = \mathcal{I}_V$，$\varphi\varphi^{-1} = \mathcal{I}_W$。

*证明*：因 $\varphi$ 是双射，逆映射 $\varphi^{-1}: W \to V$ 存在且为双射。任取 $\beta_1, \beta_2 \in W$ 与 $k, l \in \mathbb{F}$，设 $\alpha_1 = \varphi^{-1}(\beta_1)$，$\alpha_2 = \varphi^{-1}(\beta_2)$，则 $\varphi(\alpha_1) = \beta_1$，$\varphi(\alpha_2) = \beta_2$。由 $\varphi$ 的线性性得

$$
\varphi(k\alpha_1 + l\alpha_2) = k\varphi(\alpha_1) + l\varphi(\alpha_2) = k\beta_1 + l\beta_2.
$$

两边同时作用 $\varphi^{-1}$，即得

$$
\varphi^{-1}(k\beta_1 + l\beta_2) = k\alpha_1 + l\alpha_2 = k\varphi^{-1}(\beta_1) + l\varphi^{-1}(\beta_2),
$$

故 $\varphi^{-1} \in \operatorname{Hom}_{\mathbb{F}}(W, V)$。$\blacksquare$

同构关系是线性空间之间的等价关系：反身性由恒等映射保证，对称性由命题 14.1.1 保证，传递性由双射复合仍是双射保证。在同构意义下，数域 $\mathbb{F}$ 上的任意 $n$ 维线性空间都与 $\mathbb{F}^n$ 同构。

---

## 2. 线性映射的矩阵

在有限维线性空间中，取定一组基就能把向量唯一地表示为坐标列向量。类似地，分别在定义域与值域中取定一组基，就可以把抽象的线性映射唯一地转化为矩阵。

### 2.1 基对下的矩阵表示与同构定理

设 $V$ 与 $W$ 分别是数域 $\mathbb{F}$ 上的 $n$ 维与 $m$ 维线性空间，取定 $V$ 的一组基 $\mathcal{B}_1 = \{\alpha_1, \alpha_2, \dots, \alpha_n\}$ 与 $W$ 的一组基 $\mathcal{B}_2 = \{\beta_1, \beta_2, \dots, \beta_m\}$。

对任意 $\varphi \in \operatorname{Hom}_{\mathbb{F}}(V, W)$，每个基向量的像 $\varphi(\alpha_j) \in W$（$j = 1, 2, \dots, n$）都可唯一地用基 $\beta_1, \dots, \beta_m$ 线性表示：

$$
\begin{cases}
\varphi(\alpha_1) = a_{11}\beta_1 + a_{21}\beta_2 + \cdots + a_{m1}\beta_m, \\
\varphi(\alpha_2) = a_{12}\beta_1 + a_{22}\beta_2 + \cdots + a_{m2}\beta_m, \\
\qquad\qquad\qquad \vdots \\
\varphi(\alpha_n) = a_{1n}\beta_1 + a_{2n}\beta_2 + \cdots + a_{mn}\beta_m.
\end{cases}
$$

将其写成形式矩阵乘积：

$$
\varphi(\alpha_1, \alpha_2, \dots, \alpha_n) \triangleq (\varphi(\alpha_1), \varphi(\alpha_2), \dots, \varphi(\alpha_n)) = (\beta_1, \beta_2, \dots, \beta_m) A,
$$

其中 $A = (a_{ij})_{m \times n} \in \mathbb{F}^{m \times n}$ 的第 $j$ 列恰好是 $\varphi(\alpha_j)$ 在基 $\mathcal{B}_2$ 下的坐标列向量。称 $A$ 为线性映射 $\varphi$ 在基对 $(\mathcal{B}_1, \mathcal{B}_2)$ 下的**矩阵（matrix of a linear map）**。

利用这一关系式，可以立刻写出像向量的坐标计算公式。若 $\alpha \in V$ 在基 $\mathcal{B}_1$ 下的坐标为 $X = (x_1, \dots, x_n)^T$，即 $\alpha = (\alpha_1, \dots, \alpha_n)X$，则

$$
\varphi(\alpha) = \varphi\left(\sum_{j=1}^{n} x_j \alpha_j\right) = (\varphi(\alpha_1), \dots, \varphi(\alpha_n))X = (\beta_1, \dots, \beta_m)(AX).
$$

这表明 $\varphi(\alpha)$ 在基 $\mathcal{B}_2$ 下的坐标列向量正是 $Y = AX$。

!!! proposition math-env numbered "性质 14.2.1（线性映射与矩阵的一一对应）"
    设 $\mathcal{B}_1 = \{\alpha_1, \dots, \alpha_n\}$ 与 $\mathcal{B}_2 = \{\beta_1, \dots, \beta_m\}$ 分别是 $n$ 维空间 $V$ 与 $m$ 维空间 $W$ 的一组基，则：

    1. 对任意 $\varphi \in \operatorname{Hom}_{\mathbb{F}}(V, W)$，存在唯一的矩阵 $A \in \mathbb{F}^{m \times n}$ 满足 $\varphi(\alpha_1, \dots, \alpha_n) = (\beta_1, \dots, \beta_m)A$；
    2. 反之，对任意矩阵 $A = (a_{ij})_{m \times n} \in \mathbb{F}^{m \times n}$，存在唯一的线性映射 $\varphi \in \operatorname{Hom}_{\mathbb{F}}(V, W)$，使得它在基对 $(\mathcal{B}_1, \mathcal{B}_2)$ 下的矩阵为 $A$。

*证明要点*：第 1 条由每个向量 $\varphi(\alpha_j)$ 在基 $\mathcal{B}_2$ 下坐标的唯一性直接得出。对第 2 条，记 $\gamma_j = \sum_{i=1}^{m} a_{ij}\beta_i$（$j = 1, \dots, n$）。对任意 $\alpha = \sum_{j=1}^{n} x_j \alpha_j \in V$，定义 $\varphi(\alpha) = \sum_{j=1}^{n} x_j \gamma_j$。由于坐标 $(x_1, \dots, x_n)^T$ 唯一，$\varphi$ 是良定义的映射；进一步，若 $\alpha, \alpha'$ 的坐标分别为 $X, X'$，则 $k\alpha + l\alpha'$ 的坐标为 $kX + lX'$，代入定义式立得 $\varphi(k\alpha + l\alpha') = k\varphi(\alpha) + l\varphi(\alpha')$，故 $\varphi \in \operatorname{Hom}_{\mathbb{F}}(V, W)$ 且 $\varphi(\alpha_j) = \gamma_j$。若另有 $\tilde{\varphi} \in \operatorname{Hom}_{\mathbb{F}}(V, W)$ 满足 $\tilde{\varphi}(\alpha_j) = \gamma_j$，则对任意 $\alpha = \sum_{j=1}^{n} x_j \alpha_j$ 均有 $\tilde{\varphi}(\alpha) = \sum_{j=1}^{n} x_j \gamma_j = \varphi(\alpha)$，唯一性得证。$\blacksquare$

!!! lemma math-env numbered "引理 14.2.2（线性映射运算与矩阵运算的对应）"
    设 $\varphi, \psi \in \operatorname{Hom}_{\mathbb{F}}(V, W)$ 在基对 $(\mathcal{B}_1, \mathcal{B}_2)$ 下的矩阵分别为 $A, B \in \mathbb{F}^{m \times n}$，$k \in \mathbb{F}$，则：

    1. $\varphi + \psi$ 在基对 $(\mathcal{B}_1, \mathcal{B}_2)$ 下的矩阵为 $A + B$；
    2. $k\varphi$ 在基对 $(\mathcal{B}_1, \mathcal{B}_2)$ 下的矩阵为 $kA$。

*证明*：按矩阵表示的定义直接计算即可：

$$
(\varphi + \psi)(\alpha_1, \dots, \alpha_n) = \varphi(\alpha_1, \dots, \alpha_n) + \psi(\alpha_1, \dots, \alpha_n) = (\beta_1, \dots, \beta_m)(A + B),
$$

$$
(k\varphi)(\alpha_1, \dots, \alpha_n) = k\varphi(\alpha_1, \dots, \alpha_n) = (\beta_1, \dots, \beta_m)(kA). \qquad \blacksquare
$$

结合性质 14.2.1 与引理 14.2.2，立刻得到下面的同构定理。

!!! theorem math-env numbered "定理 14.2.3（$\operatorname{Hom}_{\mathbb{F}}(V, W)$ 与矩阵空间的同构）"
    设 $\mathcal{B}_1 = \{\alpha_1, \dots, \alpha_n\}$ 与 $\mathcal{B}_2 = \{\beta_1, \dots, \beta_m\}$ 分别是 $n$ 维空间 $V$ 与 $m$ 维空间 $W$ 的一组基，则映射

    $$
    \Phi: \operatorname{Hom}_{\mathbb{F}}(V, W) \to \mathbb{F}^{m \times n}, \qquad \Phi(\varphi) = A
    $$

    （其中 $A$ 为 $\varphi$ 在基对 $(\mathcal{B}_1, \mathcal{B}_2)$ 下的矩阵）是线性空间同构。特别地，

    $$
    \operatorname{Hom}_{\mathbb{F}}(V, W) \cong \mathbb{F}^{m \times n}, \qquad \dim \operatorname{Hom}_{\mathbb{F}}(V, W) = mn.
    $$

下面考察复合映射与矩阵乘法的关系。

!!! theorem math-env numbered "定理 14.2.4（复合映射的矩阵）"
    设 $V, W, U$ 是数域 $\mathbb{F}$ 上的有限维线性空间，$\mathcal{B}_1 = \{\alpha_1, \dots, \alpha_n\}$、$\mathcal{B}_2 = \{\beta_1, \dots, \beta_m\}$、$\mathcal{B}_3 = \{\gamma_1, \dots, \gamma_s\}$ 分别是 $V, W, U$ 的一组基。若 $\varphi \in \operatorname{Hom}_{\mathbb{F}}(V, W)$ 在基对 $(\mathcal{B}_1, \mathcal{B}_2)$ 下的矩阵为 $A \in \mathbb{F}^{m \times n}$，$\psi \in \operatorname{Hom}_{\mathbb{F}}(W, U)$ 在基对 $(\mathcal{B}_2, \mathcal{B}_3)$ 下的矩阵为 $B \in \mathbb{F}^{s \times m}$，则复合映射 $\psi\varphi \in \operatorname{Hom}_{\mathbb{F}}(V, U)$ 在基对 $(\mathcal{B}_1, \mathcal{B}_3)$ 下的矩阵为 $BA$。

*证明*：由已知有 $\varphi(\alpha_1, \dots, \alpha_n) = (\beta_1, \dots, \beta_m)A$ 与 $\psi(\beta_1, \dots, \beta_m) = (\gamma_1, \dots, \gamma_s)B$。利用 $\psi$ 的线性性，将 $\psi$ 逐列作用于前式得

$$
\begin{aligned}
(\psi\varphi)(\alpha_1, \dots, \alpha_n) &= \psi(\varphi(\alpha_1, \dots, \alpha_n)) = \psi((\beta_1, \dots, \beta_m)A) \\
&= \psi(\beta_1, \dots, \beta_m)A = ((\gamma_1, \dots, \gamma_s)B)A = (\gamma_1, \dots, \gamma_s)(BA).
\end{aligned}
$$

由矩阵表示的唯一性，即知 $\psi\varphi$ 在基对 $(\mathcal{B}_1, \mathcal{B}_3)$ 下的矩阵为 $BA$。$\blacksquare$

### 2.2 换基公式

当 $V$ 与 $W$ 的基发生改变时，同一个线性映射对应的矩阵如何变化？

!!! proposition math-env numbered "命题 14.2.5（线性映射的换基公式）"
    设 $\varphi \in \operatorname{Hom}_{\mathbb{F}}(V, W)$ 在基对 $(\mathcal{B}_1, \mathcal{B}_2)$ 下的矩阵为 $A$，在基对 $(\mathcal{B}'_1, \mathcal{B}'_2)$ 下的矩阵为 $B$。其中 $V$ 的基满足

    $$
    (\alpha'_1, \dots, \alpha'_n) = (\alpha_1, \dots, \alpha_n)M,
    $$

    $W$ 的基满足

    $$
    (\beta'_1, \dots, \beta'_m) = (\beta_1, \dots, \beta_m)N,
    $$

    $M \in \mathbb{F}^{n \times n}$ 与 $N \in \mathbb{F}^{m \times m}$ 分别为过渡矩阵（均为可逆矩阵）。则

    $$
    B = N^{-1} A M.
    $$

*证明*：利用 $\varphi$ 的线性性与两组过渡关系，直接计算

$$
\begin{aligned}
\varphi(\alpha'_1, \dots, \alpha'_n) &= \varphi((\alpha_1, \dots, \alpha_n)M) = \varphi(\alpha_1, \dots, \alpha_n)M \\
&= (\beta_1, \dots, \beta_m)AM = (\beta'_1, \dots, \beta'_m)N^{-1}AM.
\end{aligned}
$$

另一方面，$\varphi(\alpha'_1, \dots, \alpha'_n) = (\beta'_1, \dots, \beta'_m)B$。比较两式即得 $B = N^{-1} A M$。$\blacksquare$

由换基公式可知，同一个线性映射在不同基对下的矩阵彼此**等价（equivalent）**。因为乘以可逆矩阵不改变矩阵的秩，所以 $\operatorname{rank}(B) = \operatorname{rank}(A)$，这说明矩阵的秩是线性映射本身的不变量（即后面要研究的像空间维数 $\dim \operatorname{Im}\varphi$）。

!!! example math-env numbered "例 14.2.1（内积线性映射的矩阵）"
    设 $V$ 是 $n$ 维欧氏空间，$\alpha_0 \in V$ 为取定的向量，$\varphi: V \to \mathbb{R}$ 定义为 $\varphi(\alpha) = (\alpha, \alpha_0)$。取 $V$ 的一组基 $\alpha_1, \alpha_2, \dots, \alpha_n$，并取非零实数 $r \in \mathbb{R}$ 作为一维空间 $\mathbb{R}$ 的基。

    由于对每个 $j = 1, 2, \dots, n$ 有

    $$
    \varphi(\alpha_j) = (\alpha_j, \alpha_0) = \frac{(\alpha_j, \alpha_0)}{r} \cdot r,
    $$

    写成矩阵形式为

    $$
    (\varphi(\alpha_1), \varphi(\alpha_2), \dots, \varphi(\alpha_n)) = r \cdot \frac{1}{r}\big((\alpha_1, \alpha_0), (\alpha_2, \alpha_0), \dots, (\alpha_n, \alpha_0)\big).
    $$

    故 $\varphi$ 在基对 $(\{\alpha_1, \dots, \alpha_n\}, \{r\})$ 下的 $1 \times n$ 矩阵为

    $$
    A = \frac{1}{r}\big((\alpha_1, \alpha_0), (\alpha_2, \alpha_0), \dots, (\alpha_n, \alpha_0)\big).
    $$

!!! example math-env numbered "例 14.2.2（不同基对下矩阵的计算与换基验证）"
    设线性映射 $\varphi: \mathbb{R}^3 \to \mathbb{R}^2$ 定义为 $\varphi(x_1, x_2, x_3)^T = (x_1 + 2x_2 - x_3, 2x_1 - x_2 + x_3)^T$。求 $\varphi$ 在 $\mathbb{R}^3$ 的基 $\alpha'_1 = (1, 1, 0)^T, \alpha'_2 = (0, 1, 1)^T, \alpha'_3 = (0, 0, 1)^T$ 与 $\mathbb{R}^2$ 的基 $\beta'_1 = (1, 1)^T, \beta'_2 = (1, -1)^T$ 下的矩阵 $B$。

    *解*：在标准基对下，$\varphi$ 的矩阵为

    $$
    A = \begin{pmatrix} 1 & 2 & -1 \\ 2 & -1 & 1 \end{pmatrix}.
    $$

    从标准基到新基的过渡矩阵分别为

    $$
    M = \begin{pmatrix} 1 & 0 & 0 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}, \qquad N = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}, \qquad N^{-1} = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}.
    $$

    由换基公式 $B = N^{-1}AM$，先算

    $$
    AM = \begin{pmatrix} 1 & 2 & -1 \\ 2 & -1 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 & 0 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix} = \begin{pmatrix} 3 & 1 & -1 \\ 1 & 0 & 1 \end{pmatrix},
    $$

    再左乘 $N^{-1}$ 得

    $$
    B = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 3 & 1 & -1 \\ 1 & 0 & 1 \end{pmatrix} = \begin{pmatrix} 2 & \frac{1}{2} & 0 \\ 1 & \frac{1}{2} & -1 \end{pmatrix}.
    $$

    直接检验第一列：$\varphi(\alpha'_1) = \varphi(1, 1, 0)^T = (3, 1)^T = 2(1, 1)^T + 1(1, -1)^T = 2\beta'_1 + \beta'_2$，与 $B$ 的第一列 $(2, 1)^T$ 完全吻合。

---

## 3. 线性变换及其矩阵

当定义域与值域重合时，线性映射变成空间自身的变换，这时可以连续复合、求幂以及构造多项式，也可以在两端取同一组基，从而引入方阵的相似理论。

### 3.1 线性变换的定义、运算与多项式

设 $V$ 是数域 $\mathbb{F}$ 上的线性空间，称 $\mathcal{A} \in \operatorname{Hom}_{\mathbb{F}}(V, V)$ 为 $V$ 上的**线性变换（linear transformation）**或**线性算子（linear operator）**。全体线性变换构成的集合记为 $\operatorname{End}_{\mathbb{F}}(V)$（也常记作 $\mathcal{L}(V)$）。

几个典型的线性变换例子如下：

- **零变换** $\mathcal{O}$：$\mathcal{O}(\alpha) = \theta$，$\forall \alpha \in V$；
- **恒等变换** $\mathcal{I}$：$\mathcal{I}(\alpha) = \alpha$，$\forall \alpha \in V$；
- **数乘变换** $k\mathcal{I}$：$(k\mathcal{I})(\alpha) = k\alpha$，$\forall \alpha \in V$；
- **矩阵左乘变换** $l_A$：对 $A \in \mathbb{F}^{n \times n}$，定义 $l_A: \mathbb{F}^n \to \mathbb{F}^n$，$l_A(\beta) = A\beta$；
- **镜面反射（Householder 反射）**：在欧氏空间 $V$ 中任取单位向量 $\eta$，定义

    $$
    \mathcal{A}(\alpha) = \alpha - 2(\eta, \alpha)\eta, \qquad \forall \alpha \in V,
    $$

    它将向量沿 $\eta$ 方向的分量反号，保持垂直于 $\eta$ 的超平面不动。

$\operatorname{End}_{\mathbb{F}}(V)$ 不仅是数域 $\mathbb{F}$ 上的线性空间，而且对复合乘法封闭：对任意 $\mathcal{A}, \mathcal{B} \in \operatorname{End}_{\mathbb{F}}(V)$，均有 $\mathcal{A}\mathcal{B} \in \operatorname{End}_{\mathbb{F}}(V)$，乘法满足结合律与对加法的左、右分配律，但一般不满足交换律。

若 $\mathcal{A} \in \operatorname{End}_{\mathbb{F}}(V)$ 是 $V$ 上的双射，则称 $\mathcal{A}$ 为**可逆线性变换（invertible linear operator）**。由命题 14.1.1，其逆映射 $\mathcal{A}^{-1} \in \operatorname{End}_{\mathbb{F}}(V)$，满足

$$
\mathcal{A}\mathcal{A}^{-1} = \mathcal{A}^{-1}\mathcal{A} = \mathcal{I}.
$$

由于可以反复复合，对任意 $\mathcal{A} \in \operatorname{End}_{\mathbb{F}}(V)$ 与非负整数 $k$，定义 $\mathcal{A}$ 的**幂**为

$$
\mathcal{A}^0 = \mathcal{I}, \qquad \mathcal{A}^k = \underbrace{\mathcal{A}\mathcal{A}\cdots\mathcal{A}}_{k\text{ 个}} \quad (k \geqslant 1).
$$

进一步，对数域 $\mathbb{F}$ 上的任意多项式 $g(x) = c_m x^m + \cdots + c_1 x + c_0 \in \mathbb{F}[x]$，定义**线性变换的多项式**为

$$
g(\mathcal{A}) = c_m \mathcal{A}^m + \cdots + c_1 \mathcal{A} + c_0 \mathcal{I} \in \operatorname{End}_{\mathbb{F}}(V).
$$

利用乘法分配律与幂次律 $\mathcal{A}^k \mathcal{A}^l = \mathcal{A}^{k+l}$，对任意 $f(x), g(x) \in \mathbb{F}[x]$，成立

$$
(f + g)(\mathcal{A}) = f(\mathcal{A}) + g(\mathcal{A}), \qquad (fg)(\mathcal{A}) = f(\mathcal{A})g(\mathcal{A}) = g(\mathcal{A})f(\mathcal{A}).
$$

特别地，同一个线性变换的任意两个多项式都是可以交换的。

### 3.2 线性变换在基下的矩阵

假定 $\dim V = n < \infty$，取定 $V$ 的一组基 $\mathcal{B} = \{\alpha_1, \alpha_2, \dots, \alpha_n\}$。在 2.1 节的矩阵表示中，令两端取同一组基 $\mathcal{B}$，则线性变换 $\mathcal{A} \in \operatorname{End}_{\mathbb{F}}(V)$ 满足

$$
\mathcal{A}(\alpha_1, \alpha_2, \dots, \alpha_n) \triangleq (\mathcal{A}(\alpha_1), \mathcal{A}(\alpha_2), \dots, \mathcal{A}(\alpha_n)) = (\alpha_1, \alpha_2, \dots, \alpha_n)A,
$$

其中 $A \in \mathbb{F}^{n \times n}$ 称为线性变换 $\mathcal{A}$ 在基 $\mathcal{B}$ 下的矩阵，简记为 $\{\mathcal{A}\}_{\mathcal{B}} = A$。

作为第 2 节各结论的特例，线性变换与方阵之间具有完全同步的代数结构。

!!! theorem math-env numbered "定理 14.3.1（$\operatorname{End}_{\mathbb{F}}(V)$ 与 $\mathbb{F}^{n \times n}$ 的同构及运算对应）"
    设 $\mathcal{B} = \{\alpha_1, \dots, \alpha_n\}$ 是数域 $\mathbb{F}$ 上 $n$ 维线性空间 $V$ 的一组基，则映射

    $$
    \Phi: \operatorname{End}_{\mathbb{F}}(V) \to \mathbb{F}^{n \times n}, \qquad \Phi(\mathcal{A}) = \{\mathcal{A}\}_{\mathcal{B}}
    $$

    是线性空间同构（从而 $\dim \operatorname{End}_{\mathbb{F}}(V) = n^2$）。此外，若 $\{\mathcal{A}\}_{\mathcal{B}} = A$，$\{\mathcal{B}'\}_{\mathcal{B}} = B$，$k \in \mathbb{F}$，$g(x) \in \mathbb{F}[x]$，则：

    1. $\{\mathcal{A} + \mathcal{B}'\}_{\mathcal{B}} = A + B$，$\{k\mathcal{A}\}_{\mathcal{B}} = kA$；
    2. $\{\mathcal{A}\mathcal{B}'\}_{\mathcal{B}} = AB$，$\{\mathcal{I}\}_{\mathcal{B}} = E_n$；
    3. $\{g(\mathcal{A})\}_{\mathcal{B}} = g(A)$；
    4. $\mathcal{A}$ 可逆当且仅当方阵 $A$ 可逆，且此时 $\{\mathcal{A}^{-1}\}_{\mathcal{B}} = A^{-1}$。

*证明要点*：第 1、2 条直接由引理 14.2.2 与定理 14.2.4 令 $V = W = U$ 且取同一组基得到；第 3 条由第 1、2 条与归纳法立即推出。对第 4 条，若 $\mathcal{A}$ 可逆，则 $A\{\mathcal{A}^{-1}\}_{\mathcal{B}} = \{\mathcal{A}\mathcal{A}^{-1}\}_{\mathcal{B}} = \{\mathcal{I}\}_{\mathcal{B}} = E_n$，故 $A$ 可逆且 $\{\mathcal{A}^{-1}\}_{\mathcal{B}} = A^{-1}$；反之，若 $A$ 可逆，由 $\Phi$ 为满射，存在 $\mathcal{C} \in \operatorname{End}_{\mathbb{F}}(V)$ 使 $\{\mathcal{C}\}_{\mathcal{B}} = A^{-1}$，则 $\{\mathcal{A}\mathcal{C}\}_{\mathcal{B}} = AA^{-1} = E_n = \{\mathcal{I}\}_{\mathcal{B}}$ 且 $\{\mathcal{C}\mathcal{A}\}_{\mathcal{B}} = E_n$，由 $\Phi$ 的单射性得 $\mathcal{A}\mathcal{C} = \mathcal{C}\mathcal{A} = \mathcal{I}$，即 $\mathcal{A}$ 可逆。$\blacksquare$

!!! example math-env numbered "例 14.3.1（$\mathbb{F}^n$ 上线性变换在两组基下的矩阵）"
    设 $\mathcal{A} \in \operatorname{End}_{\mathbb{F}}(\mathbb{F}^n)$ 定义为

    $$
    \mathcal{A}(x_1, x_2, \dots, x_n)^T = (x_1 + x_2 + \cdots + x_n,\; x_2 + x_3 + \cdots + x_n,\; \dots,\; x_n)^T.
    $$

    求 $\mathcal{A}$ 在标准基 $e_1, e_2, \dots, e_n$ 与基

    $$
    \beta_1 = (1, 1, \dots, 1)^T, \quad \beta_2 = (0, 1, \dots, 1)^T, \quad \dots, \quad \beta_n = (0, 0, \dots, 0, 1)^T
    $$

    下的矩阵。

    *解*：对标准基向量，有 $\mathcal{A}(e_j) = (1, \dots, 1, 0, \dots, 0)^T = e_1 + e_2 + \cdots + e_j$（前 $j$ 个分量为 $1$），故 $\mathcal{A}$ 在标准基下的矩阵为上三角阵

    $$
    A = \begin{pmatrix}
    1 & 1 & \cdots & 1 \\
    0 & 1 & \cdots & 1 \\
    \vdots & \vdots & \ddots & \vdots \\
    0 & 0 & \cdots & 1
    \end{pmatrix}.
    $$

    再计算 $\mathcal{A}$ 在基 $\beta_1, \dots, \beta_n$ 下的作用：对每个 $j = 1, 2, \dots, n$，

    $$
    \mathcal{A}(\beta_j) = (\underbrace{n-j+1, \dots, n-j+1}_{j\text{ 个}}, n-j, \dots, 1)^T = (n-j+1)\beta_1 - \beta_{j+1} - \cdots - \beta_n.
    $$

    具体写出就是 $\mathcal{A}(\beta_1) = n\beta_1 - \beta_2 - \cdots - \beta_n$，$\mathcal{A}(\beta_2) = (n-1)\beta_1 - \beta_3 - \cdots - \beta_n$，直到 $\mathcal{A}(\beta_n) = \beta_1$。因此 $\mathcal{A}$ 在基 $\{\beta_1, \dots, \beta_n\}$ 下的矩阵为

    $$
    B = \begin{pmatrix}
    n & n-1 & n-2 & \cdots & 1 \\
    -1 & 0 & 0 & \cdots & 0 \\
    -1 & -1 & 0 & \cdots & 0 \\
    \vdots & \vdots & \vdots & \ddots & \vdots \\
    -1 & -1 & -1 & \cdots & 0
    \end{pmatrix}.
    $$

### 3.3 换基公式与矩阵相似的几何意义

当线性变换在两端同时更换同一组基时，命题 14.2.5 中的 $N$ 与 $M$ 相等，于是换基公式简化为矩阵相似关系。

!!! proposition math-env numbered "性质 14.3.2（线性变换的换基公式）"
    设 $\mathcal{A} \in \operatorname{End}_{\mathbb{F}}(V)$ 在基 $\mathcal{B}_1 = \{\alpha_1, \dots, \alpha_n\}$ 与基 $\mathcal{B}_2 = \{\beta_1, \dots, \beta_n\}$ 下的矩阵分别为 $A$ 与 $B$。若从基 $\mathcal{B}_1$ 到基 $\mathcal{B}_2$ 的过渡矩阵为 $M$，即

    $$
    (\beta_1, \dots, \beta_n) = (\alpha_1, \dots, \alpha_n)M,
    $$

    则

    $$
    B = M^{-1} A M,
    $$

    从而 $A$ 与 $B$ 相似。

*证明*：直接利用 $\mathcal{A}$ 的线性性计算

$$
\begin{aligned}
\mathcal{A}(\beta_1, \dots, \beta_n) &= \mathcal{A}((\alpha_1, \dots, \alpha_n)M) = \mathcal{A}(\alpha_1, \dots, \alpha_n)M \\
&= (\alpha_1, \dots, \alpha_n)AM = (\beta_1, \dots, \beta_n)M^{-1}AM.
\end{aligned}
$$

与 $\mathcal{A}(\beta_1, \dots, \beta_n) = (\beta_1, \dots, \beta_n)B$ 比较即得 $B = M^{-1}AM$。$\blacksquare$

反过来，任何一对相似方阵都对应同一个线性变换。

!!! theorem math-env numbered "定理 14.3.3（矩阵相似的几何刻画）"
    设 $V$ 是数域 $\mathbb{F}$ 上的 $n$ 维线性空间，$A, B \in \mathbb{F}^{n \times n}$。则 $A$ 与 $B$ 相似的充分必要条件是，$A$ 与 $B$ 是 $V$ 上同一个线性变换在不同基下的矩阵。

*证明*：必要性即性质 14.3.2。下证充分性：设 $B = M^{-1}AM$，其中 $M \in \mathbb{F}^{n \times n}$ 可逆。任取 $V$ 的一组基 $\mathcal{B}_1 = \{\alpha_1, \dots, \alpha_n\}$，由定理 14.3.1，存在唯一的 $\mathcal{A} \in \operatorname{End}_{\mathbb{F}}(V)$ 使 $\{\mathcal{A}\}_{\mathcal{B}_1} = A$。令 $(\beta_1, \dots, \beta_n) = (\alpha_1, \dots, \alpha_n)M$。由于 $M$ 可逆，$\mathcal{B}_2 = \{\beta_1, \dots, \beta_n\}$ 也是 $V$ 的一组基，且从 $\mathcal{B}_1$ 到 $\mathcal{B}_2$ 的过渡矩阵为 $M$。由性质 14.3.2 即知 $\{\mathcal{A}\}_{\mathcal{B}_2} = M^{-1}AM = B$。$\blacksquare$

这意味着，线性变换所对应的矩阵在**相似意义下**是唯一的。

### 3.4 正交变换与线性变换的直和

在欧氏空间中，保持内积不变的线性变换尤为重要。

!!! definition math-env numbered "定义 14.3.1（正交变换）"
    设 $\mathcal{A}$ 是欧氏空间 $V$ 上的线性变换。如果对任意 $\alpha, \beta \in V$ 均有

    $$
    (\mathcal{A}(\alpha), \mathcal{A}(\beta)) = (\alpha, \beta),
    $$

    则称 $\mathcal{A}$ 是 $V$ 上的一个**正交变换（orthogonal transformation）**（或保内积变换）。

正交变换同时保持向量的长度与夹角不变。当 $V$ 为有限维欧氏空间时，正交变换 $\mathcal{A}$ 在任意一组标准正交基下的矩阵 $A$ 都是正交矩阵（满足 $A^T A = E$），因而 $\det(A) = \pm 1$。称 $\det(A) = 1$ 的正交变换为**第一类正交变换（旋转）**，称 $\det(A) = -1$ 的正交变换为**第二类正交变换**（例如镜面反射：在适当标准正交基下矩阵为 $\operatorname{diag}(-1, 1, \dots, 1)$，行列式为 $-1$）。

此外，借助子空间直和（[第13章](13-direct-sums-and-least-squares.md)）可以构造线性变换的直和。设 $V = V_1 \oplus V_2 \oplus \cdots \oplus V_s$，且 $\mathcal{A}_i \in \operatorname{End}_{\mathbb{F}}(V_i)$（$i = 1, \dots, s$）。对任意 $v \in V$，将其唯一分解为 $v = v_1 + v_2 + \cdots + v_s$（$v_i \in V_i$），定义

$$
\mathcal{A}(v) = \mathcal{A}_1(v_1) + \mathcal{A}_2(v_2) + \cdots + \mathcal{A}_s(v_s).
$$

容易验证 $\mathcal{A} \in \operatorname{End}_{\mathbb{F}}(V)$，称为线性变换 $\mathcal{A}_1, \dots, \mathcal{A}_s$ 的**直和（direct sum）**。若 $\mathcal{B}_i$ 是 $V_i$ 的一组基且 $\mathcal{A}_i$ 在 $\mathcal{B}_i$ 下的矩阵为 $A_i$，则 $\mathcal{B} = \bigcup_{i=1}^{s} \mathcal{B}_i$ 是 $V$ 的一组基，且 $\mathcal{A}$ 在基 $\mathcal{B}$ 下的矩阵为分块对角阵

$$
\{\mathcal{A}\}_{\mathcal{B}} = \operatorname{diag}(A_1, A_2, \dots, A_s).
$$

---

## 4. 线性变换的特征理论

同一个线性变换在不同基下对应一族相似矩阵。自然要问：能否选取一组适当的基，使线性变换在该基下的矩阵尽可能简单，特别是成为对角矩阵？这一问题引出了线性变换的特征理论。

### 4.1 特征值、特征向量与特征子空间

!!! definition math-env numbered "定义 14.4.1（线性变换的特征值与特征向量）"
    设 $V$ 是数域 $\mathbb{F}$ 上的线性空间，$\mathcal{A} \in \operatorname{End}_{\mathbb{F}}(V)$。若存在数 $\lambda \in \mathbb{F}$ 和非零向量 $\xi \in V$，使得

    $$
    \mathcal{A}(\xi) = \lambda \xi,
    $$

    则称 $\lambda$ 为 $\mathcal{A}$ 的一个**特征值（eigenvalue）**，称 $\xi$ 为 $\mathcal{A}$ 的属于特征值 $\lambda$ 的**特征向量（eigenvector）**。

与方阵的情形完全平行，线性变换的特征值与特征向量具有如下性质：

1. $V$ 中任意非零向量不可能同时属于 $\mathcal{A}$ 的两个不同特征值；
2. 属于不同特征值的特征向量线性无关；
3. 对每个特征值 $\lambda \in \mathbb{F}$，集合

    $$
    V_\lambda = \{ \mathcal{A} \text{ 的属于 } \lambda \text{ 的特征向量全体} \} \cup \{\theta\} = \{ \xi \in V \mid \mathcal{A}(\xi) = \lambda \xi \}
    $$

    构成 $V$ 的非零子空间，称为 $\mathcal{A}$ 的属于 $\lambda$ 的**特征子空间（eigenspace）**。

在有限维空间中，取定一组基就能将线性变换的特征问题完全转化为矩阵的特征问题。

!!! theorem math-env numbered "定理 14.4.1（线性变换与矩阵特征问题的等价性）"
    设 $V$ 是数域 $\mathbb{F}$ 上的 $n$ 维线性空间，$\mathcal{A} \in \operatorname{End}_{\mathbb{F}}(V)$ 在基 $\mathcal{B} = \{\alpha_1, \dots, \alpha_n\}$ 下的矩阵为 $A$。设 $\lambda \in \mathbb{F}$，非零向量 $\xi \in V$ 在基 $\mathcal{B}$ 下的坐标为 $X \in \mathbb{F}^n$，则

    $$
    \mathcal{A}(\xi) = \lambda \xi \quad \Longleftrightarrow \quad AX = \lambda X.
    $$

*证明*：由 $\xi = (\alpha_1, \dots, \alpha_n)X$ 与 $\mathcal{A}(\alpha_1, \dots, \alpha_n) = (\alpha_1, \dots, \alpha_n)A$，有

$$
\mathcal{A}(\xi) = (\alpha_1, \dots, \alpha_n)(AX), \qquad \lambda \xi = (\alpha_1, \dots, \alpha_n)(\lambda X).
$$

因为向量在基 $\mathcal{B}$ 下的坐标唯一，故 $\mathcal{A}(\xi) = \lambda \xi$ 当且仅当 $AX = \lambda X$。$\blacksquare$

### 4.2 特征多项式的不变性

设 $\mathcal{A} \in \operatorname{End}_{\mathbb{F}}(V)$ 在两组基下的矩阵分别为 $A$ 与 $B$，则由性质 14.3.2 存在可逆矩阵 $M$ 使得 $B = M^{-1}AM$。计算 $B$ 的特征多项式：

$$
|\lambda E - B| = |\lambda E - M^{-1}AM| = |M^{-1}(\lambda E - A)M| = |M^{-1}|\,|\lambda E - A|\,|M| = |\lambda E - A|.
$$

由此可见，$|\lambda E - A|$ 不依赖于基的选取，是线性变换 $\mathcal{A}$ 自身的不变量。我们将其称为线性变换 $\mathcal{A}$ 的**特征多项式（characteristic polynomial）**，记作 $f_{\mathcal{A}}(\lambda) = |\lambda E - A|$。同样，由特征多项式系数与相似不变性，线性变换的**迹** $\operatorname{tr}(\mathcal{A}) = \operatorname{tr}(A)$ 与**行列式** $\det(\mathcal{A}) = \det(A)$ 也不依赖于基的选取。

### 4.3 线性变换的对角化条件

若线性变换 $\mathcal{A} \in \operatorname{End}_{\mathbb{F}}(V)$ 在某组基下的矩阵是对角阵，则称 $\mathcal{A}$ **可对角化（diagonalizable）**。

设 $\mathcal{A}$ 在基 $\alpha_1, \alpha_2, \dots, \alpha_n$ 下的矩阵为 $\operatorname{diag}(\lambda_1, \lambda_2, \dots, \lambda_n)$，展开矩阵定义式即得

$$
(\mathcal{A}(\alpha_1), \mathcal{A}(\alpha_2), \dots, \mathcal{A}(\alpha_n)) = (\alpha_1, \alpha_2, \dots, \alpha_n)\operatorname{diag}(\lambda_1, \lambda_2, \dots, \lambda_n),
$$

这等价于 $\mathcal{A}(\alpha_i) = \lambda_i \alpha_i$（$i = 1, 2, \dots, n$），也就是说基向量 $\alpha_1, \dots, \alpha_n$ 全是 $\mathcal{A}$ 的特征向量。结合定理 14.3.3 与[第8章](08-eigenvalues-and-eigenvectors.md)中矩阵可相似对角化的判别条件，得到下面的综合定理。

!!! theorem math-env numbered "定理 14.4.2（线性变换可对角化的等价条件）"
    设 $V$ 是数域 $\mathbb{F}$ 上的 $n$ 维线性空间，$\mathcal{A} \in \operatorname{End}_{\mathbb{F}}(V)$，则以下命题等价：

    1. $\mathcal{A}$ 可对角化（即存在 $V$ 的一组基，使 $\mathcal{A}$ 在该基下的矩阵为对角阵）；
    2. $V$ 存在一组由 $\mathcal{A}$ 的特征向量组成的基；
    3. $\mathcal{A}$ 在任一组基下的矩阵均与对角阵相似；
    4. 设 $\lambda_1, \dots, \lambda_s$ 是 $\mathcal{A}$ 在 $\mathbb{F}$ 中的全部互异特征值，则 $V = V_{\lambda_1} \oplus V_{\lambda_2} \oplus \cdots \oplus V_{\lambda_s}$（等价于 $\sum_{i=1}^{s} \dim V_{\lambda_i} = n$）；
    5. $f_{\mathcal{A}}(\lambda)$ 在 $\mathbb{F}$ 上可分解为一次因式的乘积，且每个特征值 $\lambda_i$ 的几何重数 $\dim V_{\lambda_i}$ 等于它在 $f_{\mathcal{A}}(\lambda)$ 中的代数重数。

!!! corollary math-env numbered "推论 14.4.3"
    若 $n$ 维空间 $V$ 上的线性变换 $\mathcal{A}$ 在数域 $\mathbb{F}$ 上有 $n$ 个互异的特征值，则 $\mathcal{A}$ 必可对角化。

下表总结了线性变换与矩阵两套语言之间的对应关系，便于解题时灵活切换：

| 线性变换语言（$V$ 上，基为 $\mathcal{B}$） | 矩阵语言（$\mathbb{F}^{n \times n}$ 中） |
|---|---|
| 线性变换 $\mathcal{A}$ | 矩阵 $A = \{\mathcal{A}\}_{\mathcal{B}}$ |
| 换基 $(\beta_1, \dots, \beta_n) = (\alpha_1, \dots, \alpha_n)M$ | 相似变换 $B = M^{-1}AM$ |
| 特征向量 $\mathcal{A}(\xi) = \lambda \xi$（$\xi \neq \theta$） | 矩阵特征向量 $AX = \lambda X$（$X \neq \theta$） |
| 特征子空间 $V_\lambda = \{\xi \mid \mathcal{A}(\xi) = \lambda\xi\}$ | 齐次方程组 $(\lambda E - A)X = \theta$ 的解空间 |
| $\mathcal{A}$ 在某组基下矩阵为对角阵 | $A$ 可相似对角化 |
| $\mathcal{A}$ 的多项式 $g(\mathcal{A})$ | 矩阵多项式 $g(A)$ |

### 4.4 线性变换的 Hamilton-Cayley 定理

借助定理 14.3.1 的同构对应，[第8章](08-eigenvalues-and-eigenvectors.md)中关于方阵的 Hamilton-Cayley 定理可直接推广到线性变换上。

!!! theorem math-env numbered "定理 14.4.4（线性变换的 Hamilton-Cayley 定理）"
    设 $V$ 是数域 $\mathbb{F}$ 上的 $n$ 维线性空间，$\mathcal{A} \in \operatorname{End}_{\mathbb{F}}(V)$，$f_{\mathcal{A}}(\lambda)$ 是 $\mathcal{A}$ 的特征多项式，则

    $$
    f_{\mathcal{A}}(\mathcal{A}) = \mathcal{O}.
    $$

*证明*：任取 $V$ 的一组基 $\mathcal{B}$，设 $\{\mathcal{A}\}_{\mathcal{B}} = A \in \mathbb{F}^{n \times n}$，则 $f_{\mathcal{A}}(\lambda) = f_A(\lambda)$。由方阵的 Hamilton-Cayley 定理，有 $f_A(A) = O$。再由定理 14.3.1 第 3 条，同构映射 $\Phi$ 保持多项式运算，故

$$
\{f_{\mathcal{A}}(\mathcal{A})\}_{\mathcal{B}} = f_A(A) = O = \{\mathcal{O}\}_{\mathcal{B}}.
$$

因为 $\Phi$ 是单射，即得 $f_{\mathcal{A}}(\mathcal{A}) = \mathcal{O}$。$\blacksquare$

!!! remark math-env unnumbered "注（利用特征多项式求逆与降次）"
    设 $f_{\mathcal{A}}(\lambda) = \lambda^n + c_{n-1}\lambda^{n-1} + \cdots + c_1\lambda + c_0$，其中 $c_0 = (-1)^n \det(\mathcal{A})$。由 $f_{\mathcal{A}}(\mathcal{A}) = \mathcal{O}$，$\mathcal{A}$ 的任意高次幂 $\mathcal{A}^k$（$k \geqslant n$）都可以降次表示为 $\mathcal{I}, \mathcal{A}, \dots, \mathcal{A}^{n-1}$ 的线性组合。此外，当 $\mathcal{A}$ 可逆时，$c_0 \neq 0$，移项即得

    $$
    \mathcal{A}^{-1} = -\frac{1}{c_0}\left(\mathcal{A}^{n-1} + c_{n-1}\mathcal{A}^{n-2} + \cdots + c_1\mathcal{I}\right),
    $$

    这表明可逆线性变换的逆总可以表示为它自身的多项式。

### 4.5 典型例题

!!! example math-env numbered "例 14.4.1（三维线性变换的对角化）"
    设 $V$ 是实数域 $\mathbb{R}$ 上的三维线性空间，线性变换 $\mathcal{A} \in \operatorname{End}_{\mathbb{R}}(V)$ 在基 $\alpha_1, \alpha_2, \alpha_3$ 下的矩阵为

    $$
    A = \begin{pmatrix}
    6 & 2 & 4 \\
    2 & 3 & 2 \\
    4 & 2 & 6
    \end{pmatrix}.
    $$

    判断 $\mathcal{A}$ 是否可对角化；若可以，求出一组使 $\mathcal{A}$ 的矩阵为对角阵的基。

    *解*：先计算 $\mathcal{A}$ 的特征多项式：

    $$
    f_{\mathcal{A}}(\lambda) = |\lambda E - A| = \begin{vmatrix}
    \lambda - 6 & -2 & -4 \\
    -2 & \lambda - 3 & -2 \\
    -4 & -2 & \lambda - 6
    \end{vmatrix} = (\lambda - 2)^2(\lambda - 11).
    $$

    故 $\mathcal{A}$ 的特征值为 $\lambda_1 = \lambda_2 = 2$，$\lambda_3 = 11$。

    - 对 $\lambda = 2$，解齐次线性方程组 $(2E - A)X = \theta$：

        $$
        2E - A = \begin{pmatrix} -4 & -2 & -4 \\ -2 & -1 & -2 \\ -4 & -2 & -4 \end{pmatrix} \longrightarrow \begin{pmatrix} 2 & 1 & 2 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}.
        $$

        基础解系可取为 $X_1 = (1, -2, 0)^T$，$X_2 = (0, -2, 1)^T$，于是 $\dim V_2 = 2$。
    - 对 $\lambda = 11$，解齐次线性方程组 $(11E - A)X = \theta$：

        $$
        11E - A = \begin{pmatrix} 5 & -2 & -4 \\ -2 & 8 & -2 \\ -4 & -2 & 5 \end{pmatrix} \longrightarrow \begin{pmatrix} 1 & 0 & -1 \\ 0 & 1 & -\frac{1}{2} \\ 0 & 0 & 0 \end{pmatrix}.
        $$

        基础解系可取为 $X_3 = (2, 1, 2)^T$，于是 $\dim V_{11} = 1$。

    因为 $\dim V_2 + \dim V_{11} = 2 + 1 = 3 = \dim V$，$\mathcal{A}$ 可对角化。取过渡矩阵

    $$
    M = (X_1, X_2, X_3) = \begin{pmatrix} 1 & 0 & 2 \\ -2 & -2 & 1 \\ 0 & 1 & 2 \end{pmatrix},
    $$

    对应的特征向量基为

    $$
    \varepsilon_1 = \alpha_1 - 2\alpha_2, \qquad \varepsilon_2 = -2\alpha_2 + \alpha_3, \qquad \varepsilon_3 = 2\alpha_1 + \alpha_2 + 2\alpha_3.
    $$

    在这组基下，$\mathcal{A}$ 的矩阵为

    $$
    M^{-1}AM = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 11 \end{pmatrix}.
    $$

!!! example math-env numbered "例 14.4.2（不可对角化的线性变换：微分算子）"
    设 $n \geqslant 2$，在 $n$ 维多项式空间 $\mathbb{F}[x]_n$ 中考虑微分变换 $\mathcal{D}(f(x)) = f'(x)$。求 $\mathcal{D}$ 的特征多项式，并证明 $\mathcal{D}$ 不可对角化。

    *解*：取 $\mathbb{F}[x]_n$ 的标准基 $1, x, x^2, \dots, x^{n-1}$。由于 $\mathcal{D}(1) = 0$，$\mathcal{D}(x^k) = kx^{k-1}$（$1 \leqslant k \leqslant n-1$），$\mathcal{D}$ 在该基下的矩阵为严格上三角矩阵

    $$
    A = \begin{pmatrix}
    0 & 1 & 0 & \cdots & 0 \\
    0 & 0 & 2 & \cdots & 0 \\
    \vdots & \vdots & \vdots & \ddots & \vdots \\
    0 & 0 & 0 & \cdots & n-1 \\
    0 & 0 & 0 & \cdots & 0
    \end{pmatrix}.
    $$

    从而 $\mathcal{D}$ 的特征多项式为

    $$
    f_{\mathcal{D}}(\lambda) = |\lambda E - A| = \lambda^n,
    $$

    $\mathcal{D}$ 只有唯一的特征值 $\lambda = 0$（代数重数为 $n$）。

    若 $\mathcal{D}$ 可对角化，则它在某组基下的矩阵必为对角阵 $\operatorname{diag}(0, 0, \dots, 0) = O$，从而 $A = M O M^{-1} = O$，与 $n \geqslant 2$ 时 $A \neq O$ 矛盾。也可直接求特征子空间：$V_0 = \{f \in \mathbb{F}[x]_n \mid f'(x) = 0\}$ 仅由常数多项式构成，故 $\dim V_0 = 1 < n$，由定理 14.4.2 知 $\mathcal{D}$ 不可对角化。

---

## 参考资料

1. 盛为民、李方主编：《高等代数与解析几何》（下册），科学出版社，2024 年第 1 版，第 4 章（第 4.1 节至第 4.4 节，第 95–112 页）。
