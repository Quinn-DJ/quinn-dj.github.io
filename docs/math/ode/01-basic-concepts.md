---
title: "基本概念"
up: index.md
tags:
  - 常微分方程
  - 微分方程基础
---

# 第一章：基本概念

!!! note math-env unnumbered "记号约定"
    若没有特别说明，后面都采用这些记号：

    - $I$ 表示一段连续的区间。
    - $C(I)$ 表示区间 $I$ 上所有连续函数组成的集合。
    - $C^n(I)$ 表示区间 $I$ 上所有直到 $n$ 阶导数都连续的函数组成的集合。
    - ODE 表示常微分方程（Ordinary Differential Equation）。
    - LODE 表示线性常微分方程（Linear Ordinary Differential Equation）。
    - ODEs 表示常微分方程组（Ordinary Differential Equations System）。
    - $\int p(x)\,dx$ 表示 $p(x)$ 的其中一个原函数。

---

## 1. 微分方程与阶数

微分方程按自变量的个数分为两类：

| 自变量 | 方程类型 |
|--------|----------|
| 一个 | 常微分方程（ODE） |
| 多个 | 偏微分方程（PDE） |

!!! definition math-env numbered "定义 1.1"
    微分方程中实际出现的最高阶导数，称为该微分方程的阶数。

实际系统可以用微分方程表示某个瞬时状态。求解后通常得到一族解，再利用新的观测或条件修正方程。

给微分方程加上定解条件，就得到定解问题。课程里最常见的初值问题也称为柯西问题（Cauchy problem）。

!!! example math-env numbered "例 1.1 单摆"
    设摆角 $\theta$ 充分小，可以近似认为 $\theta \sim \sin\theta$。

    把重力沿运动方向分解，有

    $$
    F=-mg\sin\theta.
    $$

    摆球位移为

    $$
    x=l\theta,
    $$

    于是

    $$
    -mg\sin\theta=ma=ml\theta''.
    $$

    化简得到单摆方程

    $$
    \theta''+\frac{g}{l}\sin\theta=0.
    $$

    在小角度近似下，进一步得到线性方程

    $$
    \theta''+\frac{g}{l}\theta=0.
    $$

微分方程的一般形式是

$$
F(x,y,y',\dots,y^{(n)})=0.
$$

如果能从方程中解出最高阶导数，就得到标准形式

$$
y^{(n)}(x)=F\left(x,y(x),y'(x),\dots,y^{(n-1)}(x)\right).
$$

---

## 2. 解与通解

!!! definition math-env numbered "定义 1.2"
    若 $y=\varphi(x)$ 在区间 $I$ 上有直到 $n$ 阶的连续导数，并且

    $$
    F\left(x,\varphi(x),\varphi'(x),\dots,\varphi^{(n)}(x)\right)=0
    $$

    在 $I$ 上恒成立，则称 $y=\varphi(x)$ 是方程

    $$
    F(x,y,y',\dots,y^{(n)})=0
    $$

    在区间 $I$ 上的一个解。

- 特解不含任意常数。
- 通解写成

    $$
    y=\varphi(x,C_1,C_2,\dots,C_n),
    $$

    它表示一族函数，并包含 $n$ 个独立的任意常数。

!!! definition math-env numbered "定义 1.3"
    若 $C_1,C_2,\dots,C_n$ 使 Jacobi 行列式

    $$
    \begin{vmatrix}
    \dfrac{\partial\varphi}{\partial C_1}
    & \dfrac{\partial\varphi}{\partial C_2}
    & \cdots
    & \dfrac{\partial\varphi}{\partial C_n} \\[6pt]
    \dfrac{\partial\varphi'}{\partial C_1}
    & \dfrac{\partial\varphi'}{\partial C_2}
    & \cdots
    & \dfrac{\partial\varphi'}{\partial C_n} \\[6pt]
    \vdots & \vdots & \ddots & \vdots \\[6pt]
    \dfrac{\partial\varphi^{(n-1)}}{\partial C_1}
    & \dfrac{\partial\varphi^{(n-1)}}{\partial C_2}
    & \cdots
    & \dfrac{\partial\varphi^{(n-1)}}{\partial C_n}
    \end{vmatrix}
    \neq 0,
    $$

    则称 $C_1,C_2,\dots,C_n$ 是独立的。

!!! note math-env unnumbered "说明"
    原 TeX 矩阵最后一行写成了 $\partial^n\varphi/\partial C_i^n$。判断解族中的任意常数是否独立时，最后一行应对应第 $n-1$ 阶导数对各个常数的偏导，这里按后一种写法排版。

---

## 3. 由隐式关系反求一阶方程

已知一族含常数 $C$ 的曲线，对它关于 $x$ 求导，再消去 $C$，就能得到这族曲线共同满足的一阶 ODE。

!!! example math-env numbered "例 1.2"
    求曲线族

    $$
    xy=\ln y+C,\qquad C\in\mathbb{R}
    $$

    满足的一阶 ODE。

!!! solution math-env unnumbered "解"
    两边对 $x$ 求导：

    $$
    y+xy'=\frac{y'}{y}.
    $$

    通过求导已经把 $C$ 消去，这就是所求的一阶方程。

!!! example math-env numbered "例 1.3"
    求曲线族

    $$
    x^2+y^2=2Cx
    $$

    满足的一阶 ODE。

!!! solution math-env unnumbered "解"
    两边对 $x$ 求导，得到

    $$
    2x+2yy'=2C.
    $$

    再由原方程消去 $2C$：

    $$
    x^2+y^2=(2x+2yy')x.
    $$

    整理得

    $$
    2y'=-\frac{x}{y}+\frac{y}{x}.
    $$

