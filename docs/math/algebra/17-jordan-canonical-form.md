---
title: Jordan 标准形理论
up: 16-isometries-and-geometric-transformations.md
tags:
  - 高等代数
  - Jordan标准形
  - 最小多项式
  - λ-矩阵
---

# 第17章：Jordan 标准形理论

> 在[第8章](08-eigenvalues-and-eigenvectors.md)中，我们知道并非每个复方阵都能相似对角化。本章从不变子空间与根子空间分解出发，先用几何与线性变换的方法证明任意复方阵都相似于一个接近对角阵的 Jordan 标准形并导出 Jordan–Chevalley 分解，再借助最小多项式与 $\lambda$-矩阵的 Smith 标准形理论，建立数字矩阵相似的完整不变量体系，最终证明 Jordan 标准形的唯一性并给出具体计算方法。

!!! note math-env unnumbered "记号约定"
    若没有特别说明，本章采用以下记号：

    - $\mathbb{F}$ 表示数域（常见为 $\mathbb{R}$ 或 $\mathbb{C}$），$V, W$ 表示数域 $\mathbb{F}$ 上的有限维线性空间，$\theta$ 表示零向量。
    - 线性变换用花体大写字母 $\mathcal{A}, \mathcal{B}$ 表示，$\mathcal{O}$ 表示零变换，$\operatorname{id}$ 表示恒等变换（需要强调所在空间时写作 $\operatorname{id}_V$）。
    - $E$ 或 $E_n$ 表示 $n$ 阶单位矩阵，$O$ 表示零矩阵；$\mathbb{F}[\lambda]^{m \times n}$ 表示数域 $\mathbb{F}$ 上全体 $m \times n$ 的 $\lambda$-矩阵构成的集合。
    - 矩阵 $A$ 的特征多项式记作 $f_A(x) = \det(xE - A)$，最小多项式记作 $g_A(x)$（文献中也常记作 $m_A(\lambda)$）。
    - 遵循教材约定，本章默认使用**下三角 Jordan 块** $J(\lambda, t)$，即主对角元为 $\lambda$、下副对角元为 $1$ 的 $t$ 阶方阵。将对应基向量反序排列即可得到上三角 Jordan 块，两者彼此相似。

---

## 1. 不变子空间

在线性空间 $V$ 上化简线性变换 $\mathcal{A}$ 的矩阵，等价于为 $V$ 寻找一组使 $\mathcal{A}$ 的作用尽可能解耦的基。如果 $V$ 中存在一个子空间在 $\mathcal{A}$ 作用下封闭，就能把 $\mathcal{A}$ 的研究局部化到该子空间上。

### 1.1 不变子空间与限制变换

!!! definition math-env numbered "定义 17.1.1（不变子空间）"
    设 $\mathcal{A}$ 是数域 $\mathbb{F}$ 上线性空间 $V$ 的线性变换，$W$ 是 $V$ 的子空间。如果对任意 $\xi \in W$ 都有 $\mathcal{A}(\xi) \in W$，即 $\mathcal{A}(W) \subseteq W$，则称 $W$ 是 $\mathcal{A}$ 的**不变子空间（invariant subspace）**，简称 **$\mathcal{A}$-子空间**，或称 $W$ 具有 $\mathcal{A}$-不变性。

不变性是子空间相对于给定线性变换的性质。下面列举几类最常见的不变子空间。

!!! example math-env numbered "例 17.1.1（常见不变子空间）"
    1. **平凡不变子空间**：全空间 $V$ 与零子空间 $\{\theta\}$ 对 $V$ 上任意线性变换 $\mathcal{A}$ 都是不变的，称为 $\mathcal{A}$ 的平凡不变子空间。
    2. **核空间与像空间**：对任意线性变换 $\mathcal{A}$，$\ker \mathcal{A}$ 与 $\operatorname{Im} \mathcal{A}$ 都是 $\mathcal{A}$-子空间，因为

        $$
        \mathcal{A}(\ker \mathcal{A}) = \{\theta\} \subseteq \ker \mathcal{A}, \qquad \mathcal{A}(\operatorname{Im} \mathcal{A}) \subseteq \mathcal{A}(V) = \operatorname{Im} \mathcal{A}.
        $$

    3. **可交换变换的核与像**：若 $\mathcal{A}\mathcal{B} = \mathcal{B}\mathcal{A}$，则 $\ker \mathcal{B}$ 和 $\operatorname{Im} \mathcal{B}$ 都是 $\mathcal{A}$-子空间。事实上，

        $$
        \mathcal{B}(\mathcal{A}(\ker \mathcal{B})) = \mathcal{A}(\mathcal{B}(\ker \mathcal{B})) = \{\theta\} \implies \mathcal{A}(\ker \mathcal{B}) \subseteq \ker \mathcal{B},
        $$

        $$
        \mathcal{A}(\operatorname{Im} \mathcal{B}) = \mathcal{A}(\mathcal{B}(V)) = \mathcal{B}(\mathcal{A}(V)) \subseteq \mathcal{B}(V) = \operatorname{Im} \mathcal{B}.
        $$

        特别地，对任意多项式 $f(x) \in \mathbb{F}[x]$，由于 $\mathcal{A} f(\mathcal{A}) = f(\mathcal{A})\mathcal{A}$，$\ker f(\mathcal{A})$ 和 $\operatorname{Im} f(\mathcal{A})$ 均为 $\mathcal{A}$-子空间。
    4. **数乘变换**：任意子空间对数乘变换 $k\,\operatorname{id}$ 都是不变的。

反过来，若 $V_1$ 是有限维空间 $V$ 的任意非零真子空间，总能找到线性变换使 $V_1$ 不再不变：取补子空间 $V_2$ 使 $V = V_1 \oplus V_2$，分别取非零线性映射 $f \in \operatorname{Hom}_{\mathbb{F}}(V_1, V_2)$ 与 $g \in \operatorname{Hom}_{\mathbb{F}}(V_2, V_1)$，定义 $\psi(v_1 + v_2) = f(v_1) + g(v_2)$，则 $\psi(V_1) = f(V_1) \subseteq V_2$ 且非零，故 $\psi(V_1) \not\subseteq V_1$。

当 $W$ 是 $\mathcal{A}$-子空间时，可将 $\mathcal{A}$ 的定义域收缩到 $W$ 上，得到 $W$ 上的线性变换 $\mathcal{A}|_W: W \to W$，$\omega \mapsto \mathcal{A}(\omega)$，称为 $\mathcal{A}$ 在 $W$ 上的**限制变换（restriction operator）**。例如，若 $\lambda_0$ 是 $\mathcal{A}$ 的特征值、$V_{\lambda_0}$ 是对应的特征子空间，则 $V_{\lambda_0}$ 是 $\mathcal{A}$-子空间，且限制变换 $\mathcal{A}|_{V_{\lambda_0}} = \lambda_0 \operatorname{id}_{V_{\lambda_0}}$ 是数乘变换；在 $\ker \mathcal{A}$ 上，$\mathcal{A}|_{\ker \mathcal{A}} = \mathcal{O}$。

!!! proposition math-env numbered "命题 17.1.1（特征向量与一维不变子空间）"
    设 $\mathcal{A}$ 是数域 $\mathbb{F}$ 上线性空间 $V$ 的线性变换，非零向量 $\xi \in V$ 是 $\mathcal{A}$ 的特征向量，当且仅当由 $\xi$ 生成的一维子空间 $L(\xi)$ 是 $\mathcal{A}$-不变的。

*证明*：若 $\mathcal{A}(\xi) = \lambda_0 \xi$，则对任意 $\alpha = \lambda \xi \in L(\xi)$ 有 $\mathcal{A}(\alpha) = \lambda \lambda_0 \xi \in L(\xi)$，故 $L(\xi)$ 为 $\mathcal{A}$-子空间。反之，若 $L(\xi)$ 是 $\mathcal{A}$-不变的，由 $\xi \in L(\xi)$ 得 $\mathcal{A}(\xi) \in L(\xi)$，从而存在 $\lambda_0 \in \mathbb{F}$ 使 $\mathcal{A}(\xi) = \lambda_0 \xi$，即 $\xi$ 是特征向量。$\square$

!!! proposition math-env numbered "命题 17.1.2（不变子空间的和与交）"
    设 $\{W_\lambda\}_{\lambda \in \Lambda}$ 是 $V$ 的一族 $\mathcal{A}$-子空间，则它们的和 $\sum_{\lambda \in \Lambda} W_\lambda$ 与交 $\bigcap_{\lambda \in \Lambda} W_\lambda$ 仍是 $\mathcal{A}$-子空间。

*证明*：由线性性，

$$
\mathcal{A}\left(\sum_{\lambda \in \Lambda} W_\lambda\right) = \sum_{\lambda \in \Lambda} \mathcal{A}(W_\lambda) \subseteq \sum_{\lambda \in \Lambda} W_\lambda, \qquad \mathcal{A}\left(\bigcap_{\lambda \in \Lambda} W_\lambda\right) \subseteq \bigcap_{\lambda \in \Lambda} \mathcal{A}(W_\lambda) \subseteq \bigcap_{\lambda \in \Lambda} W_\lambda. \qquad \square
$$

!!! proposition math-env numbered "命题 17.1.3（生成元判别法）"
    设 $W = L(\alpha_1, \alpha_2, \dots, \alpha_s)$ 是 $V$ 的子空间，则 $W$ 是 $\mathcal{A}$-不变的当且仅当对所有 $i = 1, 2, \dots, s$ 均有 $\mathcal{A}(\alpha_i) \in W$。

### 1.2 不变子空间与矩阵的分块化简

不变子空间直接决定了线性变换在适当基下的矩阵分块结构。

!!! theorem math-env numbered "定理 17.1.4（准上三角化定理）"
    设 $\mathcal{A}$ 是数域 $\mathbb{F}$ 上 $n$ 维线性空间 $V$ 的线性变换，$W$ 是 $V$ 的 $k$ 维子空间。那么 $W$ 是 $\mathcal{A}$-不变的，当且仅当存在 $V$ 的一组基 $\varepsilon_1, \dots, \varepsilon_k, \varepsilon_{k+1}, \dots, \varepsilon_n$，使得 $\varepsilon_1, \dots, \varepsilon_k$ 是 $W$ 的基，并且 $\mathcal{A}$ 在这组基下的矩阵具有分块准上三角形式

    $$
    A = \begin{pmatrix} A_1 & A_3 \\ O & A_2 \end{pmatrix},
    $$

    其中 $A_1$ 是 $k \times k$ 矩阵（恰为限制变换 $\mathcal{A}|_W$ 在基 $\varepsilon_1, \dots, \varepsilon_k$ 下的矩阵），$A_2$ 是 $(n - k) \times (n - k)$ 矩阵。

*证明*：若 $W$ 是 $\mathcal{A}$-不变的，取 $W$ 的一组基 $\varepsilon_1, \dots, \varepsilon_k$ 并扩充为 $V$ 的基 $\varepsilon_1, \dots, \varepsilon_k, \varepsilon_{k+1}, \dots, \varepsilon_n$。因 $\mathcal{A}(\varepsilon_j) \in W$（$1 \leqslant j \leqslant k$），它们在 $\varepsilon_{k+1}, \dots, \varepsilon_n$ 上的坐标全为零，故矩阵左下角为 $(n-k)\times k$ 零块 $O$。反之，若 $\mathcal{A}$ 在该基下的矩阵如上所示，则 $\mathcal{A}(\varepsilon_1, \dots, \varepsilon_k) = (\varepsilon_1, \dots, \varepsilon_k)A_1$，即每个基向量 $\varepsilon_j$（$j \leqslant k$）的像仍在 $W$ 中，由命题 17.1.3 知 $W$ 是 $\mathcal{A}$-不变的。$\square$

如果整个空间 $V$ 可以分解为若干个不变子空间的直和，矩阵就可以进一步化为分块对角阵。

!!! theorem math-env numbered "定理 17.1.5（准对角化定理）"
    设 $\mathcal{A}$ 是数域 $\mathbb{F}$ 上 $n$ 维线性空间 $V$ 的线性变换。则存在 $n_i$ 维 $\mathcal{A}$-子空间 $W_i$（$i = 1, 2, \dots, s$）使得

    $$
    V = W_1 \oplus W_2 \oplus \dots \oplus W_s
    $$

    当且仅当存在 $V$ 的一组基，使 $\mathcal{A}$ 在该基下的矩阵为分块准对角阵

    $$
    A = \operatorname{diag}(A_1, A_2, \dots, A_s) = \begin{pmatrix} A_1 & & & \\ & A_2 & & \\ & & \ddots & \\ & & & A_s \end{pmatrix},
    $$

    其中 $A_i$ 是 $n_i \times n_i$ 方阵（恰为 $\mathcal{A}|_{W_i}$ 的矩阵），且 $n_1 + n_2 + \dots + n_s = \dim V$。

*证明*：若 $V = \bigoplus_{i=1}^s W_i$ 且各 $W_i$ 为 $\mathcal{A}$-子空间，将各 $W_i$ 的基 $\varepsilon_{i1}, \dots, \varepsilon_{i n_i}$ 依次拼成 $V$ 的基。因为 $\mathcal{A}(\varepsilon_{ij}) \in W_i$，仅需用 $W_i$ 自身的基线性表出，故 $\mathcal{A}$ 的矩阵为 $\operatorname{diag}(A_1, \dots, A_s)$。反之，若 $\mathcal{A}$ 在基 $\{\varepsilon_{11}, \dots, \varepsilon_{1 n_1}, \dots, \varepsilon_{s1}, \dots, \varepsilon_{s n_s}\}$ 下的矩阵为 $\operatorname{diag}(A_1, \dots, A_s)$，令 $W_i = L(\varepsilon_{i1}, \dots, \varepsilon_{i n_i})$，则 $V = \bigoplus_{i=1}^s W_i$ 且每个 $W_i$ 都是 $\mathcal{A}$-不变的。$\square$

### 1.3 根子空间与准素分解

为了将定理 17.1.5 落到实处，我们需要把线性空间自然地拆成一组不变子空间的直和。特征子空间 $V_\lambda = \ker(\mathcal{A} - \lambda \operatorname{id})$ 往往不够大，无法拼出整个空间 $V$。若 $\lambda$ 是特征多项式 $f(x)$ 的 $r$ 重根，将幂次提高到 $r$ 就得到根子空间。

!!! definition math-env numbered "定义 17.1.2（根子空间）"
    设 $\lambda$ 是线性变换 $\mathcal{A}$ 的特征值，且在 $\mathcal{A}$ 的特征多项式中的重数为 $r$，定义

    $$
    V^{\lambda} = \{\xi \in V \mid (\mathcal{A} - \lambda \operatorname{id})^r(\xi) = \theta\} = \ker(\mathcal{A} - \lambda \operatorname{id})^r,
    $$

    称 $V^{\lambda}$ 为 $\mathcal{A}$ 属于特征值 $\lambda$ 的**根子空间（root subspace）**，也称**广义特征子空间（generalized eigenspace）**。

显然有 $V_\lambda \subseteq V^{\lambda}$，当 $r = 1$ 时 $V_\lambda = V^{\lambda}$。由例 17.1.1 知，因为 $(\mathcal{A} - \lambda \operatorname{id})^r$ 与 $\mathcal{A}$ 可交换，$V^{\lambda}$ 必然是 $\mathcal{A}$-子空间。

!!! theorem math-env numbered "定理 17.1.6（根子空间分解定理 / 准素分解定理）"
    设 $\mathcal{A}$ 是数域 $\mathbb{F}$ 上 $n$ 维线性空间 $V$ 的线性变换，其特征多项式 $f(\lambda)$ 在 $\mathbb{F}$ 上可分解为一次因式的乘积：

    $$
    f(\lambda) = (\lambda - \lambda_1)^{r_1} (\lambda - \lambda_2)^{r_2} \cdots (\lambda - \lambda_s)^{r_s},
    $$

    其中 $\lambda_1, \lambda_2, \dots, \lambda_s$ 互不相同。记 $f_i(x) = \dfrac{f(x)}{(x - \lambda_i)^{r_i}}$，则：

    1. $V^{\lambda_i} = \operatorname{Im} f_i(\mathcal{A}) = f_i(\mathcal{A})(V)$（$i = 1, 2, \dots, s$）；
    2. $V = V^{\lambda_1} \oplus V^{\lambda_2} \oplus \dots \oplus V^{\lambda_s}$。

*证明*：

1. 由 $f(x) = (x - \lambda_i)^{r_i} f_i(x)$ 及 Cayley–Hamilton 定理，有 $(\mathcal{A} - \lambda_i \operatorname{id})^{r_i} f_i(\mathcal{A}) = f(\mathcal{A}) = \mathcal{O}$，于是 $f_i(\mathcal{A})(V) \subseteq \ker(\mathcal{A} - \lambda_i \operatorname{id})^{r_i} = V^{\lambda_i}$。另一方面，因为 $(x - \lambda_i)^{r_i}$ 与 $f_i(x)$ 互素，由[第11章](11-univariate-polynomials.md)的 Bézout 等式存在 $u(x), v(x) \in \mathbb{F}[x]$ 使

    $$
    u(x)(x - \lambda_i)^{r_i} + v(x) f_i(x) = 1.
    $$

    代入 $\mathcal{A}$ 并作用于 $V^{\lambda_i}$，由于 $(\mathcal{A} - \lambda_i \operatorname{id})^{r_i}(V^{\lambda_i}) = \{\theta\}$，得

    $$
    V^{\lambda_i} = v(\mathcal{A}) f_i(\mathcal{A})(V^{\lambda_i}) = f_i(\mathcal{A}) v(\mathcal{A})(V^{\lambda_i}) \subseteq f_i(\mathcal{A})(V).
    $$

    故 $V^{\lambda_i} = \operatorname{Im} f_i(\mathcal{A})$。

2. 先证和式覆盖全空间。因为 $(f_1(x), f_2(x), \dots, f_s(x)) = 1$，存在 $u_1(x), \dots, u_s(x) \in \mathbb{F}[x]$ 使 $\sum_{i=1}^s u_i(x) f_i(x) = 1$，代入 $\mathcal{A}$ 得 $\sum_{i=1}^s u_i(\mathcal{A}) f_i(\mathcal{A}) = \operatorname{id}$。从而

    $$
    V = \sum_{i=1}^s f_i(\mathcal{A})[u_i(\mathcal{A})(V)] \subseteq \sum_{i=1}^s f_i(\mathcal{A})(V) = V^{\lambda_1} + V^{\lambda_2} + \dots + V^{\lambda_s} \subseteq V,
    $$

    即 $V = \sum_{i=1}^s V^{\lambda_i}$。再证直和性：设 $\beta_i \in V^{\lambda_i}$ 满足 $\beta_1 + \beta_2 + \dots + \beta_s = \theta$。当 $j \neq i$ 时 $(x - \lambda_j)^{r_j} \mid f_i(x)$，故 $f_i(\mathcal{A})(\beta_j) = \theta$。用 $f_i(\mathcal{A})$ 作用在 $\sum_{j=1}^s \beta_j = \theta$ 两端得 $f_i(\mathcal{A})(\beta_i) = \theta$。再利用前面 $u(x)(x - \lambda_i)^{r_i} + v(x) f_i(x) = 1$，有

    $$
    \beta_i = u(\mathcal{A})(\mathcal{A} - \lambda_i \operatorname{id})^{r_i}(\beta_i) + v(\mathcal{A}) f_i(\mathcal{A})(\beta_i) = \theta + \theta = \theta.
    $$

    因此和式为直和，$V = \bigoplus_{i=1}^s V^{\lambda_i}$。$\square$

当 $\mathbb{F} = \mathbb{C}$ 时，代数基本定理保证任何线性变换的特征多项式都能完全分解为一次因式之积，因此定理 17.1.6 对复线性空间上的所有线性变换无条件成立。

---

## 2. Jordan 标准形的存在性和 Jordan–Chevalley 分解

经过根子空间分解后，线性变换 $\mathcal{A}$ 在每个根子空间 $V^{\lambda_i}$ 上的限制满足 $(\mathcal{A}|_{V^{\lambda_i}} - \lambda_i \operatorname{id})^{r_i} = \mathcal{O}$，也就是说，减去一个数乘变换 $\lambda_i \operatorname{id}$ 后，剩下的是一个幂零变换。因此，化简一般复线性变换的问题归结为化简幂零线性变换。

### 2.1 Jordan 块、Jordan 形矩阵与幂零线性变换

!!! definition math-env numbered "定义 17.2.1（Jordan 块与 Jordan 形矩阵）"
    称如下 $t \times t$ 矩阵为以 $\lambda$ 为对角元的 $t$ 阶 **Jordan 块（Jordan block）**：

    $$
    J(\lambda, t) = \begin{pmatrix}
    \lambda & & & & \\
    1 & \lambda & & & \\
    & 1 & \lambda & & \\
    & & \ddots & \ddots & \\
    & & & 1 & \lambda
    \end{pmatrix}_{t \times t}
    $$

    （未标出的位置全为 $0$）。由若干个 Jordan 块沿主对角线拼成的分块准对角矩阵

    $$
    J = \operatorname{diag}\bigl(J(\lambda_1, k_1), J(\lambda_2, k_2), \dots, J(\lambda_s, k_s)\bigr)
    $$

    称为 **Jordan 形矩阵（Jordan matrix）**，其中不同 Jordan 块的 $\lambda_i$ 允许相同。

!!! remark math-env unnumbered "注"
    特别地，对角矩阵是所有 Jordan 块都为 $1 \times 1$ 的 Jordan 形矩阵。Jordan 形矩阵 $J$ 的特征多项式为 $\prod_{i=1}^s (x - \lambda_i)^{k_i}$，主对角线上的元素恰为全部特征值（计重数）。此外，部分教材将 $1$ 放在主对角线上方（上三角 Jordan 块），它与本节的下三角 Jordan 块互为转置，可通过反序排列基向量（即用反对角单位阵 $C$ 作相似变换 $C^{-1} J(\lambda, t) C = J(\lambda, t)^T$）相互转化。

!!! definition math-env numbered "定义 17.2.2（可对角化与幂零线性变换）"
    设 $\mathcal{A}$ 是 $n$ 维线性空间 $V$ 上的线性变换：

    1. 若 $\mathcal{A}$ 在 $V$ 的某组基下的矩阵是对角阵，则称 $\mathcal{A}$ **可对角化（diagonalizable）**；
    2. 若存在正整数 $k$ 使得 $\mathcal{A}^k = \mathcal{O}$，则称 $\mathcal{A}$ 是**幂零的（nilpotent）**。

下面的引理是证明 Jordan 标准形存在性的核心步骤，它为任意幂零线性变换构造出一组由循环链组成的基。

!!! lemma math-env numbered "引理 17.2.1（幂零变换的 Jordan 基）"
    设 $\mathcal{B}$ 是 $n$ 维线性空间 $V$（$n > 0$）上的幂零线性变换，则 $V$ 存在如下形式的一组基（称为**循环基**或 **Jordan 基**）：

    $$
    \begin{aligned}
    &\alpha_1, \ \mathcal{B}\alpha_1, \ \dots, \ \mathcal{B}^{k_1 - 1}\alpha_1, \\
    &\alpha_2, \ \mathcal{B}\alpha_2, \ \dots, \ \mathcal{B}^{k_2 - 1}\alpha_2, \\
    &\qquad\qquad \vdots \\
    &\alpha_t, \ \mathcal{B}\alpha_t, \ \dots, \ \mathcal{B}^{k_t - 1}\alpha_t,
    \end{aligned}
    $$

    满足 $\mathcal{B}^{k_i}\alpha_i = \theta$（$i = 1, 2, \dots, t$），并且 $\mathcal{B}$ 在这组基下的矩阵为

    $$
    \operatorname{diag}\bigl(J(0, k_1), J(0, k_2), \dots, J(0, k_t)\bigr).
    $$

*证明*：对 $n = \dim V$ 作数学归纳法。

当 $n = 1$ 时，设 $V = L(\alpha_1)$，则 $\mathcal{B}\alpha_1 = \lambda_1 \alpha_1$。由 $\mathcal{B}^k = \mathcal{O}$ 得 $\lambda_1^k \alpha_1 = \theta$，故 $\lambda_1 = 0$，矩阵为 $(0)_{1 \times 1} = J(0, 1)$，结论成立。

假设维数小于 $n$ 时结论成立，考虑 $\dim V = n$。若 $\dim(\operatorname{Im}\mathcal{B}) = n$，则 $\mathcal{B}V = V$，反复作用得 $\{\theta\} = \mathcal{B}^k V = \dots = \mathcal{B}V = V$，与 $n > 0$ 矛盾。故 $\dim(\operatorname{Im}\mathcal{B}) < n$。若 $\operatorname{Im}\mathcal{B} = \{\theta\}$，则 $\mathcal{B} = \mathcal{O}$，任取 $V$ 的基即满足结论（所有 $k_i = 1$）。若 $\operatorname{Im}\mathcal{B} \neq \{\theta\}$，因 $\mathcal{B}|_{\operatorname{Im}\mathcal{B}}$ 仍是幂零变换，由归纳假设，$\operatorname{Im}\mathcal{B}$ 有一组形如

$$
\varepsilon_1, \mathcal{B}\varepsilon_1, \dots, \mathcal{B}^{k_1 - 1}\varepsilon_1; \quad \dots; \quad \varepsilon_t, \mathcal{B}\varepsilon_t, \dots, \mathcal{B}^{k_t - 1}\varepsilon_t
$$

的基，且 $\mathcal{B}^{k_i}\varepsilon_i = \theta$（$i = 1, \dots, t$）。因 $\varepsilon_1, \dots, \varepsilon_t \in \operatorname{Im}\mathcal{B}$，存在原像 $\alpha_1, \dots, \alpha_t \in V$ 使 $\mathcal{B}\alpha_i = \varepsilon_i$。此时 $\mathcal{B}^{k_1}\alpha_1, \dots, \mathcal{B}^{k_t}\alpha_t$ 即为 $\mathcal{B}^{k_1-1}\varepsilon_1, \dots, \mathcal{B}^{k_t-1}\varepsilon_t$，它们是 $\ker \mathcal{B}$ 中的线性无关向量。设 $\dim(\ker \mathcal{B}) = s$，将其扩充为 $\ker \mathcal{B}$ 的一组基：

$$
\mathcal{B}^{k_1}\alpha_1, \dots, \mathcal{B}^{k_t}\alpha_t, \alpha_{t+1}, \dots, \alpha_s.
$$

同时，集合 $\{\alpha_i, \mathcal{B}\alpha_i, \dots, \mathcal{B}^{k_i - 1}\alpha_i \mid 1 \leqslant i \leqslant t\}$ 的像恰为 $\operatorname{Im}\mathcal{B}$ 的上述基。根据线性映射的原像与核空间基合并构成全空间基的定理（见[第15章](15-linear-mappings-continued.md)），把这两部分向量并在一起并按链重排：

$$
\begin{aligned}
&\alpha_1, \mathcal{B}\alpha_1, \dots, \mathcal{B}^{k_1 - 1}\alpha_1, \mathcal{B}^{k_1}\alpha_1, \\
&\qquad\qquad \vdots \\
&\alpha_t, \mathcal{B}\alpha_t, \dots, \mathcal{B}^{k_t - 1}\alpha_t, \mathcal{B}^{k_t}\alpha_t, \\
&\alpha_{t+1}, \dots, \alpha_s,
\end{aligned}
$$

就得到 $V$ 的一组基，且每条链末尾向量经 $\mathcal{B}$ 作用均为 $\theta$。直接验证基向量在 $\mathcal{B}$ 下的像即知矩阵为 $\operatorname{diag}(J(0, k_1+1), \dots, J(0, k_t+1), J(0, 1), \dots, J(0, 1))$。$\square$

### 2.2 Jordan 标准形的存在性

将根子空间分解定理与引理 17.2.1 结合，立即得到 Jordan 标准形的存在性。

!!! theorem math-env numbered "定理 17.2.2（线性变换的 Jordan 标准形存在性）"
    设 $\mathcal{A}$ 是复数域 $\mathbb{C}$ 上 $n$ 维线性空间 $V$ 的线性变换，则在 $V$ 中必存在一组基，使 $\mathcal{A}$ 在这组基下的矩阵是 Jordan 形矩阵。

*证明*：设 $\mathcal{A}$ 的互不相同的特征值为 $\lambda_1, \dots, \lambda_s$，重数分别为 $r_1, \dots, r_s$。由定理 17.1.6，有根子空间直和分解 $V = V^{\lambda_1} \oplus \dots \oplus V^{\lambda_s}$。对每个 $i$，令 $\mathcal{B}_i = (\mathcal{A} - \lambda_i \operatorname{id})|_{V^{\lambda_i}}$，则 $\mathcal{B}_i^{r_i} = \mathcal{O}$，即 $\mathcal{B}_i$ 是 $V^{\lambda_i}$ 上的幂零线性变换。设 $\dim V^{\lambda_i} = p_i$，由引理 17.2.1，在 $V^{\lambda_i}$ 中存在基 $\varepsilon_{1i}, \dots, \varepsilon_{p_i i}$ 使 $\mathcal{B}_i$ 在此基下的矩阵 $B_i$ 是由若干以 $0$ 为对角元的 Jordan 块组成的准对角阵。

因为 $\mathcal{A}|_{V^{\lambda_i}} = \mathcal{B}_i + \lambda_i \operatorname{id}_{V^{\lambda_i}}$，所以 $\mathcal{A}|_{V^{\lambda_i}}$ 在该基下的矩阵为

$$
J_i = B_i + \lambda_i E_{p_i},
$$

它是由若干以 $\lambda_i$ 为对角元的 Jordan 块构成的准对角阵。将各 $V^{\lambda_i}$ 的基拼成 $V$ 的基，由定理 17.1.5，$\mathcal{A}$ 在这组基下的矩阵为 $J = \operatorname{diag}(J_1, J_2, \dots, J_s)$，是一个 Jordan 形矩阵。$\square$

用矩阵语言表述，即有：

!!! theorem math-env numbered "定理 17.2.3（复方阵的 Jordan 标准形存在性）"
    每个 $n$ 阶复方阵 $A$ 都相似于一个 Jordan 形矩阵，称为 $A$ 的 **Jordan 标准形（Jordan canonical form）**。

在定理 17.2.2 的证明中，特征值 $\lambda_i$ 作为 $J$ 的特征值重数为 $p_i = \dim V^{\lambda_i}$，而 $J$ 与 $\mathcal{A}$ 有相同的特征多项式，因此 $p_i = r_i$。由此直接得到：

!!! corollary math-env numbered "推论 17.2.4（根子空间的维数）"
    $\mathbb{C}$ 上有限维线性空间 $V$ 关于线性变换 $\mathcal{A}$ 的特征值 $\lambda$ 的根子空间 $V^{\lambda}$ 的维数，等于 $\lambda$ 作为特征值的代数重数。

### 2.3 Jordan–Chevalley 分解

观察 Jordan 形矩阵 $J$ 的结构：它的主对角线构成一个对角阵 $J_s$，严格下三角部分构成一个幂零矩阵 $J_n$，且由于同一个 Jordan 块内主对角元相同（为 $\lambda_i E$），有 $J_s J_n = J_n J_s$。将这一结构提升为与基无关的线性变换分解，便是著名的 Jordan–Chevalley 分解。

!!! theorem math-env numbered "定理 17.2.5（Jordan–Chevalley 分解）"
    设 $\mathcal{A}$ 是 $\mathbb{C}$ 上有限维线性空间 $V$ 上的线性变换，则：

    1. $\mathcal{A}$ 存在唯一的分解

        $$
        \mathcal{A} = \mathcal{A}_s + \mathcal{A}_n,
        $$

        其中 $\mathcal{A}_s$ 可对角化，$\mathcal{A}_n$ 幂零，并且 $\mathcal{A}_s \mathcal{A}_n = \mathcal{A}_n \mathcal{A}_s$。称该分解为 $\mathcal{A}$ 的 **Jordan–Chevalley 分解**，称 $\mathcal{A}_s, \mathcal{A}_n$ 分别为 $\mathcal{A}$ 的半单部分（可对角化部分）和幂零部分。
    2. 存在无常数项的多项式 $f(x), g(x) \in \mathbb{C}[x]$，使得 $\mathcal{A}_s = f(\mathcal{A})$，$\mathcal{A}_n = g(\mathcal{A})$。

*存在性证明*：由定理 17.2.2，取 $V$ 的一组基 $\mathcal{B}$ 使 $\mathcal{A}$ 在 $\mathcal{B}$ 下的矩阵为 Jordan 形矩阵 $J = (a_{ij})$。令 $J_s = \operatorname{diag}(a_{11}, a_{22}, \dots, a_{nn})$，$J_n = J - J_s$。则 $J_s$ 为对角阵，$J_n$ 为严格下三角矩阵（必幂零），且在每个 Jordan 块上 $J_s$ 均为数量阵，故 $J_s J_n = J_n J_s$。定义 $\mathcal{A}_s, \mathcal{A}_n$ 为在基 $\mathcal{B}$ 下矩阵分别为 $J_s, J_n$ 的线性变换，即得 $\mathcal{A} = \mathcal{A}_s + \mathcal{A}_n$，满足 $\mathcal{A}_s$ 可对角化、$\mathcal{A}_n$ 幂零且 $\mathcal{A}_s \mathcal{A}_n = \mathcal{A}_n \mathcal{A}_s$。$\square$

!!! remark math-env unnumbered "注"
    结论 (2) 可借助多项式的中国剩余定理对 $(x - \lambda_i)^{r_i}$ 构造满足 $f(x) \equiv \lambda_i \pmod{(x - \lambda_i)^{r_i}}$ 与 $f(x) \equiv 0 \pmod{x}$ 的多项式来证明；进而利用结论 (2) 可直接导出分解的唯一性（若另有 $\mathcal{A} = \mathcal{A}'_s + \mathcal{A}'_n$，则 $\mathcal{A}'_s, \mathcal{A}'_n$ 与 $\mathcal{A}$ 可交换，从而与 $\mathcal{A}_s, \mathcal{A}_n$ 可交换，于是 $\mathcal{A}_s - \mathcal{A}'_s = \mathcal{A}'_n - \mathcal{A}_n$ 既可对角化又幂零，必为零变换）。唯一性也可从第 7 节 Jordan 标准形的唯一性得到。

---

## 3. 方阵的相似对角化与最小多项式

对角矩阵是所有 Jordan 块都为 $1 \times 1$ 的特殊 Jordan 形矩阵。本节先用根子空间刻画对角化条件，再引入最小多项式，给出不依赖求特征向量的代数判别准则。

### 3.1 根子空间与相似对角化

设 $\mathcal{A}$ 是 $\mathbb{C}$ 上 $n$ 维空间 $V$ 的线性变换，互不相同的特征值为 $\lambda_1, \dots, \lambda_s$。由于 $V_{\lambda_i} \subseteq V^{\lambda_i}$ 且 $V = \bigoplus_{i=1}^s V^{\lambda_i}$，有

$$
\sum_{i=1}^s \dim V_{\lambda_i} \leqslant \sum_{i=1}^s \dim V^{\lambda_i} = \dim V,
$$

等号成立当且仅当对每个 $i$ 都有 $V_{\lambda_i} = V^{\lambda_i}$。结合[第8章](08-eigenvalues-and-eigenvectors.md)的对角化条件，立得：

!!! proposition math-env numbered "命题 17.3.1（对角化的根子空间刻画）"
    $\mathbb{C}$ 上有限维线性空间的线性变换 $\mathcal{A}$（或复方阵 $A$）可对角化，当且仅当它的每个特征值的特征子空间都等于该特征值的根子空间，即 $V_{\lambda_i} = V^{\lambda_i}$。

### 3.2 最小多项式的定义与基本性质

!!! definition math-env numbered "定义 17.3.1（最小多项式）"
    设 $A$ 是数域 $\mathbb{F}$ 上的 $n$ 阶方阵，$f(x) \in \mathbb{F}[x]$。若 $f(A) = O$，称 $A$ 是 $f(x)$ 的一个**根矩阵**（或称 $f(x)$ 是 $A$ 的**零化多项式（annihilating polynomial）**）。在所有以 $A$ 为根矩阵的非零多项式中，次数最低且首项系数为 $1$ 的多项式称为 $A$ 的**最小多项式（minimal polynomial）**，记作 $g_A(x)$（也常记作 $m_A(\lambda)$）。

    类似地，线性变换 $\mathcal{A}$ 在某组基下对应矩阵 $A$ 的最小多项式称为 $\mathcal{A}$ 的最小多项式 $g_{\mathcal{A}}(x)$。

由 Cayley–Hamilton 定理，特征多项式 $f_A(x)$ 满足 $f_A(A) = O$，因此最小多项式总是存在的。

!!! proposition math-env numbered "命题 17.3.2（最小多项式的唯一性）"
    方阵 $A$ 的最小多项式是唯一的。

*证明*：设 $g_1(x), g_2(x)$ 均为 $A$ 的最小多项式。作带余除法 $g_1(x) = q(x) g_2(x) + r(x)$，其中 $r(x) = 0$ 或 $\deg r(x) < \deg g_2(x)$。代入 $A$ 得 $r(A) = g_1(A) - q(A)g_2(A) = O$。由 $g_2(x)$ 的次数最小性，必有 $r(x) = 0$，即 $g_2(x) \mid g_1(x)$。同理 $g_1(x) \mid g_2(x)$。又两者均为首 $1$ 多项式，故 $g_1(x) = g_2(x)$。$\square$

用完全相同的带余除法立即可证：

!!! proposition math-env numbered "命题 17.3.3（整除性质）"
    多项式 $f(x) \in \mathbb{F}[x]$ 满足 $f(A) = O$，当且仅当 $g_A(x) \mid f(x)$。

!!! corollary math-env numbered "推论 17.3.4"
    方阵 $A$ 的最小多项式整除其特征多项式，即 $g_A(x) \mid f_A(x)$。

此外，若 $\lambda$ 是 $A$ 的特征值且 $A\xi = \lambda \xi$（$\xi \neq \theta$），则 $g_A(\lambda)\xi = g_A(A)\xi = \theta$，故 $g_A(\lambda) = 0$。结合 $g_A(x) \mid f_A(x)$ 可知，**$g_A(x)$ 与 $f_A(x)$ 具有完全相同的根集**（不计重数）。这为我们通过试探 $f_A(x)$ 的低次因式来求 $g_A(x)$ 提供了直接方法。

一些简单方阵的最小多项式可以直接看出：数量阵 $kE$ 的最小多项式是 $x - k$（特别地，$E$ 的最小多项式是 $x - 1$，$O$ 的最小多项式是 $x$）；反之，最小多项式为一次多项式的方阵必为数量阵。

!!! example math-env numbered "例 17.3.1（利用整除关系求最小多项式）"
    求方阵

    $$
    A = \begin{pmatrix} -1 & -2 & 6 \\ -1 & 0 & 3 \\ -1 & -1 & 4 \end{pmatrix}
    $$

    的最小多项式 $g_A(x)$。

    *解*：先计算特征多项式

    $$
    f_A(x) = \det(xE - A) = \begin{vmatrix} x+1 & 2 & -6 \\ 1 & x & -3 \\ 1 & 1 & x-4 \end{vmatrix} = (x - 1)^3.
    $$

    因 $g_A(x) \mid (x - 1)^3$ 且与 $f_A(x)$ 同根，$g_A(x)$ 只能是 $x - 1$、$(x - 1)^2$ 或 $(x - 1)^3$。从低次到高次检验：

    $$
    A - E = \begin{pmatrix} -2 & -2 & 6 \\ -1 & -1 & 3 \\ -1 & -1 & 3 \end{pmatrix} \neq O, \qquad (A - E)^2 = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix} = O.
    $$

    因此 $g_A(x) = (x - 1)^2$。

!!! proposition math-env numbered "命题 17.3.5（Jordan 块的最小多项式与相似不变性）"
    1. $k$ 阶 Jordan 块 $J(\alpha, k)$ 的最小多项式是 $(x - \alpha)^k$。
    2. 相似矩阵有相同的最小多项式。

*证明*：(1) 记 $N = J(0, k)$，直接计算可知 $N^{k-1} \neq O$ 而 $N^k = O$，由于 $J(\alpha, k) - \alpha E = N$，故 $g_{J(\alpha, k)}(x) = (x - \alpha)^k$。(2) 若 $B = T^{-1} A T$，则对任意多项式 $f(x)$ 有 $f(B) = T^{-1} f(A) T$，故 $f(A) = O \iff f(B) = O$，从而 $g_A(x) = g_B(x)$。$\square$

这也保证了线性变换 $\mathcal{A}$ 的最小多项式不依赖于基的选取。但反过来，最小多项式相同的矩阵未必相似。例如

$$
A = \operatorname{diag}\bigl(J(1, 2), J(1, 1), J(2, 1)\bigr), \qquad B = \operatorname{diag}\bigl(J(1, 2), J(2, 1), J(2, 1)\bigr)
$$

的最小多项式都是 $(x - 1)^2(x - 2)$，但特征多项式分别为 $(x - 1)^3(x - 2)$ 和 $(x - 1)^2(x - 2)^2$，故 $A$ 与 $B$ 不相似。

!!! proposition math-env numbered "命题 17.3.6（分块对角阵的最小多项式）"
    设分块对角阵 $A = \operatorname{diag}(A_1, A_2)$，其中 $A_1, A_2$ 均为方阵，则

    $$
    g_A(x) = [g_{A_1}(x), g_{A_2}(x)],
    $$

    即 $g_{A_1}(x)$ 与 $g_{A_2}(x)$ 的首 $1$ 最小公倍式。

*证明*：令 $g(x) = [g_{A_1}(x), g_{A_2}(x)]$。由 $g_{A_1}(x) \mid g(x)$ 和 $g_{A_2}(x) \mid g(x)$ 得 $g(A_1) = O$ 且 $g(A_2) = O$，于是 $g(A) = \operatorname{diag}(g(A_1), g(A_2)) = O$，从而 $g_A(x) \mid g(x)$。反之，由 $O = g_A(A) = \operatorname{diag}(g_A(A_1), g_A(A_2))$ 得 $g_A(A_1) = O$ 且 $g_A(A_2) = O$，故 $g_{A_1}(x) \mid g_A(x)$ 且 $g_{A_2}(x) \mid g_A(x)$，从而 $g(x) \mid g_A(x)$。两者均首 $1$，因此 $g_A(x) = g(x)$。$\square$

由归纳法立即推广为：

!!! corollary math-env numbered "推论 17.3.7"
    若 $A = \operatorname{diag}(A_1, A_2, \dots, A_m)$，则 $g_A(x) = [g_{A_1}(x), g_{A_2}(x), \dots, g_{A_m}(x)]$。特别地，若复方阵 $A$ 的 Jordan 标准形为 $J = \operatorname{diag}(J_1, \dots, J_m)$，则 $g_A(x) = [g_{J_1}(x), \dots, g_{J_m}(x)]$，其中每个特征值 $\lambda_i$ 在 $g_A(x)$ 中的重数恰等于对应于 $\lambda_i$ 的**最大 Jordan 块的阶数**。

### 3.3 相似对角化的最小多项式判别法

!!! theorem math-env numbered "定理 17.3.8（相似对角化的最小多项式判别定理）"
    数域 $\mathbb{F}$ 上 $n$ 阶方阵 $A$ 可相似对角化，当且仅当 $A$ 的最小多项式 $g_A(x)$ 是 $\mathbb{F}$ 上互不相同的一次因式的乘积。

*证明*：

**必要性**：若存在可逆阵 $T$ 使 $T^{-1} A T = \operatorname{diag}(\lambda_1, \dots, \lambda_1, \dots, \lambda_s, \dots, \lambda_s)$，其中 $\lambda_1, \dots, \lambda_s \in \mathbb{F}$ 互不相同，由推论 17.3.7 得

$$
g_A(x) = [x - \lambda_1, \dots, x - \lambda_s] = (x - \lambda_1)(x - \lambda_2) \cdots (x - \lambda_s).
$$

**充分性**：设 $g_A(x) = (x - \lambda_1)(x - \lambda_2) \cdots (x - \lambda_s)$，其中 $\lambda_1, \dots, \lambda_s \in \mathbb{F}$ 互不相同。记 $V_{\lambda_i}$ 为 $A$ 属于 $\lambda_i$ 的特征子空间。由于不同特征值的特征向量线性无关，和式 $V_{\lambda_1} + \dots + V_{\lambda_s}$ 是直和。只需证 $\mathbb{F}^n = V_{\lambda_1} \oplus \dots \oplus V_{\lambda_s}$。

令 $g_i(x) = \dfrac{g_A(x)}{x - \lambda_i}$（$i = 1, \dots, s$），则 $(g_1(x), \dots, g_s(x)) = 1$，存在 $u_1(x), \dots, u_s(x) \in \mathbb{F}[x]$ 使 $\sum_{i=1}^s u_i(x) g_i(x) = 1$。对任意 $\alpha \in \mathbb{F}^n$，有

$$
\alpha = \sum_{i=1}^s u_i(A) g_i(A)\alpha = \sum_{i=1}^s \beta_i, \qquad \beta_i = u_i(A) g_i(A)\alpha.
$$

因为 $(\lambda_i E - A)\beta_i = -u_i(A) g_A(A)\alpha = \theta$，故 $\beta_i \in V_{\lambda_i}$。因此 $\mathbb{F}^n = V_{\lambda_1} \oplus \dots \oplus V_{\lambda_s}$，$\mathbb{F}^n$ 有一组由 $A$ 的特征向量组成的基，即 $A$ 可相似对角化。$\square$

当 $\mathbb{F} = \mathbb{C}$ 时，任何多项式都能分解为一次因式的乘积，于是定理 17.3.8 简化为：

!!! corollary math-env numbered "推论 17.3.9（复方阵相似对角化判别法）"
    复方阵 $A$ 可相似对角化，当且仅当其最小多项式 $g_A(x)$ 没有重根。

---

## 4. $\lambda$-矩阵及其标准形

第 2 节虽然证明了复方阵 Jordan 标准形的存在性，但尚未回答两个关键问题：Jordan 标准形是否唯一？给定一个具体矩阵，如何高效算出它的 Jordan 标准形？为此，本节起引入以多项式为元素的 $\lambda$-矩阵理论。

### 4.1 $\lambda$-矩阵的运算、秩与可逆性

设 $\mathbb{F}[\lambda]$ 是数域 $\mathbb{F}$ 上的一元多项式环。如果矩阵 $A(\lambda) = (a_{ij}(\lambda))_{m \times n}$ 的每个元素都是 $\mathbb{F}[\lambda]$ 中的多项式，则称 $A(\lambda)$ 为 **$\lambda$-矩阵（$\lambda$-matrix）**，也称**多项式矩阵（polynomial matrix）**。普通的数域 $\mathbb{F}$ 上的矩阵相应称为**数字矩阵**，它是 $\lambda$-矩阵的特例。全体 $m \times n$ 的 $\lambda$-矩阵记作 $\mathbb{F}[\lambda]^{m \times n}$。

$\lambda$-矩阵的加法、乘法、行列式、子式、代数余子式、伴随矩阵以及 Laplace 展开定理的定义和运算法则与数字矩阵完全平行；特别地，对 $n$ 阶 $\lambda$-矩阵，仍有 $\det(A(\lambda)C(\lambda)) = \det A(\lambda) \det C(\lambda)$。

- **秩（rank）**：若 $A(\lambda)$ 中至少有一个 $r$（$r \geqslant 1$）阶非零子式，而所有 $r + 1$ 阶子式（若存在）全为零多项式，则称 $A(\lambda)$ 的秩为 $r$，记作 $\operatorname{rank} A(\lambda) = r$。规定零矩阵的秩为 $0$。

!!! definition math-env numbered "定义 17.4.1（$\lambda$-矩阵的可逆性）"
    设 $A(\lambda) \in \mathbb{F}[\lambda]^{n \times n}$。若存在 $B(\lambda) \in \mathbb{F}[\lambda]^{n \times n}$ 使得

    $$
    A(\lambda)B(\lambda) = B(\lambda)A(\lambda) = E,
    $$

    则称 $A(\lambda)$ 在 $\mathbb{F}[\lambda]^{n \times n}$ 中**可逆（invertible / unimodular）**，称唯一的 $B(\lambda)$ 为 $A(\lambda)$ 的逆矩阵，记作 $A^{-1}(\lambda)$。

注意，$\lambda$-矩阵可逆的条件比数字矩阵严格得多，因为多项式环中只有非零常数才有乘法逆元。

!!! theorem math-env numbered "定理 17.4.1（$\lambda$-矩阵可逆的充要条件）"
    $n$ 阶 $\lambda$-矩阵 $A(\lambda)$ 可逆的充要条件是其行列式 $\det A(\lambda)$ 为非零常数，即 $\det A(\lambda) \neq 0$ 且 $\deg(\det A(\lambda)) = 0$。

*证明*：设 $A^*(\lambda)$ 是 $A(\lambda)$ 的伴随矩阵，由 Laplace 展开得 $A(\lambda)A^*(\lambda) = A^*(\lambda)A(\lambda) = d E$，其中 $d = \det A(\lambda)$。若 $d$ 为非零常数，则 $d^{-1} A^*(\lambda) \in \mathbb{F}[\lambda]^{n \times n}$ 即为 $A(\lambda)$ 的逆矩阵。反之，若存在 $B(\lambda) \in \mathbb{F}[\lambda]^{n \times n}$ 使 $A(\lambda)B(\lambda) = E$，取行列式得 $\det A(\lambda) \det B(\lambda) = 1$，故 $\det A(\lambda)$ 必为非零常数。$\square$

### 4.2 $\lambda$-矩阵的初等变换与等价

$\lambda$-矩阵的**初等变换（elementary transformations）**包含以下三种行（列）操作：

1. **互换两行（列）**：对应初等矩阵 $P(i, j)$，其逆仍为 $P(i, j)$；
2. **某行（列）乘以非零常数 $c \in \mathbb{F} \setminus \{0\}$**：对应初等矩阵 $P(i(c))$，其逆为 $P(i(c^{-1}))$（注意 $c$ 不能是非常数多项式，否则变换不可逆）；
3. **将第 $j$ 行乘以多项式 $\psi(\lambda) \in \mathbb{F}[\lambda]$ 加到第 $i$ 行（或第 $i$ 列乘以 $\psi(\lambda)$ 加到第 $j$ 列）**：对应初等矩阵 $P(i, j(\psi(\lambda)))$，其逆为 $P(i, j(-\psi(\lambda)))$。

与数字矩阵一样，对 $A(\lambda)$ 施以初等行（列）变换，等价于左（右）乘相应的初等 $\lambda$-矩阵。

!!! definition math-env numbered "定义 17.4.2（$\lambda$-矩阵的等价）"
    若 $\lambda$-矩阵 $A(\lambda)$ 经过有限次初等变换可以化为 $B(\lambda)$，则称 $A(\lambda)$ 与 $B(\lambda)$ **等价（equivalent）**，记作 $A(\lambda) \sim B(\lambda)$。

$\lambda$-矩阵的等价关系具有反身性、对称性与传递性。由初等矩阵的可逆性，立得：

!!! proposition math-env numbered "命题 17.4.2"
    若 $A(\lambda) \sim B(\lambda)$，则：

    1. 存在可逆 $\lambda$-矩阵 $X(\lambda), Y(\lambda)$ 使得 $B(\lambda) = X(\lambda) A(\lambda) Y(\lambda)$；
    2. 当两者为方阵时，$\det A(\lambda)$ 与 $\det B(\lambda)$ 至多相差一个非零常数倍。

第 5 节定理 17.5.4 将说明条件 (1) 也是充分的。

### 4.3 $\lambda$-矩阵的 Smith 标准形

与数字矩阵可经初等变换化为相抵标准形类似，任意 $\lambda$-矩阵也可经初等变换化为对角形，并且对角元之间满足依次整除关系。先证明关键的降次引理。

!!! lemma math-env numbered "引理 17.4.3（降次引理）"
    设 $\lambda$-矩阵 $A(\lambda)$ 的 $(1, 1)$-元 $a_{11}(\lambda) \neq 0$，且 $A(\lambda)$ 中至少有一个元素不能被 $a_{11}(\lambda)$ 整除，则 $A(\lambda)$ 等价于一个 $\lambda$-矩阵 $B(\lambda)$，其 $(1, 1)$-元非零且次数严格小于 $\deg a_{11}(\lambda)$。

*证明*：按不能被 $a_{11}(\lambda)$ 整除的元素所在位置分三种情况：

1. **在第一列**：设 $a_{11}(\lambda) \nmid a_{i1}(\lambda)$。作带余除法 $a_{i1}(\lambda) = a_{11}(\lambda) q(\lambda) + r(\lambda)$，其中 $r(\lambda) \neq 0$ 且 $\deg r(\lambda) < \deg a_{11}(\lambda)$。先施以行变换 $R_i - q(\lambda)R_1$ 将 $(i, 1)$-元变为 $r(\lambda)$，再互换第 $1$ 行与第 $i$ 行，即得满足条件的 $B(\lambda)$。
2. **在第一行**：设 $a_{11}(\lambda) \nmid a_{1j}(\lambda)$。与情形 1 对称，用初等列变换即可。
3. **第一行与第一列所有元素都能被 $a_{11}(\lambda)$ 整除**：此时必有 $i > 1, j > 1$ 使 $a_{11}(\lambda) \nmid a_{ij}(\lambda)$。设 $a_{i1}(\lambda) = a_{11}(\lambda)\psi(\lambda)$，先作 $R_i - \psi(\lambda)R_1$ 把 $(i, 1)$-元消为 $0$，$(i, j)$-元变为 $a_{ij}(\lambda) - a_{1j}(\lambda)\psi(\lambda)$；再作 $R_1 + R_i$，则新的 $(1, 1)$-元仍为 $a_{11}(\lambda)$，而新的 $(1, j)$-元为 $a_{ij}(\lambda) + (1 - \psi(\lambda))a_{1j}(\lambda)$，它不能被 $a_{11}(\lambda)$ 整除（因 $a_{11} \mid a_{1j}$ 但 $a_{11} \nmid a_{ij}$）。这就归结为情形 2。$\square$

!!! theorem math-env numbered "定理 17.4.4（Smith 标准形的存在性）"
    任意一个非零的 $s \times n$ 的 $\lambda$-矩阵 $A(\lambda)$ 都等价于如下形式的对角 $\lambda$-矩阵：

    $$
    S(\lambda) = \begin{pmatrix}
    d_1(\lambda) & & & & & \\
    & d_2(\lambda) & & & & \\
    & & \ddots & & & \\
    & & & d_r(\lambda) & & \\
    & & & & O &
    \end{pmatrix}_{s \times n},
    $$

    其中 $r \geqslant 1$，$d_1(\lambda), \dots, d_r(\lambda)$ 均为首项系数为 $1$ 的多项式，且满足整除链

    $$
    d_1(\lambda) \mid d_2(\lambda) \mid \dots \mid d_r(\lambda).
    $$

    称 $S(\lambda)$ 为 $A(\lambda)$ 的 **Smith 标准形（Smith normal form）**（教材亦简称标准形）。

*证明*：分两步进行。

**第一步**：先将 $A(\lambda)$ 化为某个等价矩阵 $C(\lambda)$，使 $c_{11}(\lambda) \neq 0$ 且 $c_{11}(\lambda)$ 整除 $C(\lambda)$ 的所有元素。因 $A(\lambda) \neq O$，先通过行列互换把某个非零元素移到 $(1, 1)$ 位置。若 $(1, 1)$-元不能整除矩阵的某个元素，由引理 17.4.3 可等价得到 $(1, 1)$-元非零且次数严格降低的新矩阵。由于多项式次数是非负整数，该过程至多有限步必终止，终止时的矩阵 $C(\lambda)$ 即满足 $c_{11}(\lambda) \mid c_{ij}(\lambda)$ 对所有 $i, j$ 成立。

**第二步**：对 $p = \min\{s, n\}$ 用归纳法。用 $c_{11}(\lambda)$ 消去 $C(\lambda)$ 第一行与第一列的其他所有元素，得

$$
C(\lambda) \sim \begin{pmatrix} c_{11}(\lambda) & 0 \\ 0 & C_1(\lambda) \end{pmatrix},
$$

其中 $C_1(\lambda)$ 是 $(s-1) \times (n-1)$ 矩阵。由于 $C_1(\lambda)$ 的每个元素都是 $C(\lambda)$ 中元素的 $\mathbb{F}[\lambda]$-线性组合，仍被 $c_{11}(\lambda)$ 整除。当 $p = 1$ 或 $C_1(\lambda) = O$ 时，再把 $c_{11}(\lambda)$ 首化为 $1$ 即得证。否则由归纳假设，$C_1(\lambda)$ 等价于首 $1$ 标准形 $D(\lambda) = \operatorname{diag}(d_1'(\lambda), \dots, d_{r-1}'(\lambda), O)$ 且 $d_1' \mid \dots \mid d_{r-1}'$。同样因为 $D(\lambda)$ 的元素是 $C_1(\lambda)$ 元素的 $\mathbb{F}[\lambda]$-线性组合，必有 $c_{11}(\lambda) \mid d_1'(\lambda)$。最后对第一行乘以非零常数使 $c_{11}(\lambda)$ 首 $1$，即得 $S(\lambda)$。$\square$

!!! example math-env numbered "例 17.4.1（化 $\lambda$-矩阵为 Smith 标准形）"
    求如下 $\lambda$-矩阵的 Smith 标准形：

    $$
    A(\lambda) = \begin{pmatrix}
    1 - \lambda & 2\lambda - 1 & 1 \\
    \lambda & \lambda^2 & 0 \\
    1 + \lambda^2 & \lambda^3 + \lambda - 1 & 1
    \end{pmatrix}.
    $$

    *解*：将第 $1$ 列与第 $3$ 列互换，使 $(1, 1)$-元为 $1$（能整除所有元素）：

    $$
    A(\lambda) \xrightarrow{C_1 \leftrightarrow C_3}
    \begin{pmatrix}
    1 & 2\lambda - 1 & 1 - \lambda \\
    0 & \lambda^2 & \lambda \\
    1 & \lambda^3 + \lambda - 1 & 1 + \lambda^2
    \end{pmatrix}
    \xrightarrow{\substack{R_3 - R_1 \\ C_2 - (2\lambda-1)C_1 \\ C_3 - (1-\lambda)C_1}}
    \begin{pmatrix}
    1 & 0 & 0 \\
    0 & \lambda^2 & \lambda \\
    0 & \lambda^3 - \lambda & \lambda^2 + \lambda
    \end{pmatrix}.
    $$

    继续化简右下角 $2 \times 2$ 子块：

    $$
    \xrightarrow{C_2 \leftrightarrow C_3}
    \begin{pmatrix}
    1 & 0 & 0 \\
    0 & \lambda & \lambda^2 \\
    0 & \lambda^2 + \lambda & \lambda^3 - \lambda
    \end{pmatrix}
    \xrightarrow{\substack{C_3 - \lambda C_2 \\ R_3 - (\lambda+1)R_2}}
    \begin{pmatrix}
    1 & 0 & 0 \\
    0 & \lambda & 0 \\
    0 & 0 & -\lambda^2 - \lambda
    \end{pmatrix}
    \xrightarrow{-R_3}
    \begin{pmatrix}
    1 & 0 & 0 \\
    0 & \lambda & 0 \\
    0 & 0 & \lambda(\lambda + 1)
    \end{pmatrix}.
    $$

    对角元满足 $1 \mid \lambda \mid \lambda(\lambda + 1)$ 且均为首 $1$ 多项式，故这就是 $A(\lambda)$ 的 Smith 标准形。

---

## 5. 行列式因子与标准形的唯一性

为了证明 Smith 标准形的唯一性并建立 $\lambda$-矩阵等价的完全不变量，本节引入三组紧密相连的多项式不变量：行列式因子、不变因子与初等因子。

### 5.1 行列式因子及其初等变换不变性

!!! definition math-env numbered "定义 17.5.1（行列式因子）"
    设 $\lambda$-矩阵 $A(\lambda)$ 的秩为 $r$。对正整数 $k$（$1 \leqslant k \leqslant r$），称 $A(\lambda)$ 的所有非零 $k$ 阶子式的首 $1$ 最大公因式 $D_k(\lambda)$ 为 $A(\lambda)$ 的 **$k$ 级行列式因子（$k$-th determinantal divisor）**。

秩为 $r$ 的 $\lambda$-矩阵恰有 $r$ 个非零的行列式因子 $D_1(\lambda), D_2(\lambda), \dots, D_r(\lambda)$。

!!! theorem math-env numbered "定理 17.5.1（行列式因子的等价不变性）"
    等价的两个 $\lambda$-矩阵具有相同的秩和相同的各级行列式因子。

*证明*：只需验证经过一次初等行变换（列变换同理）后秩与行列式因子不变。设 $A(\lambda)$ 经一次初等行变换变为 $B(\lambda)$，它们的秩分别为 $r, s$，$k$ 级行列式因子分别为 $f(\lambda), g(\lambda)$。

1. **互换两行**：$B(\lambda)$ 的每个 $k$ 阶子式与 $A(\lambda)$ 的某个 $k$ 阶子式相等或反号；
2. **某行乘非零常数 $c$**：$B(\lambda)$ 的每个 $k$ 阶子式等于 $A(\lambda)$ 某个 $k$ 阶子式的 $1$ 倍或 $c$ 倍；
3. **第 $j$ 行的 $\psi(\lambda)$ 倍加到第 $i$ 行**：$B(\lambda)$ 中包含 $i, j$ 两行或不含第 $i$ 行的 $k$ 阶子式等于 $A(\lambda)$ 的对应子式；含第 $i$ 行但不含第 $j$ 行的 $k$ 阶子式可按第 $i$ 行拆成 $A(\lambda)$ 的两个 $k$ 阶子式的 $\mathbb{F}[\lambda]$-线性组合。

三种情形下，$f(\lambda)$ 都整除 $B(\lambda)$ 的全部 $k$ 阶子式，故 $f(\lambda) \mid g(\lambda)$ 且 $r \geqslant s$。因初等变换可逆，同理得 $g(\lambda) \mid f(\lambda)$ 且 $s \geqslant r$。又两者均首 $1$，故 $f(\lambda) = g(\lambda)$ 且 $r = s$。$\square$

### 5.2 标准形的唯一性与不变因子

设 $S(\lambda) = \operatorname{diag}(d_1(\lambda), \dots, d_r(\lambda), O)$ 是 $A(\lambda)$ 的一个 Smith 标准形，满足 $d_1(\lambda) \mid d_2(\lambda) \mid \dots \mid d_r(\lambda)$。

在 $S(\lambda)$ 中，任意非零 $k$ 阶子式必取自相同的 $k$ 个行指标与列指标 $1 \leqslant i_1 < i_2 < \dots < i_k \leqslant r$，其值为 $d_{i_1}(\lambda) d_{i_2}(\lambda) \cdots d_{i_k}(\lambda)$。由 $i_m \geqslant m$ 及整除链关系，有

$$
d_1(\lambda) d_2(\lambda) \cdots d_k(\lambda) \ \big|\ d_{i_1}(\lambda) d_{i_2}(\lambda) \cdots d_{i_k}(\lambda).
$$

因此 $S(\lambda)$ 的 $k$ 级行列式因子恰为 $d_1(\lambda) d_2(\lambda) \cdots d_k(\lambda)$。由定理 17.5.1，$A(\lambda)$ 与 $S(\lambda)$ 的行列式因子相同，即

$$
D_k(\lambda) = d_1(\lambda) d_2(\lambda) \cdots d_k(\lambda) \qquad (k = 1, 2, \dots, r).
$$

从而每个 $d_k(\lambda)$ 被 $A(\lambda)$ 的行列式因子唯一决定（约定 $D_0(\lambda) = 1$）：

$$
d_1(\lambda) = D_1(\lambda), \qquad d_k(\lambda) = \frac{D_k(\lambda)}{D_{k-1}(\lambda)} \quad (k = 2, \dots, r).
$$

这就证明了：

!!! theorem math-env numbered "定理 17.5.2（Smith 标准形的唯一性）"
    每个 $\lambda$-矩阵的 Smith 标准形是唯一的。

称 $S(\lambda)$ 主对角线上的非零多项式 $d_1(\lambda), d_2(\lambda), \dots, d_r(\lambda)$ 为 $A(\lambda)$ 的**不变因子（invariant factors）**。

!!! corollary math-env numbered "推论 17.5.3（$\lambda$-矩阵等价的判别准则）"
    两个 $\lambda$-矩阵等价，当且仅当它们是同型矩阵，且具有相同的秩与行列式因子（或等价地，具有相同的不变因子）。

作为推论，还可以完整刻画可逆 $\lambda$-矩阵的结构。若 $A(\lambda) \in \mathbb{F}[\lambda]^{n \times n}$ 可逆，则 $\det A(\lambda)$ 为非零常数，故 $\operatorname{rank} A(\lambda) = n$ 且 $D_n(\lambda) = 1$。由 $D_k(\lambda) \mid D_n(\lambda)$ 得所有 $D_k(\lambda) = 1$，从而所有 $d_k(\lambda) = 1$，标准形为 $E$。反之，若标准形为 $E$，则 $A(\lambda)$ 是若干初等矩阵的乘积，从而可逆。

!!! theorem math-env numbered "定理 17.5.4（可逆 $\lambda$-矩阵的刻画）"
    $n$ 阶 $\lambda$-方阵 $A(\lambda)$ 可逆 $\iff A(\lambda)$ 的 Smith 标准形为单位阵 $E \iff A(\lambda)$ 可以写成有限个初等 $\lambda$-矩阵的乘积。

    由此，两个 $\lambda$-矩阵 $A(\lambda)$ 与 $B(\lambda)$ 等价，当且仅当存在可逆 $\lambda$-矩阵 $X(\lambda), Y(\lambda)$ 使得 $B(\lambda) = X(\lambda) A(\lambda) Y(\lambda)$。

### 5.3 初等因子及其与不变因子的相互转换

当数域为 $\mathbb{C}$ 时，每个非常数不变因子 $d_i(\lambda)$ 都可以唯一分解为互不相同的一次因式方幂的乘积。

!!! definition math-env numbered "定义 17.5.2（初等因子）"
    设 $A(\lambda)$ 是 $\mathbb{C}$ 上秩为 $r$ 的 $\lambda$-矩阵，将其每个非常数不变因子 $d_i(\lambda)$ 在 $\mathbb{C}[\lambda]$ 中分解为互不相同的一次因式的方幂之积，所有这些一次因式的方幂的全体（相同的按出现次数计重）称为 $A(\lambda)$ 的**初等因子（elementary divisors）**（也称初等因子组）。

由不变因子求初等因子只需逐个分解。反过来，若已知矩阵的秩 $r$ 与全部初等因子，也可以唯一还原出全部不变因子。设全部初等因子中出现的一次因式为 $\lambda - \lambda_1, \dots, \lambda - \lambda_s$，记

$$
d_i(\lambda) = (\lambda - \lambda_1)^{k_{i1}} (\lambda - \lambda_2)^{k_{i2}} \cdots (\lambda - \lambda_s)^{k_{is}} \qquad (i = 1, 2, \dots, r),
$$

其中允许 $k_{ij} = 0$。整除链 $d_1 \mid d_2 \mid \dots \mid d_r$ 等价于对每个 $j$，指数单调递增：

$$
0 \leqslant k_{1j} \leqslant k_{2j} \leqslant \dots \leqslant k_{rj}.
$$

因此，还原不变因子的实用步骤如下：

1. 将属于同一个一次因式 $\lambda - \lambda_j$ 的所有初等因子按**降幂**排成一行，若个数不足 $r$ 个，则在末尾补 $1$ 凑足 $r$ 个；
2. 对所有不同的 $\lambda_j$ 排成 $s$ 行，形成一个 $s \times r$ 的表；
3. 将第 $1$ 列所有元素相乘即得最高次不变因子 $d_r(\lambda)$，第 $2$ 列相乘得 $d_{r-1}(\lambda)$，依此类推，第 $r$ 列相乘得 $d_1(\lambda)$。

!!! proposition math-env numbered "命题 17.5.5 与 17.5.6（初等因子的完全不变量性质）"
    1. 对固定阶数与秩 $r$ 的 $\mathbb{C}$ 上 $\lambda$-矩阵，其全部初等因子唯一决定全部不变因子；
    2. $\mathbb{C}$ 上两个同型 $\lambda$-矩阵等价，当且仅当它们有相同的秩和相同的初等因子。

!!! example math-env numbered "例 17.5.1（由初等因子反求标准形）"
    设 $4$ 阶 $\lambda$-矩阵 $A(\lambda)$ 的秩为 $3$，初等因子组为 $\lambda^2, \lambda^4, (\lambda - 1)^2, (\lambda - 1)^3, \lambda + 1$，求 $A(\lambda)$ 的 Smith 标准形。

    *解*：按不同一次因式分组降幂排列，每行补 $1$ 至 $r = 3$ 个：

    - $\lambda$：$\lambda^4,\ \lambda^2,\ 1$；
    - $\lambda - 1$：$(\lambda - 1)^3,\ (\lambda - 1)^2,\ 1$；
    - $\lambda + 1$：$\lambda + 1,\ 1,\ 1$。

    按列相乘得不变因子：$d_3(\lambda) = \lambda^4(\lambda - 1)^3(\lambda + 1)$，$d_2(\lambda) = \lambda^2(\lambda - 1)^2$，$d_1(\lambda) = 1$。故标准形为

    $$
    \operatorname{diag}\bigl(1,\ \lambda^2(\lambda - 1)^2,\ \lambda^4(\lambda - 1)^3(\lambda + 1),\ 0\bigr).
    $$

在实际计算中，求初等因子**不必**把 $\lambda$-矩阵完全化为满足整除链的 Smith 标准形，只需化为任意对角 $\lambda$-矩阵即可！这由以下引理和定理保证。

!!! lemma math-env numbered "引理 17.5.7"
    设首 $1$ 多项式 $f_i(\lambda), g_j(\lambda)$（$i, j = 1, 2$）满足 $(f_i(\lambda), g_j(\lambda)) = 1$，则：

    1. $(f_1(\lambda) g_1(\lambda), f_2(\lambda) g_2(\lambda)) = (f_1(\lambda), f_2(\lambda))(g_1(\lambda), g_2(\lambda))$；
    2. 对角 $\lambda$-矩阵 $\operatorname{diag}(f_1 g_1, f_2 g_2)$ 与 $\operatorname{diag}(f_2 g_1, f_1 g_2)$ 等价。

*证明*：(2) 两者的 $2$ 级行列式因子都是 $f_1 f_2 g_1 g_2$；由 (1)，两者的 $1$ 级行列式因子都等于 $(f_1, f_2)(g_1, g_2)$，故由推论 17.5.3 它们等价。$\square$

!!! theorem math-env numbered "定理 17.5.8（对角 $\lambda$-矩阵的初等因子定理）"
    设 $\mathbb{C}$ 上对角 $\lambda$-矩阵 $D(\lambda) = \operatorname{diag}(h_1(\lambda), \dots, h_r(\lambda), 0, \dots, 0)$（各 $h_i(\lambda) \neq 0$），则将每个非常数对角元 $h_i(\lambda)$ 分解为互不相同的一次因式方幂之积后，所得全部一次因式方幂的集合（计重数）恰为 $D(\lambda)$ 的全部初等因子。

*证明*：将每个 $h_i(\lambda)$ 分解为 $h_i(\lambda) = \prod_{j=1}^s (\lambda - \lambda_j)^{k_{ij}}$（允许 $k_{ij} = 0$）。对固定的 $\lambda - \lambda_1$，若存在相邻两项满足 $k_{i, 1} > k_{i+1, 1}$，利用引理 17.5.7 将 $(\lambda - \lambda_1)^{k_{i, 1}}$ 与 $(\lambda - \lambda_1)^{k_{i+1, 1}}$ 互换而保持其余因子不动，所得新对角矩阵与原矩阵等价。反复冒泡交换，可使 $\lambda - \lambda_1$ 的幂次沿主对角线递增。依次对 $\lambda - \lambda_2, \dots, \lambda - \lambda_s$ 作同样处理，最终得到与 $D(\lambda)$ 等价的 Smith 标准形，且这一过程中所有非零次一次因式方幂的全体保持不变。$\square$

下表总结了三组不变量的联系：

| 不变量 | 定义 | 相互关系 | 实用计算场景 |
| --- | --- | --- | --- |
| 行列式因子 $D_k(\lambda)$ | 所有非零 $k$ 阶子式的首 1 最大公因式 | $D_k = d_1 d_2 \cdots d_k$ | 从最高阶 $D_r$ 往下整除试算，适合理论证明 |
| 不变因子 $d_k(\lambda)$ | Smith 标准形的主对角元（满足 $d_k \mid d_{k+1}$） | $d_k = D_k / D_{k-1}$ | 最高次不变因子 $d_n$ 即为方阵的最小多项式 |
| 初等因子 $(\lambda - \lambda_i)^k$ | 非常数不变因子在 $\mathbb{C}$ 上的一次因式方幂 | 降幂排列补 1 按列相乘还原 $d_k$ | 只需化为任意对角阵即可读出，直接对应 Jordan 块 |

---

## 6. 数字矩阵相似的刻画

本节建立 $\lambda$-矩阵理论与数字矩阵相似理论之间的桥梁：两个数字方阵相似，当且仅当它们的特征矩阵作为 $\lambda$-矩阵等价。

### 6.1 特征矩阵与矩阵多项式的带余除法

!!! definition math-env numbered "定义 17.6.1（特征矩阵）"
    对 $n$ 阶数字方阵 $A$，称 $\lambda$-矩阵 $\lambda E - A$ 为 $A$ 的**特征矩阵（characteristic matrix）**。

任何 $\lambda$-矩阵 $A(\lambda)$ 都可按 $\lambda$ 的降幂写成以数字矩阵为系数的矩阵多项式：

$$
A(\lambda) = \lambda^m A_0 + \lambda^{m-1} A_1 + \dots + \lambda A_{m-1} + A_m,
$$

其中 $m = \max_{i, j} \deg a_{ij}(\lambda)$ 称为 $A(\lambda)$ 的次数，记作 $\deg A(\lambda)$。

!!! lemma math-env numbered "引理 17.6.1"
    设 $A, B$ 是 $n$ 阶数字方阵，若存在数字矩阵 $P_0, Q_0$ 使得 $\lambda E - A = P_0(\lambda E - B)Q_0$，则 $A$ 与 $B$ 相似。

*证明*：展开得 $\lambda E - A = \lambda P_0 Q_0 - P_0 B Q_0$。比较 $\lambda$ 的同次幂系数矩阵，得 $P_0 Q_0 = E$ 且 $A = P_0 B Q_0$，于是 $Q_0 = P_0^{-1}$ 且 $A = P_0 B P_0^{-1}$，故 $A$ 与 $B$ 相似。$\square$

!!! lemma math-env numbered "引理 17.6.2（关于 $\lambda E - A$ 的左右带余除法）"
    对 $n$ 阶数字方阵 $A$ 与任意 $n$ 阶 $\lambda$-矩阵 $U(\lambda)$，存在唯一的 $\lambda$-矩阵 $Q(\lambda), R(\lambda)$ 以及数字矩阵 $U_0, V_0$，使得

    $$
    U(\lambda) = (\lambda E - A) Q(\lambda) + U_0, \qquad U(\lambda) = R(\lambda)(\lambda E - A) + V_0.
    $$

*证明*：仅证左除法（右除法完全对称）。设 $U(\lambda) = \lambda^m D_0 + \lambda^{m-1} D_1 + \dots + D_m$。当 $m = 0$ 时取 $Q(\lambda) = O, U_0 = D_0$ 即可。当 $m > 0$ 时，设 $Q(\lambda) = \lambda^{m-1} Q_0 + \dots + Q_{m-1}$，代入 $U(\lambda) = (\lambda E - A)Q(\lambda) + U_0$ 并比较 $\lambda$ 的各次幂系数矩阵，唯一递推解出：

$$
Q_0 = D_0, \quad Q_k = D_k + A Q_{k-1} \ (1 \leqslant k \leqslant m - 1), \quad U_0 = D_m + A Q_{m-1}. \qquad \square
$$

### 6.2 相似与特征矩阵等价的充要条件

!!! theorem math-env numbered "定理 17.6.3（矩阵相似的充要条件）"
    数域 $\mathbb{F}$ 上两个 $n$ 阶数字方阵 $A$ 与 $B$ 相似，当且仅当它们的特征矩阵 $\lambda E - A$ 与 $\lambda E - B$ 在 $\mathbb{F}[\lambda]^{n \times n}$ 中等价。

*证明*：

**必要性**：若存在可逆数字阵 $T$ 使 $A = T^{-1} B T$，则 $\lambda E - A = T^{-1}(\lambda E - B)T$。因 $T^{-1}, T$ 也是可逆 $\lambda$-矩阵，由定理 17.5.4 知 $\lambda E - A \sim \lambda E - B$。

**充分性**：设 $\lambda E - A \sim \lambda E - B$，由定理 17.5.4 存在可逆 $\lambda$-矩阵 $U(\lambda), V(\lambda)$ 使

$$
\lambda E - A = U(\lambda)(\lambda E - B)V(\lambda). \tag{1}
$$

由引理 17.6.2，存在 $\lambda$-矩阵 $Q(\lambda), R(\lambda)$ 和数字矩阵 $U_0, V_0$ 使

$$
U(\lambda) = (\lambda E - A)Q(\lambda) + U_0, \qquad V(\lambda) = R(\lambda)(\lambda E - A) + V_0. \tag{2}
$$

将 (1) 改写为 $U(\lambda)^{-1}(\lambda E - A) = (\lambda E - B)V(\lambda)$，代入 (2) 的第二式并移项得

$$
\bigl(U(\lambda)^{-1} - (\lambda E - B)R(\lambda)\bigr)(\lambda E - A) = (\lambda E - B)V_0.
$$

右端次数不超过 $1$，而左端乘以首 $1$ 一次因子 $(\lambda E - A)$，比较最高次幂系数知 $T_0 := U(\lambda)^{-1} - (\lambda E - B)R(\lambda)$ 必为数字矩阵，且

$$
T_0(\lambda E - A) = (\lambda E - B)V_0. \tag{3}
$$

接下来证明 $T_0$ 可逆。由 $T_0$ 的定义左乘 $U(\lambda)$，再结合 (1) 和 (2) 的第一式：

$$
\begin{aligned}
E &= U(\lambda)T_0 + U(\lambda)(\lambda E - B)R(\lambda) \\
  &= \bigl((\lambda E - A)Q(\lambda) + U_0\bigr)T_0 + (\lambda E - A)V(\lambda)^{-1}R(\lambda) \\
  &= U_0 T_0 + (\lambda E - A)\bigl(Q(\lambda)T_0 + V(\lambda)^{-1}R(\lambda)\bigr).
\end{aligned}
$$

左端是 $0$ 次矩阵 $E$，若 $Q(\lambda)T_0 + V(\lambda)^{-1}R(\lambda) \neq O$，则右端次数至少为 $1$，矛盾。故 $Q(\lambda)T_0 + V(\lambda)^{-1}R(\lambda) = O$，从而 $U_0 T_0 = E$，即 $T_0^{-1} = U_0$。代入 (3) 得

$$
\lambda E - A = U_0(\lambda E - B)V_0.
$$

由引理 17.6.1，$A$ 与 $B$ 相似。$\square$

将特征矩阵 $\lambda E - A$ 的行列式因子、不变因子、初等因子直接称为数字矩阵 $A$（及对应线性变换 $\mathcal{A}$）的行列式因子、不变因子和初等因子。由于 $\det(\lambda E - A) = f_A(\lambda) \neq 0$，特征矩阵 $\lambda E - A$ 的秩恒为 $n$，于是：

- $A$ 恰有 $n$ 个不变因子 $d_1(\lambda), \dots, d_n(\lambda)$，且 $d_1(\lambda) d_2(\lambda) \cdots d_n(\lambda) = D_n(\lambda) = f_A(\lambda)$。

结合推论 17.5.3 和命题 17.5.6，立得：

!!! corollary math-env numbered "推论 17.6.4（相似不变量的完全性）"
    两个 $n$ 阶数字方阵 $A$ 与 $B$ 相似，当且仅当它们有相同的行列式因子（或等价地，相同的不变因子；在 $\mathbb{C}$ 上亦等价于相同的初等因子）。

---

## 7. Jordan 标准形的唯一性和计算

现在具备了全部工具，我们可以一步证明 Jordan 标准形的唯一性，把最小多项式、不变因子与对角化条件统一起来，并整理出一套可直接用于解题的计算流程。

### 7.1 Jordan 块的初等因子与 Jordan 标准形的唯一性

!!! lemma math-env numbered "引理 17.7.1（单个 Jordan 块的初等因子）"
    $n$ 阶 Jordan 块 $J_0 = J(\lambda_0, n)$ 的唯一初等因子是 $(\lambda - \lambda_0)^n$；反之，以 $(\lambda - \lambda_0)^n$ 为唯一初等因子的 Jordan 块只能是 $J(\lambda_0, n)$。

*证明*：$J_0$ 的特征矩阵为

$$
\lambda E - J_0 = \begin{pmatrix}
\lambda - \lambda_0 & & & \\
-1 & \lambda - \lambda_0 & & \\
& \ddots & \ddots & \\
& & -1 & \lambda - \lambda_0
\end{pmatrix}_{n \times n}.
$$

其 $n$ 级行列式因子为 $D_n(\lambda) = \det(\lambda E - J_0) = (\lambda - \lambda_0)^n$。划去第 $1$ 行和第 $n$ 列，剩下的 $(n-1)$ 阶子式是主对角元全为 $-1$ 的上三角阵，其值为 $(-1)^{n-1}$，故 $D_{n-1}(\lambda) = 1$。由整除关系得 $D_1 = \dots = D_{n-1} = 1$，从而不变因子为 $1, \dots, 1, (\lambda - \lambda_0)^n$，唯一的初等因子就是 $(\lambda - \lambda_0)^n$。反过来，不同的 Jordan 块对应的 $(\lambda - \lambda_0)^n$ 互不相同，故唯一对应。$\square$

!!! lemma math-env numbered "引理 17.7.2（Jordan 形矩阵与初等因子组的一一对应）"
    设 $n = k_1 + k_2 + \dots + k_s$，Jordan 形矩阵 $J = \operatorname{diag}\bigl(J(\lambda_1, k_1), \dots, J(\lambda_s, k_s)\bigr)$ 的初等因子组恰为

    $$
    \bigl\{(\lambda - \lambda_1)^{k_1},\ (\lambda - \lambda_2)^{k_2},\ \dots,\ (\lambda - \lambda_s)^{k_s}\bigr\}.
    $$

    反之，任意给定一组初等因子 $\{(\lambda - \lambda_1)^{k_1}, \dots, (\lambda - \lambda_s)^{k_s}\}$（其中 $\sum k_i = n$），在不计 Jordan 块排列次序的意义下，唯一确定一个 $n$ 阶 Jordan 形矩阵 $J = \operatorname{diag}\bigl(J(\lambda_1, k_1), \dots, J(\lambda_s, k_s)\bigr)$。

*证明*：由引理 17.7.1，每个块 $\lambda E_{k_i} - J(\lambda_i, k_i)$ 等价于对角阵 $\operatorname{diag}(1, \dots, 1, (\lambda - \lambda_i)^{k_i})$。分块拼合后，$\lambda E - J$ 等价于对角阵

$$
\operatorname{diag}\bigl(1, \dots, 1, (\lambda - \lambda_1)^{k_1}, \dots, 1, \dots, 1, (\lambda - \lambda_s)^{k_s}\bigr).
$$

由定理 17.5.8，后者的初等因子组即为 $\{(\lambda - \lambda_1)^{k_1}, \dots, (\lambda - \lambda_s)^{k_s}\}$。由引理 17.7.1 的一一对应性，反之亦然。$\square$

!!! theorem math-env numbered "定理 17.7.3（复方阵 Jordan 标准形的存在与唯一性）"
    在不计 Jordan 块排列次序的意义下，每个 $n$ 阶复方阵 $A$ 都相似于唯一的一个 Jordan 形矩阵 $J_A$，称为 $A$ 的 Jordan 标准形。

*证明*：求特征矩阵 $\lambda E - A$ 的全部初等因子，设为 $(\lambda - \lambda_1)^{k_1}, \dots, (\lambda - \lambda_s)^{k_s}$。由于不变因子之积等于特征多项式，有

$$
k_1 + k_2 + \dots + k_s = \deg \det(\lambda E - A) = n.
$$

据此构造 $n$ 阶 Jordan 形矩阵 $J = \operatorname{diag}\bigl(J(\lambda_1, k_1), \dots, J(\lambda_s, k_s)\bigr)$。由引理 17.7.2，$J$ 与 $A$ 具有完全相同的初等因子组，故由推论 17.6.4 得 $A$ 与 $J$ 相似（这给出了存在性的另一证明）。至于唯一性，若 $A$ 与某 Jordan 形矩阵 $J'$ 相似，则 $J'$ 与 $A$ 的初等因子组相同，由引理 17.7.2，不计块的顺序时 $J'$ 必与 $J$ 相同。$\square$

用线性变换表述，即：

!!! corollary math-env numbered "推论 17.7.4"
    设 $\mathcal{A}$ 是 $\mathbb{C}$ 上 $n$ 维线性空间 $V$ 的线性变换，则存在 $V$ 的一组基使 $\mathcal{A}$ 的矩阵为 Jordan 形矩阵，且在不计 Jordan 块排列次序时该矩阵由 $\mathcal{A}$ 唯一确定。

### 7.2 最小多项式与相似对角化的统一刻画

借助初等因子与 Jordan 标准形，最小多项式可以直接从不变因子中读出。

!!! proposition math-env numbered "命题 17.7.5（最小多项式等于最高次不变因子）"
    设 $A$ 是 $n$ 阶复方阵，则 $A$ 的最小多项式 $g_A(\lambda)$ 等于特征矩阵 $\lambda E - A$ 的最高次不变因子 $d_n(\lambda)$。

*证明*：设 $A$ 的 Jordan 标准形为 $J = \operatorname{diag}(J(\lambda_1, k_1), \dots, J(\lambda_s, k_s))$。由推论 17.3.7，$g_A(\lambda) = g_J(\lambda) = [(\lambda - \lambda_1)^{k_1}, \dots, (\lambda - \lambda_s)^{k_s}]$，即对每个不同特征值取其初等因子的最高次幂再相乘。按 5.3 节由初等因子还原不变因子的法则，这恰是 $J$（也是 $A$）的最高次不变因子 $d_n(\lambda)$。$\square$

!!! proposition math-env numbered "命题 17.7.6（复方阵相似对角化的等价刻画）"
    对 $\mathbb{C}$ 上 $n$ 阶方阵 $A$，以下五个命题等价：

    1. $A$ 可相似对角化；
    2. $A$ 的每个特征值的特征子空间等于其根子空间（即每个特征值的几何重数等于代数重数）；
    3. $A$ 的全部初等因子都是一次多项式；
    4. $A$ 的全部不变因子都没有重根；
    5. $A$ 的最小多项式 $g_A(\lambda)$ 是互素一次因式的乘积（无重根）。

### 7.3 Jordan 标准形与过渡矩阵 $P$ 的实用计算方法

在具体解题中，求复方阵 $A$ 的 Jordan 标准形 $J$ 与可逆过渡矩阵 $P$（满足 $P^{-1} A P = J$，即 $A P = P J$）通常分两步进行。

**第一步：确定 Jordan 标准形 $J$**

- **方法 A（特征矩阵初等变换法）**：写出 $\lambda E - A$，通过初等变换将其化为对角阵（不必化到标准形），将各非常数对角元分解为一次因式方幂，即得全部初等因子，每个 $(\lambda - \lambda_i)^{k_i}$ 直接对应一个 Jordan 块 $J(\lambda_i, k_i)$。
- **方法 B（秩公式法，适合小阶矩阵或已知特征值时）**：先求特征值 $\lambda_i$ 及其代数重数 $r_i$。对每个特征值 $\lambda_0$，记 $N_k = \operatorname{rank}(A - \lambda_0 E)^k$（约定 $N_0 = n$）。直接对 Jordan 块计算幂次的秩可知：
    - 属于 $\lambda_0$ 的 Jordan 块总个数为 $n - N_1 = \dim \ker(A - \lambda_0 E)$；
    - 阶数不小于 $k$ 的 Jordan 块个数为 $N_{k-1} - N_k$；
    - 恰好为 $k$ 阶的 Jordan 块个数为

        $$
        m_k(\lambda_0) = N_{k-1} - 2N_k + N_{k+1} \qquad (k \geqslant 1).
        $$

**第二步：求过渡矩阵 $P$（即 Jordan 基）**

设 $P = (p_1, p_2, \dots, p_n)$。对每个 $k$ 阶下三角 Jordan 块 $J(\lambda_0, k)$，设其对应的 $k$ 列为 $p_1, p_2, \dots, p_k$，将 $AP = PJ$ 按列展开得递推链：

$$
(A - \lambda_0 E)p_1 = p_2, \quad (A - \lambda_0 E)p_2 = p_3, \quad \dots, \quad (A - \lambda_0 E)p_{k-1} = p_k, \quad (A - \lambda_0 E)p_k = \theta.
$$

求解时可从链头往链尾找，即取 $p_1 \in \ker(A - \lambda_0 E)^k \setminus \ker(A - \lambda_0 E)^{k-1}$，再依次计算 $p_2 = (A - \lambda_0 E)p_1, \dots, p_k = (A - \lambda_0 E)^{k-1}p_1$；若有多个同特征值的块，需保证各条链的链尾向量 $p_k$ 在 $\ker(A - \lambda_0 E)$ 中线性无关（此时整组基自然线性无关）。

!!! example math-env numbered "例 17.7.1（求 Jordan 标准形及过渡矩阵 $P$）"
    求矩阵

    $$
    A = \begin{pmatrix} -1 & -2 & 6 \\ -1 & 0 & 3 \\ -1 & -1 & 4 \end{pmatrix}
    $$

    的 Jordan 标准形 $J$，并求一个可逆矩阵 $P$ 使得 $P^{-1} A P = J$。

    *解*：**第一步（用特征矩阵求初等因子与 $J$）**

    $$
    \begin{aligned}
    \lambda E - A &= \begin{pmatrix} \lambda + 1 & 2 & -6 \\ 1 & \lambda & -3 \\ 1 & 1 & \lambda - 4 \end{pmatrix}
    \xrightarrow{\substack{R_1 \leftrightarrow R_2 \\ R_2 - (\lambda+1)R_1 \\ R_3 - R_1}}
    \begin{pmatrix} 1 & \lambda & -3 \\ 0 & 2 - \lambda(\lambda+1) & 3\lambda - 3 \\ 0 & 1 - \lambda & \lambda - 1 \end{pmatrix} \\
    &\xrightarrow{\substack{C_2 - \lambda C_1 \\ C_3 + 3C_1}}
    \begin{pmatrix} 1 & 0 & 0 \\ 0 & -(\lambda - 1)(\lambda + 2) & 3(\lambda - 1) \\ 0 & -(\lambda - 1) & \lambda - 1 \end{pmatrix}
    \xrightarrow{\substack{R_2 \leftrightarrow R_3 \\ C_3 + C_2}}
    \begin{pmatrix} 1 & 0 & 0 \\ 0 & -(\lambda - 1) & 0 \\ 0 & -(\lambda - 1)(\lambda + 2) & -(\lambda - 1)^2 \end{pmatrix} \\
    &\xrightarrow{\substack{R_3 - (\lambda+2)R_2 \\ -R_2,\ -R_3}}
    \begin{pmatrix} 1 & 0 & 0 \\ 0 & \lambda - 1 & 0 \\ 0 & 0 & (\lambda - 1)^2 \end{pmatrix}.
    \end{aligned}
    $$

    因此 $A$ 的初等因子为 $\lambda - 1$ 与 $(\lambda - 1)^2$，故 Jordan 标准形为

    $$
    J = \begin{pmatrix} 1 & 0 & 0 \\ 1 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}.
    $$

    **第二步（求过渡矩阵 $P = (p_1, p_2, p_3)$）**

    记 $B = A - E = \begin{pmatrix} -2 & -2 & 6 \\ -1 & -1 & 3 \\ -1 & -1 & 3 \end{pmatrix}$，由 $AP = PJ$ 得

    $$
    B p_1 = p_2, \qquad B p_2 = \theta, \qquad B p_3 = \theta.
    $$

    易见 $\operatorname{rank} B = 1$ 且 $B^2 = O$。任取 $p_1 \notin \ker B$，例如取 $p_1 = (-1, 0, 0)^T$，则

    $$
    p_2 = B p_1 = (2, 1, 1)^T \in \ker B.
    $$

    $\ker B$ 由方程 $x_1 + x_2 - 3x_3 = 0$ 定义，维数为 $2$，再取与 $p_2$ 线性无关的解向量 $p_3 = (1, -1, 0)^T \in \ker B$。令

    $$
    P = (p_1, p_2, p_3) = \begin{pmatrix} -1 & 2 & 1 \\ 0 & 1 & -1 \\ 0 & 1 & 0 \end{pmatrix},
    $$

    计算得 $\det P = -1 \neq 0$，故 $P$ 可逆，且直接验证满足 $AP = PJ$，即 $P^{-1} A P = J$。

---

## 参考资料

1. 盛为民、李方主编：《高等代数与解析几何》（下册），科学出版社，2024 年第 1 版，第 7 章（7.1–7.7 节，第 165–216 页）。
