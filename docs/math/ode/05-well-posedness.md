---
title: "一阶常微分方程的适定性"
up: 04-lode.md
tags:
  - 常微分方程
  - 存在唯一性
  - 适定性
---

# 第五章：一阶常微分方程的适定性

> 前面能解出显式公式的方程只是一部分。一般的一阶方程
>
> $$
> \frac{dy}{dx}=f(x,y),\qquad y(x_0)=y_0
> $$
>
> 往往没有初等解，但仍然需要知道它有没有解、解是否唯一、初值发生微小变化时解会不会剧烈改变。这三件事合在一起，就是 Cauchy 问题的适定性（well-posedness）。

---

## 1. 存在性

### 1.1 方向场与积分曲线

!!! definition math-env numbered "定义 5.1（方向场）"
    设 $\Omega\subset\mathbb{R}^2$。在每一点 $(x,y)\in\Omega$ 处画一条斜率为 $f(x,y)$ 的短线段，就得到区域 $\Omega$ 上的方向场。区域与方向场合在一起，称为方程

    $$
    y'=f(x,y)
    $$

    的方向场。

!!! definition math-env numbered "定义 5.2"
    若曲线 $\Gamma\subset\Omega$ 在每一点处的切线与该点的方向场相同，则称 $\Gamma$ 为方程的积分曲线。

寻找过 $(x_0,y_0)$ 的解，就是寻找一条通过该点、并且处处与方向场相切的积分曲线。

### 1.2 Peano 定理

!!! theorem math-env numbered "定理 5.1（Peano 定理）"
    设

    $$
    R=[x_0-a,x_0+a]\times[y_0-b,y_0+b],
    $$

    $f\in C(R)$，并且

    $$
    M=\max_{(x,y)\in R}|f(x,y)|,
    \qquad
    \alpha=\min\left\{a,\frac{b}{M}\right\}.
    $$

    则 Cauchy 问题

    $$
    \begin{cases}
    y'=f(x,y),\\
    y(x_0)=y_0
    \end{cases}
    $$

    在区间

    $$
    [x_0-\alpha,x_0+\alpha]
    $$

    上至少存在一个解。

$\alpha\le b/M$ 的作用是保证解不会先从矩形的上下边离开。对右行解，斜率绝对值不超过 $M$，从 $(x_0,y_0)$ 出发的折线在横坐标增加不超过 $b/M$ 时仍留在矩形内。

把微分方程改写成积分方程：

$$
y(x)=y_0+\int_{x_0}^x f(s,y(s))\,ds.
\tag{5.1}
$$

在 $[x_0,x_0+\alpha]$ 上取 $n$ 等分，步长

$$
h=\frac{\alpha}{n},
\qquad
x_k=x_0+kh.
$$

从 $y_0$ 出发，按方向场逐段推进：

$$
y_k=y_{k-1}+f(x_{k-1},y_{k-1})(x_k-x_{k-1}).
$$

定义 Euler 折线

$$
\varphi_n(x)
=y_{k-1}+f(x_{k-1},y_{k-1})(x-x_{k-1}),
\qquad
x\in[x_{k-1},x_k].
$$

这些折线连续，但通常不可微。先把它们当作积分方程的近似解，再讨论极限。

### 1.3 一致有界与等度连续

数项级数里，有界数列必有收敛子列。函数列要想有收敛子列，除了逐点有界，还必须防止函数在高频振荡。

!!! definition math-env numbered "定义 5.3（一致有界）"
    若存在常数 $N$，使得

    $$
    |\varphi_n(x)|\le N
    \qquad(\forall x\in I,\ n=1,2,\ldots),
    $$

    则称函数列 $\{\varphi_n\}$ 在 $I$ 上一致有界。

!!! definition math-env numbered "定义 5.4（等度连续）"
    若所有 $\varphi_n\in C(I)$，并且对任意 $\varepsilon>0$，存在只依赖于 $\varepsilon$ 的 $\delta>0$，使得

    $$
    |x_1-x_2|<\delta
    \Longrightarrow
    |\varphi_n(x_1)-\varphi_n(x_2)|<\varepsilon
    \qquad(\forall n),
    $$

    则称 $\{\varphi_n\}$ 在 $I$ 上等度连续。

!!! theorem math-env numbered "定理 5.2（Arzelà-Ascoli 定理）"
    设 $I=[a,b]$ 是有界闭区间。若连续函数列 $\{\varphi_n\}$ 在 $I$ 上一致有界并且等度连续，则存在子列

    $$
    \widetilde\varphi_{n_j}
    $$

    在 $I$ 上一致收敛，并且极限函数连续。

**证明思路。** 先取 $I$ 中的全体有理点

$$
\{x_1,x_2,\ldots\}.
$$

由一致有界，数列 $\{\varphi_n(x_1)\}$ 有收敛子列；再从该子列中抽取在 $x_2$ 收敛的子列。不断重复，得到一条对角线子列

$$
\widetilde\varphi_n(x_m)
$$

在每个有理点 $x_m$ 收敛。

对任意 $\varepsilon>0$，由等度连续性取 $\delta>0$，使相邻距离小于 $\delta$ 时所有函数值的变化都小于 $\varepsilon$。有界闭区间可以用有限个长度为 $\delta$ 的小区间覆盖，而每个小区间内都能找到一个有理点。于是对每个 $x$，用附近有理点作三角不等式估计：

$$
\begin{aligned}
|\widetilde\varphi_n(x)-\widetilde\varphi_m(x)|
&\le|\widetilde\varphi_n(x)-\widetilde\varphi_n(x_j)|\\
&\quad+|\widetilde\varphi_n(x_j)-\widetilde\varphi_m(x_j)|\\
&\quad+|\widetilde\varphi_m(x_j)-\widetilde\varphi_m(x)|\\
&<\varepsilon+\varepsilon+\varepsilon.
\end{aligned}
$$

因此子列在 $I$ 上一致 Cauchy，并且极限连续。$\square$

### 1.4 Peano 定理的收敛部分

Euler 折线仍记为 $\varphi_n$。因为

$$
|\varphi_n(x)-y_0|
\le M|x-x_0|
\le M\alpha
\le b,
$$

所以它们都落在矩形 $R$ 内，并且

$$
|\varphi_n(x)|\le |y_0|+b.
$$

一致有界成立。

任意两点 $x_1,x_2\in I$，折线的总变化不超过 $M|x_1-x_2|$，所以

$$
|\varphi_n(x_1)-\varphi_n(x_2)|
\le M|x_1-x_2|.
$$

取 $\delta=\varepsilon/M$，便得到等度连续。

由 Arzelà-Ascoli 定理，存在子列在 $I$ 上一致收敛于连续函数 $\varphi$。折线在每个小区间上满足

$$
\varphi_n(x)
=y_0+\int_{x_0}^x f(s,\varphi_n(s))\,ds+\delta_n(x),
$$

其中 $\delta_n$ 来自 Euler 折线在长度为 $h$ 的区间内没有跟随方向场造成的误差。由于 $f$ 在紧集 $R$ 上一致连续，当 $n\to\infty$ 时

$$
\delta_n(x)\Rightarrow0.
$$

在等式两边取极限，得到

$$
\varphi(x)=y_0+\int_{x_0}^x f(s,\varphi(s))\,ds.
$$

所以 $\varphi$ 是积分方程的解，也就是 Cauchy 问题的解。Peano 定理只保证存在性，没有保证唯一性。

---

## 2. 唯一性

### 2.1 Lipschitz 条件

!!! definition math-env numbered "定义 5.5（Lipschitz 条件）"
    设 $R\subset\mathbb{R}^2$。若对 $R$ 中每个紧集 $K$，存在 $L_K>0$，使得

    $$
    |f(x,y_1)-f(x,y_2)|
    \le L_K|y_1-y_2|
    $$

    对所有 $(x,y_1),(x,y_2)\in K$ 成立，则称 $f$ 在 $R$ 上满足局部 Lipschitz 条件。

    若存在一个常数 $L>0$，使得不等式对 $R$ 中所有点都成立，则称 $f$ 在 $R$ 上满足一致 Lipschitz 条件。

这里只比较同一横坐标 $x$ 上两个 $y$ 值。$f$ 关于 $y$ 的偏导数连续且有界时，就是最常见的保证方式。

!!! lemma math-env numbered "引理 5.3（Gronwall 不等式）"
    设 $u,\alpha\in C(I)$，$u(x)\ge0$，$\alpha(x)\ge0$。若

    $$
    u(x)\le c+\int_{x_0}^x[\alpha(s)u(s)+k]\,ds
    \qquad(x\ge x_0),
    $$

    其中 $c,k\ge0$，则

    $$
    u(x)
    \le[c+k(x-x_0)]
    \exp\left(\int_{x_0}^x\alpha(s)\,ds\right).
    $$

**证明。** 令

$$
Y(x)=c+\int_{x_0}^x[\alpha(s)u(s)+k]\,ds.
$$

则 $Y$ 连续可微，并且

$$
Y'(x)=\alpha(x)u(x)+k
\le\alpha(x)Y(x)+k.
$$

乘以积分因子

$$
\exp\left(-\int_{x_0}^x\alpha(s)\,ds\right),
$$

得到

$$
\frac{d}{dx}
\left[
e^{-\int_{x_0}^x\alpha(s)\,ds}Y(x)
\right]
\le
ke^{-\int_{x_0}^x\alpha(s)\,ds}.
$$

积分后整理，便得到所需不等式。$\square$

特别地，如果 $c=k=0$，则 $u(x)=0$。

### 2.2 Picard 定理

!!! theorem math-env numbered "定理 5.4（Picard 定理）"
    设 $R=[x_0-a,x_0+a]\times[y_0-b,y_0+b]$，$f\in C(R)$，并且在 $R$ 上关于 $y$ 满足 Lipschitz 条件。令

    $$
    M=\max_{R}|f|,
    \qquad
    \alpha=\min\left\{a,\frac{b}{M}\right\}.
    $$

    则 Cauchy 问题

    $$
    \begin{cases}
    y'=f(x,y),\\
    y(x_0)=y_0
    \end{cases}
    $$

    在 $[x_0-\alpha,x_0+\alpha]$ 上存在唯一解。

**存在性。** 只写右行部分。构造 Picard 迭代：

$$
y_0(x)=y_0,
\qquad
y_{k+1}(x)=y_0+\int_{x_0}^x f(s,y_k(s))\,ds.
$$

由归纳法，所有 $y_k$ 连续，并且

$$
|y_k(x)-y_0|
\le\int_{x_0}^x M\,ds
\le M\alpha
\le b.
$$

因此迭代值始终落在矩形内。

接着估计相邻两项的差：

$$
\begin{aligned}
|y_{k+1}(x)-y_k(x)|
&\le\int_{x_0}^x L|y_k(s)-y_{k-1}(s)|\,ds.
\end{aligned}
$$

当 $k=0$ 时，

$$
|y_1(x)-y_0|\le M(x-x_0).
$$

归纳得到

$$
|y_k(x)-y_{k-1}(x)|
\le\frac{M}{L}
\frac{[L(x-x_0)]^k}{k!}.
$$

因此函数项级数

$$
y_0+\sum_{k=1}^{\infty}(y_k-y_{k-1})
$$

被收敛的指数级数控制。由 Weierstrass 判别法，$y_k$ 在区间上一致收敛于连续函数 $y$。

在迭代式两边取极限：

$$
y(x)=y_0+\int_{x_0}^x f(s,y(s))\,ds.
$$

所以极限函数就是原方程的解。

**唯一性。** 若 $y_1,y_2$ 是两个解，则

$$
|y_1(x)-y_2(x)|
\le L\left|\int_{x_0}^x|y_1(s)-y_2(s)|\,ds\right|.
$$

由 Gronwall 不等式，取 $c=k=0$，得到

$$
|y_1(x)-y_2(x)|=0.
$$

因此 $y_1=y_2$。

### 2.3 Osgood 条件

Lipschitz 条件可以再弱一些。只要在 $y_1=y_2$ 处控制增长率的方式仍然足够“可积”，唯一性仍然成立。

!!! definition math-env numbered "定义 5.6（Osgood 条件）"
    若存在连续、非负、非减函数 $F:[0,\infty)\to[0,\infty)$，满足 $F(0)=0$，当 $r>0$ 时 $F(r)>0$，使得

    $$
    |f(x,y_1)-f(x,y_2)|
    \le F(|y_1-y_2|),
    $$

    并且

    $$
    \int_0^{r_0}\frac{dr}{F(r)}=+\infty
    \qquad(\forall r_0>0),
    $$

    则称 $f$ 满足 Osgood 条件。

例如 $F(r)=Lr$ 满足条件，因此 Osgood 条件包含 Lipschitz 条件。再如
$F(r)=r|\ln r|$ 在零附近增长速度比线性更慢，但

$$
\int_0^{r_0}\frac{dr}{r|\ln r|}=+\infty,
$$

所以仍能得到唯一性。幂函数 $F(r)=r^\alpha$ 只要 $\alpha\ne1$，靠近零的积分就有限，不能直接由 Osgood 条件推出唯一性。

!!! theorem math-env numbered "定理 5.5"
    在 Peano 定理的区域和参数条件下，若 $f$ 还满足 Osgood 条件，则初值问题存在唯一解。

**证明。** 存在性与 Picard 定理相同。设两个解 $y_1,y_2$ 不同，取一段从共同点之后开始脱离的区间。令

$$
r(x)=|y_1(x)-y_2(x)|>0.
$$

则

$$
r'(x)
\le|y_1'-y_2'|
\le F(r(x)).
$$

于是

$$
\frac{r'(x)}{F(r(x))}\le1.
$$

在一个长度为 $d$ 的区间上积分：

$$
\int_{\rho_0}^{\rho_1}\frac{dr}{F(r)}\le d.
$$

令起点差 $\rho_0\to0^+$，左端发散到 $+\infty$，与右端有限矛盾。因此两个解相同。

### 2.4 单调递减条件

!!! theorem math-env numbered "定理 5.6"
    若 $f\in C(R)$，并且在 $R$ 上关于 $y$ 单调递减，则相应的 Cauchy 问题存在唯一解。

**唯一性证明。** 假设两个解先在某点重合，之后有

$$
y_1(x)>y_2(x).
$$

由 $f$ 关于 $y$ 单调递减，

$$
f(x,y_1(x))\le f(x,y_2(x)).
$$

从共同点 $x_1$ 积分到 $x_2$：

$$
\begin{aligned}
y_1(x_2)
&=y_1(x_1)+\int_{x_1}^{x_2}f(x,y_1(x))\,dx\\
&\le y_1(x_1)+\int_{x_1}^{x_2}f(x,y_2(x))\,dx\\
&=y_2(x_1)+\int_{x_1}^{x_2}f(x,y_2(x))\,dx\\
&=y_2(x_2),
\end{aligned}
$$

这与 $y_1(x_2)>y_2(x_2)$ 矛盾。

### 2.5 Cauchy 解析存在定理

!!! theorem math-env numbered "定理 5.7（Cauchy 解析存在定理）"
    若

    $$
    f(x,y)=\sum_{i,j=0}^{\infty}a_{ij}(x-x_0)^i(y-y_0)^j
    $$

    在 $(x_0,y_0)$ 的邻域内收敛，则初值问题

    $$
    y'=f(x,y),
    \qquad
    y(x_0)=y_0
    $$

    在该邻域内存在唯一的实解析解。

它的求法与幂级数法相同：设

$$
y(x)=\sum_{k=0}^{\infty}c_k(x-x_0)^k,
$$

把 $y'$ 和 $f(x,y)$ 都展开成幂级数，比较同次项系数。

!!! example math-env numbered "例 5.1"
    分别用 Peano 折线、Picard 迭代和幂级数法说明

    $$
    \begin{cases}
    y'=2y+x,\\
    y(0)=1
    \end{cases}
    $$

    的解。

!!! solution math-env unnumbered "解"
    先直接解一阶线性方程：

    $$
    y'=2y+x.
    $$

    积分因子为 $e^{-2x}$，因此

    $$
    (ye^{-2x})'=xe^{-2x}.
    $$

    积分并代入 $y(0)=1$，得到

    $$
    y=\frac54e^{2x}-\frac12x-\frac14.
    $$

    **Euler 折线。** 在 $[0,1]$ 上取 $h=1/n$，$x_k=k/n$。

    $$
    y_{k+1}=y_k+(2y_k+x_k)h.
    $$

    从 $y_0=1$ 递推，可以得到离散解。取极限 $n\to\infty$，它就收敛到上面的指数函数解。

    **Picard 迭代。** 从 $y_0=1$ 出发：

    $$
    y_1(x)=1+\int_0^x(2+s)\,ds
    =1+2x+\frac{x^2}{2}.
    $$

    下一次迭代得到

    $$
    y_2(x)
    =1+\int_0^x\left(2y_1(s)+s\right)ds
    =1+2x+\frac52x^2+\frac13x^3.
    $$

    继续迭代时，低阶系数迅速稳定，高阶项按照指数级数的规律补上。由 Picard 定理，迭代函数一致收敛，极限同样得到

    $$
    y=\frac54e^{2x}-\frac12x-\frac14.
    $$

    **幂级数。** 设

    $$
    y=\sum_{k=0}^{\infty}c_kx^k.
    $$

    比较同次项系数，得到

    $$
    c_0=1,
    \qquad
    c_1=2,
    \qquad
    c_2=\frac52,
    \qquad
    c_3=\frac53,
    \qquad
    c_k=\frac54\frac{2^k}{k!}\quad(k\ge2)
    $$

    这与 $\frac54e^{2x}-\frac12x-\frac14$ 的展开完全一致。

---

## 3. 解的延拓

Peano 定理和 Picard 定理保证的只是局部解。例如

$$
\begin{cases}
y'=y^2,\\
y(0)=1
\end{cases}
$$

的解为

$$
y(x)=\frac1{1-x},
\qquad
x\in(-\infty,1).
$$

局部定理只给出原点附近的一小段，但实际解可以一直延伸到 $x=1$ 的左侧。

### 3.1 端点处的拼接

!!! lemma math-env numbered "引理 5.8"
    设 $f\in C(G)$，$G$ 是开集。若 $\varphi(x)$ 是方程在 $[x_0,b)$ 上的解，并且解曲线

    $$
    \Gamma=\{(x,\varphi(x)):x\in[x_0,b)\}
    $$

    的闭包含在某个紧集 $A\subset G$ 中，则 $\varphi$ 可以延拓到 $[x_0,b]$。

**证明。** 因 $A\subset G$ 是紧集，$f$ 在 $A$ 上有界，设 $|f|\le M$。于是

$$
|\varphi'(x)|=|f(x,\varphi(x))|\le M.
$$

所以 $\varphi$ 在 $[x_0,b)$ 上一致连续，极限

$$
\varphi(b)=\lim_{x\to b^-}\varphi(x)
$$

存在。再在积分方程

$$
\varphi(x)=y_0+\int_{x_0}^x f(s,\varphi(s))\,ds
$$

中取 $x\to b^-$，就能把 $\varphi$ 补成 $[x_0,b]$ 上的解。$\square$

!!! lemma math-env numbered "引理 5.9"
    设 $\varphi$ 是方程在 $[x_0,b]$ 上的解，$\psi$ 是同一方程在 $[b,c]$ 上的解，并且

    $$
    \varphi(b)=\psi(b).
    $$

    则

    $$
    y(x)=
    \begin{cases}
    \varphi(x),&x_0\le x\le b,\\
    \psi(x),&b\le x\le c
    \end{cases}
    $$

    是 $[x_0,c]$ 上的解。

**证明。** 在两段的开区间内，方程显然成立。在拼接点 $b$，

$$
\varphi'_-(b)
=\varphi'(b)
=f(b,\varphi(b))
=f(b,\psi(b))
=\psi'(b)
=\psi'_+(b).
$$

所以一阶导数也连续，拼接后的函数仍满足原方程。$\square$

### 3.2 延拓到边界

!!! theorem math-env numbered "定理 5.10（解延拓定理）"
    设 $f\in C(G)$，$G\subset\mathbb{R}^2$ 是开集，$(x_0,y_0)\in G$。Cauchy 问题的任一解曲线都可以延拓到 $G$ 的边界 $\partial G$。

**证明思路。** 先在 $G$ 内任取紧集，证明解曲线一定能越过这个紧集。过不去只可能是解曲线逼近了边界。再取紧集序列

$$
A_1\subset A_2\subset\cdots,
\qquad
\bigcup_{m=1}^{\infty}A_m=G,
$$

每个解曲线都能一步一步越过它们。若某一步无法继续越过，解曲线就已经逼近 $\partial G$。于是得到一条在某个最大开区间上存在的解，并且当自变量趋近区间端点时，解曲线趋近边界。

!!! corollary math-env numbered "推论 5.11"
    解的最大存在区间是开区间。

!!! definition math-env numbered "定义 5.7"
    若解 $\varphi$ 在 $(a,b)$ 上存在，解 $\psi$ 在更大的区间 $J$ 上存在，并且在 $(a,b)$ 上与 $\varphi$ 重合，则称 $\psi$ 是 $\varphi$ 的一个延拓。若不存在更大的延拓，则称 $\varphi$ 为饱和解。

在 $f\in C(G)$ 的条件下，过每一点都存在饱和解。若 $f$ 还满足局部 Lipschitz 条件，则饱和解唯一。

!!! theorem math-env numbered "定理 5.12"
    设 $G$ 是开集，$f\in C(G)$，并且在 $G$ 上关于 $y$ 满足局部 Lipschitz 条件。则对每个 $(x_0,y_0)\in G$，相应的初值问题存在唯一饱和解。

### 3.3 整体解

!!! definition math-env numbered "定义 5.8"
    考虑

    $$
    \begin{cases}
    y'=f(x,y),\\
    y(x_0)=y_0
    \end{cases}
    $$

    在区域

    $$
    R=(a,b)\times(-\infty,+\infty)
    $$

    上。若解在整个 $(a,b)$ 上存在，则称它为整体解。

线性方程

$$
y'=p(x)y+q(x)
$$

在 $p,q\in C((a,b))$ 时的解都是整体解。非线性方程要判断能否一路延伸到区间端点，常用一致 Lipschitz 条件。

!!! theorem math-env numbered "定理 5.13"
    若 $f$ 在 $R=(a,b)\times\mathbb{R}$ 上关于 $y$ 满足一致 Lipschitz 条件，即存在 $L>0$，使得

    $$
    |f(x,y_1)-f(x,y_2)|
    \le L|y_1-y_2|,
    $$

    则任意饱和解都在 $(a,b)$ 上存在。

**证明思路。** 若饱和解 $\varphi$ 在 $x\to\beta<b$ 时只走到有限值，且图像仍留在某个紧集内，就能继续延拓，矛盾。用 Gronwall 不等式可以证明它不会在有限端点处跑到无穷。于是饱和解不能再延拓，唯一可能是整个区间。

!!! example math-env numbered "例 5.2"
    证明

    $$
    y'=e^{-x}+\ln(1+y^2)
    $$

    在 $(-\infty,+\infty)$ 上存在唯一整体解。

!!! solution math-env unnumbered "解"
    记

    $$
    f(x,y)=e^{-x}+\ln(1+y^2).
    $$

    则

    $$
    |f_y(x,y)|
    =\left|\frac{2y}{1+y^2}\right|
    \le1.
    $$

    因此 $f$ 关于 $y$ 满足一致 Lipschitz 条件，最大存在区间是整个 $\mathbb{R}$。

!!! example math-env numbered "例 5.3"
    证明

    $$
    y'=\sin\frac yx
    $$

    在 $(0,+\infty)$ 上存在唯一整体解。

!!! solution math-env unnumbered "解"
    在 $[0,+\infty)$ 之外，先看任意的 $(0,\infty)$ 子区间 $[\varepsilon,T]$。在该紧集上，

    $$
    f_y(x,y)=\frac1x\cos\frac yx
    $$

    有界，所以 $f$ 关于 $y$ 满足局部 Lipschitz 条件。解可以越过任意有限端点 $T$。因为 $\varepsilon>0$ 可以任意小，解也可以向左延伸到任意接近 $0$ 的点。因此最大存在区间是 $(0,+\infty)$。

!!! example math-env numbered "例 5.4"
    证明

    $$
    y'=x^2+y^2
    $$

    的右行解只能在有限区间内存在。

!!! solution math-env unnumbered "解"
    设右行饱和解的最大存在区间为 $[x_0,\beta)$，其中 $\beta>0$。取 $x_1\in[0,\beta)$，使 $x_1>0$。当 $x\ge x_1$ 时，

    $$
    y'=x^2+y^2\ge x_1^2+y^2.
    $$

    因此

    $$
    \frac{y'}{x_1^2+y^2}\ge1.
    $$

    从 $x_1$ 积分到 $\beta$：

    $$
    \frac1{x_1}
    \arctan\frac{y(\beta)}{x_1}
    \ge\beta-x_1.
    $$

    因为

    $$
    |\arctan z|<\frac\pi2,
    $$

    所以

    $$
    \beta
    <x_1+\frac{\pi}{2x_1}<+\infty.
    $$

    右行解无法延伸到无穷远。

!!! example math-env numbered "例 5.5"
    设 $f\in C^1(\mathbb{R}^2)$，并且 $f$ 和 $f_y$ 都有界。求

    $$
    \begin{cases}
    y'=e^x+f(x,y)\sin\left(2\pi(y-e^x)\right),\\
    y(x_0)=y_0
    \end{cases}
    $$

    的最大存在区间。

!!! solution math-env unnumbered "解"
    记

    $$
    F(x,y)=e^x+f(x,y)\sin\left(2\pi(y-e^x)\right).
    $$

    那么

    $$
    \begin{aligned}
    F_y
    &=f_y(x,y)\sin\left(2\pi(y-e^x)\right)\\
    &\quad+2\pi f(x,y)\cos\left(2\pi(y-e^x)\right).
    \end{aligned}
    $$

    因为 $f,f_y$ 有界，

    $$
    |F_y|\le M<+\infty.
    $$

    所以 $F$ 关于 $y$ 满足一致 Lipschitz 条件，从而最大存在区间为 $(-\infty,+\infty)$。

!!! example math-env numbered "例 5.6"
    若 $f\in C^1(\mathbb{R}^2)$，证明

    $$
    \begin{cases}
    y'=e^x+f(x,y)\sin\left(2\pi(y-e^x)\right),\\
    y(x_0)=y_0
    \end{cases}
    $$

    的最大存在区间仍然是整个 $\mathbb{R}$。

!!! solution math-env unnumbered "解"
    记

    $$
    F(x,y)=e^x+f(x,y)\sin\left(2\pi(y-e^x)\right).
    $$

    它关于 $y$ 满足局部 Lipschitz 条件，因此存在唯一饱和解。

    对任意整数 $k$，曲线

    $$
    y=e^x+\frac k2
    $$

    都是方程的解。若初值落在两条相邻的特殊曲线

    $$
    y=e^x+\frac m2
    \quad\text{和}\quad
    y=e^x+\frac{m+1}{2}
    $$

    之间，由轨线不相交，解只能一直留在两条曲线之间的区域。这个区域横向覆盖整个 $\mathbb{R}$，解不可能在有限端点接近其中的边界。因此饱和解延伸到整个 $\mathbb{R}$。

    若初值本身落在特殊曲线上，对应的就是整体解。综上，最大存在区间都是 $(-\infty,\infty)$。

### 3.4 比较定理与存在区间估计

第一个比较定理比较两个不同右端对应的解。

!!! theorem math-env numbered "定理 5.14（第一比较定理）"
    设 $f,F\in C(G)$，并且

    $$
    f(x,y)<F(x,y)
    \qquad((x,y)\in G).
    $$

    若 $y$ 是右端为 $f$、初值为 $y_0$ 的解，$Y$ 是右端为 $F$、初值同样为 $y_0$ 的解，则

    $$
    y(x)<Y(x)
    \qquad(x>x_0).
    $$

**证明。** 令

$$
\psi(x)=Y(x)-y(x).
$$

因为 $\psi(x_0)=0$，而

$$
\psi'(x_0)
=F(x_0,y_0)-f(x_0,y_0)>0,
$$

所以起点右侧立即有 $\psi>0$。若以后某点第一次出现 $\psi(x_1)\le0$，则在 $x_1$ 之前 $\psi>0$，到达 $x_1$ 时 $\psi'\le0$。但

$$
\psi'(x_1)
=F(x_1,Y(x_1))-f(x_1,y(x_1))>0,
$$

矛盾。因此 $Y(x)>y(x)$。

有些方程右端不仅与 $y$ 比较困难，连乘以积分因子都做不到。这时可以把某条已知曲线当作上下屏障。

!!! definition math-env numbered "定义 5.9（右行上解）"
    若 $w\in C^1([x_0,b))$，并且

    $$
    \begin{cases}
    w'(x)>f(x,w(x)),&x\in[x_0,b),\\
    w(x_0)\ge y_0,
    \end{cases}
    $$

    则称 $w$ 是初值问题 $y'=f(x,y),y(x_0)=y_0$ 的右行上解。

!!! definition math-env numbered "定义 5.10（右行下解）"
    若 $v\in C^1([x_0,b))$，并且

    $$
    \begin{cases}
    v'(x)<f(x,v(x)),&x\in[x_0,b),\\
    v(x_0)\le y_0,
    \end{cases}
    $$

    则称 $v$ 是相应的右行下解。

!!! theorem math-env numbered "定理 5.15"
    若解 $y$ 在 $[x_0,b)$ 上存在，并且 $v,w$ 分别是右行下解和右行上解，则

    $$
    v(x)<y(x)<w(x)
    \qquad(x_0<x<b).
    $$

证明可以把上解条件看成一个右端更大的辅助方程，再使用第一比较定理。

!!! theorem math-env numbered "定理 5.16"
    设

    $$
    G=\{(x,y):x\in[x_0,b),\ y\in\mathbb{R}\},
    $$

    $f\in C(G)$，解 $y$ 在 $[x_0,\beta)$ 上存在。

    若存在右行上解 $w$ 和右行下解 $v$：

    1. 若 $v,w$ 在 $[x_0,\beta_0)$ 上都存在，则 $\beta\ge\beta_0$。
    2. 若 $w$ 在 $[x_0,\beta_0)$ 上存在，并且 $\lim_{x\to\beta_0^-}w(x)=-\infty$，则 $\beta\le\beta_0$。
    3. 若 $v$ 在 $[x_0,\beta_0)$ 上存在，并且 $\lim_{x\to\beta_0^-}v(x)=+\infty$，则 $\beta\le\beta_0$。

上下解越贴近解，对存在区间的估计就越精确。

!!! definition math-env numbered "定义 5.11"
    若 $v,w$ 都是方程在 $[x_0,b)$ 上的解，并且对每一个解 $y$ 都有

    $$
    v(x)\le y(x)\le w(x),
    $$

    则分别称 $v,w$ 为右行最小解和右行最大解。

!!! theorem math-env numbered "定理 5.17"
    设

    $$
    R=\{x\in[x_0,x_0+a),\ |y-y_0|<b\},
    $$

    $f\in C(R)$，

    $$
    M=\max_R|f|,
    \qquad
    \alpha=\min\left\{a,\frac bM\right\}.
    $$

    则存在 $0<h<\alpha$，使得原初值问题在 $[x_0,x_0+h)$ 上存在唯一的右行最小解和右行最大解。

**证明思路。** 对每个 $n$，考虑

$$
y'=f(x,y)+\frac1n.
$$

这些辅助方程的解构成一列一致有界、等度连续的函数。由 Arzelà-Ascoli 定理抽出收敛子列，极限就是原方程的右行最大解。用同样方法减去 $1/n$ 得到右行最小解。第一比较定理保证它们确实包住其他解。

!!! theorem math-env numbered "定理 5.18（第二比较定理）"
    若

    $$
    f(x,y)\le F(x,y),
    $$

    $\Phi$ 是右端为 $F$ 的方程的右行最大解，$\varphi$ 是右端为 $f$ 的方程的右行最小解，则

    $$
    \varphi(x)\le\Phi(x).
    $$

这说明右端变大时，解整体也会向上移动。

!!! example math-env numbered "例 5.7"
    设

    $$
    |f(x,y_1)-f(x,y_2)|
    \le\frac{q}{x}|y_1-y_2|,
    \qquad 0<q<1,
    $$

    并假设 $f\in C([0,a]\times\mathbb{R})$。证明

    $$
    \begin{cases}
    y'=f(x,y),\\
    y(0)=y_0
    \end{cases}
    $$

    在 $[0,a]$ 上存在唯一解。

!!! solution math-env unnumbered "解"
    这不是通常的 Lipschitz 条件，因为 $1/x$ 在 $x=0$ 处无界。先在 $x=0$ 附近用 Peano 定理得到局部解，再从某个正端点继续使用 Picard 定理，得到解的存在性。

    证明唯一性时，设两个不同的解在 $x_1$ 处首次分开，之后 $y_2>y_1$。令

    $$
    u=y_2-y_1.
    $$

    则

    $$
    u'\le\frac{q}{x}u.
    $$

    因此

    $$
    (x^{-q}u)'\le0.
    $$

    从 $x_1$ 到 $x_2>x_1$ 积分：

    $$
    x_2^{-q}u(x_2)
    \le x_1^{-q}u(x_1)=0.
    $$

    所以 $u(x_2)\le0$，与 $y_2(x_2)>y_1(x_2)$ 矛盾。若 $x_1=0$，两个解在 $0$ 附近都可微且导数有界，因此 $u(x)=O(x)$，再由 $0<q<1$ 得到 $x^{-q}u(x)\to0$。同样导出矛盾。因此解唯一。

---

## 4. 解对初值和参数的连续依赖

适定性除了存在和唯一，还要求初值、参数或方程右端发生小扰动时，解只发生小变化。

### 4.1 右端扰动

!!! theorem math-env numbered "定理 5.19"
    设 $f,F\in C(G)$，$f$ 关于 $y$ 满足一致 Lipschitz 条件，Lipschitz 常数为 $L$。若

    $$
    |f(x,y)-F(x,y)|\le\varepsilon
    \qquad((x,y)\in G),
    $$

    $y$ 是方程 $y'=f(x,y)$ 的解，$\varphi$ 是方程 $y'=F(x,y)$ 的解，并且两者初值相同，则在共同存在区间 $[x_0,x_0+\alpha]$ 上，

    $$
    |y(x)-\varphi(x)|
    \le\frac{\varepsilon}{L}
    \left(e^{L(x-x_0)}-1\right).
    $$

**证明。** 两个解都写成积分方程：

$$
y(x)=y_0+\int_{x_0}^x f(s,y(s))\,ds,
$$

$$
\varphi(x)=y_0+\int_{x_0}^x F(s,\varphi(s))\,ds.
$$

相减并取绝对值：

$$
\begin{aligned}
|y(x)-\varphi(x)|
&\le\int_{x_0}^x|f(s,y(s))-F(s,\varphi(s))|\,ds\\
&\le\int_{x_0}^x
\left[L|y(s)-\varphi(s)|+\varepsilon\right]\,ds.
\end{aligned}
$$

由 Gronwall 不等式，

$$
|y(x)-\varphi(x)|
\le\varepsilon(x-x_0)e^{L(x-x_0)}.
$$

把 $Y=\varepsilon/L+|y-\varphi|$ 作为新的未知函数再估计一次，可以得到更精细的界

$$
|y(x)-\varphi(x)|
\le\frac{\varepsilon}{L}
\left(e^{L(x-x_0)}-1\right).
$$

这只会在有限区间上产生有限误差。区间长度固定时，误差与 $\varepsilon$ 同阶。

### 4.2 初值连续依赖

!!! theorem math-env numbered "定理 5.20"
    设 $G\subset\mathbb{R}^2$ 是连通开区域，$f\in C(G)$，并且关于 $y$ 满足局部 Lipschitz 条件。若

    $$
    \varphi(x;x_0,y_0)
    $$

    是初值问题在区间 $J$ 上的唯一解，则对任意包含 $x_0$ 的闭区间 $[a,b]\subset J$，只要 $(\xi,\eta)$ 足够接近 $(x_0,y_0)$，相应的解 $\varphi(x;\xi,\eta)$ 都在 $[a,b]$ 上存在，并且

    $$
    \lim_{(\xi,\eta)\to(x_0,y_0)}
    \varphi(x;\xi,\eta)
    =\varphi(x;x_0,y_0)
    $$

    对 $x\in[a,b]$ 一致成立。

**证明思路。** 原解的图像落在某个紧集内部。围绕它取一条足够窄的管道，所有足够接近原初值的解都先留在这条管道里。管道是紧集，因此 $f$ 在管道内满足一致 Lipschitz 条件。把初值差和新起点带来的积分差都用 Gronwall 不等式估计，就能得到解差的上界。

这说明局部 Lipschitz 条件下，初值的小误差不会在有限时间上被无限放大。

### 4.3 解对初值的可微性

!!! theorem math-env numbered "定理 5.21"
    设 $f,f_y\in C(G)$，则解

    $$
    \varphi(x;x_0,y_0)
    $$

    在其定义域内连续可微，并且

    $$
    \frac{\partial\varphi}{\partial x_0}
    =-f(x_0,y_0)
    \exp\left(
    \int_{x_0}^x
    f_y(s,\varphi(s;x_0,y_0))\,ds
    \right),
    $$

    $$
    \frac{\partial\varphi}{\partial y_0}
    =
    \exp\left(
    \int_{x_0}^x
    f_y(s,\varphi(s;x_0,y_0))\,ds
    \right).
    $$

记

$$
z=\frac{\partial\varphi}{\partial x_0}.
$$

对积分方程

$$
\varphi(x;x_0,y_0)
=y_0+\int_{x_0}^x f(s,\varphi(s;x_0,y_0))\,ds
$$

关于 $x_0$ 求导，得到线性初值问题

$$
\begin{cases}
z'=f_y(x,\varphi)z,\\
z(x_0)=-f(x_0,y_0).
\end{cases}
$$

因此第一个公式成立。令

$$
w=\frac{\partial\varphi}{\partial y_0},
$$

类似地得到

$$
\begin{cases}
w'=f_y(x,\varphi)w,\\
w(x_0)=1,
\end{cases}
$$

所以第二个公式也成立。

如果右端还依赖参数 $\lambda$：

$$
\begin{cases}
y'=f(x,y,\lambda),\\
y(x_0)=y_0,
    \end{cases}
$$

令 $u=\partial_\lambda\varphi$。对积分方程关于 $\lambda$ 求导：

$$
\begin{cases}
u'=f_y(x,\varphi,\lambda)u+f_\lambda(x,\varphi,\lambda),\\
u(x_0)=0.
\end{cases}
$$

解得

$$
\frac{\partial\varphi}{\partial\lambda}
=
\int_{x_0}^x
f_\lambda(s,\varphi(s),\lambda)
\exp\left(
\int_s^x f_y(t,\varphi(t),\lambda)\,dt
\right)ds.
$$

!!! example math-env numbered "例 5.8"
    设

    $$
    \begin{cases}
    y'=\sin(xy),\\
    y(x_0)=y_0.
    \end{cases}
    $$

    求

    $$
    \left.\frac{\partial\varphi}{\partial x_0}
    \right|_{(x_0,y_0)=(0,0)},
    \qquad
    \left.\frac{\partial\varphi}{\partial y_0}
    \right|_{(x_0,y_0)=(0,0)}.
    $$

!!! solution math-env unnumbered "解"
    当 $x_0=y_0=0$ 时，显然

    $$
    y\equiv0
    $$

    是解，所以

    $$
    \varphi(x;0,0)=0.
    $$

    此时

    $$
    f(x,y)=\sin(xy),
    \qquad
    f_y(x,y)=x\cos(xy).
    $$

    在 $y=0$ 上有

    $$
    f_y(x,0)=x,
    \qquad
    f(0,0)=0.
    $$

    因此

    $$
    \frac{\partial\varphi}{\partial x_0}(0,0)=0.
    $$

    另一方面，

    $$
    \frac{\partial\varphi}{\partial y_0}(0,0)
    =
    \exp\left(\int_0^x s\,ds\right)
    =
    e^{x^2/2}.
    $$

!!! example math-env numbered "例 5.9"
    讨论

    $$
    \begin{cases}
    y'=f(x,y,\lambda),\\
    y(x_0)=y_0
    \end{cases}
    $$

    的解对参数 $\lambda$ 的偏导数。

!!! solution math-env unnumbered "解"
    令 $\varphi(x,x_0,y_0,\lambda)$ 为解函数。由上一段推导，

    $$
    \frac{\partial\varphi}{\partial\lambda}
    =
    \int_{x_0}^x
    f_\lambda(s,\varphi(s,x_0,y_0,\lambda),\lambda)
    \exp\left(
    \int_s^x
    f_y(t,\varphi(t,x_0,y_0,\lambda),\lambda)\,dt
    \right)ds.
    $$

    这个公式同时体现了两件事：参数直接改变右端的影响，以及这个影响随后沿线性化方程传播的方式。

---

## 5. 高阶方程与方程组

高阶方程经过状态向量化以后，前面关于存在唯一性、延拓和连续依赖的结论仍然成立。实践中还需要一些不显式解出全部解的技巧。

### 5.1 首次积分

!!! definition math-env numbered "定义 5.12"
    设系统

    $$
    X'=F(t,X)
    $$

    定义在区域 $G\subset\mathbb{R}^n$ 上。若 $\Phi\in C^1(G)$ 不恒为常数，并且对系统的任意解 $X(t)$，$\Phi(t,X(t))$ 都等于常数，则称 $\Phi$ 是一个首次积分（first integral）。

首次积分把高维轨线限制在低维曲面上。两条独立的首次积分通常足以把二维系统的轨线刻画出来。

!!! example math-env numbered "例 5.10"
    求解系统

    $$
    \begin{cases}
    x'=y-x(x^2+y^2-1),\\
    y'=-x-y(x^2+y^2-1).
    \end{cases}
    $$

!!! solution math-env unnumbered "解"
    记

    $$
    r^2=x^2+y^2.
    $$

    先计算角向部分：

    $$
    x y'-y x'
    =x[-x-y(r^2-1)]-y[y-x(r^2-1)]
    =-r^2.
    $$

    因此

    $$
    \frac{x y'-y x'}{x^2+y^2}=-1.
    $$

    而

    $$
    \left(\arctan\frac yx\right)'
    =\frac{x y'-y x'}{x^2+y^2},
    $$

    所以

    $$
    \arctan\frac yx+t=C_1.
    $$

    再计算径向部分：

    $$
    x x'+y y'
    =-r^2(r^2-1).
    $$

    因为 $x x'+y y'=r r'$，所以

    $$
    \frac{r'}{r(r^2-1)}=-1.
    $$

    积分得到

    $$
    \frac{r^2-1}{r^2}e^{2t}=C_2.
    $$

    由这两个首次积分可以解出

    $$
    r^2=\frac1{1-C_2e^{-2t}},
    $$

    以及

    $$
    \theta=\arctan\frac yx=C_1-t.
    $$

    因此

    $$
    x(t)=\frac{\cos(C_1-t)}{\sqrt{1-C_2e^{-2t}}},
    \qquad
    y(t)=\frac{\sin(C_1-t)}{\sqrt{1-C_2e^{-2t}}}.
    $$

    其中参数 $C_1,C_2$ 由初值决定，并且需要保证根号内的量为正。

### 5.2 Hamilton 系统

!!! definition math-env numbered "定义 5.13"
    设 $H\in C^1(G)$，$G\subset\mathbb{R}^2$，则

    $$
    \begin{cases}
    x'=H_y,\\
    y'=-H_x
    \end{cases}
    $$

    称为 Hamilton 系统，$H$ 称为 Hamilton 量。

Hamilton 量本身就是一个首次积分：

$$
\begin{aligned}
\frac{d}{dt}H(x(t),y(t))
&=H_x x'+H_y y'\\
&=H_x H_y+H_y(-H_x)
=0.
\end{aligned}
$$

对于一般二维系统

$$
x'=f(x,y),
\qquad
y'=g(x,y),
$$

若

$$
f_x+g_y=0,
$$

则在单连通区域上可以找到 $H$，使得

$$
f=H_y,
\qquad
g=-H_x.
$$

这时 $H$ 就是首次积分。

### 5.3 极坐标法

令

$$
x=r\cos\theta,
\qquad
y=r\sin\theta.
$$

则

$$
r=\sqrt{x^2+y^2},
\qquad
\theta=\arctan\frac yx.
$$

求导可得

$$
r'=\frac{xx'+yy'}r,
$$

$$
\theta'=\frac{xy'-yx'}{r^2}.
$$

当方程含有旋转或径向结构时，极坐标往往能把二维系统拆成两个一维方程。圆心附近的稳定性、旋转方向和周期轨线都可以由此判断。

---

## 本章小结

Peano 定理只要求右端连续，就能保证局部解存在，但唯一性可能丢失。Euler 折线、一致有界和等度连续把方向场与 Arzelà-Ascoli 定理连接起来。

若要保证唯一性，可以用 Lipschitz 条件、Osgood 条件、关于 $y$ 单调递减，或者实解析性。Picard 迭代不仅给出证明，也给出一个可计算的逼近序列。

局部解可以通过解延拓定理延伸到区域边界。一致 Lipschitz 条件、上下解和比较定理则帮助判断解能延伸到多远。最后，初值和参数连续依赖保证初值问题在有限时间上稳定，首次积分、Hamilton 系统和极坐标法提供不直接解方程的结构性工具。

---

## 相关笔记

- 数学分析的[函数项级数](../analysis/10-function-series.md)给出了一致收敛与函数列极限交换定理，是 Picard 迭代和 Arzelà-Ascoli 论证的基础。
