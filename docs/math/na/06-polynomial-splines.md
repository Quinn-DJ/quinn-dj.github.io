---
title: 一元多项式样条
up: 05-polynomial-interpolation.md
tags:
  - 数值分析
  - 多项式插值
  - 样条函数
---

# 第 6 章：一元多项式样条

> 对应讲义 Ch. 7（Univariate Polynomial Splines）。分段三次 Hermite 插值虽然避免了全局高次插值的振荡，但需要事先知道各节点的一阶导数值，且拼接后仅达 $C^1$ 光滑。本章定义一般的样条空间 $S_n^k(\Delta)$，以二阶导数（弯矩）为未知量推导 $C^2$ 三次样条的三对角线性方程组，讨论自然边界与固支边界条件下的唯一可解性，最后通过严格对角占优矩阵的逆范数界完成自然三次样条四阶一致误差界 $\|f - s\|_\infty \le \frac{h^4}{16}\|f^{(4)}\|_\infty$ 的证明。

---

## 样条空间与最大光滑样条

在区间 $[a, b]$ 上给定网格剖分（mesh / grid）$\Delta: a = x_0 < x_1 < \cdots < x_{N-1} < x_N = b$，记节点为 $x_i$，步长（mesh size）为 $h_i = x_{i+1} - x_i$。

> [!IMPORTANT]
> **Definition 6.1（$C^k$ 阶 $n$ 次样条空间）**
>
> 在剖分 $\Delta$ 上，定义 $C^k$ 光滑的 $n$ 次**样条函数（spline）**空间为
>
> $$
> S_n^k(\Delta) = \Bigl\{s \in C^k[a, b] : s\big|_{[x_i, x_{i+1}]} \in \mathcal{P}_n,\; 0 \le i \le N - 1\Bigr\}.
> $$

不同 $(k, n)$ 组合对应不同的分段逼近工具：

- $k = 0$：分段 Lagrange 插值 $I_\Delta f \in S_n^0(\Delta)$，整体仅连续（$C^0[a, b]$），在节点处通常不可导；
- $k = 1,\ n = 3$：分段三次 Hermite 插值 $\Pi_\Delta f \in S_3^1(\Delta)$，整体 $C^1[a, b]$，但需要提供每个节点的 $f'(x_i)$；
- $k = 2,\ n = 3$：$S_3^2(\Delta)$ 为**最大光滑三次样条（maximally smooth cubic spline）**。注意它不能在单个子区间 $[x_i, x_{i+1}]$ 上靠插值局部构造：若在端点同时指定 $s, s', s''$，共有 $6$ 个约束，超过了 $\dim \mathcal{P}_3 = 4$；
- $k \ge n$：如果光滑度要求达到或超过多项式次数（例如 $S_3^3(\Delta)$ 或 $S_1^1(\Delta)$），相邻两段多项式的各阶导数在公共节点处全相等，整条曲线只能退化为同一个全局多项式，即 $S_n^k(\Delta) = \mathcal{P}_n$。因此 $S_n^{n-1}(\Delta)$ 是非退化的**最大光滑样条空间**。

---

## 三次样条的构造：弯矩方程法

给定节点函数值 $f_i = f(x_i)$（$0 \le i \le N$），目标是在 $S_3^2(\Delta)$ 中构造满足插值条件 $s(x_i) = f_i$ 的三次样条 $s$。

### 由二阶导数反推各段表达式

引入节点处的二阶导数未知量（弯矩）$M_i = s''(x_i)$（$0 \le i \le N$）。因为 $s \in S_3^2(\Delta)$，在每个子区间 $[x_i, x_{i+1}]$ 上 $s''$ 是线性函数，可用端点值线性插值写出：

$$
s''\big|_{[x_i, x_{i+1}]}(x) = M_i\,\frac{x_{i+1} - x}{h_i} + M_{i+1}\,\frac{x - x_i}{h_i}.
$$

连续积分两次，得到

$$
s\big|_{[x_i, x_{i+1}]}(x)
= M_i\,\frac{(x_{i+1} - x)^3}{6 h_i} + M_{i+1}\,\frac{(x - x_i)^3}{6 h_i} + p(x), \qquad p \in \mathcal{P}_1.
$$

代入端点插值条件 $s(x_i) = f_i$ 与 $s(x_{i+1}) = f_{i+1}$，解出线性项在两端的值：

$$
p(x_i) = f_i - M_i\frac{h_i^2}{6}, \qquad p(x_{i+1}) = f_{i+1} - M_{i+1}\frac{h_i^2}{6}.
$$

再对 $p(x)$ 用两点线性插值，得到三次样条在 $[x_i, x_{i+1}]$ 上的显式表达：

$$
\begin{aligned}
s\big|_{[x_i, x_{i+1}]}(x)
&= M_i\,\frac{(x_{i+1} - x)^3}{6 h_i} + M_{i+1}\,\frac{(x - x_i)^3}{6 h_i} \\
&\quad + \left(f_i - M_i\frac{h_i^2}{6}\right)\frac{x_{i+1} - x}{h_i}
+ \left(f_{i+1} - M_{i+1}\frac{h_i^2}{6}\right)\frac{x - x_i}{h_i}.
\end{aligned}
$$

### 一阶导数连续条件与三对角方程组

上述表达式自动满足 $s \in C^0$ 与 $s'' \in C^0$，剩下的唯一要求是内部节点处一阶导数连续：$s'(x_i^+) = s'(x_i^-)$（$1 \le i \le N - 1$）。

对 $s|_{[x_i, x_{i+1}]}(x)$ 求导，并记一阶差商 $d_i = \dfrac{f_{i+1} - f_i}{h_i} = f[x_i, x_{i+1}]$：

$$
s'\big|_{[x_i, x_{i+1}]}(x)
= -M_i\,\frac{(x_{i+1} - x)^2}{2 h_i} + M_{i+1}\,\frac{(x - x_i)^2}{2 h_i}
+ \frac{M_i h_i}{6} - \frac{M_{i+1} h_i}{6} + d_i.
$$

分别取 $x = x_i^+$ 和 $x = x_{i+1}^-$，得

$$
s'(x_i^+) = d_i - \frac{h_i}{6}(2M_i + M_{i+1}), \qquad
s'(x_{i+1}^-) = d_i + \frac{h_i}{6}(M_i + 2M_{i+1}).
$$

将第二式指标 $i \to i - 1$，得 $s'(x_i^-) = d_{i-1} + \frac{h_{i-1}}{6}(M_{i-1} + 2M_i)$。令 $s'(x_i^+) = s'(x_i^-)$ 并整理：

$$
h_{i-1} M_{i-1} + 2(h_{i-1} + h_i) M_i + h_i M_{i+1} = 6(d_i - d_{i-1}).
$$

两边同除以 $h_{i-1} + h_i$，即得标准三弯矩方程：

$$
\mu_i M_{i-1} + 2 M_i + \nu_i M_{i+1} = \gamma_i, \qquad 1 \le i \le N - 1,
$$

其中系数与右端项为

$$
\mu_i = \frac{h_{i-1}}{h_{i-1} + h_i}, \qquad
\nu_i = \frac{h_i}{h_{i-1} + h_i}, \qquad
\gamma_i = 6\,\frac{d_i - d_{i-1}}{h_{i-1} + h_i} = 6\,f[x_{i-1}, x_i, x_{i+1}].
$$

显然恒有 $\mu_i > 0$、$\nu_i > 0$ 且 $\mu_i + \nu_i = 1$。

---

## 边界条件与唯一可解性

三弯矩方程共有 $N - 1$ 个，但未知数 $M_0, M_1, \dots, M_N$ 有 $N + 1$ 个，还需补充两个**边界条件（boundary conditions）**。最常见的有两类：

### 自然边界条件

**自然边界条件（natural boundary condition）**要求两端曲率为零：$M_0 = s''(a) = 0$，$M_N = s''(b) = 0$。将其代入方程组后，消去 $M_0$ 和 $M_N$，得到关于 $\vec{M} = (M_1, \dots, M_{N-1})^T$ 的 $(N - 1) \times (N - 1)$ **三对角线性方程组（tridiagonal system）** $A\vec{M} = \vec{\gamma}$：

$$
A = \begin{bmatrix}
2 & \nu_1 & 0 & \cdots & 0 \\
\mu_2 & 2 & \nu_2 & \cdots & 0 \\
0 & \mu_3 & 2 & \ddots & \vdots \\
\vdots & & \ddots & 2 & \nu_{N-2} \\
0 & \cdots & 0 & \mu_{N-1} & 2
\end{bmatrix}.
$$

### 固支（夹持）边界条件

**固支/夹持边界条件（clamped boundary condition）**指定两端的一阶导数：$s'(a) = v_0$，$s'(b) = v_N$。代入 $s'(x_0^+) = v_0$ 与 $s'(x_N^-) = v_N$ 的表达式：

$$
d_0 - \frac{h_0}{6}(2M_0 + M_1) = v_0, \qquad
d_{N-1} + \frac{h_{N-1}}{6}(M_{N-1} + 2M_N) = v_N,
$$

整理出首尾两个补充方程（记 $\nu_0 = 1,\ \mu_N = 1$）：

$$
2M_0 + M_1 = \frac{6(d_0 - v_0)}{h_0} \triangleq \gamma_0, \qquad
M_{N-1} + 2M_N = \frac{6(v_N - d_{N-1})}{h_{N-1}} \triangleq \gamma_N,
$$

与内部 $N - 1$ 个方程合并为 $(N + 1) \times (N + 1)$ 的三对角方程组 $A\vec{M} = \vec{\gamma}$。

### 严格对角占优与唯一性

在以上两种边界条件下，系数矩阵 $A$ 的每一行都满足**严格对角占优（strictly diagonally dominant）**条件 $|A_{ii}| > \sum_{j \neq i} |A_{ij}|$：

- 对内部行：$|A_{ii}| = 2 > \mu_i + \nu_i = 1$；
- 对边界行：$|A_{ii}| = 2 > 1$（或 $2 > \nu_1$、$2 > \mu_{N-1}$）。

严格对角占优矩阵必然非奇异，因此两种边界条件下的三次样条均存在且唯一，且可用追赶法在 $O(N)$ 复杂度内求解。

---

## 自然三次样条的四阶误差分析

下面以自然三次样条为例，证明其具有四阶逼近精度 $\|f - s\|_\infty \le C h^4 \|f^{(4)}\|_\infty$（均匀网格上即 $O(N^{-4})$）。记自然三次样条空间为

$$
S_3^2(\Delta) = \Bigl\{g \in C^2[a, b] : g\big|_{[x_i, x_{i+1}]} \in \mathcal{P}_3,\; g''(a) = g''(b) = 0\Bigr\},
$$

并记自然三次样条插值算子为 $S_\Delta: f \mapsto s = S_\Delta f$（若 $f \in S_3^2(\Delta)$，由唯一性有 $S_\Delta f = f$）。

### 函数误差归约到二阶导数误差

在每个子区间 $[x_i, x_{i+1}]$ 上，记线性插值算子为 $I_i$。由[第 5 章](05-polynomial-interpolation.md)线性插值误差公式，对任意 $g \in C^2[x_i, x_{i+1}]$ 有

$$
\|g - I_i g\|_{\infty, [x_i, x_{i+1}]} \le \frac{1}{8}\|g''\|_{\infty, [x_i, x_{i+1}]}\,h_i^2.
$$

取 $g = f - s$。因为样条在节点处插值，$(f - s)(x_i) = (f - s)(x_{i+1}) = 0$，所以它在 $[x_i, x_{i+1}]$ 上的线性插值恒为零：$I_i(f - s) \equiv 0$。代入上式并对所有子区间取最大，记 $h = \max_{0 \le i \le N-1} h_i$，立得

$$
\|f - s\|_\infty \le \frac{1}{8}\|f'' - s''\|_\infty\,h^2.
$$

为了再从 $\|f'' - s''\|_\infty$ 中析出 $O(h^2)$，引入 $f''$ 在剖分 $\Delta$ 上的分段线性插值 $w = I_\Delta(f'') \in S_1^0(\Delta)$（满足 $w(x_i) = f''(x_i)$，$0 \le i \le N$），用三角不等式拆成两项：

$$
\|f'' - s''\|_\infty \le \underbrace{\|f'' - w\|_\infty}_{\text{线性插值误差}} + \|w - s''\|_\infty.
$$

第一项已由线性插值误差界控制（$\le \frac{1}{8}\|f^{(4)}\|_\infty h^2$），下面借助样条算子的稳定性引理估计第二项。

### 样条算子的稳定性引理

> [!IMPORTANT]
> **Lemma 6.1（自然三次样条算子的二阶导数稳定性）**
>
> 对任意 $f \in C^2[a, b]$，自然三次样条 $s = S_\Delta f$ 满足
>
> $$
> \|(S_\Delta f)''\|_\infty \le 3\|f''\|_\infty.
> $$

*证明*：因为 $s''$ 在每个子区间上是线性函数且在两端取 $M_0 = M_N = 0$，其最大模必在某个内部节点 $x_i$（$1 \le i \le N - 1$）处取到：

$$
\|(S_\Delta f)''\|_\infty = \|s''\|_\infty = \max_{0 \le j \le N} |M_j| = \|\vec{M}\|_\infty = |M_i|.
$$

考察三对角方程组 $A\vec{M} = \vec{\gamma}$ 的第 $i$ 行 $\mu_i M_{i-1} + 2 M_i + \nu_i M_{i+1} = \gamma_i$，利用三角不等式与 $\mu_i + \nu_i = 1$：

$$
|\gamma_i| \ge 2|M_i| - \mu_i|M_{i-1}| - \nu_i|M_{i+1}|
\ge (2 - \mu_i - \nu_i)|M_i| = |M_i|.
$$

这同时说明 $\|\vec{M}\|_\infty \le \|\vec{\gamma}\|_\infty$，即三对角系数矩阵的逆满足 $\|A^{-1}\|_\infty \le 1$。再由[第 5 章](05-polynomial-interpolation.md) Proposition 5.1 的二阶差商中值定理，

$$
\|(S_\Delta f)''\|_\infty = |M_i| \le |\gamma_i| = 6\bigl|f[x_{i-1}, x_i, x_{i+1}]\bigr|
= 6\left|\frac{1}{2}f''(\xi)\right| \le 3\|f''\|_\infty.
$$

$\square$

### 四阶一致误差界

> [!IMPORTANT]
> **Theorem 6.1（自然三次样条的四阶误差界）**
>
> 设 $f \in C^4[a, b]$ 且满足自然边界条件 $f''(a) = f''(b) = 0$，网格尺寸 $h = \max_{0 \le i \le N-1} h_i$，则自然三次样条插值 $s = S_\Delta f$ 满足
>
> $$
> \|f - s\|_\infty \le \frac{h^4}{16}\|f^{(4)}\|_\infty.
> $$

*证明*：记 $w = I_\Delta(f'') \in S_1^0(\Delta)$ 为 $f''$ 的分段线性插值。因为 $w(a) = f''(a) = 0$ 且 $w(b) = f''(b) = 0$，对 $w$ 积分两次得到函数 $W \in S_3^2(\Delta)$，满足 $W'' = w$ 且 $W''(a) = W''(b) = 0$，从而 $S_\Delta W = W$。

借助线性算子 $S_\Delta$ 与 Lemma 6.1：

$$
\begin{aligned}
\|w - s''\|_\infty
&= \|W'' - s''\|_\infty = \|(S_\Delta W)'' - (S_\Delta f)''\|_\infty \\
&= \bigl\|[S_\Delta(W - f)]''\bigr\|_\infty
\le 3\|(W - f)''\|_\infty = 3\|w - f''\|_\infty.
\end{aligned}
$$

结合分段线性插值误差界 $\|f'' - w\|_\infty \le \frac{1}{8}\|f^{(4)}\|_\infty h^2$ 与 $\|f - s\|_\infty \le \frac{h^2}{8}\|f'' - s''\|_\infty$：

$$
\begin{aligned}
\|f - s\|_\infty
&\le \frac{h^2}{8}\bigl(\|f'' - w\|_\infty + \|w - s''\|_\infty\bigr) \\
&\le \frac{h^2}{8}\left(\frac{1}{8}\|f^{(4)}\|_\infty h^2 + \frac{3}{8}\|f^{(4)}\|_\infty h^2\right)
= \frac{h^4}{16}\|f^{(4)}\|_\infty.
\end{aligned}
$$

$\square$

顺带一提，实际构造样条空间 $S_3^2(\Delta)$ 的一组局部支集基底时，常用 **B-样条（B-splines）** $S_3^2(\Delta) = \mathrm{span}\{B_1, \dots, B_M\}$。

---

## 相关笔记

- 数值代数的[正定矩阵的分解](../numalg/02-matrix-decomposition.md)讨论了带状与三对角线性方程组的分解求解，可用于高效求解三次样条的弯矩方程组。

---

## 参考资料

1. 课堂手写笔记：`Nov-19-2026.pdf` 与 `Nov-26-2026.pdf` 前半部分（样条空间 $S_n^k(\Delta)$、弯矩法推导三次样条、自然与固支边界条件、严格对角占优性，以及自然三次样条算子稳定性引理与四阶一致误差界证明；修正了 `Nov-19` 第 6 页底部 $\mu_i$ 分子的笔误 $h_i \to h_{i-1}$）。
2. 课程讲义：Qinghai Zhang, *Notes on Numerical Analysis and Numerical Methods for Differential Equations* (Spring 2026), Chapter 7（用于核对章节结构、术语译名与样条记号）。
