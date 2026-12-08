---
title: "一阶常微分方程"
---

# 第二章：一阶常微分方程

## 1. 线性方程

### 1.1 齐次方程

!!! definition math-env numbered "定义 2.1"
    若 $p(x),q(x)\in C(I)$，则称

    $$
    y'=p(x)y+q(x)
    $$

    为区间 $I$ 上的线性方程。若 $q(x)\equiv0$，则称

    $$
    y'=p(x)y
    $$

    为线性齐次方程。

!!! problem math-env numbered "问题 2.1"
    求解齐次方程

    $$
    y'=p(x)y,
    $$

    其中 $p(x)\in C(I)$。

!!! solution math-env unnumbered "解"
    **解法一**

    猜测解具有形式

    $$
    y=Ce^{\int p(x)\,dx}.
    $$

    验证时先看 $y=0$，它显然是一个解。再看 $y\neq0$，有

    $$
    \frac{y'}{y}=p(x),
    $$

    即

    $$
    \left(\ln|y|\right)'=p(x).
    $$

    积分得到

    $$
    \ln|y|=\int p(x)\,dx+C_1,
    $$

    从而

    $$
    y=\pm e^{C_1}e^{\int p(x)\,dx}.
    $$

    因此 $y=Ce^{\int p(x)\,dx}$ 包含零解和全部非零解，其中 $C\in\mathbb{R}$。

    **解法二**

    将齐次方程写成

    $$
    y'-p(x)y=0.
    $$

    乘以积分因子 $e^{-\int p(x)\,dx}$：

    $$
    \left(ye^{-\int p(x)\,dx}\right)'=0.
    $$

    所以

    $$
    ye^{-\int p(x)\,dx}=C,
    $$

    即

    $$
    y=Ce^{\int p(x)\,dx}.
    $$

### 1.2 非齐次方程

!!! problem math-env numbered "问题 2.2"
    求解非齐次方程

    $$
    y'=p(x)y+q(x),
    $$

    其中 $p(x),q(x)\in C(I)$。

!!! solution math-env unnumbered "解"
    两边乘以同一个积分因子：

    $$
    \left(ye^{-\int p(x)\,dx}\right)'
    =q(x)e^{-\int p(x)\,dx}.
    $$

    积分并整理，得到

    $$
    y=e^{\int p(x)\,dx}
    \left(\int q(x)e^{-\int p(x)\,dx}\,dx+C\right),
    \qquad C\in\mathbb{R}.
    $$

!!! lemma math-env numbered "引理 2.1"
    线性方程

    $$
    y'=p(x)y+q(x)
    $$

    的通解为

    $$
    y=e^{\int p(x)\,dx}
    \left(\int q(x)e^{-\int p(x)\,dx}\,dx+C\right),
    $$

    其中 $C\in\mathbb{R}$。

    若给定初值条件 $y(x_0)=y_0$，则有唯一解

    $$
    y=e^{\int_{x_0}^x p(t)\,dt}
    \left(
    y_0+\int_{x_0}^x q(t)e^{-\int_{x_0}^t p(s)\,ds}\,dt
    \right).
    $$

!!! example math-env numbered "例 2.1"
    求解初值问题

    $$
    \begin{cases}
    y'(t)=0.005-\dfrac{y(t)}{900},\\[4pt]
    y(0)=0.
    \end{cases}
    $$

!!! solution math-env unnumbered "解"
    这里 $p(t)=-\dfrac1{900}$，$q(t)=0.005$，积分因子为 $e^{-t/900}$。因此

    $$
    \begin{aligned}
    y(t)
    &=e^{-t/900}\int_0^t 0.005e^{s/900}\,ds\\
    &=4.5\left(1-e^{-t/900}\right).
    \end{aligned}
    $$

### 1.3 线性方程的性质

#### 齐次方程

1. 解恒等于零，或者恒不等于零。
2. 若 $p\in C(I)$，则解在整个区间 $I$ 上存在。
3. 所有解构成的集合是一维线性空间。

#### 非齐次方程

1. 初值问题

   $$
   \begin{cases}
   y'=p(x)y+q(x),\\[4pt]
   y(x_0)=y_0
   \end{cases}
   $$

   存在唯一解。
2. 若 $p,q\in C(I)$，则解在整个区间 $I$ 上存在。
3. 非齐次方程的通解等于齐次方程通解与一个特解之和。
4. 叠加原理：若

   $$
   \begin{cases}
   y_1'=p(x)y_1+q_1(x),\\
   y_2'=p(x)y_2+q_2(x),
   \end{cases}
   $$

   则 $c_1y_1+c_2y_2$ 是方程

   $$
   y'=p(x)y+\left(c_1q_1(x)+c_2q_2(x)\right)
   $$

   的解。

!!! example math-env numbered "例 2.2"
    已知 $f(x)\in C'(I)$，求解积分方程

    $$
    2\int_0^x(x+1-t)f'(t)\,dt=x^2-1+f(x).
    $$

!!! solution math-env unnumbered "解"
    令 $x=0$，得到 $f(0)=1$，所以这是一个初值问题。

    对等式两边关于 $x$ 求导：

    $$
    2\int_0^xf'(t)\,dt+2f'(x)=2x+f'(x).
    $$

    由于 $\int_0^xf'(t)\,dt=f(x)-1$，所以

    $$
    2f(x)-2+2f'(x)=2x+f'(x),
    $$

    即

    $$
    f'(x)=-2f(x)+2x+2.
    $$

    结合 $f(0)=1$，解得

    $$
    f(x)=x+\frac12-\frac12e^{-2x}.
    $$

---

## 2. 非线性方程

### 2.1 变量分离方程

!!! definition math-env numbered "定义 2.2"
    若方程可以写成

    $$
    y'=f(x)g(y),
    $$

    则称它为变量分离方程。

!!! problem math-env numbered "问题 2.3"
    求解

    $$
    y'=f(x)g(y),
    $$

    其中 $f(x)\in C(I)$，$g(y)\in C(J)$。

!!! solution math-env unnumbered "解"
    若存在常数 $y^*$ 使 $g(y^*)=0$，则常值函数 $y=y^*$ 是解。

    若 $g(y)\neq0$，则

    $$
    \frac{dy}{g(y)}=f(x)\,dx.
    $$

    积分得到隐式通解

    $$
    \int\frac{dy}{g(y)}=\int f(x)\,dx+C,
    \qquad C\in\mathbb{R}.
    $$

!!! example math-env numbered "例 2.3 人口增长模型"
    求解 Logistic 初值问题

    $$
    \begin{cases}
    p'=(a-bp)p,\\
    p(0)=p_0.
    \end{cases}
    $$

!!! solution math-env unnumbered "解"
    常数解满足 $(a-bp)p=0$，因此 $p\equiv0$ 和 $p\equiv\dfrac ab$ 都是解。

    当 $p\neq0,\dfrac ab$ 时，

    $$
    \frac{p'}{(a-bp)p}=1.
    $$

    积分得到

    $$
    \frac1a\ln\left|\frac{p}{a-bp}\right|=t+C_1,
    $$

    所以

    $$
    \frac{p}{a-bp}=Ce^{at}.
    $$

    解出 $p$：

    $$
    p(t)=\frac{aCe^{at}}{1+bCe^{at}}.
    $$

    由 $p(0)=p_0$，得到

    $$
    C=\frac{p_0}{a-bp_0}.
    $$

    因此

    $$
    p(t)=\frac{a}{\left(\frac{a}{p_0}-b\right)e^{-at}+b}.
    $$

!!! example math-env numbered "例 2.4"
    求解初值问题

    $$
    \begin{cases}
    yy'+(1+y^2)\sin x=0,\\
    y(0)=1.
    \end{cases}
    $$

!!! solution math-env unnumbered "解"
    分离变量：

    $$
    \frac{y\,dy}{1+y^2}=-\sin x\,dx.
    $$

    积分得

    $$
    \frac12\ln(1+y^2)=\cos x+C_1,
    $$

    即

    $$
    1+y^2=Ce^{2\cos x}.
    $$

    由 $y(0)=1$ 得 $C=2e^{-2}$，因此

    $$
    y=\sqrt{2e^{-4\sin^2\frac{x}{2}}-1}.
    $$

    根号内的表达式在

    $$
    x^*=\pm2\arcsin\frac{\sqrt{\ln2}}2
    $$

    处等于零。区间端点处 $y=0$ 有定义，但导数不存在，所以解的存在区间为

    $$
    \left(
    -2\arcsin\frac{\sqrt{\ln2}}2,\,
    2\arcsin\frac{\sqrt{\ln2}}2
    \right).
    $$

!!! example math-env numbered "例 2.5"
    证明初值问题

    $$
    \begin{cases}
    y'=\dfrac32y^{1/3},\\[4pt]
    y(0)=0
    \end{cases}
    $$

    有无穷多个解。

!!! solution math-env unnumbered "解"
    $y\equiv0$ 是一个解。

    当 $y\neq0$ 时，

    $$
    \frac{dy}{y^{1/3}}=\frac32\,dx,
    $$

    所以

    $$
    y^{2/3}=x+C.
    $$

    对任意 $c\ge0$，定义

    $$
    y_c(x)=
    \begin{cases}
    0,&x<c,\\
    \pm(x-c)^{3/2},&x\ge c.
    \end{cases}
    $$

    这些函数都在 $x=0$ 处取零，并满足原方程，因此原初值问题有无穷多个解。

线性方程与非线性方程在初值问题和解的存在范围上有一些差别：

| 项目 | 线性方程 | 非线性方程 |
|------|----------|------------|
| 初值问题解的唯一性 | 一定存在唯一解 | 不一定 |
| 系数连续时解的存在范围 | 在整个区间上存在 | 不一定 |
| 不同初值对应解的存在区间 | 可以相同 | 不一定相同 |

### 2.2 齐次方程

这里的“齐次”与线性方程中的“齐次”含义不同。

!!! definition math-env numbered "定义 2.3"
    若对任意 $\lambda\neq0$，都有

    $$
    f(\lambda x,\lambda y)=\lambda^kf(x,y),
    $$

    则称 $f(x,y)$ 为 $k$ 次齐次函数。

齐次方程的右端取 $0$ 次齐次函数。令 $\lambda=\dfrac1x$，得到

$$
\frac{dy}{dx}
=f(x,y)
=f\left(1,\frac yx\right)
\triangleq g\left(\frac yx\right).
$$

作代换

$$
u=\frac yx,\qquad y=ux,
$$

则

$$
u+xu'=g(u),
$$

即

$$
u'=\frac{g(u)-u}{x}.
$$

方程转化成了变量分离方程。

!!! example math-env numbered "例 2.6"
    求解

    $$
    y'=\frac{x+y}{x-y}.
    $$

!!! solution math-env unnumbered "解"
    令 $u=\dfrac yx$，则 $y=ux$，且

    $$
    u+xu'=\frac{1+u}{1-u}.
    $$

    因此

    $$
    u'=\frac{1+u^2}{x(1-u)}.
    $$

    分离变量：

    $$
    \frac{1-u}{1+u^2}\,du=\frac{dx}{x}.
    $$

    积分得到

    $$
    \arctan u-\frac12\ln(1+u^2)=\ln|x|+C.
    $$

    代回 $u=\dfrac yx$，得到隐式通解

    $$
    \sqrt{x^2+y^2}=Ce^{\arctan\frac yx}.
    $$

!!! example math-env numbered "例 2.7"
    求解

    $$
    y'=\frac{x+y+1}{x-y+2}.
    $$

!!! solution math-env unnumbered "解"
    两条直线的交点为 $\left(-\dfrac32,\dfrac12\right)$。作平移

    $$
    \xi=x+\frac32,\qquad \eta=y-\frac12,
    $$

    原方程变为

    $$
    \frac{d\eta}{d\xi}=\frac{\xi+\eta}{\xi-\eta}.
    $$

    利用例 2.6 的结果，

    $$
    \sqrt{\xi^2+\eta^2}
    =Ce^{\arctan\frac{\eta}{\xi}}.
    $$

    代回 $x,y$，得到

    $$
    \sqrt{\left(x+\frac32\right)^2+\left(y-\frac12\right)^2}
    =C\exp\left(
    \arctan\frac{y-\frac12}{x+\frac32}
    \right).
    $$

### 2.3 伯努利方程

!!! problem math-env numbered "问题 2.4"
    求解伯努利方程

    $$
    y'=p(x)y+q(x)y^\alpha,
    $$

    其中 $p(x),q(x)\in C(I)$，$\alpha\neq0,1$。

!!! solution math-env unnumbered "解"
    两边乘以 $y^{-\alpha}$：

    $$
    y'y^{-\alpha}=p(x)y^{1-\alpha}+q(x).
    $$

    令

    $$
    z=y^{1-\alpha},
    $$

    则

    $$
    \begin{aligned}
    z'
    &=(1-\alpha)y^{-\alpha}y'\\
    &=(1-\alpha)p(x)z+(1-\alpha)q(x).
    \end{aligned}
    $$

    于是问题化为一阶线性方程。当 $\alpha>0$ 时，还要单独考虑可能被消去的特解 $y\equiv0$。

### 2.4 Riccati 方程

!!! problem math-env numbered "问题 2.5"
    设 Riccati 方程

    $$
    y'+p(x)y+q(x)y^2=k(x)
    $$

    有一个已知解 $y=y_1(x)$，求它的通解。

!!! solution math-env unnumbered "解"
    令

    $$
    u=y-y_1.
    $$

    代回原方程可得

    $$
    u'+[p(x)+2q(x)y_1]u+q(x)u^2=0.
    $$

    这是关于 $u$ 的伯努利方程。

!!! example math-env numbered "例 2.8"
    求解

    $$
    y'+y^2=\frac{6}{x^2}.
    $$

!!! solution math-env unnumbered "解"
    先猜一个形如 $y=\dfrac cx$ 的解。代入原方程：

    $$
    -\frac{c}{x^2}+\frac{c^2}{x^2}=\frac{6}{x^2},
    $$

    因此

    $$
    c^2-c-6=0,
    $$

    解得 $c=-2,3$。取 $y_1=\dfrac3x$，并令

    $$
    u=y-\frac3x.
    $$

    代回得到

    $$
    u'+\frac6xu+u^2=0.
    $$

    $u\equiv0$ 是解。当 $u\neq0$ 时，令 $z=u^{-1}$，得到

    $$
    z'-\frac6xz=1.
    $$

    解得

    $$
    z=Cx^6-\frac x5,
    $$

    所以

    $$
    y=\frac3x+\frac{1}{Cx^6-\frac x5}
    =\frac{3Cx^5+\frac25}{x\left(Cx^5-\frac15\right)}.
    $$

!!! note math-env unnumbered "可化为变量分离的情形"
    对于方程

    $$
    y'+y^2=bx^m,\qquad x\neq0,\ y\neq0,
    $$

    当

    $$
    m=0,\,-2,\,-\frac{4k}{2k+1},\,-\frac{4k}{2k-1},
    \qquad k\in\mathbb{N}
    $$

    时，可以通过代换化为变量分离方程。

### 2.5 全微分方程

全微分方程也叫恰当方程。

!!! definition math-env numbered "定义 2.4 全微分"
    当 $f(x,y)\in C'(\Omega)$ 时，

    $$
    df(x,y)
    =\frac{\partial f}{\partial x}\,dx
    +\frac{\partial f}{\partial y}\,dy.
    $$

!!! definition math-env numbered "定义 2.5 格林公式"
    设闭合曲线 $L$ 围成的区域为 $\Omega$，则

    $$
    \oint_L M\,dx+N\,dy
    =\iint_\Omega
    \left(
    \frac{\partial N}{\partial x}
    -\frac{\partial M}{\partial y}
    \right)\,dx\,dy.
    $$

!!! definition math-env numbered "定义 2.6 全微分方程"
    若存在函数 $F(x,y)$，使

    $$
    dF(x,y)=M(x,y)\,dx+N(x,y)\,dy,
    $$

    则称

    $$
    M(x,y)\,dx+N(x,y)\,dy=0
    $$

    为全微分方程，并称 $F(x,y)$ 为原函数。

如果 $M\,dx+N\,dy$ 是全微分，则有

$$
M=F_x,\qquad N=F_y,
$$

从而

$$
M_y=(F_x)_y=(F_y)_x=N_x.
$$

!!! theorem math-env numbered "定理 2.2"
    设 $M(x,y),N(x,y)\in C'(\Omega)$，则

    $$
    M\,dx+N\,dy=0
    $$

    是恰当方程的充分必要条件为

    $$
    M_y=N_x.
    $$

!!! solution math-env unnumbered "证明"
    必要性已经由混合偏导相等得到。

    反过来，若 $M_y=N_x$，在单连通区域内可以构造函数

    $$
    F(x,y)=\int_{x_0}^xM(t,y_0)\,dt
    +\int_{y_0}^yN(x,s)\,ds.
    $$

    直接求偏导可得 $F_x=M$、$F_y=N$，因此

    $$
    dF=M\,dx+N\,dy.
    $$

    所以原方程是全微分方程。

!!! example math-env numbered "例 2.9"
    求解

    $$
    (3x^2y+8xy^2)\,dx+(x^3+8x^2y+12y^2)\,dy=0.
    $$

!!! solution math-env unnumbered "解"
    **解法一**

    记

    $$
    M=3x^2y+8xy^2,\qquad N=x^3+8x^2y+12y^2.
    $$

    由于

    $$
    M_y=3x^2+16xy=N_x,
    $$

    原方程是全微分方程。

    设

    $$
    F(x,y)=\int M\,dx+f(y)
    =x^3y+4x^2y^2+f(y).
    $$

    由 $F_y=N$ 得

    $$
    x^3+8x^2y+f'(y)
    =x^3+8x^2y+12y^2,
    $$

    所以 $f'(y)=12y^2$，取 $f(y)=4y^3$。通解为

    $$
    x^3y+4x^2y^2+4y^3=C.
    $$

    **解法二**

    固定 $y$，先由 $F_x=M$ 对 $x$ 积分：

    $$
    F(x,y)=x^3y+4x^2y^2+C(y).
    $$

    因为固定了 $y$，积分“常数”可能与 $y$ 有关。再由 $F_y=N$ 得到

    $$
    x^3+8x^2y+C'(y)
    =x^3+8x^2y+12y^2,
    $$

    因此 $C(y)=4y^3$。

    **解法三**

    原式可以直接拆成三个全微分：

    $$
    \begin{aligned}
    &(3x^2y\,dx+x^3\,dy)
    +(8xy^2\,dx+8x^2y\,dy)
    +(12y^2\,dy)=0,\\
    \Longrightarrow\quad
    &d(x^3y)+d(4x^2y^2)+d(4y^3)=0.
    \end{aligned}
    $$

    所以

    $$
    x^3y+4x^2y^2+4y^3=C.
    $$

若 $M_y\neq N_x$，可以寻找积分因子 $\mu\neq0$，使

$$
\mu M\,dx+\mu N\,dy=0
$$

成为全微分方程。此时需要满足

$$
(\mu M)_y=(\mu N)_x.
$$

若积分因子只与 $x$ 有关，则

$$
\frac{\mu'}{\mu}=\frac{M_y-N_x}{N}.
$$

右端只与 $x$ 有关时，

$$
\mu(x)=e^{\int\frac{M_y-N_x}{N}\,dx}.
$$

若积分因子只与 $y$ 有关，则

$$
\frac{\mu'}{\mu}=\frac{N_x-M_y}{M},
$$

右端只与 $y$ 有关时，

$$
\mu(y)=e^{\int\frac{N_x-M_y}{M}\,dy}.
$$

!!! example math-env numbered "例 2.10"
    求解

    $$
    (3x^3+y)\,dx+(2x^2y-x)\,dy=0.
    $$

!!! solution math-env unnumbered "解"
    这里

    $$
    M=3x^3+y,\qquad N=2x^2y-x.
    $$

    因此

    $$
    M_y=1,\qquad N_x=4xy-1.
    $$

    并且

    $$
    \frac{M_y-N_x}{N}
    =\frac{2-4xy}{x(2xy-1)}
    =-\frac2x,
    $$

    它只与 $x$ 有关。取积分因子

    $$
    \mu(x)=e^{\int-\frac2x\,dx}=x^{-2},
    \qquad x\neq0.
    $$

    原方程变为

    $$
    \left(3x+\frac{y}{x^2}\right)\,dx
    +\left(2y-\frac1x\right)\,dy=0.
    $$

    这时

    $$
    d\left(\frac32x^2-\frac yx+y^2\right)=0,
    $$

    所以通解为

    $$
    \frac32x^2-\frac yx+y^2=C.
    $$

!!! theorem math-env numbered "定理 2.3"
    对于 $C'(\Omega)$ 中不全为零的 $M,N$，在局部区域内存在积分因子 $\mu$。

!!! solution math-env unnumbered "证明"
    假设

    $$
    M(x,y)\,dx+N(x,y)\,dy=0
    $$

    有通解 $F(x,y)=C$，则

    $$
    dF=F_x\,dx+F_y\,dy=0.
    $$

    因为 $M\,dx+N\,dy=0$ 与 $dF=0$ 是同一个方程，所以存在函数 $\mu(x,y)$，使

    $$
    \frac{F_x}{M}
    =\frac{F_y}{N}
    \triangleq\mu(x,y).
    $$

    因此

    $$
    \mu(M\,dx+N\,dy)=dF,
    $$

    积分因子存在。

!!! theorem math-env numbered "定理 2.4"
    设 $\mu\neq0$ 是 $M\,dx+N\,dy=0$ 的积分因子，且 $\varphi\in C^1$，则

    $$
    \varphi(F(x,y))\mu(x,y)
    $$

    也是积分因子。

!!! solution math-env unnumbered "证明"
    因为

    $$
    \mu(M\,dx+N\,dy)=dF,
    $$

    所以

    $$
    \begin{aligned}
    \varphi(F)\mu(M\,dx+N\,dy)
    &=\varphi(F)\,dF\\
    &=d\left(\int\varphi(F)\,dF\right).
    \end{aligned}
    $$

    因此 $\varphi(F)\mu$ 仍是积分因子。

!!! example math-env numbered "例 2.11"
    求解

    $$
    \left(\frac yx+3x^2\right)\,dx
    +\left(1+\frac{x^3}{y}\right)\,dy=0.
    $$

!!! solution math-env unnumbered "解"
    先分开看两组项：

    $$
    \frac yx\,dx+dy=0,
    \qquad
    3x^2\,dx+\frac{x^3}{y}\,dy=0.
    $$

    第一组有积分因子 $\mu_1=x$ 和原函数 $F_1=xy$，第二组有积分因子 $\mu_2=y$ 和原函数 $F_2=x^3y$。

    寻找公共积分因子

    $$
    \mu=x(xy)^\alpha=y(x^3y)^\beta.
    $$

    比较指数：

    $$
    \begin{cases}
    1+\alpha=3\beta,\\
    \alpha=1+\beta.
    \end{cases}
    $$

    解得 $\alpha=2$、$\beta=1$，因此

    $$
    \mu=x^3y^2.
    $$

    相应的原函数为

    $$
    F(x,y)=\frac13x^3y^3+\frac12x^6y^2,
    $$

    通解为

    $$
    \frac13x^3y^3+\frac12x^6y^2=C.
    $$

---

## 3. 一般形式

考虑一阶方程的一般形式

$$
F(x,y,y')=0.
$$

令 $p=y'$，则 $F(x,y,p)=0$ 表示 $\mathbb{R}^3$ 中的一张曲面。若能用参数 $s,t$ 把曲面表示为

$$
x=x(s,t),\qquad y=y(s,t),\qquad p=p(s,t),
$$

还需要在曲面上选出满足

$$
dy=p\,dx
$$

的曲线。把参数表示代入，就得到

$$
y_s\,ds+y_t\,dt
=p\left(x_s\,ds+x_t\,dt\right).
$$

由此可以确定 $s,t$ 之间的关系，再代回参数式得到解。

!!! example math-env numbered "例 2.12"
    求解可化为 $y=f(x,y')$ 的方程

    $$
    x(y')^2-2yy'+9x=0.
    $$

!!! solution math-env unnumbered "解"
    令 $p=y'$，从原方程解出 $y$：

    $$
    y=\frac{xp^2+9x}{2p}
    =\frac{xp}{2}+\frac{9x}{2p}.
    $$

    对 $x$ 求导并利用 $dy=p\,dx$：

    $$
    \left(\frac{9}{2p}-\frac p2\right)\,dx
    +\left(\frac x2-\frac{9x}{2p^2}\right)\,dp=0.
    $$

    整理为

    $$
    \left(\frac12-\frac{9}{2p^2}\right)(x\,dp-p\,dx)=0.
    $$

    因此 $p=\pm3$，或 $p=Cx$。代回 $y$ 的表达式，得到

    $$
    y=\pm3x
    \qquad\text{或}\qquad
    y=\frac C2x^2+\frac{9}{2C}.
    $$

!!! example math-env numbered "例 2.13"
    求解可化为 $x=f(y,y')$ 的方程

    $$
    (y')^3-4xyy'+8y^2=0.
    $$

!!! solution math-env unnumbered "解"
    令 $p=y'$，从原方程解出 $x$：

    $$
    x=\frac{p^3+8y^2}{4yp}
    =\frac{p^2}{4y}+\frac{2y}{p}.
    $$

    利用 $dy=p\,dx$，得到

    $$
    \left(1-\frac{p^3}{4y^2}\right)\,dy
    +\left(\frac{p^2}{2y}-\frac{2y}{p}\right)\,dp=0.
    $$

    左边可以分解为

    $$
    \left(1-\frac{p^3}{4y^2}\right)
    \left(dy-\frac{2y}{p}\,dp\right)=0.
    $$

    于是

    $$
    1=\frac{p^3}{4y^2}
    \qquad\text{或}\qquad
    dy=\frac{2y}{p}\,dp.
    $$

    分别得到

    $$
    p=(2y)^{2/3}
    \qquad\text{或}\qquad
    p=C\sqrt y.
    $$

    代回 $x$ 的表达式，得到

    $$
    y=\frac4{27}x^3
    \qquad\text{或}\qquad
    y=C(x-C)^2.
    $$

---

## 4. 奇解

!!! definition math-env numbered "定义 2.7"
    设方程 $F(x,y,y')=0$ 的通解族为

    $$
    \Gamma=\{(x,y)\mid y=\psi(x),\ x\in I\}.
    $$

    若存在不属于 $\Gamma$ 的解 $y=\varphi(x)$，并且对于它上面的任意一点 $(x_0,y_0)$，都存在一条通解族中的曲线 $\psi(x)$，使 $\psi$ 与 $\varphi$ 在 $(x_0,y_0)$ 处相切，则称 $y=\varphi(x)$ 为该方程的奇解。

方程的全部解由通解族和奇解组成。

!!! example math-env numbered "例 2.14 克莱罗方程"
    求解

    $$
    y=xy'+f(y'),
    $$

    其中 $f''\neq0$。

!!! solution math-env unnumbered "解"
    令 $p=y'$，则

    $$
    y=xp+f(p).
    $$

    两边对 $x$ 求导：

    $$
    p=xp'+p+f'(p)p'.
    $$

    因此

    $$
    [x+f'(p)]p'=0.
    $$

    若 $p'=0$，则 $p=C$，得到直线族

    $$
    y=Cx+f(C).
    $$

    若 $x+f'(p)=0$，则得到参数形式的另一族解

    $$
    \begin{cases}
    x=-f'(p),\\
    y=-pf'(p)+f(p).
    \end{cases}
    $$

    后一条曲线与直线族中的每一条相切，因此是奇解。

为了不求通解而直接寻找奇解，需要用到 $p$-判别式。

!!! theorem math-env numbered "定理 2.5"
    设

    $$
    F(x,y,p)\in C(G),
    \qquad
    \frac{\partial F}{\partial y},
    \frac{\partial F}{\partial p}\in C(G).
    $$

    若 $y=\varphi(x)$ 是奇解，并令 $p=\varphi'(x)$，则它必须满足

    $$
    \begin{cases}
    F(x,y,p)=0,\\
    F_p(x,y,p)=0.
    \end{cases}
    $$

    消去 $p$ 后得到的曲线称为 $p$-判别曲线。

!!! solution math-env unnumbered "证明"
    设存在 $x_0\in I$，使

    $$
    F_p(x_0,\varphi(x_0),\varphi'(x_0))\neq0.
    $$

    由隐函数定理，在 $(x_0,\varphi(x_0),\varphi'(x_0))$ 附近可以从 $F(x,y,p)=0$ 解出

    $$
    p=f(x,y).
    $$

    奇解与通解族在这一点相切，因此过 $(x_0,\varphi(x_0))$ 至少有两条不同的解曲线。这违反了初值问题

    $$
    \begin{cases}
    y'=f(x,y),\\
    y(x_0)=\varphi(x_0)
    \end{cases}
    $$

    的解的唯一性，矛盾。

对于 $p$-判别曲线 $y=\varphi(x)$，如果对所有 $x\in I$ 都有

$$
\begin{cases}
F_y(x,\varphi(x),\varphi'(x))\neq0,\\
F_{pp}(x,\varphi(x),\varphi'(x))\neq0,\\
F_p(x,\varphi(x),\varphi'(x))=0,
\end{cases}
$$

则它确实是奇解。

---

## 5. 可降阶的二阶方程

一般的二阶方程

$$
y''=f(x,y,y')
$$

会在下一章继续讨论。这里先看三种可以直接降为一阶方程的特殊情形。

### 5.1 右端只含自变量

若

$$
y''=f(x),
$$

则连续积分两次：

$$
y'=\int f(x)\,dx+C_1,
$$

$$
y=\int\left(\int f(x)\,dx+C_1\right)\,dx+C_2.
$$

### 5.2 右端不含未知函数

若

$$
y''=f(x,y'),
$$

令 $p=y'$，得到一阶方程

$$
p'=f(x,p).
$$

解出

$$
p=\varphi(x,C_1),
$$

再积分一次：

$$
y=\int\varphi(x,C_1)\,dx+C_2.
$$

### 5.3 右端不含自变量

若

$$
y''=f(y,y'),
$$

令 $p=y'$，并把 $p$ 看成 $y$ 的函数：

$$
p'=\frac{dp}{dy}\frac{dy}{dx}
=p\frac{dp}{dy}.
$$

于是

$$
p\frac{dp}{dy}=f(y,p).
$$

这是以 $y$ 为自变量、$p$ 为未知函数的一阶方程。解出

$$
p=p(y,C_1)
$$

后，再由

$$
y'=p(y,C_1)
$$

分离变量并积分，得到

$$
y=\varphi(x,C_1,C_2).
$$
