---
title: 等距变换与几何变换
up: 15-linear-mappings-continued.md
tags:
  - 高等代数
  - 解析几何
  - 等距变换
  - 仿射变换
---

# 第16章：等距变换与几何变换

> 前面几章主要通过向量法与坐标法来研究空间几何，本章则转从“几何变换”的视角重新审视欧氏几何与仿射几何。几何变换移动的是点与几何图形本身而保持坐标系不变，与坐标变换正好相对；通过刻画平面与空间中的等距变换与仿射变换，并在克莱因埃尔朗根纲领的框架下对比它们的不变量，可以清晰地理解二次曲面的度量分类与仿射分类之间的区别。

!!! note math-env unnumbered "记号约定"
    若没有特别说明，本章采用以下记号：

    - $\pi$ 表示欧氏空间中的一张平面，空间几何部分统一在三维欧氏空间 $\mathbb{R}^3$ 中讨论。
    - $d(A, B)$ 表示两点 $A, B$ 之间的欧氏距离；$(a, b)$ 表示向量的内积。
    - $\operatorname{id}_M$ 表示集合 $M$ 上的恒等变换；$\tau \circ \sigma$ 表示先施行 $\sigma$、再施行 $\tau$ 的复合映射。
    - $O(n)$ 表示 $n$ 阶实正交矩阵构成的群，$SO(n) = \{A \in O(n) \mid \det A = 1\}$ 表示 $n$ 阶特殊正交群，$GL(n, \mathbb{R})$ 表示 $n$ 阶实可逆矩阵构成的群。
    - 对平面或空间上的几何变换 $\sigma$，当它能诱导出向量空间上的变换时，仍沿用教材记号记为 $\sigma$（或按上下文区分点变换与向量变换）。

---

## 1. 平面上的等距变换

### 1.1 映射与变换回顾

设 $M, N$ 为两个集合。若对 $M$ 中的每个元素 $x$，$N$ 中都有唯一确定的元素 $y$ 与之对应，则称该对应法则 $\sigma: M \to N$ 为从 $M$ 到 $N$ 的**映射（map）**，记 $y = \sigma(x)$ 为 $x$ 的**像（image）**，$x$ 为 $y$ 的一个**原像（preimage）**。

- **单射（injective）**：对任意 $x_1, x_2 \in M$，若 $x_1 \neq x_2$，则 $\sigma(x_1) \neq \sigma(x_2)$。
- **满射（surjective）**：对任意 $y \in N$，存在 $x \in M$ 使得 $\sigma(x) = y$。
- **双射（bijective）**：既是单射又是满射，又称 1-1 映射。

设 $\sigma: M \to N$，$\tau: N \to S$，定义它们的**复合（composition）**（又称乘积）$\tau \circ \sigma: M \to S$ 为

$$
(\tau \circ \sigma)(x) = \tau(\sigma(x)), \qquad \forall x \in M.
$$

映射的复合满足结合律，但一般不满足交换律。集合 $M$ 到自身的映射称为 $M$ 上的**变换（transformation）**；满足 $\operatorname{id}_M(x) = x$（$\forall x \in M$）的变换称为**恒等变换（identity transformation）**。若存在 $\tau: N \to M$ 使得 $\tau \circ \sigma = \operatorname{id}_M$ 且 $\sigma \circ \tau = \operatorname{id}_N$，则称 $\sigma$ **可逆（invertible）**，称 $\tau = \sigma^{-1}$ 为逆映射。映射可逆当且仅当它是双射，且逆映射唯一。

### 1.2 平面等距变换的定义与基本例子

!!! definition math-env numbered "定义 16.1.1（平面等距变换与正交变换）"
    设 $\pi$ 是欧氏空间中的一张平面。如果 $\pi$ 上的一个变换 $\sigma: \pi \to \pi$ 保持任意两点间的距离不变，即对任意 $x, y \in \pi$ 均有

    $$
    d(\sigma(x), \sigma(y)) = d(x, y),
    $$

    则称 $\sigma$ 为 $\pi$ 上的**等距变换（isometry）**。

    若存在点 $P \in \pi$ 满足 $\sigma(P) = P$，则称 $P$ 为 $\sigma$ 的**不动点（fixed point）**。至少有一个不动点的等距变换称为平面 $\pi$ 上的**正交变换（orthogonal transformation）**。

若欧氏空间 $\mathbb{R}^n$ 上的线性正交变换 $\sigma$ 将过原点的平面 $\pi$ 映入自身（$\sigma(\pi) \subseteq \pi$），则限制映射 $\sigma|_{\pi}$ 以原点为不动点，自然是 $\pi$ 上的正交变换。

平面上最基本的等距变换有以下四种：

!!! example math-env numbered "例 16.1.1（平移、旋转、反射与滑移反射）"
    1. **平移（translation）**：取定平行于 $\pi$ 的向量 $v$，定义 $P_v: \pi \to \pi$ 将点 $A$ 映到满足 $\overrightarrow{A P_v(A)} = v$ 的点 $P_v(A)$。$P_v$ 可逆且 $P_v^{-1} = P_{-v}$。在直角坐标系 $xOy$ 下，若 $v = (x_0, y_0)^T$，则点 $A(x, y)$ 与像点 $P_v(A)(x', y')$ 满足

        $$
        \begin{cases}
        x' = x + x_0, \\
        y' = y + y_0.
        \end{cases}
        $$

        当 $v \neq 0$ 时，平移没有不动点。

    2. **旋转（rotation）**：固定点 $O \in \pi$ 与旋转角 $\theta$，定义 $T_\theta: \pi \to \pi$ 将点 $A$ 映到把 $\overrightarrow{OA}$ 绕 $O$ 逆时针旋转 $\theta$ 角所得的点 $T_\theta(A)$。$T_\theta$ 是正交变换，其逆为 $T_{-\theta}$。在以 $O$ 为原点的直角坐标系 $\{O; e_1, e_2\}$ 中，利用极坐标 $x = \rho\cos\alpha, y = \rho\sin\alpha$ 与 $x' = \rho\cos(\alpha+\theta), y' = \rho\sin(\alpha+\theta)$，可得

        $$
        \begin{cases}
        x' = x\cos\theta - y\sin\theta, \\
        y' = x\sin\theta + y\cos\theta.
        \end{cases}
        $$

        更一般地，若旋转中心为 $P_0(x_0, y_0)$，则坐标公式为

        $$
        \begin{cases}
        x' = x_0 + (x - x_0)\cos\theta - (y - y_0)\sin\theta, \\
        y' = y_0 + (x - x_0)\sin\theta + (y - y_0)\cos\theta.
        \end{cases}
        $$

    3. **反射（reflection）**：固定 $\pi$ 上一条直线 $l$，定义 $\psi_l: \pi \to \pi$ 将点 $A$ 映为它关于直线 $l$ 的对称点 $\psi_l(A)$，称 $l$ 为反射轴。直线 $l$ 上每一点都是不动点，且 $\psi_l^{-1} = \psi_l$。

        设直线 $l$ 的法式方程为 $x\cos\alpha - y\sin\alpha + p = 0$（法向量 $n = (\cos\alpha, -\sin\alpha)$）。由 $A\psi_l(A) \perp l$ 且中点落在 $l$ 上，联立

        $$
        \begin{cases}
        (x' - x)\sin\alpha + (y' - y)\cos\alpha = 0, \\
        \dfrac{x + x'}{2}\cos\alpha - \dfrac{y + y'}{2}\sin\alpha + p = 0,
        \end{cases}
        $$

        解得反射变换在直角坐标系下的坐标公式：

        $$
        \begin{cases}
        x' = -x\cos 2\alpha + y\sin 2\alpha - 2p\cos\alpha, \\
        y' = x\sin 2\alpha + y\cos 2\alpha + 2p\sin\alpha.
        \end{cases}
        $$

    4. **滑移反射（glide reflection）**：先作关于直线 $l$ 的反射 $\psi_l$，再沿平行于 $l$ 的非零向量 $v$ 作平移 $P_v$，所得复合变换 $P_v \circ \psi_l$（显然也等于 $\psi_l \circ P_v$）称为滑移反射。它没有不动点。

### 1.3 平面等距变换的性质

在讨论共线点在变换下的行为时，需要用到分比的概念。

!!! definition math-env numbered "定义 16.1.2（共线三点的分比）"
    设 $A, B, C$ 为共线三点且 $B \neq C$，满足 $\overrightarrow{AB} = \lambda \overrightarrow{BC}$ 的实数 $\lambda$ 称为共线三点 $A, B, C$ 的**分比（simple ratio）**，记作 $(A, B, C)$。点 $B$ 位于线段 $AC$ 内部时 $(A, B, C) = \frac{|AB|}{|BC|} > 0$；位于外部时 $(A, B, C) = -\frac{|AB|}{|BC|} < 0$。

平面等距变换保持丰富的几何结构：

!!! proposition math-env numbered "命题 16.1.1（保共线性与保序性）"
    平面上的等距变换 $\sigma$ 把共线的三点映成共线的三点，并保持点的顺序不变；从而 $\sigma$ 把直线映成直线，把线段映成线段。

*证明*：若 $A, B, C$ 共线且 $B$ 在 $A, C$ 之间，则 $d(A, B) + d(B, C) = d(A, C)$。由 $\sigma$ 保距得

$$
d(\sigma(A), \sigma(B)) + d(\sigma(B), \sigma(C)) = d(\sigma(A), \sigma(C)),
$$

由三角不等式的取等条件，知 $\sigma(A), \sigma(B), \sigma(C)$ 共线且 $\sigma(B)$ 位于 $\sigma(A), \sigma(C)$ 之间。$\square$

!!! proposition math-env numbered "命题 16.1.2（保度量与平行性）"
    平面上的等距变换 $\sigma$ 满足：

    1. 保持线段长度、共线三点的分比、线段间夹角以及向量的内积不变；
    2. 把平行直线映成平行直线，进而把平行四边形映成平行四边形。

!!! proposition math-env numbered "命题 16.1.3（可逆性）"
    平面上的等距变换 $\sigma$ 是可逆变换，且其逆变换 $\sigma^{-1}$ 也是等距变换。

*证明要点*：对任意 $A \neq B$，$d(\sigma(A), \sigma(B)) = d(A, B) > 0$，故 $\sigma$ 是单射。为证满射，任取 $\triangle ABC$ 及其像 $\triangle A'B'C'$（二者全等）。对 $\pi$ 上任意一点 $P$：若 $P$ 落在某条边（如 $A'B'$）上，在 $AB$ 边上按距离取点即可找到原像；若 $P$ 不在三边上，在 $AB$ 两侧分别作点 $D, E$ 使 $\triangle ABD \cong \triangle ABE \cong \triangle A'B'P$，则 $\triangle A'B'\sigma(D) \cong \triangle A'B'\sigma(E) \cong \triangle A'B'P$，必有 $P = \sigma(D)$ 或 $P = \sigma(E)$。故 $\sigma$ 是双射，从而可逆；逆变换保距由定义直接验证。$\square$

由于等距变换把平行四边形映成平行四边形，若 $\overrightarrow{AB} = \overrightarrow{CD}$，则 $\overrightarrow{\sigma(A)\sigma(B)} = \overrightarrow{\sigma(C)\sigma(D)}$。因此 $\sigma$ 在平面向量空间上诱导出良定义的**向量变换**（仍记为 $\sigma$）：

$$
\sigma(\overrightarrow{AB}) = \overrightarrow{\sigma(A)\sigma(B)}.
$$

!!! proposition math-env numbered "命题 16.1.4（诱导向量变换的正交性）"
    平面等距变换 $\sigma$ 诱导的向量变换是平面向量空间上的正交线性变换。

*证明*：对任意向量 $a, b$，取点 $A, B, C$ 使 $\overrightarrow{AB} = a, \overrightarrow{BC} = b$，则 $\overrightarrow{AC} = a + b$，由三角形法则立即得

$$
\sigma(a + b) = \overrightarrow{\sigma(A)\sigma(C)} = \overrightarrow{\sigma(A)\sigma(B)} + \overrightarrow{\sigma(B)\sigma(C)} = \sigma(a) + \sigma(b).
$$

对任意实数 $\lambda$，取 $\overrightarrow{AB} = a, \overrightarrow{AC} = \lambda a$。由命题 16.1.1 和命题 16.1.2，$\sigma(A), \sigma(B), \sigma(C)$ 共线且保持顺序与长度比，于是 $\overrightarrow{\sigma(A)\sigma(C)} = \lambda \overrightarrow{\sigma(A)\sigma(B)}$，即 $\sigma(\lambda a) = \lambda \sigma(a)$。因此向量变换 $\sigma$ 是线性的；又它保持向量内积不变，因而是正交变换。$\square$

### 1.4 坐标变换公式、分解与分类

取平面上的直角坐标系 $\{O; e_1, e_2\}$。因为诱导向量变换是正交变换，$\{\sigma(e_1), \sigma(e_2)\}$ 仍是单位正交基，记

$$
(\sigma(e_1), \sigma(e_2)) = (e_1, e_2) A, \qquad A = \begin{pmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{pmatrix} \in O(2).
$$

设 $\sigma(O)$ 的坐标为 $(x_0, y_0)^T$，任意点 $P$ 与 $\sigma(P)$ 的坐标分别为 $X = (x, y)^T$ 与 $X' = (x', y')^T$。由

$$
\overrightarrow{O\sigma(P)} = \overrightarrow{O\sigma(O)} + \overrightarrow{\sigma(O)\sigma(P)} = \overrightarrow{O\sigma(O)} + x\sigma(e_1) + y\sigma(e_2),
$$

得到等距变换 $\sigma$ 在直角坐标系下的**坐标变换公式**：

$$
X' = AX + b, \qquad \text{即} \quad
\begin{cases}
x' = a_{11}x + a_{12}y + x_0, \\
y' = a_{21}x + a_{22}y + y_0,
\end{cases}
$$

其中 $b = (x_0, y_0)^T$，$A \in O(2)$ 称为 $\sigma$ 在该坐标系下的变换矩阵。反之，任意满足 $X' = AX + b$（$A \in O(2)$）的变换 $\sigma$ 必保持 $\|X_1' - X_2'\| = \|A(X_1 - X_2)\| = \|X_1 - X_2\|$，因而必是等距变换。

因为 $A \in O(2)$ 满足 $\det A = \pm 1$，平面等距变换按行列式符号分为两类：

- **第一类等距变换（刚体运动，direct isometry）**：$\det A = 1$，保持坐标系定向（右手系映到右手系）。此时 $A = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$，坐标公式为

    $$
    \begin{cases}
    x' = x_0 + x\cos\theta - y\sin\theta, \\
    y' = y_0 + x\sin\theta + y\cos\theta.
    \end{cases}
    $$

- **第二类等距变换（opposite isometry）**：$\det A = -1$，改变坐标系定向（右手系映到左手系）。此时 $A = \begin{pmatrix} \cos\theta & \sin\theta \\ \sin\theta & -\cos\theta \end{pmatrix}$，坐标公式为

    $$
    \begin{cases}
    x' = x_0 + x\cos\theta + y\sin\theta, \\
    y' = y_0 + x\sin\theta - y\cos\theta.
    \end{cases}
    $$

由上述显式坐标公式直接可得等距变换的分解定理。

!!! theorem math-env numbered "定理 16.1.5（平面等距变换的分解）"
    1. 平面上的第一类等距变换可分解为一个绕原点的旋转与一个平移的复合。
    2. 平面上的第二类等距变换可分解为一个第一类等距变换与一个反射的复合，从而可分解为旋转、平移与反射的复合。

*证明*：(1) 对第一类等距变换，令 $\sigma_2$ 为绕原点转 $\theta$ 角的旋转，$\sigma_1$ 为沿向量 $(x_0, y_0)^T$ 的平移，直接验证 $\sigma = \sigma_1 \circ \sigma_2$。

(2) 对第二类等距变换，令 $\sigma_1$ 为关于 $x$ 轴的反射（$x' = \tilde{x}, y' = -\tilde{y}$），$\sigma_2$ 为

$$
\begin{cases}
\tilde{x} = x\cos\theta + y\sin\theta + x_0, \\
\tilde{y} = -x\sin\theta + y\cos\theta - y_0.
\end{cases}
$$

由于 $\sigma_2$ 的变换矩阵为 $\begin{pmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{pmatrix}$，行列式为 $1$，故 $\sigma_2$ 是第一类等距变换，且 $\sigma = \sigma_1 \circ \sigma_2$。$\square$

从几何上更进一步，可以证明反射是平面等距变换的“基本积木”：

!!! theorem math-env numbered "定理 16.1.6（平面等距变换的三反射分解与完全分类）"
    平面上的任一等距变换都可以表示为**至多三个反射的复合**。具体地：

    1. 两个平行轴反射的复合是平移（平移方向垂直于两轴，距离为两轴间距的 2 倍）；
    2. 两个相交轴反射的复合是绕交点的旋转（旋转角为两轴夹角的 2 倍）；
    3. 任一平面等距变换必属于以下四种类型之一：平移（含恒等变换）、旋转、反射或滑移反射。

*证明要点*：任意等距变换由不共线三点 $A, B, C$ 的像 $A', B', C'$ 唯一确定。若 $A \neq A'$，先作线段 $AA'$ 垂直平分线的反射 $\psi_1$，将 $A$ 映到 $A'$，记 $B_1 = \psi_1(B), C_1 = \psi_1(C)$。若 $B_1 \neq B'$，由 $d(A', B_1) = d(A, B) = d(A', B')$，线段 $B_1 B'$ 的垂直平分线必过 $A'$，作该轴的反射 $\psi_2$，保持 $A'$ 不动并将 $B_1$ 映到 $B'$，记 $C_2 = \psi_2(C_1)$。此时 $C_2$ 与 $C'$ 到 $A'$ 和 $B'$ 的距离分别相等，故要么 $C_2 = C'$（已由至多 2 个反射完成），要么 $C_2$ 与 $C'$ 关于直线 $A'B'$ 对称，再作关于 $A'B'$ 的反射 $\psi_3$ 即可。至于分类：1 个反射是反射，2 个反射按两轴平行或相交分别是平移或旋转，3 个反射（第二类变换）若有不动点则可化简为 1 个反射，若无不动点则是滑移反射。$\square$

| 平面等距变换类型 | 类别（$\det A$） | 最少反射个数 | 不动点集合（非恒等时） |
|------------------|------------------|--------------|------------------------|
| 平移 | 第一类（$+1$） | 2（两平行轴） | 空集 |
| 旋转 | 第一类（$+1$） | 2（两相交轴） | 唯一旋转中心 |
| 反射 | 第二类（$-1$） | 1 | 整条反射轴 |
| 滑移反射 | 第二类（$-1$） | 3 | 空集 |

!!! example math-env numbered "例 16.1.2（求关于一般直线的反射变换公式）"
    求平面直角坐标系中以直线 $l: x + y + 1 = 0$ 为反射轴的反射变换公式，并求原点 $O(0, 0)$ 与点 $A(1, 1)$ 的像。

    *解*：将 $l$ 化为法式方程 $\frac{1}{\sqrt{2}}x + \frac{1}{\sqrt{2}}y + \frac{1}{\sqrt{2}} = 0$，即 $\cos\alpha = \frac{1}{\sqrt{2}}$，$\sin\alpha = -\frac{1}{\sqrt{2}}$，$p = \frac{1}{\sqrt{2}}$。由此 $\cos 2\alpha = 0$，$\sin 2\alpha = -1$，$2p\cos\alpha = 1$，$2p\sin\alpha = -1$。代入反射坐标公式得

    $$
    \begin{cases}
    x' = -y - 1, \\
    y' = -x - 1.
    \end{cases}
    $$

    代入坐标即得 $O'(-1, -1)$，$A'(-2, -2)$。直接检验知线段 $OO'$ 与 $AA'$ 的中点都在 $x + y + 1 = 0$ 上，且方向向量均为 $(1, 1)$，与 $l$ 垂直。

---

## 2. 平面上的仿射变换

等距变换要求保持两点距离不变；如果放宽这一要求，只要求变换把直线映成直线，就得到更一般的仿射变换。

### 2.1 定义与常见例子

!!! definition math-env numbered "定义 16.2.1（平面仿射变换）"
    平面 $\pi$ 上的一个可逆变换 $\sigma: \pi \to \pi$，如果将 $\pi$ 上的任一条直线都满射为一条直线，则称 $\sigma$ 为平面 $\pi$ 上的**仿射变换（affine transformation）**。

由定义立即可得仿射变换把共线点组映成共线点组，把不共线点组映成不共线点组。反之，只需检验“保三点共线”就足以判定可逆变换是仿射变换。

!!! proposition math-env numbered "命题 16.2.1（仿射变换的等价刻画）"
    平面上的可逆变换 $\sigma$ 是仿射变换，当且仅当 $\sigma$ 将任意共线的三点映成共线的三点。

*证明要点*：必要性显然。证充分性时，先证 $\sigma$ 将任意不共线三点映成不共线三点：若不然，存在不共线三点 $A_0, B_0, C_0$ 的像共线于直线 $l'$。对平面上不在这三点两两连线上的任意一点 $P_0$，连线 $P_0 A_0$ 与 $B_0 C_0$ 交于点 $Q$（或与三边之二相交），由保共线性知 $\sigma(Q) \in l'$，进而 $\sigma(P_0) \in l'$，于是整个平面都被映入直线 $l'$，与 $\sigma$ 是单射矛盾。再对任一直线 $l$ 取两点 $A, B$，记过 $\sigma(A), \sigma(B)$ 的直线为 $l'$，则 $\sigma(l) \subseteq l'$。对任意 $P' \in l'$，由满射性存在 $P$ 使 $\sigma(P) = P'$；若 $P \notin l$，则不共线的 $A, B, P$ 被映成共线三点，矛盾，故 $P \in l$，即 $\sigma(l) = l'$。$\square$

!!! corollary math-env numbered "推论 16.2.2"
    平面仿射变换的逆变换仍是平面仿射变换。

平面上常见的仿射变换包括：

1. **等距变换**：由命题 16.1.1 和命题 16.1.3，等距变换都是仿射变换。
2. **伸缩变换（scaling / stretch）**：取定直线 $l$（伸缩轴）和正数 $\lambda$（伸缩系数），将点 $A$ 映到与 $A$ 在 $l$ 同侧、满足 $A\sigma(A) \perp l$ 且 $d(\sigma(A), l) = \lambda d(A, l)$ 的点。$\lambda > 1$ 时称为拉伸，$\lambda < 1$ 时称为压缩。当伸缩轴为 $x$ 轴或 $y$ 轴时，坐标公式分别为 $(x', y') = (x, \lambda y)$ 或 $(\lambda x, y)$。
3. **位似变换（homothety）**：取定中心 $O(x_0, y_0)$ 与非零实数 $\lambda$，定义 $\sigma(A)$ 满足 $\overrightarrow{O\sigma(A)} = \lambda \overrightarrow{OA}$。其坐标公式为

    $$
    \begin{cases}
    x' = \lambda x + (1 - \lambda)x_0, \\
    y' = \lambda y + (1 - \lambda)y_0.
    \end{cases}
    $$

    其逆变换是以同一点为中心、位似系数为 $1/\lambda$ 的位似变换。
4. **相似变换（similarity）**：存在正数 $\lambda$（相似比）使对任意 $A, B \in \pi$ 有 $d(\sigma(A), \sigma(B)) = \lambda d(A, B)$。取以原点为中心、位似系数为 $1/\lambda$ 的位似变换 $\tau$，则 $\psi = \tau \circ \sigma$ 是等距变换，从而 $\sigma = \tau^{-1} \circ \psi$。可见**相似变换必可分解为位似变换与等距变换的复合**，坐标公式为

    $$
    \begin{cases}
    x' = \lambda(a_{11}x + a_{12}y + x_0), \\
    y' = \lambda(a_{21}x + a_{22}y + y_0),
    \end{cases}
    \qquad A = (a_{ij}) \in O(2),\ \lambda > 0.
    $$

### 2.2 平面仿射变换的性质与基本定理

!!! proposition math-env numbered "命题 16.2.3（保平行性）"
    平面仿射变换把平行直线映成平行直线。

*证明*：设 $l_1 \parallel l_2$，$l_1' = \sigma(l_1), l_2' = \sigma(l_2)$。若 $l_1'$ 与 $l_2'$ 交于点 $P$，则存在 $A \in l_1, B \in l_2$ 使 $\sigma(A) = \sigma(B) = P$，由 $l_1 \cap l_2 = \varnothing$ 知 $A \neq B$，与 $\sigma$ 是单射矛盾。$\square$

由此仿射变换把平行四边形映成平行四边形，同样在平面向量空间上诱导出良定义的向量变换 $\sigma(\overrightarrow{AB}) = \overrightarrow{\sigma(A)\sigma(B)}$。一个核心结论是：即便没有任何度量假设，这个诱导向量变换也必然是线性的。

!!! theorem math-env numbered "定理 16.2.4（诱导向量变换的线性性）"
    平面仿射变换 $\sigma$ 诱导的向量变换是平面向量空间上的线性变换。

*证明*：保持加法 $\sigma(a + b) = \sigma(a) + \sigma(b)$ 的证明与命题 16.1.4 相同。下面证 $\sigma(\lambda a) = \lambda \sigma(a)$（$\lambda \in \mathbb{R}$）。

对任意非零向量 $a$ 和实数 $\lambda$，作 $\overrightarrow{AB} = a, \overrightarrow{AC} = \lambda a$。因 $A, B, C$ 共线，像点 $\sigma(A), \sigma(B), \sigma(C)$ 也共线，故存在实数 $\mu$ 使得 $\sigma(\lambda a) = \mu \sigma(a)$。

**第一步（证明 $\mu$ 与 $a$ 无关，且满足域自同态与保序性）**：设 $b$ 与 $a$ 不共线，作 $\overrightarrow{AB} = a, \overrightarrow{AC} = b, \overrightarrow{AD} = \lambda a, \overrightarrow{AE} = \lambda b$，则 $BC \parallel DE$。由保平行性得 $B'C' \parallel D'E'$，再由 $\overrightarrow{A'D'} = \mu \overrightarrow{A'B'}$ 得 $\overrightarrow{A'E'} = \mu \overrightarrow{A'C'}$，即 $\sigma(\lambda b) = \mu \sigma(b)$。若 $b$ 与 $a$ 共线，借助一个与 $a$ 不共线的辅助向量 $c$ 过渡两次即可。故可记 $\mu = \mu(\lambda)$。

- **保号性**：若 $\lambda > 0$，设 $\sigma(\sqrt{\lambda}\, a) = \nu \sigma(a)$（$\nu \neq 0$），则 $\sigma(\lambda a) = \sigma(\sqrt{\lambda}(\sqrt{\lambda}\, a)) = \nu^2 \sigma(a)$，故 $\mu(\lambda) = \nu^2 > 0$。
- **加性与乘性**：由 $\sigma((\lambda + \eta)a) = \sigma(\lambda a) + \sigma(\eta a)$ 得 $\mu(\lambda + \eta) = \mu(\lambda) + \mu(\eta)$，从而 $\mu(0) = 0, \mu(-\lambda) = -\mu(\lambda)$；由 $\sigma(\lambda(\eta a)) = \mu(\lambda)\mu(\eta)\sigma(a)$ 得 $\mu(\lambda\eta) = \mu(\lambda)\mu(\eta)$，且 $\mu(1) = 1$。

**第二步（证明对一切 $\lambda \in \mathbb{R}$ 有 $\mu(\lambda) = \lambda$）**：

1. 对正整数 $n$，$\mu(n) = \mu(1 + \dots + 1) = n\mu(1) = n$。
2. 对正有理数 $\lambda = n/m$，$m\mu(\lambda) = \mu(m)\mu(\lambda) = \mu(m\lambda) = \mu(n) = n$，故 $\mu(\lambda) = \lambda$；由 $\mu(-\lambda) = -\mu(\lambda)$ 知对一切有理数均有 $\mu(\lambda) = \lambda$。
3. 对无理数 $\lambda$，若 $\mu(\lambda) \neq \lambda$，不妨设 $\mu(\lambda) > \lambda$。由有理数在 $\mathbb{R}$ 中的稠密性，存在有理数 $q \in (\lambda, \mu(\lambda))$。一方面 $\mu(q - \lambda) = \mu(q) - \mu(\lambda) = q - \mu(\lambda) < 0$；另一方面 $q - \lambda > 0$，由保号性应有 $\mu(q - \lambda) > 0$，矛盾。故对一切实数 $\lambda$ 均有 $\mu(\lambda) = \lambda$。$\square$

由诱导向量变换的线性性，立即得到仿射变换最重要的三个几何不变量与基本定理：

!!! proposition math-env numbered "命题 16.2.5（保分比与保面积比）"
    平面仿射变换 $\sigma$ 保持：

    1. **共线三点的分比不变**：$(\sigma(A), \sigma(B), \sigma(C)) = (A, B, C)$；
    2. **平面图形的面积比不变**：对任意两个平面图形 $F_1, F_2$，其像图形面积之比等于原图形面积之比，且像图形面积与原图形面积之比为与图形选取无关的正常数，称为 $\sigma$ 的**变积系数（area scaling factor）**。

*证明要点*：分比不变由 $\overrightarrow{AB} = \lambda\overrightarrow{BC} \implies \overrightarrow{A'B'} = \lambda\overrightarrow{B'C'}$ 直接得证。面积比方面，只需对任意两个三角形 $\triangle A_1B_1C_1$（边向量 $a_1, b_1$）与 $\triangle A_2B_2C_2$（边向量 $a_2, b_2$）证明。因 $a_1, b_1$ 不共线，设 $a_2 = k_1 a_1 + k_2 b_1$，$b_2 = l_1 a_1 + l_2 b_1$，则由线性性 $a_2' = k_1 a_1' + k_2 b_1'$，$b_2' = l_1 a_1' + l_2 b_1'$。外积给出

$$
a_2 \times b_2 = (k_1 l_2 - k_2 l_1)(a_1 \times b_1), \qquad a_2' \times b_2' = (k_1 l_2 - k_2 l_1)(a_1' \times b_1'),
$$

故 $\dfrac{S_{\triangle A_2'B_2'C_2'}}{S_{\triangle A_1'B_1'C_1'}} = \dfrac{|a_2' \times b_2'|}{|a_1' \times b_1'|} = |k_1 l_2 - k_2 l_1| = \dfrac{S_{\triangle A_2 B_2 C_2}}{S_{\triangle A_1 B_1 C_1}}$。移项即得 $\dfrac{S_{\triangle A_2'B_2'C_2'}}{S_{\triangle A_2B_2C_2}} = \dfrac{S_{\triangle A_1'B_1'C_1'}}{S_{\triangle A_1B_1C_1}}$ 为常数。$\square$

!!! theorem math-env numbered "定理 16.2.6（平面仿射变换基本定理）"
    任一平面仿射变换被不共线三点的像唯一确定；反之，给定平面上任意两组不共线三点 $A, B, C$ 与 $A', B', C'$，存在唯一的平面仿射变换 $\sigma$ 使得 $\sigma(A) = A', \sigma(B) = B', \sigma(C) = C'$。

*证明*：对平面上任意一点 $D$，由 $A, B, C$ 不共线，存在唯一实数 $\lambda, \mu$ 使 $\overrightarrow{AD} = \lambda\overrightarrow{AB} + \mu\overrightarrow{AC}$。由诱导向量变换的线性性，

$$
\overrightarrow{A'\sigma(D)} = \lambda\overrightarrow{A'B'} + \mu\overrightarrow{A'C'},
$$

从而 $\sigma(D)$ 唯一确定。反过来，用此式定义的变换显然可逆且在仿射坐标系下具有非退化线性坐标形式，因而是仿射变换。$\square$

### 2.3 仿射坐标系与坐标变换公式

取平面上一点 $O$ 和两个不共线向量 $e_1, e_2$，构成平面的一个**仿射坐标系（affine coordinate system）** $\{O; e_1, e_2\}$。对平面上任意点 $P$，满足 $\overrightarrow{OP} = xe_1 + ye_2$ 的唯一实数对 $(x, y)$ 称为点 $P$ 在该仿射坐标系下的坐标。

设 $\sigma$ 为平面仿射变换，记 $\sigma(O)$ 的坐标为 $(x_0, y_0)^T$，且

$$
\begin{cases}
\sigma(e_1) = c_{11}e_1 + c_{21}e_2, \\
\sigma(e_2) = c_{12}e_1 + c_{22}e_2.
\end{cases}
$$

由于 $\sigma(e_1), \sigma(e_2)$ 不共线，变换矩阵 $C = \begin{pmatrix} c_{11} & c_{12} \\ c_{21} & c_{22} \end{pmatrix}$ 满足 $\det C \neq 0$（即 $C \in GL(2, \mathbb{R})$）。点 $P(x, y)$ 与像点 $\sigma(P)(x', y')$ 满足平面仿射变换的**坐标变换公式**：

$$
X' = CX + b, \qquad \text{即} \quad
\begin{cases}
x' = c_{11}x + c_{12}y + x_0, \\
y' = c_{21}x + c_{22}y + y_0,
\end{cases}
\qquad \det C \neq 0.
$$

反之，任意形如 $X' = CX + b$（$\det C \neq 0$）的变换必是平面仿射变换。

由 $\sigma(e_1) \times \sigma(e_2) = (\det C)(e_1 \times e_2)$ 可以看出两个几何结论：

- **定向分类**：$\det C > 0$ 时称 $\sigma$ 为**第一类仿射变换**（保定向），$\det C < 0$ 时称 $\sigma$ 为**第二类仿射变换**（反定向）。
- **变积系数**：

    $$
    \frac{|\sigma(e_1) \times \sigma(e_2)|}{|e_1 \times e_2|} = |\det C|.
    $$

### 2.4 平面仿射变换的分解与计算

与矩阵的奇异值分解（或极分解）相对应，任意平面仿射变换都可以拆解为最直观的几何动作。

!!! theorem math-env numbered "定理 16.2.7（平面仿射变换的分解）"
    平面上任一仿射变换 $\sigma$ 都可分解为 $\sigma = \sigma_1 \circ \sigma_2 \circ \sigma_3$，其中 $\sigma_1$ 是平移，$\sigma_2$ 是保持原点不动、沿两个互相垂直方向的伸缩变换之积，$\sigma_3$ 是保持原点不动的正交变换。

*证明*：在直角坐标系 $\{O; e_1, e_2\}$ 下将 $\sigma$ 写为 $\sigma = \sigma_1 \circ \tau$，其中 $\sigma_1$ 为平移 $(x', y') = (x + x_0, y + y_0)$，$\tau$ 为保持原点不动的线性仿射变换，其矩阵为可逆矩阵 $C$。

由于 $C^T C$ 是 2 阶实对称正定矩阵（详见[第8章](08-eigenvalues-and-eigenvectors.md)与[第10章](10-quadratic-forms.md)），存在一组单位正交特征向量 $\varepsilon_1, \varepsilon_2$ 满足 $(C^T C)\varepsilon_i = \lambda_i \varepsilon_i$（$i = 1, 2$）。记 $\varepsilon_i' = \tau(\varepsilon_i) = C\varepsilon_i$，则内积满足

$$
(\varepsilon_i', \varepsilon_j') = \varepsilon_i^T (C^T C) \varepsilon_j = \lambda_j \delta_{ij}, \qquad i, j = 1, 2.
$$

于是 $\lambda_1, \lambda_2 > 0$，且 $\varepsilon_1', \varepsilon_2'$ 互相垂直，长度分别为 $\sqrt{\lambda_1}, \sqrt{\lambda_2}$。令单位向量 $\varepsilon_i'' = \frac{1}{\sqrt{\lambda_i}}\varepsilon_i'$（$i = 1, 2$）。

- 定义保持原点不动的线性变换 $\sigma_3$ 使 $\sigma_3(\varepsilon_i) = \varepsilon_i''$（$i = 1, 2$）。因为 $\sigma_3$ 将单位正交基映为单位正交基，所以 $\sigma_3$ 是正交变换。
- 定义保持原点不动的线性变换 $\sigma_2$ 使 $\sigma_2(\varepsilon_i'') = \varepsilon_i' = \sqrt{\lambda_i}\varepsilon_i''$（$i = 1, 2$）。$\sigma_2$ 正是沿两个互相垂直方向 $\varepsilon_1'', \varepsilon_2''$ 的伸缩变换之积。

在基 $\varepsilon_1, \varepsilon_2$ 上有 $(\sigma_2 \circ \sigma_3)(\varepsilon_i) = \varepsilon_i' = \tau(\varepsilon_i)$，故 $\tau = \sigma_2 \circ \sigma_3$，从而 $\sigma = \sigma_1 \circ \sigma_2 \circ \sigma_3$。$\square$

下面通过三个典型例题展示仿射变换的计算技巧与几何应用。

!!! example math-env numbered "例 16.2.1（求直线在仿射变换下的像）"
    设仿射变换 $\sigma$ 在仿射坐标系 $\{O; e_1, e_2\}$ 下的坐标变换公式为

    $$
    \begin{cases}
    x' = x + 2, \\
    y' = 3x - y + 1,
    \end{cases}
    $$

    求直线 $l: 2x + y - 1 = 0$ 在 $\sigma$ 下的像 $\sigma(l)$ 的方程。

    *解（方法一：反解代入）*：由变换公式解出 $x = x' - 2$，$y = 3x' - y' - 5$，代入 $2x + y - 1 = 0$ 得

    $$
    2(x' - 2) + (3x' - y' - 5) - 1 = 0 \implies 5x' - y' - 10 = 0.
    $$

    故 $\sigma(l)$ 的方程为 $5x - y - 10 = 0$。

    *解（方法二：待定像方程）*：设 $\sigma(l)$ 的方程为 $Ax + By + C = 0$，将 $x', y'$ 的表达式代入得 $A(x + 2) + B(3x - y + 1) + C = 0$。它与 $2x + y - 1 = 0$ 表示同一条直线，故

    $$
    \frac{A + 3B}{2} = \frac{-B}{1} = \frac{2A + B + C}{-1},
    $$

    解得 $A : B : C = -5 : 1 : 10$，同样得到 $5x - y - 10 = 0$。

!!! example math-env numbered "例 16.2.2（由两条直线和一个点的像反求仿射变换）"
    在仿射坐标系 $\{O; e_1, e_2\}$ 中，仿射变换 $\sigma$ 把直线 $2x - y = 0$ 变成 $x - 1 = 0$，把直线 $x + 2y - 1 = 0$ 变成 $y + 1 = 0$，并把点 $(0, 1)$ 变成点 $(-1, 8)$。求 $\sigma$ 的坐标变换公式。

    *解*：直接待定六个系数计算量较大，利用直线方程的原像关系可以一步到位。因为直线 $x' - 1 = 0$ 的原像方程是 $2x - y = 0$，且 $x' - 1$ 是 $x, y$ 的一次式，必存在非零常数 $s$ 使得

    $$
    x' - 1 = s(2x - y).
    $$

    将 $(x, y) = (0, 1)$ 与 $(x', y') = (-1, 8)$ 代入，得 $-1 - 1 = s(-1)$，故 $s = 2$，于是 $x' = 4x - 2y + 1$。

    同理，直线 $y' + 1 = 0$ 的原像为 $x + 2y - 1 = 0$，存在非零常数 $t$ 使得

    $$
    y' + 1 = t(x + 2y - 1).
    $$

    代入 $(0, 1) \mapsto (-1, 8)$ 得 $8 + 1 = t(0 + 2 - 1)$，故 $t = 9$，于是 $y' = 9x + 18y - 10$。所求坐标变换公式为

    $$
    \begin{cases}
    x' = 4x - 2y + 1, \\
    y' = 9x + 18y - 10.
    \end{cases}
    $$

!!! example math-env numbered "例 16.2.3（用变积系数求椭圆面积）"
    证明椭圆 $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$（$a, b > 0$）围成的面积为 $\pi ab$。

    *证明*：作仿射变换 $\sigma$：

    $$
    \begin{cases}
    x' = \dfrac{x}{a}, \\
    y' = \dfrac{y}{b}.
    \end{cases}
    $$

    其变换矩阵为 $C = \operatorname{diag}(1/a, 1/b)$，变积系数为 $|\det C| = \frac{1}{ab}$。在 $\sigma$ 下，椭圆变为单位圆 $x'^2 + y'^2 = 1$（面积为 $\pi$）。由变积系数定义得

    $$
    \frac{\pi}{S_{\text{椭圆}}} = \frac{1}{ab} \implies S_{\text{椭圆}} = \pi ab. \qquad \square
    $$

---

## 3. 空间等距变换

下面将平面等距变换的理论推广到三维欧氏空间 $\mathbb{R}^3$。

### 3.1 定义、基本例子与性质

!!! definition math-env numbered "定义 16.3.1（空间等距变换与正交变换）"
    三维空间 $\mathbb{R}^3$ 到自身的一个变换 $\sigma$，若保持任意两点间的距离不变，则称为**空间等距变换（spatial isometry）**。至少有一个不动点的空间等距变换称为**空间正交变换（spatial orthogonal transformation）**。

三维空间中的基本等距变换包括：

- **空间平移**：满足 $\overrightarrow{P\sigma(P)} = v$（定向量 $v$）。当 $v \neq 0$ 时没有不动点，不是正交变换。
- **绕定直线的旋转**：空间中所有点绕某条固定直线 $l$ 旋转定角 $\theta$，直线 $l$ 上每一点都是不动点，是正交变换。
- **镜面反射（mirror reflection）**：将空间每一点映为它关于定平面 $\pi$ 的对称点，平面 $\pi$ 上每一点都是不动点，是正交变换。

与平面情形几乎相同的论证可以证明以下性质：

!!! proposition math-env numbered "命题 16.3.1（空间等距变换的基本性质）"
    空间等距变换 $\sigma$ 具有如下性质：

    1. $\sigma$ 是可逆变换，且 $\sigma^{-1}$ 仍是空间等距变换；
    2. 把共线点组映成共线点组，把直线映成直线，把平行直线映成平行直线；
    3. 保持线段长度、向量夹角与向量内积不变；
    4. 诱导的向量变换 $\sigma(\overrightarrow{AB}) = \overrightarrow{\sigma(A)\sigma(B)}$ 是 $\mathbb{R}^3$ 上的正交线性变换。

### 3.2 坐标变换公式与分类

在空间直角坐标系 $\{O; e_1, e_2, e_3\}$ 中，记 $(\sigma(e_1), \sigma(e_2), \sigma(e_3)) = (e_1, e_2, e_3)C$，其中 $C = (c_{ij})_{3 \times 3} \in O(3)$；记 $\overrightarrow{O\sigma(O)} = x_0 e_1 + y_0 e_2 + z_0 e_3$。对任意点 $M(x, y, z)$ 与像点 $\sigma(M)(x', y', z')$，由 $\overrightarrow{O\sigma(M)} = \overrightarrow{O\sigma(O)} + x\sigma(e_1) + y\sigma(e_2) + z\sigma(e_3)$ 得坐标变换公式：

$$
X' = CX + b, \qquad \text{即} \quad
\begin{cases}
x' = c_{11}x + c_{12}y + c_{13}z + x_0, \\
y' = c_{21}x + c_{22}y + c_{23}z + y_0, \\
z' = c_{31}x + c_{32}y + c_{33}z + z_0,
\end{cases}
\qquad C \in O(3).
$$

反之，任意满足此式且 $C \in O(3)$ 的变换必是空间等距变换。按 $\det C = \pm 1$，空间等距变换也分为两类：

- **第一类空间等距变换**（刚体运动）：$\det C = 1$（即 $C \in SO(3)$），保持空间定向；
- **第二类空间等距变换**：$\det C = -1$，改变空间定向。

### 3.3 空间等距变换的分解与完整分类

三维空间的第一类正交变换有一个极为优美的经典结论（欧拉旋转定理）：

!!! theorem math-env numbered "定理 16.3.2（有不动点的第一类空间等距变换）"
    第一类空间等距变换 $\sigma$ 若有不动点，则 $\sigma$ 必是绕过该不动点的某条直线的旋转。

*证明*：**第一步（寻找不动直线）**。取不动点为新直角坐标系原点 $O$，则 $\sigma$ 的坐标形式为 $X' = CX$，其中 $C \in SO(3)$。考察不动点方程 $(C - E)X = 0$。由于 $C^T C = E$ 且 $\det C = 1$，有

$$
\det(C - E) = \det(C - C C^T) = \det(C) \det(E - C^T) = \det(E - C) = (-1)^3 \det(C - E) = -\det(C - E),
$$

故 $\det(C - E) = 0$。从而 $(C - E)X = 0$ 存在非零解 $X_0$，直线 $l = \{tX_0 \mid t \in \mathbb{R}\}$ 上每一点都是不动点。

**第二步（化为绕 $z$ 轴旋转）**。保持原点不动，以不动直线 $l$ 为 $z$ 轴重新建立直角坐标系 $\{O; e_1, e_2, e_3\}$。因为 $\sigma(e_3) = e_3$，新坐标系下的变换矩阵 $C$ 满足 $c_{13} = c_{23} = 0, c_{33} = 1$；再由 $C$ 的正交性（第三行模长为 1）得 $c_{31} = c_{32} = 0$。于是 $C$ 具有分块形式

$$
C = \begin{pmatrix} c_{11} & c_{12} & 0 \\ c_{21} & c_{22} & 0 \\ 0 & 0 & 1 \end{pmatrix}.
$$

由 $C \in SO(3)$ 知左上角 2 阶子块属于 $SO(2)$，可写为 $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$。因此 $\sigma$ 在新坐标系下为

$$
\begin{cases}
x' = x\cos\theta - y\sin\theta, \\
y' = x\sin\theta + y\cos\theta, \\
z' = z,
\end{cases}
$$

这正是绕 $z$ 轴转 $\theta$ 角的旋转。$\square$

将上述讨论推广到第二类变换及一般无不动点的情形，得到以下分解定理。

!!! theorem math-env numbered "定理 16.3.3（有不动点的第二类空间等距变换）"
    第二类空间等距变换 $\sigma$ 若有不动点，则它必是一个镜面反射与一个绕某固定直线旋转的复合。更精确地，可以选取该旋转轴与反射面垂直且交于不动点，此时二者可交换，称这种变换为**旋转反射（rotoreflection）**。

*证明要点*：取不动点为原点，矩阵 $C \in O(3)$ 满足 $\det C = -1$。类似计算 $\det(C + E) = \det(C + C C^T) = \det(C)\det(E + C^T) = -\det(C + E)$，得 $\det(C + E) = 0$，故 $-1$ 是 $C$ 的特征值。取对应于特征值 $-1$ 的单位特征向量作为 $e_3$ 建立直角坐标系，则 $C = \begin{pmatrix} \cos\theta & -\sin\theta & 0 \\ \sin\theta & \cos\theta & 0 \\ 0 & 0 & -1 \end{pmatrix}$，它正是绕 $z$ 轴旋转 $\theta$ 角与关于 $xOy$ 平面镜面反射的可交换复合。$\square$

!!! theorem math-env numbered "定理 16.3.4（一般空间等距变换的分解）"
    1. 第一类空间等距变换可分解为绕某固定直线的旋转与平移的复合。
    2. 第二类空间等距变换可分解为一个镜面反射与一个第一类空间等距变换的复合。

进一步地，对一般无不动点的空间等距变换，将平移向量分解为平行于特征轴（或反射面）和垂直于它的两个分量，垂直分量可被吸收到旋转轴（或反射面）的平移中，从而得到三维空间等距变换的完整几何分类：

| 空间等距变换类型 | 类别（$\det C$） | 标准几何形式 | 不动点情况（非恒等时） |
|------------------|------------------|--------------|------------------------|
| 平移 | 第一类（$+1$） | 沿非零向量 $v$ 平移 | 无不动点 |
| 旋转 | 第一类（$+1$） | 绕定直线 $l$ 旋转 $\theta$ 角 | 不动点集为整条旋转轴 $l$ |
| 螺旋运动（screw motion） | 第一类（$+1$） | 绕定直线 $l$ 旋转 $\theta$ 角并与沿 $l$ 方向的非零平移复合 | 无不动点 |
| 镜面反射 | 第二类（$-1$） | 关于定平面 $\pi$ 对称 | 不动点集为整个反射面 $\pi$ |
| 旋转反射（rotoreflection） | 第二类（$-1$） | 绕定直线 $l$ 旋转（$\theta \neq 0$）并与关于垂直于 $l$ 的平面 $\pi$ 的反射复合 | 唯一不动点 $l \cap \pi$（当 $\theta = \pi$ 时即中心反演） |
| 滑移反射（glide reflection） | 第二类（$-1$） | 关于平面 $\pi$ 反射并与平行于 $\pi$ 的非零平移复合 | 无不动点 |

!!! remark math-env unnumbered "注"
    在三维空间中，两个平行平面的镜面反射之积是空间平移，两个相交平面的镜面反射之积是绕两平面交线的旋转。相应地，三维空间中的任一等距变换都可表示为至多四个镜面反射的复合。

!!! example math-env numbered "例 16.3.1（求空间旋转的不动直线与旋转角）"
    验证空间变换

    $$
    \begin{cases}
    x' = \dfrac{1}{2}x - \dfrac{1}{\sqrt{2}}y - \dfrac{1}{2}z, \\[6pt]
    y' = \dfrac{1}{\sqrt{2}}x + \dfrac{1}{\sqrt{2}}z, \\[6pt]
    z' = -\dfrac{1}{2}x - \dfrac{1}{\sqrt{2}}y + \dfrac{1}{2}z
    \end{cases}
    $$

    是第一类空间等距变换，并求它的旋转轴方程与旋转角。

    *解*：写出变换矩阵

    $$
    C = \begin{pmatrix}
    \frac{1}{2} & -\frac{1}{\sqrt{2}} & -\frac{1}{2} \\[4pt]
    \frac{1}{\sqrt{2}} & 0 & \frac{1}{\sqrt{2}} \\[4pt]
    -\frac{1}{2} & -\frac{1}{\sqrt{2}} & \frac{1}{2}
    \end{pmatrix}.
    $$

    直接计算列向量内积知 $C^T C = E$，且 $\det C = \frac{1}{\sqrt{2}}\left(\frac{1}{2\sqrt{2}} + \frac{1}{2\sqrt{2}}\right) + \frac{1}{\sqrt{2}}\left(\frac{1}{2\sqrt{2}} + \frac{1}{2\sqrt{2}}\right) = 1$，故 $\sigma$ 是保持原点不动的第一类空间等距变换（必为绕过原点直线的旋转）。

    求旋转轴：解 $(C - E)X = 0$，即

    $$
    \begin{cases}
    -\dfrac{1}{2}x - \dfrac{1}{\sqrt{2}}y - \dfrac{1}{2}z = 0, \\[6pt]
    \dfrac{1}{\sqrt{2}}x - y + \dfrac{1}{\sqrt{2}}z = 0, \\[6pt]
    -\dfrac{1}{2}x - \dfrac{1}{\sqrt{2}}y - \dfrac{1}{2}z = 0.
    \end{cases}
    $$

    两式相加消去 $y$（由第一式得 $y = -\frac{1}{\sqrt{2}}(x + z)$，代入第二式得 $\sqrt{2}(x + z) = 0$），解得 $x + z = 0, y = 0$。故旋转轴的方向向量为 $u = (1, 0, -1)^T$，直线方程为 $\dfrac{x}{1} = \dfrac{y}{0} = \dfrac{z}{-1}$。

    求旋转角：旋转矩阵在不同标准正交基下相似，其迹不变，故 $\operatorname{tr}(C) = 1 + 2\cos\theta$。这里 $\operatorname{tr}(C) = \frac{1}{2} + 0 + \frac{1}{2} = 1$，于是 $\cos\theta = 0$，旋转角为 $\theta = \pm\dfrac{\pi}{2}$（具体正负取决于旋转轴的正向选取：取单位轴向量 $e_3' = \frac{1}{\sqrt{2}}(1, 0, -1)^T$ 与垂直向量 $e_1' = (0, 1, 0)^T$，则 $C e_1' = \left(-\frac{1}{\sqrt{2}}, 0, -\frac{1}{\sqrt{2}}\right)^T = -(e_3' \times e_1')$，按右手定则对应绕 $e_3'$ 旋转 $-\frac{\pi}{2}$，即绕 $-e_3'$ 旋转 $\frac{\pi}{2}$）。

---

## 4. 空间仿射变换

### 4.1 定义与基本性质

!!! definition math-env numbered "定义 16.4.1（空间仿射变换）"
    三维空间 $\mathbb{R}^3$ 到自身的一个可逆变换 $\sigma$，如果将任一平面都映成平面，则称 $\sigma$ 为**空间仿射变换（spatial affine transformation）**。

与平面情形类似，空间仿射变换的逆变换仍是空间仿射变换。因为直线可视为两平面的交线，平行直线共面且不相交，由此直接推出以下一系列性质：

!!! proposition math-env numbered "命题 16.4.1（空间仿射变换的基本性质）"
    空间仿射变换 $\sigma$ 满足：

    1. 把共线点组映成共线点组，共面点组映成共面点组；
    2. 把直线映成直线，平行直线映成平行直线，平行平面映成平行平面；
    3. 诱导的向量变换 $\sigma(\overrightarrow{AB}) = \overrightarrow{\sigma(A)\sigma(B)}$ 是 $\mathbb{R}^3$ 上的可逆线性变换；
    4. 保持共线三点的分比不变；
    5. 保持两个平行平面上（或同一平面上）平面图形的面积比不变，也保持空间中任意两个立体图形的体积比不变；
    6. **唯一确定性**：空间仿射变换被不共面四点的像唯一确定（反之，任意两组不共面四点之间存在唯一空间仿射变换）。

### 4.2 空间仿射坐标系与坐标变换公式

取空间中一点 $O$ 与三个不共面向量 $e_1, e_2, e_3$，构成空间的**仿射坐标系** $\{O; e_1, e_2, e_3\}$。点 $P$ 满足 $\overrightarrow{OP} = xe_1 + ye_2 + ze_3$ 时，称 $(x, y, z)$ 为 $P$ 在该仿射坐标系下的坐标。

设 $\sigma(O)$ 的坐标为 $(x_0, y_0, z_0)^T$，且 $(\sigma(e_1), \sigma(e_2), \sigma(e_3)) = (e_1, e_2, e_3)C$，则空间仿射变换 $\sigma$ 的**坐标变换公式**为

$$
X' = CX + b, \qquad \text{即} \quad
\begin{cases}
x' = c_{11}x + c_{12}y + c_{13}z + x_0, \\
y' = c_{21}x + c_{22}y + c_{23}z + y_0, \\
z' = c_{31}x + c_{32}y + c_{33}z + z_0,
\end{cases}
\qquad C \in GL(3, \mathbb{R}).
$$

因为混合积满足 $(\sigma(e_1), \sigma(e_2), \sigma(e_3)) = (\det C)(e_1, e_2, e_3)$，空间仿射变换的**变积系数（体积比）**恰好为 $|\det C|$：任意立体图形 $V$ 经 $\sigma$ 变换后的体积满足 $\operatorname{Vol}(\sigma(V)) = |\det C|\cdot \operatorname{Vol}(V)$。同时，$\det C > 0$ 为第一类（保定向），$\det C < 0$ 为第二类（反定向）。

### 4.3 空间仿射变换的分解与应用

对 3 阶实对称正定矩阵 $C^T C$ 重复定理 16.2.7 的论证，可得空间仿射变换分解定理。

!!! theorem math-env numbered "定理 16.4.2（空间仿射变换的分解）"
    任一空间仿射变换都可分解为空间正交变换、沿三个互相垂直方向的伸缩变换以及平移的复合。

!!! example math-env numbered "例 16.4.1（用空间仿射变换求椭球体体积）"
    求椭球面 $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} + \dfrac{z^2}{c^2} = 1$（$a, b, c > 0$）所围成区域的体积。

    *解*：考虑空间仿射变换 $\sigma: (x, y, z) \mapsto \left(\frac{x}{a}, \frac{y}{b}, \frac{z}{c}\right)$。其变换矩阵为 $C = \operatorname{diag}(1/a, 1/b, 1/c)$，体积变积系数为 $|\det C| = \frac{1}{abc}$。$\sigma$ 将椭球体映为单位球体 $x'^2 + y'^2 + z'^2 \leqslant 1$（体积为 $\frac{4}{3}\pi$），因此

    $$
    \frac{\frac{4}{3}\pi}{V_{\text{椭球}}} = \frac{1}{abc} \implies V_{\text{椭球}} = \frac{4}{3}\pi abc.
    $$

---

## 5. 变换群与几何学：二次曲面的度量分类与仿射分类

前面分别讨论了等距变换和仿射变换。它们各自构成的集合在复合运算下封闭，这种代数结构正是克莱因统一各类几何学的出发点。

### 5.1 变换群与埃尔朗根纲领

!!! definition math-env numbered "定义 16.5.1（变换群）"
    设 $S$ 是一个点集，$G$ 为 $S$ 上若干变换构成的非空集合。若 $G$ 满足：

    1. **封闭性**：对任意 $\sigma, \tau \in G$，有 $\sigma \circ \tau \in G$；
    2. **逆元存在性**：对任意 $\sigma \in G$，逆变换 $\sigma^{-1}$ 存在且 $\sigma^{-1} \in G$，

    则称 $G$ 为 $S$ 上的一个**变换群（transformation group）**。

由定义，取任意 $\sigma \in G$，则 $\sigma \circ \sigma^{-1} = \operatorname{id}_S \in G$，故变换群必包含恒等变换，且映射复合自动满足结合律。

常见几何变换群及其包含关系如下：

- **平移群**：平面或空间上全体平移构成变换群。
- **旋转群**：平面上绕同一点的全体旋转（或空间中绕同一直线的全体旋转）构成变换群。
- **欧氏群（Euclidean group）**：全体等距变换构成变换群，因为正交矩阵的乘积与逆仍是正交矩阵。
- **运动群（motion group）**：全体第一类等距变换（刚体运动）构成欧氏群的子群。注意，全体第二类等距变换**不构成群**，因为两个第二类等距变换的复合是第一类等距变换。
- **相似群**：全体相似变换构成变换群。
- **仿射群（affine group）**：全体仿射变换构成变换群，因为可逆矩阵的乘积与逆仍是可逆矩阵。

这些变换群按包含关系形成一条链：

$$
\text{运动群} \subsetneq \text{欧氏群} \subsetneq \text{相似群} \subsetneq \text{仿射群}.
$$

在变换群的观点下，几何性质按“在哪个群下保持不变”来划分：

- **度量性质（欧氏性质）**：在等距变换下不变的性质，如长度、夹角、面积、体积、全等。
- **仿射性质**：在仿射变换下不变的性质，如共线、共面、平行、相交、共线三点的分比、面积比与体积比、三角形三中线交于一点、平行四边形对角线互相平分。

因为欧氏群是仿射群的子群，**仿射性质一定是度量性质，反之一般不成立**。推而广之，若 $H$ 是变换群 $G$ 的子群，则 $G$ 的不变性质必是 $H$ 的不变性质，群越小，不变量越多、几何结构越精细。

1872 年，德国数学家克莱因（F. Klein，1849–1925）在埃尔朗根大学的就职演讲中系统提出了这一观点，史称**埃尔朗根纲领（Erlangen Program）**：每一种几何学都对应一个变换群 $G$，该几何学的研究对象就是几何图形在群 $G$ 作用下的不变性质。在欧氏群下得到**欧氏几何（度量几何）**，在仿射群下得到**仿射几何**，把以往彼此孤立的几何体系纳入了统一的群论框架。

### 5.2 二次曲面的度量分类和仿射分类

!!! definition math-env numbered "定义 16.5.2（度量等价与仿射等价）"
    设 $F_1, F_2$ 是空间中的两个几何图形：

    - 若存在空间等距变换 $f$ 使得 $f(F_1) = F_2$，则称 $F_1$ 与 $F_2$ **度量等价（metrically equivalent）**（即全等）；
    - 若存在空间仿射变换 $f$ 使得 $f(F_1) = F_2$，则称 $F_1$ 与 $F_2$ **仿射等价（affinely equivalent）**。

因为欧氏群和仿射群都是群，度量等价与仿射等价都满足自反性、对称性与传递性，因而是空间图形集合上的**等价关系（equivalence relation）**，各自将图形集合划分为互不相交的等价类。度量等价必蕴含仿射等价，反之则不然：

- 全体三角形构成**一个**仿射等价类，但包含无穷多个度量等价类（每一类由彼此全等的三角形组成）。
- 全体椭圆构成**一个**仿射等价类，但只有长、短半轴完全相同的椭圆才度量等价。
- 全体椭球面（含球面）构成**一个**仿射等价类；而取定 $a \geqslant b \geqslant c > 0$ 后，半轴为 $a, b, c$ 的椭球面才构成一个度量等价类。

回到[第9章](09-quadric-surfaces.md)与[第10章](10-quadratic-forms.md)中对二次曲面的研究：当时通过直角坐标系的旋转和平移（正交线性变换加平移），将三元二次方程化为 17 种标准形式。由于直角坐标变换与空间等距变换具有完全相同的矩阵形式（$X' = CX + b$，$C \in O(3)$），这一化简本质上对应于**度量分类**。而如果进一步允许沿三个坐标轴作非零伸缩变换（即使用一般的空间仿射变换 $X' = CX + b$，$C \in GL(3, \mathbb{R})$），就可以把 17 种标准方程中的所有正参数 $a, b, c, p, q$ 全部化为 $1$，从而得到二次曲面的**仿射分类**。

| 比较维度 | 二次曲面的度量分类 | 二次曲面的仿射分类 |
|----------|--------------------|--------------------|
| 对应变换群 | 欧氏群（$X' = CX + b,\ C \in O(3)$） | 仿射群（$X' = CX + b,\ C \in GL(3, \mathbb{R})$） |
| 标准方程类型数 | 17 种类型 | 17 种类型 |
| 方程中的正参数 $a, b, c, p, q$ | 作为度量不变量保留，不可消去 | 均可经轴向伸缩化为 1 |
| 等价类个数 | 除一对重合平面外，其余 16 种各有无穷多个度量等价类 | 恰好 17 个仿射等价类（每种类型仅 1 类） |
| 典型例子（椭球面） | $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} + \dfrac{z^2}{c^2} = 1$（不同 $(a,b,c)$ 不等价） | $x^2 + y^2 + z^2 = 1$（所有椭球面同属 1 类） |
| 典型例子（椭圆抛物面） | $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 2z$（不同 $(a,b)$ 不等价） | $x^2 + y^2 = 2z$（所有椭圆抛物面同属 1 类） |

由此也清楚地回答了章首的问题：研究平行、共线、分比、面积比、体积比或二次曲面的 17 种定性类型时，选用**仿射坐标系**已足够（且常可化简为最简单的单位图形）；只有涉及长度、夹角、垂直、半轴大小等度量信息时，才必须使用**直角坐标系**。

---

## 参考资料

1. 盛为民、李方主编：《高等代数与解析几何》（下册），科学出版社，2024 年第 1 版，第 6 章（第 6.1 节至第 6.5 节，第 139–164 页）。
