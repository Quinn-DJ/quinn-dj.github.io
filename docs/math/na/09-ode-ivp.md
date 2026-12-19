---
title: 常微分方程初值问题
up: 08-numerical-integration.md
tags:
  - 数值分析
  - 微分方程数值解
  - 误差分析
---

# 第 9 章：常微分方程初值问题

> 对应讲义 Ch. 12（Initial Value Problems for ODEs）。本章进入常微分方程数值解部分，先从太阳系多体运动引出高维一阶常微分方程初值问题的标准形式，再以显式 Euler 法为例，借助 Lipschitz 条件与离散递推严格证明其一阶全局收敛性，阐明局部截断误差（LTE）与全局误差相差一阶的机制，并简要引出隐式 Euler 法与隐式中点法。

---

## 常微分方程初值问题

一阶**常微分方程初值问题（initial value problem, IVP）**的一般形式为：寻找向量值函数 $u: [0, \infty) \to \mathbb{R}^d$，满足

$$
\begin{cases}
u'(t) = f\bigl(u(t), t\bigr), & t > 0, \\
u(0) = u_0 \in \mathbb{R}^d.
\end{cases}
$$

高阶常微分方程组总可以通过引入辅助变量化为一阶系统。

> [!NOTE]
> **Example 9.1（太阳系多体问题的一阶化）**
>
> 考虑太阳与八大行星组成的 9 体系统（$1 \le i \le 9$），记第 $i$ 个天体的位置为 $\vec{x}_i(t) \in \mathbb{R}^3$、质量为 $m_i$。由万有引力定律，其二阶运动方程为
>
> $$
> m_i \vec{x}_i''(t) = -\sum_{j \neq i} \frac{G m_i m_j}{\|\vec{x}_i - \vec{x}_j\|_2^3}(\vec{x}_i - \vec{x}_j), \qquad 1 \le i \le 9.
> $$
>
> 引入动量变量 $\vec{v}_i(t) = m_i \vec{x}_i'(t)$，即可改写为一阶方程组：
>
> $$
> \vec{x}_i'(t) = m_i^{-1}\vec{v}_i(t), \qquad
> \vec{v}_i'(t) = -\sum_{j \neq i} \frac{G m_i m_j}{\|\vec{x}_i - \vec{x}_j\|_2^3}(\vec{x}_i - \vec{x}_j).
> $$
>
> 将状态拼成向量 $u(t) = (\vec{x}_1, \dots, \vec{x}_9, \vec{v}_1, \dots, \vec{v}_9)^T \in \mathbb{R}^{54}$，就落入标准初值问题 $u'(t) = f(u, t)$ 的框架。对这类长时间演化的守恒力学系统，数值上常采用保持相空间结构的**辛方法（symplectic method）**。

---

## 显式 Euler 方法及其收敛性

考虑有限时间区间 $0 < t \le T$，将其等分为 $N$ 步，**时间步长（time step-size）**为 $h = t_{i+1} - t_i$（$t_0 = 0,\ t_N = N h = T$）。数值方法的目标是依次求出离散近似值 $U_n \approx u(t_n)$（$1 \le n \le N$），从初值 $U_0 = u(0) = u_0$ 出发逐步向前推进。

用前向差商近似导数 $u'(t_n) \approx \dfrac{u(t_{n+1}) - u(t_n)}{h}$，得到最基本的单步法，即**显式 Euler 方法（explicit / forward Euler method）**：

$$
\frac{U_{n+1} - U_n}{h} = f(U_n, t_n)
\iff U_{n+1} = U_n + h f(U_n, t_n).
$$

### 一阶全局收敛定理

为分析全局误差 $E_n = U_n - u(t_n)$ 随 $h \to 0^+$ 的衰减速度，假设右端函数关于状态变量满足 **Lipschitz 条件（Lipschitz property）**：存在常数 $L > 0$，使得

$$
\|f(v, t) - f(w, t)\| \le L\|v - w\|.
$$

> [!IMPORTANT]
> **Theorem 9.1（显式 Euler 方法的一阶收敛性）**
>
> 设 $f$ 关于 $u$ 满足 Lipschitz 条件（常数为 $L$），精确解 $u \in C^2[0, T]$（记 $C = \frac{1}{2}\max_{t \in [0, T]} \|u''(t)\|$，其中 $u'' = f_u f + f_t$）。若 $U_0 = u_0$，则对所有满足 $nh \le T$ 的时间步均有
>
> $$
> \|U_n - u(t_n)\| \le \bigl(e^{TL} - 1\bigr)\frac{Ch}{L} = O(h).
> $$
>
> 即显式 Euler 方法是一阶收敛的。

*证明*：将精确解 $u(t_{n+1})$ 在 $t_n$ 处作二阶 Taylor 展开：

$$
u(t_{n+1}) = u(t_n) + h u'(t_n) + \frac{h^2}{2}u''(\xi)
= u(t_n) + h f\bigl(u(t_n), t_n\bigr) + \frac{h^2}{2}u''(\xi).
$$

用迭代格式 $U_{n+1} = U_n + h f(U_n, t_n)$ 减去上式，得误差递推关系：

$$
E_{n+1} = E_n + h\Bigl[f(U_n, t_n) - f\bigl(u(t_n), t_n\bigr)\Bigr] - \frac{h^2}{2}u''(\xi).
$$

两边取范数，结合三角不等式、Lipschitz 条件及 $\frac{1}{2}\|u''(\xi)\| \le C$：

$$
\begin{aligned}
\|E_{n+1}\|
&\le \|E_n\| + h\Bigl\|f(U_n, t_n) - f\bigl(u(t_n), t_n\bigr)\Bigr\| + Ch^2 \\
&\le \|E_n\| + hL\|U_n - u(t_n)\| + Ch^2 \\
&= (1 + hL)\|E_n\| + Ch^2.
\end{aligned}
$$

逐层向回展开该递推不等式：

$$
\begin{aligned}
\|E_{n+1}\|
&\le (1 + hL)\bigl[(1 + hL)\|E_{n-1}\| + Ch^2\bigr] + Ch^2 \\
&= (1 + hL)^2\|E_{n-1}\| + \bigl[(1 + hL) + 1\bigr]Ch^2 \\
&\;\;\vdots
\end{aligned}
$$

由 $E_0 = U_0 - u_0 = 0$，递推至初始步并用等比数列求和：

$$
\begin{aligned}
\|E_n\|
&\le (1 + hL)^n\|E_0\| + \bigl[(1 + hL)^{n-1} + \cdots + (1 + hL) + 1\bigr]Ch^2 \\
&= \frac{(1 + hL)^n - 1}{(1 + hL) - 1}\,Ch^2
= \bigl[(1 + hL)^n - 1\bigr]\frac{Ch}{L}.
\end{aligned}
$$

利用初等不等式 $1 + x \le e^x$（$x \ge 0$），有 $(1 + hL)^n \le e^{nhL} \le e^{TL}$，代回即得

$$
\|E_n\| \le \bigl(e^{TL} - 1\bigr)\frac{Ch}{L}.
$$

$\square$

---

## 局部截断误差与隐式方法简介

### 局部截断误差

将精确解 $u(t)$ 直接代入数值格式 $U_{n+1} - U_n - h f(U_n, t_n) = 0$，所留下的余项称为**局部截断误差（local truncation error, LTE）**：

$$
\tau_n = u(t_{n+1}) - u(t_n) - h f\bigl(u(t_n), t_n\bigr)
= h\left(\frac{u(t_{n+1}) - u(t_n)}{h} - f\bigl(u(t_n), t_n\bigr)\right)
= \frac{h^2}{2}u''(\xi).
$$

在 Theorem 9.1 的证明中，把常数 $Ch^2$ 替换为单步残差上界 $\max_{0 \le k \le N-1} \|\tau_k\|$，即可看到全局误差与局部截断误差的直接联系：

$$
\|E_n\| \le \frac{e^{TL} - 1}{L}\,\frac{\max_{0 \le k \le N-1} \|\tau_k\|}{h}.
$$

由于推进到固定时刻 $T$ 需要 $N = T/h$ 步，每步累积一次局部误差，因此全局误差比单步残差 $\tau_n$ 降低一阶：$\|\tau_n\| = O(h^2)$ 对应全局误差 $\|E_n\| = O(h)$。

### 隐式 Euler 法与隐式中点法

如果在右端函数中使用未知的下一步状态 $U_{n+1}$，就得到隐式单步法（每步需求解关于 $U_{n+1}$ 的代数方程，但通常具有更好的数值稳定性）：

- **隐式 Euler 法（implicit / backward Euler method）**：

    $$
    U_{n+1} = U_n + h f(U_{n+1}, t_{n+1}).
    $$

- **隐式中点法（implicit midpoint method）**：记 $t_{n + 1/2} = \dfrac{t_{n+1} + t_n}{2}$，

    $$
    U_{n+1} = U_n + h f\!\left(\frac{U_{n+1} + U_n}{2},\, t_{n + 1/2}\right).
    $$

---

## 相关笔记

- 常微分方程的[一阶常微分方程的适定性](../ode/05-well-posedness.md)系统讨论了 Lipschitz 条件与初值问题解的存在唯一性、对初值的连续依赖性。
- 研究记录[Verlet 算法](../../notes/verletalgorithm.md)与[三体问题](../../notes/3body.md)结合天体与力学系统，比较了显式 Euler、RK4 与辛积分在长期轨道仿真中的数值表现。

---

## 参考资料

1. 课堂手写笔记：`Dec-17-2026-2.pdf`（本章全部内容取自课堂板书，包括初值问题定义、太阳系 9 体问题一阶化、显式 Euler 法收敛证明、局部截断误差定义以及隐式 Euler 法与隐式中点法格式；对第 4–5 页中常数 $C$ 明确写为 $C = \frac{1}{2}\max_{[0, T]} \|u''(t)\|$ 以与 $\frac{h^2}{2}\|u''(\xi)\|$ 保持严格一致）。
2. 课程讲义：Qinghai Zhang, *Notes on Numerical Analysis and Numerical Methods for Differential Equations* (Spring 2026), Chapter 12（用于核对章节结构、术语译名与局部截断误差表述）。
