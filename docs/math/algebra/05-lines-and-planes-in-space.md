---
title: 空间的直线和平面
up: 04-vector-algebra.md
tags:
  - 高等代数
  - 解析几何
  - 空间直线与平面
---

# 第5章：空间的直线和平面

> 在[第4章](04-vector-algebra.md)建立空间坐标系与向量代数之后，空间中的点与三元数组形成了一一对应。本章将空间曲面与曲线转化为代数方程，重点推导空间平面与直线的各类方程形式，讨论它们的相互位置关系、夹角与距离，并引入平面束作为求解几何问题的常用工具。

!!! note math-env unnumbered "记号约定"
    若无特别说明，本章均在右手空间直角坐标系 $\{O; \mathbf{i}, \mathbf{j}, \mathbf{k}\}$（简记为 $Oxyz$）下讨论：

    - 动点 $P(x, y, z)$ 的径向量（position vector）记为 $\mathbf{r} = \overrightarrow{OP} = (x, y, z)$，定点 $P_0(x_0, y_0, z_0)$ 的径向量记为 $\mathbf{r}_0 = \overrightarrow{OP_0} = (x_0, y_0, z_0)$。
    - 平面的法向量（normal vector）记为 $\mathbf{n}$，单位法向量记为 $\mathbf{n}^0$；直线的方向向量（direction vector）记为 $\mathbf{v}$。
    - 向量的数量积、向量积与混合积分别记为 $\mathbf{a} \cdot \mathbf{b}$、$\mathbf{a} \times \mathbf{b}$ 与 $(\mathbf{a}, \mathbf{b}, \mathbf{c})$。
    - 比例式 $A_1 : B_1 : C_1 = A_2 : B_2 : C_2$ 按约定表示存在非零实数 $\lambda$，使 $(A_1, B_1, C_1) = \lambda (A_2, B_2, C_2)$（允许对应分量同时为零）。

    需要指出的是，凡只涉及点、直线与平面的结合与平行关系（如点在平面上、相交、平行等），不涉及距离、夹角或垂直等度量性质时，相关结论在仿射坐标系下同样成立。

---

## 1. 图形与方程

空间中的几何图形（曲面或曲线）可视为具有某种特征性质的点的集合。所谓特征性质，包含两层含义：图形上的点都满足该性质，满足该性质的点必在图形上。在坐标系下，这种充要条件体现为点坐标 $(x, y, z)$ 所满足的代数方程或方程组。

### 1.1 曲面的方程

!!! definition math-env numbered "定义 5.1（曲面的一般方程与参数方程）"
    在空间直角坐标系 $Oxyz$ 下，设 $S$ 是一张曲面。

    1. **一般方程（普通方程）**：若方程

        $$
        F(x, y, z) = 0
        $$

        满足 $S$ 上所有点的坐标都满足该方程，且坐标满足该方程的所有点都在 $S$ 上，则称此方程为曲面 $S$ 的一般方程，称 $S$ 为该方程的图形。

    2. **参数方程**：若将曲面 $S$ 上点的坐标表示为两个参数 $u, v$ 的函数

        $$
        \begin{cases}
        x = x(u, v), \\
        y = y(u, v), \\
        z = z(u, v),
        \end{cases}
        \qquad (a \leqslant u \leqslant b,\ c \leqslant v \leqslant d),
        $$

        使得 $(u, v)$ 在规定范围内每取一对值，所确定的点都在 $S$ 上，且 $S$ 上每个点的坐标都可由规定范围内的某对 $(u, v)$ 表示，则称此方程组为曲面 $S$ 的参数方程。其向量形式称为**向量式参数方程**：

        $$
        \mathbf{r}(u, v) = x(u, v)\mathbf{i} + y(u, v)\mathbf{j} + z(u, v)\mathbf{k}.
        $$

从曲面的参数方程中消去参数 $u, v$，即可得到曲面的一般方程。

最基础的曲面例子包括：

- **平行于坐标面的平面**：过点 $(x_0, y_0, z_0)$ 且平行于 $xOy$ 平面的平面方程为 $z = z_0$，其向量式参数方程为 $\mathbf{r}(u, v) = u\mathbf{i} + v\mathbf{j} + z_0\mathbf{k}$（$u, v \in \mathbb{R}$）。
- **球面（sphere）**：球心在 $(x_0, y_0, z_0)$、半径为 $R$ 的球面方程为

    $$
    (x - x_0)^2 + (y - y_0)^2 + (z - z_0)^2 = R^2.
    $$

    当球心位于原点时，球面方程为 $x^2 + y^2 + z^2 = R^2$。引入经度 $\theta \in [0, 2\pi)$ 与纬度 $\varphi \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$（点 $P$ 在 $xOy$ 面上的垂足为 $Q$，$\theta$ 为 $x$ 轴正向逆时针转到 $OQ$ 的角，$\varphi$ 为 $OQ$ 到 $OP$ 的角），可得球面的参数方程：

    $$
    \begin{cases}
    x = R \cos\varphi \cos\theta, \\
    y = R \cos\varphi \sin\theta, \\
    z = R \sin\varphi,
    \end{cases}
    \qquad \left(0 \leqslant \theta < 2\pi,\ -\frac{\pi}{2} \leqslant \varphi \leqslant \frac{\pi}{2}\right).
    $$

    除南北两极 $(0, 0, \pm R)$ 外，球面上的点与 $(\theta, \varphi)$ 一一对应。

!!! example math-env numbered "例 5.1（曲面参数方程化为一般方程）"
    已知曲面的参数方程为

    $$
    \begin{cases}
    x = a(u + v), \\
    y = b(u - v), \\
    z = uv,
    \end{cases}
    \qquad (a, b \neq 0),
    $$

    求该曲面的一般方程。

    *解*：由前两式解出参数 $u, v$：

    $$
    u = \frac{1}{2}\left(\frac{x}{a} + \frac{y}{b}\right), \qquad v = \frac{1}{2}\left(\frac{x}{a} - \frac{y}{b}\right).
    $$

    代入第三式 $z = uv$，得

    $$
    z = \frac{1}{4}\left(\frac{x}{a} + \frac{y}{b}\right)\left(\frac{x}{a} - \frac{y}{b}\right),
    $$

    即

    $$
    \frac{x^2}{a^2} - \frac{y^2}{b^2} = 4z.
    $$

### 1.2 曲线的方程

!!! definition math-env numbered "定义 5.2（空间曲线的一般方程与参数方程）"
    空间曲线既可以看作两张曲面的交线，也可以看作动点随单参数运动的轨迹。

    1. **一般方程**：设两张曲面的方程为 $F(x, y, z) = 0$ 与 $G(x, y, z) = 0$。若曲线 $C$ 上所有点的坐标都满足方程组

        $$
        \begin{cases}
        F(x, y, z) = 0, \\
        G(x, y, z) = 0,
        \end{cases}
        $$

        且满足该方程组的所有点都在 $C$ 上，则称此方程组为曲线 $C$ 的一般方程。

    2. **参数方程**：若曲线 $C$ 上点的坐标与单参数 $t \in [a, b]$ 满足

        $$
        \begin{cases}
        x = x(t), \\
        y = y(t), \\
        z = z(t),
        \end{cases}
        \qquad (a \leqslant t \leqslant b),
        $$

        并同样满足双向包含关系，则称此方程组为曲线 $C$ 的参数方程。其向量形式为

        $$
        \mathbf{r}(t) = x(t)\mathbf{i} + y(t)\mathbf{j} + z(t)\mathbf{k}, \qquad a \leqslant t \leqslant b.
        $$

!!! example math-env numbered "例 5.2（球面与平面的交线）"
    写出以原点为球心、半径为 $5$ 的球面与过点 $(1, 1, 4)$ 且平行于 $xOy$ 平面的平面的交线方程及其参数方程。

    *解*：球面方程为 $x^2 + y^2 + z^2 = 25$，平面方程为 $z = 4$，交线的一般方程为

    $$
    \begin{cases}
    x^2 + y^2 + z^2 = 25, \\
    z = 4,
    \end{cases}
    \iff
    \begin{cases}
    x^2 + y^2 = 9, \\
    z = 4.
    \end{cases}
    $$

    这是平面 $z = 4$ 上以 $(0, 0, 4)$ 为圆心、半径为 $3$ 的圆，其参数方程为

    $$
    \begin{cases}
    x = 3\cos\theta, \\
    y = 3\sin\theta, \\
    z = 4,
    \end{cases}
    \qquad (0 \leqslant \theta < 2\pi).
    $$

### 1.3 典型曲面与曲线举例

下表列出三种常见的空间曲面与曲线（更一般的柱面与锥面将在后续二次曲面章节中系统讨论）：

| 图形名称 | 几何生成方式 | 一般方程 | 参数方程 |
|---|---|---|---|
| 圆柱面 | 动直线（母线）平行于 $z$ 轴且沿 $xOy$ 面上的圆 $x^2+y^2=R^2$（准线）移动 | $x^2 + y^2 = R^2$ | $x = R\cos\theta,\ y = R\sin\theta,\ z = t$（$\theta \in [0, 2\pi),\ t \in \mathbb{R}$） |
| 圆锥面 | 过原点（顶点）且与平面 $z=h\ (h\neq 0)$ 上圆 $x^2+y^2=R^2$（准线）相交的所有直线（母线） | $x^2 + y^2 = \dfrac{R^2}{h^2}z^2$ | $x = Rv\cos u,\ y = Rv\sin u,\ z = hv$（$u \in [0, 2\pi),\ v \in \mathbb{R}$） |
| 圆柱螺线 | 动点以角速度 $\omega$ 绕半径为 $R$ 的圆周匀速转动，同时圆周所在平面沿 $z$ 轴以速度 $v$ 匀速平移 | 位于圆柱面 $x^2+y^2=R^2$ 上 | $x = R\cos\theta,\ y = R\sin\theta,\ z = b\theta$（$\theta = \omega t \in \mathbb{R},\ b = v/\omega$） |

对于圆锥面，若记准线圆的参数方程为 $\mathbf{r}(u) = (R\cos u, R\sin u, h)$，则母线上任一点均可写成 $\mathbf{X}(u, v) = v\mathbf{r}(u)$，消去参数 $u, v$ 即得 $x^2 + y^2 = \frac{R^2}{h^2}z^2$。

!!! example math-env numbered "例 5.3（两正交圆柱面的交线）"
    判断方程组

    $$
    \begin{cases}
    x^2 + y^2 = R^2, \\
    x^2 + z^2 = R^2
    \end{cases}
    $$

    所表示的图形。

    *解*：两个方程分别表示以 $z$ 轴和 $y$ 轴为轴、半径均为 $R$ 的圆柱面。两式相减得 $y^2 - z^2 = 0$，即 $y = \pm z$。于是原方程组等价于

    $$
    \begin{cases}
    x^2 + y^2 = R^2, \\
    y = z
    \end{cases}
    \quad \text{或} \quad
    \begin{cases}
    x^2 + y^2 = R^2, \\
    y = -z.
    \end{cases}
    $$

    因此所求图形是圆柱面 $x^2 + y^2 = R^2$ 与两张平面 $y = z$、$y = -z$ 的交线，即两个椭圆。

---

## 2. 平面的方程

### 2.1 平面的各种方程形式

垂直于给定平面 $\pi$ 的直线称为 $\pi$ 的**法线**，平行于法线的任一非零向量称为 $\pi$ 的**法向量（normal vector）**，通常记为 $\mathbf{n}$。

1. **点法式方程**：设平面 $\pi$ 过定点 $P_0(x_0, y_0, z_0)$ 且以 $\mathbf{n} = (A, B, C)$ 为法向量。点 $P(x, y, z)$ 落在 $\pi$ 上的充要条件是 $\overrightarrow{P_0P} \perp \mathbf{n}$，即

    $$
    (\mathbf{r} - \mathbf{r}_0) \cdot \mathbf{n} = 0, \qquad \text{或} \qquad \mathbf{r} \cdot \mathbf{n} + D = 0\quad (D = -\mathbf{r}_0 \cdot \mathbf{n}).
    $$

    展开为坐标形式，即得**点法式方程**：

    $$
    A(x - x_0) + B(y - y_0) + C(z - z_0) = 0.
    $$

2. **点位式与参数方程**：设平面 $\pi$ 过定点 $P_0(x_0, y_0, z_0)$ 且平行于两个不共线的向量 $\mathbf{u} = (u_1, u_2, u_3)$ 与 $\mathbf{v} = (v_1, v_2, v_3)$（称为平面的**方位向量**）。点 $P$ 在 $\pi$ 上当且仅当 $\overrightarrow{P_0P}$ 与 $\mathbf{u}, \mathbf{v}$ 共面，于是可取法向量 $\mathbf{n} = \mathbf{u} \times \mathbf{v}$，得到**点位式方程**：

    $$
    (\mathbf{r} - \mathbf{r}_0, \mathbf{u}, \mathbf{v}) = 0 \iff
    \begin{vmatrix}
    x - x_0 & y - y_0 & z - z_0 \\
    u_1 & u_2 & u_3 \\
    v_1 & v_2 & v_3
    \end{vmatrix} = 0.
    $$

    等价地，$\overrightarrow{P_0P} = \lambda \mathbf{u} + \mu \mathbf{v}$，得到平面的**参数方程**（$\lambda, \mu \in \mathbb{R}$ 为参数）：

    $$
    \mathbf{r} = \mathbf{r}_0 + \lambda \mathbf{u} + \mu \mathbf{v} \iff
    \begin{cases}
    x = x_0 + \lambda u_1 + \mu v_1, \\
    y = y_0 + \lambda u_2 + \mu v_2, \\
    z = z_0 + \lambda u_3 + \mu v_3.
    \end{cases}
    $$

3. **一般方程**：将点法式方程展开，得到三元一次方程

    $$
    Ax + By + Cz + D = 0 \qquad (A, B, C\ \text{不全为零}).
    $$

!!! theorem math-env numbered "定理 5.1（平面与三元一次方程的对应）"
    空间中任一平面的方程都可表示成一个关于坐标分量 $x, y, z$ 的一次方程；反之，每一个关于 $x, y, z$ 的一次方程都表示一张平面。

*证明*：前半部分已由点法式方程展开得到。反之，给定三元一次方程 $Ax + By + Cz + D = 0$，因 $A, B, C$ 不全为零，不妨设 $A \neq 0$。取点 $P_0\left(-\frac{D}{A}, 0, 0\right)$，它满足该方程，且原方程可改写为

$$
A\left(x + \frac{D}{A}\right) + B(y - 0) + C(z - 0) = 0.
$$

这正是过点 $P_0$ 且以 $\mathbf{n} = (A, B, C)$ 为法向量的平面的点法式方程，故原方程表示一张平面。$\square$

!!! remark math-env unnumbered "注"
    定理 5.1 在仿射坐标系下同样成立（此时 $A, B, C$ 不再直接代表法向量的坐标，但方程仍唯一决定一张平面）。

一般方程 $Ax + By + Cz + D = 0$ 中各系数为零时，平面具有如下特殊几何位置：

| 系数条件 | 平面的几何位置 |
|---|---|
| $D = 0$ | 平面经过坐标原点 |
| $A = 0$（或 $B=0$、$C=0$） | 平面平行于 $x$ 轴（或 $y$ 轴、$z$ 轴）；若同时 $D = 0$ 则包含该坐标轴 |
| $A = B = 0$（或 $B=C=0$、$A=C=0$） | 平面平行于 $xOy$ 面（或 $yOz$ 面、$xOz$ 面）；若同时 $D = 0$ 则与该坐标面重合 |

4. **截距式方程**：若平面与三条坐标轴分别交于 $(a, 0, 0)$、$(0, b, 0)$、$(0, 0, c)$ 且 $abc \neq 0$，将三点代入一般方程可得 $A = -\frac{D}{a}$、$B = -\frac{D}{b}$、$C = -\frac{D}{c}$，整理得**截距式方程**：

    $$
    \frac{x}{a} + \frac{y}{b} + \frac{z}{c} = 1,
    $$

    其中 $a, b, c$ 分别称为平面在 $x$ 轴、$y$ 轴、$z$ 轴上的**截距**。

5. **三点式方程**：若 $P_1(x_1, y_1, z_1)$、$P_2(x_2, y_2, z_2)$、$P_3(x_3, y_3, z_3)$ 是不共线的三点，则 $\overrightarrow{P_1P_2}$ 与 $\overrightarrow{P_1P_3}$ 为平面的两个不共线方位向量，由点位式立得**三点式方程**：

    $$
    \begin{vmatrix}
    x - x_1 & y - y_1 & z - z_1 \\
    x_2 - x_1 & y_2 - y_1 & z_2 - z_1 \\
    x_3 - x_1 & y_3 - y_1 & z_3 - z_1
    \end{vmatrix} = 0.
    $$

各类平面方程对比如下：

| 方程类型 | 坐标形式 | 确定条件 |
|---|---|---|
| 点法式 | $A(x-x_0)+B(y-y_0)+C(z-z_0)=0$ | 一点 $P_0$ 与一个法向量 $\mathbf{n}=(A,B,C)$ |
| 一般式 | $Ax+By+Cz+D=0$ | 法向量 $(A,B,C)$ 与常数项 $D$ |
| 点位式 | $\det(\overrightarrow{P_0P}, \mathbf{u}, \mathbf{v}) = 0$ | 一点 $P_0$ 与两不共线方位向量 $\mathbf{u}, \mathbf{v}$ |
| 参数式 | $\mathbf{r} = \mathbf{r}_0 + \lambda\mathbf{u} + \mu\mathbf{v}$ | 一点 $P_0$ 与两不共线方位向量 $\mathbf{u}, \mathbf{v}$ |
| 截距式 | $\dfrac{x}{a}+\dfrac{y}{b}+\dfrac{z}{c}=1$ | 三轴非零截距 $a, b, c$ |
| 三点式 | $\det(\overrightarrow{P_1P}, \overrightarrow{P_1P_2}, \overrightarrow{P_1P_3}) = 0$ | 不共线三点 $P_1, P_2, P_3$ |

!!! example math-env numbered "例 5.4（点法式求平面方程）"
    已知平面过点 $(-3, 2, 0)$，法向量为 $\mathbf{n} = (5, 4, -3)$，求该平面方程。

    *解*：由点法式方程直接写出

    $$
    5(x + 3) + 4(y - 2) - 3(z - 0) = 0,
    $$

    化简得一般方程 $5x + 4y - 3z + 7 = 0$。

### 2.2 法式方程与点到平面的距离

将点法式方程 $(\mathbf{r} - \mathbf{r}_0) \cdot \mathbf{n} = 0$ 中的法向量单位化，取 $\mathbf{n}^0 = \frac{\mathbf{n}}{|\mathbf{n}|} = (\cos\alpha, \cos\beta, \cos\gamma)$（其中 $\alpha, \beta, \gamma$ 为 $\mathbf{n}^0$ 的方向角），令 $p = \mathbf{r}_0 \cdot \mathbf{n}^0$，则得到平面的**法式方程（normal form）**：

$$
\mathbf{r} \cdot \mathbf{n}^0 - p = 0 \iff x\cos\alpha + y\cos\beta + z\cos\gamma - p = 0.
$$

其中 $|p|$ 就是坐标原点 $O$ 到平面的距离（通常可调整 $\mathbf{n}^0$ 的方向使 $p \geqslant 0$）。

给定空间一点 $P_1(x_1, y_1, z_1)$ 与平面 $\pi$，设 $P_1$ 到 $\pi$ 的垂足为 $Q$。向量 $\overrightarrow{QP_1}$ 在单位法向量 $\mathbf{n}^0$ 上的射影称为点 $P_1$ 到平面 $\pi$ 的**离差（signed distance）**，记作

$$
\delta = \operatorname{Prj}_{\mathbf{n}^0}\overrightarrow{QP_1} = \overrightarrow{QP_1} \cdot \mathbf{n}^0 = (\mathbf{r}_1 - \overrightarrow{OQ}) \cdot \mathbf{n}^0 = \mathbf{r}_1 \cdot \mathbf{n}^0 - p.
$$

用坐标写出即

$$
\delta = x_1\cos\alpha + y_1\cos\beta + z_1\cos\gamma - p.
$$

离差带有符号：当 $P_1$ 位于 $\mathbf{n}^0$ 所指的一侧时，$\delta > 0$；位于另一侧时，$\delta < 0$；落在平面上时，$\delta = 0$。离差的绝对值就是点到平面的距离。

!!! proposition math-env numbered "命题 5.1（点到平面的距离公式）"
    点 $P_1(x_1, y_1, z_1)$ 到平面 $\pi: Ax + By + Cz + D = 0$ 的距离为

    $$
    d = |\delta| = \frac{|Ax_1 + By_1 + Cz_1 + D|}{\sqrt{A^2 + B^2 + C^2}}.
    $$

*证明*：取平面 $\pi$ 的单位法向量 $\mathbf{n}^0 = \frac{1}{\sqrt{A^2+B^2+C^2}}(A, B, C)$，则平面法式方程中 $p = -\frac{D}{\sqrt{A^2+B^2+C^2}}$，代入 $d = |\delta| = |\mathbf{r}_1 \cdot \mathbf{n}^0 - p|$ 即得结论。$\square$

---

## 3. 直线的方程

### 3.1 点向式、参数式与一般方程

空间直线的位置可由“一点加一个方向”确定，也可由“两张相交平面的交线”确定。平行于直线 $l$ 的任一非零向量 $\mathbf{v} = (l, m, n)$ 称为直线 $l$ 的**方向向量（direction vector）**。

1. **参数方程**：过定点 $P_0(x_0, y_0, z_0)$、方向向量为 $\mathbf{v} = (l, m, n)$ 的直线方程为

    $$
    \mathbf{r} = \mathbf{r}_0 + t\mathbf{v} \iff
    \begin{cases}
    x = x_0 + lt, \\
    y = y_0 + mt, \\
    z = z_0 + nt,
    \end{cases}
    \qquad (t \in \mathbb{R}).
    $$

    当 $|\mathbf{v}| = 1$ 时，$|t|$ 恰等于动点 $P$ 到定点 $P_0$ 的距离。

2. **对称式（标准）方程**：从坐标式参数方程中消去参数 $t$，得

    $$
    \frac{x - x_0}{l} = \frac{y - y_0}{m} = \frac{z - z_0}{n}.
    $$

    上述参数方程与对称式方程统称为直线的**点向式方程**。当 $l, m, n$ 中有一个或两个为零时，仍沿用连等号写法，但约定对应分子为零：
    - 若 $l = 0$ 且 $m, n \neq 0$，表示 $\begin{cases} x - x_0 = 0, \\ \frac{y - y_0}{m} = \frac{z - z_0}{n}; \end{cases}$
    - 若 $l = m = 0$ 且 $n \neq 0$，表示 $\begin{cases} x - x_0 = 0, \\ y - y_0 = 0. \end{cases}$

3. **两点式方程**：过两不同定点 $P_1(x_1, y_1, z_1)$、$P_2(x_2, y_2, z_2)$ 的直线可取方向向量 $\mathbf{v} = \overrightarrow{P_1P_2} = \mathbf{r}_2 - \mathbf{r}_1$，其参数方程与对称式方程为

    $$
    \mathbf{r} = \mathbf{r}_1 + t(\mathbf{r}_2 - \mathbf{r}_1), \qquad
    \frac{x - x_1}{x_2 - x_1} = \frac{y - y_1}{y_2 - y_1} = \frac{z - z_1}{z_2 - z_1}.
    $$

4. **一般方程**：直线作为两相交平面 $\pi_1, \pi_2$ 的交线，其向量式与坐标式一般方程分别为

    $$
    \begin{cases}
    \mathbf{r} \cdot \mathbf{n}_1 + d_1 = 0, \\
    \mathbf{r} \cdot \mathbf{n}_2 + d_2 = 0
    \end{cases}
    \qquad (\mathbf{n}_1 \times \mathbf{n}_2 \neq \mathbf{0}),
    $$

    $$
    \begin{cases}
    A_1x + B_1y + C_1z + D_1 = 0, \\
    A_2x + B_2y + C_2z + D_2 = 0
    \end{cases}
    \qquad (A_1 : B_1 : C_1 \neq A_2 : B_2 : C_2).
    $$

**将一般方程化为点向式方程的标准步骤**：

1. **求方向向量**：因直线同时在两平面上，方向向量必垂直于两法向量，故可取

    $$
    \mathbf{v} = \mathbf{n}_1 \times \mathbf{n}_2 = \left(
    \begin{vmatrix} B_1 & C_1 \\ B_2 & C_2 \end{vmatrix},
    \begin{vmatrix} C_1 & A_1 \\ C_2 & A_2 \end{vmatrix},
    \begin{vmatrix} A_1 & B_1 \\ A_2 & B_2 \end{vmatrix}
    \right).
    $$

2. **求直线上一点**：在一般方程中任给一个坐标赋值（如令 $x = 0$，前提是对应的二元方程组系数行列式不为零），解出另外两个坐标，即得定点 $P_0$。
3. **写出方程**：由 $P_0$ 与 $\mathbf{v}$ 写出对称式或参数方程。

!!! example math-env numbered "例 5.5（一般方程化为点向式方程）"
    求直线

    $$
    \begin{cases}
    x - 2y + 3z + 6 = 0, \\
    3x - y + 2z - 1 = 0
    \end{cases}
    $$

    的点向式方程。

    *解*：两平面的法向量为 $\mathbf{n}_1 = (1, -2, 3)$，$\mathbf{n}_2 = (3, -1, 2)$，故方向向量可取

    $$
    \mathbf{v} = \mathbf{n}_1 \times \mathbf{n}_2 = \left(
    \begin{vmatrix} -2 & 3 \\ -1 & 2 \end{vmatrix},
    \begin{vmatrix} 3 & 1 \\ 2 & 3 \end{vmatrix},
    \begin{vmatrix} 1 & -2 \\ 3 & -1 \end{vmatrix}
    \right) = (-1, 7, 5).
    $$

    令 $x = 0$，解方程组

    $$
    \begin{cases}
    -2y + 3z + 6 = 0, \\
    -y + 2z - 1 = 0,
    \end{cases}
    $$

    得 $y = 15$，$z = 8$，于是 $(0, 15, 8)$ 是直线上一点。所求对称式方程为

    $$
    \frac{x}{-1} = \frac{y - 15}{7} = \frac{z - 8}{5}.
    $$

### 3.2 点到直线的距离

!!! proposition math-env numbered "命题 5.2（点到直线的距离公式）"
    设直线 $l$ 过点 $P_0(x_0, y_0, z_0)$，方向向量为 $\mathbf{v} = (l, m, n)$，则点 $P_1(x_1, y_1, z_1)$ 到直线 $l$ 的距离为

    $$
    d(P_1, l) = \frac{|\overrightarrow{P_0P_1} \times \mathbf{v}|}{|\mathbf{v}|} = \frac{|(\mathbf{r}_1 - \mathbf{r}_0) \times \mathbf{v}|}{|\mathbf{v}|}.
    $$

    写为坐标形式，即

    $$
    d(P_1, l) = \frac{\sqrt{
    \begin{vmatrix} y_1 - y_0 & z_1 - z_0 \\ m & n \end{vmatrix}^2
    + \begin{vmatrix} z_1 - z_0 & x_1 - x_0 \\ n & l \end{vmatrix}^2
    + \begin{vmatrix} x_1 - x_0 & y_1 - y_0 \\ l & m \end{vmatrix}^2
    }}{\sqrt{l^2 + m^2 + n^2}}.
    $$

*证明*：点 $P_1$ 到直线 $l$ 的距离就是以 $\overrightarrow{P_0P_1}$ 和 $\mathbf{v}$ 为邻边的平行四边形在底边 $\mathbf{v}$ 上的高，而该平行四边形的面积等于 $|\overrightarrow{P_0P_1} \times \mathbf{v}|$，除以底边长 $|\mathbf{v}|$ 即得距离公式。$\square$

---

## 4. 平面、直线的相互位置关系

### 4.1 两平面的位置关系与夹角

设两平面 $\pi_1, \pi_2$ 的向量方程为 $\mathbf{n}_1 \cdot (\mathbf{r} - \mathbf{r}_1) = 0$ 与 $\mathbf{n}_2 \cdot (\mathbf{r} - \mathbf{r}_2) = 0$。当 $\mathbf{n}_1 \times \mathbf{n}_2 \neq \mathbf{0}$ 时两平面相交；当 $\mathbf{n}_1 \times \mathbf{n}_2 = \mathbf{0}$ 时两平面平行或重合，进一步依据 $\mathbf{n}_1 \cdot (\mathbf{r}_1 - \mathbf{r}_2)$ 是否为零区分重合与平行。用坐标形式表述即得下述定理。

!!! theorem math-env numbered "定理 5.2（两平面位置关系的充要条件）"
    设两平面的坐标式一般方程为

    $$
    \pi_1: A_1x + B_1y + C_1z + D_1 = 0, \qquad
    \pi_2: A_2x + B_2y + C_2z + D_2 = 0,
    $$

    则它们的相互位置关系的充要条件为：

    1. **相交**：$A_1 : B_1 : C_1 \neq A_2 : B_2 : C_2$；
    2. **平行**：$\dfrac{A_1}{A_2} = \dfrac{B_1}{B_2} = \dfrac{C_1}{C_2} \neq \dfrac{D_1}{D_2}$；
    3. **重合**：$\dfrac{A_1}{A_2} = \dfrac{B_1}{B_2} = \dfrac{C_1}{C_2} = \dfrac{D_1}{D_2}$。

*证明要点*：法向量 $\mathbf{n}_1 = (A_1, B_1, C_1)$ 与 $\mathbf{n}_2 = (A_2, B_2, C_2)$ 不平行等价于 $A_1:B_1:C_1 \neq A_2:B_2:C_2$，此时两平面相交；若 $\mathbf{n}_2 = \lambda \mathbf{n}_1$（$\lambda \neq 0$），则当 $D_2 = \lambda D_1$ 时两方程等价，平面重合，当 $D_2 \neq \lambda D_1$ 时方程组无解，平面平行。$\square$

!!! definition math-env numbered "定义 5.3（两平面的夹角）"
    两平面 $\pi_1$ 与 $\pi_2$ 的夹角是指它们的法向量的夹角或其补角（通常取不超过 $\frac{\pi}{2}$ 的角）。

由定义，两平面夹角 $\angle(\pi_1, \pi_2)$ 的余弦为

$$
\cos\angle(\pi_1, \pi_2) = \frac{|\mathbf{n}_1 \cdot \mathbf{n}_2|}{|\mathbf{n}_1|\,|\mathbf{n}_2|}
= \frac{|A_1A_2 + B_1B_2 + C_1C_2|}{\sqrt{A_1^2 + B_1^2 + C_1^2}\sqrt{A_2^2 + B_2^2 + C_2^2}}.
$$

特别地，两平面**垂直**的充要条件是 $\mathbf{n}_1 \cdot \mathbf{n}_2 = 0$，即 $A_1A_2 + B_1B_2 + C_1C_2 = 0$。

### 4.2 直线与平面的位置关系与夹角

设直线 $l: \mathbf{r} = \mathbf{r}_0 + t\mathbf{v}$ 与平面 $\pi: \mathbf{n} \cdot (\mathbf{r} - \mathbf{r}_1) = 0$。将直线方程代入平面方程，得关于 $t$ 的一次方程

$$
\mathbf{n} \cdot (\mathbf{r}_0 - \mathbf{r}_1) + t(\mathbf{n} \cdot \mathbf{v}) = 0.
$$

按 $\mathbf{n} \cdot \mathbf{v}$ 与 $\mathbf{n} \cdot (\mathbf{r}_0 - \mathbf{r}_1)$ 是否为零讨论解的个数，即可化为坐标判据。

!!! theorem math-env numbered "定理 5.3（直线与平面位置关系的充要条件）"
    设直线 $l$ 与平面 $\pi$ 的方程分别为

    $$
    l: \frac{x - x_0}{X} = \frac{y - y_0}{Y} = \frac{z - z_0}{Z}, \qquad
    \pi: Ax + By + Cz + D = 0,
    $$

    则它们位置关系的充要条件为：

    1. **相交**：$AX + BY + CZ \neq 0$。此时唯一交点对应的参数为

        $$
        t = -\frac{Ax_0 + By_0 + Cz_0 + D}{AX + BY + CZ},
        $$

        交点坐标为 $(x_0 + tX, y_0 + tY, z_0 + tZ)$。

    2. **平行**：$\begin{cases} AX + BY + CZ = 0, \\ Ax_0 + By_0 + Cz_0 + D \neq 0. \end{cases}$
    3. **直线在平面上**：$\begin{cases} AX + BY + CZ = 0, \\ Ax_0 + By_0 + Cz_0 + D = 0. \end{cases}$

*证明要点*：$\mathbf{n} \cdot \mathbf{v} = AX + BY + CZ$。当 $\mathbf{n} \cdot \mathbf{v} \neq 0$ 时参数 $t$ 有唯一解，即直线与平面相交于一点；当 $\mathbf{n} \cdot \mathbf{v} = 0$ 时直线方向平行于平面，此时 $l$ 落在 $\pi$ 上当且仅当定点 $P_0(x_0, y_0, z_0)$ 在 $\pi$ 上，即 $Ax_0 + By_0 + Cz_0 + D = 0$。$\square$

!!! example math-env numbered "例 5.6（直线落在平面上的参数条件）"
    求常数 $B$ 与 $C$，使直线

    $$
    l: \begin{cases}
    x + 2y - z + C = 0, \\
    3x + By - z + 2 = 0
    \end{cases}
    $$

    落在 $xOy$ 平面上。

    *解*：两平面法向量为 $\mathbf{n}_1 = (1, 2, -1)$ 与 $\mathbf{n}_2 = (3, B, -1)$，直线方向向量为

    $$
    \mathbf{v} = \mathbf{n}_1 \times \mathbf{n}_2 = (B - 2,\ -2,\ B - 6).
    $$

    在 $l$ 的方程中令 $y = 0$，由 $\begin{cases} x - z + C = 0 \\ 3x - z + 2 = 0 \end{cases}$ 解得直线上一点 $\left(\frac{C}{2} - 1,\ 0,\ \frac{3C}{2} - 1\right)$。因 $xOy$ 平面方程为 $z = 0$，法向量为 $(0, 0, 1)$，由定理 5.3 得

    $$
    \begin{cases}
    B - 6 = 0, \\
    \dfrac{3C}{2} - 1 = 0,
    \end{cases}
    $$

    解得 $B = 6$，$C = \dfrac{2}{3}$。

!!! definition math-env numbered "定义 5.4（直线与平面的夹角）"
    直线与平面的夹角是指直线与它在该平面上的垂直投影所夹的最小正角（若直线在平面上或平行于平面，夹角为 $0$；若直线与平面垂直，夹角为 $90^\circ$）。

设直线方向向量 $\mathbf{v} = (X, Y, Z)$，平面法向量 $\mathbf{n} = (A, B, C)$，则直线与平面的夹角 $\theta \in \left[0, \frac{\pi}{2}\right]$ 与 $\angle(\mathbf{v}, \mathbf{n})$ 互余（或相差 $\frac{\pi}{2}$），因而

$$
\sin\theta = \frac{|\mathbf{v} \cdot \mathbf{n}|}{|\mathbf{v}|\,|\mathbf{n}|}
= \frac{|AX + BY + CZ|}{\sqrt{X^2 + Y^2 + Z^2}\sqrt{A^2 + B^2 + C^2}}.
$$

### 4.3 两直线的位置关系、夹角与异面直线公垂线

空间中两条直线 $l_1: \mathbf{r} = \mathbf{r}_1 + t\mathbf{v}_1$ 与 $l_2: \mathbf{r} = \mathbf{r}_2 + t\mathbf{v}_2$ 有四种相互位置关系：**异面（skew）**、**相交**、**平行**与**重合**。

判断的核心在于混合积 $(\mathbf{r}_2 - \mathbf{r}_1, \mathbf{v}_1, \mathbf{v}_2)$ 与向量积 $\mathbf{v}_1 \times \mathbf{v}_2$：两直线共面当且仅当 $\mathbf{r}_2 - \mathbf{r}_1, \mathbf{v}_1, \mathbf{v}_2$ 共面，即混合积为零；在此基础上，按 $\mathbf{v}_1$ 与 $\mathbf{v}_2$ 是否平行区分相交与平行/重合。

!!! theorem math-env numbered "定理 5.4（两直线位置关系的充要条件）"
    设两直线的对称式方程为

    $$
    l_1: \frac{x - x_1}{X_1} = \frac{y - y_1}{Y_1} = \frac{z - z_1}{Z_1}, \qquad
    l_2: \frac{x - x_2}{X_2} = \frac{y - y_2}{Y_2} = \frac{z - z_2}{Z_2},
    $$

    记三阶行列式

    $$
    D = \begin{vmatrix}
    x_2 - x_1 & y_2 - y_1 & z_2 - z_1 \\
    X_1 & Y_1 & Z_1 \\
    X_2 & Y_2 & Z_2
    \end{vmatrix}.
    $$

    则两直线位置关系的充要条件如下：

    1. **异面**：$D \neq 0$；
    2. **相交**：$D = 0$，且 $X_1 : Y_1 : Z_1 \neq X_2 : Y_2 : Z_2$；
    3. **平行**：$X_1 : Y_1 : Z_1 = X_2 : Y_2 : Z_2 \neq (x_2 - x_1) : (y_2 - y_1) : (z_2 - z_1)$；
    4. **重合**：$X_1 : Y_1 : Z_1 = X_2 : Y_2 : Z_2 = (x_2 - x_1) : (y_2 - y_1) : (z_2 - z_1)$。

将向量判据与坐标判据对照汇总如下：

| 位置关系 | 向量判据 | 坐标判据 |
|---|---|---|
| 异面 | $(\mathbf{r}_2 - \mathbf{r}_1, \mathbf{v}_1, \mathbf{v}_2) \neq 0$ | $D \neq 0$ |
| 相交 | $(\mathbf{r}_2 - \mathbf{r}_1, \mathbf{v}_1, \mathbf{v}_2) = 0$ 且 $\mathbf{v}_1 \times \mathbf{v}_2 \neq \mathbf{0}$ | $D = 0$ 且 $X_1:Y_1:Z_1 \neq X_2:Y_2:Z_2$ |
| 平行 | $\mathbf{v}_1 \times \mathbf{v}_2 = \mathbf{0}$ 且 $(\mathbf{r}_2 - \mathbf{r}_1) \times \mathbf{v}_1 \neq \mathbf{0}$ | $X_1:Y_1:Z_1 = X_2:Y_2:Z_2 \neq (x_2-x_1):(y_2-y_1):(z_2-z_1)$ |
| 重合 | $\mathbf{r}_2 - \mathbf{r}_1, \mathbf{v}_1, \mathbf{v}_2$ 三向量共线 | $X_1:Y_1:Z_1 = X_2:Y_2:Z_2 = (x_2-x_1):(y_2-y_1):(z_2-z_1)$ |

!!! proposition math-env numbered "命题 5.3（两异面直线的距离与公垂线方程）"
    设 $l_1, l_2$ 为两条异面直线，公垂线 $l_0$ 的方向向量可取为 $\mathbf{v}_0 = \mathbf{v}_1 \times \mathbf{v}_2 = (X, Y, Z)$，其中

    $$
    X = \begin{vmatrix} Y_1 & Z_1 \\ Y_2 & Z_2 \end{vmatrix}, \qquad
    Y = \begin{vmatrix} Z_1 & X_1 \\ Z_2 & X_2 \end{vmatrix}, \qquad
    Z = \begin{vmatrix} X_1 & Y_1 \\ X_2 & Y_2 \end{vmatrix}.
    $$

    1. **两异面直线的距离**（即公垂线段长度）为 $\overrightarrow{P_1P_2} = \mathbf{r}_2 - \mathbf{r}_1$ 在公垂线方向 $\mathbf{v}_1 \times \mathbf{v}_2$ 上投影的绝对值：

        $$
        d = \frac{|(\mathbf{r}_2 - \mathbf{r}_1, \mathbf{v}_1, \mathbf{v}_2)|}{|\mathbf{v}_1 \times \mathbf{v}_2|}
        = \frac{|D|}{\sqrt{X^2 + Y^2 + Z^2}}.
        $$

    2. **公垂线 $l_0$ 的方程**：$l_0$ 是“过 $l_1$ 且平行于 $\mathbf{v}_1 \times \mathbf{v}_2$ 的平面”与“过 $l_2$ 且平行于 $\mathbf{v}_1 \times \mathbf{v}_2$ 的平面”的交线，故其向量式与坐标式方程分别为

        $$
        \begin{cases}
        (\mathbf{r} - \mathbf{r}_1, \mathbf{v}_1, \mathbf{v}_1 \times \mathbf{v}_2) = 0, \\
        (\mathbf{r} - \mathbf{r}_2, \mathbf{v}_2, \mathbf{v}_1 \times \mathbf{v}_2) = 0,
        \end{cases}
        $$

        $$
        \begin{cases}
        \begin{vmatrix}
        x - x_1 & y - y_1 & z - z_1 \\
        X_1 & Y_1 & Z_1 \\
        X & Y & Z
        \end{vmatrix} = 0, \\[12pt]
        \begin{vmatrix}
        x - x_2 & y - y_2 & z - z_2 \\
        X_2 & Y_2 & Z_2 \\
        X & Y & Z
        \end{vmatrix} = 0.
        \end{cases}
        $$

当 $l_1$ 与 $l_2$ 平行时，两直线之间的距离退化为一条直线上任一点到另一条直线的距离（由命题 5.2 计算）。

!!! definition math-env numbered "定义 5.5（两直线的夹角）"
    空间中两条直线 $l_1, l_2$ 的夹角是指它们的方向向量 $\mathbf{v}_1, \mathbf{v}_2$ 的夹角或其补角（通常取不超过 $\frac{\pi}{2}$ 的角），其余弦为

    $$
    \cos\theta = \frac{|\mathbf{v}_1 \cdot \mathbf{v}_2|}{|\mathbf{v}_1|\,|\mathbf{v}_2|}
    = \frac{|X_1X_2 + Y_1Y_2 + Z_1Z_2|}{\sqrt{X_1^2 + Y_1^2 + Z_1^2}\sqrt{X_2^2 + Y_2^2 + Z_2^2}}.
    $$

!!! example math-env numbered "例 5.7（求异面直线的距离与公垂线方程）"
    求两直线

    $$
    l_1: \frac{x - 2}{1} = \frac{y + 1}{-2} = \frac{z - 3}{-1}, \qquad
    l_2: \frac{x}{2} = \frac{y - 1}{-1} = \frac{z + 1}{-2}
    $$

    之间的距离及它们的公垂线方程。

    *解*：两直线的方向向量为 $\mathbf{v}_1 = (1, -2, -1)$ 与 $\mathbf{v}_2 = (2, -1, -2)$，不平行，且

    $$
    \mathbf{v}_1 \times \mathbf{v}_2 = (3, 0, 3).
    $$

    取 $l_1$ 上一点 $P_1(2, -1, 3)$ 与 $l_2$ 上一点 $P_2(0, 1, -1)$，有 $\overrightarrow{P_1P_2} = (-2, 2, -4)$。计算混合积：

    $$
    (\overrightarrow{P_1P_2}, \mathbf{v}_1, \mathbf{v}_2) = \overrightarrow{P_1P_2} \cdot (\mathbf{v}_1 \times \mathbf{v}_2) = (-2)\cdot 3 + 2\cdot 0 + (-4)\cdot 3 = -18 \neq 0,
    $$

    故 $l_1$ 与 $l_2$ 为异面直线。它们之间的距离为

    $$
    d = \frac{|(\overrightarrow{P_1P_2}, \mathbf{v}_1, \mathbf{v}_2)|}{|\mathbf{v}_1 \times \mathbf{v}_2|}
    = \frac{18}{\sqrt{3^2 + 0^2 + 3^2}} = 3\sqrt{2}.
    $$

    取公垂线方向向量 $(1, 0, 1)$（与 $\mathbf{v}_1 \times \mathbf{v}_2$ 平行），由命题 5.3 得公垂线方程为

    $$
    \begin{cases}
    \begin{vmatrix}
    x - 2 & y + 1 & z - 3 \\
    1 & -2 & -1 \\
    1 & 0 & 1
    \end{vmatrix} = 0, \\[12pt]
    \begin{vmatrix}
    x & y - 1 & z + 1 \\
    2 & -1 & -2 \\
    1 & 0 & 1
    \end{vmatrix} = 0,
    \end{cases}
    $$

    展开并化简得

    $$
    \begin{cases}
    x + y - z + 2 = 0, \\
    x + 4y - z - 5 = 0.
    \end{cases}
    $$

---

## 5. 平面束及其应用

!!! definition math-env numbered "定义 5.6（平行平面束与有轴平面束）"
    1. **平行平面束（parallel pencil of planes）**：空间中所有平行于同一张平面 $\pi: Ax + By + Cz + D = 0$ 的一族平面，其方程为

        $$
        Ax + By + Cz + \lambda = 0 \qquad (\lambda \in \mathbb{R}).
        $$

    2. **有轴平面束（axial pencil of planes）**：空间中所有通过同一条直线 $l$ 的一族平面，直线 $l$ 称为该平面束的**轴**。

!!! theorem math-env numbered "定理 5.5（有轴平面束方程）"
    设直线 $l$ 的一般方程为

    $$
    l: \begin{cases}
    A_1x + B_1y + C_1z + D_1 = 0, \\
    A_2x + B_2y + C_2z + D_2 = 0
    \end{cases}
    \qquad (A_1 : B_1 : C_1 \neq A_2 : B_2 : C_2),
    $$

    则以直线 $l$ 为轴的有轴平面束的方程为

    $$
    \lambda_1(A_1x + B_1y + C_1z + D_1) + \lambda_2(A_2x + B_2y + C_2z + D_2) = 0,
    $$

    其中 $\lambda_1, \lambda_2$ 为不全为零的任意实数。

*证明*：

1. **充分性**：将上述方程整理为

    $$
    (\lambda_1 A_1 + \lambda_2 A_2)x + (\lambda_1 B_1 + \lambda_2 B_2)y + (\lambda_1 C_1 + \lambda_2 C_2)z + (\lambda_1 D_1 + \lambda_2 D_2) = 0.
    $$

    其中 $x, y, z$ 的三个系数不能全为零；否则因 $\lambda_1, \lambda_2$ 不全为零，会推出 $A_1 : B_1 : C_1 = A_2 : B_2 : C_2$，与两平面相交矛盾。因此该方程必表示一张平面。又因直线 $l$ 上任一点的坐标都使两个括号同时为零，故该平面必通过直线 $l$。

2. **必要性**：设 $\pi$ 是任意一张通过直线 $l$ 的平面，在 $\pi$ 上取一点 $P_0(x_0, y_0, z_0) \notin l$。因 $P_0$ 不在 $l$ 上，两个数

    $$
    \lambda_1 = A_2x_0 + B_2y_0 + C_2z_0 + D_2, \qquad
    \lambda_2 = -(A_1x_0 + B_1y_0 + C_1z_0 + D_1)
    $$

    不能同时为零。由此构造的平面

    $$
    \lambda_1(A_1x + B_1y + C_1z + D_1) + \lambda_2(A_2x + B_2y + C_2z + D_2) = 0
    $$

    既通过直线 $l$，又经过点 $P_0$。因过一条直线和直线外一点的平面唯一，这张平面必与 $\pi$ 重合。$\square$

!!! remark math-env unnumbered "解题提示：单参数平面束的漏解检查"
    实际计算中，人们常将有轴平面束写成单参数形式 $(A_1x + B_1y + C_1z + D_1) + \lambda(A_2x + B_2y + C_2z + D_2) = 0$ 以减少未知数。这种写法涵盖了除 $\pi_2: A_2x + B_2y + C_2z + D_2 = 0$ 之外的所有平面，因此使用单参数形式时，务必单独检验平面 $\pi_2$ 是否也满足题目条件，避免漏解。

!!! example math-env numbered "例 5.8（利用平面束求满足夹角条件的平面）"
    求经过直线

    $$
    l: \begin{cases}
    x + 2y - z = 0, \\
    x + z + 2 = 0,
    \end{cases}
    $$

    且与平面 $\pi: -x - 2y + z - 1 = 0$ 成 $45^\circ$ 角的平面方程。

    *解*：设所求平面在以 $l$ 为轴的平面束中，其方程为

    $$
    \lambda_1(x + 2y - z) + \lambda_2(x + z + 2) = 0,
    $$

    即

    $$
    (\lambda_1 + \lambda_2)x + 2\lambda_1 y + (\lambda_2 - \lambda_1)z + 2\lambda_2 = 0,
    $$

    其中 $\lambda_1, \lambda_2$ 不全为零。其法向量为 $\mathbf{n} = (\lambda_1 + \lambda_2,\ 2\lambda_1,\ \lambda_2 - \lambda_1)$，平面 $\pi$ 的法向量为 $\mathbf{n}_0 = (-1, -2, 1)$。由夹角条件得

    $$
    \cos 45^\circ = \frac{|-(\lambda_1 + \lambda_2) - 4\lambda_1 + (\lambda_2 - \lambda_1)|}{\sqrt{6}\,\sqrt{(\lambda_1 + \lambda_2)^2 + 4\lambda_1^2 + (\lambda_2 - \lambda_1)^2}}
    = \frac{|-6\lambda_1|}{\sqrt{6}\,\sqrt{6\lambda_1^2 + 2\lambda_2^2}} = \frac{\sqrt{2}}{2}.
    $$

    两边平方整理得

    $$
    \frac{6\lambda_1^2}{6\lambda_1^2 + 2\lambda_2^2} = \frac{1}{2} \implies \lambda_2^2 = 3\lambda_1^2,
    $$

    故 $\lambda_1 : \lambda_2 = 1 : \sqrt{3}$ 或 $\lambda_1 : \lambda_2 = 1 : (-\sqrt{3})$。代回平面束方程，得所求两张平面方程为

    $$
    (1 + \sqrt{3})x + 2y + (\sqrt{3} - 1)z + 2\sqrt{3} = 0
    $$

    与

    $$
    (1 - \sqrt{3})x + 2y - (\sqrt{3} + 1)z - 2\sqrt{3} = 0.
    $$

!!! example math-env numbered "例 5.9（一般式两直线共面的充要条件）"
    证明两条由一般方程给出的直线

    $$
    l_1: \begin{cases}
    A_1x + B_1y + C_1z + D_1 = 0, \\
    A_2x + B_2y + C_2z + D_2 = 0,
    \end{cases}
    \qquad
    l_2: \begin{cases}
    A_3x + B_3y + C_3z + D_3 = 0, \\
    A_4x + B_4y + C_4z + D_4 = 0
    \end{cases}
    $$

    共面的充要条件是四阶行列式

    $$
    \begin{vmatrix}
    A_1 & B_1 & C_1 & D_1 \\
    A_2 & B_2 & C_2 & D_2 \\
    A_3 & B_3 & C_3 & D_3 \\
    A_4 & B_4 & C_4 & D_4
    \end{vmatrix} = 0.
    $$

    *证明*：分别写出过 $l_1$ 与过 $l_2$ 的有轴平面束：

    $$
    \lambda_1(A_1x + B_1y + C_1z + D_1) + \lambda_2(A_2x + B_2y + C_2z + D_2) = 0,
    $$

    $$
    \lambda_3(A_3x + B_3y + C_3z + D_3) + \lambda_4(A_4x + B_4y + C_4z + D_4) = 0,
    $$

    其中 $\lambda_1, \lambda_2$ 不全为零，$\lambda_3, \lambda_4$ 不全为零。

    **必要性**：若 $l_1$ 与 $l_2$ 共面，则存在不全为零的 $\lambda_1, \lambda_2$ 与不全为零的 $\lambda_3, \lambda_4$，使上述两方程表示同一张平面，即存在非零实数 $t$，使得左端系数成比例。令 $\mu_3 = -t\lambda_3$，$\mu_4 = -t\lambda_4$，则有齐次线性方程组

    $$
    \begin{cases}
    \lambda_1 A_1 + \lambda_2 A_2 + \mu_3 A_3 + \mu_4 A_4 = 0, \\
    \lambda_1 B_1 + \lambda_2 B_2 + \mu_3 B_3 + \mu_4 B_4 = 0, \\
    \lambda_1 C_1 + \lambda_2 C_2 + \mu_3 C_3 + \mu_4 C_4 = 0, \\
    \lambda_1 D_1 + \lambda_2 D_2 + \mu_3 D_3 + \mu_4 D_4 = 0.
    \end{cases}
    $$

    因 $(\lambda_1, \lambda_2, \mu_3, \mu_4)$ 非零，其系数行列式必为零，转置即得所证四阶行列式为零。

    **充分性**：若该四阶行列式为零，则上述关于 $(\lambda_1, \lambda_2, \mu_3, \mu_4)$ 的齐次线性方程组有非零解。此时 $(\lambda_1, \lambda_2)$ 与 $(\mu_3, \mu_4)$ 均不可能全为零：否则若 $\mu_3 = \mu_4 = 0$，则由方程组得 $(A_1, B_1, C_1, D_1)$ 与 $(A_2, B_2, C_2, D_2)$ 成比例，与 $l_1$ 的两平面相交矛盾；同理 $(\lambda_1, \lambda_2)$ 也不能全为零。取 $t = -1$，$\lambda_3 = \mu_3$，$\lambda_4 = \mu_4$，则两平面束中存在公共平面，故 $l_1$ 与 $l_2$ 共面。$\square$

---

## 参考资料

1. 盛为民、李方主编，《高等代数与解析几何》（上册），科学出版社，2024 年第 1 版，第 5 章：空间的直线和平面（第 125–154 页）。
