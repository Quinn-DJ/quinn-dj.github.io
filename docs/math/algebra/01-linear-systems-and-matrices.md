---
title: 线性方程组与矩阵
up: index.md
tags:
  - 高等代数
  - 线性方程组
  - 矩阵
---

# 第1章：线性方程组与矩阵

> 本章从数域上一般线性方程组的求解出发，将中学阶段零散的消元技巧规范为 Gauss 消元法，再引入矩阵与初等行变换来简化表述，最后建立矩阵的基本代数运算，为后续的行列式、秩与线性空间理论打下计算与记号基础。

!!! note math-env unnumbered "记号约定"
    若无特别说明，本章采用以下记号：

    - $\mathbb{F}$ 表示一个给定的数域（如 $\mathbb{Q}, \mathbb{R}, \mathbb{C}$）。
    - $\mathbb{F}^{m \times n}$ 表示数域 $\mathbb{F}$ 上全体 $m \times n$ 矩阵构成的集合。
    - $O_{m \times n}$（简记为 $O$）表示 $m \times n$ 零矩阵，$E_n$（简记为 $E$）表示 $n$ 阶单位阵。
    - $\operatorname{diag}(\lambda_1, \lambda_2, \dots, \lambda_n)$ 表示主对角线元素依次为 $\lambda_1, \lambda_2, \dots, \lambda_n$ 的 $n$ 阶对角阵。
    - $R_{ij}, kR_i, R_i + kR_j$ 表示矩阵的三类初等行变换；$C_{ij}, kC_i, C_i + kC_j$ 表示相应的三类初等列变换。
    - $A^T$ 表示矩阵 $A$ 的转置矩阵。

---

## 1. 求解线性方程组的 Gauss 消元法

### 1.1 线性方程组的基本概念与初等变换

设 $m, n$ 为正整数，数域 $\mathbb{F}$ 上含 $m$ 个方程的 $n$ 元**线性方程组（system of linear equations）**一般写为

$$
\begin{cases}
a_{11}x_1 + a_{12}x_2 + \dots + a_{1n}x_n = b_1, \\
a_{21}x_1 + a_{22}x_2 + \dots + a_{2n}x_n = b_2, \\
\qquad\qquad\qquad \vdots \\
a_{m1}x_1 + a_{m2}x_2 + \dots + a_{mn}x_n = b_m,
\end{cases}
\tag{1.1}
$$

其中 $x_1, x_2, \dots, x_n$ 为未知量，$a_{ij} \in \mathbb{F}$ 称为第 $i$ 个方程中未知量 $x_j$ 的**系数（coefficient）**，$b_i \in \mathbb{F}$ 称为第 $i$ 个方程的**常数项（constant term）**（$1 \leqslant i \leqslant m,\ 1 \leqslant j \leqslant n$）。

- **解与解集**：若 $c_1, c_2, \dots, c_n \in \mathbb{F}$ 满足将 $x_j = c_j$（$j=1,\dots,n$）代入 (1.1) 后每个等式都成立，则称 $(c_1, c_2, \dots, c_n)$ 为方程组 (1.1) 的一个解；全体解构成的集合称为**解集（solution set）**。
- **齐次与非齐次**：当 $b_1 = b_2 = \dots = b_m = 0$ 时，称 (1.1) 为**齐次线性方程组（homogeneous linear system）**；否则称为**非齐次线性方程组（nonhomogeneous linear system）**。
- **同解方程组**：数域 $\mathbb{F}$ 上具有相同未知量个数的两个线性方程组，如果解集相同，则称它们**同解（equivalent）**。

求解 (1.1) 的基本思路，是反复施行保持解集不变的变形，把方程组化为容易直接读出解的形状。这类变形归结为三类**初等变换（elementary operations）**：

| 变换名称 | 具体操作 | 说明 |
|----------|----------|------|
| 互换 | 交换第 $i$ 个与第 $j$ 个方程的位置；或交换所有方程中第 $s$ 项与第 $t$ 项的位置 | 项互换相当于重排未知量次序，常数项不参与交换 |
| 数乘 | 用非零常数 $k \in \mathbb{F}$ 乘第 $i$ 个方程的两端 | 要求 $k \neq 0$，否则会丢失方程信息 |
| 倍加 | 将第 $i$ 个方程乘常数 $k \in \mathbb{F}$ 后加到第 $j$ 个方程上（$i \neq j$） | 第 $i$ 个方程保持不变，仅替换第 $j$ 个方程 |

!!! lemma math-env numbered "引理 1.1（初等变换保持同解性）"
    线性方程组作任意一次初等变换后，所得新方程组与原方程组同解。

*证明要点*：对任意一组满足原方程组的数 $(c_1, \dots, c_n)$，直接验证可知它也满足变换后的方程组，因此原方程组的解集包含于新方程组的解集。另一方面，三类初等变换均可逆：互换的逆是其自身，乘以 $k \neq 0$ 的逆是乘以 $k^{-1}$，第 $i$ 个方程乘 $k$ 加到第 $j$ 个方程的逆是将第 $i$ 个方程乘 $-k$ 加到第 $j$ 个方程。由此反向包含同样成立，故两者解集相等。

### 1.2 阶梯形方程组与解的存在性判定

利用上述三类初等变换，任何线性方程组都可以化为上三角阶梯状的同解方程组。

!!! theorem math-env numbered "定理 1.1（化为阶梯形方程组）"
    数域 $\mathbb{F}$ 上任意线性方程组 (1.1)（不计未知量次序的重排）均与如下形式的**阶梯形线性方程组（echelon linear system）**同解：

    $$
    \begin{cases}
    b_{11}x_1 + b_{12}x_2 + \dots + b_{1r}x_r + \dots + b_{1n}x_n = c_1, \\
    \phantom{b_{11}x_1 + {}} b_{22}x_2 + \dots + b_{2r}x_r + \dots + b_{2n}x_n = c_2, \\
    \qquad\qquad\qquad\qquad\ \ \ddots \\
    \phantom{b_{11}x_1 + b_{12}x_2 + \dots + {}} b_{rr}x_r + \dots + b_{rn}x_n = c_r, \\
    \phantom{b_{11}x_1 + b_{12}x_2 + \dots + b_{rr}x_r + \dots + {}} 0 = c_{r+1}, \\
    \phantom{b_{11}x_1 + b_{12}x_2 + \dots + b_{rr}x_r + \dots + {}} 0 = 0, \\
    \qquad\qquad\qquad\qquad\ \ \vdots \\
    \phantom{b_{11}x_1 + b_{12}x_2 + \dots + b_{rr}x_r + \dots + {}} 0 = 0,
    \end{cases}
    \tag{1.2}
    $$

    其中 $0 \leqslant r \leqslant \min\{m, n\}$，且主对角元 $b_{11}, b_{22}, \dots, b_{rr}$ 均非零。约定 $r = 0$ 时左端所有系数均为 $0$；$r = m$ 时不出现 $0 = c_{r+1}$ 与 $0 = 0$ 的方程。

*证明要点*：对方程个数 $m$ 施数学归纳法。

- 当 $m = 1$ 时，若左端系数全为 $0$，则已为 $r = 0$ 的阶梯形；若存在非零系数，交换该项至第 $1$ 项即得 $r = 1$ 的阶梯形。
- 设结论对 $m = k$ 成立，考察 $m = k + 1$ 的方程组。若左端所有系数均为 $0$，将某个非零常数项所在方程（若存在）换至第 $1$ 行并用倍加消去其余常数项，即得 $r = 0$ 的阶梯形。若左端存在非零系数，通过方程互换与项互换可使新方程组满足 $a_{11} \neq 0$。对 $i = 2, \dots, m$ 依次实施倍加变换“第 $i$ 个方程 $+ \bigl(-a_{i1}/a_{11}\bigr) \times$ 第 $1$ 个方程”，消去后 $k$ 个方程中的 $x_1$：

    $$
    \begin{cases}
    a_{11}x_1 + a_{12}x_2 + \dots + a_{1n}x_n = b_1, \\
    \phantom{a_{11}x_1 + {}} a_{22}^{(1)}x_2 + \dots + a_{2n}^{(1)}x_n = b_2^{(1)}, \\
    \qquad\qquad\qquad \vdots \\
    \phantom{a_{11}x_1 + {}} a_{m2}^{(1)}x_2 + \dots + a_{mn}^{(1)}x_n = b_m^{(1)},
    \end{cases}
    $$

    其中 $a_{ij}^{(1)} = a_{ij} - \dfrac{a_{i1}}{a_{11}}a_{1j}$。后 $k$ 个方程构成含 $k$ 个方程的线性方程组，由归纳假设可化为阶梯形，与第 $1$ 个方程合在一起即为 (1.2) 的形式。

在 (1.2) 的基础上，先用数乘将各主元 $b_{ii}$ 化为 $1$，再自下而上用倍加消去 $x_r, x_{r-1}, \dots, x_2$ 在其上方方程中的项，即得到更简洁的标准形状。

!!! corollary math-env numbered "推论 1.1（简化阶梯形方程组）"
    数域 $\mathbb{F}$ 上任意线性方程组 (1.1)（不计未知量次序的重排）均与如下**简化阶梯形方程组（reduced echelon linear system）**同解：

    $$
    \begin{cases}
    x_1 \phantom{{}+ x_2 + \dots + x_r} + c_{1,r+1}x_{r+1} + \dots + c_{1n}x_n = d_1, \\
    \phantom{x_1 + {}} x_2 \phantom{{}+ \dots + x_r} + c_{2,r+1}x_{r+1} + \dots + c_{2n}x_n = d_2, \\
    \qquad\qquad\ \ \ddots \\
    \phantom{x_1 + x_2 + \dots + {}} x_r + c_{r,r+1}x_{r+1} + \dots + c_{rn}x_n = d_r, \\
    \phantom{x_1 + x_2 + \dots + x_r + c_{r,r+1}x_{r+1} + \dots + {}} 0 = d_{r+1}, \\
    \phantom{x_1 + x_2 + \dots + x_r + c_{r,r+1}x_{r+1} + \dots + {}} 0 = 0, \\
    \qquad\qquad\qquad\qquad\quad\ \vdots \\
    \phantom{x_1 + x_2 + \dots + x_r + c_{r,r+1}x_{r+1} + \dots + {}} 0 = 0,
    \end{cases}
    \tag{1.3}
    $$

    其中 $0 \leqslant r \leqslant \min\{m, n\}$。

由 (1.3) 可以直接判断方程组有无解，并在有解时写出全部解。

!!! theorem math-env numbered "定理 1.2（线性方程组解的判定与通解结构）"
    设数域 $\mathbb{F}$ 上的线性方程组 (1.1) 与简化阶梯形方程组 (1.3) 同解，则：

    1. 方程组 (1.1) 有解当且仅当 $r = m$，或者 $r < m$ 且 $d_{r+1} = 0$（特别地，当 $r = n$ 且不存在 $0 = d_{r+1} \neq 0$ 时必有解）；方程组无解当且仅当 $r < m$ 且 $d_{r+1} \neq 0$。
    2. 当方程组有解时：
        - 有**唯一解**当且仅当 $r = n$，此时唯一解为 $x_1 = d_1,\ x_2 = d_2,\ \dots,\ x_n = d_n$。
        - 有**无穷多解**当且仅当 $r < n$，此时全部解（即**通解（general solution）**）可表示为

            $$
            \begin{cases}
            x_1 = d_1 - c_{1,r+1}t_1 - c_{1,r+2}t_2 - \dots - c_{1n}t_{n-r}, \\
            x_2 = d_2 - c_{2,r+1}t_1 - c_{2,r+2}t_2 - \dots - c_{2n}t_{n-r}, \\
            \qquad\qquad\qquad\qquad\vdots \\
            x_r = d_r - c_{r,r+1}t_1 - c_{r,r+2}t_2 - \dots - c_{rn}t_{n-r}, \\
            x_{r+1} = t_1,\quad x_{r+2} = t_2,\quad \dots,\quad x_n = t_{n-r},
            \end{cases}
            $$

            其中 $t_1, t_2, \dots, t_{n-r} \in \mathbb{F}$ 为任意常数，称为**自由变量（free variables）**。

齐次线性方程组恒有零解 $x_1 = x_2 = \dots = x_n = 0$，因此不会出现无解情形。

!!! theorem math-env numbered "定理 1.3（齐次线性方程组非零解判定）"
    设齐次线性方程组与阶梯形方程组 (1.2) 同解，则：

    - 方程组**仅有零解**当且仅当 $r = n$；
    - 方程组**有非零解**当且仅当 $r < n$。

    特别地，当方程个数少于未知量个数（$m < n$）时，必有 $r \leqslant m < n$，故齐次线性方程组必有非零解。

!!! remark math-env unnumbered "注（不交换未知量次序的阶梯形）"
    上述定理的证明中为了书写简洁允许交换项的次序。实际计算时通常不改变未知量次序，此时 (1.2) 中每行首个非零系数（称为主元）对应的未知量下标满足 $1 \leqslant j_1 < j_2 < \dots < j_r \leqslant n$，主元以外的 $n - r$ 个未知量取作自由变量即可。历史上称这种通过初等变换化简求解的方法为 **Gauss 消元法（Gaussian elimination）**；中国古代《九章算术》中的“方程术”已包含了同样的消元思想。

---

## 2. 矩阵与 Gauss 消元法

### 2.1 矩阵与分块矩阵

在消元过程中，未知量 $x_1, \dots, x_n$ 仅起到占位作用，真正参与运算的是系数与常数项。把这些数按行列排成矩形数表，就得到矩阵的概念。

!!! definition math-env numbered "定义 1.1（矩阵）"
    由数域 $\mathbb{F}$ 中 $mn$ 个数 $a_{ij}$（$i = 1, \dots, m;\ j = 1, \dots, n$）排成的 $m$ 行 $n$ 列的数阵

    $$
    A = (a_{ij})_{m \times n} =
    \begin{pmatrix}
    a_{11} & a_{12} & \cdots & a_{1n} \\
    a_{21} & a_{22} & \cdots & a_{2n} \\
    \vdots & \vdots & & \vdots \\
    a_{m1} & a_{m2} & \cdots & a_{mn}
    \end{pmatrix}
    $$

    称为数域 $\mathbb{F}$ 上的一个 **$m \times n$ 矩阵（matrix）**，$a_{ij}$ 称为 $A$ 的 $(i, j)$ **元素（entry）**。

    - 元素全为实数（复数）的矩阵称为实矩阵（复矩阵）。
    - 所有元素全为 $0$ 的矩阵称为**零矩阵（zero matrix）**，记作 $O_{m \times n}$。
    - 当 $m = n$ 时，称 $A$ 为 **$n$ 阶方阵（square matrix of order $n$）**，记作 $(a_{ij})_n$。

为了理论推导或大规模计算的便利，常将矩阵按行、列划分为若干小矩阵。

!!! definition math-env numbered "定义 1.2（分块矩阵）"
    设 $A \in \mathbb{F}^{m \times n}$，沿行方向自上而下将行分成 $s$ 组，沿列方向从左到右将列分成 $t$ 组，则行、列分组的交错处构成 $st$ 个子矩阵 $A_{kl}$（$1 \leqslant k \leqslant s,\ 1 \leqslant l \leqslant t$），称为 $A$ 的**子块（subblock）**。写为 $A = (A_{kl})_{s \times t}$ 的形式称为 $A$ 的一个 **$s \times t$ 分块矩阵（block matrix）**。

例如，将 $4 \times 5$ 矩阵在第 $2$ 行后、第 $2$ 列后画虚线分块：

$$
A =
\left(\begin{array}{cc|ccc}
1 & 0 & 2 & 0 & 0 \\
0 & 1 & 0 & 3 & 0 \\ \hline
0 & 0 & 1 & 0 & 4 \\
0 & 0 & 0 & 1 & 5
\end{array}\right)
=
\begin{pmatrix}
A_{11} & A_{12} \\
A_{21} & A_{22}
\end{pmatrix},
$$

其中 $A_{11} = E_2$，$A_{21} = O_{2 \times 2}$，这正是 $A$ 的一个 $2 \times 2$ 分块表示。

### 2.2 矩阵的初等变换与增广矩阵

对应线性方程组的三类初等变换，定义矩阵的初等变换。

!!! definition math-env numbered "定义 1.3（矩阵的初等变换）"
    对矩阵 $A \in \mathbb{F}^{m \times n}$ 施行的以下三类操作称为矩阵的**初等行变换（elementary row operations）**（将“行”换为“列”即得**初等列变换（elementary column operations）**）：

    | 类型 | 初等行变换记号 | 初等列变换记号 | 含义 |
    |------|----------------|----------------|------|
    | 互换 | $R_{ij}$ | $C_{ij}$ | 交换第 $i$ 行（列）与第 $j$ 行（列） |
    | 倍乘 | $kR_i$ | $kC_i$ | 用非零常数 $k \in \mathbb{F}$ 乘第 $i$ 行（列）的每个元素 |
    | 倍加 | $R_i + kR_j$ | $C_i + kC_j$ | 将第 $j$ 行（列）各元素乘 $k \in \mathbb{F}$ 加到第 $i$ 行（列）对应元素上（$i \neq j$） |

对于线性方程组 (1.1)，将其系数按原位置排成**系数矩阵（coefficient matrix）** $A = (a_{ij})_{m \times n}$，再将常数项列拼在右侧构成**增广矩阵（augmented matrix）**：

$$
\tilde{A} = (A \mid b) =
\left(\begin{array}{cccc|c}
a_{11} & a_{12} & \cdots & a_{1n} & b_1 \\
a_{21} & a_{22} & \cdots & a_{2n} & b_2 \\
\vdots & \vdots & & \vdots & \vdots \\
a_{m1} & a_{m2} & \cdots & a_{mn} & b_m
\end{array}\right).
$$

用矩阵语言来看，第 1 节中的 Gauss 消元法等价于对增广矩阵 $\tilde{A}$ 仅施行**初等行变换**（若允许重排未知量，则外加前 $n$ 列之间的列互换），将其化为**行阶梯形（row echelon form）**，进而化为**行最简形（reduced row echelon form）**：

1. **消元（化行阶梯形）**：从左到右逐列寻找当前子矩阵中的非零元素，通过行互换移至当前顶部作为主元，再用倍加消去主元下方同列的所有元素，直到形成行阶梯形。
2. **判解**：观察系数部分全为零的行；若其中出现形如 $(0, \dots, 0 \mid d)$ 且 $d \neq 0$ 的行，则方程组无解，计算终止。
3. **回代（化行最简形）**：有解时，用倍乘将每个主元化为 $1$，再自下而上用倍加消去各主元上方的非零元素。主元所在列对应的未知量由其余自由变量线性表出，即得通解。

### 2.3 典型例题

!!! example math-env numbered "例 1.1（不交换未知量次序的通解求解）"
    求解线性方程组

    $$
    \begin{cases}
    x_1 + 2x_2 - x_3 + x_4 = 1, \\
    x_1 + 2x_2 - x_4 = 3, \\
    -x_1 - 2x_2 + 3x_3 - 5x_4 = 3.
    \end{cases}
    $$

    **解**：对增广矩阵 $\tilde{A}$ 施行初等行变换：

    $$
    \tilde{A} =
    \left(\begin{array}{cccc|c}
    1 & 2 & -1 & 1 & 1 \\
    1 & 2 & 0 & -1 & 3 \\
    -1 & -2 & 3 & -5 & 3
    \end{array}\right)
    \xrightarrow[\ R_3 + R_1\ ]{R_2 - R_1}
    \left(\begin{array}{cccc|c}
    1 & 2 & -1 & 1 & 1 \\
    0 & 0 & 1 & -2 & 2 \\
    0 & 0 & 2 & -4 & 4
    \end{array}\right)
    \xrightarrow[\ R_3 - 2R_2\ ]{R_1 + R_2}
    \left(\begin{array}{cccc|c}
    1 & 2 & 0 & -1 & 3 \\
    0 & 0 & 1 & -2 & 2 \\
    0 & 0 & 0 & 0 & 0
    \end{array}\right).
    $$

    得到同解方程组

    $$
    \begin{cases}
    x_1 + 2x_2 - x_4 = 3, \\
    x_3 - 2x_4 = 2.
    \end{cases}
    $$

    主元位于第 $1, 3$ 列（$r = 2 < n = 4$），且无矛盾方程。取 $x_2 = t_1,\ x_4 = t_2$ 为自由变量，得通解

    $$
    x_1 = 3 - 2t_1 + t_2,\quad x_2 = t_1,\quad x_3 = 2 + 2t_2,\quad x_4 = t_2 \qquad (t_1, t_2 \in \mathbb{F}).
    $$

!!! example math-env numbered "例 1.2（含参数线性方程组的分类讨论）"
    问参数 $a, b$ 取何值时，线性方程组

    $$
    \begin{cases}
    x_1 + x_2 + x_3 + x_4 = 0, \\
    x_2 + 2x_3 + 2x_4 = 1, \\
    -x_2 + (a - 3)x_3 - 2x_4 = b, \\
    3x_1 + 2x_2 + x_3 + ax_4 = -1
    \end{cases}
    $$

    有唯一解、无解、有无穷多解？在有无穷多解时求出通解。

    **解**：对增广矩阵 $\tilde{A}$ 施行初等行变换：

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
    \xrightarrow[\ R_4 + R_2\ ]{R_3 + R_2}
    \left(\begin{array}{cccc|c}
    1 & 1 & 1 & 1 & 0 \\
    0 & 1 & 2 & 2 & 1 \\
    0 & 0 & a-1 & 0 & b+1 \\
    0 & 0 & 0 & a-1 & 0
    \end{array}\right).
    $$

    按 $a - 1$ 是否为零分类讨论：

    1. **当 $a \neq 1$ 时**：四个主元均非零，$r = 4 = n$，方程组有唯一解。自下而上回代得

        $$
        x_4 = 0,\quad x_3 = \frac{b+1}{a-1},\quad x_2 = \frac{a - 2b - 3}{a-1},\quad x_1 = \frac{-a + b + 2}{a-1}.
        $$

    2. **当 $a = 1$ 时**：增广矩阵化为

        $$
        \left(\begin{array}{cccc|c}
        1 & 1 & 1 & 1 & 0 \\
        0 & 1 & 2 & 2 & 1 \\
        0 & 0 & 0 & 0 & b+1 \\
        0 & 0 & 0 & 0 & 0
        \end{array}\right).
        $$

        - 若 $b \neq -1$，第 $3$ 行对应矛盾方程 $0 = b + 1 \neq 0$，方程组无解。
        - 若 $b = -1$，则 $r = 2 < 4$ 且无矛盾方程，方程组有无穷多解。再作 $R_1 - R_2$ 得

            $$
            \left(\begin{array}{cccc|c}
            1 & 0 & -1 & -1 & -1 \\
            0 & 1 & 2 & 2 & 1 \\
            0 & 0 & 0 & 0 & 0 \\
            0 & 0 & 0 & 0 & 0
            \end{array}\right),
            $$

            取 $x_3 = t_1,\ x_4 = t_2$，得通解 $x_1 = -1 + t_1 + t_2,\ x_2 = 1 - 2t_1 - 2t_2,\ x_3 = t_1,\ x_4 = t_2$（$t_1, t_2 \in \mathbb{F}$）。

!!! remark math-env unnumbered "注（不变量 $r$ 与矩阵的秩）"
    仅就解方程而言，阶梯形中的 $0 = 0$ 行可以略去；保留这些零行是为了保持矩阵行数不变，使方程组与矩阵建立一一对应。同时，在解的判定中起决定作用的非零行数 $r$ 产生于具体的消元过程，一个自然的问题是：$r$ 是否依赖于消元步骤的选取？事实上，$r$ 是矩阵在初等变换下的不变量，即矩阵的**秩（rank）**，这将在[第 3 章](03-invertible-matrices-and-rank.md)中严格证明。

---

## 3. 矩阵的基本运算

矩阵不仅用于记录方程组的系数，自身也构成一个完整的代数系统。下面在数域 $\mathbb{F}$ 上建立矩阵的相等、加减、数乘、乘法与转置运算。

### 3.1 矩阵的相等、加减法与数乘

!!! definition math-env numbered "定义 1.4（矩阵的相等、加减与数乘）"
    设 $A = (a_{ij})_{m \times n},\ B = (b_{ij})_{m \times n} \in \mathbb{F}^{m \times n}$，$k \in \mathbb{F}$：

    - **相等**：若对所有 $1 \leqslant i \leqslant m,\ 1 \leqslant j \leqslant n$ 均有 $a_{ij} = b_{ij}$，则称 $A$ 与 $B$ 相等，记作 $A = B$。
    - **加法与减法**：$A$ 与 $B$ 的和（差）定义为同型矩阵 $C = (c_{ij})_{m \times n}$，其中 $c_{ij} = a_{ij} \pm b_{ij}$，记作 $C = A \pm B$。
    - **数乘（scalar multiplication）**：$k$ 与 $A$ 的数乘定义为 $C = (c_{ij})_{m \times n}$，其中 $c_{ij} = k a_{ij}$，记作 $C = kA$。

特别地，当 $n = 1$ 时，$\mathbb{F}^{m \times 1}$ 中的列矩阵称为 $m$ 元**列向量（column vector）**；在 $\mathbb{R}^{2 \times 1}$ 与 $\mathbb{R}^{3 \times 1}$ 中，矩阵加法与数乘分别对应几何向量的平行四边形合成法则与伸缩变换。

矩阵的加法与数乘满足以下基本运算律（$A, B, C \in \mathbb{F}^{m \times n},\ k, l \in \mathbb{F}$）：

- 加法交换律与结合律：$A + B = B + A$，$(A + B) + C = A + (B + C)$；
- 数乘结合律与分配律：$k(lA) = (kl)A$，$k(A + B) = kA + kB$，$(k + l)A = kA + lA$。

### 3.2 矩阵的乘法

矩阵乘法按“左行乘右列、对应相乘再求和”的规则定义，不同于同型矩阵的逐元素运算。

!!! definition math-env numbered "定义 1.5（矩阵乘法）"
    设 $A = (a_{ij})_{m \times s} \in \mathbb{F}^{m \times s}$，$B = (b_{ij})_{s \times n} \in \mathbb{F}^{s \times n}$，称 $m \times n$ 矩阵 $C = (c_{ij})_{m \times n}$ 为 $A$ 与 $B$ 的**乘积（product）**，记作 $C = AB$，其中

    $$
    c_{ij} = a_{i1}b_{1j} + a_{i2}b_{2j} + \dots + a_{is}b_{sj} = \sum_{k=1}^{s} a_{ik} b_{kj} \qquad (1 \leqslant i \leqslant m,\ 1 \leqslant j \leqslant n).
    $$

只有当左矩阵 $A$ 的列数等于右矩阵 $B$ 的行数时，乘积 $AB$ 才有意义。这种定义有两个直接而自然的来源：

1. **线性方程组的矩阵表示**：记 $A = (a_{ij})_{m \times n}$，$X = (x_1, \dots, x_n)^T$，$b = (b_1, \dots, b_m)^T$，则方程组 (1.1) 可简写为

    $$
    AX = b.
    $$

2. **线性变量替换的复合**：若 $m$ 个变量 $X$ 由 $s$ 个变量 $Y$ 线性表出（$X = AY$），$Y$ 又由 $n$ 个变量 $Z$ 线性表出（$Y = BZ$），将后者代入前者后，$X$ 关于 $Z$ 的系数矩阵恰好是 $C = AB$，即 $X = (AB)Z$。

!!! proposition math-env numbered "命题 1.1（矩阵乘法的运算规律）"
    在所有涉及的矩阵运算均有意义的前提下，矩阵乘法满足：

    1. **结合律**：$(AB)C = A(BC)$；
    2. **分配律**：$A(B + C) = AB + AC$，$(B + C)A = BA + CA$；
    3. **与数乘的结合律**：$k(AB) = (kA)B = A(kB)$（$k \in \mathbb{F}$）。

与数的乘法相比，矩阵乘法有两条重要的**不成立**性质：

- **无交换律**：即使 $AB$ 与 $BA$ 都有意义且同阶，一般也有 $AB \neq BA$。
- **无消去律，存在零因子**：可能出现 $A \neq O,\ B \neq O$ 但 $AB = O$（此时称 $A, B$ 为**零因子（zero divisors）**）；同理，由 $AB = AC$ 且 $A \neq O$ 不能推出 $B = C$。

!!! example math-env numbered "例 1.3（不可交换性与零因子反例）"
    取

    $$
    A = \begin{pmatrix} 1 & 1 \\ -1 & -1 \end{pmatrix}, \quad
    B = \begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}, \quad
    C = \begin{pmatrix} 2 & 0 \\ -2 & 0 \end{pmatrix}.
    $$

    直接计算可得：

    $$
    AB = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix} = O, \qquad
    BA = \begin{pmatrix} 2 & 2 \\ -2 & -2 \end{pmatrix} \neq AB, \qquad
    AC = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix} = AB.
    $$

    可见 $A \neq O,\ B \neq O$ 而 $AB = O$；$AB \neq BA$；且 $AB = AC,\ A \neq O$ 而 $B \neq C$。

在矩阵乘法下，几类特殊的对角形方阵具有直观的几何与代数作用：

- **对角阵（diagonal matrix）**：主对角线以外元素全为零的 $n$ 阶方阵 $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$。对任意 $A = (a_{ij})_{m \times n}$，用 $m$ 阶对角阵 $\operatorname{diag}(\lambda_1, \dots, \lambda_m)$ **左乘** $A$，效果是把 $A$ 的第 $i$ 行乘以 $\lambda_i$；用 $n$ 阶对角阵 $\operatorname{diag}(\mu_1, \dots, \mu_n)$ **右乘** $A$，效果是把 $A$ 的第 $j$ 列乘以 $\mu_j$：

    $$
    \operatorname{diag}(\lambda_1, \dots, \lambda_m) A = (\lambda_i a_{ij})_{m \times n}, \qquad
    A \operatorname{diag}(\mu_1, \dots, \mu_n) = (\mu_j a_{ij})_{m \times n}.
    $$

- **数量阵（scalar matrix）**：主对角元全相等的对角阵 $\lambda E_n = \operatorname{diag}(\lambda, \dots, \lambda)$。左乘或右乘数量阵均等价于数乘 $\lambda A$。
- **单位阵（identity matrix）**：主对角元全为 $1$ 的对角阵 $E_n = \operatorname{diag}(1, \dots, 1)$。对任意 $A \in \mathbb{F}^{m \times n}$，均有

    $$
    E_m A = A = A E_n,
    $$

    它在矩阵乘法中的地位相当于数乘中的 $1$。

### 3.3 矩阵的转置

!!! definition math-env numbered "定义 1.6（矩阵的转置）"
    设 $A = (a_{ij})_{m \times n} \in \mathbb{F}^{m \times n}$，将 $A$ 的行与列互换得到的 $n \times m$ 矩阵 $B = (b_{ij})_{n \times m}$（其中 $b_{ij} = a_{ji}$）称为 $A$ 的**转置矩阵（transpose）**，记作 $A^T$（或 $A'$）。

!!! proposition math-env numbered "命题 1.2（转置的运算规律）"
    在相应运算均有意义的前提下，转置满足：

    1. $(A^T)^T = A$；
    2. $(A \pm B)^T = A^T \pm B^T$；
    3. $(kA)^T = kA^T$（$k \in \mathbb{F}$）；
    4. $(AB)^T = B^T A^T$。

*证明（性质 4）*：设 $A = (a_{ij})_{m \times s}$，$B = (b_{ij})_{s \times n}$，$C = AB = (c_{ij})_{m \times n}$。则 $C^T$ 与 $B^T A^T$ 均为 $n \times m$ 矩阵，且 $C^T$ 的 $(i, j)$ 元素为

$$
(C^T)_{ij} = c_{ji} = \sum_{k=1}^{s} a_{jk} b_{ki} = \sum_{k=1}^{s} (B^T)_{ik} (A^T)_{kj} = (B^T A^T)_{ij}.
$$

由于对所有 $1 \leqslant i \leqslant n,\ 1 \leqslant j \leqslant m$ 成立，故 $(AB)^T = B^T A^T$。

下表汇总了本章介绍的矩阵基本运算的尺寸要求与核心注意事项：

| 运算 | 尺寸要求 | 结果尺寸 | 核心规律与注意点 |
|------|----------|----------|------------------|
| 加减 $A \pm B$ | $A, B$ 同为 $m \times n$ | $m \times n$ | 满足交换律与结合律 |
| 数乘 $kA$ | $k \in \mathbb{F}$，$A$ 为 $m \times n$ | $m \times n$ | 满足分配律，等价于乘数量阵 $kE_m$ |
| 乘法 $AB$ | $A$ 为 $m \times s$，$B$ 为 $s \times n$ | $m \times n$ | 满足结合律与分配律；无交换律、无消去律、有零因子 |
| 转置 $A^T$ | $A$ 为 $m \times n$ | $n \times m$ | 乘积转置须反转次序：$(AB)^T = B^T A^T$ |

---

## 参考资料

1. 盛为民、李方主编：《高等代数与解析几何》（上册），科学出版社，2024 年第 1 版，第 1 章（1.1–1.3 节）。
