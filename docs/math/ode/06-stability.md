---
title: "稳定性理论"
up: 05-well-posedness.md
tags:
  - 常微分方程
  - 稳定性
  - Lyapunov方法
---

# 第六章：稳定性理论

> 连续依赖讨论有限时间内的初值误差，稳定性讨论时间趋于无穷时误差会不会被放大。一个平衡解附近的小扰动如果始终受限，就称为稳定；如果扰动最终还回到平衡解，就称为渐近稳定。

---

## 1. 稳定、吸引与渐近稳定

先看一维方程

$$
y'=y-y^2=y(1-y).
$$

它有两个平衡解：

$$
y=0,
\qquad
y=1.
$$

从 $0$ 右侧出发的解会趋向 $1$。从 $0$ 左侧出发的解会继续减小，并在有限时刻趋于负无穷。从 $1$ 两侧出发的解都趋向 $1$。方向场如下：

<figure class="ode-figure compact">
  <img src="figures/stability-direction-field.svg" alt="方程 y 导数等于 y 减 y 平方的方向场">
  <figcaption>由 $y'=y(1-y)$ 重绘的方向场与代表轨线</figcaption>
</figure>

在 $y=1$ 附近，初值的小扰动会一直很小，并且最终消失。在 $y=0$ 右侧，任意小的正扰动都会离开原点并趋向 $1$。前者是稳定平衡，后者不是。

考虑系统

$$
X'=F(t,X),
$$

其中 $F$ 连续，并且关于 $X$ 满足 Lipschitz 条件。设 $\varphi(t)$ 是 $(t_0,+\infty)$ 上的解。

!!! definition math-env numbered "定义 6.1（稳定）"
    若对任意 $\varepsilon>0$ 和任意 $t_0>\beta$，存在 $\delta>0$，使得只要

    $$
    \|X_0-\varphi(t_0)\|<\delta,
    $$

    相应的解 $X(t;t_0,X_0)$ 就在 $[t_0,+\infty)$ 上存在，并且

    $$
    \|X(t;t_0,X_0)-\varphi(t)\|<\varepsilon
    \qquad(\forall t\ge t_0),
    $$

    则称 $\varphi(t)$ 是稳定的。

!!! definition math-env numbered "定义 6.2（不稳定）"
    若存在 $\varepsilon>0$ 和某个 $t_0$，使得对任意 $\delta>0$，都能找到 $X_0$ 满足

    $$
    \|X_0-\varphi(t_0)\|<\delta,
    $$

    并且相应的解要么无法延伸到 $+\infty$，要么在某个时刻 $t_1>t_0$ 满足

    $$
    \|X(t_1;t_0,X_0)-\varphi(t_1)\|\ge\varepsilon,
    $$

    则称 $\varphi(t)$ 是不稳定的。

!!! definition math-env numbered "定义 6.3（吸引）"
    若对每个 $t_0$ 都存在 $\eta>0$，使得只要

    $$
    \|X_0-\varphi(t_0)\|<\eta,
    $$

    相应的解就在 $[t_0,+\infty)$ 上存在，并且

    $$
    \lim_{t\to+\infty}
    \|X(t;t_0,X_0)-\varphi(t)\|=0,
    $$

    则称 $\varphi(t)$ 是吸引的。

!!! definition math-env numbered "定义 6.4（渐近稳定）"
    若 $\varphi(t)$ 既稳定又吸引，则称它为渐近稳定的。

稳定只要求扰动不扩散，吸引只要求最终回到原解。两者单独出现都不够。中心附近的圆周轨线可以保持在小邻域内，但不会趋向中心；相反，有些系统的解会最终回到原点，却在途中先跑得很远。

---

## 2. 线性系统的稳定性

考虑

$$
X'=A(t)X.
$$

设 $\Phi(t)$ 是它的基解矩阵，零解是最关心的平衡解。

!!! theorem math-env numbered "定理 6.1"
    零解稳定，当且仅当对每个 $t_0$，存在只依赖于 $t_0$ 的常数 $K(t_0)$，使得

    $$
    \|\Phi(t)\|\le K(t_0)
    \qquad(t\ge t_0).
    $$

**证明。** 任意解可以写成

$$
X(t)=\Phi(t)\Phi^{-1}(t_0)X_0.
$$

若基解矩阵有界，则

$$
\|X(t)\|
\le\|\Phi(t)\|\,\|\Phi^{-1}(t_0)\|\,\|X_0\|.
$$

只要初值足够小，就能让解在任意时刻小于给定 $\varepsilon$。

反过来，如果零解稳定，取一组标准基向量作为初值。每个基向量对应的解都一致有界，因此基解矩阵的每一列一致有界，整个矩阵一致有界。$\square$

!!! theorem math-env numbered "定理 6.2"
    零解渐近稳定，当且仅当

    $$
    \Phi(t)\to0
    \qquad(t\to+\infty).
    $$

### 2.1 常系数系统

若 $A$ 是常矩阵，矩阵指数可以由 Jordan 块表示。每个 Jordan 块的对角线贡献 $e^{\lambda t}$，非对角线贡献 $t^j e^{\lambda t}$。

!!! theorem math-env numbered "定理 6.3"
    常系数系统 $X'=AX$ 的零解稳定，当且仅当所有特征值满足

    $$
    \operatorname{Re}\lambda_i\le0,
    $$

    并且实部为零的特征值所对应的 Jordan 块都是一阶的。

若某个特征值的实部为正，对应方向上的扰动会被指数放大。若实部为零但 Jordan 块阶数大于一，会出现 $t^j$ 因子，解也会增长。

!!! theorem math-env numbered "定理 6.4"
    常系数系统 $X'=AX$ 的零解渐近稳定，当且仅当

    $$
    \operatorname{Re}\lambda_i<0
    \qquad(i=1,\ldots,n).
    $$

!!! theorem math-env numbered "定理 6.5"
    若存在特征值 $\lambda_i$ 满足

    $$
    \operatorname{Re}\lambda_i>0,
    $$

    或者存在实部为零且 Jordan 块阶数大于一的特征值，则零解不稳定。

---

## 3. 线性近似

非线性系统在平衡点附近常写成

$$
X'=AX+R(t,X),
$$

其中

$$
\frac{\|R(t,X)\|}{\|X\|}\to0
\qquad(\|X\|\to0).
$$

$AX$ 是线性主部，$R(t,X)$ 是高阶小量。很多情况下，平衡点的稳定性由线性主部决定。

!!! theorem math-env numbered "定理 6.6"
    若 $A$ 的所有特征值都满足

    $$
    \operatorname{Re}\lambda_i<0,
    $$

    则非线性系统

    $$
    X'=AX+R(t,X)
    $$

    的零解渐近稳定。

**证明思路。** 存在 $\sigma>0$，使所有特征值满足

$$
\operatorname{Re}\lambda_i<-\sigma.
$$

于是存在 $M>0$，使得

$$
\|e^{At}\|\le Me^{-\sigma t/2}
\qquad(t\ge0).
$$

把解写成常数变易公式：

$$
X(t)=e^{A(t-t_0)}X_0
+\int_{t_0}^t e^{A(t-s)}R(s,X(s))\,ds.
$$

由高阶项条件，在小邻域内可以取

$$
\|R(t,X)\|\le\varepsilon\|X\|,
$$

其中 $M\varepsilon<\sigma/4$。再用 Gronwall 不等式，可得

$$
\|X(t)\|
\le Me^{-\sigma(t-t_0)/4}\|X_0\|.
$$

因此解在 $+\infty$ 上存在，并且按指数速度衰减。

!!! theorem math-env numbered "定理 6.7"
    若 $A$ 有特征值实部大于零，则

    $$
    X'=AX+R(t,X)
    $$

    的零解不稳定。

当特征值实部全为负或存在正实部时，稳定性由线性项决定。若最大实部恰好为零，非线性项可能改变结论，必须单独分析。

### 3.1 Routh-Hurwitz 判据

直接求高次特征方程的根通常不方便。Routh-Hurwitz 判据只看系数。

记

$$
P(\lambda)
=a_0\lambda^n+a_1\lambda^{n-1}
+\cdots+a_{n-1}\lambda+a_n,
\qquad a_0>0.
$$

!!! theorem math-env numbered "定理 6.8"
    实系数多项式

    $$
    P(\lambda)
    =a_0\lambda^n+a_1\lambda^{n-1}
    +\cdots+a_n,
    \qquad a_0>0
    $$

    的所有根都有负实部时，所有系数都满足

    $$
    a_j>0
    \qquad(j=0,1,\ldots,n).
    $$

    这只是必要条件，高阶时还不够。

!!! theorem math-env numbered "定理 6.9（Routh-Hurwitz 判据）"
    实系数多项式

    $$
    P(\lambda)
    =a_0\lambda^n+a_1\lambda^{n-1}
    +\cdots+a_n
    $$

    的所有根都有负实部，当且仅当 Hurwitz 矩阵 $H_n=(h_{ij})$ 的全部顺序主子式都为正。矩阵元素定义为

    $$
    h_{ij}=a_{2i-j},
    $$

    其中下标小于 $0$ 或大于 $n$ 时约定 $a_k=0$。前几行展开为

    $$
    H_n=
    \begin{pmatrix}
    a_1&a_0&0&0&\cdots\\
    a_3&a_2&a_1&a_0&\cdots\\
    a_5&a_4&a_3&a_2&\cdots\\
    \vdots&\vdots&\vdots&\vdots&\ddots
    \end{pmatrix}.
    $$

二阶时，条件就是

$$
a_0,a_1,a_2>0.
$$

三阶时，除了 $a_0,a_1,a_2,a_3>0$，还要满足

$$
a_1a_2-a_0a_3>0.
$$

!!! example math-env numbered "例 6.1"
    判断系统

    $$
    \begin{cases}
    x'=-2x+y-z+x^3e^y,\\
    y'=x-y+z^3xy,\\
    z'=x+y-z-e^x(\cos z-1)
    \end{cases}
    $$

    的零解稳定性。

!!! solution math-env unnumbered "解"
    先取线性主部：

    $$
    A=
    \begin{pmatrix}
    -2&1&-1\\
    1&-1&0\\
    1&1&-1
    \end{pmatrix}.
    $$

    非线性项满足

    $$
    \frac{\|R(X)\|}{\|X\|}\to0
    \qquad(\|X\|\to0).
    $$

    特征多项式为

    $$
    \det(A-\lambda E)
    =-\lambda^3-4\lambda^2-5\lambda-3.
    $$

    只需研究

    $$
    P(\lambda)=\lambda^3+4\lambda^2+5\lambda+3.
    $$

    系数全部为正，再算三阶 Hurwitz 矩阵：

    $$
    H_3=
    \begin{pmatrix}
    4&1&0\\
    3&5&4\\
    0&0&5
    \end{pmatrix}.
    $$

    顺序主子式为

    $$
    \Delta_1=4>0,
    \qquad
    \Delta_2=17>0,
    \qquad
    \Delta_3=85>0.
    $$

    因此所有特征值的实部都为负。线性系统的零解渐近稳定，由线性近似定理，原非线性系统的零解也渐近稳定。

---

## 4. Lyapunov 第二方法

这一节讨论自治系统

$$
X'=F(X),
\qquad F(0)=0,
$$

在原点附近的稳定性。

!!! definition math-env numbered "定义 6.5（正定与负定）"
    设函数 $V(X)$ 满足：

    1. $V(0)=0$；
    2. 在原点附近连续可微；
    3. 对 $0<\|X\|<h$，都有 $V(X)>0$。

    则称 $V$ 为正定函数。若条件 3 改成 $V(X)<0$，则称 $V$ 为负定函数。

!!! definition math-env numbered "定义 6.6（常正与常负）"
    若 $V$ 在原点附近连续可微，$V(0)=0$，并且对 $0<\|X\|<h$，

    $$
    V(X)\ge0,
    $$

    则称 $V$ 为常正函数。若 $V(X)\le0$，则称 $V$ 为常负函数。

沿系统轨线求导：

$$
\dot V(X)
=\nabla_XV(X)\cdot F(X).
$$

它表示 $V$ 沿解变化的速度。如果选出的 $V$ 像“能量”一样，在平衡点外恒正，而能量只减不增，就能推出稳定性。

!!! theorem math-env numbered "定理 6.10"
    若存在原点邻域上的正定函数 $V$，使得

    $$
    \dot V=\nabla_XV\cdot F
    $$

    常负，则零解稳定。

直观上，任取一个小水平集

$$
V(X)=c.
$$

因为 $\dot V\le0$，轨线不能从水平集内部穿到外部，所以小初值的解会一直留在原点附近。

!!! theorem math-env numbered "定理 6.11"
    若存在正定函数 $V$，使得 $\dot V$ 负定，则零解渐近稳定。

这里不仅不能穿过水平集，还会不断进入更小的水平集，最终回到原点。

!!! theorem math-env numbered "定理 6.12"
    若存在正定函数 $V$，使得 $\dot V$ 正定，则零解不稳定。

移动方向会让 $V$ 增大，因此初值即使很小，也会被推向更大的邻域。

还有一类判据只要求在某个区域上让 $V$ 增加。

!!! theorem math-env numbered "定理 6.13（Chetaev 不稳定判据）"
    若存在原点邻域 $U$ 和开区域 $N\subset U$，满足：

    1. $V\in C^1(N)$，$V(0)=0$；
    2. $0\in\partial N$，且 $V=0$ 于 $N$ 靠近原点的边界；
    3. 在 $N$ 内，$\dot V=\nabla_XV\cdot F$ 正定。

    则零解不稳定。

满足这些条件的 $V$ 称为 Lyapunov 函数。难处通常在构造，而不是验证。常见做法是尝试二次型、径向函数，或利用系统中已经出现的不变量。

---

## 本章小结

稳定描述扰动是否始终受限，吸引描述扰动是否最终归零，渐近稳定要求同时满足二者。

线性系统可以直接看基解矩阵是否增长。常系数系统看特征值，实部为负就渐近稳定，实部为零时还要检查 Jordan 块。非线性系统的线性近似在非临界情形下决定稳定性。高次多项式的根位置可以用 Routh-Hurwitz 判据判断。

Lyapunov 第二方法则绕开显式解，寻找一个沿轨线单调变化的能量型函数。$\dot V\le0$ 给出稳定，$\dot V<0$ 给出渐近稳定，$\dot V>0$ 可以给出不稳定。
