---
title: 离散最小二乘、QR 分解与复合梯形公式
up: index.md
tags:
  - 数值分析
  - 最小二乘
  - 数值积分
---

# 第 11 讲：离散最小二乘、QR 分解与复合梯形公式

> 本讲承接第 10 讲的 $L^2$ 逼近理论，先给出 Bessel 不等式与 Parseval 恒等式；随后将连续最小二乘推广到只含有限采样点的离散最小二乘，说明为何应避免直接求解法方程，并借助 Gram-Schmidt 正交化导出薄 QR 分解解法与 Hadamard 不等式；最后进入数值积分，用差商余项与积分中值定理严格推导复合梯形公式的二阶误差界。

---

## Bessel 不等式与 Parseval 恒等式

设 $\{q_1, \dots, q_{n+1}\}$ 是 $\mathcal{P}_n$ 关于 $L^2$ 内积 $\langle f, g \rangle = \int_a^b fg\,dx$ 的标准正交基，则 $f$ 在 $\mathcal{P}_n$ 上的最佳平方逼近为正交投影 $p_* = \sum_{i=1}^{n+1} \langle f, q_i \rangle q_i$。

> [!IMPORTANT]
> **Theorem 11.1（Bessel 不等式与 Parseval 恒等式）**
>
> 1. **Bessel 不等式**：对任意有限标准正交组 $\{q_1, \dots, q_{n+1}\}$，有
>
>     $$
>     \sum_{i=1}^{n+1} |\langle f, q_i \rangle|^2 \le \|f\|_2^2.
>     $$
>
> 2. **Parseval 恒等式**：若 $\{q_i\}_{i=1}^{\infty}$ 为 $L^2[a, b]$ 的完备标准正交基，则等号在无穷级数意义下成立：
>
>     $$
>     \sum_{i=1}^{\infty} |\langle f, q_i \rangle|^2 = \|f\|_2^2.
>     $$

*证明（Bessel 不等式）*：因 $f - p_* \perp \mathcal{P}_n$ 且 $p_* \in \mathcal{P}_n$，有 $\langle f - p_*, p_* \rangle = 0$，由勾股定理得

$$
\|f - p_*\|_2^2 + \|p_*\|_2^2 = \|f\|_2^2 \implies \|p_*\|_2^2 \le \|f\|_2^2.
$$

利用标准正交性 $\langle q_i, q_j \rangle = \delta_{ij}$ 展开左端：

$$
\|p_*\|_2^2
= \left\langle \sum_{i=1}^{n+1} \langle f, q_i \rangle q_i,\; \sum_{j=1}^{n+1} \langle f, q_j \rangle q_j \right\rangle
= \sum_{i, j = 1}^{n+1} \langle f, q_i \rangle \langle f, q_j \rangle \delta_{ij}
= \sum_{i=1}^{n+1} |\langle f, q_i \rangle|^2.
$$

代回即得证。$\square$

---

## 离散最小二乘与 QR 分解

### 从连续内积到离散最小二乘

在实际问题中，往往只能测得函数在 $m$ 个采样点 $x_1, x_2, \dots, x_m \in [a, b]$（$m \gg n$）上的取值 $f(x_1), \dots, f(x_m)$，无法直接计算连续积分 $\int_a^b |f - p|^2\,dx$。此时改用加权离散 2-范数（权系数 $w_j > 0$）逼近积分，形成**离散最小二乘（discrete least squares）**问题：寻找 $p_* \in \mathcal{P}_n$ 使得

$$
\sum_{j=1}^{m} w_j \bigl|f(x_j) - p_*(x_j)\bigr|^2
= \min_{p \in \mathcal{P}_n} \sum_{j=1}^{m} w_j \bigl|f(x_j) - p(x_j)\bigr|^2.
$$

取 $\mathcal{P}_n$ 的一组基 $\{g_1, \dots, g_{n+1}\}$，设 $p(x) = \sum_{i=1}^{n+1} c_i g_i(x)$。把权重 $w_j^{1/2}$ 吸收到向量与矩阵中：定义右端向量 $\vec{b} \in \mathbb{R}^m$ 与**设计矩阵（design matrix）** $A \in \mathbb{R}^{m \times (n+1)}$：

$$
b_j = w_j^{1/2} f(x_j), \qquad A_{ji} = w_j^{1/2} g_i(x_j),
\qquad 1 \le j \le m,\; 1 \le i \le n + 1.
$$

离散最小二乘问题随即转化为标准的线性最小二乘问题（称 $\vec{b} - A\vec{c}$ 为**残差（residual）**）：

$$
\min_{\vec{c} \in \mathbb{R}^{n+1}} \|\vec{b} - A\vec{c}\|_2^2.
$$

当 $A$ 列满秩（$\mathrm{rank}(A) = n + 1$）时，它等价于**法方程（normal equation）** $A^T A \vec{c} = A^T \vec{b}$。但在数值计算中，直接构造并求解法方程有两大隐患：

1. 若选用幂基 $\{1, x, \dots, x^n\}$ 在 $[0, 1]$ 上做连续最小二乘，Gram 矩阵 $G_{ij} = \int_0^1 x^{i+j-2}\,dx = \dfrac{1}{i + j - 1}$ 恰好是高度病态的 Hilbert 矩阵；
2. 构造 $A^T A$ 会把条件数平方：$\kappa_2(A^T A) = \kappa_2(A)^2$，放大舍入误差。

### 薄 QR 分解与最小二乘求解

更稳健的做法是对列满秩长矩阵 $A \in \mathbb{R}^{m \times (n+1)}$（$m > n + 1$）作**薄 QR 分解（thin QR decomposition）**：

$$
A = QR, \qquad Q = [\vec{q}_1, \dots, \vec{q}_{n+1}] \in \mathbb{R}^{m \times (n+1)},\quad R \in \mathbb{R}^{(n+1) \times (n+1)},
$$

其中 $Q$ 的列向量两两标准正交（$Q^T Q = I$），$R$ 为对角元为正的上三角矩阵。

从概念上，QR 分解可以直接由对 $A = [\vec{a}_1, \dots, \vec{a}_{n+1}]$ 各列做 Gram-Schmidt 正交化得到：先令 $\tilde{\vec{q}}_1 = \vec{a}_1$，$\tilde{\vec{q}}_k = \vec{a}_k - \sum_{j=1}^{k-1} \frac{\langle \vec{a}_k, \tilde{\vec{q}}_j \rangle}{\|\tilde{\vec{q}}_j\|_2^2}\tilde{\vec{q}}_j$，反解出 $\vec{a}_k$ 关于 $\{\tilde{\vec{q}}_1, \dots, \tilde{\vec{q}}_k\}$ 的上三角线性组合，再将每列单位化 $\vec{q}_k = \tilde{\vec{q}}_k / \|\tilde{\vec{q}}_k\|_2$，同时把伸缩因子 $\|\tilde{\vec{q}}_k\|_2$ 乘入 $R$ 的对应行（使 $R_{kk} = \|\tilde{\vec{q}}_k\|_2 > 0$）。

有了 $A = QR$，最小二乘问题 $\min_{\vec{c}} \|\vec{b} - A\vec{c}\|_2$ 可以从几何与代数两个等价角度瞬间解出：

- **正交投影角度**：$A\vec{c}$ 在列空间 $R(A) = \mathrm{span}\{\vec{q}_1, \dots, \vec{q}_{n+1}\}$ 中取到离 $\vec{b}$ 最近的点，即正交投影 $A\vec{c} = \sum_{i=1}^{n+1} \langle \vec{b}, \vec{q}_i \rangle \vec{q}_i = QQ^T \vec{b}$。代入 $A = QR$ 并左乘 $Q^T$，得上三角方程组

    $$
    R\vec{c} = Q^T \vec{b}.
    $$

- **勾股分解角度**：把 $\vec{b}$ 拆为 $\vec{b} = \vec{b}_\parallel + \vec{b}_\perp$，其中 $\vec{b}_\parallel = QQ^T \vec{b} \in R(A)$，$\vec{b}_\perp = (I - QQ^T)\vec{b} \perp R(A)$。利用正交列矩阵保 2-范数（$\|Q\vec{v}\|_2 = \|\vec{v}\|_2$）：

    $$
    \begin{aligned}
    \|\vec{b} - A\vec{c}\|_2^2
    &= \|\vec{b}_\perp\|_2^2 + \|\vec{b}_\parallel - A\vec{c}\|_2^2 \\
    &= \|\vec{b}_\perp\|_2^2 + \bigl\|Q(Q^T \vec{b} - R\vec{c})\bigr\|_2^2
    = \|\vec{b}_\perp\|_2^2 + \|Q^T \vec{b} - R\vec{c}\|_2^2.
    \end{aligned}
    $$

    令第二项为零，同样得到 $R\vec{c} = Q^T \vec{b}$，回代即可求得 $\vec{c}$，全程不构造 $A^T A$。

---

## Hadamard 不等式

借助方阵的 QR 分解，可以极简洁地证明行列式的 **Hadamard 不等式（Hadamard inequality）**。

> [!IMPORTANT]
> **Theorem 11.2（Hadamard 不等式）**
>
> 设方阵 $A = [\vec{a}_1, \vec{a}_2, \dots, \vec{a}_n] \in \mathbb{R}^{n \times n}$，则
>
> $$
> |\det A| \le \|\vec{a}_1\|_2\,\|\vec{a}_2\|_2 \cdots \|\vec{a}_n\|_2.
> $$

几何上，$|\det A|$ 是由列向量 $\vec{a}_1, \dots, \vec{a}_n$ 张成的 $n$ 维平行多面体体积，它不超过各棱长相同、彼此正交的长方体体积 $\prod_{i=1}^{n} \|\vec{a}_i\|_2$。

*证明*：若 $A$ 奇异则左端为 $0$，不等式平凡成立；下设 $A$ 可逆，作 QR 分解 $A = QR$，其中 $Q$ 为正交阵（$|\det Q| = 1$），$R$ 的对角元为 Gram-Schmidt 未单位化正交向量 $\tilde{\vec{q}}_i$ 的长度 $\|\tilde{\vec{q}}_i\|_2$。于是

$$
|\det A| = |\det Q|\,|\det R| = \prod_{i=1}^{n} \|\tilde{\vec{q}}_i\|_2.
$$

因为 $\tilde{\vec{q}}_i = \vec{a}_i - P_{\mathrm{span}\{\tilde{\vec{q}}_1, \dots, \tilde{\vec{q}}_{i-1}\}} \vec{a}_i$ 是 $\vec{a}_i$ 减去正交投影后的垂直分量，必满足 $\|\tilde{\vec{q}}_i\|_2 \le \|\vec{a}_i\|_2$，代回即得证。$\square$

将不等式平方立得 Gram 矩阵行列式界：$\det(A^T A) = (\det A)^2 \le \prod_{i=1}^{n} \|\vec{a}_i\|_2^2$。推广到函数空间的 Gram 矩阵 $G_{ij} = \langle g_j, g_i \rangle = \int_a^b g_j g_i\,dx$（$1 \le i, j \le n + 1$），同样有

$$
|\det G| \le \|g_1\|_2^2\,\|g_2\|_2^2 \cdots \|g_{n+1}\|_2^2.
$$

---

## 数值积分：复合梯形公式

**数值积分（numerical quadrature）**研究如何用有限个节点上的函数值加权近似定积分 $\int_a^b f(x)\,dx$。在网格剖分 $a = x_0 < x_1 < \cdots < x_N = b$（步长 $h_i = x_{i+1} - x_i$，$h = \max_i h_i$）上：

- **Riemann 和**：$\int_a^b f\,dx \approx \sum_{i=0}^{N-1} f(x_i) h_i$；
- **复合梯形公式（composite trapezoidal rule）**：在每个子区间 $[x_i, x_{i+1}]$ 上用连接两端点的线性插值 $p_1(x)$ 代替 $f(x)$ 并精确积分：

    $$
    \int_a^b f(x)\,dx \approx \sum_{i=0}^{N-1} h_i\,\frac{f(x_i) + f(x_{i+1})}{2}.
    $$

### 局部与全局误差推导

> [!IMPORTANT]
> **Theorem 11.3（梯形公式的局部与全局误差）**
>
> 设 $f \in C^2[a, b]$。
>
> 1. 在单个子区间 $[x_i, x_{i+1}]$ 上，存在 $\eta \in (x_i, x_{i+1})$ 使得
>
>     $$
>     \int_{x_i}^{x_{i+1}} f(x)\,dx - h_i\,\frac{f(x_i) + f(x_{i+1})}{2} = -\frac{h_i^3}{12} f''(\eta).
>     $$
>
> 2. 在整个区间 $[a, b]$ 上（记 $h = \max_i h_i$），复合梯形公式满足二阶全局误差界：
>
>     $$
>     \left|\int_a^b f(x)\,dx - \sum_{i=0}^{N-1} h_i\,\frac{f(x_i) + f(x_{i+1})}{2}\right|
>     \le \frac{b - a}{12}\,h^2\,\|f''\|_\infty.
>     $$

*证明*：在 $[x_i, x_{i+1}]$ 上，记 $p_1(x)$ 为 $f$ 的两点线性插值，则梯形面积恰好等于 $\int_{x_i}^{x_{i+1}} p_1(x)\,dx$，故局部误差为 $\int_{x_i}^{x_{i+1}} \bigl(f(x) - p_1(x)\bigr)\,dx$。

这里有一个值得注意的细节：如果直接代入 $f(x) - p_1(x) = \frac{1}{2}f''(\xi(x))(x - x_i)(x - x_{i+1})$，由于中值点 $\xi(x)$ 随 $x$ 变化，不好直接对它用积分中值定理。改用第 6 讲的**差商余项形式**：

$$
f(x) - p_1(x) = f[x, x_i, x_{i+1}](x - x_i)(x - x_{i+1}).
$$

因为 $g(x) = f[x, x_i, x_{i+1}]$ 连续，而权函数 $w(x) = (x - x_i)(x - x_{i+1}) \le 0$ 在 $[x_i, x_{i+1}]$ 上不变号，可直接应用**加权积分中值定理**（存在 $\xi \in (x_i, x_{i+1})$ 使得 $\int g w\,dx = g(\xi)\int w\,dx$），再由二阶差商中值定理记 $f[\xi, x_i, x_{i+1}] = \frac{1}{2}f''(\eta)$：

$$
\int_{x_i}^{x_{i+1}} (f - p_1)\,dx
= \frac{1}{2}f''(\eta)\int_{x_i}^{x_{i+1}} (x - x_i)(x - x_{i+1})\,dx.
$$

作换元 $x = (1 - t)x_i + t x_{i+1}$（$t \in [0, 1]$，$dx = h_i\,dt$，$x - x_i = t h_i$，$x - x_{i+1} = -(1 - t)h_i$）：

$$
\int_{x_i}^{x_{i+1}} (x - x_i)(x - x_{i+1})\,dx
= -h_i^3 \int_0^1 t(1 - t)\,dt = -h_i^3 \left(\frac{1}{2} - \frac{1}{3}\right) = -\frac{h_i^3}{6}.
$$

代回即得局部误差 $-\dfrac{h_i^3}{12} f''(\eta)$。对所有子区间求和并取绝对值：

$$
\left|\int_a^b f\,dx - \sum_{i=0}^{N-1} h_i\,\frac{f(x_i) + f(x_{i+1})}{2}\right|
\le \sum_{i=0}^{N-1} \frac{h_i^3}{12}\|f''\|_{\infty, [x_i, x_{i+1}]}
\le \frac{h^2}{12}\|f''\|_\infty \sum_{i=0}^{N-1} h_i
= \frac{b - a}{12}\,h^2\,\|f''\|_\infty.
$$

（在均匀网格 $h_i = h = \frac{b - a}{N}$ 上，也可直接由 $N \cdot \frac{h^3}{12} = \frac{b - a}{12} h^2$ 得到相同结论。）$\square$

---

## 参考资料

1. 课堂手写笔记：`Dec-3-2026.pdf`（本讲全部内容取自课堂板书，包括 Bessel 不等式与 Parseval 恒等式、离散最小二乘与法方程、薄 QR 分解、Hadamard 不等式及复合梯形公式误差证明；修正了第 4 页离散最小二乘展开中内层求和上限的笔误 $m \to n + 1$ 以及第 7 页对角缩放矩阵右下角指标笔误 $\|q_2\|_2 \to \|q_{n+1}\|_2$）。
2. 课程讲义：Qinghai Zhang, *Notes on Numerical Analysis and Numerical Methods for Differential Equations* (Spring 2026)（用于核对术语译名与数值积分余项表述）。
