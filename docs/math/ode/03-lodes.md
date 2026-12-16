---
title: "线性常微分方程组"
up: 02-first-order-ode.md
tags:
  - 常微分方程
  - 线性系统
  - 矩阵指数
---

# 第三章：线性常微分方程组（LODEs）

> 引入向量以后，一阶线性方程组的写法会立刻简洁起来。这一章先回答解是否存在、唯一，再研究齐次方程的结构，最后处理常系数系统的求解。矩阵指数把前面的一阶线性方程统一起来，而特征值方法负责把矩阵指数真正算出来。

---

## 1. 解的存在性与唯一性

考虑 $n$ 阶线性常微分方程组（linear ordinary differential equations，LODEs）

$$
\begin{cases}
x_1'=a_{11}(t)x_1+\cdots+a_{1n}(t)x_n+f_1(t),\\
x_2'=a_{21}(t)x_1+\cdots+a_{2n}(t)x_n+f_2(t),\\
\qquad\vdots\\
x_n'=a_{n1}(t)x_1+\cdots+a_{nn}(t)x_n+f_n(t).
\end{cases}
$$

记

$$
X=
\begin{pmatrix}
x_1\\ \vdots\\ x_n
\end{pmatrix},
\qquad
A(t)=
\begin{pmatrix}
a_{11}(t)&\cdots&a_{1n}(t)\\
\vdots&&\vdots\\
a_{n1}(t)&\cdots&a_{nn}(t)
\end{pmatrix},
\qquad
F(t)=
\begin{pmatrix}
f_1(t)\\ \vdots\\ f_n(t)
\end{pmatrix},
$$

方程组可以写成

$$
X'=A(t)X+F(t).
$$

!!! theorem math-env numbered "定理 3.1"
    设 $A(t)$ 和 $F(t)$ 在区间 $I$ 上连续，$t_0\in I$，$X_0\in\mathbb{R}^n$。则初值问题

    $$
    \begin{cases}
    X'=A(t)X+F(t),\\
    X(t_0)=X_0
    \end{cases}
    $$

    在区间 $I$ 上存在唯一解。

### 1.1 向量和矩阵的范数

为了把实数列的一致收敛搬到向量函数列上，需要度量向量和矩阵的大小。

!!! definition math-env numbered "定义 3.1"
    对 $X=(x_1,\ldots,x_n)^T\in\mathbb{R}^n$，定义

    $$
    \|X\|=\sum_{i=1}^n|x_i|.
    $$

    对 $A=(a_{ij})_{n\times n}$，定义

    $$
    \|A\|=\sum_{i,j=1}^n|a_{ij}|.
    $$

!!! lemma math-env numbered "引理 3.2"
    设 $A,B\in\mathbb{R}^{n\times n}$，$X\in\mathbb{R}^n$。则

    $$
    \|AX\|\le\|A\|\,\|X\|,
    $$

    并且

    $$
    \|A+B\|\le\|A\|+\|B\|.
    $$

    进一步，对矩阵乘积也有

    $$
    \|AB\|\le\|A\|\,\|B\|.
    $$

    最后一条保证幂级数中的矩阵乘积可以像普通数一样估计。

!!! definition math-env numbered "定义 3.2"
    若对任意 $\varepsilon>0$，存在 $N>0$，使得当 $m,n>N$ 时，

    $$
    \|X_m(t)-X_n(t)\|<\varepsilon
    \qquad(\forall t\in I),
    $$

    则称 $\{X_n\}$ 为 $C(I)$ 上的 Cauchy 列，并称 $\{X_n\}$ 在 $I$ 上一致收敛于 $X(t)$，记为

    $$
    X_n(t)\Rightarrow X(t).
    $$

### 1.2 Picard 迭代

先看齐次初值问题

$$
\begin{cases}
X'=A(t)X,\\
X(t_0)=X_0.
\end{cases}
\tag{3.1}
$$

它等价于积分方程

$$
X(t)=X_0+\int_{t_0}^tA(s)X(s)\,ds.
$$

构造 Picard 迭代序列

$$
X_0(t)=X_0,
\qquad
X_{k+1}(t)=X_0+\int_{t_0}^tA(s)X_k(s)\,ds.
$$

由归纳法可知每个 $X_k$ 都连续。记

$$
C=\sup_{t\in I}\|A(t)\|,
\qquad
D=C\|X_0\|.
$$

当 $t\ge t_0$ 时，

$$
\begin{aligned}
\|X_1(t)-X_0(t)\|
&\le\int_{t_0}^t\|A(s)X_0\|\,ds\\
&\le C\|X_0\|(t-t_0)=D(t-t_0).
\end{aligned}
$$

继续估计，

$$
\begin{aligned}
\|X_2(t)-X_1(t)\|
&\le\int_{t_0}^t\|A(s)\|\,\|X_1(s)-X_0(s)\|\,ds\\
&\le\int_{t_0}^t CD(s-t_0)\,ds\\
&=\frac{CD(t-t_0)^2}{2}.
\end{aligned}
$$

归纳可得

$$
\|X_{k+1}(t)-X_k(t)\|
\le\frac{D[C(t-t_0)]^{k+1}}{(k+1)!}.
$$

右端与指数级数

$$
\sum_{k=0}^{\infty}\frac{[C(t-t_0)]^k}{k!}
$$

的对应项只差常数，因此一致收敛。设

$$
X(t)=\lim_{k\to\infty}X_k(t).
$$

在迭代式两边取极限，得到

$$
X(t)=X_0+\int_{t_0}^tA(s)X(s)\,ds.
$$

所以 $X$ 是积分方程的解。由微积分基本定理，$X$ 可微，并且

$$
X'(t)=A(t)X(t),\qquad X(t_0)=X_0.
$$

存在性得证。

若 $X_1,X_2$ 都是 $(3.1)$ 的解，令 $U=X_1-X_2$，则

$$
\begin{cases}
U'=A(t)U,\\
U(t_0)=0.
\end{cases}
$$

于是

$$
\|U(t)\|\le\int_{t_0}^tC\|U(s)\|\,ds.
$$

由 Gronwall 不等式可知 $\|U(t)\|=0$。因此 $X_1=X_2$，唯一性得证。非齐次情形可以把 $F(t)$ 看成积分方程中的附加项，用同样的迭代和估计处理。

---

## 2. 解的结构与 Wronskian

### 2.1 齐次方程的基解矩阵

考虑齐次方程

$$
X'=A(t)X.
\tag{3.2}
$$

若 $X_1,\ldots,X_n$ 都是 $(3.2)$ 的解，则任意线性组合

$$
C_1X_1(t)+\cdots+C_nX_n(t)
$$

仍是解。因此齐次方程的解集是一个线性空间。

!!! definition math-env numbered "定义 3.3"
    对向量函数 $X_1(t),\ldots,X_n(t)$，若存在不全为零的常数 $c_1,\ldots,c_n$，使得

    $$
    c_1X_1(t)+\cdots+c_nX_n(t)=0
    \qquad(\forall t\in I),
    $$

    则称它们线性相关，否则称它们线性无关。

定义朗斯基行列式（Wronskian）

$$
W(t)=\det(X_1(t),\ldots,X_n(t)).
$$

!!! lemma math-env numbered "引理 3.3"
    若 $X_1,\ldots,X_n$ 是 $(3.2)$ 的 $n$ 个解，则它们线性无关，当且仅当

    $$
    W(t)\ne0\qquad(\forall t\in I).
    $$

    等价地，只需要存在某个 $t_0\in I$，使得 $W(t_0)\ne0$。

**证明。** 若 $W(t_0)\ne0$，则

$$
c_1X_1(t_0)+\cdots+c_nX_n(t_0)=0
$$

只有零解，所以 $X_1,\ldots,X_n$ 线性无关。

反过来，若存在 $t_0$，使得 $W(t_0)=0$，则存在不全为零的 $c_1,\ldots,c_n$，使得

$$
c_1X_1(t_0)+\cdots+c_nX_n(t_0)=0.
$$

令

$$
Y(t)=c_1X_1(t)+\cdots+c_nX_n(t).
$$

则 $Y'=A(t)Y$，且 $Y(t_0)=0$。由初值问题的唯一性，$Y(t)\equiv0$。因此这些解线性相关。$\square$

!!! lemma math-env numbered "引理 3.4（Liouville 公式）"
    设 $X_1,\ldots,X_n$ 是 LODEs 的 $n$ 个解，则

    $$
    W(t)=W(t_0)\exp\left(\int_{t_0}^t\operatorname{tr}A(s)\,ds\right).
    $$

**证明。** 记基解矩阵

$$
\Phi(t)=
\begin{pmatrix}
X_1(t)&\cdots&X_n(t)
\end{pmatrix}.
$$

由于 $\Phi'=A(t)\Phi$，Jacobi 公式给出

$$
\frac{d}{dt}\det\Phi(t)
=\operatorname{tr}A(t)\det\Phi(t).
$$

于是

$$
W'(t)=\operatorname{tr}A(t)W(t).
$$

解这个一阶线性方程即可得到结论。$\square$

取 $n$ 个初值

$$
X_j(t_0)=e_j,\qquad j=1,\ldots,n,
$$

其中 $e_j$ 是第 $j$ 个单位向量。把它们对应的解记为 $X_1,\ldots,X_n$。因为

$$
W(t_0)=\det(e_1,\ldots,e_n)=1,
$$

所以这 $n$ 个解线性无关。

对任意解 $X(t)$，设

$$
X(t_0)=c_1e_1+\cdots+c_ne_n.
$$

则

$$
Y(t)=c_1X_1(t)+\cdots+c_nX_n(t)
$$

满足同一个初值。由唯一性，$X=Y$。因此任意解都可以由 $X_1,\ldots,X_n$ 线性表示，齐次方程的解空间是 $n$ 维的。

基解矩阵记为

$$
\Phi(t)=
\begin{pmatrix}
X_1(t)&\cdots&X_n(t)
\end{pmatrix}.
$$

齐次方程的通解为

$$
X(t)=\Phi(t)C,
\qquad C\in\mathbb{R}^n.
$$

!!! corollary math-env numbered "推论 3.5"
    若 $\Phi(t)$ 是 LODEs 的基解矩阵，$C$ 是可逆常数矩阵，则 $\Phi(t)C$ 也是基解矩阵。

### 2.2 非齐次方程

设

$$
X'=A(t)X+F(t),
$$

并令

$$
X(t)=\Phi(t)U(t).
$$

代入方程：

$$
\Phi'U+\Phi U'=A\Phi U+F.
$$

因为 $\Phi'=A\Phi$，所以

$$
\Phi U'=F,
\qquad
U'=\Phi^{-1}F.
$$

因此非齐次方程的通解为

$$
X(t)=\Phi(t)C+\Phi(t)\int\Phi^{-1}(t)F(t)\,dt.
$$

若给定 $X(t_0)=X_0$，则

$$
X(t)
=\Phi(t)\Phi^{-1}(t_0)X_0
+\Phi(t)\int_{t_0}^t\Phi^{-1}(s)F(s)\,ds.
$$

---

## 3. 常系数系统的求解

下面只讨论常系数系统

$$
X'=AX,
\qquad A\in\mathbb{R}^{n\times n}.
$$

### 3.1 矩阵指数

类比标量方程 $y'=ay$ 的 $y=e^{at}C$，定义矩阵指数

$$
e^{At}=E+At+\frac{A^2t^2}{2!}+\cdots+\frac{A^kt^k}{k!}+\cdots.
$$

由于

$$
\left\|\frac{A^kt^k}{k!}\right\|
\le\frac{\|A\|^k|t|^k}{k!},
$$

而对应的标量级数收敛，所以矩阵指数级数在任意有限区间上一致收敛。

逐项求导可得

$$
\frac{d}{dt}e^{At}=Ae^{At}=e^{At}A.
$$

因此

$$
\Phi(t)=e^{At}
$$

是 $X'=AX$ 的基解矩阵，并且 $\Phi(0)=E$。

!!! theorem math-env numbered "定理 3.6"
    对变系数系统，若 $A(t)$ 与积分矩阵满足

    $$
    A(t)\int_{t_0}^tA(s)\,ds
    =\left(\int_{t_0}^tA(s)\,ds\right)A(t),
    $$

    则初值问题 $X'=A(t)X$，$X(t_0)=X_0$ 的解为

    $$
    X(t)=e^{\int_{t_0}^tA(s)\,ds}X_0.
    $$

若 $A(t)$ 在不同时刻不可交换，不能直接把积分放进指数。

!!! lemma math-env numbered "引理 3.7"
    若 $A,B$ 可交换，即 $AB=BA$，则

    $$
    e^{A+B}=e^Ae^B.
    $$

**证明。** 展开两个指数函数：

$$
\begin{aligned}
e^Ae^B
&=\left(\sum_{i=0}^{\infty}\frac{A^i}{i!}\right)
\left(\sum_{j=0}^{\infty}\frac{B^j}{j!}\right)\\
&=\sum_{k=0}^{\infty}\frac1{k!}
\left(\sum_{i=0}^k\frac{k!}{i!(k-i)!}A^iB^{k-i}\right)\\
&=\sum_{k=0}^{\infty}\frac{(A+B)^k}{k!}
=e^{A+B}.
\end{aligned}
$$

最后一步用到了 $AB=BA$。$\square$

!!! example math-env numbered "例 3.1"
    求解

    $$
    \begin{cases}
    X'=
    \begin{pmatrix}
    2&1\\
    0&2
    \end{pmatrix}X+
    \begin{pmatrix}
    0\\e^{2t}
    \end{pmatrix},\\[6pt]
    X(0)=
    \begin{pmatrix}
    1\\-1
    \end{pmatrix}.
    \end{cases}
    $$

!!! solution math-env unnumbered "解"
    记

    $$
    A=
    \begin{pmatrix}
    2&1\\
    0&2
    \end{pmatrix}
    =2E+
    \begin{pmatrix}
    0&1\\
    0&0
    \end{pmatrix}.
    $$

    后半部分记为 $N$，则 $N^2=0$。因为 $E$ 与 $N$ 可交换，

    $$
    e^{At}
    =e^{2t}e^{Nt}
    =e^{2t}\left(E+Nt\right)
    =
    \begin{pmatrix}
    e^{2t}&te^{2t}\\
    0&e^{2t}
    \end{pmatrix}.
    $$

    非齐次项为 $F(t)=(0,e^{2t})^T$。由非齐次方程的积分公式，

    $$
    \begin{aligned}
    e^{-As}F(s)
    &=
    \begin{pmatrix}
    e^{-2s}&-se^{-2s}\\
    0&e^{-2s}
    \end{pmatrix}
    \begin{pmatrix}
    0\\e^{2s}
    \end{pmatrix}
    =
    \begin{pmatrix}
    -s\\1
    \end{pmatrix}.
    \end{aligned}
    $$

    因此

    $$
    X(t)
    =e^{At}X(0)+e^{At}
    \int_0^t
    \begin{pmatrix}
    -s\\1
    \end{pmatrix}\,ds.
    $$

    代入计算，

    $$
    \begin{aligned}
    X(t)
    &=e^{2t}
    \begin{pmatrix}
    1&t\\
    0&1
    \end{pmatrix}
    \begin{pmatrix}
    1\\-1
    \end{pmatrix}
    +e^{2t}
    \begin{pmatrix}
    1&t\\
    0&1
    \end{pmatrix}
    \begin{pmatrix}
    -t^2/2\\t
    \end{pmatrix}\\
    &=e^{2t}
    \begin{pmatrix}
    1-t+\dfrac{t^2}{2}\\[4pt]
    t-1
    \end{pmatrix}.
    \end{aligned}
    $$

### 3.2 Jordan 形与矩阵指数

!!! theorem math-env numbered "命题 3.8"
    对对角矩阵

    $$
    \Lambda=\operatorname{diag}(\lambda_1,\ldots,\lambda_n),
    $$

    有

    $$
    e^{\Lambda t}
    =\operatorname{diag}(e^{\lambda_1t},\ldots,e^{\lambda_nt}).
    $$

    对一个 $m$ 阶 Jordan 块

    $$
    J_m(\lambda)
    =
    \begin{pmatrix}
    \lambda&1&&0\\
    &\lambda&\ddots&\\
    &&\ddots&1\\
    0&&&\lambda
    \end{pmatrix}
    =\lambda E+N,
    $$

    其中 $N^m=0$，故

    $$
    e^{J_m(\lambda)t}
    =e^{\lambda t}
    \begin{pmatrix}
    1&t&\dfrac{t^2}{2!}&\cdots&\dfrac{t^{m-1}}{(m-1)!}\\
    0&1&t&\cdots&\dfrac{t^{m-2}}{(m-2)!}\\
    \vdots&\ddots&\ddots&&\vdots\\
    0&\cdots&0&1&t\\
    0&\cdots&0&0&1
    \end{pmatrix}.
    $$

!!! corollary math-env numbered "推论 3.9"
    若 $A=PJP^{-1}$，则

    $$
    A^k=PJ^kP^{-1},
    \qquad
    e^{At}=Pe^{Jt}P^{-1}.
    $$

    所以求矩阵指数可以先对 $A$ 作 Jordan 分解，再计算各个 Jordan 块。

若 $P$ 的列就是 $A$ 的一组特征向量：

$$
P=
\begin{pmatrix}
r_1&r_2&\cdots&r_n
\end{pmatrix},
$$

并且 $J$ 是对角矩阵，则

$$
\Phi(t)=Pe^{Jt}
=
\begin{pmatrix}
r_1e^{\lambda_1t}&\cdots&r_ne^{\lambda_nt}
\end{pmatrix}.
$$

### 3.3 特征值互不相同时

!!! theorem math-env numbered "定理 3.10"
    设 $A$ 有 $n$ 个互不相同的特征值 $\lambda_1,\ldots,\lambda_n$，对应的特征向量为 $r_1,\ldots,r_n$。则

    $$
    \Phi(t)=
    \begin{pmatrix}
    r_1e^{\lambda_1t}&\cdots&r_ne^{\lambda_nt}
    \end{pmatrix}
    $$

    是 $X'=AX$ 的基解矩阵。

    通解为

    $$
    X(t)
    =c_1r_1e^{\lambda_1t}+\cdots+c_nr_ne^{\lambda_nt}.
    $$

**验证。** 因为

$$
\frac{d}{dt}(r_ie^{\lambda_it})
=\lambda_ir_ie^{\lambda_it}
=Ar_ie^{\lambda_it},
$$

所以每一列都是解。在 $t=0$ 时，各列就是 $r_1,\ldots,r_n$，它们线性无关。因此它们构成基解矩阵。

!!! example math-env numbered "例 3.2"
    求解

    $$
    \begin{cases}
    x'=7y+4z,\\
    y'=-2x-9y-4z,\\
    z'=3x+9y+3z.
    \end{cases}
    $$

!!! solution math-env unnumbered "解"
    系数矩阵为

    $$
    A=
    \begin{pmatrix}
    0&7&4\\
    -2&-9&-4\\
    3&9&3
    \end{pmatrix}.
    $$

    特征多项式为

    $$
    \det(A-\lambda E)
    =-(\lambda+1)(\lambda+2)(\lambda+3).
    $$

    特征值为

    $$
    \lambda_1=-1,\qquad
    \lambda_2=-2,\qquad
    \lambda_3=-3.
    $$

    对应特征向量可取

    $$
    r_1=
    \begin{pmatrix}
    2\\-2\\3
    \end{pmatrix},
    \qquad
    r_2=
    \begin{pmatrix}
    1\\-2\\3
    \end{pmatrix},
    \qquad
    r_3=
    \begin{pmatrix}
    -1\\1\\-1
    \end{pmatrix}.
    $$

    因此通解为

    $$
    X(t)
    =c_1
    \begin{pmatrix}
    2\\-2\\3
    \end{pmatrix}e^{-t}
    +c_2
    \begin{pmatrix}
    1\\-2\\3
    \end{pmatrix}e^{-2t}
    +c_3
    \begin{pmatrix}
    -1\\1\\-1
    \end{pmatrix}e^{-3t}.
    $$

### 3.4 复特征值

实矩阵可能出现复特征值，而实际系统需要实值基解矩阵。

!!! theorem math-env numbered "定理 3.11"
    设实矩阵 $A$ 的特征值为

    $$
    \lambda_1,\ldots,\lambda_s,
    \quad
    \alpha_1\pm i\beta_1,\ldots,
    \alpha_m\pm i\beta_m,
    $$

    其中 $\beta_j\ne0$。若 $l_j$ 是 $\alpha_j+i\beta_j$ 对应的复特征向量，则

    $$
    \operatorname{Re}\left(l_je^{(\alpha_j+i\beta_j)t}\right),
    \qquad
    \operatorname{Im}\left(l_je^{(\alpha_j+i\beta_j)t}\right)
    $$

    给出一对线性无关的实解。

!!! example math-env numbered "例 3.3"
    求解

    $$
    X'=
    \begin{pmatrix}
    1&1\\
    -1&1
    \end{pmatrix}X.
    $$

!!! solution math-env unnumbered "解"
    特征方程为

    $$
    \det(A-\lambda E)
    =
    \begin{vmatrix}
    1-\lambda&1\\
    -1&1-\lambda
    \end{vmatrix}
    =(\lambda-1)^2+1=0.
    $$

    因此

    $$
    \lambda_1=1+i,\qquad \lambda_2=1-i.
    $$

    取 $l_1=(1,i)^T$，则

    $$
    \begin{aligned}
    l_1e^{(1+i)t}
    &=e^t(\cos t+i\sin t)
    \begin{pmatrix}
    1\\i
    \end{pmatrix}\\
    &=e^t
    \begin{pmatrix}
    \cos t\\-\sin t
    \end{pmatrix}
    +i e^t
    \begin{pmatrix}
    \sin t\\\cos t
    \end{pmatrix}.
    \end{aligned}
    $$

    于是

    $$
    \Phi(t)
    =e^t
    \begin{pmatrix}
    \cos t&\sin t\\
    -\sin t&\cos t
    \end{pmatrix},
    $$

    通解为

    $$
    X(t)=e^t
    \begin{pmatrix}
    \cos t&\sin t\\
    -\sin t&\cos t
    \end{pmatrix}
    C.
    $$

### 3.5 重特征值

设

$$
\det(A-\lambda E)
=(\lambda-\lambda_1)^{n_1}\cdots(\lambda-\lambda_s)^{n_s}.
$$

当某个特征值 $\lambda$ 有重根时，可能找不到足够多的线性无关特征向量。这时需要广义特征向量。

若

$$
(A-\lambda E)^m l=0,
$$

则

$$
X(t)=e^{\lambda t}
\sum_{k=0}^{m-1}
\frac{(A-\lambda E)^k l}{k!}t^k
$$

是 $X'=AX$ 的解。把 $m$ 重特征值对应的 $m$ 个线性无关广义特征向量都代进去，就能得到 $m$ 个线性无关解。

!!! example math-env numbered "例 3.4"
    设

    $$
    A=P
    \begin{pmatrix}
    2&1\\
    0&2
    \end{pmatrix}
    P^{-1},
    \qquad
    P=
    \begin{pmatrix}
    r_1&r_2
    \end{pmatrix}.
    $$

    求 $X'=AX$ 的基解矩阵。

!!! solution math-env unnumbered "解"
    有

    $$
    \begin{aligned}
    e^{At}P
    &=P
    \begin{pmatrix}
    e^{2t}&te^{2t}\\
    0&e^{2t}
    \end{pmatrix}\\
    &=
    \begin{pmatrix}
    r_1e^{2t}&(r_1t+r_2)e^{2t}
    \end{pmatrix}.
    \end{aligned}
    $$

    因此

    $$
    \Phi(t)=e^{At}
    =
    \begin{pmatrix}
    r_1e^{2t}&(r_1t+r_2)e^{2t}
    \end{pmatrix}
    P^{-1}.
    $$

    矩阵 $e^{At}P$ 的列已经是原方程两个线性无关的解，所以也可以直接把它当作没有右乘 $P^{-1}$ 的基解矩阵。

    把 $(r_1t+r_2)e^{2t}$ 代回方程，可得到

    $$
    (A-2E)r_1=0,
    \qquad
    (A-2E)r_2=r_1.
    $$

    令 $l$ 是满足

    $$
    (A-2E)^2l=0
    $$

    的任意向量，则

    $$
    X(t)=
    \left(l+(A-2E)lt\right)e^{2t}
    $$

    是一个解。取两个线性无关的 $l_1,l_2$，就得到两个线性无关解。

!!! theorem math-env numbered "定理 3.12"
    对任意基解矩阵 $\Phi(t)$，有

    $$
    e^{At}=\Phi(t)\Phi^{-1}(0).
    $$

这个结论说明，常系数系统的矩阵指数由任意一个基解矩阵完全确定。

!!! theorem math-env numbered "定理 3.13"
    若 $A$ 只有 $n$ 重特征值 $\lambda$，则

    $$
    e^{At}=e^{\lambda t}
    \sum_{k=0}^{n-1}
    \frac{(A-\lambda E)^k t^k}{k!}.
    $$

!!! example math-env numbered "例 3.5"
    求解

    $$
    \begin{cases}
    x'=y+z,\\
    y'=x+z,\\
    z'=x+y.
    \end{cases}
    $$

!!! solution math-env unnumbered "解"
    系数矩阵为

    $$
    A=
    \begin{pmatrix}
    0&1&1\\
    1&0&1\\
    1&1&0
    \end{pmatrix}.
    $$

    特征多项式为

    $$
    \det(A-\lambda E)
    =-(\lambda-2)(\lambda+1)^2.
    $$

    对 $\lambda_1=2$，特征向量可取

    $$
    r_1=(1,1,1)^T.
    $$

    对 $\lambda_2=-1$，有两个线性无关特征向量

    $$
    r_2=(1,-1,0)^T,
    \qquad
    r_3=(1,0,-1)^T.
    $$

    因此

    $$
    X(t)
    =c_1
    \begin{pmatrix}
    1\\1\\1
    \end{pmatrix}e^{2t}
    +c_2
    \begin{pmatrix}
    1\\-1\\0
    \end{pmatrix}e^{-t}
    +c_3
    \begin{pmatrix}
    1\\0\\-1
    \end{pmatrix}e^{-t}.
    $$

    还可以利用不变量求解。注意到

    $$
    (x+y+z)'=2(x+y+z),
    $$

    所以

    $$
    x+y+z=C_1e^{2t}.
    $$

    代回前两个方程：

    $$
    \begin{cases}
    x'=C_1e^{2t}-x,\\
    y'=C_1e^{2t}-y.
    \end{cases}
    $$

    解得

    $$
    \begin{cases}
    x(t)=e^{-t}\left(C_2+\dfrac{C_1}{3}e^{3t}\right),\\[6pt]
    y(t)=e^{-t}\left(C_3+\dfrac{C_1}{3}e^{3t}\right),
    \end{cases}
    $$

    再由 $z=C_1e^{2t}-x-y$ 得到 $z(t)$。

---

## 本章小结

线性方程组的存在唯一性由 Picard 迭代和 Gronwall 不等式保证。齐次方程的解空间是 $n$ 维的，Wronskian 用来判断一组解是否构成基。基解矩阵把非齐次方程化为

$$
X(t)=\Phi(t)C+\Phi(t)\int\Phi^{-1}(t)F(t)\,dt.
$$

常系数系统的核心工具是矩阵指数。特征值互不相同时直接由特征向量写出基解矩阵；复特征值取实部和虚部；重特征值则用广义特征向量和 Jordan 块处理。

---

## 相关笔记

- 数值代数的[特征值问题](../numalg/07-eigenvalue.md)讨论了矩阵特征值与特征向量的数值计算方法。
