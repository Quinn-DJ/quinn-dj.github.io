---
title: 曲线积分、曲面积分与场论
up: 13-multiple-integrals.md
tags:
  - 数学分析
  - 曲线积分
  - 曲面积分
  - 场论
---

# 第14章：曲线积分、曲面积分与场论

!!! note math-env unnumbered "记号约定"
    本章向量默认用粗体表示，如 $\boldsymbol{r}(t) = (x(t), y(t), z(t))$、$\boldsymbol{i}, \boldsymbol{j}, \boldsymbol{k}$ 为 $\mathbb{R}^3$ 的标准正交基，向量的 Euclid 模记作 $\|\boldsymbol{v}\|$。定向曲线 $L$ 的单位切向量记作 $\boldsymbol{\tau} = (\cos\alpha, \cos\beta, \cos\gamma)$，定向曲面 $\Sigma$ 的单位法向量记作 $\boldsymbol{n} = (\cos\alpha, \cos\beta, \cos\gamma)$；区域 $D$、$\Omega$ 或曲面 $\Sigma$ 的边界分别记作 $\partial D$、$\partial \Omega$、$\partial \Sigma$。

---

## 1. 第一类曲线积分与第一类曲面积分

### 1.1 第一类曲线积分

!!! definition math-env numbered "定义 14.1.1（第一类曲线积分）"
    设 $L$ 是空间 $\mathbb{R}^3$ 上一条可求长的连续曲线，端点为 $A, B$，函数 $f(x, y, z)$ 在 $L$ 上有界。令 $A = P_0, B = P_n$，沿 $L$ 从 $A$ 到 $B$ 顺次插入分点 $P_1, P_2, \dots, P_{n-1}$，记小弧段 $P_{i-1}P_i$ 的弧长为 $\Delta s_i$，并在每段上任取一点 $(\xi_i, \eta_i, \zeta_i)$（$i = 1, 2, \dots, n$）。若当 $\lambda = \max_{1 \leqslant i \leqslant n} \Delta s_i \to 0$ 时，积分和 $\sum_{i=1}^n f(\xi_i, \eta_i, \zeta_i)\,\Delta s_i$ 存在与分点及取点方式均无关的极限，则称该极限为 $f(x, y, z)$ 在 $L$ 上的**第一类曲线积分**（line integral of the first kind），记为

    $$
    \int_L f(x, y, z)\,\mathrm{d}s = \lim_{\lambda \to 0} \sum_{i=1}^n f(\xi_i, \eta_i, \zeta_i)\,\Delta s_i.
    $$

第一类曲线积分与曲线 $L$ 的定向无关，且满足线性性与路径可加性：若 $L$ 分为 $L_1, L_2$，则

$$
\int_L (\alpha f + \beta g)\,\mathrm{d}s = \alpha \int_L f\,\mathrm{d}s + \beta \int_L g\,\mathrm{d}s, \qquad \int_L f\,\mathrm{d}s = \int_{L_1} f\,\mathrm{d}s + \int_{L_2} f\,\mathrm{d}s.
$$

!!! theorem math-env numbered "定理 14.1.1（第一类曲线积分的计算）"
    设光滑曲线 $L$ 的参数方程为 $x = x(t), y = y(t), z = z(t)$（$\alpha \leqslant t \leqslant \beta$），其中 $x, y, z \in C^1[\alpha, \beta]$ 且 $x'(t), y'(t), z'(t)$ 不同时为零。若 $f(x, y, z)$ 在 $L$ 上连续，则第一类曲线积分存在，且

    $$
    \int_L f(x, y, z)\,\mathrm{d}s = \int_\alpha^\beta f\bigl(x(t), y(t), z(t)\bigr)\sqrt{x'^2(t) + y'^2(t) + z'^2(t)}\,\mathrm{d}t.
    $$

*证明*：记右端定积分为 $I$，$L$ 的总弧长为 $s$。对应于 $L$ 上的分点 $P_i = \bigl(x(t_i), y(t_i), z(t_i)\bigr)$（$\alpha = t_0 < t_1 < \dots < t_n = \beta$），小弧段弧长为 $\Delta s_i = \int_{t_{i-1}}^{t_i} \|\boldsymbol{r}'(t)\|\,\mathrm{d}t$。对任取的 $\xi_i \in [t_{i-1}, t_i]$，作积分和 $\sigma = \sum_{i=1}^n f(\boldsymbol{r}(\xi_i))\,\Delta s_i$，则

$$
\sigma - I = \sum_{i=1}^n \int_{t_{i-1}}^{t_i} \bigl[f(\boldsymbol{r}(\xi_i)) - f(\boldsymbol{r}(t))\bigr]\|\boldsymbol{r}'(t)\|\,\mathrm{d}t.
$$

因 $f$ 在紧集 $L$ 上连续从而一致连续，对任意 $\varepsilon > 0$，当 $\lambda = \max \Delta s_i$ 充分小时，$f$ 在每个弧段 $P_{i-1}P_i$ 上的振幅均小于 $\varepsilon / s$，于是

$$
|\sigma - I| < \frac{\varepsilon}{s} \int_\alpha^\beta \|\boldsymbol{r}'(t)\|\,\mathrm{d}t = \varepsilon,
$$

故 $\lim_{\lambda \to 0} \sigma = I$。$\square$

对平面光滑曲线 $y = y(x)$（$a \leqslant x \leqslant b$），公式简化为 $\int_L f(x, y)\,\mathrm{d}s = \int_a^b f(x, y(x))\sqrt{1 + y'^2(x)}\,\mathrm{d}x$。分段光滑曲线按各光滑段相加即可。

!!! example math-env numbered "例 14.1.1（对称性与曲线方程化简）"
    计算 $I = \int_L (x^2 + y^2 + 2z)\,\mathrm{d}s$，其中 $L$ 为球面 $x^2 + y^2 + z^2 = a^2$ 与平面 $x + y + z = 0$ 的交线。

    *解*：由轮换对称性，$\int_L x^2\,\mathrm{d}s = \int_L y^2\,\mathrm{d}s = \int_L z^2\,\mathrm{d}s = \frac{1}{3}\int_L (x^2 + y^2 + z^2)\,\mathrm{d}s$。在 $L$ 上有 $x^2 + y^2 + z^2 = a^2$，且 $L$ 是半径为 $a$ 的大圆（弧长 $2\pi a$），故 $\int_L x^2\,\mathrm{d}s = \int_L y^2\,\mathrm{d}s = \frac{2}{3}\pi a^3$。同理 $\int_L x\,\mathrm{d}s = \int_L y\,\mathrm{d}s = \int_L z\,\mathrm{d}s = \frac{1}{3}\int_L (x + y + z)\,\mathrm{d}s = 0$。从而 $I = \frac{4}{3}\pi a^3$。

### 1.2 光滑曲面的面积与 Schwarz 反例

设简单曲面 $\Sigma$ 由一一对应映射 $\boldsymbol{r}(u, v) = \bigl(x(u, v), y(u, v), z(u, v)\bigr)$（$(u, v) \in D$）给出，其中 $D \subset \mathbb{R}^2$ 是具分段光滑边界的有界闭区域，$x, y, z$ 具有连续偏导数，且 Jacobi 矩阵

$$
\boldsymbol{J} = \begin{pmatrix} x_u & x_v \\ y_u & y_v \\ z_u & z_v \end{pmatrix}
$$

处处满秩（即切向量 $\boldsymbol{r}_u, \boldsymbol{r}_v$ 线性无关，法向量 $\boldsymbol{r}_u \times \boldsymbol{r}_v \neq \boldsymbol{0}$），称 $\Sigma$ 为**光滑曲面**（smooth surface）。参数小矩形 $[u_0, u_0 + \Delta u] \times [v_0, v_0 + \Delta v]$ 在切平面上的线性近似是以 $\boldsymbol{r}_u \Delta u$ 与 $\boldsymbol{r}_v \Delta v$ 为邻边的平行四边形，面积为 $\|\boldsymbol{r}_u \times \boldsymbol{r}_v\|\,\Delta u\Delta v$，由此引出面积微元 $\mathrm{d}S = \|\boldsymbol{r}_u \times \boldsymbol{r}_v\|\,\mathrm{d}u\mathrm{d}v$。

!!! theorem math-env numbered "定理 14.1.2（曲面面积的 Gauss 公式）"
    满足上述条件的光滑曲面 $\Sigma$ 的面积为

    $$
    S = \iint_D \|\boldsymbol{r}_u \times \boldsymbol{r}_v\|\,\mathrm{d}u\mathrm{d}v = \iint_D \sqrt{EG - F^2}\,\mathrm{d}u\mathrm{d}v,
    $$

    其中 $E, F, G$ 称为曲面的 **Gauss 系数**（第一基本形式系数）：

    $$
    E = \boldsymbol{r}_u \cdot \boldsymbol{r}_u, \qquad F = \boldsymbol{r}_u \cdot \boldsymbol{r}_v, \qquad G = \boldsymbol{r}_v \cdot \boldsymbol{r}_v.
    $$

*证明*：展开叉积 $\boldsymbol{r}_u \times \boldsymbol{r}_v = \left(\frac{\partial(y,z)}{\partial(u,v)}, \frac{\partial(z,x)}{\partial(u,v)}, \frac{\partial(x,y)}{\partial(u,v)}\right)$，直接验证 Lagrange 恒等式即得

$$
\|\boldsymbol{r}_u \times \boldsymbol{r}_v\|^2 = \left[\frac{\partial(y,z)}{\partial(u,v)}\right]^2 + \left[\frac{\partial(z,x)}{\partial(u,v)}\right]^2 + \left[\frac{\partial(x,y)}{\partial(u,v)}\right]^2 = EG - F^2. \quad \square
$$

两种常见特例：

1. **显式曲面** $z = f(x, y)$（$(x, y) \in D$，$f \in C^1(D)$）：$EG - F^2 = 1 + f_x^2 + f_y^2$，故

    $$
    S = \iint_D \sqrt{1 + f_x^2(x, y) + f_y^2(x, y)}\,\mathrm{d}x\mathrm{d}y.
    $$

2. **隐式曲面** $H(x, y, z) = 0$（$H \in C^1$，$H_z \neq 0$ 且向 $xy$ 平面投影一一对应到 $D$）：由隐函数求导 $f_x = -H_x/H_z, f_y = -H_y/H_z$，得

    $$
    S = \iint_D \frac{\|\operatorname{grad} H\|}{|H_z|}\,\mathrm{d}x\mathrm{d}y.
    $$

!!! remark math-env numbered "注 14.1.1（Schwarz 内接多面形反例）"
    光滑曲线的弧长可以定义为内接折线长度的极限，但曲面面积**不能**定义为内接多面形面积的极限。取半径为 $r$、高为 $h$ 的圆柱面（面积 $2\pi r h$），将底圆 $m$ 等分、高 $n$ 等分并交错连结成 $2mn$ 个全等等腰三角形（Schwarz 灯笼），总面积为

    $$
    S_{mn} = 2\pi r h \left(\frac{\sin \frac{\pi}{m}}{\frac{\pi}{m}}\right) \sqrt{\frac{\pi^4 r^2}{4h^2}\left(\frac{\sin \frac{\pi}{2m}}{\frac{\pi}{2m}}\right)^4 \frac{n^2}{m^4} + 1}.
    $$

    当 $m, n \to \infty$ 时，所有三角形直径均趋于 $0$，但若 $n/m^2 \to l \in [0, +\infty]$，则 $S_{mn} \to 2\pi r\sqrt{\frac{\pi^4 r^2 l^2}{4} + h^2}$。仅当 $l = 0$（等价于三角形所在平面与母线夹角 $\theta$ 满足 $\tan\theta \to 0$，即内接面片趋于切平面）时，极限才等于 $2\pi r h$；若 $l > 0$ 则极限严格偏大，若 $n/m^2 \to +\infty$ 则发散。

### 1.3 第一类曲面积分

!!! definition math-env numbered "定义 14.1.2（第一类曲面积分）"
    设 $\Sigma$ 为有界光滑（或分片光滑）曲面，$f(x, y, z)$ 在 $\Sigma$ 上有界。用光滑曲线网将 $\Sigma$ 分成 $n$ 片小曲面 $\Delta\Sigma_1, \dots, \Delta\Sigma_n$，面积记作 $\Delta S_i$，在每片上任取一点 $(\xi_i, \eta_i, \zeta_i)$。若当最大直径 $\lambda \to 0$ 时，和式 $\sum_{i=1}^n f(\xi_i, \eta_i, \zeta_i)\,\Delta S_i$ 存在与分法和取点均无关的极限，则称该极限为 $f$ 在 $\Sigma$ 上的**第一类曲面积分**（surface integral of the first kind），记为

    $$
    \iint_\Sigma f(x, y, z)\,\mathrm{d}S = \lim_{\lambda \to 0} \sum_{i=1}^n f(\xi_i, \eta_i, \zeta_i)\,\Delta S_i.
    $$

第一类曲面积分同样与曲面定向无关，具有线性性与曲面可加性。对参数光滑曲面 $\boldsymbol{r}(u, v)$（$(u, v) \in D$）及连续函数 $f$，计算公式为

$$
\iint_\Sigma f(x, y, z)\,\mathrm{d}S = \iint_D f\bigl(x(u, v), y(u, v), z(u, v)\bigr)\sqrt{EG - F^2}\,\mathrm{d}u\mathrm{d}v.
$$

特别地，若 $\Sigma: z = z(x, y)$（$(x, y) \in D$），则 $\iint_\Sigma f(x, y, z)\,\mathrm{d}S = \iint_D f(x, y, z(x, y))\sqrt{1 + z_x^2 + z_y^2}\,\mathrm{d}x\mathrm{d}y$。

!!! example math-env numbered "例 14.1.2（椭球面上的第一类曲面积分）"
    计算 $I = \iint_\Sigma \sqrt{\frac{x^2}{a^4} + \frac{y^2}{b^4} + \frac{z^2}{c^4}}\,\mathrm{d}S$，其中 $\Sigma$ 为椭球面 $\frac{x^2}{a^2} + \frac{y^2}{b^2} + \frac{z^2}{c^2} = 1$（$a, b, c > 0$）。

    *解*：取参数方程 $x = a\sin\varphi\cos\theta, y = b\sin\varphi\sin\theta, z = c\cos\varphi$（$0 \leqslant \theta \leqslant 2\pi, 0 \leqslant \varphi \leqslant \pi$），算得

    $$
    \sqrt{EG - F^2} = abc\sin\varphi\sqrt{\frac{\sin^2\varphi\cos^2\theta}{a^2} + \frac{\sin^2\varphi\sin^2\theta}{b^2} + \frac{\cos^2\varphi}{c^2}}.
    $$

    根号部分与被积函数完全相同，平方后根号消去。由对称性，取第一卦限乘 $8$ 得

    $$
    I = 8abc \int_0^{\pi/2}\mathrm{d}\theta \int_0^{\pi/2} \left(\frac{\sin^2\varphi\cos^2\theta}{a^2} + \frac{\sin^2\varphi\sin^2\theta}{b^2} + \frac{\cos^2\varphi}{c^2}\right)\sin\varphi\,\mathrm{d}\varphi = \frac{4}{3}\pi abc\left(\frac{1}{a^2} + \frac{1}{b^2} + \frac{1}{c^2}\right).
    $$

---

## 2. 第二类曲线积分与第二类曲面积分

### 2.1 第二类曲线积分

!!! definition math-env numbered "定义 14.2.1（第二类曲线积分）"
    设 $L$ 是定向光滑曲线，每一点处取与 $L$ 定向一致的单位切向量 $\boldsymbol{\tau} = (\cos\alpha, \cos\beta, \cos\gamma)$。对定义在 $L$ 上的向量值函数 $\boldsymbol{f}(x, y, z) = (P, Q, R)$，称

    $$
    \int_L \boldsymbol{f} \cdot \boldsymbol{\tau}\,\mathrm{d}s = \int_L (P\cos\alpha + Q\cos\beta + R\cos\gamma)\,\mathrm{d}s
    $$

    为 $\boldsymbol{f}$ 沿 $L$ 的**第二类曲线积分**（line integral of the second kind）。

引入定向弧长微元 $\mathrm{d}\boldsymbol{s} = \boldsymbol{\tau}\,\mathrm{d}s = (\mathrm{d}x, \mathrm{d}y, \mathrm{d}z)$（即 $\mathrm{d}x = \cos\alpha\,\mathrm{d}s$ 等），则第二类曲线积分写成 1-形式 $\omega = P\,\mathrm{d}x + Q\,\mathrm{d}y + R\,\mathrm{d}z$ 的积分：

$$
\int_L \omega = \int_L \boldsymbol{f} \cdot \mathrm{d}\boldsymbol{s} = \int_L P(x, y, z)\,\mathrm{d}x + Q(x, y, z)\,\mathrm{d}y + R(x, y, z)\,\mathrm{d}z.
$$

除线性性与路径可加性外，第二类曲线积分具有**方向性**：记 $-L$ 为 $L$ 的反向曲线，则

$$
\int_{-L} \boldsymbol{f} \cdot \mathrm{d}\boldsymbol{s} = -\int_L \boldsymbol{f} \cdot \mathrm{d}\boldsymbol{s}.
$$

**计算公式**：设光滑曲线 $L$ 的参数方程为 $x = x(t), y = y(t), z = z(t)$，参数 $t$ 从起点 $a$ 单调变到终点 $b$（允许 $a > b$，用以表示曲线定向），$P, Q, R$ 在 $L$ 上连续，则

$$
\int_L P\,\mathrm{d}x + Q\,\mathrm{d}y + R\,\mathrm{d}z = \int_a^b \bigl[P(\boldsymbol{r}(t))x'(t) + Q(\boldsymbol{r}(t))y'(t) + R(\boldsymbol{r}(t))z'(t)\bigr]\,\mathrm{d}t.
$$

特别地，若 $L$ 为平面曲线 $y = y(x)$（$x: a \to b$），则 $\int_L P\,\mathrm{d}x + Q\,\mathrm{d}y = \int_a^b \bigl[P(x, y(x)) + Q(x, y(x))y'(x)\bigr]\,\mathrm{d}x$。

### 2.2 曲面的侧与定向

!!! definition math-env numbered "定义 14.2.2（双侧曲面与定向曲面）"
    设 $\Sigma$ 是光滑曲面，$P \in \Sigma$。取定 $\Sigma$ 在 $P$ 点的一个单位法向量，使其沿过 $P$ 且不越过 $\partial\Sigma$ 的任意闭曲线 $\Gamma_P$ 连续移动并始终与曲面垂直。若回到 $P$ 点时法向量指向恒与原方向一致，则称 $\Sigma$ 为**双侧曲面**（two-sided / orientable surface）；否则称为单侧曲面（典型反例为 Möbius 带）。在双侧曲面上选定一侧（即连续指定每点的单位法向量 $\boldsymbol{n}$），所得曲面称为**定向曲面**（oriented surface）。

对参数光滑曲面 $\boldsymbol{r}(u, v)$（$(u, v) \in D$），单位法向量为

$$
\boldsymbol{n} = (\cos\alpha, \cos\beta, \cos\gamma) = \pm\frac{1}{\sqrt{EG - F^2}}\left(\frac{\partial(y, z)}{\partial(u, v)},\; \frac{\partial(z, x)}{\partial(u, v)},\; \frac{\partial(x, y)}{\partial(u, v)}\right).
$$

在 $\pm$ 中取定其一即确定曲面的一侧。对显式曲面 $z = z(x, y)$，有 $\boldsymbol{n} = \pm\frac{(-z_x, -z_y, 1)}{\sqrt{1 + z_x^2 + z_y^2}}$，取“$+$”对应 $\cos\gamma > 0$（上侧），取“$-$”对应 $\cos\gamma < 0$（下侧）。

### 2.3 第二类曲面积分

!!! definition math-env numbered "定义 14.2.3（第二类曲面积分）"
    设 $\Sigma$ 为定向光滑曲面，单位法向量为 $\boldsymbol{n} = (\cos\alpha, \cos\beta, \cos\gamma)$。对定义在 $\Sigma$ 上的向量值函数 $\boldsymbol{f} = (P, Q, R)$，称

    $$
    \iint_\Sigma \boldsymbol{f} \cdot \boldsymbol{n}\,\mathrm{d}S = \iint_\Sigma (P\cos\alpha + Q\cos\beta + R\cos\gamma)\,\mathrm{d}S
    $$

    为 $\boldsymbol{f}$ 在 $\Sigma$ 上的**第二类曲面积分**（surface integral of the second kind）。

引入定向面积微元 $\mathrm{d}\boldsymbol{S} = \boldsymbol{n}\,\mathrm{d}S = (\mathrm{d}y \wedge \mathrm{d}z, \mathrm{d}z \wedge \mathrm{d}x, \mathrm{d}x \wedge \mathrm{d}y)$，其中 $\mathrm{d}x \wedge \mathrm{d}y = \cos\gamma\,\mathrm{d}S$ 表示面积微元在 $xy$ 平面上的有向投影面积（常简记为 $\mathrm{d}x\mathrm{d}y$，其余两项类似）。于是第二类曲面积分可写为 2-形式 $\omega = P\,\mathrm{d}y\wedge\mathrm{d}z + Q\,\mathrm{d}z\wedge\mathrm{d}x + R\,\mathrm{d}x\wedge\mathrm{d}y$ 的积分：

$$
\iint_\Sigma \boldsymbol{f} \cdot \mathrm{d}\boldsymbol{S} = \iint_\Sigma P\,\mathrm{d}y\mathrm{d}z + Q\,\mathrm{d}z\mathrm{d}x + R\,\mathrm{d}x\mathrm{d}y.
$$

第二类曲面积分具有方向性（$\iint_{-\Sigma} \boldsymbol{f}\cdot\mathrm{d}\boldsymbol{S} = -\iint_\Sigma \boldsymbol{f}\cdot\mathrm{d}\boldsymbol{S}$）、线性性与曲面可加性。

**计算公式**：

1. **参数曲面** $\boldsymbol{r}(u, v)$（$(u, v) \in D$）：

    $$
    \iint_\Sigma P\,\mathrm{d}y\mathrm{d}z + Q\,\mathrm{d}z\mathrm{d}x + R\,\mathrm{d}x\mathrm{d}y = \pm\iint_D \left[P\frac{\partial(y, z)}{\partial(u, v)} + Q\frac{\partial(z, x)}{\partial(u, v)} + R\frac{\partial(x, y)}{\partial(u, v)}\right]\mathrm{d}u\mathrm{d}v,
    $$

    式前正负号与 $\boldsymbol{n}$ 的定向符号一致。

2. **显式曲面** $z = z(x, y)$（$(x, y) \in D_{xy}$）：

    $$
    \iint_\Sigma R(x, y, z)\,\mathrm{d}x\mathrm{d}y = \pm\iint_{D_{xy}} R\bigl(x, y, z(x, y)\bigr)\,\mathrm{d}x\mathrm{d}y,
    $$

    上侧取“$+$”，下侧取“$-$”。对 $x = x(y, z)$ 与 $y = y(z, x)$ 类似。也可利用 $\mathrm{d}y\mathrm{d}z = \frac{\cos\alpha}{\cos\gamma}\,\mathrm{d}x\mathrm{d}y = -z_x\,\mathrm{d}x\mathrm{d}y$ 与 $\mathrm{d}z\mathrm{d}x = -z_y\,\mathrm{d}x\mathrm{d}y$ 将三项统一投影到 $D_{xy}$ 上（合一投影法）。

| 积分类型 | 积分对象 | 定向依赖 | 核心微元关系 | 常用计算化归 |
| :--- | :--- | :--- | :--- | :--- |
| 第一类曲线积分 | 标量函数 $f$ | 无关 | $\mathrm{d}s = \lVert \boldsymbol{r}'(t) \rVert\,\mathrm{d}t$ | 一元定积分（下限小于上限） |
| 第二类曲线积分 | 向量场 $\boldsymbol{f}$ / 1-形式 | 反向变号 | $\mathrm{d}\boldsymbol{s} = \boldsymbol{\tau}\,\mathrm{d}s = \boldsymbol{r}'(t)\,\mathrm{d}t$ | 一元定积分（下限起点、上限终点） |
| 第一类曲面积分 | 标量函数 $f$ | 无关 | $\mathrm{d}S = \sqrt{EG - F^2}\,\mathrm{d}u\mathrm{d}v$ | 二重积分（永远取正） |
| 第二类曲面积分 | 向量场 $\boldsymbol{f}$ / 2-形式 | 反侧变号 | $\mathrm{d}\boldsymbol{S} = \boldsymbol{n}\,\mathrm{d}S$ | 带符号的二重积分 |

!!! example math-env numbered "例 14.2.1（合一投影法计算第二类曲面积分）"
    计算 $I = \iint_\Sigma (z^2 + x)\,\mathrm{d}y\mathrm{d}z + \sqrt{z}\,\mathrm{d}x\mathrm{d}y$，其中 $\Sigma$ 为抛物面 $z = \frac{1}{2}(x^2 + y^2)$ 介于 $z = 0$ 与 $z = 2$ 之间的部分，取下侧。

    *解*：$\Sigma$ 取下侧时，法向量为 $(x, y, -1)$，故 $\frac{\cos\alpha}{\cos\gamma} = -x$，即 $\mathrm{d}y\mathrm{d}z = -x\,\mathrm{d}x\mathrm{d}y$。$\Sigma$ 在 $xy$ 平面的投影为 $D = \{x^2 + y^2 \leqslant 4\}$，下侧对应 $\mathrm{d}x\mathrm{d}y$ 前取负号，于是

    $$
    I = -\iint_D \left[-x\left(\frac{(x^2 + y^2)^2}{4} + x\right) + \sqrt{\frac{x^2 + y^2}{2}}\right]\mathrm{d}x\mathrm{d}y = -\int_0^{2\pi}\mathrm{d}\theta \int_0^2 \left(-\frac{1}{4}r^5\cos\theta - r^2\cos^2\theta + \frac{r}{\sqrt{2}}\right)r\,\mathrm{d}r = \left(4 - \frac{8\sqrt{2}}{3}\right)\pi.
    $$

---

## 3. Green 公式、Gauss 公式和 Stokes 公式

### 3.1 Green 公式

除端点重合外自身不相交的平面闭曲线称为**简单闭曲线**（Jordan curve）。若平面区域 $D$ 内任意闭曲线均可不经过 $D$ 外之点而连续收缩到 $D$ 内一点（直观上不含“洞”），称 $D$ 为**单连通区域**（simply connected domain）；否则称**复连通区域**（multiply connected domain）。规定 $\partial D$ 的**正向**（诱导定向）：沿 $\partial D$ 行走时区域 $D$ 始终位于左侧（外边界逆时针，内边界顺时针）。

!!! theorem math-env numbered "定理 14.3.1（Green 公式）"
    设 $D \subset \mathbb{R}^2$ 是由光滑或分段光滑简单闭曲线围成的有界闭区域，$P(x, y), Q(x, y)$ 在 $D$ 上具有连续偏导数，则

    $$
    \int_{\partial D} P\,\mathrm{d}x + Q\,\mathrm{d}y = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)\mathrm{d}x\mathrm{d}y,
    $$

    其中 $\partial D$ 取正向（诱导定向）。

*证明*：先证 $D$ 为标准区域的情形，即 $D$ 同时可表为 $y_1(x) \leqslant y \leqslant y_2(x)$（$a \leqslant x \leqslant b$）与 $x_1(y) \leqslant x \leqslant x_2(y)$（$c \leqslant y \leqslant d$）。化为累次积分得

$$
\iint_D \frac{\partial P}{\partial y}\,\mathrm{d}x\mathrm{d}y = \int_a^b \bigl[P(x, y_2(x)) - P(x, y_1(x))\bigr]\mathrm{d}x = -\int_a^b P(x, y_1(x))\,\mathrm{d}x - \int_b^a P(x, y_2(x))\,\mathrm{d}x = -\int_{\partial D} P\,\mathrm{d}x.
$$

同理 $\iint_D \frac{\partial Q}{\partial x}\,\mathrm{d}x\mathrm{d}y = \int_{\partial D} Q\,\mathrm{d}y$，两式相减即得结论。若 $D$ 可分割为有限块标准区域（包括含有限个“洞”的复连通区域，通过作光滑割线连结内外边界），对每块应用 Green 公式后相加，内部公共边界因两次积分方向相反互相抵消，仅剩沿 $\partial D$ 正向的曲线积分。$\square$

Green 公式的三个常用推论：

1. **外法向形式**：记 $\partial D$ 正向单位切向量为 $\boldsymbol{\tau}$、单位外法向量为 $\boldsymbol{n}$，则 $\cos(\boldsymbol{n}, x) = \sin(\boldsymbol{\tau}, x)$，$\cos(\boldsymbol{n}, y) = -\cos(\boldsymbol{\tau}, x)$，从而

    $$
    \iint_D \left(\frac{\partial F}{\partial x} + \frac{\partial G}{\partial y}\right)\mathrm{d}x\mathrm{d}y = \int_{\partial D} F\,\mathrm{d}y - G\,\mathrm{d}x = \int_{\partial D} \bigl[F\cos(\boldsymbol{n}, x) + G\cos(\boldsymbol{n}, y)\bigr]\mathrm{d}s.
    $$

2. **面积公式**：取 $P = 0, Q = x$ 或 $P = -y, Q = 0$，得有界闭区域 $D$ 的面积为

    $$
    S = \int_{\partial D} x\,\mathrm{d}y = -\int_{\partial D} y\,\mathrm{d}x = \frac{1}{2}\int_{\partial D} x\,\mathrm{d}y - y\,\mathrm{d}x.
    $$

3. **非闭曲线补线法**：积分路径 $L$ 不封闭时，可添加简单线段使之封闭，再减去附加线段上的积分。

### 3.2 平面曲线积分与路径无关的条件

!!! definition math-env numbered "定义 14.3.1（路径无关）"
    设 $P, Q$ 在平面区域 $D$ 上连续。若对 $D$ 内任意两点 $A, B$，积分 $\int_L P\,\mathrm{d}x + Q\,\mathrm{d}y$ 仅与 $A, B$ 有关而与 $D$ 内连结 $A, B$ 的分段光滑路径 $L$ 无关，则称该曲线积分在 $D$ 内**与路径无关**（path-independent）。

!!! theorem math-env numbered "定理 14.3.2（Green 定理：路径无关的等价条件）"
    设 $D$ 为平面**单连通区域**，$P(x, y), Q(x, y)$ 在 $D$ 上具有连续偏导数，则以下四个命题等价：

    1. 对 $D$ 内任意分段光滑闭曲线 $L$，恒有 $\int_L P\,\mathrm{d}x + Q\,\mathrm{d}y = 0$；
    2. 曲线积分 $\int_L P\,\mathrm{d}x + Q\,\mathrm{d}y$ 在 $D$ 内与路径无关；
    3. 存在 $D$ 上的可微函数 $U(x, y)$ 使 $\mathrm{d}U = P\,\mathrm{d}x + Q\,\mathrm{d}y$（称 $U$ 为 1-形式 $P\,\mathrm{d}x + Q\,\mathrm{d}y$ 的**原函数**）；
    4. 在 $D$ 内恒有 $\frac{\partial P}{\partial y} = \frac{\partial Q}{\partial x}$。

*证明*：

- $(1) \Rightarrow (2)$：任取从 $A$ 到 $B$ 的两条路径 $L_1, L_2$，则 $C = L_1 + (-L_2)$ 为闭曲线，由 $\int_C = 0$ 立得 $\int_{L_1} = \int_{L_2}$。
- $(2) \Rightarrow (3)$：固定 $(x_0, y_0) \in D$，定义 $U(x, y) = \int_{(x_0, y_0)}^{(x, y)} P\,\mathrm{d}x + Q\,\mathrm{d}y$。当 $|\Delta x|$ 充分小时，水平线段从 $(x, y)$ 到 $(x + \Delta x, y)$ 落在 $D$ 内，由路径无关性与积分中值定理得

    $$
    \frac{U(x + \Delta x, y) - U(x, y)}{\Delta x} = \frac{1}{\Delta x}\int_x^{x + \Delta x} P(t, y)\,\mathrm{d}t = P(\xi, y) \xrightarrow{\Delta x \to 0} P(x, y),
    $$

    故 $U_x = P$；同理 $U_y = Q$，因 $P, Q$ 连续，$U$ 可微且 $\mathrm{d}U = P\,\mathrm{d}x + Q\,\mathrm{d}y$。
- $(3) \Rightarrow (4)$：由 $P, Q \in C^1(D)$ 知 $U \in C^2(D)$，混合偏导数相等即得 $\frac{\partial P}{\partial y} = U_{xy} = U_{yx} = \frac{\partial Q}{\partial x}$。
- $(4) \Rightarrow (1)$：对 $D$ 内简单闭曲线 $L$，因 $D$ 单连通，$L$ 所围区域 $\widetilde{D} \subset D$，由 Green 公式得 $\int_L P\,\mathrm{d}x + Q\,\mathrm{d}y = \iint_{\widetilde{D}} \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)\mathrm{d}x\mathrm{d}y = 0$。$\square$

!!! theorem math-env numbered "定理 14.3.3（曲线积分的 Newton-Leibniz 公式）"
    设 $P, Q$ 在平面单连通区域 $D$ 上连续，则 $\int_L P\,\mathrm{d}x + Q\,\mathrm{d}y$ 与路径无关当且仅当存在原函数 $U(x, y)$。此时对 $D$ 内任意两点 $A, B$ 及任意连结 $A, B$ 的路径 $\widehat{AB}$，有

    $$
    \int_{\widehat{AB}} P\,\mathrm{d}x + Q\,\mathrm{d}y = U(x_B, y_B) - U(x_A, y_A).
    $$

求原函数常用平行于坐标轴的折线路径：

$$
U(x, y) = \int_{x_0}^x P(t, y_0)\,\mathrm{d}t + \int_{y_0}^y Q(x, t)\,\mathrm{d}t + C = \int_{y_0}^y Q(x_0, t)\,\mathrm{d}t + \int_{x_0}^x P(t, y)\,\mathrm{d}t + C.
$$

!!! example math-env numbered "例 14.3.1（复连通区域上的挖洞法）"
    计算 $I = \int_L \frac{x\,\mathrm{d}y - y\,\mathrm{d}x}{x^2 + y^2}$，其中 $L$ 为不经过原点的逆时针简单闭曲线。

    *解*：令 $P = \frac{-y}{x^2 + y^2}, Q = \frac{x}{x^2 + y^2}$，在 $\mathbb{R}^2 \setminus \{(0, 0)\}$ 上恒有 $\frac{\partial Q}{\partial x} = \frac{\partial P}{\partial y} = \frac{y^2 - x^2}{(x^2 + y^2)^2}$。设 $L$ 围成区域 $D$：

    - 若 $(0, 0) \notin D$，由 Green 公式直接得 $I = 0$。
    - 若 $(0, 0) \in D$，在 $D$ 内挖去以原点为中心、半径充分小的圆盘（边界圆周记为 $l$，取逆时针），在余下的复连通区域 $D_1$ 上用 Green 公式得 $\int_L - \int_l = 0$，于是

        $$
        I = \int_l \frac{x\,\mathrm{d}y - y\,\mathrm{d}x}{x^2 + y^2} = \int_0^{2\pi} \frac{r^2(\cos^2\theta + \sin^2\theta)}{r^2}\,\mathrm{d}\theta = 2\pi.
        $$

    这说明定理 14.3.2 中“单连通”与“偏导数处处连续”均不可省略。

### 3.3 Gauss 公式

若空间区域 $\Omega \subset \mathbb{R}^3$ 内任意封闭曲面所围立体仍属于 $\Omega$（不含内部空腔），称 $\Omega$ 为**二维单连通区域**；否则称二维复连通区域。空间区域 $\Omega$ 的边界 $\partial\Omega$ 的**诱导定向**规定为外侧（对复连通区域，外边界取外侧、内边界取内侧，相对区域本身仍指向区域外部）。

!!! theorem math-env numbered "定理 14.3.4（Gauss 公式 / 散度定理）"
    设 $\Omega \subset \mathbb{R}^3$ 是由分片光滑封闭曲面围成的有界闭区域，$P, Q, R$ 在 $\Omega$ 上具有连续偏导数，则

    $$
    \iiint_\Omega \left(\frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} + \frac{\partial R}{\partial z}\right)\mathrm{d}x\mathrm{d}y\mathrm{d}z = \iint_{\partial\Omega} P\,\mathrm{d}y\mathrm{d}z + Q\,\mathrm{d}z\mathrm{d}x + R\,\mathrm{d}x\mathrm{d}y,
    $$

    其中 $\partial\Omega$ 取外侧（诱导定向）。

*证明*：对同时可沿三个坐标轴表示为上下底面的标准区域 $\Omega = \{z_1(x, y) \leqslant z \leqslant z_2(x, y), (x, y) \in \Omega_{xy}\}$ 等，下底面 $\Sigma_1: z = z_1(x, y)$ 取下侧，上底面 $\Sigma_2: z = z_2(x, y)$ 取上侧，侧面 $\Sigma_3$ 上 $\mathrm{d}x\mathrm{d}y = 0$，于是

$$
\iiint_\Omega \frac{\partial R}{\partial z}\,\mathrm{d}x\mathrm{d}y\mathrm{d}z = \iint_{\Omega_{xy}} \bigl[R(x, y, z_2(x, y)) - R(x, y, z_1(x, y))\bigr]\mathrm{d}x\mathrm{d}y = \iint_{\Sigma_2} R\,\mathrm{d}x\mathrm{d}y + \iint_{\Sigma_1} R\,\mathrm{d}x\mathrm{d}y = \iint_{\partial\Omega} R\,\mathrm{d}x\mathrm{d}y.
$$

同理证得 $\frac{\partial P}{\partial x}$ 与 $\frac{\partial Q}{\partial y}$ 两项，三式相加即得结论。对可分割为有限块标准区域的单连通或二维复连通区域，内部公共曲面因两侧法向相反互相抵消，公式仍成立。$\square$

由 Gauss 公式立得空间区域 $\Omega$ 的**体积公式**（$\partial\Omega$ 取外侧）：

$$
V = \iint_{\partial\Omega} x\,\mathrm{d}y\mathrm{d}z = \iint_{\partial\Omega} y\,\mathrm{d}z\mathrm{d}x = \iint_{\partial\Omega} z\,\mathrm{d}x\mathrm{d}y = \frac{1}{3}\iint_{\partial\Omega} x\,\mathrm{d}y\mathrm{d}z + y\,\mathrm{d}z\mathrm{d}x + z\,\mathrm{d}x\mathrm{d}y.
$$

对非封闭曲面的第二类曲面积分，常用**补面法**添加简单平面片使之封闭，应用 Gauss 公式后再减去补面上的积分；对含奇点的封闭曲面，可在奇点外挖去小球面，类似例 14.3.1 处理。

### 3.4 Stokes 公式

设 $\Sigma$ 为有界非封闭定向光滑双侧曲面。按**右手定则**规定 $\partial\Sigma$ 的正向（诱导定向）：与 $\Sigma$ 选定侧法向量同向站立，沿 $\partial\Sigma$ 正向行走时曲面 $\Sigma$ 位于左侧。

!!! theorem math-env numbered "定理 14.3.5（Stokes 公式）"
    设 $\Sigma$ 为光滑定向曲面，边界 $\partial\Sigma$ 为分段光滑闭曲线并取诱导定向。若 $P, Q, R$ 在 $\Sigma$ 及其边界上具有连续偏导数，则

    $$
    \int_{\partial\Sigma} P\,\mathrm{d}x + Q\,\mathrm{d}y + R\,\mathrm{d}z = \iint_\Sigma \left(\frac{\partial R}{\partial y} - \frac{\partial Q}{\partial z}\right)\mathrm{d}y\mathrm{d}z + \left(\frac{\partial P}{\partial z} - \frac{\partial R}{\partial x}\right)\mathrm{d}z\mathrm{d}x + \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)\mathrm{d}x\mathrm{d}y.
    $$

    用行列式记号可写为

    $$
    \int_{\partial\Sigma} P\,\mathrm{d}x + Q\,\mathrm{d}y + R\,\mathrm{d}z = \iint_\Sigma \begin{vmatrix} \mathrm{d}y\mathrm{d}z & \mathrm{d}z\mathrm{d}x & \mathrm{d}x\mathrm{d}y \\ \frac{\partial}{\partial x} & \frac{\partial}{\partial y} & \frac{\partial}{\partial z} \\ P & Q & R \end{vmatrix} = \iint_\Sigma \begin{vmatrix} \cos\alpha & \cos\beta & \cos\gamma \\ \frac{\partial}{\partial x} & \frac{\partial}{\partial y} & \frac{\partial}{\partial z} \\ P & Q & R \end{vmatrix}\mathrm{d}S.
    $$

*证明*：仅证标准曲面 $\Sigma: z = z(x, y)$（$(x, y) \in \Sigma_{xy}$，取上侧）中关于 $P$ 的一项。投影到 $xy$ 平面后 $\partial\Sigma_{xy}$ 取正向，由 Green 公式得

$$
\int_{\partial\Sigma} P(x, y, z)\,\mathrm{d}x = \int_{\partial\Sigma_{xy}} P\bigl(x, y, z(x, y)\bigr)\,\mathrm{d}x = -\iint_{\Sigma_{xy}} \left(\frac{\partial P}{\partial y} + \frac{\partial P}{\partial z}\frac{\partial z}{\partial y}\right)\mathrm{d}x\mathrm{d}y.
$$

因 $\Sigma$ 取上侧，有 $\frac{\partial z}{\partial y} = -\frac{\cos\beta}{\cos\gamma}$ 及 $\mathrm{d}x\mathrm{d}y = \cos\gamma\,\mathrm{d}S$，代入上式即得

$$
\int_{\partial\Sigma} P\,\mathrm{d}x = \iint_\Sigma \left(\frac{\partial P}{\partial z}\cos\beta - \frac{\partial P}{\partial y}\cos\gamma\right)\mathrm{d}S = \iint_\Sigma \frac{\partial P}{\partial z}\,\mathrm{d}z\mathrm{d}x - \frac{\partial P}{\partial y}\,\mathrm{d}x\mathrm{d}y.
$$

同理证得关于 $Q, R$ 的两项，三式相加即得 Stokes 公式。$\square$

---

## 4. 微分形式的外微分

### 4.1 外微分的定义与性质

承接第 13 章第 5 节的微分形式空间 $\Lambda = \Lambda^0 \oplus \Lambda^1 \oplus \dots \oplus \Lambda^n$，对 $U \subset \mathbb{R}^n$ 上的 $k$-形式

$$
\omega = \sum_{1 \leqslant i_1 < \dots < i_k \leqslant n} g_{i_1 \dots i_k}(\boldsymbol{x})\,\mathrm{d}x_{i_1} \wedge \dots \wedge \mathrm{d}x_{i_k},
$$

定义其**外微分**（exterior derivative）$\mathrm{d}\omega \in \Lambda^{k+1}$ 为

$$
\mathrm{d}\omega = \sum_{1 \leqslant i_1 < \dots < i_k \leqslant n} \mathrm{d}g_{i_1 \dots i_k}(\boldsymbol{x}) \wedge \mathrm{d}x_{i_1} \wedge \dots \wedge \mathrm{d}x_{i_k} = \sum_{1 \leqslant i_1 < \dots < i_k \leqslant n}\sum_{i=1}^n \frac{\partial g_{i_1 \dots i_k}}{\partial x_i}\,\mathrm{d}x_i \wedge \mathrm{d}x_{i_1} \wedge \dots \wedge \mathrm{d}x_{i_k},
$$

并按线性性延拓到整个 $\Lambda$ 上。特别地，0-形式 $f$ 的外微分就是全微分 $\mathrm{d}f = \sum_{i=1}^n \frac{\partial f}{\partial x_i}\,\mathrm{d}x_i$，且对基元素有 $\mathrm{d}(\mathrm{d}x_{i_1} \wedge \dots \wedge \mathrm{d}x_{i_k}) = 0$。

在低维空间中直接展开可得三个核心外微分：

- $\mathbb{R}^2$ 上 1-形式 $\omega = P\,\mathrm{d}x + Q\,\mathrm{d}y$：$\mathrm{d}\omega = \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)\mathrm{d}x \wedge \mathrm{d}y$。
- $\mathbb{R}^3$ 上 1-形式 $\omega = P\,\mathrm{d}x + Q\,\mathrm{d}y + R\,\mathrm{d}z$：$\mathrm{d}\omega = \left(\frac{\partial R}{\partial y} - \frac{\partial Q}{\partial z}\right)\mathrm{d}y\wedge\mathrm{d}z + \left(\frac{\partial P}{\partial z} - \frac{\partial R}{\partial x}\right)\mathrm{d}z\wedge\mathrm{d}x + \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)\mathrm{d}x\wedge\mathrm{d}y$。
- $\mathbb{R}^3$ 上 2-形式 $\omega = P\,\mathrm{d}y\wedge\mathrm{d}z + Q\,\mathrm{d}z\wedge\mathrm{d}x + R\,\mathrm{d}x\wedge\mathrm{d}y$：$\mathrm{d}\omega = \left(\frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} + \frac{\partial R}{\partial z}\right)\mathrm{d}x\wedge\mathrm{d}y\wedge\mathrm{d}z$。

!!! theorem math-env numbered "定理 14.4.1（外微分的运算性质）"
    设微分形式的系数具有所需阶数的连续偏导数，则：

    1. **分次 Leibniz 法则**：若 $\omega \in \Lambda^k, \eta \in \Lambda^l$，则

        $$
        \mathrm{d}(\omega \wedge \eta) = \mathrm{d}\omega \wedge \eta + (-1)^k \omega \wedge \mathrm{d}\eta.
        $$

    2. **幂零性（Poincaré 恒等式）**：对任意 $C^2$ 微分形式 $\omega \in \Lambda$，恒有

        $$
        \mathrm{d}^2\omega = \mathrm{d}(\mathrm{d}\omega) = 0.
        $$

*证明*：

1. 由线性性，只需对单项 $\omega = a(\boldsymbol{x})\,\mathrm{d}x_I, \eta = b(\boldsymbol{x})\,\mathrm{d}x_J$ 验证：

    $$
    \mathrm{d}(\omega \wedge \eta) = (b\,\mathrm{d}a + a\,\mathrm{d}b) \wedge \mathrm{d}x_I \wedge \mathrm{d}x_J = (\mathrm{d}a \wedge \mathrm{d}x_I) \wedge (b\,\mathrm{d}x_J) + (-1)^k (a\,\mathrm{d}x_I) \wedge (\mathrm{d}b \wedge \mathrm{d}x_J) = \mathrm{d}\omega \wedge \eta + (-1)^k \omega \wedge \mathrm{d}\eta,
    $$

    其中把 1-形式 $\mathrm{d}b$ 越过 $k$-形式 $\mathrm{d}x_I$ 产生符号 $(-1)^k$。

2. 先对 0-形式 $f \in C^2$ 验证：由混合偏导数相等与反对称性 $\mathrm{d}x_j \wedge \mathrm{d}x_i = -\mathrm{d}x_i \wedge \mathrm{d}x_j$，得

    $$
    \mathrm{d}^2 f = \sum_{i=1}^n \sum_{j=1}^n \frac{\partial^2 f}{\partial x_j \partial x_i}\,\mathrm{d}x_j \wedge \mathrm{d}x_i = \sum_{i < j} \left(\frac{\partial^2 f}{\partial x_i \partial x_j} - \frac{\partial^2 f}{\partial x_j \partial x_i}\right)\mathrm{d}x_i \wedge \mathrm{d}x_j = 0.
    $$

    再对一般单项 $\omega = a\,\mathrm{d}x_I$，由性质 1 得 $\mathrm{d}^2\omega = \mathrm{d}(\mathrm{d}a \wedge \mathrm{d}x_I) = (\mathrm{d}^2 a)\wedge\mathrm{d}x_I - \mathrm{d}a \wedge \mathrm{d}(\mathrm{d}x_I) = 0$。$\square$

### 4.2 统一 Stokes 公式

将有向微元与正面积/正体积微元等同后，古典微积分的四大积分定理全部统一为**广义 Stokes 公式**：

$$
\int_{\partial M} \omega = \int_M \mathrm{d}\omega.
$$

| 经典公式 | 区域 $M$（维数） | 边界 $\partial M$ | 微分形式 $\omega$ | 外微分 $\mathrm{d}\omega$ |
| :--- | :--- | :--- | :--- | :--- |
| Newton-Leibniz 公式 | 区间 $[a, b]$（1 维） | 端点 $\{b\} - \{a\}$ | 0-形式 $f(x)$ | $f'(x)\,\mathrm{d}x$ |
| Green 公式 | 平面区域 $D$（2 维） | 正向闭曲线 $\partial D$ | 1-形式 $P\,\mathrm{d}x + Q\,\mathrm{d}y$ | $(Q_x - P_y)\,\mathrm{d}x\wedge\mathrm{d}y$ |
| Stokes 公式 | 空间曲面 $\Sigma$（2 维） | 右手定向 $\partial\Sigma$ | 1-形式 $P\,\mathrm{d}x + Q\,\mathrm{d}y + R\,\mathrm{d}z$ | $(R_y - Q_z)\,\mathrm{d}y\wedge\mathrm{d}z + \dots$ |
| Gauss 公式 | 空间立体 $\Omega$（3 维） | 外侧闭曲面 $\partial\Omega$ | 2-形式 $P\,\mathrm{d}y\wedge\mathrm{d}z + \dots$ | $(P_x + Q_y + R_z)\,\mathrm{d}x\wedge\mathrm{d}y\wedge\mathrm{d}z$ |

---

## 5. 场论初步

若在区域 $\Omega \subset \mathbb{R}^3$ 上每一点对应一个确定的实数 $f(x, y, z)$（或向量 $\boldsymbol{a}(x, y, z)$），称其为**数量场**（scalar field，或**向量场** vector field）；不依赖时间 $t$ 的场称为稳定场。

### 5.1 数量场与梯度

对 $C^1$ 数量场 $f(x, y, z)$，其**梯度**（gradient）为向量场 $\operatorname{grad} f = (f_x, f_y, f_z)$，沿单位方向 $\boldsymbol{l}$ 的方向导数满足 $\frac{\partial f}{\partial \boldsymbol{l}} = \operatorname{grad} f \cdot \boldsymbol{l}$。曲面 $f(x, y, z) = c$ 称为 $f$ 的**等值面**。在 $\operatorname{grad} f \neq \boldsymbol{0}$ 处，梯度方向垂直于等值面且指向函数值增长最快的方向，最大方向导数即为 $\|\operatorname{grad} f\|$；梯度与坐标系选取无关。

### 5.2 通量、散度与向量线

!!! definition math-env numbered "定义 14.5.1（通量与散度）"
    设 $C^1$ 向量场 $\boldsymbol{a}(x, y, z) = (P, Q, R)$ 定义于 $\Omega$，$\Sigma \subset \Omega$ 为定向曲面。称第二类曲面积分

    $$
    \Phi = \iint_\Sigma \boldsymbol{a} \cdot \mathrm{d}\boldsymbol{S}
    $$

    为 $\boldsymbol{a}$ 沿指定侧通过 $\Sigma$ 的**通量**（flux）。称数量场

    $$
    \operatorname{div}\boldsymbol{a} = \frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} + \frac{\partial R}{\partial z}
    $$

    为 $\boldsymbol{a}$ 的**散度**（divergence）。在点 $M$ 处，若 $\operatorname{div}\boldsymbol{a}(M) > 0$ 称有正源（源），$< 0$ 称有负源（汇），$= 0$ 称无源；若在 $\Omega$ 上恒有 $\operatorname{div}\boldsymbol{a} = 0$，则称 $\boldsymbol{a}$ 为**无源场**（solenoidal field）。

用散度记号，Gauss 公式写成 $\iiint_\Omega \operatorname{div}\boldsymbol{a}\,\mathrm{d}V = \iint_{\partial\Omega} \boldsymbol{a}\cdot\mathrm{d}\boldsymbol{S}$。

!!! theorem math-env numbered "定理 14.5.1（散度的物理意义）"
    作包含 $M$ 的封闭曲面 $\Sigma$（取外侧），围成区域 $V$（体积记作 $mV$）。当 $V$ 收缩至点 $M$ 时，

    $$
    \operatorname{div}\boldsymbol{a}(M) = \lim_{V \to M} \frac{\iint_\Sigma \boldsymbol{a}\cdot\mathrm{d}\boldsymbol{S}}{mV}.
    $$

    即散度等于穿出单位体积边界的通量，由此可见散度与坐标系选取无关。

**向量线**（vector line / field line）：曲线 $\Gamma \subset \Omega$ 上每点的切线方向均与场向量 $\boldsymbol{a}$ 共线，其微分方程为

$$
\frac{\mathrm{d}x}{P(x, y, z)} = \frac{\mathrm{d}y}{Q(x, y, z)} = \frac{\mathrm{d}z}{R(x, y, z)}.
$$

!!! example math-env numbered "例 14.5.1（点电荷静电场的 Gauss 定律）"
    原点处点电荷 $q$ 的静电场 $\boldsymbol{E} = \frac{q}{4\pi\varepsilon_0 r^3}\boldsymbol{r}$（$r = \|\boldsymbol{r}\| > 0$）满足 $\operatorname{div}\boldsymbol{E} = 0$（$r \neq 0$）。对任意外侧封闭曲面 $\Sigma$：

    - 若原点在 $\Sigma$ 外，由 Gauss 公式得电通量 $\Phi = \iint_\Sigma \boldsymbol{E}\cdot\mathrm{d}\boldsymbol{S} = 0$。
    - 若原点在 $\Sigma$ 内，在内部挖去以原点为中心的小球面 $\sigma$（取内侧），对两曲面间区域用 Gauss 公式得 $\iint_\Sigma \boldsymbol{E}\cdot\mathrm{d}\boldsymbol{S} = -\iint_\sigma \boldsymbol{E}\cdot\mathrm{d}\boldsymbol{S} = \frac{q}{\varepsilon_0}$。

    电力线方程 $\frac{\mathrm{d}x}{x} = \frac{\mathrm{d}y}{y} = \frac{\mathrm{d}z}{z}$ 解为自原点发出的射线族。

### 5.3 环量与旋度

!!! definition math-env numbered "定义 14.5.2（环量与旋度）"
    设 $C^1$ 向量场 $\boldsymbol{a} = (P, Q, R)$ 定义于 $\Omega$，$\Gamma \subset \Omega$ 为定向曲线。称第二类曲线积分 $\int_\Gamma \boldsymbol{a}\cdot\mathrm{d}\boldsymbol{s}$ 为 $\boldsymbol{a}$ 沿 $\Gamma$ 的**环量**（circulation）。称向量场

    $$
    \operatorname{rot}\boldsymbol{a} = \operatorname{curl}\boldsymbol{a} = \begin{vmatrix} \boldsymbol{i} & \boldsymbol{j} & \boldsymbol{k} \\ \frac{\partial}{\partial x} & \frac{\partial}{\partial y} & \frac{\partial}{\partial z} \\ P & Q & R \end{vmatrix} = \left(\frac{\partial R}{\partial y} - \frac{\partial Q}{\partial z}\right)\boldsymbol{i} + \left(\frac{\partial P}{\partial z} - \frac{\partial R}{\partial x}\right)\boldsymbol{j} + \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)\boldsymbol{k}
    $$

    为 $\boldsymbol{a}$ 的**旋度**（curl）。若在 $\Omega$ 上恒有 $\operatorname{rot}\boldsymbol{a} = \boldsymbol{0}$，称 $\boldsymbol{a}$ 为**无旋场**（irrotational field）。

用旋度记号，Stokes 公式写成 $\iint_\Sigma \operatorname{rot}\boldsymbol{a}\cdot\mathrm{d}\boldsymbol{S} = \int_{\partial\Sigma} \boldsymbol{a}\cdot\mathrm{d}\boldsymbol{s}$。

!!! theorem math-env numbered "定理 14.5.2（旋度的几何意义）"
    过点 $M$ 作法向为单位向量 $\boldsymbol{n}$ 的小平面片 $\Sigma$（面积 $m\Sigma$，$\partial\Sigma$ 按右手定则定向），称 $\lim_{\Sigma \to M} \frac{1}{m\Sigma}\int_{\partial\Sigma} \boldsymbol{a}\cdot\mathrm{d}\boldsymbol{s}$ 为 $\boldsymbol{a}$ 在 $M$ 点沿方向 $\boldsymbol{n}$ 的**环量面密度**。由 Stokes 公式与积分中值定理得

    $$
    \lim_{\Sigma \to M} \frac{\int_{\partial\Sigma} \boldsymbol{a}\cdot\mathrm{d}\boldsymbol{s}}{m\Sigma} = \operatorname{rot}\boldsymbol{a}(M) \cdot \boldsymbol{n} = \|\operatorname{rot}\boldsymbol{a}(M)\|\cos\bigl(\operatorname{rot}\boldsymbol{a}(M), \boldsymbol{n}\bigr) \leqslant \|\operatorname{rot}\boldsymbol{a}(M)\|.
    $$

    因此 $\boldsymbol{a}$ 在 $M$ 点沿旋度方向的环量面密度最大，最大值即为 $\|\operatorname{rot}\boldsymbol{a}(M)\|$，这也说明旋度与坐标系选取无关。

!!! example math-env numbered "例 14.5.2（无限长载流直导线的 Ampère 环路定律）"
    沿 $z$ 轴的电流 $I$ 产生磁场 $\boldsymbol{B} = \frac{\mu_0 I}{2\pi(x^2 + y^2)}(-y\boldsymbol{i} + x\boldsymbol{j})$，在 $x^2 + y^2 \neq 0$ 处有 $\operatorname{rot}\boldsymbol{B} = \boldsymbol{0}$。对空间中任意逆时针（从 $z$ 轴正向看）简单闭曲线 $\Gamma$：若 $\Gamma$ 不包围 $z$ 轴，由 Stokes 公式得 $\int_\Gamma \boldsymbol{B}\cdot\mathrm{d}\boldsymbol{s} = 0$；若 $\Gamma$ 环绕 $z$ 轴一次，仿例 14.3.1 在以 $\Gamma$ 为边界的曲面上切出垂直于 $z$ 轴的闭截线 $C$，应用 Stokes 公式化归为平面积分，得 $\int_\Gamma \boldsymbol{B}\cdot\mathrm{d}\boldsymbol{s} = \mu_0 I$。

### 5.4 Hamilton 算子与场论恒等式

引入 **Hamilton 算子**（Nabla 算子）$\nabla = \boldsymbol{i}\frac{\partial}{\partial x} + \boldsymbol{j}\frac{\partial}{\partial y} + \boldsymbol{k}\frac{\partial}{\partial z}$，则梯度、散度、旋度与 **Laplace 算子** $\Delta$ 统一表为：

$$
\operatorname{grad} f = \nabla f, \qquad \operatorname{div}\boldsymbol{a} = \nabla \cdot \boldsymbol{a}, \qquad \operatorname{rot}\boldsymbol{a} = \nabla \times \boldsymbol{a}, \qquad \Delta f = \nabla \cdot (\nabla f) = \frac{\partial^2 f}{\partial x^2} + \frac{\partial^2 f}{\partial y^2} + \frac{\partial^2 f}{\partial z^2}.
$$

满足 Laplace 方程 $\Delta u = 0$ 的 $C^2$ 函数称为**调和函数**（harmonic function）。

**常用向量微分恒等式**（设各分量及标量函数具备所需阶连续偏导数，$\lambda, \mu$ 为常数）：

| 编号 | 场论记号 | Hamilton 算子记号 |
| :--- | :--- | :--- |
| (1) | $\operatorname{div}(\lambda\boldsymbol{a} + \mu\boldsymbol{b}) = \lambda\operatorname{div}\boldsymbol{a} + \mu\operatorname{div}\boldsymbol{b}$ | $\nabla \cdot (\lambda\boldsymbol{a} + \mu\boldsymbol{b}) = \lambda(\nabla \cdot \boldsymbol{a}) + \mu(\nabla \cdot \boldsymbol{b})$ |
| (2) | $\operatorname{rot}(\lambda\boldsymbol{a} + \mu\boldsymbol{b}) = \lambda\operatorname{rot}\boldsymbol{a} + \mu\operatorname{rot}\boldsymbol{b}$ | $\nabla \times (\lambda\boldsymbol{a} + \mu\boldsymbol{b}) = \lambda(\nabla \times \boldsymbol{a}) + \mu(\nabla \times \boldsymbol{b})$ |
| (3) | $\operatorname{div}(f\boldsymbol{a}) = f\operatorname{div}\boldsymbol{a} + \operatorname{grad} f \cdot \boldsymbol{a}$ | $\nabla \cdot (f\boldsymbol{a}) = f(\nabla \cdot \boldsymbol{a}) + (\nabla f) \cdot \boldsymbol{a}$ |
| (4) | $\operatorname{rot}(f\boldsymbol{a}) = f\operatorname{rot}\boldsymbol{a} + \operatorname{grad} f \times \boldsymbol{a}$ | $\nabla \times (f\boldsymbol{a}) = f(\nabla \times \boldsymbol{a}) + (\nabla f) \times \boldsymbol{a}$ |
| (5) | $\operatorname{div}(\boldsymbol{a} \times \boldsymbol{b}) = \boldsymbol{b} \cdot \operatorname{rot}\boldsymbol{a} - \boldsymbol{a} \cdot \operatorname{rot}\boldsymbol{b}$ | $\nabla \cdot (\boldsymbol{a} \times \boldsymbol{b}) = \boldsymbol{b} \cdot (\nabla \times \boldsymbol{a}) - \boldsymbol{a} \cdot (\nabla \times \boldsymbol{b})$ |
| (6) | $\operatorname{rot}(\operatorname{grad} f) = \boldsymbol{0}$ | $\nabla \times (\nabla f) = \boldsymbol{0}$ |
| (7) | $\operatorname{div}(\operatorname{rot}\boldsymbol{a}) = 0$ | $\nabla \cdot (\nabla \times \boldsymbol{a}) = 0$ |

恒等式 (6) 与 (7) 分别是 $\mathbb{R}^3$ 上 0-形式与 1-形式的 $\mathrm{d}^2 = 0$。

**Green 第一、第二公式与高维分部积分**：

- 对恒等式 (3) 积分并应用 Gauss 公式，得高维分部积分公式：

    $$
    \iiint_\Omega f\operatorname{div}\boldsymbol{a}\,\mathrm{d}V = \iint_{\partial\Omega} f\boldsymbol{a}\cdot\mathrm{d}\boldsymbol{S} - \iiint_\Omega \operatorname{grad} f \cdot \boldsymbol{a}\,\mathrm{d}V.
    $$

- 取 $\boldsymbol{a} = \nabla g$（$f, g \in C^2(\overline{\Omega})$），得 **Green 第一公式**：

    $$
    \iiint_\Omega (\nabla f \cdot \nabla g + f\Delta g)\,\mathrm{d}V = \iint_{\partial\Omega} f\frac{\partial g}{\partial\boldsymbol{n}}\,\mathrm{d}S.
    $$

- 交换 $f, g$ 后两式相减，得 **Green 第二公式**：

    $$
    \iiint_\Omega (f\Delta g - g\Delta f)\,\mathrm{d}V = \iint_{\partial\Omega} \left(f\frac{\partial g}{\partial\boldsymbol{n}} - g\frac{\partial f}{\partial\boldsymbol{n}}\right)\mathrm{d}S.
    $$

- 在无热源均匀介质中，结合 Fourier 热流定律与 Gauss 公式可导出热传导方程 $\frac{\partial U}{\partial t} = a^2\Delta U$（$a^2 = \frac{k}{c\rho}$）；稳态时化为 $\Delta U = 0$，其 Neumann 边值问题 $\frac{\partial U}{\partial\boldsymbol{n}}\big|_{\partial\Omega} = f$ 必须满足相容性条件 $\iint_{\partial\Omega} f\,\mathrm{d}S = 0$。

### 5.5 保守场与势函数

!!! definition math-env numbered "定义 14.5.3–14.5.4（有势场、势函数与保守场）"
    设 $\boldsymbol{a} = (P, Q, R)$ 在区域 $\Omega \subset \mathbb{R}^3$ 上连续。

    1. 若存在可微函数 $U(x, y, z)$ 使 $\boldsymbol{a} = \operatorname{grad} U$，称 $\boldsymbol{a}$ 为**有势场**（potential field），并称 $V = -U$ 为**势函数**（potential function，与 $U$ 相差负号以契合物理中势能定义）。
    2. 若曲线积分 $\int_L P\,\mathrm{d}x + Q\,\mathrm{d}y + R\,\mathrm{d}z$ 在 $\Omega$ 内与路径无关（等价于沿任意闭曲线的环量为零），称 $\boldsymbol{a}$ 为**保守场**（conservative field）。

!!! remark math-env numbered "注 14.5.1（空间单连通与二维单连通的区分）"
    若 $\Omega \subset \mathbb{R}^3$ 内任意闭曲线均可不离 $\Omega$ 而连续收缩为一点，称 $\Omega$ 为**空间单连通区域**（一维单连通）。注意它与 3.3 节的二维单连通互不包含：

    - 空心球 $\{1 < x^2 + y^2 + z^2 < 3\}$ 是空间单连通的，但不是二维单连通的；
    - 环面内部是二维单连通的，但不是空间单连通的。

!!! theorem math-env numbered "定理 14.5.3（空间保守场的等价刻画）"
    设 $\Omega \subset \mathbb{R}^3$ 为空间单连通区域，向量场 $\boldsymbol{a} = (P, Q, R)$ 在 $\Omega$ 上具有连续偏导数，则以下四个命题等价：

    1. $\boldsymbol{a}$ 是保守场（积分与路径无关）；
    2. 沿 $\Omega$ 内任意分段光滑闭曲线的环量为零；
    3. $\boldsymbol{a}$ 是有势场（存在 $U$ 使 $\mathrm{d}U = P\,\mathrm{d}x + Q\,\mathrm{d}y + R\,\mathrm{d}z$）；
    4. $\boldsymbol{a}$ 是无旋场（$\operatorname{rot}\boldsymbol{a} = \boldsymbol{0}$，即 $P_y = Q_x, Q_z = R_y, R_x = P_z$）。

!!! theorem math-env numbered "定理 14.5.4（空间曲线积分的原函数公式）"
    若 $U(x, y, z)$ 是 $P\,\mathrm{d}x + Q\,\mathrm{d}y + R\,\mathrm{d}z$ 在单连通区域 $\Omega$ 上的一个原函数，则对 $\Omega$ 内任意两点 $A, B$ 及任意路径 $\widehat{AB}$，成立

    $$
    \int_{\widehat{AB}} P\,\mathrm{d}x + Q\,\mathrm{d}y + R\,\mathrm{d}z = U(x_B, y_B, z_B) - U(x_A, y_A, z_A).
    $$

!!! example math-env numbered "例 14.5.3（万有引力场的势能）"
    原点质量 $m$ 产生的引力场 $\boldsymbol{F} = -\frac{Gm}{r^3}(x\boldsymbol{i} + y\boldsymbol{j} + z\boldsymbol{k})$（$r > 0$）满足 $\boldsymbol{F} = \operatorname{grad}\left(\frac{Gm}{r}\right)$，因而是有势场（保守场），取无穷远处势能为零时的势函数为 $V(x, y, z) = -\frac{Gm}{r}$。单位质量质点沿任意路径从 $A$ 移到 $B$ 时引力做功为 $W = Gm\left(\frac{1}{r_B} - \frac{1}{r_A}\right)$。

---

## 相关笔记

- 常微分方程的[一阶偏微分方程](../ode/08-first-order-pde.md)中的特征线方程与本章向量线方程具有相同的几何结构。

---

## 参考资料

1. 陈纪修、於崇华、金路：《数学分析》（第三版，下册），高等教育出版社，第十四章（第 1 节至第 5 节）。
