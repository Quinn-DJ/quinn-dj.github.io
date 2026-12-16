---
title: "一阶偏微分方程"
up: 07-geometric-theory.md
tags:
  - 常微分方程
  - 偏微分方程
  - 特征线法
---

# 第八章：一阶偏微分方程（PDE）

> 一阶偏微分方程（partial differential equation，PDE）可以先改写成一族常微分方程。沿着特殊曲线移动时，未知函数的变化受一个常微分方程控制，这些曲线就是特征线。特征线法和首次积分法都是在这个想法上展开。

---

## 1. 一阶线性偏微分方程

一阶偏微分方程的一般形式为

$$
F(t,x,u,u_t,u_x)=0.
$$

若方程不显含未知函数的导数，就退化成代数关系。若只含某一个方向导数，则可以沿特征线把它降为一维问题。

先看

$$
u_t+c u_x=0,
\qquad c\in\mathbb{R}.
$$

这里

$$
u_t=\frac{\partial u}{\partial t},
\qquad
u_x=\frac{\partial u}{\partial x}.
$$

两个理解方式都很方便。

第一，写成内积：

$$
(1,c)\cdot(u_t,u_x)=0.
$$

向量 $(u_t,u_x)$ 在每一点都与常向量 $(1,c)$ 垂直。

第二，取方向向量

$$
V=(c,1).
$$

沿 $V$ 的方向导数为

$$
\begin{aligned}
D_Vu
&=V\cdot(u_x,u_t)\\
&=c u_x+u_t\\
&=0.
\end{aligned}
$$

因此 $u$ 沿着满足

$$
x-x_0=ct
$$

的直线保持不变。设初值为

$$
u(0,x)=g(x).
$$

在直线

$$
x-ct=x_0
$$

上有

$$
u(t,x)=u(0,x-ct)=g(x-ct).
$$

这就是一阶线性偏微分方程的基本解。直线

$$
x=x_0+ct
$$

称为特征线。

把特征线参数化：

$$
\begin{cases}
t=s,\\
x=x_0+cs.
\end{cases}
$$

在这条曲线上令

$$
U(s)=u(s,x_0+cs).
$$

则

$$
\begin{aligned}
\frac{dU}{ds}
&=u_t\frac{dt}{ds}+u_x\frac{dx}{ds}\\
&=u_t+c u_x\\
&=0.
\end{aligned}
$$

再加上初值

$$
U(0)=g(x_0),
$$

偏微分方程就变成了一个常微分方程。整个过程可以写成特征方程组

$$
\begin{cases}
\dfrac{dt}{ds}=1,&t(0)=0,\\[4pt]
\dfrac{dx}{ds}=c,&x(0)=x_0,\\[4pt]
\dfrac{du}{ds}=0,&u(0)=g(x_0).
\end{cases}
$$

由此得到 $t=s$，$x=x_0+cs$，$u=g(x_0)$，消去 $s,x_0$ 后就是 $u=g(x-ct)$。

---

## 2. 一般的一阶线性与拟线性方程

考虑更一般的初值问题

$$
\begin{cases}
a(t,x,u)u_t+b(t,x,u)u_x=c(t,x,u),\\
u(0,x)=g(x).
\end{cases}
$$

这里 $a,b,c$ 都可以依赖未知函数 $u$，所以这是拟线性方程。

特征方程组为

$$
\begin{cases}
\dfrac{dt}{ds}=a(t,x,u),&t(0)=0,\\[4pt]
\dfrac{dx}{ds}=b(t,x,u),&x(0)=x_0,\\[4pt]
\dfrac{du}{ds}=c(t,x,u),&u(0)=g(x_0).
\end{cases}
$$

若 $a,b,c$ 足够光滑，初值问题在局部由 Picard 定理给出唯一解

$$
\begin{cases}
t=t(s,x_0),\\
x=x(s,x_0),\\
u=u(s,x_0).
\end{cases}
$$

为了从 $(t,x)$ 反求 $(s,x_0)$，需要映射

$$
(s,x_0)\mapsto(t,x)
$$

的 Jacobian 不为零。若

$$
\frac{\partial(t,x)}{\partial(s,x_0)}
=
\begin{vmatrix}
t_s&t_{x_0}\\
x_s&x_{x_0}
\end{vmatrix}\ne0,
$$

由隐函数定理可以局部反解

$$
s=s(t,x),
\qquad
x_0=x_0(t,x).
$$

代回特征解，就得到原偏微分方程在 $(t,x)$ 平面上的解

$$
u(t,x)=u(s(t,x),x_0(t,x)).
$$

若 Jacobian 变为零，特征线可能相交，解可能出现多值或梯度爆破。这是拟线性方程区别于线性方程的重要现象。

!!! example math-env numbered "例 8.1（Burgers 方程）"
    求解

    $$
    \begin{cases}
    u_t+u u_x=0,\\
    u(0,x)=x.
    \end{cases}
    $$

!!! solution math-env unnumbered "解"
    特征方程组为

    $$
    \begin{cases}
    \dfrac{dt}{ds}=1,&t(0)=0,\\[4pt]
    \dfrac{dx}{ds}=u,&x(0)=x_0,\\[4pt]
    \dfrac{du}{ds}=0,&u(0)=x_0.
    \end{cases}
    $$

    因此

    $$
    t=s,
    \qquad
    u=x_0,
    \qquad
    x=x_0s+x_0=x_0(1+t).
    $$

    当 $t\ne-1$ 时，

    $$
    x_0=\frac{x}{1+t},
    $$

    所以

    $$
    u(t,x)=\frac{x}{1+t}.
    $$

    在 $t=-1$ 处，特征线全部挤到原点，Jacobian 为零，古典解无法继续向后延伸。向前演化时，这个初值在 $t>0$ 上仍然正常。

!!! example math-env numbered "例 8.2"
    求解

    $$
    \begin{cases}
    u_t+x u_x=x,\\
    u(0,x)=x^3.
    \end{cases}
    $$

!!! solution math-env unnumbered "解"
    特征方程组为

    $$
    \begin{cases}
    \dfrac{dt}{ds}=1,&t(0)=0,\\[4pt]
    \dfrac{dx}{ds}=x,&x(0)=x_0,\\[4pt]
    \dfrac{du}{ds}=x,&u(0)=x_0^3.
    \end{cases}
    $$

    前两条给出

    $$
    t=s,
    \qquad
    x=x_0e^s.
    $$

    于是

    $$
    \frac{du}{ds}=x=x_0e^s.
    $$

    积分得到

    $$
    u=x_0^3+x_0(e^s-1).
    $$

    代回

    $$
    s=t,
    \qquad
    x_0=xe^{-t},
    $$

    得到

    $$
    \begin{aligned}
    u(t,x)
    &=x^3e^{-3t}
    +xe^{-t}(e^t-1)\\
    &=x^3e^{-3t}+x(1-e^{-t}).
    \end{aligned}
    $$

---

## 3. 首次积分法

### 3.1 齐次线性偏微分方程

先看

$$
A_1\frac{\partial u}{\partial x_1}
+\cdots+
A_n\frac{\partial u}{\partial x_n}=0.
$$

特征方程为

$$
\frac{dx_1}{A_1}
=\frac{dx_2}{A_2}
=\cdots
=\frac{dx_n}{A_n}.
$$

它能给出 $n-1$ 个相互独立的首次积分

$$
\varphi_1(x_1,\ldots,x_n),\ldots,
\varphi_{n-1}(x_1,\ldots,x_n).
$$

未知函数在这些特征曲线上不变化，所以通解为

$$
u=g(\varphi_1,\ldots,\varphi_{n-1}),
\qquad
g\in C^1.
$$

### 3.2 拟线性方程

二元拟线性方程

$$
A(x,y,u)u_x+B(x,y,u)u_y=C(x,y,u)
$$

可以写成隐式曲面

$$
F(x,y,u)=0.
$$

由隐函数定理，

$$
u_x=-\frac{F_x}{F_u},
\qquad
u_y=-\frac{F_y}{F_u}.
$$

代入原方程，得到

$$
AF_x+BF_y+CF_u=0.
$$

这变成关于 $F$ 的齐次线性偏微分方程。它的特征方程为

$$
\frac{dx}{A}=\frac{dy}{B}=\frac{du}{C}.
$$

若得到两个独立的首次积分

$$
\varphi_1(x,y,u),
\qquad
\varphi_2(x,y,u),
$$

则原方程的解满足

$$
F=g(\varphi_1,\varphi_2)=0.
$$

对于线性方程，这里的 $A,B,C$ 不含 $u$，特征线可以直接在 $(x,y)$ 平面里求。拟线性方程中，特征曲线同时带着 $u$ 运动，不同的 $u$ 值会让特征线发生弯曲或相交。

!!! example math-env numbered "例 8.3"
    求解

    $$
    uu_t+u_x=1,
    $$

    并使其经过曲线

    $$
    t=a,
    \qquad
    x=a,
    \qquad
    u=\frac a2.
    $$

!!! solution math-env unnumbered "解"

    **特征线法。** 特征方程组为

    $$
    \begin{cases}
    \dfrac{dt}{ds}=u,&t(0)=a,\\[4pt]
    \dfrac{dx}{ds}=1,&x(0)=a,\\[4pt]
    \dfrac{du}{ds}=1,&u(0)=\dfrac a2.
    \end{cases}
    $$

    由后两条方程，

    $$
    x=a+s,
    \qquad
    u=\frac a2+s.
    $$

    代入第一条，

    $$
    t=a+\frac a2s+\frac{s^2}{2}.
    $$

    因为 $s=x-a$，消去 $s,a$ 后可得隐式关系

    $$
    t-\frac12u^2
    =2(x-u)-\frac12(x-u)^2.
    $$

    当 $x\ne2$ 时，还能显式写成

    $$
    u(t,x)
    =\frac{x^2-4x+2t}{2(x-2)}.
    $$

    **首次积分法。** 有

    $$
    \frac{dt}{u}
    =\frac{dx}{1}
    =\frac{du}{1}.
    $$

    从 $dx=du$ 得到

    $$
    x-u=C_2.
    $$

    从 $dt=u\,du$ 得到

    $$
    t-\frac12u^2=C_1.
    $$

    因此通解是一个隐式关系

    $$
    \Phi\left(t-\frac12u^2,x-u\right)=0.
    $$

    在初始曲线上令 $u=a/2$，则

    $$
    C_2=\frac a2,
    \qquad
    C_1=a-\frac{a^2}{8}
    =2C_2-\frac12C_2^2.
    $$

    所以

    $$
    t-\frac12u^2
    =2(x-u)-\frac12(x-u)^2.
    $$

    这与特征线法得到的关系一致。

---

## 本章小结

一阶线性偏微分方程通过特征线化为常微分方程。对

$$
u_t+c u_x=0,
$$

解沿直线 $x-ct=\text{常数}$ 保持为常数，通解为 $u=g(x-ct)$。

一般拟线性方程

$$
a u_t+b u_x=c
$$

由特征方程组

$$
\frac{dt}{a}=\frac{dx}{b}=\frac{du}{c}
$$

描述。找到 n-1 个独立的首次积分，就能写出齐次线性偏微分方程的通解。拟线性方程的特征线相互影响，特征相交时可能出现激波或多值现象。

---

## 相关笔记

- 数学分析的[曲线积分、曲面积分与场论](../analysis/14-line-surface-integrals-and-field-theory.md)介绍了向量场的向量线方程，与这里的一阶偏微分方程特征线方程一致。
