---
title: "线性常微分方程"
up: 03-lodes.md
tags:
  - 常微分方程
  - 线性系统
  - 幂级数解
---

# 第四章：线性常微分方程（LODE）

> 第三章处理的是线性系统，这一章处理单个高阶线性方程。二者通过状态向量联系起来：一个 $n$ 阶方程可以写成一阶线性方程组，所以前面的存在唯一性和基解结构都能直接搬过来。后面分别解决常系数、变系数、幂级数和边值问题。

---

## 1. 解的存在性与基本结构

考虑 $n$ 阶线性常微分方程（linear ordinary differential equation，LODE）

$$
y^{(n)}+p_1(t)y^{(n-1)}
+\cdots+p_{n-1}(t)y'+p_n(t)y=f(t).
\tag{4.1}
$$

令

$$
Y=
\begin{pmatrix}
y\\
y'\\
\vdots\\
y^{(n-1)}
\end{pmatrix}.
$$

则方程等价于一阶线性系统

$$
Y'=A(t)Y+B(t),
$$

其中

$$
A(t)=
\begin{pmatrix}
0&1&0&\cdots&0\\
0&0&1&\cdots&0\\
\vdots&\vdots&\ddots&\ddots&\vdots\\
0&0&\cdots&0&1\\
-p_n(t)&-p_{n-1}(t)&\cdots&-p_2(t)&-p_1(t)
\end{pmatrix},
\qquad
B(t)=
\begin{pmatrix}
0\\0\\\vdots\\0\\f(t)
\end{pmatrix}.
$$

!!! theorem math-env numbered "定理 4.1"
    若

    $$
    p_1(t),\ldots,p_n(t),f(t)\in C(I),
    $$

    且 $t_0\in I$，给定额外 $n$ 个初值

    $$
    y(t_0)=y_0,
    \quad
    y'(t_0)=y_1,
    \quad\cdots,\quad
    y^{(n-1)}(t_0)=y_{n-1},
    $$

    则 $(4.1)$ 在区间 $I$ 上存在唯一解。

这一结论由第三章的线性系统存在唯一性定理直接得到。

### 1.1 齐次方程

先考虑齐次方程

$$
y^{(n)}+p_1(t)y^{(n-1)}
+\cdots+p_n(t)y=0.
\tag{4.2}
$$

!!! theorem math-env numbered "定理 4.2"
    齐次方程 $(4.2)$ 的解空间是 $n$ 维线性空间。若

    $$
    \varphi_1(t),\ldots,\varphi_n(t)
    $$

    是一组线性无关解，则通解为

    $$
    y(t)=c_1\varphi_1(t)+\cdots+c_n\varphi_n(t).
    $$

    这一组解称为齐次方程的一组基本解组（fundamental set of solutions）。

把每一个 $\varphi_j$ 和它的前 $n-1$ 阶导数组成向量：

$$
Y_j(t)=
\begin{pmatrix}
\varphi_j(t)\\
\varphi_j'(t)\\
\vdots\\
\varphi_j^{(n-1)}(t)
\end{pmatrix}.
$$

这些列向量与 $n$ 阶 LODE 的朗斯基行列式（Wronskian）相对应：

$$
W(t)=
\begin{vmatrix}
\varphi_1(t)&\varphi_2(t)&\cdots&\varphi_n(t)\\
\varphi_1'(t)&\varphi_2'(t)&\cdots&\varphi_n'(t)\\
\vdots&\vdots&&\vdots\\
\varphi_1^{(n-1)}(t)&\varphi_2^{(n-1)}(t)&\cdots&\varphi_n^{(n-1)}(t)
\end{vmatrix}.
$$

于是 $\varphi_1,\ldots,\varphi_n$ 线性无关，当且仅当 $W(t)$ 在任意一点不为零。由 Liouville 公式，这也等价于 $W(t)$ 在区间 $I$ 上恒不为零。

!!! lemma math-env numbered "引理 4.3（Liouville 公式）"
    设 $W(t)$ 是齐次方程 $(4.2)$ 的朗斯基行列式，则

    $$
    W(t)=W(t_0)\exp\left(-\int_{t_0}^t p_1(s)\,ds\right).
    $$

**证明。** 将齐次方程写成一阶系统 $Y'=AY$，其中 $A$ 是第一段中的伴随矩阵。矩阵的迹为

$$
\operatorname{tr}A(t)=-p_1(t).
$$

由第三章的 Liouville 公式，

$$
W(t)=W(t_0)\exp\left(\int_{t_0}^t\operatorname{tr}A(s)\,ds\right),
$$

即得结论。$\square$

### 1.2 非齐次方程

!!! theorem math-env numbered "定理 4.4"
    设 $\varphi_1,\ldots,\varphi_n$ 是齐次方程 $(4.2)$ 的基本解组，$y^*$ 是非齐次方程 $(4.1)$ 的一个特解。则 $(4.1)$ 的通解为

    $$
    y(t)
    =c_1\varphi_1(t)+\cdots+c_n\varphi_n(t)+y^*(t).
    $$

所以解非齐次方程只比解齐次方程多两件事：找到一组基本解，再找一个特解。

---

## 2. 常系数齐次方程

下面研究

$$
y^{(n)}+a_1y^{(n-1)}+\cdots+a_{n-1}y'+a_ny=0,
\tag{4.3}
$$

其中 $a_1,\ldots,a_n\in\mathbb{R}$。

猜测

$$
y=e^{\lambda t}.
$$

代入 $(4.3)$，得到特征方程

$$
P(\lambda)
=\lambda^n+a_1\lambda^{n-1}+\cdots+a_{n-1}\lambda+a_n=0.
$$

### 2.1 二阶方程

先看

$$
y''+by'+cy=0.
$$

它的特征方程为

$$
\lambda^2+b\lambda+c=0.
$$

分三种情况：

**两个不同实根。** 若

$$
\lambda_1,\lambda_2\in\mathbb{R},\qquad \lambda_1\ne\lambda_2,
$$

则

$$
y_1=e^{\lambda_1t},
\qquad
y_2=e^{\lambda_2t}.
$$

它们的 Wronskian 为

$$
W(t)=
\begin{vmatrix}
e^{\lambda_1t}&e^{\lambda_2t}\\
\lambda_1e^{\lambda_1t}&\lambda_2e^{\lambda_2t}
\end{vmatrix}
=(\lambda_2-\lambda_1)e^{(\lambda_1+\lambda_2)t}\ne0.
$$

因此通解为

$$
y=c_1e^{\lambda_1t}+c_2e^{\lambda_2t}.
$$

**一对共轭复根。** 若

$$
\lambda=\alpha\pm i\beta,
\qquad \beta\ne0,
$$

则

$$
e^{(\alpha+i\beta)t}
=e^{\alpha t}(\cos\beta t+i\sin\beta t).
$$

取实部和虚部，得到实值基本解组

$$
y_1=e^{\alpha t}\cos\beta t,
\qquad
y_2=e^{\alpha t}\sin\beta t.
$$

通解为

$$
y=e^{\alpha t}(c_1\cos\beta t+c_2\sin\beta t).
$$

**重根。** 若

$$
\lambda_1=\lambda_2=\lambda,
$$

则

$$
y_1=e^{\lambda t},
\qquad
y_2=te^{\lambda t}.
$$

通解为

$$
y=e^{\lambda t}(c_1+c_2t).
$$

!!! example math-env numbered "例 4.1"
    求解

    $$
    y''-5y'+4y=0.
    $$

!!! solution math-env unnumbered "解"
    特征方程为

    $$
    \lambda^2-5\lambda+4=0.
    $$

    特征值为 $\lambda_1=4$，$\lambda_2=1$。因此

    $$
    y=c_1e^{4t}+c_2e^t.
    $$

!!! example math-env numbered "例 4.2"
    求解

    $$
    y''+ay=0,
    \qquad a\in\mathbb{R}.
    $$

!!! solution math-env unnumbered "解"
    特征方程为

    $$
    \lambda^2+a=0.
    $$

    当 $a>0$ 时，$\lambda=\pm\sqrt ai$，所以

    $$
    y=c_1\cos(\sqrt at)+c_2\sin(\sqrt at).
    $$

    当 $a=0$ 时，$\lambda=0$ 是二重根，所以

    $$
    y=c_1+c_2t.
    $$

    当 $a<0$ 时，$\lambda=\pm\sqrt{-a}$，所以

    $$
    y=c_1e^{\sqrt{-a}t}+c_2e^{-\sqrt{-a}t}.
    $$

### 2.2 高阶方程与重根

设特征多项式分解为

$$
P(\lambda)
=(\lambda-\lambda_1)^{n_1}
\cdots
(\lambda-\lambda_s)^{n_s}.
$$

!!! theorem math-env numbered "定理 4.5"
    方程 $(4.3)$ 的一组基本解为

    $$
    \begin{aligned}
    &e^{\lambda_1t},te^{\lambda_1t},\ldots,t^{n_1-1}e^{\lambda_1t},\\
    &e^{\lambda_2t},te^{\lambda_2t},\ldots,t^{n_2-1}e^{\lambda_2t},\\
    &\qquad\vdots\\
    &e^{\lambda_st},te^{\lambda_st},\ldots,t^{n_s-1}e^{\lambda_st}.
    \end{aligned}
    $$

**为什么会出现 $t^j$。** 记 $D=\dfrac{d}{dt}$，则

$$
P(D)y=0.
$$

如果 $\lambda$ 是 $n_0$ 重根，则特征多项式含有因子 $(D-\lambda)^{n_0}$。注意到

$$
e^{-\lambda t}(D-\lambda)y
=D(e^{-\lambda t}y).
$$

反复使用，

$$
(D-\lambda)^{n_0}y
=e^{\lambda t}D^{n_0}(e^{-\lambda t}y).
$$

因此

$$
D^{n_0}(e^{-\lambda t}y)=0.
$$

于是

$$
e^{-\lambda t}y
=c_0+c_1t+\cdots+c_{n_0-1}t^{n_0-1},
$$

即

$$
y=e^{\lambda t}
(c_0+c_1t+\cdots+c_{n_0-1}t^{n_0-1}).
$$

不同特征值对应的解组线性无关。对两个特征值分别记

$$
P_{n_1-1}(t)e^{\lambda_1t}
+Q_{n_2-1}(t)e^{\lambda_2t}=0.
$$

乘以 $e^{-\lambda_2t}$，得到

$$
P_{n_1-1}(t)e^{(\lambda_1-\lambda_2)t}
+Q_{n_2-1}(t)=0.
$$

对等式求导 $n_2$ 次，第一项仍含因子 $e^{(\lambda_1-\lambda_2)t}$，第二项消失。取最高次项比较系数，因为 $\lambda_1\ne\lambda_2$，只能得到 $P_{n_1-1}\equiv0$。再得 $Q_{n_2-1}\equiv0$。

若重根对应的是复特征值

$$
\alpha\pm i\beta,
$$

且重数为 $m$，则实值基本解可取

$$
\begin{aligned}
&e^{\alpha t}\cos\beta t,
te^{\alpha t}\cos\beta t,
\ldots,
t^{m-1}e^{\alpha t}\cos\beta t,\\
&e^{\alpha t}\sin\beta t,
te^{\alpha t}\sin\beta t,
\ldots,
t^{m-1}e^{\alpha t}\sin\beta t.
\end{aligned}
$$

!!! theorem math-env numbered "定理 4.6"
    若特征值为

    $$
    \lambda_1,\ldots,\lambda_s,
    \quad
    \alpha_1\pm i\beta_1,\ldots,
    \alpha_l\pm i\beta_l,
    $$

    它们对应的重数分别为

    $$
    n_1,\ldots,n_s,m_1,\ldots,m_l,
    $$

    则把上面对应的实根解组和复根实值解组拼在一起，就得到一组基本解。

!!! example math-env numbered "例 4.3"
    求解

    $$
    y'''-3y''+4y=0.
    $$

!!! solution math-env unnumbered "解"
    特征方程为

    $$
    \lambda^3-3\lambda^2+4=0.
    $$

    因式分解得

    $$
    (\lambda+1)(\lambda-2)^2=0.
    $$

    因此

    $$
    y=c_1e^{-t}+c_2e^{2t}+c_3te^{2t}.
    $$

!!! example math-env numbered "例 4.4"
    求解

    $$
    y^{(6)}-2y^{(5)}+4y^{(4)}-4y'''
    +5y''-2y'+2y=0.
    $$

!!! solution math-env unnumbered "解"
    特征方程的特征值为

    $$
    i,\ -i
    \quad\text{（各为二重根）},
    \qquad
    1+i,\ 1-i.
    $$

    因此基本解组可取

    $$
    \cos t,\ t\cos t,\ \sin t,\ t\sin t,\ e^t\cos t,\ e^t\sin t.
    $$

    通解为

    $$
    y=c_1\cos t+c_2t\cos t+c_3\sin t+c_4t\sin t
    +c_5e^t\cos t+c_6e^t\sin t.
    $$

---

## 3. 常系数非齐次方程

考虑

$$
L[y]=y^{(n)}+a_1y^{(n-1)}+\cdots+a_ny=f(t).
$$

### 3.1 待定系数法

若

$$
f(t)=P_m(t)e^{\alpha t},
$$

其中 $P_m$ 是 $m$ 次多项式，则关键是看 $\alpha$ 是否为特征根，以及它是几重根。

!!! theorem math-env numbered "定理 4.7"
    设 $f(t)=P_m(t)e^{\alpha t}$，且 $\alpha$ 是特征方程的 $k$ 重根，其中 $\alpha$ 不是特征根时取 $k=0$。则存在一个 $m$ 次多项式 $Q_m$，使得原方程有特解

    $$
    y^*(t)=t^kQ_m(t)e^{\alpha t}.
    $$

    把 $y^*$ 代回原方程，比较 $t^j e^{\alpha t}$ 的系数即可求出 $Q_m$。

如果右端含有三角函数

$$
f(t)=P_m(t)e^{\alpha t}\cos\beta t
\quad\text{或}\quad
P_m(t)e^{\alpha t}\sin\beta t,
$$

可以先求复方程

$$
L[Y]=P_m(t)e^{(\alpha+i\beta)t}.
$$

若 $\alpha+i\beta$ 是 $k$ 重特征根，则复特解具有形式

$$
Y^*=t^kQ_m(t)e^{(\alpha+i\beta)t}.
$$

取实部或虚部，就得到原实方程的特解。

!!! theorem math-env numbered "定理 4.8"
    若

    $$
    f(t)=P_m(t)e^{\alpha t}\cos\beta t,
    $$

    且 $\alpha+i\beta$ 是 $k$ 重特征根，则可以设

    $$
    y^*
    =t^ke^{\alpha t}
    \left[
    \widetilde Q_m(t)\cos\beta t
    -\widetilde R_m(t)\sin\beta t
    \right].
    $$

    多项式 $\widetilde Q_m,\widetilde R_m$ 的系数由待定系数法确定。

!!! example math-env numbered "例 4.5"
    求解

    $$
    y''+3y'+2y=3t+2.
    $$

!!! solution math-env unnumbered "解"
    对应齐次方程的特征方程为

    $$
    \lambda^2+3\lambda+2=0,
    $$

    所以

    $$
    y_h=c_1e^{-t}+c_2e^{-2t}.
    $$

    右端是零次多项式乘以 $e^{0t}$，而 $0$ 不是特征根。设

    $$
    y^*=At+B.
    $$

    代入原方程：

    $$
    3A+2(At+B)=3t+2.
    $$

    比较系数得到

    $$
    A=\frac32,
    \qquad
    B=-\frac54.
    $$

    因此

    $$
    y=c_1e^{-t}+c_2e^{-2t}
    +\frac32t-\frac54.
    $$

!!! example math-env numbered "例 4.6"
    求解

    $$
    y'''+9y'=t^2e^{2t}.
    $$

!!! solution math-env unnumbered "解"
    特征方程为

    $$
    \lambda^3+9\lambda=0.
    $$

    特征值为

    $$
    0,\ 3i,\ -3i.
    $$

    齐次通解为

    $$
    y_h=c_1+c_2\cos3t+c_3\sin3t.
    $$

    因为 $2$ 不是特征根，设

    $$
    y^*=(At^2+Bt+C)e^{2t}.
    $$

    代回方程并比较系数，得到

    $$
    A=\frac1{26},
    \qquad
    B=-\frac{21}{338},
    \qquad
    C=-\frac{285}{8788}.
    $$

    因此

    $$
    y
    =c_1+c_2\cos3t+c_3\sin3t
    +\left(
    \frac1{26}t^2-\frac{21}{338}t-\frac{285}{8788}
    \right)e^{2t}.
    $$

### 3.2 常数变易法

当右端不是多项式、指数函数和三角函数的简单组合时，可以直接把齐次通解中的常数换成函数。

设

$$
y_h=c_1y_1+c_2y_2
$$

是二阶齐次方程的通解。令

$$
y=u_1(t)y_1+u_2(t)y_2.
$$

求一阶导数：

$$
y'=u_1'y_1+u_1y_1'
+u_2'y_2+u_2y_2'.
$$

为了减少未知项的复杂度，规定

$$
u_1'y_1+u_2'y_2=0.
$$

于是

$$
y'=u_1y_1'+u_2y_2'.
$$

再求导并代回非齐次方程，得到

$$
u_1'y_1'+u_2'y_2'=f(t).
$$

因此

$$
\begin{pmatrix}
y_1&y_2\\
y_1'&y_2'
\end{pmatrix}
\begin{pmatrix}
u_1'\\u_2'
\end{pmatrix}
=
\begin{pmatrix}
0\\f(t)
\end{pmatrix}.
$$

系数矩阵的行列式就是 Wronskian $W(t)$。当 $y_1,y_2$ 构成基本解组时，$W\ne0$，由 Cramer 法则可解出 $u_1',u_2'$。

!!! theorem math-env numbered "定理 4.9"
    设 $\varphi_1,\ldots,\varphi_n$ 是 $n$ 阶齐次方程的基本解组，则非齐次方程有特解

    $$
    y^*=u_1\varphi_1+\cdots+u_n\varphi_n,
    $$

    其中

    $$
    \begin{pmatrix}
    \varphi_1&\varphi_2&\cdots&\varphi_n\\
    \varphi_1'&\varphi_2'&\cdots&\varphi_n'\\
    \vdots&\vdots&&\vdots\\
    \varphi_1^{(n-1)}&\varphi_2^{(n-1)}&\cdots&\varphi_n^{(n-1)}
    \end{pmatrix}
    \begin{pmatrix}
    u_1'\\u_2'\\\vdots\\u_n'
    \end{pmatrix}
    =
    \begin{pmatrix}
    0\\0\\\vdots\\f(t)
    \end{pmatrix}.
    $$

!!! example math-env numbered "例 4.7"
    求解

    $$
    y''+y=f(t).
    $$

!!! solution math-env unnumbered "解"
    齐次方程的基本解组为

    $$
    y_1=\cos t,
    \qquad
    y_2=\sin t.
    $$

    设

    $$
    y=u_1(t)\cos t+u_2(t)\sin t.
    $$

    常数变易方程组为

    $$
    \begin{pmatrix}
    \cos t&\sin t\\
    -\sin t&\cos t
    \end{pmatrix}
    \begin{pmatrix}
    u_1'\\u_2'
    \end{pmatrix}
    =
    \begin{pmatrix}
    0\\f(t)
    \end{pmatrix}.
    $$

    解得

    $$
    u_1'=-f(t)\sin t,
    \qquad
    u_2'=f(t)\cos t.
    $$

    积分后得到

    $$
    \begin{aligned}
    y
    &=C_1\cos t+C_2\sin t
    -\cos t\int f(t)\sin t\,dt
    +\sin t\int f(t)\cos t\,dt.
    \end{aligned}
    $$

    若从 $t_0$ 开始积分，则

    $$
    y=C_1\cos t+C_2\sin t
    +\int_{t_0}^t f(s)\sin(t-s)\,ds.
    $$

---

## 4. 变系数线性方程

### 4.1 Euler 方程

!!! definition math-env numbered "定义 4.1"
    形如

    $$
    a_nx^n\frac{d^ny}{dx^n}
    +a_{n-1}x^{n-1}\frac{d^{n-1}y}{dx^{n-1}}
    +\cdots+a_1x\frac{dy}{dx}+a_0y=f(x)
    $$

    的方程称为 Euler 方程，其中 $a_n\ne0$，$x>0$。

令

$$
x=e^t,
\qquad
t=\ln x.
$$

记

$$
D=\frac{d}{dt}.
$$

有

$$
x\frac{dy}{dx}=Dy,
$$

$$
x^2\frac{d^2y}{dx^2}
=D(D-1)y,
$$

并且一般地

$$
x^k\frac{d^ky}{dx^k}
=D(D-1)\cdots(D-k+1)y.
$$

代入以后，Euler 方程变成常系数方程。解出关于 $t$ 的解，再把

$$
t=\ln x
$$

代回即可。

若变换后的特征值为 $\lambda_i$，重数为 $n_i$，则对应部分为

$$
x^{\lambda_i}
(c_{i0}+c_{i1}\ln x+\cdots+c_{i,n_i-1}(\ln x)^{n_i-1}).
$$

若 $\lambda=\alpha\pm i\beta$，则实值基本解含有

$$
x^\alpha\cos(\beta\ln x),
\qquad
x^\alpha\sin(\beta\ln x).
$$

!!! example math-env numbered "例 4.8"
    求解

    $$
    x^2\frac{d^2y}{dx^2}
    +x\frac{dy}{dx}
    =6\ln x-\frac1x.
    $$

!!! solution math-env unnumbered "解"
    令 $x=e^t$，方程化为

    $$
    D^2y=6t-e^{-t}.
    $$

    直接积分两次：

    $$
    y=t^3-e^{-t}+C_1t+C_2.
    $$

    代回 $t=\ln x$：

    $$
    y=(\ln x)^3-\frac1x+C_1\ln x+C_2.
    $$

!!! example math-env numbered "例 4.9"
    求解

    $$
    x^3\frac{d^3y}{dx^3}
    -3x^2\frac{d^2y}{dx^2}
    +6x\frac{dy}{dx}-6y=x^2.
    $$

!!! solution math-env unnumbered "解"
    先求左端在 $y=x^\lambda$ 上的作用：

    $$
    \begin{aligned}
    x^\lambda\big[
    &\lambda(\lambda-1)(\lambda-2)
    -3\lambda(\lambda-1)+6\lambda-6
    \big]\\
    &=x^\lambda(\lambda-1)(\lambda-2)(\lambda-3).
    \end{aligned}
    $$

    令 $x=e^t$，方程变为

    $$
    \frac{d^3y}{dt^3}
    -6\frac{d^2y}{dt^2}
    +11\frac{dy}{dt}-6y=e^{2t}.
    $$

    特征值为 $1,2,3$，所以齐次通解为

    $$
    y_h=C_1e^t+C_2e^{2t}+C_3e^{3t}.
    $$

    右端的指数 $2$ 是单重特征根，设特解为

    $$
    y^*=Ate^{2t}.
    $$

    代回可得 $A=-1$。因此

    $$
    y=C_1x+C_2x^2+C_3x^3-x^2\ln x.
    $$

### 4.2 降阶法

对二阶齐次方程

$$
y''+p(x)y'+q(x)y=0,
$$

若已知一个非零解 $y_1(x)$，可令

$$
y=uy_1.
$$

代入并整理，得到

$$
y_1u''+(2y_1'+py_1)u'=0.
$$

令 $z=u'$，则

$$
y_1z'+(2y_1'+py_1)z=0.
$$

这是一个一阶线性方程，降阶后容易求解。解得

$$
z=u'=\frac{C_1}{y_1^2}
e^{-\int p(x)\,dx}.
$$

再积分一次，得到

$$
y=y_1\left(C_2+C_1\int\frac{e^{-\int p(x)\,dx}}{y_1^2}\,dx\right).
$$

!!! example math-env numbered "例 4.10"
    已知方程

    $$
    xy'''+3y''-xy'-y=0
    $$

    有解

    $$
    y_1=\frac1x.
    $$

    求其通解。

!!! solution math-env unnumbered "解"
    令

    $$
    y=\frac{u(x)}{x}.
    $$

    代入原方程，化简得到

    $$
    u'''-u'=0.
    $$

    特征方程为

    $$
    \lambda^3-\lambda=0.
    $$

    特征值为 $0,1,-1$，所以

    $$
    u=C_1+C_2e^x+C_3e^{-x}.
    $$

    因此

    $$
    y=\frac{C_1}{x}
    +\frac{C_2e^x}{x}
    +\frac{C_3e^{-x}}{x}.
    $$

!!! example math-env numbered "例 4.11"
    求解

    $$
    x^2y''-x(2-x)y'+(2-x)y=x^4.
    $$

!!! solution math-env unnumbered "解"
    先观察齐次方程。容易发现 $y_1=x$ 是一个解。令

    $$
    y=ux.
    $$

    代入后得到

    $$
    u''+u'=x.
    $$

    解这个一阶线性方程，先求 $v=u'$：

    $$
    v'+v=x.
    $$

    于是

    $$
    v=C_1e^{-x}+x-1.
    $$

    再积分：

    $$
    u=C_2+C_1e^{-x}+\frac{x^2}{2}-x.
    $$

    因此

    $$
    y=C_2x+C_1xe^{-x}
    +\frac{x^3}{2}-x^2.
    $$

### 4.3 特殊系数

有些二阶变系数方程可以通过乘以适当的因子化成常系数方程。对

$$
y''+p(x)y'+q(x)y=0,
$$

令

$$
y=u(x)v(x).
$$

若选择 $u$ 满足

$$
2u'+pu=0,
$$

则

$$
u=e^{-\frac12\int p(x)\,dx},
$$

而 $v$ 满足

$$
v''+\left(q-\frac{p'}2-\frac{p^2}{4}\right)v=0.
$$

如果括号内的系数是常数 $a$，则

$$
v''+av=0
$$

可以立即求解。

!!! example math-env numbered "例 4.12"
    求解

    $$
    y''+\frac2xy'+y=0.
    $$

!!! solution math-env unnumbered "解"
    这里

    $$
    p=\frac2x,
    \qquad
    q=1.
    $$

    并且

    $$
    q-\frac{p'}2-\frac{p^2}{4}
    =1-\frac12\left(-\frac2{x^2}\right)
    -\frac{1}{4}\frac4{x^2}
    =1.
    $$

    取

    $$
    u=e^{-\int \frac1x\,dx}=\frac1x.
    $$

    则

    $$
    v''+v=0,
    $$

    所以

    $$
    v=C_1\cos x+C_2\sin x.
    $$

    因此

    $$
    y=\frac{C_1\cos x+C_2\sin x}{x}.
    $$

### 4.4 变系数方程的常数变易法

!!! example math-env numbered "例 4.13"
    求解

    $$
    y''+\frac2xy'+y=f(x).
    $$

!!! solution math-env unnumbered "解"
    对应齐次方程已有基本解组

    $$
    y_1=\frac{\sin x}{x},
    \qquad
    y_2=\frac{\cos x}{x}.
    $$

    令

    $$
    y=u_1y_1+u_2y_2.
    $$

    常数变易方程组为

    $$
    \begin{pmatrix}
    \dfrac{\sin x}{x}&\dfrac{\cos x}{x}\\[6pt]
    \dfrac{x\cos x-\sin x}{x^2}&
    \dfrac{-x\sin x-\cos x}{x^2}
    \end{pmatrix}
    \begin{pmatrix}
    u_1'\\u_2'
    \end{pmatrix}
    =
    \begin{pmatrix}
    0\\f(x)
    \end{pmatrix}.
    $$

    因为

    $$
    W(y_1,y_2)=-\frac1{x^2},
    $$

    可解得

    $$
    u_1'=x\cos x\,f(x),
    \qquad
    u_2'=-x\sin x\,f(x).
    $$

    所以原方程的通解为

    $$
    \begin{aligned}
    y
    &=C_1\frac{\sin x}{x}+C_2\frac{\cos x}{x}\\
    &\quad+\frac{\sin x}{x}\int x\cos x\,f(x)\,dx
    -\frac{\cos x}{x}\int x\sin x\,f(x)\,dx.
    \end{aligned}
    $$

---

## 5. 幂级数法

### 5.1 常点附近的幂级数解

!!! definition math-env numbered "定义 4.2"
    若函数 $p(x)$ 在 $x_0$ 的某个邻域内可以写成

    $$
    p(x)=\sum_{k=0}^{\infty}a_k(x-x_0)^k
    \qquad(|x-x_0|<\alpha),
    $$

    则称 $p(x)$ 在 $x_0$ 处实解析。

!!! theorem math-env numbered "定理 4.10（Cauchy 定理）"
    若 $p(x),q(x)$ 在 $x_0$ 处实解析，则方程

    $$
    y''+p(x)y'+q(x)y=0
    $$

    在 $x_0$ 附近有两个形如

    $$
    \sum_{k=0}^{\infty}c_k(x-x_0)^k
    $$

    的线性无关解。

!!! example math-env numbered "例 4.14"
    求解

    $$
    y''=xy.
    $$

!!! solution math-env unnumbered "解"
    设

    $$
    y=\sum_{n=0}^{\infty}c_nx^n.
    $$

    代入方程：

    $$
    \sum_{n=2}^{\infty}n(n-1)c_nx^{n-2}
    =
    x\sum_{n=0}^{\infty}c_nx^n.
    $$

    左端改写成

    $$
    \sum_{n=0}^{\infty}(n+2)(n+1)c_{n+2}x^n
    =
    2c_2+
    \sum_{n=1}^{\infty}(n+2)(n+1)c_{n+2}x^n.
    $$

    右端为

    $$
    \sum_{n=1}^{\infty}c_{n-1}x^n.
    $$

    比较系数，得到

    $$
    c_2=0,
    \qquad
    c_{n+2}=\frac{c_{n-1}}{(n+2)(n+1)}
    \qquad(n\ge1).
    $$

    因此

    $$
    c_{3k}=\frac{(3k-2)!!!}{(3k)!}c_0,
    \qquad
    c_{3k+1}=\frac{(3k-1)!!!}{(3k+1)!}c_1,
    \qquad
    c_{3k+2}=0,
    $$

    其中三重阶乘按所出现的全部同余类依次相乘理解。最终

    $$
    y
    =c_0\sum_{k=0}^{\infty}
    \frac{(3k-2)!!!}{(3k)!}x^{3k}
    +c_1\sum_{k=0}^{\infty}
    \frac{(3k-1)!!!}{(3k+1)!}x^{3k+1}.
    $$

### 5.2 正则奇点与广义幂级数

!!! theorem math-env numbered "定理 4.11（广义幂级数法）"
    若 $xp(x)$ 和 $x^2q(x)$ 在 $x_0$ 附近实解析，则方程

    $$
    y''+p(x)y'+q(x)y=0
    $$

    在 $x_0$ 附近有两个形如

    $$
    y=x^r\sum_{n=0}^{\infty}c_nx^n
    \qquad(c_0\ne0)
    $$

    的解，其中指标 $r$ 由最低次项方程确定。若两个指标相等或相差整数，第二解可能需要在对数项中寻找。

!!! example math-env numbered "例 4.15"
    求解零阶 Bessel 方程

    $$
    x^2y''+xy'+x^2y=0.
    $$

!!! solution math-env unnumbered "解"
    设

    $$
    y=x^r\sum_{n=0}^{\infty}a_nx^n,
    \qquad a_0\ne0.
    $$

    代入并整理，最低次项给出

    $$
    a_0r^2x^r=0,
    $$

    所以 $r=0$ 是二重指标。继续比较系数，可得

    $$
    a_1=0,
    \qquad
    a_{m+2}=-\frac{a_m}{(m+2)^2}.
    $$

    因此

    $$
    a_{2k}=(-1)^k\frac{a_0}{2^{2k}(k!)^2},
    \qquad
    a_{2k+1}=0.
    $$

    其中一个解为

    $$
    y_1(x)=a_0\sum_{k=0}^{\infty}
    \frac{(-1)^kx^{2k}}{2^{2k}(k!)^2}.
    $$

    取 $a_0=1$，这就是零阶 Bessel 函数 $J_0(x)$。第二个线性无关解可由降阶法或含对数项的广义幂级数求出。

---

## 6. 二阶 LODE 的零点分布

### 6.1 标准形式

考虑

$$
y''+q(t)y=0,
\qquad t\in[a,b],
$$

其中 $q\in C([a,b])$。

一般的二阶方程

$$
y''+p(t)y'+q(t)y=0
$$

可以通过

$$
y=u(t)v(t),
\qquad
u=\exp\left(-\frac12\int p(t)\,dt\right)
$$

消去一阶导数项，化为

$$
v''+\left(q-\frac{p'}2-\frac{p^2}{4}\right)v=0.
$$

因此研究零点的位置时，主要看标准形式 $y''+Q(t)y=0$。

Bessel 方程

$$
t^2y''+ty'+(t^2-n^2)y=0
$$

除以 $t^2$ 后，取

$$
y=t^{-1/2}u,
$$

得到

$$
u''+\left(1-\frac{n^2-\frac14}{t^2}\right)u=0.
$$

解的振幅随 $t$ 增大而衰减，但仍然继续振荡。下图只画出零点分布和包络的典型形状。

<figure class="ode-figure">
  <img src="figures/bessel-oscillation.svg" alt="Bessel 方程在 n 等于二分之一时的典型解">
  <figcaption>n = 1/2 时的 Bessel 方程解，零点间距接近 π</figcaption>
</figure>

### 6.2 零点的孤立性

!!! theorem math-env numbered "定理 4.12（孤立性）"
    方程 $y''+q(t)y=0$ 的非零解在区间 $[a,b]$ 上至多有有限个零点。每个零点也都是孤立的。

**证明。** 假设非零解 $y$ 在 $[a,b]$ 上有无穷多个零点

$$
t_1,t_2,\ldots.
$$

由有界闭区间上的聚点定理，零点列存在聚点 $t_0\in[a,b]$。由 $y$ 连续，

$$
y(t_0)=0.
$$

又因为

$$
y'(t_0)
=\lim_{t\to t_0}\frac{y(t)-y(t_0)}{t-t_0}
=0,
$$

所以 $y$ 满足初值问题

$$
\begin{cases}
y''+q(t)y=0,\\
y(t_0)=0,\\
y'(t_0)=0.
\end{cases}
$$

由二阶线性方程初值问题的唯一性，$y\equiv0$，与 $y$ 是非零解矛盾。$\square$

### 6.3 Sturm 比较定理

!!! theorem math-env numbered "定理 4.13（Sturm 比较定理）"
    设 $P(t)\ge Q(t)$，$P,Q\in C(I)$。若 $x(t)$ 是

    $$
    x''+Q(t)x=0
    $$

    的非零解，$a<b$ 是 $x$ 的相邻零点，则方程

    $$
    y''+P(t)y=0
    $$

    的任意非零解 $y(t)$ 在 $[a,b]$ 上至少有一个零点。若 $y$ 不与 $x$ 线性相关，则零点落在 $(a,b)$ 内。

**证明。** 反设 $y$ 在 $[a,b]$ 上没有零点。由 $x(a)=x(b)=0$，在 $(a,b)$ 内 $x$ 保持同号。把 $x,y$ 同时变号，使它们在 $(a,b)$ 内为正。

计算 Wronskian

$$
W=x y'-x'y.
$$

有

$$
\begin{aligned}
W'
&=x'y'+xy''-x''y-x'y'\\
&=x(-Py)-(-Qx)y\\
&=(Q-P)xy\le0.
    \end{aligned}
$$

因此 $W$ 在 $[a,b]$ 上单调不增。另一方面，$x$ 在 $a,b$ 为相邻零点且区间内部为正，所以

$$
x'(a)>0,
\qquad
x'(b)<0.
$$

于是

$$
W(a)=-x'(a)y(a)<0,
\qquad
W(b)=-x'(b)y(b)>0.
$$

这与 $W(b)\le W(a)$ 矛盾。因此 $y$ 在 $[a,b]$ 内必有零点。若端点也是零点，则 $x,y$ 有共同零点，此时 Wronskian 在该点为零，二者线性相关。所以非比例解只能在内部穿过零点。$\square$

!!! corollary math-env numbered "推论 4.14"
    若 $x_1,x_2$ 是 $x''+q(t)x=0$ 的两个线性无关解，$a,b$ 是 $x_1$ 的相邻零点，则 $x_2$ 在 $(a,b)$ 内有一个零点。

这说明同一方程两个线性无关解的零点严格交错。

### 6.4 零点间距估计

若

$$
0<m\le q(t)\le M,
$$

则常系数方程

$$
y''+my=0,
\qquad
y''+My=0
$$

的相邻零点间距分别为

$$
\frac{\pi}{\sqrt m},
\qquad
\frac{\pi}{\sqrt M}.
$$

用 Sturm 比较定理，可以得到原方程零点间距的上下界。

!!! theorem math-env unnumbered "零点间距估计"
    若

    $$
    0<m\le q(t)\le M,
    $$

    且原方程在相邻零点 $a,b$ 之间没有振荡以外的奇点，则

    $$
    \frac{\pi}{\sqrt M}
    \le b-a
    \le\frac{\pi}{\sqrt m}.
    $$

**上界。** 设 $b-a>\pi/\sqrt m$。取

$$
Y(t)=\sin\left(\sqrt m(t-a-\varepsilon)\right),
\qquad 0<\varepsilon<b-a-\frac{\pi}{\sqrt m}.
$$

则 $Y$ 在 $a+\varepsilon$ 和 $a+\varepsilon+\pi/\sqrt m$ 为零。对 $Y''+mY=0$ 和原方程使用 Sturm 比较定理，原解在 $(a+\varepsilon,b)$ 内还有一个零点，与 $a,b$ 相邻矛盾。因此

$$
b-a\le\frac{\pi}{\sqrt m}.
$$

**下界。** 同理，从 $y''+My=0$ 的相邻零点间距 $\pi/\sqrt M$ 出发，若原方程间距更短，就会产生额外零点。因此

$$
b-a\ge\frac{\pi}{\sqrt M}.
$$

!!! corollary math-env numbered "推论 4.15"
    若 $q(t)\le0$，则非零解最多有一个零点。

**证明。** 反设非零解在 $a<b$ 处有两个相邻零点。在 $(a,b)$ 内把整体符号调整为

$$
y(t)>0.
$$

由方程

$$
y''=-q(t)y\ge0,
$$

可知 $y$ 在 $[a,b]$ 上是凸函数。凸函数位于连接两端点的弦下方，而这里

$$
y(a)=y(b)=0,
$$

所以 $y(t)\le0$，与区间内部 $y(t)>0$ 矛盾。$\square$

!!! problem math-env numbered "问题 4.4（Bessel 方程的零点间距）"
    讨论

    $$
    x^2y''+xy'+(x^2-n^2)y=0
    $$

    在远离 $0$ 的区间内，相邻零点的渐近间距。

!!! solution math-env unnumbered "解"
    令

    $$
    y=x^{-1/2}u.
    $$

    方程化为

    $$
    u''+\left(1-\frac{n^2-\frac14}{x^2}\right)u=0.
    $$

    当 $x$ 很大时，

    $$
    q(x)=1-\frac{n^2-\frac14}{x^2}
    \to1.
    $$

    因此相邻零点的渐近间距趋于 $\pi$。进一步比较 $q(x)$ 与 $1$：

    - 当 $0\le n<\dfrac12$ 时，$q(x)>1$，间距略小于 $\pi$。
    - 当 $n=\dfrac12$ 时，$q(x)=1$，间距恰好为 $\pi$。
    - 当 $n>\dfrac12$ 时，$q(x)<1$，间距略大于 $\pi$。

---

## 7. 二阶线性边值问题

### 7.1 共轭点

初值问题给定同一点处的 $y,y'$，边值问题则给定两个端点的值：

$$
\begin{cases}
y''+p(x)y'+q(x)y=0,\\
y(a)=\alpha,\\
y(b)=\beta.
\end{cases}
\tag{4.4}
$$

!!! definition math-env numbered "定义 4.3"
    若齐次边值问题

    $$
    \begin{cases}
    y''+p(x)y'+q(x)y=0,\\
    y(a)=0,\\
    y(b)=0
    \end{cases}
    $$

    存在非零解，则称 $a,b$ 是共轭点。

!!! theorem math-env numbered "定理 4.16"
    $a,b$ 是共轭点，当且仅当该方程的任意两个线性无关解 $y_1,y_2$ 满足

    $$
    \begin{vmatrix}
    y_1(a)&y_2(a)\\
    y_1(b)&y_2(b)
    \end{vmatrix}=0.
    $$

**证明。** 齐次边值条件等价于

$$
\begin{pmatrix}
y_1(a)&y_2(a)\\
y_1(b)&y_2(b)
\end{pmatrix}
\begin{pmatrix}
c_1\\c_2
\end{pmatrix}
=
\begin{pmatrix}
0\\0
\end{pmatrix}.
$$

它有非零解 $(c_1,c_2)$，当且仅当系数行列式为零。非零解

$$
y=c_1y_1+c_2y_2
$$

正好是满足 $y(a)=y(b)=0$ 的非零解。因此，两种情况等价。$\square$

!!! theorem math-env numbered "定理 4.17"
    非齐次边值问题 $(4.4)$ 存在唯一解，当且仅当 $a,b$ 不是共轭点。

**证明。** 设齐次方程的通解为

$$
y=c_1y_1+c_2y_2.
$$

边值条件变成关于 $c_1,c_2$ 的二元线性方程组：

$$
\begin{cases}
c_1y_1(a)+c_2y_2(a)=\alpha,\\
c_1y_1(b)+c_2y_2(b)=\beta.
\end{cases}
$$

这个方程组的行列式为

$$
y_1(a)y_2(b)-y_1(b)y_2(a),
$$

它不为零，当且仅当 $a,b$ 不是共轭点。$\square$

### 7.2 边值问题的求解

若 $a,b$ 不是共轭点，可以构造两组边值数据：

$$
\begin{cases}
y_1''+py_1'+qy_1=0,\\
y_1(a)=1,\qquad y_1(b)=0,
\end{cases}
$$

以及

$$
\begin{cases}
y_2''+py_2'+qy_2=0,\\
y_2(a)=0,\qquad y_2(b)=1.
\end{cases}
$$

由定理 4.17，这两个函数存在且唯一。它们的边界值矩阵为 $E$，因此线性无关。齐次边值通解为

$$
y_h=\alpha y_1+\beta y_2.
$$

对非齐次问题

$$
\begin{cases}
y''+p(x)y'+q(x)y=f(x),\\
y(a)=\alpha,\qquad y(b)=\beta,
\end{cases}
$$

设 $y_3$ 满足同一个非齐次方程，但满足零边界条件

$$
y_3(a)=y_3(b)=0.
$$

则

$$
y=\alpha y_1+\beta y_2+y_3
$$

就是原边值问题的解。

用常数变易法求 $y_3$。设

$$
y_3=u_1(x)y_1+u_2(x)y_2.
$$

由

$$
\begin{pmatrix}
y_1&y_2\\
y_1'&y_2'
\end{pmatrix}
\begin{pmatrix}
u_1'\\u_2'
\end{pmatrix}
=
\begin{pmatrix}
0\\f(x)
\end{pmatrix},
$$

得到

$$
u_1'=-\frac{y_2f}{W},
\qquad
u_2'=\frac{y_1f}{W},
$$

其中 $W=y_1y_2'-y_1'y_2$。取积分下限使 $y_3(a)=y_3(b)=0$，得到

$$
y_3(x)
=-y_1(x)\int_a^x\frac{y_2(t)f(t)}{W(t)}\,dt
-y_2(x)\int_x^b\frac{y_1(t)f(t)}{W(t)}\,dt.
$$

这就把非齐次边值问题化成了一个显式积分公式。

---

## 本章小结

高阶线性方程的结构与线性系统完全一致：齐次方程有 $n$ 个线性无关解，非齐次方程的通解等于齐次通解加特解。常系数方程由特征方程处理，重根补 $t^j$，复根取实部和虚部。非齐次项可以先用待定系数法，情况复杂时用常数变易法。

变系数方程中，Euler 方程可以通过 $x=e^t$ 化为常系数方程，降阶法利用已知解降低阶数，幂级数法处理解析系数。二阶方程还涉及零点比较和边值问题。Sturm 比较定理说明振荡频率如何随 $q(t)$ 变化，共轭点则决定边值问题何时失去唯一性。
