---
title: 线性映射（续）
up: 14-linear-mappings-intro.md
tags:
  - 高等代数
  - 线性映射
  - 商空间
  - 正交变换
---

# 第15章：线性映射（续）

> [第14章](14-linear-mappings-intro.md)建立了线性映射的运算、矩阵表示与特征理论。本章进一步从结构角度刻画线性映射：通过像空间与核空间建立秩-零度定理与线性空间同构分类，引入商空间与积空间以表述线性映射基本定理，最后在[欧氏空间](07-inner-product-spaces.md)中研究保内积的正交映射、正交变换，以及构成正交变换基本积木的镜面反射与旋转。

!!! note math-env unnumbered "记号约定"
    若没有特别说明，本章沿用[第14章](14-linear-mappings-intro.md)的记号，并补充如下约定：

    - $\mathbb{F}$ 表示数域，$V, W, U$ 表示数域 $\mathbb{F}$ 上的线性空间，$\theta$ 表示零向量（必要时记作 $\theta_V, \theta_W$）。
    - $\operatorname{Im} f$（或 $f(V)$）表示线性映射 $f: V \to W$ 的像集，$\ker f$（或 $f^{-1}(\theta)$）表示 $f$ 的核。
    - $V \cong W$（或 $V \xrightarrow[\sim]{f} W$）表示线性空间（或欧氏空间）$V$ 与 $W$ 同构。
    - 对 $n$ 阶方阵 $A$，$l_A: \mathbb{F}^n \to \mathbb{F}^n$ 表示左乘变换 $v \mapsto Av$。
    - $V/W$ 表示线性空间 $V$ 模去子空间 $W$ 的商空间，$\prod_{i=1}^{m} V_i = V_1 \times V_2 \times \dots \times V_m$ 表示积空间。
    - 在欧氏空间中，$(\alpha, \beta)$ 表示向量内积，$|\alpha| = \sqrt{(\alpha, \alpha)}$ 表示向量长度，$\operatorname{Id}_V$ 表示 $V$ 上的恒等变换。

---

## 1. 像集、核与同构映射

决定一个线性映射 $f: V \to W$ 代数行为的最核心对象，是与它伴生的两个子空间：像集与核。

### 1.1 像空间与核空间

!!! definition math-env numbered "定义 15.1.1（像集与核）"
    设 $f: V \to W$ 是数域 $\mathbb{F}$ 上线性空间 $V$ 到 $W$ 的线性映射。

    1. $f$ 的全体像组成的集合称为 $f$ 的**像集（image）**，记为 $f(V)$ 或 $\operatorname{Im} f$，即

        $$
        \operatorname{Im} f = \{f(\alpha) \mid \alpha \in V\}.
        $$

    2. $V$ 中所有被 $f$ 映成零向量的向量组成的集合称为 $f$ 的**核（kernel）**，记为 $f^{-1}(\theta)$ 或 $\ker f$，即

        $$
        \ker f = \{\alpha \in V \mid f(\alpha) = \theta\}.
        $$

!!! proposition math-env numbered "命题 15.1.1（像集与核的子空间性质）"
    设 $f: V \to W$ 是数域 $\mathbb{F}$ 上线性空间之间的线性映射，则 $\ker f$ 是 $V$ 的子空间，$\operatorname{Im} f$ 是 $W$ 的子空间。

*证明*：对任意 $\alpha, \beta \in \ker f$ 与 $k \in \mathbb{F}$，有

$$
f(\alpha + \beta) = f(\alpha) + f(\beta) = \theta + \theta = \theta, \qquad f(k\alpha) = kf(\alpha) = k\theta = \theta,
$$

故 $\alpha + \beta, k\alpha \in \ker f$，且 $\theta \in \ker f$，从而 $\ker f$ 是 $V$ 的子空间。

再任取 $\xi, \eta \in \operatorname{Im} f$ 与 $k \in \mathbb{F}$，存在 $\alpha, \beta \in V$ 使 $f(\alpha) = \xi$，$f(\beta) = \eta$。于是

$$
\xi + \eta = f(\alpha) + f(\beta) = f(\alpha + \beta) \in \operatorname{Im} f, \qquad k\xi = kf(\alpha) = f(k\alpha) \in \operatorname{Im} f,
$$

且 $\theta = f(\theta) \in \operatorname{Im} f$，故 $\operatorname{Im} f$ 是 $W$ 的子空间。$\square$

由此，我们常称 $\ker f$ 为 $f$ 的**核空间（kernel space）**，$\operatorname{Im} f$ 为 $f$ 的**像空间（image space）**。记 $\dim(\operatorname{Im} f)$ 为 $f$ 的**秩（rank）**，$\dim(\ker f)$ 为 $f$ 的**零度（nullity）**。

!!! proposition math-env numbered "命题 15.1.2（单射、满射与同构的判别）"
    设 $f: V \to W$ 是线性映射，则：

    1. $f$ 是满线性映射当且仅当 $\operatorname{Im} f = W$；
    2. $f$ 是单线性映射当且仅当 $\ker f = \{\theta\}$；
    3. $f$ 是线性空间**同构映射（isomorphism）**（即双射线性映射）当且仅当 $\operatorname{Im} f = W$ 且 $\ker f = \{\theta\}$。

*证明*：(1) 直接由像集定义得到。(3) 是 (1) 与 (2) 的合并。下面证 (2)。

若 $f$ 是单射，任取 $\alpha \in \ker f$，则 $f(\alpha) = \theta = f(\theta)$，由单射性得 $\alpha = \theta$，故 $\ker f = \{\theta\}$。反之，若 $\ker f = \{\theta\}$，对任意 $\alpha, \beta \in V$，若 $f(\alpha) = f(\beta)$，则 $f(\alpha - \beta) = \theta$，从而 $\alpha - \beta \in \ker f = \{\theta\}$，即 $\alpha = \beta$，故 $f$ 是单射。$\square$

!!! example math-env numbered "例 15.1.1（微分映射的像与核）"
    对数域 $\mathbb{F}$ 和正整数 $n$，考虑线性映射 $D: \mathbb{F}[x]_n \to \mathbb{F}[x]_{n-1}$，$D(f(x)) = f'(x)$。

    对任意 $g(x) = \sum_{k=0}^{n-2} c_k x^k \in \mathbb{F}[x]_{n-1}$，取 $f(x) = \sum_{k=0}^{n-2} \frac{c_k}{k+1} x^{k+1} \in \mathbb{F}[x]_n$，就有 $D(f) = g$，故 $\operatorname{Im} D = \mathbb{F}[x]_{n-1}$，$D$ 是满射。另一方面，$f'(x) = 0$ 当且仅当 $f(x)$ 为常数多项式，故 $\ker D = \mathbb{F} \neq \{0\}$，$D$ 不是单射。

!!! example math-env numbered "例 15.1.2（Lagrange 插值诱导的同构）"
    设 $a_0, a_1, \dots, a_n$ 是数域 $\mathbb{F}$ 中 $n+1$ 个互不相同的数，定义映射 $\psi: \mathbb{F}[x]_{n+1} \to \mathbb{F}^{n+1}$ 为

    $$
    \psi(f) = (f(a_0), f(a_1), \dots, f(a_n)).
    $$

    求证：$\psi$ 是线性空间同构。

    *证明*：对任意 $f, g \in \mathbb{F}[x]_{n+1}$ 及 $k, l \in \mathbb{F}$，逐分量计算即得 $\psi(kf + lg) = k\psi(f) + l\psi(g)$，故 $\psi$ 是线性映射。

    若 $f(x) \in \ker \psi$，则 $f(a_i) = 0$（$i = 0, 1, \dots, n$）。由于 $f(x)$ 次数不超过 $n$，非零多项式在 $\mathbb{F}$ 中至多有 $n$ 个不同的根，而现在 $f(x)$ 有 $n+1$ 个互异的根，故必有 $f(x) = 0$，即 $\ker \psi = \{0\}$，$\psi$ 为单射。

    对任意 $Y = (y_0, y_1, \dots, y_n) \in \mathbb{F}^{n+1}$，由 [第11章](11-univariate-polynomials.md) 的 Lagrange 插值公式，存在唯一的 $f(x) \in \mathbb{F}[x]_{n+1}$ 满足 $f(a_i) = y_i$（$i = 0, 1, \dots, n$），即 $\psi(f) = Y$，故 $\psi$ 为满射。综上，$\psi$ 是同构映射。$\square$

### 1.2 线性空间同构的性质与有限维分类

同构映射在保持加法与数乘的基础上，还完整保留了向量组的线性相关性结构。

!!! proposition math-env numbered "命题 15.1.3（同构保持线性相关性）"
    设 $f: V \to W$ 是数域 $\mathbb{F}$ 上线性空间的同构映射，则 $\alpha_1, \alpha_2, \dots, \alpha_r \in V$ 线性相关当且仅当 $f(\alpha_1), f(\alpha_2), \dots, f(\alpha_r)$ 在 $W$ 中线性相关。

*证明*：必要性对一切线性映射均成立。证充分性：若存在不全为零的 $k_1, k_2, \dots, k_r \in \mathbb{F}$ 使

$$
k_1 f(\alpha_1) + k_2 f(\alpha_2) + \dots + k_r f(\alpha_r) = \theta,
$$

则 $f(k_1\alpha_1 + k_2\alpha_2 + \dots + k_r\alpha_r) = \theta$。因 $f$ 是同构，$\ker f = \{\theta\}$，从而 $k_1\alpha_1 + k_2\alpha_2 + \dots + k_r\alpha_r = \theta$，即 $\alpha_1, \dots, \alpha_r$ 线性相关。$\square$

!!! proposition math-env numbered "命题 15.1.4（同构的逆与复合）"
    同构映射的逆映射以及两个同构映射的复合仍是同构映射。

*证明*：设 $f: V \to W$ 与 $g: W \to U$ 均为同构映射。$f$ 是双射，故逆映射 $f^{-1}: W \to V$ 存在且是双射。对任意 $\omega_1, \omega_2 \in W$ 与 $k \in \mathbb{F}$，有

$$
f(f^{-1}(\omega_1 + \omega_2)) = \omega_1 + \omega_2 = f(f^{-1}(\omega_1)) + f(f^{-1}(\omega_2)) = f(f^{-1}(\omega_1) + f^{-1}(\omega_2)),
$$

两边作用 $f^{-1}$ 得 $f^{-1}(\omega_1 + \omega_2) = f^{-1}(\omega_1) + f^{-1}(\omega_2)$。同理可得 $f^{-1}(k\omega_1) = k f^{-1}(\omega_1)$，故 $f^{-1}$ 是同构映射。复合映射 $gf$ 既是双射又是线性映射，因此也是同构映射。$\square$

由于恒等映射 $\operatorname{Id}_V$ 是同构映射，结合命题 15.1.4 可知，线性空间之间的同构关系满足反身性、对称性和传递性，是一个**等价关系（equivalence relation）**。借助坐标表示，可以给出有限维线性空间的完整分类。

!!! theorem math-env numbered "定理 15.1.5（坐标同构定理）"
    设 $V$ 是数域 $\mathbb{F}$ 上的 $n$ 维线性空间，则 $V \cong \mathbb{F}^n$，其中同构映射 $f: V \to \mathbb{F}^n$ 是在一组固定基下把向量映为其坐标列向量的对应。

*证明*：取 $V$ 的一组基 $\varepsilon_1, \varepsilon_2, \dots, \varepsilon_n$，定义 $f: V \to \mathbb{F}^n$ 为

$$
\alpha = \sum_{i=1}^{n} x_i \varepsilon_i \longmapsto \begin{pmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{pmatrix}.
$$

由基表示的唯一性，$f$ 良定义。设 $\beta = \sum_{i=1}^{n} y_i \varepsilon_i \in V$，$k \in \mathbb{F}$，直接计算有

$$
f(\alpha + \beta) = \begin{pmatrix} x_1 + y_1 \\ \vdots \\ x_n + y_n \end{pmatrix} = f(\alpha) + f(\beta), \qquad f(k\alpha) = \begin{pmatrix} kx_1 \\ \vdots \\ kx_n \end{pmatrix} = kf(\alpha),
$$

故 $f$ 是线性映射。对任意 $(x_1, \dots, x_n)^T \in \mathbb{F}^n$，它就是 $\sum_{i=1}^{n} x_i \varepsilon_i$ 的像，故 $f$ 为满射；若 $f(\sum_{i=1}^{n} x_i \varepsilon_i) = (0, \dots, 0)^T$，则 $x_1 = \dots = x_n = 0$，即原向量为 $\theta$，故 $f$ 为单射。综上，$f$ 是同构映射。$\square$

!!! theorem math-env numbered "定理 15.1.6（有限维线性空间的同构分类）"
    设 $V, W$ 是数域 $\mathbb{F}$ 上的有限维线性空间，$\dim V = n$，$\dim W = m$，则

    $$
    V \cong W \iff n = m.
    $$

*证明*：充分性：若 $n = m$，由定理 15.1.5 有 $V \cong \mathbb{F}^n$ 且 $W \cong \mathbb{F}^n$，由同构的等价性即得 $V \cong W$。

必要性：若 $f: V \to W$ 是同构，取 $V$ 的一组基 $\varepsilon_1, \dots, \varepsilon_n$。由命题 15.1.3，$f(\varepsilon_1), \dots, f(\varepsilon_n)$ 在 $W$ 中线性无关，于是 $n \leqslant \dim W = m$。对 $f^{-1}$ 同样论证得 $m \leqslant n$，因此 $n = m$。$\square$

定理 15.1.6 说明，维数是有限维线性空间在同构意义下唯一的代数不变量：只要只关心向量加法与数乘所衍生的代数性质，任意 $n$ 维线性空间都与 $\mathbb{F}^n$ 没有本质区别。

进一步地，线性变换与它在某组基下的矩阵之间的对应关系，可以用**交换图（commutative diagram）**清晰地表达。对 $n$ 阶方阵 $A$，定义左乘变换 $l_A: \mathbb{F}^n \to \mathbb{F}^n$，$v \mapsto Av$。

!!! theorem math-env numbered "定理 15.1.7（线性变换与左乘矩阵的交换图）"
    设 $V$ 是数域 $\mathbb{F}$ 上的 $n$ 维线性空间，$\mathcal{B} = \{\alpha_1, \alpha_2, \dots, \alpha_n\}$ 是 $V$ 的一组基。设 $\varphi: V \to V$ 是线性变换，$A$ 是 $\varphi$ 在基 $\mathcal{B}$ 下的矩阵，$f: V \to \mathbb{F}^n$ 为基 $\mathcal{B}$ 诱导的坐标同构，则

    $$
    f \circ \varphi = l_A \circ f,
    $$

    即如下图表交换：

    $$
    \begin{array}{ccc}
    V & \xrightarrow{\;\varphi\;} & V \\
    \Big\downarrow\scriptstyle f & & \Big\downarrow\scriptstyle f \\
    \mathbb{F}^n & \xrightarrow{\;l_A\;} & \mathbb{F}^n
    \end{array}
    $$

*证明*：对任意 $\alpha \in V$，设 $\alpha$ 与 $\varphi(\alpha)$ 在基 $\mathcal{B}$ 下的坐标列向量分别为 $X$ 与 $Y$。由线性变换的坐标公式知 $Y = AX$，因此

$$
(f \circ \varphi)(\alpha) = f(\varphi(\alpha)) = Y = AX = l_A(X) = l_A(f(\alpha)) = (l_A \circ f)(\alpha).
$$

由 $\alpha$ 的任意性即得 $f \circ \varphi = l_A \circ f$。$\square$

---

## 2. 像集与核的关系

本节考察有限维线性空间之间线性映射的像空间与核空间在维数和基结构上的联系。

### 2.1 像空间的生成与秩的矩阵刻画

设 $f: V \to W$ 是数域 $\mathbb{F}$ 上的线性映射，$\dim V = n$，$\dim W = m$。取 $V$ 的一组基 $\varepsilon_1, \dots, \varepsilon_n$ 和 $W$ 的一组基 $\eta_1, \dots, \eta_m$，设 $f$ 在这对基下的矩阵为 $A = (a_{ij})_{m \times n}$，即

$$
f(\varepsilon_1, \varepsilon_2, \dots, \varepsilon_n) = (f(\varepsilon_1), f(\varepsilon_2), \dots, f(\varepsilon_n)) = (\eta_1, \eta_2, \dots, \eta_m)A.
$$

对任意 $\xi = f(\alpha) \in \operatorname{Im} f$，将 $\alpha$ 写成 $\alpha = \sum_{i=1}^{n} x_i \varepsilon_i$，即有 $\xi = \sum_{i=1}^{n} x_i f(\varepsilon_i)$。于是直接得到：

!!! proposition math-env numbered "命题 15.2.1（像空间的生成元）"
    设 $f: V \to W$ 是线性映射，$\varepsilon_1, \varepsilon_2, \dots, \varepsilon_n$ 是 $V$ 的任一组基，则

    $$
    \operatorname{Im} f = L(f(\varepsilon_1), f(\varepsilon_2), \dots, f(\varepsilon_n)).
    $$

!!! theorem math-env numbered "定理 15.2.2（线性映射的秩等于表示矩阵的秩）"
    设 $f: V \to W$ 是数域 $\mathbb{F}$ 上的线性映射，在 $V$ 和 $W$ 的某对基下，$f$ 的矩阵为 $A$，则

    $$
    \dim(\operatorname{Im} f) = \operatorname{rank}(A).
    $$

*证明*：将 $A$ 按列分块为 $A = (\alpha_1, \alpha_2, \dots, \alpha_n)$，设 $\operatorname{rank}(A) = r$。不妨设前 $r$ 列 $\alpha_1, \dots, \alpha_r$ 是 $A$ 的列向量组的一个极大线性无关组，则对每个 $i = 1, \dots, n$，存在 $k_{ji} \in \mathbb{F}$ 使 $\alpha_i = \sum_{j=1}^{r} k_{ji}\alpha_j$。因为 $f(\varepsilon_i) = (\eta_1, \dots, \eta_m)\alpha_i$，于是

$$
f(\varepsilon_i) = (\eta_1, \dots, \eta_m)\sum_{j=1}^{r} k_{ji}\alpha_j = \sum_{j=1}^{r} k_{ji} f(\varepsilon_j),
$$

这说明 $\operatorname{Im} f$ 可由 $f(\varepsilon_1), \dots, f(\varepsilon_r)$ 线性表出。另一方面，若 $\sum_{j=1}^{r} x_j f(\varepsilon_j) = \theta$，则

$$
(\eta_1, \dots, \eta_m)\left(\sum_{j=1}^{r} x_j \alpha_j\right) = \theta.
$$

由于 $\eta_1, \dots, \eta_m$ 是 $W$ 的基，必有 $\sum_{j=1}^{r} x_j \alpha_j = 0$；再由 $\alpha_1, \dots, \alpha_r$ 线性无关得 $x_1 = \dots = x_r = 0$。故 $f(\varepsilon_1), \dots, f(\varepsilon_r)$ 是 $\operatorname{Im} f$ 的一组基，从而 $\dim(\operatorname{Im} f) = r = \operatorname{rank}(A)$。$\square$

### 2.2 维数公式（秩-零度定理）及其推论

!!! theorem math-env numbered "定理 15.2.3（秩-零度定理 / 线性映射的维数公式）"
    设 $f: V \to W$ 是数域 $\mathbb{F}$ 上有限维线性空间之间的线性映射。将 $\operatorname{Im} f$ 的任一组基的每个基向量各选取一个原像，与 $\ker f$ 的任一组基合并，就得到 $V$ 的一组基。从而

    $$
    \dim(\operatorname{Im} f) + \dim(\ker f) = \dim V.
    $$

*证明*：设 $\dim(\operatorname{Im} f) = r$，$\eta_1, \dots, \eta_r$ 是 $\operatorname{Im} f$ 的一组基，取它们的一组原像 $\varepsilon_1, \dots, \varepsilon_r \in V$，满足 $f(\varepsilon_i) = \eta_i$（$i = 1, \dots, r$）。再设 $\dim(\ker f) = t$，$\varepsilon_{r+1}, \dots, \varepsilon_{r+t}$ 是 $\ker f$ 的一组基。下面证明 $\varepsilon_1, \dots, \varepsilon_r, \varepsilon_{r+1}, \dots, \varepsilon_{r+t}$ 是 $V$ 的一组基。

1. **线性无关性**：设存在 $l_1, \dots, l_{r+t} \in \mathbb{F}$ 使

    $$
    l_1\varepsilon_1 + \dots + l_r\varepsilon_r + l_{r+1}\varepsilon_{r+1} + \dots + l_{r+t}\varepsilon_{r+t} = \theta.
    $$

    两边作用 $f$，利用 $f(\varepsilon_{r+1}) = \dots = f(\varepsilon_{r+t}) = \theta$，得

    $$
    l_1\eta_1 + \dots + l_r\eta_r = \theta.
    $$

    由 $\eta_1, \dots, \eta_r$ 线性无关得 $l_1 = \dots = l_r = 0$。代回原式得 $l_{r+1}\varepsilon_{r+1} + \dots + l_{r+t}\varepsilon_{r+t} = \theta$，再由 $\varepsilon_{r+1}, \dots, \varepsilon_{r+t}$ 线性无关得 $l_{r+1} = \dots = l_{r+t} = 0$。

2. **生成性**：任取 $\alpha \in V$，则 $f(\alpha) \in \operatorname{Im} f$，故存在 $l_1, \dots, l_r \in \mathbb{F}$ 使

    $$
    f(\alpha) = l_1\eta_1 + \dots + l_r\eta_r = f(l_1\varepsilon_1 + \dots + l_r\varepsilon_r),
    $$

    于是 $\alpha - (l_1\varepsilon_1 + \dots + l_r\varepsilon_r) \in \ker f$。因此存在 $l_{r+1}, \dots, l_{r+t} \in \mathbb{F}$ 使

    $$
    \alpha - (l_1\varepsilon_1 + \dots + l_r\varepsilon_r) = l_{r+1}\varepsilon_{r+1} + \dots + l_{r+t}\varepsilon_{r+t},
    $$

    即 $\alpha = \sum_{i=1}^{r+t} l_i \varepsilon_i$。

综上，$\varepsilon_1, \dots, \varepsilon_{r+t}$ 构成 $V$ 的一组基，从而 $\dim V = r + t = \dim(\operatorname{Im} f) + \dim(\ker f)$。$\square$

!!! corollary math-env numbered "推论 15.2.4（等维有限维空间间的单满等价性）"
    设 $f: V \to W$ 是有限维线性空间之间的线性映射，且 $\dim V = \dim W$，则以下三个条件等价：

    1. $f$ 是单射；
    2. $f$ 是满射；
    3. $f$ 是同构。

*证明*：只需证 (1) $\iff$ (2)。由定理 15.2.3，

$$
f \text{ 是单射} \iff \ker f = \{\theta\} \iff \dim(\ker f) = 0 \iff \dim(\operatorname{Im} f) = \dim V = \dim W \iff \operatorname{Im} f = W \iff f \text{ 是满射}. \quad \square
$$

!!! remark math-env unnumbered "注（无限维反例与 $\operatorname{Im} f + \ker f$ 未必等于 $V$）"
    1. 推论 15.2.4 强烈依赖有限维条件。在无限维空间 $V = W = \mathbb{R}[x]$ 上，取固定次数 $\geqslant 1$ 的多项式 $g(x)$，定义 $\mathcal{A}(f(x)) = f(x)g(x)$，则 $\mathcal{A}$ 是单射但不是满射；微分算子 $D(f) = f'$ 在 $\mathbb{R}[x]$ 上是满射但不是单射。
    2. 对线性变换 $f: V \to V$，虽然恒有 $\dim(\operatorname{Im} f) + \dim(\ker f) = \dim V$，但一般**并不**成立 $V = \operatorname{Im} f \oplus \ker f$。由子空间维数公式（[第6章](06-linear-spaces.md)），

        $$
        \dim V = \dim(\operatorname{Im} f) + \dim(\ker f) = \dim(\operatorname{Im} f + \ker f) + \dim(\operatorname{Im} f \cap \ker f),
        $$

        因此 $V = \operatorname{Im} f + \ker f$（从而 $V = \operatorname{Im} f \oplus \ker f$）当且仅当 $\operatorname{Im} f \cap \ker f = \{\theta\}$。例如在 $\mathbb{F}[x]_n$（$n \geqslant 2$）上的微分变换 $D(f) = f'$，有 $\operatorname{Im} D = \mathbb{F}[x]_{n-1}$、$\ker D = \mathbb{F}$，二者交为 $\mathbb{F} \neq \{0\}$，故 $\operatorname{Im} D + \ker D = \mathbb{F}[x]_{n-1} \subsetneq \mathbb{F}[x]_n$。

!!! corollary math-env numbered "推论 15.2.5（满射不增维）"
    设 $f: V \to W$ 是满线性映射且 $\dim V < +\infty$，则 $W$ 也是有限维的，且 $\dim W \leqslant \dim V$。

*证明*：因 $W = \operatorname{Im} f$，若取 $V$ 的一组基 $\varepsilon_1, \dots, \varepsilon_n$，则 $W = L(f(\varepsilon_1), \dots, f(\varepsilon_n))$ 为有限维，且由定理 15.2.3 有 $\dim W = \dim(\operatorname{Im} f) = \dim V - \dim(\ker f) \leqslant \dim V$。$\square$

!!! example math-env numbered "例 15.2.1（幂等矩阵的相似标准形）"
    设 $A$ 是 $n$ 阶**幂等矩阵（idempotent matrix）**，即 $A^2 = A$。证明：$A$ 相似于对角矩阵 $\operatorname{diag}(E_r, O)$，其中 $r = \operatorname{rank}(A)$。

    *证明*：取 $n$ 维线性空间 $V$ 及一组基 $\varepsilon_1, \dots, \varepsilon_n$，定义线性变换 $\mathcal{A}$ 使 $\mathcal{A}(\varepsilon_1, \dots, \varepsilon_n) = (\varepsilon_1, \dots, \varepsilon_n)A$。由 $A^2 = A$ 即得 $\mathcal{A}^2 = \mathcal{A}$。

    设 $\dim(\operatorname{Im}\mathcal{A}) = r$，取 $\operatorname{Im}\mathcal{A}$ 的一组基 $\eta_1, \dots, \eta_r$。对每个 $i = 1, \dots, r$，存在 $\xi_i \in V$ 使 $\eta_i = \mathcal{A}\xi_i$，于是

    $$
    \mathcal{A}\eta_i = \mathcal{A}^2\xi_i = \mathcal{A}\xi_i = \eta_i,
    $$

    这说明 $\eta_1, \dots, \eta_r$ 自身就是它们在 $\mathcal{A}$ 下的原像。再取 $\ker\mathcal{A}$ 的一组基 $\eta_{r+1}, \dots, \eta_n$。由定理 15.2.3，$\eta_1, \dots, \eta_r, \eta_{r+1}, \dots, \eta_n$ 构成 $V$ 的一组基，且

    $$
    \mathcal{A}\eta_i = \begin{cases} \eta_i, & i = 1, \dots, r, \\ \theta, & i = r+1, \dots, n. \end{cases}
    $$

    因此 $\mathcal{A}$ 在基 $\eta_1, \dots, \eta_n$ 下的矩阵为 $B = \operatorname{diag}(E_r, O)$，故 $A$ 与 $B$ 相似。$\square$

!!! example math-env numbered "例 15.2.2（多项式空间上线性变换的像、核与直和分解）"
    设 $n \geqslant 2$，在 $\mathbb{F}[x]_n$ 上定义线性变换 $\mathcal{T}(f(x)) = xf'(x) - f(x)$。求 $\ker\mathcal{T}$ 与 $\operatorname{Im}\mathcal{T}$，并证明 $\mathbb{F}[x]_n = \ker\mathcal{T} \oplus \operatorname{Im}\mathcal{T}$。

    *解*：任取 $f(x) = a_0 + a_1 x + a_2 x^2 + \dots + a_{n-1}x^{n-1} \in \mathbb{F}[x]_n$，直接计算得

    $$
    \mathcal{T}(f(x)) = xf'(x) - f(x) = -a_0 + a_2 x^2 + 2a_3 x^3 + \dots + (n-2)a_{n-1}x^{n-1}.
    $$

    由此可见：

    1. $\mathcal{T}(f(x)) = 0$ 当且仅当 $a_0 = a_2 = \dots = a_{n-1} = 0$，即 $f(x) = a_1 x$。因此 $\ker\mathcal{T} = L(x)$，$\dim(\ker\mathcal{T}) = 1$。
    2. $\mathcal{T}(f(x))$ 中 $x$ 次项系数恒为 $0$，而其余项系数可任意取值（在数域 $\mathbb{F}$ 中特征为 $0$，系数 $-1, 1, 2, \dots, n-2$ 均非零），因此 $\operatorname{Im}\mathcal{T} = L(1, x^2, x^3, \dots, x^{n-1})$，$\dim(\operatorname{Im}\mathcal{T}) = n - 1$。
    3. 显然 $\ker\mathcal{T} \cap \operatorname{Im}\mathcal{T} = \{0\}$，且 $\dim(\ker\mathcal{T}) + \dim(\operatorname{Im}\mathcal{T}) = 1 + (n-1) = n = \dim \mathbb{F}[x]_n$，故 $\mathbb{F}[x]_n = \ker\mathcal{T} \oplus \operatorname{Im}\mathcal{T}$。

---

## 3. 商空间与积空间

从已知线性空间构造新线性空间有两种最基本的途径：利用子空间"模掉"多余信息得到**商空间**，以及将多个空间并列组合得到**积空间**。

### 3.1 商空间与线性映射基本定理

设 $W$ 是数域 $\mathbb{F}$ 上线性空间 $V$ 的子空间。对任意 $\alpha \in V$，定义集合（称为 $\alpha$ 关于 $W$ 的**陪集**）

$$
\bar{\alpha} = \alpha + W = \{\alpha + \omega \mid \omega \in W\},
$$

记全体陪集构成的集合为 $V/W = \{\bar{\alpha} \mid \alpha \in V\}$。在 $V/W$ 上定义加法与数乘：

$$
\bar{\alpha} + \bar{\beta} = \overline{\alpha + \beta}, \qquad k \cdot \bar{\alpha} = \overline{k\alpha}, \qquad \forall \bar{\alpha}, \bar{\beta} \in V/W,\; k \in \mathbb{F}.
$$

为说明上述构造合理并构成线性空间，逐步检验如下四点：

1. **陪集相等判别**：$\bar{\alpha} = \bar{\beta} \iff \alpha - \beta \in W$；特别地，$\bar{\alpha} = \bar{\theta} \iff \alpha \in W$。
   事实上，若 $\alpha + W = \beta + W$，由 $\alpha = \alpha + \theta \in \beta + W$ 得 $\alpha - \beta \in W$；反之，若 $\alpha - \beta \in W$，则 $(\alpha - \beta) + W = W$，于是 $\beta + W = \beta + [(\alpha - \beta) + W] = \alpha + W$。
2. **运算良定义性（与代表元选取无关）**：若 $\bar{\alpha} = \bar{\alpha}'$ 且 $\bar{\beta} = \bar{\beta}'$，则 $\alpha - \alpha', \beta - \beta' \in W$，于是 $(\alpha + \beta) - (\alpha' + \beta') = (\alpha - \alpha') + (\beta - \beta') \in W$，从而 $\overline{\alpha + \beta} = \overline{\alpha' + \beta'}$；同理 $k\alpha - k\alpha' = k(\alpha - \alpha') \in W$，从而 $\overline{k\alpha} = \overline{k\alpha'}$。
3. **零元与负元**：$\bar{\theta} = W$ 是 $V/W$ 的加法零元，$-\bar{\alpha} = \overline{-\alpha}$ 是 $\bar{\alpha}$ 的负元。
4. **线性空间公理**：由 $V$ 满足线性空间八条公理直接继承，$(V/W, +, \cdot)$ 成为数域 $\mathbb{F}$ 上的线性空间。

!!! definition math-env numbered "定义 15.3.1（商空间与自然映射）"
    上述线性空间 $V/W$ 称为 $V$ 模去子空间 $W$ 的**商空间（quotient space）**。定义映射

    $$
    \eta: V \to V/W, \qquad \eta(\alpha) = \bar{\alpha} = \alpha + W,
    $$

    则 $\eta$ 是从 $V$ 到 $V/W$ 的满线性映射，且 $\ker\eta = W$，称 $\eta$ 为 $V$ 到 $V/W$ 的**自然映射（canonical projection）**。

商空间把"模掉核"的思想变成了精确的代数定理：任何线性映射的像空间，本质上就是定义域模去核空间得到的商空间。

!!! theorem math-env numbered "定理 15.3.1（线性映射基本定理 / 第一同构定理）"
    设 $f: V \to W$ 是数域 $\mathbb{F}$ 上线性空间之间的线性映射，则有线性空间同构

    $$
    V/\ker f \cong \operatorname{Im} f.
    $$

    更确切地说，存在唯一的同构映射 $\bar{f}: V/\ker f \to \operatorname{Im} f$（$\bar{f}(\alpha + \ker f) = f(\alpha)$），使得 $f = \bar{f} \circ \eta$，即如下图表交换：

    $$
    \begin{array}{ccc}
    V & \xrightarrow{\;\eta\;} & V/\ker f \\
    & \scriptstyle f \searrow & \Big\downarrow\scriptstyle \bar{f} \\
    & & \operatorname{Im} f
    \end{array}
    $$

*证明*：定义 $\bar{f}: V/\ker f \to \operatorname{Im} f$，$\bar{f}(\bar{\alpha}) = f(\alpha)$，其中 $\bar{\alpha} = \alpha + \ker f$。

- **良定义性**：若 $\bar{\alpha} = \bar{\alpha}'$，则 $\alpha - \alpha' \in \ker f$，故 $f(\alpha - \alpha') = \theta$，即 $f(\alpha) = f(\alpha')$。
- **线性性**：对任意 $\bar{\alpha}, \bar{\beta} \in V/\ker f$ 与 $k, l \in \mathbb{F}$，$\bar{f}(k\bar{\alpha} + l\bar{\beta}) = f(k\alpha + l\beta) = kf(\alpha) + lf(\beta) = k\bar{f}(\bar{\alpha}) + l\bar{f}(\bar{\beta})$。
- **满射性**：对任意 $f(\alpha) \in \operatorname{Im} f$，有 $\bar{f}(\bar{\alpha}) = f(\alpha)$。
- **单射性**：若 $\bar{f}(\bar{\alpha}) = \bar{f}(\bar{\alpha}')$，则 $f(\alpha) = f(\alpha')$，故 $\alpha - \alpha' \in \ker f$，从而 $\bar{\alpha} = \bar{\alpha}'$。

因此 $\bar{f}$ 是同构映射，且对任意 $\alpha \in V$ 有 $(\bar{f} \circ \eta)(\alpha) = \bar{f}(\bar{\alpha}) = f(\alpha)$，即 $f = \bar{f} \circ \eta$。$\square$

当 $f: V \to W$ 是满线性映射时，$\operatorname{Im} f = W$，因而 $V/\ker f \cong W$。对任意子空间 $U \leqslant V$ 及其自然映射 $\eta: V \to V/U$，结合定理 15.2.3 与 $\ker\eta = U$，即得商空间的维数公式。

!!! corollary math-env numbered "推论 15.3.2（商空间的维数公式）"
    对有限维线性空间 $V$ 及其任一子空间 $U$，有

    $$
    \dim(V/U) = \dim V - \dim U.
    $$

!!! remark math-env unnumbered "注（商空间的基与补空间同构）"
    1. 若 $\alpha_1, \dots, \alpha_m$ 是子空间 $W$ 的一组基，将其扩充为 $V$ 的一组基 $\alpha_1, \dots, \alpha_m, \beta_1, \dots, \beta_r$（其中 $m + r = \dim V$），则 $\beta_1 + W, \dots, \beta_r + W$ 构成商空间 $V/W$ 的一组基。更一般地，$\beta_1 + W, \dots, \beta_s + W$ 在 $V/W$ 中线性无关，当且仅当 $\alpha_1, \dots, \alpha_m, \beta_1, \dots, \beta_s$ 在 $V$ 中线性无关。
    2. 若 $U$ 是 $W$ 在 $V$ 中的任意一个补空间（即 $V = U \oplus W$），则自然映射 $\eta$ 在 $U$ 上的限制 $\eta|_U: U \to V/W$ 是线性同构。这说明 $W$ 的所有补空间彼此同构，都同构于商空间 $V/W$。

!!! example math-env numbered "例 15.3.1（求商空间的基与坐标）"
    在 $V = \mathbb{R}^4$ 中，设子空间 $W = L(\alpha_1, \alpha_2)$，其中 $\alpha_1 = (1, 0, 1, 0)^T$，$\alpha_2 = (0, 1, 0, 1)^T$。求商空间 $V/W$ 的一组基，并将向量 $\gamma = (2, -1, 5, 3)^T$ 对应的陪集 $\gamma + W$ 用该基线性表出。

    *解*：显然 $\alpha_1, \alpha_2$ 线性无关，故 $\dim W = 2$，$\dim(V/W) = 4 - 2 = 2$。取 $\beta_1 = (0, 0, 1, 0)^T$，$\beta_2 = (0, 0, 0, 1)^T$，矩阵

    $$
    (\alpha_1, \alpha_2, \beta_1, \beta_2) = \begin{pmatrix}
    1 & 0 & 0 & 0 \\
    0 & 1 & 0 & 0 \\
    1 & 0 & 1 & 0 \\
    0 & 1 & 0 & 1
    \end{pmatrix}
    $$

    为下三角矩阵且对角元全为 $1$，行列式为 $1 \neq 0$，故 $\alpha_1, \alpha_2, \beta_1, \beta_2$ 是 $\mathbb{R}^4$ 的一组基。由此 $\beta_1 + W, \beta_2 + W$ 是 $V/W$ 的一组基。

    将 $\gamma$ 按上述基分解：

    $$
    \gamma = (2, -1, 5, 3)^T = 2\alpha_1 - \alpha_2 + 3\beta_1 + 4\beta_2.
    $$

    因为 $2\alpha_1 - \alpha_2 \in W$，在商空间 $V/W$ 中化为零元，所以

    $$
    \gamma + W = 3(\beta_1 + W) + 4(\beta_2 + W).
    $$

### 3.2 积空间

!!! definition math-env numbered "定义 15.3.2（积空间 / 外直积）"
    设 $V_1, V_2, \dots, V_m$（$m \geqslant 2$）均为数域 $\mathbb{F}$ 上的线性空间。在它们的笛卡尔直积集合 $W = V_1 \times V_2 \times \dots \times V_m$（常简记为 $\prod_{i=1}^{m} V_i$）上按分量定义加法与数乘：

    $$
    (\alpha_1, \alpha_2, \dots, \alpha_m) + (\beta_1, \beta_2, \dots, \beta_m) = (\alpha_1 + \beta_1, \alpha_2 + \beta_2, \dots, \alpha_m + \beta_m),
    $$

    $$
    \lambda(\alpha_1, \alpha_2, \dots, \alpha_m) = (\lambda\alpha_1, \lambda\alpha_2, \dots, \lambda\alpha_m), \qquad \forall \lambda \in \mathbb{F}.
    $$

    容易验证 $W$ 关于上述运算构成数域 $\mathbb{F}$ 上的线性空间，称为 $V_1, V_2, \dots, V_m$ 的**积空间（product space）**，也称**外直积（external direct product）**。

积空间配有两种自然线性映射：

1. **投影映射（projection）**：对每个 $1 \leqslant i \leqslant m$，定义

    $$
    p_i: V_1 \times \dots \times V_m \to V_i, \qquad (\alpha_1, \dots, \alpha_m) \mapsto \alpha_i.
    $$

    直接验证可知 $p_i$ 是满线性映射，且 $\ker p_i = V_1 \times \dots \times V_{i-1} \times \{\theta\} \times V_{i+1} \times \dots \times V_m$。由线性映射基本定理，

    $$
    (V_1 \times \dots \times V_m)/\ker p_i \cong V_i.
    $$

2. **嵌入映射（canonical embedding）**：对每个 $1 \leqslant i \leqslant m$，定义

    $$
    q_i: V_i \to V_1 \times \dots \times V_m, \qquad \alpha_i \mapsto (\theta, \dots, \theta, \alpha_i, \theta, \dots, \theta)
    $$

    （仅第 $i$ 个分量为 $\alpha_i$）。显然 $q_i$ 是单线性映射，记 $\widetilde{V}_i = \operatorname{Im} q_i$，则 $V_i \cong \widetilde{V}_i$，且积空间等于这些子空间的内直和：

    $$
    \prod_{i=1}^{m} V_i = \widetilde{V}_1 \oplus \widetilde{V}_2 \oplus \dots \oplus \widetilde{V}_m.
    $$

    进一步地，这些映射满足 $p_i q_i = \operatorname{Id}_{V_i}$、$p_i q_j = \mathcal{O}$（$i \neq j$）以及 $\sum_{i=1}^{m} q_i p_i = \operatorname{Id}_{\prod V_i}$。当各 $V_i$ 为有限维时，维数满足

    $$
    \dim\left(\prod_{i=1}^{m} V_i\right) = \sum_{i=1}^{m} \dim V_i.
    $$

!!! example math-env numbered "例 15.3.2（常见的积空间）"
    1. 熟悉的 $n$ 维实数组空间 $\mathbb{R}^n$ 就是 $n$ 个 $\mathbb{R}$ 的积空间 $\mathbb{R} \times \mathbb{R} \times \dots \times \mathbb{R}$。
    2. 对多项式空间，直积 $\mathbb{F}[x]_m \times \mathbb{F}[x]_n$ 的维数为 $m + n$，其一组自然基为 $\{(x^i, 0) \mid 0 \leqslant i \leqslant m-1\} \cup \{(0, x^j) \mid 0 \leqslant j \leqslant n-1\}$。

下表对比了商空间与积空间的主要特征：

| 构造 | 定义与元素 | 自然映射 | 维数公式（有限维） |
| :--- | :--- | :--- | :--- |
| 商空间 $V/W$ | 子空间 $W$ 的陪集 $\alpha + W$ | 满射 $\eta: V \to V/W$，$\ker\eta = W$ | $\dim(V/W) = \dim V - \dim W$ |
| 积空间 $\prod_{i=1}^{m} V_i$ | 有序元组 $(\alpha_1, \dots, \alpha_m)$ | 满射 $p_i$（投影）与单射 $q_i$（嵌入） | $\dim\left(\prod_{i=1}^{m} V_i\right) = \sum_{i=1}^{m} \dim V_i$ |

---

## 4. 正交映射与欧氏空间的同构

在[第7章](07-inner-product-spaces.md)引入的欧氏空间中，除线性运算外还带有内积结构。研究欧氏空间之间的映射时，自然要求映射同时保持内积不变。

### 4.1 正交映射及其等价刻画

!!! definition math-env numbered "定义 15.4.1（正交映射）"
    设 $V, W$ 是欧氏空间，$f: V \to W$ 是线性映射。若 $f$ 保持向量内积不变，即对任意 $\alpha, \beta \in V$ 均有

    $$
    (f(\alpha), f(\beta)) = (\alpha, \beta),
    $$

    则称 $f$ 是 $V$ 到 $W$ 的**正交映射（orthogonal map）**。

!!! theorem math-env numbered "定理 15.4.1（正交映射的等价刻画）"
    设 $f: V \to W$ 是有限维欧氏空间之间的线性映射，则以下三个条件等价：

    1. $f$ 是正交映射；
    2. $f$ 保持向量长度不变，即对任意 $\alpha \in V$ 有 $|f(\alpha)| = |\alpha|$；
    3. 若 $\varepsilon_1, \varepsilon_2, \dots, \varepsilon_n$ 是 $V$ 的一组标准正交基，则 $f(\varepsilon_1), f(\varepsilon_2), \dots, f(\varepsilon_n)$ 是 $\operatorname{Im} f$ 的一组标准正交基。

*证明*：(1) $\implies$ (2) 取 $\beta = \alpha$ 即得。

(2) $\implies$ (1)：对任意 $\alpha, \beta \in V$，展开 $(f(\alpha + \beta), f(\alpha + \beta)) = (\alpha + \beta, \alpha + \beta)$ 得

$$
(f(\alpha), f(\alpha)) + (f(\beta), f(\beta)) + 2(f(\alpha), f(\beta)) = (\alpha, \alpha) + (\beta, \beta) + 2(\alpha, \beta).
$$

由条件 (2) 消去两端的长度平方项，即得 $(f(\alpha), f(\beta)) = (\alpha, \beta)$（这正是极化恒等式的应用）。

(1) $\implies$ (3)：设 $\varepsilon_1, \dots, \varepsilon_n$ 是 $V$ 的标准正交基。因 $f$ 保内积，有 $(f(\varepsilon_i), f(\varepsilon_j)) = (\varepsilon_i, \varepsilon_j) = \delta_{ij}$，故 $f(\varepsilon_1), \dots, f(\varepsilon_n)$ 是 $\operatorname{Im} f$ 中的标准正交向量组（从而线性无关）。再由命题 15.2.1 知它们张成 $\operatorname{Im} f$，因此是 $\operatorname{Im} f$ 的标准正交基。

(3) $\implies$ (1)：任取 $\alpha = \sum_{i=1}^{n} x_i \varepsilon_i$，$\beta = \sum_{j=1}^{n} y_j \varepsilon_j \in V$，利用两组标准正交基的性质得

$$
(f(\alpha), f(\beta)) = \sum_{i,j=1}^{n} x_i y_j (f(\varepsilon_i), f(\varepsilon_j)) = \sum_{i=1}^{n} x_i y_i = \sum_{i,j=1}^{n} x_i y_j (\varepsilon_i, \varepsilon_j) = (\alpha, \beta),
$$

故 $f$ 是正交映射。$\square$

!!! corollary math-env numbered "推论 15.4.2（正交映射必为单射）"
    设 $f: V \to W$ 是有限维欧氏空间之间的正交映射，则 $f$ 必为单射，即 $V$ 在 $f$ 作用下等距嵌入 $W$。

*证明*：若 $\alpha \in \ker f$，则 $|\alpha| = |f(\alpha)| = |\theta| = 0$，由内积正定性得 $\alpha = \theta$，故 $\ker f = \{\theta\}$。$\square$

### 4.2 欧氏空间的同构与分类

!!! definition math-env numbered "定义 15.4.2（欧氏空间的同构）"
    设 $V, W$ 是欧氏空间。若 $f: V \to W$ 既是线性空间的同构映射，又是正交映射，则称 $f$ 是欧氏空间 $V$ 与 $W$ 的**同构映射（isomorphism of Euclidean spaces）**，称欧氏空间 $V$ 与 $W$ 同构。

!!! proposition math-env numbered "命题 15.4.3（欧氏空间同构的判别）"
    有限维欧氏空间之间的线性映射 $f: V \to W$ 是欧氏空间同构，当且仅当 $f$ 是满的正交映射。

*证明*：由定义 15.4.2 与推论 15.4.2 直接得到。$\square$

容易验证，恒等映射是欧氏空间同构，两个欧氏空间同构的复合仍是欧氏空间同构，且欧氏空间同构 $\sigma: V \to W$ 的逆映射 $\sigma^{-1}$ 也保持内积：

$$
(\sigma^{-1}(\alpha), \sigma^{-1}(\beta)) = (\sigma(\sigma^{-1}(\alpha)), \sigma(\sigma^{-1}(\beta))) = (\alpha, \beta), \qquad \forall \alpha, \beta \in W.
$$

因此，欧氏空间的同构也构成等价关系。下面给出有限维欧氏空间的分类定理。

!!! theorem math-env numbered "定理 15.4.4（有限维欧氏空间的同构分类）"
    1. 任一 $n$ 维欧氏空间都与带标准内积的 $\mathbb{R}^n$ 同构；
    2. 两个有限维欧氏空间同构，当且仅当它们的维数相同。

*证明*：设 $\varepsilon_1, \dots, \varepsilon_n$ 是 $n$ 维欧氏空间 $V$ 的一组标准正交基，定义坐标映射 $\sigma: V \to \mathbb{R}^n$，$\sum_{i=1}^{n} x_i \varepsilon_i \mapsto (x_1, \dots, x_n)^T$。由定理 15.1.5，$\sigma$ 是线性空间同构。对任意 $\alpha = \sum_{i=1}^{n} x_i \varepsilon_i$ 与 $\beta = \sum_{i=1}^{n} y_i \varepsilon_i$，有

$$
(\alpha, \beta) = \sum_{i,j=1}^{n} x_i y_j (\varepsilon_i, \varepsilon_j) = \sum_{i=1}^{n} x_i y_i = (\sigma(\alpha), \sigma(\beta)),
$$

故 $\sigma$ 保持内积，是欧氏空间同构，这就证明了 (1)。由同构的等价性及定理 15.1.6，立即得到 (2)。$\square$

### 4.3 正交变换

!!! definition math-env numbered "定义 15.4.3（正交变换）"
    设 $f$ 是欧氏空间 $V$ 到自身的正交映射，称 $f$ 为 $V$ 上的**正交变换（orthogonal transformation）**。

当 $V$ 为有限维时，正交变换 $f: V \to V$ 由推论 15.4.2 必为单射，再由推论 15.2.4 必为满射，因此它自动是 $V$ 的欧氏空间自同构。在有限维欧氏空间上，三类映射有包含关系：

$$
\text{正交映射类} \supset \text{欧氏空间同构映射类} \supset \text{正交变换类}.
$$

!!! theorem math-env numbered "定理 15.4.5（正交变换的等价刻画）"
    设 $f$ 是 $n$ 维欧氏空间 $V$ 上的线性变换，则以下四个条件等价：

    1. $f$ 是正交变换；
    2. $f$ 保持向量长度不变；
    3. 若 $\varepsilon_1, \dots, \varepsilon_n$ 是 $V$ 的标准正交基，则 $f(\varepsilon_1), \dots, f(\varepsilon_n)$ 也是 $V$ 的标准正交基；
    4. $f$ 在 $V$ 的任一标准正交基下的矩阵是正交矩阵。

*证明*：由定理 15.4.1 与有限维单满等价性，(1)–(3) 等价。下面证 (3) $\iff$ (4)。设 $f(\varepsilon_1, \dots, \varepsilon_n) = (\varepsilon_1, \dots, \varepsilon_n)A$，其中 $\varepsilon_1, \dots, \varepsilon_n$ 为标准正交基。

若 (3) 成立，则 $A$ 是两组标准正交基之间的过渡矩阵，故 $A$ 为正交矩阵（$A^TA = E_n$）。反之，若 $A^TA = E_n$，记 $A = (a_{ij})$，则

$$
(f(\varepsilon_i), f(\varepsilon_j)) = \left(\sum_{k=1}^{n} a_{ki}\varepsilon_k,\; \sum_{l=1}^{n} a_{lj}\varepsilon_l\right) = \sum_{k=1}^{n} a_{ki}a_{kj} = \delta_{ij},
$$

故 $f(\varepsilon_1), \dots, f(\varepsilon_n)$ 也是 $V$ 的标准正交基。$\square$

!!! remark math-env unnumbered "注（线性条件、群结构与特征值）"
    1. **线性条件不可或缺**：定理 15.4.5 的前提是 $f$ 先为线性变换。例如 $\mathbb{R}^2$ 中的平移 $A(x, y) = (x+1, y+1)$ 保持两点间距离 $|A(\alpha) - A(\beta)| = |\alpha - \beta|$ 不变，但 $A(0, 0) = (1, 1) \neq (0, 0)$，它不是线性变换，更不是正交变换。
    2. **逆与复合封闭**：因正交矩阵的逆和乘积仍是正交矩阵，正交变换的逆变换与两个正交变换的复合仍是正交变换。
    3. **行列式与分类**：正交矩阵满足 $|A|^2 = |A^TA| = 1$，故 $|A| = \pm 1$。行列式为 $1$ 的正交变换称为**第一类正交变换（旋转类）**，行列式为 $-1$ 的称为**第二类正交变换**。
    4. **特征值的模**：若 $\lambda$ 是正交变换 $f$ 的实特征值（对应非零特征向量 $\alpha$），则 $|\alpha| = |f(\alpha)| = |\lambda||\alpha|$，故 $|\lambda| = 1$，即实特征值只能为 $1$ 或 $-1$（在复数域上，正交矩阵的复特征值模也恒为 $1$）。

| 映射类型 | 定义域与值域 | 保持内积 | 单射 / 满射 | 有限维标准正交基下矩阵特征 |
| :--- | :--- | :--- | :--- | :--- |
| 正交映射 | 欧氏空间 $V \to W$ | 是 | 必单射，未必满射 | 列向量组标准正交（$A^TA = E_n$） |
| 欧氏空间同构 | 同维欧氏空间 $V \to W$ | 是 | 双射 | $n$ 阶正交矩阵 |
| 正交变换 | 同一欧氏空间 $V \to V$ | 是 | 双射（自同构） | $n$ 阶正交矩阵（$\det A = \pm 1$） |

---

## 5. 镜面反射

在全体正交变换中，最简单也最具结构性的一类是镜面反射。本节证明，任意正交变换都可以分解为有限个镜面反射的乘积。

### 5.1 镜面反射的定义与特征结构

!!! definition math-env numbered "定义 15.5.1（镜面反射）"
    设 $V$ 是欧氏空间，$\eta \in V$ 是一个单位向量（即 $|\eta| = 1$）。定义映射 $\mathcal{A}: V \to V$ 为

    $$
    \mathcal{A}\alpha = \alpha - 2(\eta, \alpha)\eta, \qquad \forall \alpha \in V,
    $$

    称 $\mathcal{A}$ 为 $V$ 中以 $\eta$ 为法向量的**镜面反射（mirror reflection）**（在矩阵计算中也称 **Householder 变换**）。

验证其基本性质：

1. **线性性**：对任意 $\alpha, \beta \in V$ 与 $k_1, k_2 \in \mathbb{R}$，$\mathcal{A}(k_1\alpha + k_2\beta) = k_1\alpha + k_2\beta - 2(\eta, k_1\alpha + k_2\beta)\eta = k_1\mathcal{A}\alpha + k_2\mathcal{A}\beta$。
2. **正交性**：利用 $(\eta, \eta) = 1$，对任意 $\alpha, \beta \in V$ 有

    $$
    \begin{aligned}
    (\mathcal{A}\alpha, \mathcal{A}\beta) &= (\alpha - 2(\eta, \alpha)\eta,\; \beta - 2(\eta, \beta)\eta) \\
    &= (\alpha, \beta) - 4(\eta, \alpha)(\eta, \beta) + 4(\eta, \alpha)(\eta, \beta)(\eta, \eta) = (\alpha, \beta),
    \end{aligned}
    $$

    故 $\mathcal{A}$ 是正交变换。
3. **对合性**：$\mathcal{A}^2\alpha = \mathcal{A}(\alpha - 2(\eta, \alpha)\eta) = \alpha - 2(\eta, \alpha)\eta - 2(\eta, \alpha)\eta + 4(\eta, \alpha)(\eta, \eta)\eta = \alpha$，即 $\mathcal{A}^2 = \operatorname{Id}_V$，从而 $\mathcal{A}^{-1} = \mathcal{A}$。
4. **标准正交基下的矩阵与几何意义**：将单位向量 $\eta$ 扩充为 $V$ 的一组标准正交基 $\eta, \varepsilon_2, \dots, \varepsilon_n$，则

    $$
    \mathcal{A}\eta = \eta - 2(\eta, \eta)\eta = -\eta, \qquad \mathcal{A}\varepsilon_i = \varepsilon_i - 2(\eta, \varepsilon_i)\eta = \varepsilon_i \quad (i = 2, \dots, n).
    $$

    于是 $\mathcal{A}$ 在这组基下的矩阵为

    $$
    A = \operatorname{diag}(-1, 1, \dots, 1).
    $$

    因为 $|A| = -1$，镜面反射总是第二类正交变换。在 $\mathbb{R}^3$ 中，若 $\eta, \varepsilon_2, \varepsilon_3$ 分别取为 $x, y, z$ 轴单位向量，则 $\mathcal{A}$ 恰是以 $yOz$ 平面为镜面的对称反射。

从矩阵 $A$ 可见，镜面反射的特征值为 $-1$（1 重）和 $1$（$n-1$ 重），对应特征子空间维数分别为 $1$ 和 $n-1$。反过来，这一谱特征也能完全刻画镜面反射。

!!! theorem math-env numbered "定理 15.5.1（镜面反射的特征刻画）"
    对 $n$ 维欧氏空间 $V$ 上的正交变换 $\mathcal{A}$，以下两个条件等价：

    1. $\mathcal{A}$ 以 $1$ 为特征值，且特征子空间 $V_1$ 的维数为 $n - 1$；
    2. $\mathcal{A}$ 是 $V$ 的一个镜面反射。

*证明*：(2) $\implies$ (1) 由上述讨论已证。

(1) $\implies$ (2)：取 $V_1$ 的一组标准正交基 $\varepsilon_2, \dots, \varepsilon_n$，将其扩充为 $V$ 的一组标准正交基 $\varepsilon_1, \varepsilon_2, \dots, \varepsilon_n$。由 $\mathcal{A}\varepsilon_i = \varepsilon_i$（$i = 2, \dots, n$），设 $\mathcal{A}\varepsilon_1 = k_1\varepsilon_1 + k_2\varepsilon_2 + \dots + k_n\varepsilon_n$，则 $\mathcal{A}$ 在该标准正交基下的矩阵为

$$
A = \begin{pmatrix}
k_1 & 0 & \cdots & 0 \\
k_2 & 1 & \cdots & 0 \\
\vdots & \vdots & \ddots & \vdots \\
k_n & 0 & \cdots & 1
\end{pmatrix}.
$$

因为 $A$ 是正交矩阵，第一列与其余各列正交且长度为 $1$，得 $k_2 = \dots = k_n = 0$ 且 $k_1^2 = 1$。又因 $\dim V_1 = n - 1$，不能有 $k_1 = 1$（否则 $\mathcal{A} = \operatorname{Id}_V$，$\dim V_1 = n$），故 $k_1 = -1$，即 $\mathcal{A}\varepsilon_1 = -\varepsilon_1$。

对任意 $\alpha = x_1\varepsilon_1 + x_2\varepsilon_2 + \dots + x_n\varepsilon_n \in V$，因 $x_1 = (\varepsilon_1, \alpha)$，有

$$
\mathcal{A}\alpha = -x_1\varepsilon_1 + x_2\varepsilon_2 + \dots + x_n\varepsilon_n = \alpha - 2x_1\varepsilon_1 = \alpha - 2(\varepsilon_1, \alpha)\varepsilon_1,
$$

故 $\mathcal{A}$ 是以单位向量 $\varepsilon_1$ 为法向量的镜面反射。$\square$

### 5.2 正交变换的镜面反射分解

!!! theorem math-env numbered "定理 15.5.2（镜面反射的传递性与正交变换的反射分解）"
    设 $V$ 是 $n$ 维欧氏空间，则：

    1. 对 $V$ 中任意两个不同的单位向量 $\alpha, \beta$，存在一个镜面反射 $\mathcal{A}$ 使 $\mathcal{A}\alpha = \beta$；
    2. $V$ 中任一正交变换都可以表示为有限个镜面反射的乘积。

*证明*：(1) 欲求单位向量 $\eta \in V$ 使镜面反射 $\mathcal{A}\gamma = \gamma - 2(\eta, \gamma)\eta$ 满足 $\mathcal{A}\alpha = \beta$，即 $\alpha - \beta = 2(\eta, \alpha)\eta$。因 $\alpha \neq \beta$，必有 $(\eta, \alpha) \neq 0$，于是

$$
\eta = \frac{\alpha - \beta}{2(\eta, \alpha)}.
$$

两边与 $\alpha$ 作内积，利用 $|\alpha| = 1$ 得

$$
(\eta, \alpha) = \frac{1}{2(\eta, \alpha)}\bigl((\alpha, \alpha) - (\alpha, \beta)\bigr) = \frac{1 - (\alpha, \beta)}{2(\eta, \alpha)},
$$

从而 $(\eta, \alpha) = \pm \sqrt{\frac{1}{2}\bigl(1 - (\alpha, \beta)\bigr)}$。代回得

$$
\eta = \pm \frac{\alpha - \beta}{\sqrt{2\bigl(1 - (\alpha, \beta)\bigr)}} = \pm \frac{\alpha - \beta}{|\alpha - \beta|}.
$$

直接验证：因为 $|\alpha - \beta|^2 = |\alpha|^2 + |\beta|^2 - 2(\alpha, \beta) = 2(1 - (\alpha, \beta)) > 0$，无论取正号还是负号，均有 $|\eta| = 1$ 且

$$
\mathcal{A}\alpha = \alpha - 2\cdot\frac{(\alpha - \beta, \alpha)}{|\alpha - \beta|^2}(\alpha - \beta) = \alpha - 2\cdot\frac{1 - (\alpha, \beta)}{2(1 - (\alpha, \beta))}(\alpha - \beta) = \beta.
$$

(2) 设 $\mathcal{A}$ 是 $V$ 的正交变换，$\varepsilon_1, \dots, \varepsilon_n$ 是 $V$ 的一组标准正交基，令 $\eta_i = \mathcal{A}\varepsilon_i$（$i = 1, \dots, n$），则 $\eta_1, \dots, \eta_n$ 也是标准正交基。

若对所有 $i$ 均有 $\varepsilon_i = \eta_i$（即 $\mathcal{A} = \operatorname{Id}_V$），取以 $\varepsilon_1$ 为法向量的镜面反射 $\mathcal{A}_1$，就有 $\mathcal{A} = \mathcal{A}_1 \mathcal{A}_1$。

下面假设 $\varepsilon_1, \dots, \varepsilon_n$ 与 $\eta_1, \dots, \eta_n$ 不完全相同，对维数 $n$ 作数学归纳。

- 当 $n = 1$ 时，$\varepsilon_1 \neq \eta_1$（必有 $\eta_1 = -\varepsilon_1$），由 (1) 存在镜面反射 $\mathcal{A}_1$ 使 $\mathcal{A}_1(\varepsilon_1) = \eta_1$，在一维空间中即有 $\mathcal{A} = \mathcal{A}_1$。
- 假设结论对维数小于 $n$ 的欧氏空间成立。在 $n$ 维空间 $V$ 中，调整基的次序不妨设 $\varepsilon_1 \neq \eta_1$。由 (1)，存在镜面反射 $\mathcal{A}_1$ 使 $\mathcal{A}_1(\varepsilon_1) = \eta_1$。记 $\varepsilon'_i = \mathcal{A}_1(\varepsilon_i)$（$i = 2, \dots, n$），则 $\eta_1, \varepsilon'_2, \dots, \varepsilon'_n$ 是 $V$ 的标准正交基。

定义正交变换 $\mathcal{B}_1: V \to V$ 满足

$$
\mathcal{B}_1(\eta_1) = \eta_1, \qquad \mathcal{B}_1(\varepsilon'_i) = \eta_i \quad (i = 2, \dots, n),
$$

则对所有 $i = 1, \dots, n$ 均有 $(\mathcal{B}_1\mathcal{A}_1)(\varepsilon_i) = \eta_i = \mathcal{A}(\varepsilon_i)$，故 $\mathcal{A} = \mathcal{B}_1\mathcal{A}_1$。

记 $V_1 = L(\varepsilon'_2, \dots, \varepsilon'_n) = L(\eta_2, \dots, \eta_n) = L(\eta_1)^\perp$，则 $V = L(\eta_1) \oplus V_1$ 且 $\dim V_1 = n - 1$，而限制映射 $\mathcal{B}_1|_{V_1}: V_1 \to V_1$ 是 $V_1$ 上的正交变换。由归纳假设（或当 $\mathcal{B}_1|_{V_1} = \operatorname{Id}_{V_1}$ 时写成两个相同反射之积），可写

$$
\mathcal{B}_1|_{V_1} = \mathcal{C}_s \mathcal{C}_{s-1} \cdots \mathcal{C}_2,
$$

其中每个 $\mathcal{C}_j$ 是 $V_1$ 上的镜面反射。将每个 $\mathcal{C}_j$ 扩张为 $V$ 上的变换 $\mathcal{A}_j$：对任意 $\alpha = k\eta_1 + \beta \in L(\eta_1) \oplus V_1$，令 $\mathcal{A}_j(\alpha) = k\eta_1 + \mathcal{C}_j(\beta)$。因 $\mathcal{C}_j$ 在 $V_1$ 中的法向量与 $\eta_1$ 正交，直接检验可知 $\mathcal{A}_j$ 是 $V$ 上以同一法向量定义的镜面反射，且 $\mathcal{B}_1 = \mathcal{A}_s \mathcal{A}_{s-1} \cdots \mathcal{A}_2$。最终得到

$$
\mathcal{A} = \mathcal{A}_s \mathcal{A}_{s-1} \cdots \mathcal{A}_2 \mathcal{A}_1. \quad \square
$$

!!! remark math-env unnumbered "注（Cartan–Dieudonné 定理的反射个数上界）"
    上述归纳证明中，每一步至多引入 1 个镜面反射，在最后一步若剩 $\mathcal{B}_1|_{V_1} = \operatorname{Id}_{V_1}$ 可直接省去（当 $\mathcal{A} \neq \operatorname{Id}_V$ 时）；若 $n \geqslant 2$ 且 $\mathcal{A} = \operatorname{Id}_V$ 则用 2 个相同反射即可。因此，在 $n$ 维（$n \geqslant 2$）欧氏空间中，任意正交变换都可以表示为**不超过 $n$ 个**镜面反射的乘积，这就是著名的 **Cartan–Dieudonné 定理**。

!!! example math-env numbered "例 15.5.1（将二维旋转分解为两个镜面反射之积）"
    设 $\mathbb{R}^2$ 上的正交变换 $\mathcal{A}$ 在自然基下的矩阵为

    $$
    R(\theta) = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}.
    $$

    试将 $R(\theta)$ 表示为两个镜面反射矩阵的乘积。

    *解*：取第一个单位法向量 $\eta_1 = (0, 1)^T$（对应关于 $x$ 轴的反射），其反射矩阵为

    $$
    H_1 = E_2 - 2\eta_1\eta_1^T = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}.
    $$

    再取第二个单位法向量 $\eta_2 = \left(-\sin\frac{\theta}{2},\; \cos\frac{\theta}{2}\right)^T$（对应关于与 $x$ 轴夹角为 $\frac{\theta}{2}$ 的直线的反射），其反射矩阵为

    $$
    H_2 = E_2 - 2\eta_2\eta_2^T = \begin{pmatrix}
    1 - 2\sin^2\frac{\theta}{2} & 2\sin\frac{\theta}{2}\cos\frac{\theta}{2} \\
    2\sin\frac{\theta}{2}\cos\frac{\theta}{2} & 1 - 2\cos^2\frac{\theta}{2}
    \end{pmatrix} = \begin{pmatrix}
    \cos\theta & \sin\theta \\
    \sin\theta & -\cos\theta
    \end{pmatrix}.
    $$

    直接相乘验证：

    $$
    H_2 H_1 = \begin{pmatrix}
    \cos\theta & \sin\theta \\
    \sin\theta & -\cos\theta
    \end{pmatrix} \begin{pmatrix}
    1 & 0 \\
    0 & -1
    \end{pmatrix} = \begin{pmatrix}
    \cos\theta & -\sin\theta \\
    \sin\theta & \cos\theta
    \end{pmatrix} = R(\theta).
    $$

    从几何上看，平面上依次关于两条夹角为 $\frac{\theta}{2}$ 的过原点直线作镜面反射，合成结果恰是绕原点逆时针旋转角度 $\theta$。

---

## 6. 旋转简介

镜面反射属于第二类正交变换（行列式为 $-1$）；本节介绍最基本的第一类正交变换：旋转，并给出与反射分解平行的旋转/反射分解定理。

### 6.1 旋转的定义与基本性质

!!! definition math-env numbered "定义 15.6.1（欧氏空间中的旋转）"
    设 $V$ 是有限维欧氏空间，$V$ 上的线性变换 $T$ 称为关于子空间 $W$（$\dim W \leqslant 2$）的**旋转（rotation）**，若满足以下两者之一：

    1. $T = \operatorname{Id}_V$；
    2. $\dim W = 2$，存在 $W$ 的一组标准正交基 $\{\alpha_1, \alpha_2\}$ 与实数 $\theta \in \mathbb{R}$，使得

        $$
        T(\alpha_1, \alpha_2) = (\alpha_1, \alpha_2) \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix},
        $$

        并且 $T|_{W^\perp} = \operatorname{Id}_{W^\perp}$。这里正交补 $W^\perp$ 称为 $T$ 的**旋转轴（axis of rotation）**。

!!! proposition math-env numbered "命题 15.6.1（旋转是第一类正交变换）"
    欧氏空间 $V$ 上的任意旋转 $T$ 都是正交变换，且 $\det T = 1$。

*证明*：当 $T = \operatorname{Id}_V$ 时结论显然。在情形 (2) 中，将 $W$ 的标准正交基 $\{\alpha_1, \alpha_2\}$ 扩充为 $V$ 的标准正交基 $\{\alpha_1, \alpha_2, \alpha_3, \dots, \alpha_n\}$，则 $W^\perp = L(\alpha_3, \dots, \alpha_n)$，且 $T$ 在该基下的矩阵为分块对角阵

$$
A = \begin{pmatrix}
\cos\theta & -\sin\theta & & & \\
\sin\theta & \cos\theta & & & \\
& & 1 & & \\
& & & \ddots & \\
& & & & 1
\end{pmatrix}.
$$

直接验证知 $A^TA = E_n$ 且 $\det A = \cos^2\theta + \sin^2\theta = 1$。由定理 15.4.5，$T$ 是第一类正交变换。$\square$

在低维欧氏空间中，这一抽象定义与直观几何完全吻合：

- **二维空间 $\mathbb{R}^2$**：$W = \mathbb{R}^2$，$W^\perp = \{\theta\}$，旋转就是平面上绕原点的刚体旋转，所有第一类正交变换都是旋转。
- **三维空间 $\mathbb{R}^3$**：$\dim W = 2$，$\dim W^\perp = 1$，旋转轴 $W^\perp$ 是一条过原点的直线，$T$ 是空间中绕该直线轴的刚体旋转。在三维空间中，任何行列式为 $1$ 的正交变换都必有实特征值 $1$（因特征多项式为实系数三次多项式且特征值之积为 $1$），从而必是绕某条过原点直线的旋转（这正是经典的 **Euler 旋转定理**）。

### 6.2 旋转与反射的分解定理

由命题 15.6.1 与定理 15.5.2(2) 立即得到：

!!! corollary math-env numbered "推论 15.6.2（旋转的反射分解）"
    有限维欧氏空间 $V$ 上的任一旋转 $T$ 都可以表示为有限个镜面反射的乘积：$T = T_s T_{s-1} \cdots T_1$，其中每个 $T_i$ 均为镜面反射。

与定理 15.5.2(2) 相对偶，正交变换也可以主要用旋转来分解：

!!! theorem math-env numbered "定理 15.6.3（正交变换的旋转/反射分解）"
    有限维欧氏空间 $V$ 上的任一正交变换 $T$ 都有分解

    $$
    T = T_s T_{s-1} \cdots T_1,
    $$

    其中 $T_1, \dots, T_{s-1}$ 均为 $V$ 上的旋转，$T_s$ 是旋转或镜面反射。

*证明思路*：由定理 15.5.2(2)，先将 $T$ 写成有限个镜面反射之积 $T = H_m H_{m-1} \cdots H_1$。关键在于验证**任意两个镜面反射之积必是一个旋转**：设 $H_a, H_b$ 分别是法向量为单位向量 $\eta_a, \eta_b$ 的镜面反射，取 $W = L(\eta_a, \eta_b)$，则 $\dim W \leqslant 2$。对任意 $\gamma \in W^\perp$，均有 $(\eta_a, \gamma) = (\eta_b, \gamma) = 0$，故 $H_a(\gamma) = H_b(\gamma) = \gamma$，从而 $(H_b H_a)|_{W^\perp} = \operatorname{Id}_{W^\perp}$。

- 若 $\dim W = 1$（即 $\eta_b = \pm \eta_a$），则 $H_b = H_a$，故 $H_b H_a = \operatorname{Id}_V$，是平凡旋转；
- 若 $\dim W = 2$，则在 $W$ 上 $(H_b H_a)|_W$ 是二维正交变换且行列式为 $(-1)(-1) = 1$，因此必为 $W$ 上的二维旋转，故 $H_b H_a$ 是关于 $W$ 的旋转。

将 $H_m H_{m-1} \cdots H_1$ 从右往左两两配对：若 $m$ 为偶数，所有配对乘积均为旋转，此时 $T_s$ 是旋转（对应 $\det T = 1$）；若 $m$ 为奇数，前 $m-1$ 个反射两两合并为旋转，最后剩下一个反射 $T_s = H_m$（对应 $\det T = -1$）。$\square$

!!! example math-env numbered "例 15.6.1（三维空间中两个反射的乘积为绕交线的旋转）"
    在 $\mathbb{R}^3$ 中，设 $H_1$ 是以 $\eta_1 = (0, 1, 0)^T$ 为法向量的镜面反射，$H_2$ 是以 $\eta_2 = \left(-\frac{1}{2}, \frac{\sqrt{3}}{2}, 0\right)^T$ 为法向量的镜面反射。求 $T = H_2 H_1$ 的旋转轴与旋转角。

    *解*：两法向量张成的子空间 $W = L(\eta_1, \eta_2)$ 是 $xOy$ 平面，其正交补 $W^\perp = L((0, 0, 1)^T)$ 即 $z$ 轴。在自然基下：

    $$
    H_1 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 1 \end{pmatrix}, \qquad
    H_2 = E_3 - 2\eta_2\eta_2^T = \begin{pmatrix}
    \frac{1}{2} & \frac{\sqrt{3}}{2} & 0 \\
    \frac{\sqrt{3}}{2} & -\frac{1}{2} & 0 \\
    0 & 0 & 1
    \end{pmatrix}.
    $$

    相乘得

    $$
    T = H_2 H_1 = \begin{pmatrix}
    \frac{1}{2} & -\frac{\sqrt{3}}{2} & 0 \\
    \frac{\sqrt{3}}{2} & \frac{1}{2} & 0 \\
    0 & 0 & 1
    \end{pmatrix} = \begin{pmatrix}
    \cos\frac{\pi}{3} & -\sin\frac{\pi}{3} & 0 \\
    \sin\frac{\pi}{3} & \cos\frac{\pi}{3} & 0 \\
    0 & 0 & 1
    \end{pmatrix}.
    $$

    可见 $T$ 是以 $z$ 轴为旋转轴、旋转角为 $\frac{\pi}{3}$ 的三维旋转（注意 $\eta_1$ 与 $\eta_2$ 的夹角为 $\frac{\pi}{6}$，旋转角恰为两法向量夹角的 2 倍）。

---

## 参考资料

1. 盛为民、李方主编：《高等代数与解析几何》（下册），科学出版社，2024 年第 1 版，第 5 章（第 5.1 节至第 5.6 节，第 113–138 页）。
