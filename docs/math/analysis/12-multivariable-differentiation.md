---
title: 多元函数的微分学
up: 11-limits-and-continuity-in-euclidean-space.md
tags:
  - 数学分析
  - 多元微分学
  - 隐函数定理
---

# 第12章：多元函数的微分学

!!! note math-env unnumbered "记号约定"
    本章向量默认视作列向量 $\boldsymbol{x} = (x_1, \dots, x_n)^{\mathrm{T}}$。函数 $f$ 关于第 $i$ 个变量的偏导数记为 $\frac{\partial f}{\partial x_i}$ 或 $f_{x_i}$（复合抽象函数有时记为 $f_i$）。映射 $\boldsymbol{f}: D \subset \mathbb{R}^n \to \mathbb{R}^m$ 的导数（Jacobi 矩阵）记为 $\boldsymbol{f}'(\boldsymbol{x})$ 或 $J_{\boldsymbol{f}}(\boldsymbol{x}) = \left(\frac{\partial f_i}{\partial x_j}\right)_{m \times n}$。

## 1. 偏导数与全微分

### 1.1 偏导数、方向导数与全微分

!!! definition math-env numbered "定义 12.1.1（偏导数、方向导数与全微分）"
    设 $f$ 定义在开集 $D \subset \mathbb{R}^n$ 上，$\boldsymbol{x}_0 \in D$：

    1. **偏导数**：固定其余分量，若单变量极限

        $$\frac{\partial f}{\partial x_i}(\boldsymbol{x}_0) = \lim_{\Delta x_i \to 0} \frac{f(\boldsymbol{x}_0 + \Delta x_i \boldsymbol{e}_i) - f(\boldsymbol{x}_0)}{\Delta x_i}$$

        存在，则称 $f$ 在 $\boldsymbol{x}_0$ 关于 $x_i$ 可偏导。
    2. **方向导数**：对单位方向向量 $\boldsymbol{v} = (v_1, \dots, v_n)$（$\|\boldsymbol{v}\| = 1$），若单侧极限

        $$\frac{\partial f}{\partial \boldsymbol{v}}(\boldsymbol{x}_0) = \lim_{t \to 0^+} \frac{f(\boldsymbol{x}_0 + t\boldsymbol{v}) - f(\boldsymbol{x}_0)}{t}$$

        存在，称为 $f$ 在 $\boldsymbol{x}_0$ 沿方向 $\boldsymbol{v}$ 的方向导数。
    3. **全微分**：若存在仅与 $\boldsymbol{x}_0$ 有关的常数 $A_1, \dots, A_n$，使全增量满足

        $$\Delta f = f(\boldsymbol{x}_0 + \Delta\boldsymbol{x}) - f(\boldsymbol{x}_0) = \sum_{i=1}^n A_i \Delta x_i + o(\|\Delta\boldsymbol{x}\|),$$

        则称 $f$ 在 $\boldsymbol{x}_0$ **可微**，称线性主部 $\mathrm{d}f(\boldsymbol{x}_0) = \sum_{i=1}^n A_i\,\mathrm{d}x_i$ 为全微分。

一元函数中「可导」与「可微」等价，但在多元函数中概念层级严格区分：

- **可微 $\implies$ 连续**，且 **可微 $\implies$ 偏导数及所有方向导数均存在**，此时必有 $A_i = \frac{\partial f}{\partial x_i}(\boldsymbol{x}_0)$、$\mathrm{d}f = \sum_{i=1}^n \frac{\partial f}{\partial x_i}\,\mathrm{d}x_i$，以及

    $$\frac{\partial f}{\partial \boldsymbol{v}}(\boldsymbol{x}_0) = \operatorname{grad} f(\boldsymbol{x}_0) \cdot \boldsymbol{v} = \sum_{i=1}^n \frac{\partial f}{\partial x_i}(\boldsymbol{x}_0) v_i,$$

    其中 $\operatorname{grad} f(\boldsymbol{x}_0) = \left(\frac{\partial f}{\partial x_1}(\boldsymbol{x}_0), \dots, \frac{\partial f}{\partial x_n}(\boldsymbol{x}_0)\right)$ 为**梯度**（gradient）。梯度方向是函数值增长最快的方向（最大方向导数为 $\|\operatorname{grad} f\|$），反梯度方向下降最快。
- **逆命题均不成立**：$f(x, y) = \frac{xy}{x^2 + y^2}$（原点取 $0$）在原点可偏导但不连续；$f(x, y) = \frac{2xy^3}{x^2 + y^4}$（原点取 $0$）在原点连续且沿一切方向的方向导数都为 $0$，但沿抛物线 $\Delta x = \Delta y^2$ 检验知其仍不可微。

!!! theorem math-env numbered "定理 12.1.1（可微的充分条件）"
    若 $f$ 在 $\boldsymbol{x}_0$ 的某邻域内存在各一阶偏导数，且这些偏导数在 $\boldsymbol{x}_0$ 处**连续**，则 $f$ 在 $\boldsymbol{x}_0$ 处可微。

*证明要点*（二元情形）：将增量拆为 $[f(x_0+\Delta x, y_0+\Delta y) - f(x_0, y_0+\Delta y)] + [f(x_0, y_0+\Delta y) - f(x_0, y_0)]$，分别应用一元 Lagrange 中值定理，再利用 $f_x, f_y$ 在 $(x_0, y_0)$ 处的连续性即得 $f_x(x_0, y_0)\Delta x + f_y(x_0, y_0)\Delta y + o(\sqrt{\Delta x^2 + \Delta y^2})$。

### 1.2 高阶偏导数、高阶微分与向量值函数的导数

混合偏导数一般依赖于求导次序（反例：$f(x, y) = xy\frac{x^2 - y^2}{x^2 + y^2}$ 在原点取 $0$，有 $f_{xy}(0, 0) = -1 \ne 1 = f_{yx}(0, 0)$），但在连续性条件下可交换：

!!! theorem math-env numbered "定理 12.1.2（混合偏导数相等定理）"
    若二元函数 $f(x, y)$ 的两个混合偏导数 $f_{xy}$ 与 $f_{yx}$ 在点 $(x_0, y_0)$ 处连续，则 $f_{xy}(x_0, y_0) = f_{yx}(x_0, y_0)$。

当 $x_1, \dots, x_n$ 为**自变量**时（从而 $\mathrm{d}^2 x_i = 0$），$k$ 阶微分可用算子幂形式简洁表示：

$$\mathrm{d}^k u = \left(\mathrm{d}x_1 \frac{\partial}{\partial x_1} + \dots + \mathrm{d}x_n \frac{\partial}{\partial x_n}\right)^k u.$$

对向量值函数 $\boldsymbol{y} = \boldsymbol{f}(\boldsymbol{x}) = (f_1(\boldsymbol{x}), \dots, f_m(\boldsymbol{x}))^{\mathrm{T}}$：$\boldsymbol{f}$ 在 $\boldsymbol{x}_0$ 处可微当且仅当其每个分量函数 $f_i$ 在 $\boldsymbol{x}_0$ 处可微，且微分公式在矩阵形式下与一元情形完全统一：

$$\mathrm{d}\boldsymbol{y} = \boldsymbol{f}'(\boldsymbol{x}_0)\,\mathrm{d}\boldsymbol{x} = J_{\boldsymbol{f}}(\boldsymbol{x}_0)\,\mathrm{d}\boldsymbol{x}.$$

---

## 2. 多元复合函数的求导法则

!!! theorem math-env numbered "定理 12.2.1（链式法则）"
    设 $\boldsymbol{g}: D_g \subset \mathbb{R}^n \to \mathbb{R}^k$ 在 $\boldsymbol{x}_0$ 处可导（分量可偏导），$\boldsymbol{f}: D_f \subset \mathbb{R}^k \to \mathbb{R}^m$ 在 $\boldsymbol{u}_0 = \boldsymbol{g}(\boldsymbol{x}_0)$ 处可微，则复合映射 $\boldsymbol{f} \circ \boldsymbol{g}$ 在 $\boldsymbol{x}_0$ 处可导，其 Jacobi 矩阵满足

    $$(\boldsymbol{f} \circ \boldsymbol{g})'(\boldsymbol{x}_0) = \boldsymbol{f}'(\boldsymbol{u}_0)\cdot \boldsymbol{g}'(\boldsymbol{x}_0).$$

    对标量函数 $z = f(y_1, \dots, y_m)$ 与 $y_j = y_j(x_1, \dots, x_n)$，按分量写开即

    $$\frac{\partial z}{\partial x_i} = \sum_{j=1}^m \frac{\partial z}{\partial y_j} \frac{\partial y_j}{\partial x_i}, \qquad i = 1, \dots, n.$$

注意定理中外层函数「可微」不可减弱为「可偏导」（如 $f(x, y) = \frac{2xy^3}{x^2 + y^4}$ 沿 $x = t^2, y = t$ 复合得 $z = t$，真实导数为 $1$，而盲目套用链式法则得 $0$）。

由链式法则立得**一阶全微分的形式不变性**：无论 $\boldsymbol{y}$ 是自变量还是中间变量 $\boldsymbol{y} = \boldsymbol{g}(\boldsymbol{x})$，恒有

$$\mathrm{d}z = \boldsymbol{f}'(\boldsymbol{y})\,\mathrm{d}\boldsymbol{y} = \sum_{j=1}^m \frac{\partial z}{\partial y_j}\,\mathrm{d}y_j.$$

但**高阶微分不具有形式不变性**。当 $x, y$ 为中间变量时，二阶微分多出二阶项：

$$\mathrm{d}^2 z = \frac{\partial^2 z}{\partial x^2}\mathrm{d}x^2 + 2\frac{\partial^2 z}{\partial x\partial y}\mathrm{d}x\mathrm{d}y + \frac{\partial^2 z}{\partial y^2}\mathrm{d}y^2 + \frac{\partial z}{\partial x}\mathrm{d}^2 x + \frac{\partial z}{\partial y}\mathrm{d}^2 y.$$

---

## 3. 中值定理和 Taylor 公式

若连接区域 $D \subset \mathbb{R}^n$ 中任意两点的线段完全含于 $D$，称 $D$ 为**凸区域**。对辅助一元函数 $\varphi(t) = f(\boldsymbol{x}_0 + t\Delta\boldsymbol{x})$（$t \in [0, 1]$）应用一元 Lagrange 中值定理与一元 Taylor 公式，即得高维推广：

!!! theorem math-env numbered "定理 12.3.1（多元中值定理与 Taylor 公式）"
    1. **多元中值定理**：设 $f$ 在凸区域 $D \subset \mathbb{R}^n$ 上可微，则对 $D$ 内任意 $\boldsymbol{x}_0, \boldsymbol{x}_0 + \Delta\boldsymbol{x}$，存在 $\theta \in (0, 1)$ 使

        $$f(\boldsymbol{x}_0 + \Delta\boldsymbol{x}) - f(\boldsymbol{x}_0) = \sum_{i=1}^n f_{x_i}(\boldsymbol{x}_0 + \theta\Delta\boldsymbol{x})\,\Delta x_i.$$

        **推论**：若连通开区域 $D$ 上 $f$ 的全部一阶偏导数恒为零，则 $f$ 在 $D$ 上恒为常数。
    2. **多元 Taylor 公式**：设 $f$ 在 $\boldsymbol{x}_0$ 的某邻域内有 $k + 1$ 阶连续偏导数，则存在 $\theta \in (0, 1)$ 使

        $$f(\boldsymbol{x}_0 + \Delta\boldsymbol{x}) = f(\boldsymbol{x}_0) + \sum_{p=1}^k \frac{1}{p!}\left(\sum_{i=1}^n \Delta x_i \frac{\partial}{\partial x_i}\right)^p f(\boldsymbol{x}_0) + R_k,$$

        其中 Lagrange 余项为 $R_k = \frac{1}{(k+1)!}\left(\sum_{i=1}^n \Delta x_i \frac{\partial}{\partial x_i}\right)^{k+1} f(\boldsymbol{x}_0 + \theta\Delta\boldsymbol{x})$，Peano 余项为 $R_k = o(\|\Delta\boldsymbol{x}\|^k)$。

---

## 4. 隐函数与逆映射定理

### 4.1 单个方程与方程组的隐函数存在定理

!!! theorem math-env numbered "定理 12.4.1（多元隐函数存在定理：单个方程）"
    设 $F(\boldsymbol{x}, y) = F(x_1, \dots, x_n, y)$ 在点 $(\boldsymbol{x}_0, y_0)$ 的某闭长方体邻域内连续且有连续的一阶偏导数，满足 $F(\boldsymbol{x}_0, y_0) = 0$ 且 **$F_y(\boldsymbol{x}_0, y_0) \ne 0$**，则在 $(\boldsymbol{x}_0, y_0)$ 的某邻域内，方程 $F(\boldsymbol{x}, y) = 0$ 唯一确定连续可微的隐函数 $y = f(\boldsymbol{x})$（满足 $y_0 = f(\boldsymbol{x}_0)$），且

    $$\frac{\partial y}{\partial x_i} = -\frac{F_{x_i}(\boldsymbol{x}, y)}{F_y(\boldsymbol{x}, y)}, \qquad i = 1, \dots, n.$$

*证明思路*：不妨设 $F_y(\boldsymbol{x}_0, y_0) > 0$，由连续性在局部闭矩形上恒有 $F_y > 0$。沿竖直方向用零点存在定理与严格单调性得到唯一解 $y = f(\boldsymbol{x})$；连续性用同法缩窄 $\varepsilon$ 邻域证得；偏导数公式对 $F(\boldsymbol{x} + \Delta x_i \boldsymbol{e}_i, y + \Delta y) - F(\boldsymbol{x}, y) = 0$ 用多元中值定理取极限即得。

!!! theorem math-env numbered "定理 12.4.2（向量值隐函数存在定理：方程组）"
    设 $m$ 个 $n + m$ 元函数 $F_1(\boldsymbol{x}, \boldsymbol{y}), \dots, F_m(\boldsymbol{x}, \boldsymbol{y})$ 在 $(\boldsymbol{x}_0, \boldsymbol{y}_0)$ 的某闭邻域内连续且具有连续一阶偏导数，满足 $F_i(\boldsymbol{x}_0, \boldsymbol{y}_0) = 0$（$i = 1, \dots, m$），且在 $(\boldsymbol{x}_0, \boldsymbol{y}_0)$ 处 **Jacobi 行列式**

    $$\frac{\partial(F_1, \dots, F_m)}{\partial(y_1, \dots, y_m)} = \det\left(\frac{\partial F_i}{\partial y_j}\right)_{m \times m} \ne 0,$$

    则在局部唯一确定连续可微的向量值隐函数 $\boldsymbol{y} = \boldsymbol{f}(\boldsymbol{x})$（满足 $\boldsymbol{y}_0 = \boldsymbol{f}(\boldsymbol{x}_0)$），其导数矩阵为

    $$\frac{\partial \boldsymbol{y}}{\partial \boldsymbol{x}} = -\left(\frac{\partial \boldsymbol{F}}{\partial \boldsymbol{y}}\right)^{-1} \frac{\partial \boldsymbol{F}}{\partial \boldsymbol{x}}.$$

    按 Cramer 法则展开的分量形式为 $\frac{\partial y_k}{\partial x_j} = -\frac{\partial(F_1, \dots, F_m)/\partial(y_1, \dots, y_{k-1}, x_j, y_{k+1}, \dots, y_m)}{\partial(F_1, \dots, F_m)/\partial(y_1, \dots, y_m)}$。

### 4.2 逆映射定理与开映射推论

!!! theorem math-env numbered "定理 12.4.3（逆映射定理）"
    设开集 $D \subset \mathbb{R}^n$ 上的映射 $\boldsymbol{y} = \boldsymbol{f}(\boldsymbol{x})$ 具有连续导数，$\boldsymbol{x}_0 \in D$，$\boldsymbol{y}_0 = \boldsymbol{f}(\boldsymbol{x}_0)$。若在 $\boldsymbol{x}_0$ 处 Jacobi 行列式 $\det \boldsymbol{f}'(\boldsymbol{x}_0) \ne 0$，则在 $\boldsymbol{y}_0$ 的某邻域 $O(\boldsymbol{y}_0, \rho)$ 上存在连续可微的局部逆映射 $\boldsymbol{x} = \boldsymbol{g}(\boldsymbol{y})$，满足 $\boldsymbol{g}(\boldsymbol{y}_0) = \boldsymbol{x}_0$ 且

    $$\boldsymbol{g}'(\boldsymbol{y}) = [\boldsymbol{f}'(\boldsymbol{g}(\boldsymbol{y}))]^{-1}, \qquad \frac{\partial(x_1, \dots, x_n)}{\partial(y_1, \dots, y_n)} \cdot \frac{\partial(y_1, \dots, y_n)}{\partial(x_1, \dots, x_n)} = 1.$$

    **推论（开映射性）**：若 $C^1$ 映射 $\boldsymbol{f}: D \to \mathbb{R}^n$ 的 Jacobi 行列式在开集 $D$ 上恒不为零，则像集 $\boldsymbol{f}(D)$ 必为开集。

---

## 5. 偏导数在几何中的应用

空间光滑曲线与光滑曲面在点 $P_0(x_0, y_0, z_0)$ 处的切线、法平面、切平面与法线公式汇总如下：

| 几何对象与表示形式 | 核心方向向量（切向量 $\boldsymbol{\tau}$ 或法向量 $\boldsymbol{n}$） | 几何方程 |
| :--- | :--- | :--- |
| 参数曲线 $\boldsymbol{r}(t) = (x(t), y(t), z(t))$ | 切向量 $\boldsymbol{\tau} = (x'(t_0), y'(t_0), z'(t_0))$ | 切线：$\dfrac{x-x_0}{x'} = \dfrac{y-y_0}{y'} = \dfrac{z-z_0}{z'}$；法平面：$\boldsymbol{\tau} \cdot (\boldsymbol{x} - \boldsymbol{x}_0) = 0$ |
| 交线 $F(x,y,z)=0,\ G(x,y,z)=0$ | 切向量 $\boldsymbol{\tau} = \operatorname{grad} F \times \operatorname{grad} G = \left(\dfrac{\partial(F,G)}{\partial(y,z)}, \dfrac{\partial(F,G)}{\partial(z,x)}, \dfrac{\partial(F,G)}{\partial(x,y)}\right)$ | 法平面由 $\operatorname{grad} F(P_0)$ 与 $\operatorname{grad} G(P_0)$ 张成 |
| 隐式曲面 $F(x,y,z) = 0$ | 法向量 $\boldsymbol{n} = \operatorname{grad} F(P_0) = (F_x, F_y, F_z)$ | 切平面：$\boldsymbol{n}\cdot(\boldsymbol{x} - \boldsymbol{x}_0) = 0$；法线：$\dfrac{x-x_0}{F_x} = \dfrac{y-y_0}{F_y} = \dfrac{z-z_0}{F_z}$ |
| 显式曲面 $z = f(x, y)$ | 法向量 $\boldsymbol{n} = (f_x, f_y, -1)$ | 切平面：$f_x(x - x_0) + f_y(y - y_0) - (z - z_0) = 0$ |
| 参数曲面 $\boldsymbol{r}(u, v) = (x, y, z)$ | 法向量 $\boldsymbol{n} = \boldsymbol{r}_u \times \boldsymbol{r}_v = \left(\dfrac{\partial(y,z)}{\partial(u,v)}, \dfrac{\partial(z,x)}{\partial(u,v)}, \dfrac{\partial(x,y)}{\partial(u,v)}\right)$ | 切平面：$\boldsymbol{n}\cdot(\boldsymbol{x} - \boldsymbol{x}_0) = 0$ |

两条曲线在交点处的夹角定义为两切向量之夹角；两张曲面在交线上一点的夹角定义为两法向量之夹角（法向量正交即曲面正交）。

---

## 6. 无条件极值

### 6.1 极值的必要条件与二阶充分条件

!!! theorem math-env numbered "定理 12.6.1（极值的必要条件与 Hessian 充分条件）"
    设 $f$ 定义在开区域 $D \subset \mathbb{R}^n$ 上，$\boldsymbol{x}_0 \in D$：

    1. **必要条件（Fermat 引理）**：若 $\boldsymbol{x}_0$ 为极值点且 $f$ 在 $\boldsymbol{x}_0$ 可偏导，则 $\boldsymbol{x}_0$ 必为**驻点**，即 $\operatorname{grad} f(\boldsymbol{x}_0) = \mathbf{0}$。
    2. **二阶充分条件**：设 $\boldsymbol{x}_0$ 为驻点，且 $f$ 在 $\boldsymbol{x}_0$ 附近具有二阶连续偏导数，记 Hessian 矩阵 $H_f(\boldsymbol{x}_0) = \left(f_{x_i x_j}(\boldsymbol{x}_0)\right)_{n \times n}$ 及其二次型 $g(\boldsymbol{\zeta}) = \boldsymbol{\zeta}^{\mathrm{T}} H_f(\boldsymbol{x}_0) \boldsymbol{\zeta}$：
        - 若 $H_f(\boldsymbol{x}_0)$ **正定**（各阶顺序主子式 $\det A_k > 0$），则 $f(\boldsymbol{x}_0)$ 为**极小值**；
        - 若 $H_f(\boldsymbol{x}_0)$ **负定**（$(-1)^k \det A_k > 0$），则 $f(\boldsymbol{x}_0)$ 为**极大值**；
        - 若 $H_f(\boldsymbol{x}_0)$ **不定**，则 $\boldsymbol{x}_0$ 不是极值点（鞍点）；
        - 若 $H_f(\boldsymbol{x}_0)$ 半定且退化，需进一步用高阶项或直接分析判定。

二元情形特例：记 $A = f_{xx}(x_0, y_0), B = f_{xy}(x_0, y_0), C = f_{yy}(x_0, y_0)$ 与 $H = AC - B^2$。当 $H > 0$ 时，$A > 0$ 为极小值、$A < 0$ 为极大值；当 $H < 0$ 时非极值；$H = 0$ 时不定。

### 6.2 最值与最小二乘法

- **闭区域上的最值**：先求区域内部的驻点与不可偏导点，再求边界上的最值（可化为低维或条件极值问题），最后比较全部候选点函数值。
- **线性最小二乘法**：给定数据 $(x_i, y_i)$（$i = 1, \dots, n$），极小化误差平方和 $Q(a, b) = \sum_{i=1}^n (y_i - a x_i - b)^2$，由 $\frac{\partial Q}{\partial a} = \frac{\partial Q}{\partial b} = 0$ 得正规方程组

    $$\begin{pmatrix} \sum x_i^2 & \sum x_i \\ \sum x_i & n \end{pmatrix} \begin{pmatrix} a \\ b \end{pmatrix} = \begin{pmatrix} \sum x_i y_i \\ \sum y_i \end{pmatrix}.$$

---

## 7. 条件极值问题与 Lagrange 乘数法

考虑求目标函数 $f(x_1, \dots, x_n)$ 在 $m$（$m < n$）个等式约束 $g_i(x_1, \dots, x_n) = 0$（$i = 1, \dots, m$）下的极值，设 $f, g_i \in C^1$ 且约束 Jacobi 矩阵 $\left(\frac{\partial g_i}{\partial x_j}\right)_{m \times n}$ 在约束集上恒满秩（秩为 $m$）。

!!! theorem math-env numbered "定理 12.7.1（Lagrange 乘数法）"
    1. **必要条件**：若 $\boldsymbol{x}_0$ 是上述条件极值点，则必存在常数（Lagrange 乘数）$\lambda_1, \dots, \lambda_m$，使在 $\boldsymbol{x}_0$ 处

        $$\operatorname{grad} f(\boldsymbol{x}_0) = \sum_{i=1}^m \lambda_i \operatorname{grad} g_i(\boldsymbol{x}_0).$$

        等价地，构造 **Lagrange 函数** $L(\boldsymbol{x}, \boldsymbol{\lambda}) = f(\boldsymbol{x}) - \sum_{i=1}^m \lambda_i g_i(\boldsymbol{x})$，条件极值点必满足由 $n + m$ 个方程组成的驻点方程组 $\frac{\partial L}{\partial x_k} = 0$（$k = 1, \dots, n$）与 $g_l = 0$（$l = 1, \dots, m$）。
    2. **充分条件**（定理 12.7.2）：若 $(\boldsymbol{x}_0, \boldsymbol{\lambda}_0)$ 满足上述方程组，且矩阵 $\left(\frac{\partial^2 L}{\partial x_k \partial x_l}(\boldsymbol{x}_0, \boldsymbol{\lambda}_0)\right)_{n \times n}$ 为正定（负定）矩阵（实际上只需限制在约束切空间上正定或负定），则 $\boldsymbol{x}_0$ 为条件极小（大）值点。

*几何解释*（$n = 3, m = 2$）：约束 $G = 0, H = 0$ 确定空间曲线；极值点处目标函数沿曲线切向量的方向导数为 $0$，即 $\operatorname{grad} f$ 落在曲线法平面内，从而可由法平面的基 $\operatorname{grad} G$ 与 $\operatorname{grad} H$ 线性表出。

利用 Lagrange 乘数法可简洁证明**平均值不等式**：在约束 $\sum_{i=1}^n x_i = 1$（$x_i > 0$）下极大化 $g(\boldsymbol{x}) = \sum_{i=1}^n \ln x_i$，解得唯一极大值点 $x_i = \frac{1}{n}$，故 $\prod_{i=1}^n x_i \leqslant \left(\frac{1}{n}\right)^n$，标准化即得 $\sqrt[n]{y_1 \cdots y_n} \leqslant \frac{y_1 + \dots + y_n}{n}$。

---

## 相关笔记

- 常微分方程的[一阶常微分方程](../ode/02-first-order-ode.md)中的全微分方程与隐式通解对应这里的多元微分与隐函数定理。
- 数值代数的[最小二乘问题](../numalg/04-least-squares.md)从线性代数视角处理了二次目标函数的极值条件。

---

## 参考资料

1. 陈纪修、於崇华、金路：《数学分析》（第三版，下册），高等教育出版社，第十二章「多元函数的微分学」。
