---
title: 重积分
up: 12-multivariable-differentiation.md
tags:
  - 数学分析
  - 重积分
  - 微分形式
---

# 第13章：重积分

!!! note math-env unnumbered "记号约定"
    本章默认积分区域 $D \subset \mathbb{R}^2$ 或 $\Omega \subset \mathbb{R}^n$ 为零边界有界闭区域（边界由有限段光滑曲线或光滑曲面组成）。记 $mD$ 为 $D$ 的 Jordan 面积，$\Delta\sigma_i$ 或 $\Delta V_i$ 为划分中子区域的面积或体积，$\lambda = \max_i \operatorname{diam}\Delta\Omega_i$ 为划分的细度。

## 1. 有界闭区域上的重积分

### 1.1 Jordan 面积与零边界区域

对有界平面点集 $D \subset U = [a, b] \times [c, d]$，用平行于坐标轴的直线网划分 $U$：记完全含于 $D$ 内的小矩形面积和为 $mA$，与 $\overline{D}$ 相交非空的小矩形面积和为 $mB$。分别取上、下确界得内面积 $mD_* = \sup mA$ 与外面积 $mD^* = \inf mB$（满足 $mD_* \leqslant mD^*$）。

!!! theorem math-env numbered "定理 13.1.1（Jordan 可测面积的充要条件）"
    有界点集 $D \subset \mathbb{R}^2$ 可求面积（即 $mD_* = mD^* = mD$）当且仅当其边界 $\partial D$ 的面积为零（称为**零边界区域**）。光滑曲线段面积为零，故由分段光滑曲线围成的有界区域均是可求面积的。

注意连续曲线的面积未必为零（**Peano 曲线**可将 $[0, 1]$ 连续映满二维实心三角形，面积大于零）；Dirichlet 函数下方区域 $S = \{(x, y) \mid 0 \leqslant x \leqslant 1, 0 \leqslant y \leqslant D(x)\}$ 的边界为整个单位正方形，不可求面积。

### 1.2 重积分的定义与可积条件

!!! definition math-env numbered "定义 13.1.1（$n$ 重积分）"
    设 $\Omega \subset \mathbb{R}^n$ 为零边界闭区域，$f$ 在 $\Omega$ 上有界。将 $\Omega$ 划分为 $m$ 个零边界子区域 $\Delta\Omega_1, \dots, \Delta\Omega_m$，在每块任取介点 $\boldsymbol{x}_i \in \Delta\Omega_i$。若当划分细度 $\lambda \to 0$ 时，积分和 $\sum_{i=1}^m f(\boldsymbol{x}_i)\Delta V_i$ 趋于与划分及介点无关的极限 $I$，则称 $f$ 在 $\Omega$ 上可积，记作

    $$\int_\Omega f\,\mathrm{d}V = \lim_{\lambda \to 0} \sum_{i=1}^m f(\boldsymbol{x}_i)\Delta V_i.$$

与一元定积分平行，设 $M_i, m_i, \omega_i = M_i - m_i$ 为 $f$ 在 $\Delta\Omega_i$ 上的上下确界与振幅，则 $f$ 在 $\Omega$ 上可积当且仅当 $\lim_{\lambda \to 0} \sum_{i=1}^m \omega_i \Delta V_i = 0$。

!!! theorem math-env numbered "定理 13.1.2（连续函数可积性）"
    若 $f$ 在零边界闭区域 $\Omega$ 上连续（更一般地，有界且至多在有限条零面积曲线或零体积曲面上间断），则 $f$ 在 $\Omega$ 上可积。

---

## 2. 重积分的性质与计算

### 2.1 重积分的基本性质

在零边界闭区域 $\Omega$ 上，重积分与一元定积分具有完全平行的性质：

- **线性性**：$\int_\Omega (\alpha f + \beta g)\,\mathrm{d}V = \alpha\int_\Omega f\,\mathrm{d}V + \beta\int_\Omega g\,\mathrm{d}V$；
- **区域可加性**：若 $\Omega = \Omega_1 \cup \Omega_2$ 且 $\Omega_1^\circ \cap \Omega_2^\circ = \varnothing$，则 $\int_\Omega f\,\mathrm{d}V = \int_{\Omega_1} f\,\mathrm{d}V + \int_{\Omega_2} f\,\mathrm{d}V$；
- **体积解释**：$\int_\Omega 1\,\mathrm{d}V = V(\Omega)$；
- **保序性与估值**：$f \leqslant g \implies \int_\Omega f \leqslant \int_\Omega g$，$m V(\Omega) \leqslant \int_\Omega f\,\mathrm{d}V \leqslant M V(\Omega)$；
- **绝对可积与乘积可积**：$f, g$ 可积 $\implies |f|, fg$ 可积，且 $\left|\int_\Omega f\,\mathrm{d}V\right| \leqslant \int_\Omega |f|\,\mathrm{d}V$；
- **积分中值定理**：$f, g$ 可积且 $g$ 不变号，则 $\int_\Omega fg\,\mathrm{d}V = \mu \int_\Omega g\,\mathrm{d}V$（$\mu \in [m, M]$）；若 $f$ 连续，存在 $\boldsymbol{\xi} \in \Omega$ 使 $\int_\Omega fg\,\mathrm{d}V = f(\boldsymbol{\xi})\int_\Omega g\,\mathrm{d}V$。

### 2.2 化重积分为累次积分（Fubini 定理）

!!! theorem math-env numbered "定理 13.2.1（矩形区域上的累次积分定理）"
    设 $f(x, y)$ 在闭矩形 $D = [a, b] \times [c, d]$ 上可积。若对每个 $x \in [a, b]$，单变量积分 $h(x) = \int_c^d f(x, y)\,\mathrm{d}y$ 存在，则 $h(x)$ 在 $[a, b]$ 上可积，且

    $$\iint_D f(x, y)\,\mathrm{d}x\mathrm{d}y = \int_a^b \mathrm{d}x \int_c^d f(x, y)\,\mathrm{d}y.$$

    若 $f$ 在 $n$ 维闭矩形上连续，则 $n$ 重积分等于按**任意次序**排列的 $n$ 次累次积分。

对一般曲边区域，通过补零延拓至外接闭矩形，即得常用累次积分公式：

- **$X$-型区域** $D = \{(x, y) \mid a \leqslant x \leqslant b,\ y_1(x) \leqslant y \leqslant y_2(x)\}$：$\iint_D f\,\mathrm{d}x\mathrm{d}y = \int_a^b \mathrm{d}x \int_{y_1(x)}^{y_2(x)} f(x, y)\,\mathrm{d}y$；
- **$Y$-型区域** $D = \{(x, y) \mid c \leqslant y \leqslant d,\ x_1(y) \leqslant x \leqslant x_2(y)\}$：$\iint_D f\,\mathrm{d}x\mathrm{d}y = \int_c^d \mathrm{d}y \int_{x_1(y)}^{x_2(y)} f(x, y)\,\mathrm{d}x$；
- **三维投影法（先一后二）**：$\iiint_\Omega f\,\mathrm{d}x\mathrm{d}y\mathrm{d}z = \iint_{\Omega_{xy}} \mathrm{d}x\mathrm{d}y \int_{z_1(x,y)}^{z_2(x,y)} f(x, y, z)\,\mathrm{d}z$；
- **三维截面法（先二后一）**：$\iiint_\Omega f\,\mathrm{d}x\mathrm{d}y\mathrm{d}z = \int_e^f \mathrm{d}z \iint_{\Omega_z} f(x, y, z)\,\mathrm{d}x\mathrm{d}y$，其中 $\Omega_z$ 为平面 $z = \text{const}$ 截 $\Omega$ 所得截面。

---

## 3. 重积分的变量代换

!!! theorem math-env numbered "定理 13.3.1（$n$ 重积分变量代换公式）"
    设开集 $U \subset \mathbb{R}^n$ 上的 $C^1$ 一一映射 $T: \boldsymbol{y} = T(\boldsymbol{x})$ 满足 Jacobi 行列式 $\frac{\partial(y_1, \dots, y_n)}{\partial(x_1, \dots, x_n)} \ne 0$，$\Omega \subset U$ 为零边界闭区域，$f$ 在 $T(\Omega)$ 上连续，则

    $$\int_{T(\Omega)} f(y_1, \dots, y_n)\,\mathrm{d}y_1\cdots\mathrm{d}y_n = \int_\Omega f(T(\boldsymbol{x})) \left| \frac{\partial(y_1, \dots, y_n)}{\partial(x_1, \dots, x_n)} \right| \mathrm{d}x_1\cdots\mathrm{d}x_n.$$

*二维情形证明思路*：先对只改变一个坐标的**本原映射**（如 $T_x: x = u, y = y(u, v)$）用中值定理证明小矩形面积伸缩比 $mT(R) = |J(\tilde{u}, \tilde{v})|\,mR$，从而证明公式对本原映射成立；再由逆映射定理将任意非退化 $C^1$ 映射局部拆为两个本原映射之复合 $T = T_2 \circ T_1$，配合 Heine-Borel 有限覆盖与区域可加性即完成一般证明。

常用坐标系变换与 Jacobi 行列式汇总如下（边界零面积退化点如原点、极轴不影响积分值）：

| 坐标系 | 变换公式 | 参数范围 | 体积（面积）微元 |
| :--- | :--- | :--- | :--- |
| 平面极坐标 | $x = r\cos\theta,\ y = r\sin\theta$ | $r \geqslant 0,\ 0 \leqslant \theta \leqslant 2\pi$ | $r\,\mathrm{d}r\mathrm{d}\theta$ |
| 广义极坐标 | $x = ar\cos\theta,\ y = br\sin\theta$ | $r \geqslant 0,\ 0 \leqslant \theta \leqslant 2\pi$ | $abr\,\mathrm{d}r\mathrm{d}\theta$ |
| 空间柱面坐标 | $x = r\cos\theta,\ y = r\sin\theta,\ z = z$ | $r \geqslant 0,\ 0 \leqslant \theta \leqslant 2\pi$ | $r\,\mathrm{d}r\mathrm{d}\theta\mathrm{d}z$ |
| 空间球面坐标 | $x = r\sin\varphi\cos\theta,\ y = r\sin\varphi\sin\theta,\ z = r\cos\varphi$ | $r \geqslant 0,\ 0 \leqslant \varphi \leqslant \pi,\ 0 \leqslant \theta \leqslant 2\pi$ | $r^2\sin\varphi\,\mathrm{d}r\mathrm{d}\varphi\mathrm{d}\theta$ |
| $n$ 维球面坐标 | $x_1 = r\cos\varphi_1, \dots, x_n = r\sin\varphi_1\cdots\sin\varphi_{n-1}$ | $\varphi_1,\dots,\varphi_{n-2} \in [0,\pi],\ \varphi_{n-1} \in [0,2\pi]$ | $r^{n-1}\prod_{k=1}^{n-2}\sin^{n-1-k}\varphi_k\,\mathrm{d}r\mathrm{d}\boldsymbol{\varphi}$ |

---

## 4. 反常重积分

### 4.1 无界区域与无界函数的反常重积分

- **无界区域**：用零面积曲线 $\Gamma$ 割出有界子区域 $D_\Gamma$，记 $d(\Gamma) = \inf_{P \in \Gamma} |P|$。若当 $d(\Gamma) \to +\infty$ 时 $\iint_{D_\Gamma} f\,\mathrm{d}x\mathrm{d}y$ 对**任意**穷竭方式均趋于同一极限，则称反常二重积分 $\iint_D f\,\mathrm{d}x\mathrm{d}y$ 收敛。
- **无界函数（奇点 $P_0$）**：用包含 $P_0$ 的零面积闭曲线 $\gamma$ 挖去小区域 $\sigma$，记 $\rho(\gamma) = \sup_{P \in \gamma} |P - P_0|$。若当 $\rho(\gamma) \to 0$ 时 $\iint_{D \setminus \sigma} f\,\mathrm{d}x\mathrm{d}y$ 对**任意**挖洞方式均趋于同一极限，则称反常二重积分收敛。

与一元反常积分存在「条件收敛」不同，**高维反常重积分的可积性与绝对可积性完全等价**：

!!! theorem math-env numbered "定理 13.4.1（反常重积分的绝对收敛等价性与 $p$-判别法）"
    1. **可积 $\iff$ 绝对可积**（定理 13.4.2）：$f$ 在无界区域 $D$（或含奇点的区域 $D$）上反常可积当且仅当 $|f|$ 在 $D$ 上反常可积。对非负函数，只需检验**任意一列**递增穷竭子区域 $D_n \uparrow D$ 的积分极限存在即可。
    2. **基准 $p$-判别法**（$\mathbb{R}^n$ 情形，记 $r = \|\boldsymbol{x}\|$）：
        - 无界区域 $r \geqslant a > 0$ 上：$\int \frac{\mathrm{d}V}{r^p}$ 收敛 $\iff p > n$；
        - 含原点奇点区域 $0 < r \leqslant a$ 上：$\int \frac{\mathrm{d}V}{r^p}$ 收敛 $\iff p < n$。
    3. **计算法则**：当累次积分与绝对值累次积分均存在时，反常重积分等于累次积分；变量代换公式对反常重积分同样成立（一端收敛推出另一端收敛且值相等）。

!!! example math-env numbered "例 13.4.1（Poisson 积分）"
    利用极坐标计算 $\iint_{\mathbb{R}^2} \mathrm{e}^{-(x^2 + y^2)}\,\mathrm{d}x\mathrm{d}y = \int_0^{2\pi}\mathrm{d}\theta \int_0^{+\infty} r\mathrm{e}^{-r^2}\,\mathrm{d}r = \pi$。另一方面按直角坐标化为累次积分得 $\left(\int_{-\infty}^{+\infty}\mathrm{e}^{-x^2}\,\mathrm{d}x\right)^2 = \pi$，故得 **Poisson 积分**：

    $$\int_0^{+\infty} \mathrm{e}^{-x^2}\,\mathrm{d}x = \frac{\sqrt{\pi}}{2}.$$

---

## 5. 微分形式

为使重积分变量代换中的 Jacobi 行列式自然保留定向信息（去除绝对值符号），引入**微分形式**与**外积**代数结构。

### 5.1 $k$-形式空间与外积运算

设 $U \subset \mathbb{R}^n$ 为区域。以 $C^1(U)$ 为系数环：

- **$0$-形式** $\Lambda^0$：即 $C^1(U)$ 上的函数；
- **$1$-形式** $\Lambda^1$：以 $\{\mathrm{d}x_1, \dots, \mathrm{d}x_n\}$ 为基的线性组合 $\sum_{i=1}^n a_i(\boldsymbol{x})\,\mathrm{d}x_i$；
- **$k$-形式** $\Lambda^k$（$1 \leqslant k \leqslant n$）：以严格递增指标组 $\mathrm{d}x_{i_1} \wedge \dots \wedge \mathrm{d}x_{i_k}$（$1 \leqslant i_1 < \dots < i_k \leqslant n$，共 $\binom{n}{k}$ 个）为基的线性组合。当 $k > n$ 时 $\Lambda^k = \{0\}$。

!!! definition math-env numbered "定义 13.5.1（微分形式的外积）"
    对基本元规定反称性 $\mathrm{d}x_i \wedge \mathrm{d}x_j = -\mathrm{d}x_j \wedge \mathrm{d}x_i$（从而 $\mathrm{d}x_i \wedge \mathrm{d}x_i = 0$），按双线性与结合律延拓至整个外代数 $\Lambda = \bigoplus_{k=0}^n \Lambda^k$，即得**外积**（wedge product）$\omega \wedge \eta$。

!!! theorem math-env numbered "定理 13.5.1（外积的基本性质与坐标变换公式）"
    设 $\omega \in \Lambda^p, \eta \in \Lambda^q$：

    1. **分次反交换律**：$\omega \wedge \eta = (-1)^{pq} \eta \wedge \omega$。特别地，当 $p$ 为奇数时 $\omega \wedge \omega = 0$（当 $p$ 为偶数时未必为零，例如在 $\mathbb{R}^4$ 中 $(\mathrm{d}x_1 \wedge \mathrm{d}x_2 + \mathrm{d}x_3 \wedge \mathrm{d}x_4)^2 = 2\,\mathrm{d}x_1 \wedge \mathrm{d}x_2 \wedge \mathrm{d}x_3 \wedge \mathrm{d}x_4$）。
    2. **维数截断**：当 $p + q > n$ 时 $\omega \wedge \eta = 0$。
    3. **坐标变换与 Jacobi 行列式**：若 $\boldsymbol{y} = T(\boldsymbol{x})$ 为 $C^1$ 坐标变换，将 $\mathrm{d}y_i = \sum_{k=1}^n \frac{\partial y_i}{\partial x_k}\,\mathrm{d}x_k$ 代入外积并展开，自动得到

        $$\mathrm{d}y_1 \wedge \mathrm{d}y_2 \wedge \dots \wedge \mathrm{d}y_n = \frac{\partial(y_1, \dots, y_n)}{\partial(x_1, \dots, x_n)}\,\mathrm{d}x_1 \wedge \mathrm{d}x_2 \wedge \dots \wedge \mathrm{d}x_n.$$

---

## 相关笔记

- 概率论的[随机变量与分布函数](../prob/02-random-variables-and-distributions.md)计算多维随机向量联合分布与函数变换密度时直接用到重积分的 Jacobi 变量代换。

---

## 参考资料

1. 陈纪修、於崇华、金路：《数学分析》（第三版，下册），高等教育出版社，第十三章「重积分」。
