---
title: 二次曲面
up: 08-eigenvalues-and-eigenvectors.md
tags:
  - 高等代数
  - 解析几何
  - 二次曲面
---

# 第9章：二次曲面

> 继[第5章](05-lines-and-planes-in-space.md)研究空间平面与直线之后，本章讨论空间中常见的二次曲面。前半部分从几何特征出发，建立柱面、锥面与旋转面的方程；后半部分从标准方程出发，用平面截线法分析椭球面、双曲面与抛物面的几何形状，并进一步揭示单叶双曲面与双曲抛物面的直纹性。

!!! note math-env unnumbered "记号约定"
    若无特别说明，本章均在空间直角坐标系 $Oxyz$ 下讨论（仅涉及结合与平行关系、不涉及距离或夹角时，相应结论在仿射坐标系下同样成立）：

    - 空间曲面的向量式参数方程记为 $\mathbf{X}(u, v)$，空间曲线的向量式参数方程记为 $\mathbf{r}(u) = (f(u), g(u), h(u))$。
    - 柱面的母线方向向量或直线的方向向量记为 $\mathbf{v} = (l, m, n)$，平面的法向量记为 $\mathbf{n}$。
    - 本章标准方程中的参数 $a, b, c$ 均默认取正常数。

---

## 1. 柱面、锥面和旋转面

柱面、锥面与旋转面都具有鲜明的几何生成方式。建立它们方程的基本思路是：先写出母线（或纬圆）随参数变化的几何关系，再将辅助点的坐标及参数消去，即可得到曲面的代数方程。

### 1.1 柱面

!!! definition math-env numbered "定义 9.1（柱面）"
    由平行于定方向且与一条定曲线相交的一族平行直线所构成的曲面称为**柱面（cylinder）**。其中，定曲线称为柱面的**准线（directrix）**，平行直线族中的每条直线称为柱面的**直母线（straight-line generator）**，定方向称为**直母线方向**或**柱面方向**。

平面可看作特殊的柱面。除平面外，柱面的准线一般不唯一，但柱面方向是唯一的。柱面由其准线和柱面方向唯一确定，既可以看作准线沿柱面方向平行移动的轨迹，也可以看作直母线沿准线平行移动的轨迹。

#### 柱面方程的建立

1. **向量式参数方程**：设准线 $C$ 的向量式参数方程为 $\mathbf{r}(u) = (f(u), g(u), h(u))$（$u \in [a, b]$），柱面方向为 $\mathbf{v} = (l, m, n)$，则柱面的向量式参数方程为

    $$
    \mathbf{X}(u, v) = \mathbf{r}(u) + v\mathbf{v} \qquad (u \in [a, b],\ -\infty < v < +\infty).
    $$

2. **一般方程（消参法）**：设准线 $C$ 的一般方程为

    $$
    \begin{cases}
    F(x, y, z) = 0, \\
    G(x, y, z) = 0,
    \end{cases}
    $$

    柱面方向为 $\mathbf{v} = (l, m, n)$。任取柱面上一点 $M(x, y, z)$，设过 $M$ 的直母线与准线 $C$ 交于点 $P(x_1, y_1, z_1)$，则有

    $$
    \frac{x - x_1}{l} = \frac{y - y_1}{m} = \frac{z - z_1}{n}
    $$

    以及

    $$
    \begin{cases}
    F(x_1, y_1, z_1) = 0, \\
    G(x_1, y_1, z_1) = 0.
    \end{cases}
    $$

    将直母线方程改写为参数形式 $x_1 = x - lt$、$y_1 = y - mt$、$z_1 = z - nt$，联立上述方程消去 $x_1, y_1, z_1, t$，即得柱面的一般方程。

#### 常见特例

- **母线平行于坐标轴的柱面**：以 $xOy$ 平面上的曲线 $C: \begin{cases} F(x, y) = 0, \\ z = 0 \end{cases}$ 为准线、$z$ 轴方向为母线方向的柱面方程为 $F(x, y) = 0$。同理，$G(x, z) = 0$ 与 $H(y, z) = 0$ 分别表示母线平行于 $y$ 轴、$x$ 轴的柱面。常见的二次柱面包括：
    - **椭圆柱面（elliptic cylinder）**：$\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$（母线平行于 $z$ 轴）；
    - **双曲柱面（hyperbolic cylinder）**：$\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1$（母线平行于 $z$ 轴）；
    - **抛物柱面（parabolic cylinder）**：$x^2 = 2pz$（母线平行于 $y$ 轴）。
- **圆柱面（circular cylinder）**：当准线为某平面 $\pi$ 上的圆，且母线方向为 $\pi$ 的法向量 $\mathbf{n}$ 时，所得柱面为圆柱面。该圆的半径称为圆柱面的半径，过圆心且方向为 $\mathbf{n}$ 的直线称为圆柱面的轴。圆柱面等价于空间中到轴的距离等于定长（半径）的点的轨迹。

!!! example math-env numbered "例 9.1（由准线和方向求一般柱面方程）"
    设柱面的准线方程为

    $$
    C: \begin{cases}
    x^2 + y^2 + z^2 = 1, \\
    x + y + z = 0,
    \end{cases}
    $$

    柱面方向为 $\mathbf{v} = (1, 1, 1)$，求该柱面的方程。

    *解*：设 $M(x, y, z)$ 为柱面上任一点，过 $M$ 的直母线与准线 $C$ 交于点 $P(x_1, y_1, z_1)$，则

    $$
    \frac{x - x_1}{1} = \frac{y - y_1}{1} = \frac{z - z_1}{1} = t,
    $$

    即 $x_1 = x - t$，$y_1 = y - t$，$z_1 = z - t$。因为 $P \in C$，所以

    $$
    \begin{cases}
    (x - t)^2 + (y - t)^2 + (z - t)^2 = 1, \\
    (x - t) + (y - t) + (z - t) = 0.
    \end{cases}
    $$

    由第二式解得 $t = \dfrac{x + y + z}{3}$，代入第一式展开化简：

    $$
    x^2 + y^2 + z^2 - 2t(x + y + z) + 3t^2 = x^2 + y^2 + z^2 - \frac{(x + y + z)^2}{3} = 1.
    $$

    两边同乘 $3$ 并整理，得柱面方程为

    $$
    2(x^2 + y^2 + z^2 - xy - yz - xz) = 3.
    $$

!!! example math-env numbered "例 9.2（圆柱面方程的两种求法）"
    设圆柱面过点 $P(2, 0, 1)$，轴为 $\dfrac{x - 1}{1} = \dfrac{y}{1} = \dfrac{z + 1}{-1}$，求该圆柱面的方程。

    *解*：圆柱面的轴过点 $Q(1, 0, -1)$，方向向量为 $\mathbf{v} = (1, 1, -1)$。

    - **方法一（准线消参法）**：因 $|\overrightarrow{QP}| = \sqrt{(2 - 1)^2 + 0^2 + (1 + 1)^2} = \sqrt{5}$，可取以 $Q$ 为球心、$\sqrt{5}$ 为半径的球面与过 $P$ 且垂直于轴的平面的交线作为准线：

        $$
        \begin{cases}
        (x - 1)^2 + y^2 + (z + 1)^2 = 5, \\
        (x - 2) + y - (z - 1) = 0.
        \end{cases}
        $$

        按例 9.1 的消参步骤，即可求得圆柱面方程。

    - **方法二（距离轨迹法）**：由[第5章](05-lines-and-planes-in-space.md)点到直线的距离公式，圆柱面半径为点 $P$ 到轴的距离：

        $$
        d = \frac{|\overrightarrow{QP} \times \mathbf{v}|}{|\mathbf{v}|} = \frac{|(1, 0, 2) \times (1, 1, -1)|}{\sqrt{1^2 + 1^2 + (-1)^2}} = \frac{|(-2, 3, 1)|}{\sqrt{3}} = \frac{\sqrt{42}}{3}.
        $$

        对圆柱面上任一点 $M(x, y, z)$，$\overrightarrow{QM} = (x - 1, y, z + 1)$，由 $\dfrac{|\overrightarrow{QM} \times \mathbf{v}|}{|\mathbf{v}|} = \dfrac{\sqrt{42}}{3}$ 得

        $$
        (y + z + 1)^2 + (x + z)^2 + (1 - x + y)^2 = 14.
        $$

        展开并两边同除以 $2$，得圆柱面方程为

        $$
        x^2 + y^2 + z^2 - xy + xz + yz - x + 2y + z = 6.
        $$

---

### 1.2 锥面

!!! definition math-env numbered "定义 9.2（锥面）"
    过一定点 $M_0$ 且与一条不过 $M_0$ 的定曲线相交的一族直线所构成的曲面称为**锥面（cone）**。其中，这族直线中的每条直线称为锥面的**母线**，定曲线称为锥面的**准线**，定点 $M_0$ 称为锥面的**顶点**（简称**锥顶**）。

平面是特殊的锥面，其上任意一点都可作为锥顶。除平面外，锥面的准线不唯一，但锥顶唯一确定。锥面由其准线和锥顶唯一确定。

#### 锥面方程的建立

1. **向量式参数方程**：设准线 $C$ 的向量式参数方程为 $\mathbf{r}(u) = (f(u), g(u), h(u))$（$u \in [a, b]$），锥顶 $M_0(x_0, y_0, z_0)$ 的向径为 $\mathbf{r}_0 = (x_0, y_0, z_0)$，则锥面的向量式参数方程为

    $$
    \mathbf{X}(u, v) = \mathbf{r}_0 + v\big(\mathbf{r}(u) - \mathbf{r}_0\big) \qquad (u \in [a, b],\ -\infty < v < +\infty).
    $$

2. **一般方程（消参法）**：设准线 $C$ 的一般方程为

    $$
    \begin{cases}
    F(x, y, z) = 0, \\
    G(x, y, z) = 0,
    \end{cases}
    $$

    锥顶为 $M_0(x_0, y_0, z_0)$。设 $M(x, y, z)$ 为锥面上任一点，过 $M$ 的直母线 $M_0 M$ 与准线 $C$ 交于点 $P(x_1, y_1, z_1)$，则有

    $$
    \begin{cases}
    x = x_0 + t(x_1 - x_0), \\
    y = y_0 + t(y_1 - y_0), \\
    z = z_0 + t(z_1 - z_0),
    \end{cases}
    \qquad
    \begin{cases}
    F(x_1, y_1, z_1) = 0, \\
    G(x_1, y_1, z_1) = 0.
    \end{cases}
    $$

    联立以上两组方程，消去参数 $x_1, y_1, z_1, t$，即得锥面的一般方程。

当准线为平面 $\pi$ 上的圆，且锥顶与圆心的连线垂直于 $\pi$ 时，所得锥面称为**圆锥面（circular cone）**。锥顶与圆心的连线称为圆锥面的**轴**，轴与母线的夹角称为**半顶角**。圆锥面由顶点、轴和半顶角唯一确定。

!!! example math-env numbered "例 9.3（圆锥面方程）"
    求顶点为 $M_0(1, 0, 0)$，轴垂直于平面 $x + y - z + 1 = 0$，半顶角为 $\dfrac{\pi}{6}$ 的圆锥面方程。

    *解*：设 $M(x, y, z)$ 为圆锥面上任一点，则直母线方向向量为 $\mathbf{v} = \overrightarrow{M_0 M} = (x - 1, y, z)$，轴的方向向量为 $\mathbf{n} = (1, 1, -1)$。依题意有

    $$
    \frac{|\mathbf{v} \cdot \mathbf{n}|}{|\mathbf{v}||\mathbf{n}|} = \cos\frac{\pi}{6} = \frac{\sqrt{3}}{2},
    $$

    即

    $$
    \frac{|(x - 1) + y - z|}{\sqrt{(x - 1)^2 + y^2 + z^2} \cdot \sqrt{3}} = \frac{\sqrt{3}}{2}.
    $$

    两边平方并化简，得圆锥面方程为

    $$
    5x^2 + 5y^2 + 5z^2 - 8xy + 8xz + 8yz - 10x + 8y - 8z + 5 = 0.
    $$

!!! example math-env numbered "例 9.4（顶点在原点的锥面与二次锥面）"
    求以原点为锥顶、准线为 $\begin{cases} f(x, y) = 0, \\ z = h \end{cases}$（$h \neq 0$）的锥面方程。

    *解*：设 $M(x, y, z)$ 为锥面上任一点，直母线 $OM$ 与准线交于 $P(x_1, y_1, z_1)$，则 $x = x_1 t$，$y = y_1 t$，$z = z_1 t = ht$，且 $f(x_1, y_1) = 0$。当 $z \neq 0$ 时，$t = \dfrac{z}{h}$，从而 $x_1 = \dfrac{hx}{z}$，$y_1 = \dfrac{hy}{z}$，消去参数得

    $$
    f\left(\frac{hx}{z}, \frac{hy}{z}\right) = 0.
    $$

    特别地，当 $f(x, y)$ 是二元二次多项式时，两边同乘 $z^2$ 即可化为关于 $x, y, z$ 的二次齐次方程，此时所得锥面称为**二次锥面（quadric cone）**。例如，以平面 $z = c$ 上的椭圆 $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$ 为准线、原点为顶点的二次锥面方程为

    $$
    \frac{x^2}{a^2} + \frac{y^2}{b^2} - \frac{z^2}{c^2} = 0.
    $$

#### 齐次方程与锥面的对应

!!! definition math-env numbered "定义 9.3（齐次函数与齐次方程）"
    设 $n$ 为实数，若函数 $F(x, y, z)$ 满足

    $$
    F(tx, ty, tz) = t^n F(x, y, z),
    $$

    则称 $F(x, y, z)$ 为关于 $x, y, z$ 的 **$n$ 次齐次函数（homogeneous function of degree $n$）**，称 $F(x, y, z) = 0$ 为关于 $x, y, z$ 的 **$n$ 次齐次方程**。

!!! theorem math-env numbered "定理 9.1（齐次方程表示锥面）"
    关于 $x, y, z$ 的 $n$ 次齐次方程 $F(x, y, z) = 0$ 表示以坐标原点为顶点的锥面。

*证明*：取 $t = 0$（当 $n > 0$ 时）或由齐次性直接可知原点 $O(0, 0, 0)$ 在曲面上。设 $P(x_1, y_1, z_1)$ 为曲面上异于原点的任一点，则 $F(x_1, y_1, z_1) = 0$。对直线 $OP$ 上任意一点 $(tx_1, ty_1, tz_1)$，有

$$
F(tx_1, ty_1, tz_1) = t^n F(x_1, y_1, z_1) = 0,
$$

故整条直线 $OP$ 都在曲面上。因此该曲面由过原点的直线族构成，是以原点为顶点的锥面。$\square$

利用坐标轴的平移，立刻得到一般顶点的情形：

!!! corollary math-env numbered "推论 9.1"
    关于 $x - x_0, y - y_0, z - z_0$ 的齐次方程表示顶点在 $(x_0, y_0, z_0)$ 的锥面。

---

### 1.3 旋转面

!!! definition math-env numbered "定义 9.4（旋转面）"
    一条曲线 $C$ 绕一条定直线 $l$ 旋转所产生的曲面称为**旋转面（surface of revolution）**。其中，曲线 $C$ 称为旋转面的**母线**，定直线 $l$ 称为**旋转轴**（简称**轴**）。

过旋转面上任一点作垂直于旋转轴的平面，它与旋转面的交线是一个圆，称为**纬圆（parallel circle）**或**纬线**；过旋转轴且以旋转轴为界的半平面与旋转面的交线称为**经线（meridian）**。圆柱面、圆锥面、平面与球面都是常见的旋转面。

#### 一般旋转面方程的建立

设旋转面的母线为

$$
C: \begin{cases}
F(x, y, z) = 0, \\
G(x, y, z) = 0,
\end{cases}
$$

旋转轴 $l$ 的方程为

$$
\frac{x - x_0}{l} = \frac{y - y_0}{m} = \frac{z - z_0}{n}.
$$

设 $M(x, y, z)$ 为旋转面上任一点，过 $M$ 的纬圆与母线 $C$ 交于点 $P(x_1, y_1, z_1)$。该纬圆可以看作两张曲面的交线：一是过 $P$ 且垂直于轴 $l$ 的平面，二是以轴上定点 $Q(x_0, y_0, z_0)$ 为球心、$|QP|$ 为半径的球面。于是点 $M$ 满足

$$
\begin{cases}
l(x - x_1) + m(y - y_1) + n(z - z_1) = 0, \\
(x - x_0)^2 + (y - y_0)^2 + (z - z_0)^2 = (x_1 - x_0)^2 + (y_1 - y_0)^2 + (z_1 - z_0)^2,
\end{cases}
$$

且 $P$ 在母线 $C$ 上，满足

$$
\begin{cases}
F(x_1, y_1, z_1) = 0, \\
G(x_1, y_1, z_1) = 0.
\end{cases}
$$

从以上两组方程中消去 $x_1, y_1, z_1$，即得旋转面的方程。

!!! example math-env numbered "例 9.5（直线绕一般直线旋转的旋转面）"
    求直线 $l_1: \dfrac{x}{3} = \dfrac{y}{3} = \dfrac{z + 1}{1}$ 绕直线 $l_2: \dfrac{x}{2} = \dfrac{y}{1} = \dfrac{z}{-2}$ 旋转所得的旋转面方程。

    *解*：设 $M(x, y, z)$ 为旋转面上任一点，过 $M$ 的纬圆与 $l_1$ 交于点 $P(x_1, y_1, z_1)$。取轴 $l_2$ 上一点 $Q(0, 0, 0)$，轴的方向向量为 $(2, 1, -2)$，则过 $P$ 的纬圆方程为

    $$
    \begin{cases}
    2(x - x_1) + (y - y_1) - 2(z - z_1) = 0, \\
    x^2 + y^2 + z^2 = x_1^2 + y_1^2 + z_1^2.
    \end{cases}
    $$

    又 $P \in l_1$，令 $x_1 = 3t$，$y_1 = 3t$，$z_1 = t - 1$，代入纬圆第一式得

    $$
    2(3t) + 3t - 2(t - 1) = 2x + y - 2z \implies 7t = -(2z - 2x - y + 2).
    $$

    再将 $x_1, y_1, z_1$ 代入纬圆第二式，得

    $$
    x^2 + y^2 + z^2 = 9t^2 + 9t^2 + (t - 1)^2 = 18t^2 + (t - 1)^2.
    $$

    两边同乘 $49$ 并代入 $7t$ 的表达式，得所求旋转面方程为

    $$
    49(x^2 + y^2 + z^2) = (2z - 2x - y + 9)^2 + 18(2z - 2x - y + 2)^2.
    $$

#### 绕坐标轴旋转的参数方程与简便规律

当旋转轴取为坐标轴时，方程形式大为简化。设母线为 $C: \mathbf{r}(u) = (f(u), g(u), h(u))$（$a \leqslant u \leqslant b$），绕 $z$ 轴旋转时，点 $P(f(u), g(u), h(u))$ 扫出的纬圆半径为 $\sqrt{f^2(u) + g^2(u)}$，故旋转面的参数方程为

$$
\mathbf{X}(u, \theta) = \left(\sqrt{f^2(u) + g^2(u)}\cos\theta,\ \sqrt{f^2(u) + g^2(u)}\sin\theta,\ h(u)\right)
$$

其中 $a \leqslant u \leqslant b$，$0 \leqslant \theta \leqslant 2\pi$。同理，绕 $x$ 轴、$y$ 轴旋转所得旋转面的参数方程分别为

$$
\mathbf{X}(u, \theta) = \left(f(u),\ \sqrt{g^2(u) + h^2(u)}\cos\theta,\ \sqrt{g^2(u) + h^2(u)}\sin\theta\right),
$$

$$
\mathbf{X}(u, \theta) = \left(\sqrt{f^2(u) + h^2(u)}\cos\theta,\ g(u),\ \sqrt{f^2(u) + h^2(u)}\sin\theta\right).
$$

!!! remark math-env unnumbered "坐标面曲线绕坐标轴旋转的简便规律"
    若母线是 $xOz$ 平面上的曲线 $C: \begin{cases} f(x, z) = 0, \\ y = 0 \end{cases}$，则：

    - 绕 $z$ 轴旋转所得旋转面方程为 $f\big(\pm\sqrt{x^2 + y^2}, z\big) = 0$（保留 $z$，将 $x$ 替换为 $\pm\sqrt{x^2 + y^2}$）；
    - 绕 $x$ 轴旋转所得旋转面方程为 $f\big(x, \pm\sqrt{y^2 + z^2}\big) = 0$（保留 $x$，将 $z$ 替换为 $\pm\sqrt{y^2 + z^2}$）。

    其他坐标面上的曲线绕所在平面内坐标轴旋转时，规律完全类似。

!!! example math-env numbered "例 9.6（圆环面）"
    求 $yOz$ 平面上的圆 $\begin{cases} (y - b)^2 + z^2 = a^2, \\ x = 0 \end{cases}$（$b > a > 0$）绕 $z$ 轴旋转而成的**圆环面（torus）**的参数方程与一般方程。

    *解*：圆的参数方程为 $x = 0$，$y = b + a\cos u$，$z = a\sin u$（$0 \leqslant u \leqslant 2\pi$）。因 $b > a > 0$，恒有 $b + a\cos u > 0$，故圆环面的参数方程为

    $$
    \begin{cases}
    x = (b + a\cos u)\cos\theta, \\
    y = (b + a\cos u)\sin\theta, \\
    z = a\sin u,
    \end{cases}
    \qquad (0 \leqslant u \leqslant 2\pi,\ 0 \leqslant \theta \leqslant 2\pi).
    $$

    按坐标面曲线绕 $z$ 轴旋转的规律，将 $y$ 换为 $\pm\sqrt{x^2 + y^2}$（此处圆在 $y > 0$ 一侧，取正号等价地将 $\sqrt{x^2 + y^2}$ 代入并平方整理），得一般方程为

    $$
    \left(\sqrt{x^2 + y^2} - b\right)^2 + z^2 = a^2,
    $$

    去根号整理即得四次曲面方程 $(x^2 + y^2 + z^2 + b^2 - a^2)^2 = 4b^2(x^2 + y^2)$。

利用上述规律，将平面二次曲线绕对称轴旋转，可直接得到四类常见的旋转二次曲面：

| 旋转曲面名称 | 母线（在 $yOz$ 面上） | 旋转轴 | 旋转面方程 |
|---|---|---|---|
| 旋转椭球面 | 椭圆 $\dfrac{y^2}{b^2} + \dfrac{z^2}{c^2} = 1$ | $z$ 轴 | $\dfrac{x^2 + y^2}{b^2} + \dfrac{z^2}{c^2} = 1$ |
| 旋转单叶双曲面 | 双曲线 $\dfrac{y^2}{b^2} - \dfrac{z^2}{c^2} = 1$ | 虚轴（$z$ 轴） | $\dfrac{x^2 + y^2}{b^2} - \dfrac{z^2}{c^2} = 1$ |
| 旋转双叶双曲面 | 双曲线 $\dfrac{y^2}{b^2} - \dfrac{z^2}{c^2} = 1$ | 实轴（$y$ 轴） | $\dfrac{y^2}{b^2} - \dfrac{x^2 + z^2}{c^2} = 1$ |
| 旋转抛物面 | 抛物线 $y^2 = 2pz$（$p > 0$） | 对称轴（$z$ 轴） | $x^2 + y^2 = 2pz$ |

---

## 2. 其他二次曲面

本节从五类标准二次曲面的方程出发，运用**平面截线法（method of parallel sections）**，通过考察曲面的范围、对称性、与坐标轴的交点以及与平行于坐标面的平面的交线，来确定曲面的空间形状。

### 2.1 椭球面

在空间直角坐标系下，由方程

$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} + \frac{z^2}{c^2} = 1 \qquad (a, b, c > 0)
$$

所确定的曲面称为**椭球面（ellipsoid）**。当 $a, b, c$ 中有两个相等时，曲面为旋转椭球面；当 $a = b = c$ 时，曲面为球面。

几何特征如下：

1. **范围**：由方程可知 $|x| \leqslant a$、$|y| \leqslant b$、$|z| \leqslant c$，故椭球面是有界曲面，完全包含在六个平面 $x = \pm a$、$y = \pm b$、$z = \pm c$ 围成的长方体内部。
2. **对称性**：将 $x, y, z$ 分别换成 $-x, -y, -z$ 时方程不变，故椭球面关于三个坐标面、三条坐标轴及原点均对称，原点称为椭球面的**中心**。
3. **顶点与半轴**：曲面与三条坐标轴的交点 $(\pm a, 0, 0)$、$(0, \pm b, 0)$、$(0, 0, \pm c)$ 称为椭球面的**顶点**。若 $a > b > c$，则 $a, b, c$ 依次称为长半轴、中半轴、短半轴。
4. **平行截线**：用平面 $z = h$ 截椭球面，截线方程为

    $$
    \begin{cases}
    \dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1 - \dfrac{h^2}{c^2}, \\
    z = h.
    \end{cases}
    $$

    - 当 $|h| < c$ 时，截线为椭圆，两半轴分别为 $a\sqrt{1 - \dfrac{h^2}{c^2}}$ 与 $b\sqrt{1 - \dfrac{h^2}{c^2}}$，随 $|h|$ 增大而逐渐缩小；
    - 当 $|h| = c$ 时，截线退化为顶点 $(0, 0, \pm c)$；
    - 当 $|h| > c$ 时，平面与曲面无交点。

    用平面 $x = h$ 或 $y = h$ 截椭球面时，所得截线同样是一族大小渐变的椭圆。

---

### 2.2 双曲面

#### 1. 单叶双曲面

由方程

$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} - \frac{z^2}{c^2} = 1 \qquad (a, b, c > 0)
$$

所确定的曲面称为**单叶双曲面（hyperboloid of one sheet）**。

1. **对称性与交点**：曲面关于三个坐标面、三条坐标轴及原点均对称。它与 $x$ 轴、$y$ 轴分别交于 $(\pm a, 0, 0)$、$(0, \pm b, 0)$，与 $z$ 轴不相交。
2. **平行于 $xOy$ 面的截线**：用平面 $z = h$ 去截，截线方程为

    $$
    \begin{cases}
    \dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1 + \dfrac{h^2}{c^2}, \\
    z = h.
    \end{cases}
    $$

    对任意实数 $h$，截线均为椭圆，两半轴为 $a\sqrt{1 + \dfrac{h^2}{c^2}}$ 与 $b\sqrt{1 + \dfrac{h^2}{c^2}}$，随 $|h|$ 的增大而增大。当 $h = 0$ 时，截线最小，称为单叶双曲面的**腰椭圆（gorge ellipse）**。
3. **平行于 $xOz$ 面的截线**：用平面 $y = h$ 去截，截线方程为

    $$
    \begin{cases}
    \dfrac{x^2}{a^2} - \dfrac{z^2}{c^2} = 1 - \dfrac{h^2}{b^2}, \\
    y = h.
    \end{cases}
    $$

    - 当 $|h| < b$ 时，截线是实轴平行于 $x$ 轴、虚轴平行于 $z$ 轴的双曲线，顶点 $\left(\pm a\sqrt{1 - \dfrac{h^2}{b^2}}, h, 0\right)$ 落在腰椭圆上；
    - 当 $|h| = b$ 时，截线退化为两条相交直线：

        $$
        \begin{cases}
        \dfrac{x}{a} - \dfrac{z}{c} = 0, \\
        y = \pm b
        \end{cases}
        \qquad\text{与}\qquad
        \begin{cases}
        \dfrac{x}{a} + \dfrac{z}{c} = 0, \\
        y = \pm b;
        \end{cases}
        $$

    - 当 $|h| > b$ 时，截线是实轴平行于 $z$ 轴、虚轴平行于 $x$ 轴的双曲线，顶点 $\left(0, h, \pm c\sqrt{\dfrac{h^2}{b^2} - 1}\right)$ 落在 $yOz$ 面的双曲线 $\dfrac{y^2}{b^2} - \dfrac{z^2}{c^2} = 1$ 上。

    平面 $x = h$ 与单叶双曲面的截线情况完全类似。

#### 2. 双叶双曲面

由方程

$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} - \frac{z^2}{c^2} = -1 \qquad (a, b, c > 0)
$$

所确定的曲面称为**双叶双曲面（hyperboloid of two sheets）**。

1. **对称性与交点**：曲面关于三个坐标面、三条坐标轴及原点均对称。它与 $z$ 轴交于 $(0, 0, \pm c)$，与 $x$ 轴、$y$ 轴均无交点。
2. **平行截线**：用平面 $z = h$ 去截，截线方程为

    $$
    \begin{cases}
    \dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = \dfrac{h^2}{c^2} - 1, \\
    z = h.
    \end{cases}
    $$

    - 当 $|h| < c$ 时，平面与曲面无交线（曲面分成 $z \geqslant c$ 与 $z \leqslant -c$ 上下两叶）；
    - 当 $|h| = c$ 时，截线退化为顶点 $(0, 0, \pm c)$；
    - 当 $|h| > c$ 时，截线为椭圆，两半轴为 $a\sqrt{\dfrac{h^2}{c^2} - 1}$ 与 $b\sqrt{\dfrac{h^2}{c^2} - 1}$，随 $|h|$ 增大而增大。

    用平面 $x = h$ 或 $y = h$ 截双叶双曲面，所得截线恒为双曲线。

!!! remark math-env unnumbered "渐近锥面"
    二次锥面 $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} - \dfrac{z^2}{c^2} = 0$ 恰好位于同参数的单叶双曲面 $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} - \dfrac{z^2}{c^2} = 1$ 与双叶双曲面 $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} - \dfrac{z^2}{c^2} = -1$ 之间，且当 $|z| \to +\infty$ 时，它们彼此间的距离趋于 $0$，因此该二次锥面称为这两类双曲面的**渐近锥面（asymptotic cone）**。

---

### 2.3 抛物面

#### 1. 椭圆抛物面

由方程

$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} = 2z \qquad (a, b > 0)
$$

所确定的曲面称为**椭圆抛物面（elliptic paraboloid）**。

1. **范围与对称性**：由方程知 $z \geqslant 0$，曲面位于 $xOy$ 平面的上方（含原点）。曲面关于 $xOz$ 平面、$yOz$ 平面及 $z$ 轴对称，与三条坐标轴均交于原点。
2. **平行截线**：
    - 用平面 $z = h$ 去截，当 $h < 0$ 时无交点；当 $h = 0$ 时交于原点；当 $h > 0$ 时截线为椭圆 $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 2h$，两半轴 $a\sqrt{2h}$ 与 $b\sqrt{2h}$ 随 $h$ 增大而增大。
    - 用平面 $x = h$ 去截，截线为开口向上的抛物线：

        $$
        \begin{cases}
        y^2 = 2b^2\left(z - \dfrac{h^2}{2a^2}\right), \\
        x = h.
        \end{cases}
        $$

        这些抛物线形状全等，顶点 $\left(h, 0, \dfrac{h^2}{2a^2}\right)$ 落在 $xOz$ 平面的抛物线 $x^2 = 2a^2 z$ 上。因此，椭圆抛物面可视为抛物线 $\begin{cases} y^2 = 2b^2 z, \\ x = 0 \end{cases}$ 沿抛物线 $\begin{cases} x^2 = 2a^2 z, \\ y = 0 \end{cases}$ 平行移动所扫出的轨迹（反之亦然）。

#### 2. 双曲抛物面

由方程

$$
\frac{x^2}{a^2} - \frac{y^2}{b^2} = 2z \qquad (a, b > 0)
$$

所确定的曲面称为**双曲抛物面（hyperbolic paraboloid）**。它在原点附近形似马鞍，因此又称**马鞍面（saddle surface）**。

1. **对称性与交点**：曲面关于 $xOz$ 平面、$yOz$ 平面及 $z$ 轴对称，与三条坐标轴均交于原点。
2. **平行截线**：
    - 用平面 $z = h$ 去截，截线方程为 $\begin{cases} \dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 2h, \\ z = h. \end{cases}$
        - 当 $h = 0$ 时，截线为过原点的两条相交直线 $\dfrac{x}{a} \pm \dfrac{y}{b} = 0$（$z = 0$）；
        - 当 $h > 0$ 时，截线为实轴平行于 $x$ 轴的双曲线，顶点 $(\pm a\sqrt{2h}, 0, h)$ 在 $xOz$ 面的抛物线 $x^2 = 2a^2 z$ 上；
        - 当 $h < 0$ 时，截线为实轴平行于 $y$ 轴的双曲线，顶点 $(0, \pm b\sqrt{-2h}, h)$ 在 $yOz$ 面的抛物线 $y^2 = -2b^2 z$ 上。
    - 用平面 $y = h$ 去截，截线为开口向上的抛物线：

        $$
        \begin{cases}
        x^2 = 2a^2\left(z + \dfrac{h^2}{2b^2}\right), \\
        y = h,
        \end{cases}
        $$

        其顶点 $\left(0, h, -\dfrac{h^2}{2b^2}\right)$ 在 $yOz$ 面开口向下的抛物线 $y^2 = -2b^2 z$ 上。故双曲抛物面可视为开口向上的抛物线 $\begin{cases} x^2 = 2a^2 z, \\ y = 0 \end{cases}$ 沿开口向下的抛物线 $\begin{cases} y^2 = -2b^2 z, \\ x = 0 \end{cases}$ 平行移动的轨迹（反之亦然）。

---

### 2.4 五类标准二次曲面性质对比与典型例题

| 曲面名称 | 标准方程 | 有界性 | 对称中心 | $z = h$ 截线 | $x = h$ 或 $y = h$ 截线 | 是否为直纹面 |
|---|---|---|---|---|---|---|
| 椭球面 | $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} + \dfrac{z^2}{c^2} = 1$ | 有界 | 原点 | 椭圆（$\lvert h \rvert < c$）或点 | 椭圆或点 | 否 |
| 单叶双曲面 | $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} - \dfrac{z^2}{c^2} = 1$ | 无界 | 原点 | 椭圆（任意 $h$） | 双曲线或两条相交直线 | 是 |
| 双叶双曲面 | $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} - \dfrac{z^2}{c^2} = -1$ | 无界（两叶） | 原点 | 椭圆（$\lvert h \rvert > c$）或点 | 双曲线 | 否 |
| 椭圆抛物面 | $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 2z$ | 无界（$z \geqslant 0$） | 无 | 椭圆（$h > 0$）或点 | 抛物线（同向开口） | 否 |
| 双曲抛物面 | $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 2z$ | 无界 | 无 | 双曲线或两条相交直线 | 抛物线（反向开口） | 是 |

!!! example math-env numbered "例 9.7（由对称性与两条截线确定二次曲面）"
    设二次曲面关于三个坐标平面对称，且其上包含两条曲线

    $$
    C_1: \begin{cases}
    x^2 + \dfrac{y^2}{4} = 1, \\
    z = \sqrt{3},
    \end{cases}
    \qquad
    C_2: \begin{cases}
    \dfrac{x^2}{2} + \dfrac{y^2}{8} = 1, \\
    z = -\sqrt{2},
    \end{cases}
    $$

    求该二次曲面的方程。

    *解*：因曲面关于三个坐标平面对称，方程中不含交叉项与一次项，可设为

    $$
    a_{11}x^2 + a_{22}y^2 + a_{33}z^2 = -a_{44}.
    $$

    将 $z = \sqrt{3}$ 代入并与 $C_1$ 对比系数，得

    $$
    \frac{a_{11}}{-a_{44} - 3a_{33}} = 1, \qquad \frac{a_{22}}{-a_{44} - 3a_{33}} = \frac{1}{4},
    $$

    即 $a_{11} = -a_{44} - 3a_{33}$，$a_{22} = \dfrac{1}{4}(-a_{44} - 3a_{33})$。再将 $z = -\sqrt{2}$ 代入并与 $C_2$ 对比系数，得

    $$
    a_{11} = \frac{1}{2}(-a_{44} - 2a_{33}), \qquad a_{22} = \frac{1}{8}(-a_{44} - 2a_{33}).
    $$

    联立以上两式，解得 $a_{44} = -4a_{33}$，$a_{11} = a_{33}$，$a_{22} = \dfrac{1}{4}a_{33}$（$a_{33} \neq 0$）。消去非零公因子 $a_{33}$，得二次曲面方程为

    $$
    \frac{x^2}{4} + \frac{y^2}{16} + \frac{z^2}{4} = 1.
    $$

!!! example math-env numbered "例 9.8（椭球面的圆截线）"
    已知椭球面 $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} + \dfrac{z^2}{c^2} = 1$（$c < a < b$），求过 $x$ 轴且与该椭球面的交线为圆的平面方程。

    *解*：过 $x$ 轴的平面若为 $y = 0$，截线半轴为 $a, c$，因 $c < a$ 不能成圆。故可设所求平面方程为 $z = ky$，它与椭球面的交线方程为

    $$
    \begin{cases}
    \dfrac{x^2}{a^2} + \left(\dfrac{1}{b^2} + \dfrac{k^2}{c^2}\right)y^2 = 1, \\
    z = ky.
    \end{cases}
    $$

    若交线为圆，由对称性可知圆心必为原点，且曲线经过 $(\pm a, 0, 0)$，故圆的半径必为 $a$。于是该圆等价于球面 $x^2 + y^2 + z^2 = a^2$ 与平面 $z = ky$ 的交线，即

    $$
    \begin{cases}
    \dfrac{x^2}{a^2} + \dfrac{1 + k^2}{a^2}y^2 = 1, \\
    z = ky.
    \end{cases}
    $$

    比较两式 $y^2$ 的系数，得

    $$
    \frac{1}{b^2} + \frac{k^2}{c^2} = \frac{1 + k^2}{a^2} \implies k^2 = \frac{c^2(b^2 - a^2)}{b^2(a^2 - c^2)}.
    $$

    因 $c < a < b$，右端为正，解出 $k = \pm\dfrac{c\sqrt{b^2 - a^2}}{b\sqrt{a^2 - c^2}}$。因此所求平面有两张：

    $$
    \frac{y}{b}\sqrt{b^2 - a^2} + \frac{z}{c}\sqrt{a^2 - c^2} = 0
    \qquad\text{与}\qquad
    \frac{y}{b}\sqrt{b^2 - a^2} - \frac{z}{c}\sqrt{a^2 - c^2} = 0.
    $$

---

## 3. 二次直纹面

!!! definition math-env numbered "定义 9.5（直纹面）"
    由一族直线构成的曲面称为**直纹面（ruled surface）**，构成曲面的每条直线称为直纹面的**直母线**。

一张曲面是直纹面，当且仅当同时满足两个条件：曲面上存在一族直线，且过曲面上每一点都至少有该族中的一条直线通过。

在前面讨论的二次曲面中，柱面和二次锥面按定义就是直纹面。至于 2 节中的五类曲面：

- **椭球面**有界，而直线无限延伸，故椭球面上不存在直线；
- **双叶双曲面**分居 $xOy$ 面两侧（$|z| \geqslant c$），若其上存在直线，该直线不能穿过 $xOy$ 面，必平行于 $xOy$ 面，但平面 $z = h$ 与双叶双曲面的截线为椭圆（有界），故其上也不存在直线；
- **椭圆抛物面**位于 $z \geqslant 0$ 一侧，同理其上也不存在直线。

剩下的**单叶双曲面**与**双曲抛物面**均为二次直纹面，而且都具有两族直母线。

---

### 3.1 单叶双曲面的直纹性

将单叶双曲面 $S: \dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} - \dfrac{z^2}{c^2} = 1$ 的方程移项分解为

$$
\left(\frac{x}{a} + \frac{z}{c}\right)\left(\frac{x}{a} - \frac{z}{c}\right) = \left(1 + \frac{y}{b}\right)\left(1 - \frac{y}{b}\right).
$$

对任意一组不全为零的实数 $\lambda, \mu$ 与不全为零的实数 $\lambda', \mu'$，作两族单参数直线族（参数取决于比值 $\lambda:\mu$ 或 $\lambda':\mu'$）：

$$
L_1 = \{l_{\lambda:\mu}\}: \begin{cases}
\lambda\left(\dfrac{x}{a} + \dfrac{z}{c}\right) = \mu\left(1 - \dfrac{y}{b}\right), \\
\mu\left(\dfrac{x}{a} - \dfrac{z}{c}\right) = \lambda\left(1 + \dfrac{y}{b}\right),
\end{cases}
\qquad
L_2 = \{l'_{\lambda':\mu'}\}: \begin{cases}
\lambda'\left(\dfrac{x}{a} + \dfrac{z}{c}\right) = \mu'\left(1 + \dfrac{y}{b}\right), \\
\mu'\left(\dfrac{x}{a} - \dfrac{z}{c}\right) = \lambda'\left(1 - \dfrac{y}{b}\right).
\end{cases}
$$

将两式左右两边分别相乘并消去非零公因子（或当其中一个参数为零时直接验证），即可知 $L_1$ 与 $L_2$ 中的每条直线都完全落在单叶双曲面 $S$ 上。

!!! theorem math-env numbered "定理 9.2（单叶双曲面的直纹性）"
    1. 单叶双曲面是直纹面。
    2. 对单叶双曲面上任意一点，有且仅有两条不同的直母线通过它（分别属于 $L_1$ 与 $L_2$）。

*证明*：
(1) 任取 $P_0(x_0, y_0, z_0) \in S$，则 $\left(\dfrac{x_0}{a} + \dfrac{z_0}{c}\right)\left(\dfrac{x_0}{a} - \dfrac{z_0}{c}\right) = \left(1 + \dfrac{y_0}{b}\right)\left(1 - \dfrac{y_0}{b}\right)$。
- 若 $1 - \dfrac{y_0}{b} \neq 0$，取 $\lambda_0 = 1 - \dfrac{y_0}{b} \neq 0$，$\mu_0 = \dfrac{x_0}{a} + \dfrac{z_0}{c}$，则 $l_{\lambda_0:\mu_0} \in L_1$ 过 $P_0$；
- 若 $1 - \dfrac{y_0}{b} = 0$，则 $1 + \dfrac{y_0}{b} = 2 \neq 0$，取 $\lambda_0 = \dfrac{x_0}{a} - \dfrac{z_0}{c}$，$\mu_0 = 1 + \dfrac{y_0}{b} \neq 0$，则 $l_{\lambda_0:\mu_0} \in L_1$ 过 $P_0$。

故过 $S$ 上任一点均有 $L_1$ 中一条直线通过，$S$ 是直纹面。同理可证，过 $P_0$ 也有 $L_2$ 中一条直线通过。

(2) 设过 $P_0(x_0, y_0, z_0)$、方向向量为 $(l, m, n)$（不全为零）的直线 $x = x_0 + lt$、$y = y_0 + mt$、$z = z_0 + nt$ 完全在 $S$ 上。代入曲面方程并按 $t$ 的幂次整理，得

$$
\left(\frac{l^2}{a^2} + \frac{m^2}{b^2} - \frac{n^2}{c^2}\right)t^2 + 2\left(\frac{lx_0}{a^2} + \frac{my_0}{b^2} - \frac{nz_0}{c^2}\right)t = 0
$$

对任意 $t \in \mathbb{R}$ 恒成立，等价于

$$
\begin{cases}
\dfrac{l^2}{a^2} + \dfrac{m^2}{b^2} - \dfrac{n^2}{c^2} = 0, \\
\dfrac{lx_0}{a^2} + \dfrac{my_0}{b^2} - \dfrac{nz_0}{c^2} = 0.
\end{cases}
$$

因 $l, m, n$ 不全为零，由第一式必有 $n \neq 0$。不妨取 $n = c$，方程组化为

$$
\left(\frac{l}{a}\right)^2 + \left(\frac{m}{b}\right)^2 = 1, \qquad \frac{x_0}{a}\cdot\frac{l}{a} + \frac{y_0}{b}\cdot\frac{m}{b} = \frac{z_0}{c}.
$$

在 $\left(\dfrac{l}{a}, \dfrac{m}{b}\right)$ 平面上，原点到直线的距离平方为

$$
\frac{z_0^2 / c^2}{x_0^2 / a^2 + y_0^2 / b^2} = \frac{z_0^2 / c^2}{1 + z_0^2 / c^2} < 1,
$$

故该直线与单位圆恰有两个不同交点，即过 $P_0$ 恰有两条不同方向的直母线。结合定理 9.3 可知 $L_1$ 与 $L_2$ 过 $P_0$ 的两条直母线互不重合，命题得证。$\square$

!!! theorem math-env numbered "定理 9.3（单叶双曲面直母线的相互位置关系）"
    对单叶双曲面上的两族直母线 $L_1, L_2$，有如下性质：

    1. 任意两条**同族**直母线必**异面**；任意两条**异族**直母线必**共面**。
    2. 对曲面上任意一条直母线，在另一族中**有且仅有一条**直母线与之平行，其余异族直母线均与之相交。

*证明*：
(1) 取两条不同同族直母线 $l_{\lambda_1:\mu_1}, l_{\lambda_2:\mu_2} \in L_1$（$\lambda_1\mu_2 - \mu_1\lambda_2 \neq 0$）。写出四张平面的系数行列式：

$$
\Delta = \frac{1}{abc} \begin{vmatrix}
\lambda_1 & \mu_1 & \lambda_1 & -\mu_1 \\
\mu_1 & -\lambda_1 & -\mu_1 & -\lambda_1 \\
\lambda_2 & \mu_2 & \lambda_2 & -\mu_2 \\
\mu_2 & -\lambda_2 & -\mu_2 & -\lambda_2
\end{vmatrix} = \frac{4}{abc}(\lambda_1\mu_2 - \mu_1\lambda_2)^2 \neq 0.
$$

由空间两直线共面的行列式判别法（[第5章](05-lines-and-planes-in-space.md)）可知，$l_{\lambda_1:\mu_1}$ 与 $l_{\lambda_2:\mu_2}$ 异面。

再任取两条异族直母线 $l_{\lambda:\mu} \in L_1$ 与 $l'_{\lambda':\mu'} \in L_2$，对应四张平面的系数行列式为

$$
\Delta' = \frac{1}{abc} \begin{vmatrix}
\lambda & \mu & \lambda & -\mu \\
\mu & -\lambda & -\mu & -\lambda \\
\lambda' & -\mu' & \lambda' & -\mu' \\
\mu' & \lambda' & -\mu' & -\lambda'
\end{vmatrix} = 0
$$

（四行满足线性关系 $\lambda'\mathbf{r}_1 + \mu'\mathbf{r}_2 - \lambda\mathbf{r}_3 - \mu\mathbf{r}_4 = \mathbf{0}$），故任意两条异族直母线必共面。

(2) 将 $l_{\lambda:\mu} \in L_1$ 与 $l'_{\lambda':\mu'} \in L_2$ 各自两平面的法向量作向量积，可分别取它们的方向向量为

$$
\mathbf{s} = \left(\frac{\mu^2 - \lambda^2}{bc},\ -\frac{2\lambda\mu}{ac},\ \frac{\lambda^2 + \mu^2}{ab}\right), \qquad
\mathbf{s}' = \left(\frac{\mu'^2 - \lambda'^2}{bc},\ \frac{2\lambda'\mu'}{ac},\ \frac{\lambda'^2 + \mu'^2}{ab}\right).
$$

取 $\lambda' = -\lambda$、$\mu' = \mu$，即得 $\mathbf{s}' = \mathbf{s}$，故 $L_2$ 中存在直母线 $l'_{-\lambda:\mu}$ 与 $l_{\lambda:\mu}$ 平行。若 $L_2$ 中还有另一条直母线与 $l_{\lambda:\mu}$ 平行，则 $L_2$ 中这两条同族直母线互相平行（从而共面），与 (1) 中同族直母线必异面矛盾。因此平行的异族直母线唯一，其余异族直母线因共面而不平行，必与之相交。$\square$

---

### 3.2 双曲抛物面的直纹性

将双曲抛物面 $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 2z$ 改写为 $\left(\dfrac{x}{a} + \dfrac{y}{b}\right)\left(\dfrac{x}{a} - \dfrac{y}{b}\right) = 2z$，可得其上的两族单参数直母线：

$$
\{l_\lambda\}: \begin{cases}
\dfrac{x}{a} + \dfrac{y}{b} = 2\lambda, \\
\lambda\left(\dfrac{x}{a} - \dfrac{y}{b}\right) = z,
\end{cases}
\qquad
\{l'_{\lambda'}\}: \begin{cases}
\dfrac{x}{a} - \dfrac{y}{b} = 2\lambda', \\
\lambda'\left(\dfrac{x}{a} + \dfrac{y}{b}\right) = z,
\end{cases}
$$

其中 $\lambda, \lambda' \in \mathbb{R}$ 为参数。

!!! theorem math-env numbered "定理 9.4（双曲抛物面的直纹性）"
    1. 双曲抛物面是直纹面。
    2. 对双曲抛物面上任意一点，有且仅有两条不同的直母线通过它（分别属于 $\{l_\lambda\}$ 与 $\{l'_{\lambda'}\}$）。

!!! theorem math-env numbered "定理 9.5（双曲抛物面直母线的相互位置关系）"
    对双曲抛物面上的两族直母线 $\{l_\lambda\}$ 与 $\{l'_{\lambda'}\}$，有如下性质：

    1. 任意两条**同族**直母线必**异面**，且同一族中所有直母线都平行于同一张平面。
    2. 任意两条**异族**直母线必**相交**。

*证明*：
(1) 取两条不同同族直母线 $l_{\lambda_1}, l_{\lambda_2}$（$\lambda_1 \neq \lambda_2$）。它们的方向向量分别为

$$
\mathbf{s}_1 = \frac{1}{ab}(a, -b, 2\lambda_1), \qquad \mathbf{s}_2 = \frac{1}{ab}(a, -b, 2\lambda_2).
$$

因 $\lambda_1 \neq \lambda_2$，$\mathbf{s}_1$ 与 $\mathbf{s}_2$ 不共线，故 $l_{\lambda_1}$ 与 $l_{\lambda_2}$ 不平行。又 $l_{\lambda_1}$ 位于平面 $\pi_1: \dfrac{x}{a} + \dfrac{y}{b} = 2\lambda_1$ 上，$l_{\lambda_2}$ 位于与之平行的平面 $\pi_2: \dfrac{x}{a} + \dfrac{y}{b} = 2\lambda_2$ 上，两平面无交点，故 $l_{\lambda_1}$ 与 $l_{\lambda_2}$ 不相交，从而必异面。同时，$\{l_\lambda\}$ 中所有直母线均平行于固定平面 $\dfrac{x}{a} + \dfrac{y}{b} = 0$（同理，$\{l'_{\lambda'}\}$ 中所有直母线均平行于平面 $\dfrac{x}{a} - \dfrac{y}{b} = 0$）。

(2) 联立异族直母线 $l_\lambda$ 与 $l'_{\lambda'}$ 的方程组：

$$
\begin{cases}
\dfrac{x}{a} + \dfrac{y}{b} = 2\lambda, \\
\dfrac{x}{a} - \dfrac{y}{b} = 2\lambda', \\
\lambda\left(\dfrac{x}{a} - \dfrac{y}{b}\right) = z, \\
\lambda'\left(\dfrac{x}{a} + \dfrac{y}{b}\right) = z,
\end{cases}
$$

前两式解出 $x = a(\lambda + \lambda')$、$y = b(\lambda - \lambda')$，代入后两式均给出 $z = 2\lambda\lambda'$。方程组有唯一解，表明任意两条异族直母线必相交于唯一一点。$\square$

由上述证明顺便得到双曲抛物面的直纹参数方程：

$$
\mathbf{X}(u, v) = \big(a(u + v),\ b(u - v),\ 2uv\big) \qquad (u, v \in \mathbb{R}).
$$

固定参数 $u$ 或 $v$ 时，$\mathbf{X}(u, v)$ 分别描出双曲抛物面的两族直母线。

---

### 3.3 单叶双曲面与双曲抛物面直纹性的对比与典型例题

| 几何性质 | 单叶双曲面 | 双曲抛物面 |
|---|---|---|
| 过曲面上任一点的直母线条数 | 恰有 2 条（分属两族） | 恰有 2 条（分属两族） |
| 同族任意两条直母线的关系 | 必异面 | 必异面 |
| 异族任意两条直母线的关系 | 必共面（恰有 1 条平行，其余均相交） | 必相交（无平行直母线） |
| 曲面上是否存在平行直母线 | 存在（分属异族） | 不存在 |
| 同族直母线是否平行于同一平面 | 否（任意 3 条同族直母线方向向量不共面） | 是（分别平行于 $\dfrac{x}{a} \pm \dfrac{y}{b} = 0$） |

!!! example math-env numbered "例 9.9（求单叶双曲面上过定点的直母线）"
    求单叶双曲面 $\dfrac{x^2}{4} + \dfrac{y^2}{9} - \dfrac{z^2}{16} = 1$ 上过点 $(2, 3, -4)$ 的两条直母线方程。

    *解*：两族直母线方程分别为

    $$
    L_1: \begin{cases}
    \lambda\left(\dfrac{x}{2} + \dfrac{z}{4}\right) = \mu\left(1 - \dfrac{y}{3}\right), \\
    \mu\left(\dfrac{x}{2} - \dfrac{z}{4}\right) = \lambda\left(1 + \dfrac{y}{3}\right),
    \end{cases}
    \qquad
    L_2: \begin{cases}
    \lambda'\left(\dfrac{x}{2} + \dfrac{z}{4}\right) = \mu'\left(1 + \dfrac{y}{3}\right), \\
    \mu'\left(\dfrac{x}{2} - \dfrac{z}{4}\right) = \lambda'\left(1 - \dfrac{y}{3}\right).
    \end{cases}
    $$

    将点 $(2, 3, -4)$ 代入 $L_1$，得 $0 = 0$ 与 $2\mu = 2\lambda$，即 $\lambda = \mu \neq 0$；代入 $L_2$，得 $0 = 2\mu'$ 与 $0 = 0$，即 $\mu' = 0$、$\lambda' \neq 0$。代回并整理，得过点 $(2, 3, -4)$ 的两条直母线为

    $$
    \begin{cases}
    x = 2, \\
    4y + 3z = 0
    \end{cases}
    \qquad\text{与}\qquad
    \begin{cases}
    2x + z = 0, \\
    y = 3.
    \end{cases}
    $$

!!! example math-env numbered "例 9.10（双曲抛物面上互相垂直的直母线交点轨迹）"
    求双曲抛物面 $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 2z$ 上互相垂直的直母线的交点轨迹，并指出该轨迹是什么图形。

    *解*：设交点为 $P(x_0, y_0, z_0)$，过 $P$ 的两条直母线参数分别为

    $$
    \lambda = \frac{1}{2}\left(\frac{x_0}{a} + \frac{y_0}{b}\right), \qquad \lambda' = \frac{1}{2}\left(\frac{x_0}{a} - \frac{y_0}{b}\right).
    $$

    两条直母线的方向向量可取为

    $$
    \mathbf{v}_1 = (a, -b, 2\lambda) = \left(a,\ -b,\ \frac{x_0}{a} + \frac{y_0}{b}\right), \qquad
    \mathbf{v}_2 = (a, b, 2\lambda') = \left(a,\ b,\ \frac{x_0}{a} - \frac{y_0}{b}\right).
    $$

    由 $\mathbf{v}_1 \perp \mathbf{v}_2$ 得 $\mathbf{v}_1 \cdot \mathbf{v}_2 = 0$，即

    $$
    a^2 - b^2 + \frac{x_0^2}{a^2} - \frac{y_0^2}{b^2} = 0.
    $$

    结合点 $P$ 在双曲抛物面上满足 $\dfrac{x_0^2}{a^2} - \dfrac{y_0^2}{b^2} = 2z_0$，可得轨迹方程为

    $$
    \begin{cases}
    \dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = b^2 - a^2, \\
    z = \dfrac{b^2 - a^2}{2}.
    \end{cases}
    $$

    当 $a \neq b$ 时，轨迹是平面 $z = \dfrac{b^2 - a^2}{2}$ 上的一条双曲线；当 $a = b$ 时，轨迹退化为 $xOy$ 平面上的两条相交直线 $\dfrac{x}{a} + \dfrac{y}{b} = 0$ 与 $\dfrac{x}{a} - \dfrac{y}{b} = 0$（$z = 0$）。

!!! example math-env numbered "例 9.11（与三条两两异面直线同时共面的直线族）"
    求与以下三条直线同时共面的所有直线所构成的曲面方程：

    $$
    l_1: \begin{cases}
    x = 1, \\
    y = z,
    \end{cases}
    \qquad
    l_2: \begin{cases}
    x = -1, \\
    y = -z,
    \end{cases}
    \qquad
    l_3: \frac{x - 2}{-3} = \frac{y + 1}{4} = \frac{z + 2}{5}.
    $$

    *解*：先将 $l_1, l_2$ 写为标准式：$l_1$ 过点 $(1, 0, 0)$、方向为 $(0, 1, 1)$；$l_2$ 过点 $(-1, 0, 0)$、方向为 $(0, 1, -1)$；$l_3$ 过点 $(2, -1, -2)$、方向为 $(-3, 4, 5)$。

    设 $P(x, y, z)$ 为所求曲面上任一点，过 $P$ 存在方向向量为 $\mathbf{v} = (l, m, n)$（不全为零）的直线 $l$ 与 $l_1, l_2, l_3$ 同时共面。由两直线共面的充要条件（混合积为零）：

    - $l$ 与 $l_1$ 共面：

        $$
        \begin{vmatrix}
        x - 1 & y & z \\
        0 & 1 & 1 \\
        l & m & n
        \end{vmatrix} = (y - z)l - (x - 1)m + (x - 1)n = 0;
        $$

    - $l$ 与 $l_2$ 共面：

        $$
        \begin{vmatrix}
        x + 1 & y & z \\
        0 & 1 & -1 \\
        l & m & n
        \end{vmatrix} = -(y + z)l + (x + 1)m + (x + 1)n = 0;
        $$

    - $l$ 与 $l_3$ 共面：

        $$
        \begin{vmatrix}
        x - 2 & y + 1 & z + 2 \\
        -3 & 4 & 5 \\
        l & m & n
        \end{vmatrix} = (5y - 4z - 3)l - (5x + 3z - 4)m + (4x + 3y - 5)n = 0.
        $$

    关于 $(l, m, n)$ 的齐次线性方程组有非零解，当且仅当系数行列式为零：

    $$
    \begin{vmatrix}
    y - z & -(x - 1) & x - 1 \\
    -(y + z) & x + 1 & x + 1 \\
    5y - 4z - 3 & -(5x + 3z - 4) & 4x + 3y - 5
    \end{vmatrix} = 0.
    $$

    展开化简得 $6(x^2 + y^2 - z^2 - 1) = 0$，即所求曲面为单叶双曲面

    $$
    x^2 + y^2 - z^2 = 1.
    $$

---

## 参考资料

1. 盛为民、李方主编：《高等代数与解析几何》（上册），科学出版社，2024 年第 1 版，第 9 章（9.1 节至 9.3 节）。
