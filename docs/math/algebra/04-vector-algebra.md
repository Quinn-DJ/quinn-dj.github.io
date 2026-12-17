---
title: 向量代数
up: 03-invertible-matrices-and-rank.md
tags:
  - 高等代数
  - 解析几何
  - 向量代数
---

# 第4章：向量代数

> 本章在三维欧氏空间中以几何方式系统引入自由向量的线性运算、仿射标架与直角坐标系，以及内积、外积、混合积与双重外积。通过坐标系将几何对象的共线、共面、长度、夹角、面积与体积转化为坐标的代数运算，这既是解析几何处理空间直线、平面与二次曲面的直接工具，也是后续抽象[线性空间](06-linear-spaces.md)与[欧氏空间](07-inner-product-spaces.md)的几何原型。

!!! note math-env unnumbered "记号约定"
    若无特别说明，本章采用以下记号：

    - 向量用粗斜体小写字母 $\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}, \boldsymbol{r}$ 或带箭头的有向线段 $\overrightarrow{AB}$ 表示；零向量记作 $\boldsymbol{0}$。
    - 向量 $\boldsymbol{a}$ 的长度（模）记作 $|\boldsymbol{a}|$；非零向量 $\boldsymbol{a}$ 同向的单位向量记作 $\boldsymbol{a}^0 = \dfrac{\boldsymbol{a}}{|\boldsymbol{a}|}$。
    - 两非零向量 $\boldsymbol{a}, \boldsymbol{b}$ 的夹角记作 $\angle(\boldsymbol{a}, \boldsymbol{b})$，约定取值范围为 $[0, \pi]$。
    - 向量 $\boldsymbol{r}$ 在有向直线（轴）$S$ 上的射影记作 $\operatorname{Prj}_S \boldsymbol{r}$，射影向量记作 $\overrightarrow{\operatorname{Prj}}_S \boldsymbol{r}$；若轴 $S$ 的方向由非零向量 $\boldsymbol{e}$ 给出，也记作 $\operatorname{Prj}_{\boldsymbol{e}} \boldsymbol{r}$。
    - 两向量的内积记作 $\boldsymbol{a} \cdot \boldsymbol{b}$，外积记作 $\boldsymbol{a} \times \boldsymbol{b}$，三向量的混合积记作 $(\boldsymbol{a} \times \boldsymbol{b}) \cdot \boldsymbol{c}$ 或 $(\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c})$。

---

## 1. 向量及其线性运算

### 1.1 向量及其表示

现实世界中的量按是否具有方向分为两类：在取定单位后仅用一个实数即可刻画的量（如距离、时间、温度、体积、质量）称为**数量（scalar）**；兼具大小与方向的量（如位移、力、速度、加速度）称为**向量（vector）**（或**矢量**）。

!!! definition math-env numbered "定义 4.1（向量、模与单位向量）"
    既有大小又有方向的量称为**向量**。几何上用带箭头的有向线段 $\overrightarrow{AB}$ 表示，其中 $A$ 为始点，$B$ 为终点，线段长度表示向量的大小，箭头指向表示向量的方向。

    向量的大小称为它的**长度**或**模（norm / magnitude）**，记作 $|\overrightarrow{AB}|$ 或 $|\boldsymbol{a}|$。长度等于 $1$ 的向量称为**单位向量（unit vector）**。

!!! definition math-env numbered "定义 4.2（相等向量与自由向量）"
    若两个向量具有相同的长度和相同的方向，则称这两个向量**相等**，记作 $\boldsymbol{a} = \boldsymbol{b}$。

    始点可以任意选取、仅由长度和方向决定的向量称为**自由向量（free vector）**。

自由向量可任意平行移动，平移前后代表同一个向量。本章讨论的向量均为自由向量。例如在平行四边形 $ABCD$ 中，有 $\overrightarrow{AB} = \overrightarrow{DC}$，$\overrightarrow{AD} = \overrightarrow{BC}$。

!!! definition math-env numbered "定义 4.3（负向量、共线与共面）"
    1. 长度相等、方向相反的两个向量互为**负向量（opposite vector）**，向量 $\boldsymbol{a}$ 的负向量记作 $-\boldsymbol{a}$。对有向线段而言，$\overrightarrow{BA} = -\overrightarrow{AB}$。
    2. 三维空间中，若两个向量经平行移动后可落在同一直线上，则称它们**共线（collinear）**或**平行（parallel）**，记作 $\boldsymbol{a} \parallel \boldsymbol{b}$。
    3. 平行于同一平面的一组向量称为**共面向量（coplanar vectors）**。

### 1.2 向量的加法与减法

物理学中力的合成遵循平行四边形法则，位移的合成遵循三角形法则。在自由向量的意义下，这两种法则可以互推。

!!! definition math-env numbered "定义 4.4（向量的加法）"
    给定向量 $\boldsymbol{a}, \boldsymbol{b}$，任取空间一点 $O$ 作 $\overrightarrow{OA} = \boldsymbol{a}$，$\overrightarrow{AB} = \boldsymbol{b}$，则向量 $\overrightarrow{OB} = \boldsymbol{c}$ 称为 $\boldsymbol{a}$ 与 $\boldsymbol{b}$ 的**和**，记作 $\boldsymbol{c} = \boldsymbol{a} + \boldsymbol{b}$。

!!! theorem math-env numbered "定理 4.1（向量加法的运算律）"
    对任意向量 $\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}$，向量加法满足：

    1. **交换律**：$\boldsymbol{a} + \boldsymbol{b} = \boldsymbol{b} + \boldsymbol{a}$；
    2. **结合律**：$(\boldsymbol{a} + \boldsymbol{b}) + \boldsymbol{c} = \boldsymbol{a} + (\boldsymbol{b} + \boldsymbol{c})$。

*证明要点*：作平行四边形 $OACB$ 使 $\overrightarrow{OA} = \boldsymbol{a}$，$\overrightarrow{OB} = \boldsymbol{b}$，则 $\boldsymbol{a} + \boldsymbol{b} = \overrightarrow{OA} + \overrightarrow{AC} = \overrightarrow{OC} = \overrightarrow{OB} + \overrightarrow{BC} = \boldsymbol{b} + \boldsymbol{a}$，即得交换律。依次首尾相接作 $\overrightarrow{OA} = \boldsymbol{a}$，$\overrightarrow{AB} = \boldsymbol{b}$，$\overrightarrow{BC} = \boldsymbol{c}$，则 $(\boldsymbol{a} + \boldsymbol{b}) + \boldsymbol{c} = \overrightarrow{OB} + \overrightarrow{BC} = \overrightarrow{OC} = \overrightarrow{OA} + \overrightarrow{AC} = \boldsymbol{a} + (\boldsymbol{b} + \boldsymbol{c})$，即得结合律。

由结合律，多个向量的和与结合次序无关，可简记为 $\boldsymbol{a}_1 + \boldsymbol{a}_2 + \dots + \boldsymbol{a}_n$。

!!! definition math-env numbered "定义 4.5（减法与零向量）"
    1. 若向量 $\boldsymbol{c}$ 满足 $\boldsymbol{c} + \boldsymbol{b} = \boldsymbol{a}$，则称 $\boldsymbol{c}$ 为 $\boldsymbol{a}$ 与 $\boldsymbol{b}$ 的**差**，记作 $\boldsymbol{c} = \boldsymbol{a} - \boldsymbol{b}$。
    2. 长度为零的向量称为**零向量（zero vector）**，记作 $\boldsymbol{0}$。

零向量用有向线段表示时始点与终点重合（$\overrightarrow{AA} = \boldsymbol{0}$），没有确定的方向，约定它与任意向量平行。容易验证：

$$
\boldsymbol{a} + \boldsymbol{0} = \boldsymbol{a}, \qquad \boldsymbol{a} + (-\boldsymbol{b}) = \boldsymbol{a} - \boldsymbol{b}, \qquad \boldsymbol{a} + (-\boldsymbol{a}) = \boldsymbol{a} - \boldsymbol{a} = \boldsymbol{0}.
$$

由减法定义可得向量等式的移项法则：$\boldsymbol{b} + \boldsymbol{c} = \boldsymbol{d} \iff \boldsymbol{b} = \boldsymbol{d} - \boldsymbol{c}$。此外，对任意向量 $\boldsymbol{a}, \boldsymbol{b}$ 成立**三角不等式（triangle inequality）**：

$$
|\boldsymbol{a} + \boldsymbol{b}| \leqslant |\boldsymbol{a}| + |\boldsymbol{b}|,
$$

等号成立当且仅当 $\boldsymbol{a}, \boldsymbol{b}$ 同向（含至少其一为零向量的情形）。

!!! example math-env numbered "例 4.1（平行四边形恒等式）"
    设 $\boldsymbol{a}, \boldsymbol{b}$ 是不共线的非零向量，证明

    $$
    2\big(|\boldsymbol{a}|^2 + |\boldsymbol{b}|^2\big) = |\boldsymbol{a} + \boldsymbol{b}|^2 + |\boldsymbol{a} - \boldsymbol{b}|^2,
    $$

    并说明其几何意义。

    *证明*：作平行四边形 $OACB$，使 $\overrightarrow{OA} = \boldsymbol{a}$，$\overrightarrow{OB} = \boldsymbol{b}$，则 $\overrightarrow{OC} = \boldsymbol{a} + \boldsymbol{b}$，$\overrightarrow{BA} = \boldsymbol{a} - \boldsymbol{b}$。在 $\triangle OBC$ 与 $\triangle OAB$ 中应用余弦定理，注意到 $\angle OBC + \angle AOB = \pi$，有

    $$
    |\overrightarrow{OC}|^2 = |\overrightarrow{OB}|^2 + |\overrightarrow{BC}|^2 - 2|\overrightarrow{OB}|\,|\overrightarrow{BC}|\cos\angle OBC,
    $$

    $$
    |\overrightarrow{BA}|^2 = |\overrightarrow{OA}|^2 + |\overrightarrow{OB}|^2 - 2|\overrightarrow{OA}|\,|\overrightarrow{OB}|\cos\angle AOB.
    $$

    因 $|\overrightarrow{BC}| = |\overrightarrow{OA}|$ 且 $\cos\angle OBC = -\cos\angle AOB$，两式相加即得

    $$
    |\boldsymbol{a} + \boldsymbol{b}|^2 + |\boldsymbol{a} - \boldsymbol{b}|^2 = 2\big(|\boldsymbol{a}|^2 + |\boldsymbol{b}|^2\big).
    $$

    几何意义：平行四边形两条对角线长度的平方和等于其四条边长度的平方和（即两邻边平方和的两倍）。

### 1.3 向量的数乘

!!! definition math-env numbered "定义 4.6（向量的数乘）"
    实数 $\lambda$ 与向量 $\boldsymbol{a}$ 的乘积是一个向量，记作 $\lambda \boldsymbol{a}$，称为**数乘（scalar multiplication）**，其模与方向规定为：

    - 模长：$|\lambda \boldsymbol{a}| = |\lambda|\,|\boldsymbol{a}|$；
    - 方向：当 $\lambda > 0$ 时与 $\boldsymbol{a}$ 同向；当 $\lambda < 0$ 时与 $\boldsymbol{a}$ 反向；当 $\lambda = 0$ 或 $\boldsymbol{a} = \boldsymbol{0}$ 时，$\lambda \boldsymbol{a} = \boldsymbol{0}$。

对任意非零向量 $\boldsymbol{a}$，其同向单位向量为 $\boldsymbol{a}^0 = \dfrac{\boldsymbol{a}}{|\boldsymbol{a}|}$，从而 $\boldsymbol{a} = |\boldsymbol{a}|\boldsymbol{a}^0$。

!!! theorem math-env numbered "定理 4.2（数乘的运算律）"
    对任意向量 $\boldsymbol{a}, \boldsymbol{b}$ 与任意实数 $\lambda, \mu$，成立：

    1. $1 \cdot \boldsymbol{a} = \boldsymbol{a}$，$0 \cdot \boldsymbol{a} = \boldsymbol{0}$，$(-1) \cdot \boldsymbol{a} = -\boldsymbol{a}$；
    2. $\lambda(\mu \boldsymbol{a}) = (\lambda \mu)\boldsymbol{a}$；
    3. $(\lambda + \mu)\boldsymbol{a} = \lambda \boldsymbol{a} + \mu \boldsymbol{a}$；
    4. $\lambda(\boldsymbol{a} + \boldsymbol{b}) = \lambda \boldsymbol{a} + \lambda \boldsymbol{b}$。

*证明要点（第 4 条）*：若 $\boldsymbol{a} = \boldsymbol{0}$、$\boldsymbol{b} = \boldsymbol{0}$ 或 $\lambda \in \{0, 1\}$，等式显然成立。若 $\boldsymbol{a} \parallel \boldsymbol{b}$，取实数 $k$ 使 $\boldsymbol{a} = k\boldsymbol{b}$，利用第 2、3 条即得 $\lambda(\boldsymbol{a} + \boldsymbol{b}) = \lambda\big((k+1)\boldsymbol{b}\big) = (\lambda k + \lambda)\boldsymbol{b} = \lambda \boldsymbol{a} + \lambda \boldsymbol{b}$。若 $\boldsymbol{a}$ 与 $\boldsymbol{b}$ 不共线，作 $\overrightarrow{OA} = \boldsymbol{a}$，$\overrightarrow{AB} = \boldsymbol{b}$ 及 $\overrightarrow{OA'} = \lambda \boldsymbol{a}$，$\overrightarrow{A'B'} = \lambda \boldsymbol{b}$，由 $\triangle OAB \sim \triangle OA'B'$（相似比为 $|\lambda|$）可知 $\overrightarrow{OB'} = \lambda \overrightarrow{OB}$，即 $\lambda(\boldsymbol{a} + \boldsymbol{b}) = \lambda \boldsymbol{a} + \lambda \boldsymbol{b}$。

!!! example math-env numbered "例 4.2（三角形中线构成三角形）"
    已知 $\triangle ABC$ 三边 $BC, CA, AB$ 的中点分别为 $D, E, F$，证明：顺次将 $\overrightarrow{AD}, \overrightarrow{BE}, \overrightarrow{CF}$ 首尾相接，恰好构成一个三角形。

    *证明*：三个向量顺次首尾相接能构成封闭三角形，等价于三者之和为零向量。因为 $\overrightarrow{AD} = \overrightarrow{AC} + \dfrac{1}{2}\overrightarrow{CB}$，$\overrightarrow{BE} = \overrightarrow{BA} + \dfrac{1}{2}\overrightarrow{AC}$，$\overrightarrow{CF} = \overrightarrow{CB} + \dfrac{1}{2}\overrightarrow{BA}$，相加得

    $$
    \overrightarrow{AD} + \overrightarrow{BE} + \overrightarrow{CF} = \frac{3}{2}\big(\overrightarrow{AC} + \overrightarrow{CB} + \overrightarrow{BA}\big) = \boldsymbol{0},
    $$

    命题得证。

### 1.4 向量的线性关系与向量的分解

向量的加法与数乘合称为**向量的线性运算**。

!!! definition math-env numbered "定义 4.7（线性组合与线性表示）"
    由向量 $\boldsymbol{a}_1, \boldsymbol{a}_2, \dots, \boldsymbol{a}_n$ 与实数 $\lambda_1, \lambda_2, \dots, \lambda_n$ 构成的向量

    $$
    \boldsymbol{a} = \lambda_1 \boldsymbol{a}_1 + \lambda_2 \boldsymbol{a}_2 + \dots + \lambda_n \boldsymbol{a}_n = \sum_{i=1}^{n} \lambda_i \boldsymbol{a}_i
    $$

    称为 $\boldsymbol{a}_1, \boldsymbol{a}_2, \dots, \boldsymbol{a}_n$ 的一个**线性组合（linear combination）**，此时称 $\boldsymbol{a}$ 可由 $\boldsymbol{a}_1, \boldsymbol{a}_2, \dots, \boldsymbol{a}_n$ **线性表出（linearly represented）**。

利用线性运算，可以给出几何中共线、共面以及空间分解的充要条件。

!!! theorem math-env numbered "定理 4.3（向量共线的充要条件）"
    设 $\boldsymbol{a} \neq \boldsymbol{0}$，则向量 $\boldsymbol{b}$ 与 $\boldsymbol{a}$ 共线的充要条件是存在唯一实数 $k$，使得

    $$
    \boldsymbol{b} = k\boldsymbol{a}.
    $$

!!! theorem math-env numbered "定理 4.4（向量共面的充要条件）"
    设 $\boldsymbol{a}, \boldsymbol{b}$ 不共线，则向量 $\boldsymbol{c}$ 与 $\boldsymbol{a}, \boldsymbol{b}$ 共面的充要条件是存在唯一一对实数 $k_1, k_2$，使得

    $$
    \boldsymbol{c} = k_1 \boldsymbol{a} + k_2 \boldsymbol{b}.
    $$

*证明*：充分性由向量加法的平行四边形法则直接得到。必要性：将 $\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}$ 移至公共始点 $O$，设 $\overrightarrow{OC} = \boldsymbol{c}$，在它们所在的平面内过 $C$ 分别作平行于 $\boldsymbol{b}$ 与 $\boldsymbol{a}$ 的直线，交 $\boldsymbol{a}, \boldsymbol{b}$ 所在直线于 $A, B$，则 $\overrightarrow{OC} = \overrightarrow{OA} + \overrightarrow{OB}$。由定理 4.3 存在 $k_1, k_2$ 使 $\overrightarrow{OA} = k_1\boldsymbol{a}$，$\overrightarrow{OB} = k_2\boldsymbol{b}$，故 $\boldsymbol{c} = k_1\boldsymbol{a} + k_2\boldsymbol{b}$。唯一性：若另有 $\boldsymbol{c} = \lambda_1\boldsymbol{a} + \lambda_2\boldsymbol{b}$，则 $(k_1 - \lambda_1)\boldsymbol{a} + (k_2 - \lambda_2)\boldsymbol{b} = \boldsymbol{0}$。若 $k_1 \neq \lambda_1$，则 $\boldsymbol{a} = -\dfrac{k_2 - \lambda_2}{k_1 - \lambda_1}\boldsymbol{b}$，与 $\boldsymbol{a}, \boldsymbol{b}$ 不共线矛盾，故 $k_1 = \lambda_1$ 且 $k_2 = \lambda_2$。

!!! theorem math-env numbered "定理 4.5（三维空间向量的分解定理）"
    若三个向量 $\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}$ 不共面，则三维空间中任意向量 $\boldsymbol{r}$ 都可唯一表示为

    $$
    \boldsymbol{r} = k_1 \boldsymbol{a} + k_2 \boldsymbol{b} + k_3 \boldsymbol{c}, \qquad k_1, k_2, k_3 \in \mathbb{R}.
    $$

*证明*：将 $\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}, \boldsymbol{r}$ 移至共同始点 $O$，设 $\overrightarrow{OR} = \boldsymbol{r}$。过 $R$ 作三个平面分别平行于 $(\boldsymbol{b}, \boldsymbol{c})$、$(\boldsymbol{c}, \boldsymbol{a})$、$(\boldsymbol{a}, \boldsymbol{b})$ 所张成的平面，交 $\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}$ 所在三条直线于 $A, B, C$，则 $\boldsymbol{r} = \overrightarrow{OA} + \overrightarrow{OB} + \overrightarrow{OC} = k_1\boldsymbol{a} + k_2\boldsymbol{b} + k_3\boldsymbol{c}$。唯一性用反证法：若存在另一组系数使 $(k_1 - \lambda_1)\boldsymbol{a} + (k_2 - \lambda_2)\boldsymbol{b} + (k_3 - \lambda_3)\boldsymbol{c} = \boldsymbol{0}$ 且系数不全为零（比如 $k_1 \neq \lambda_1$），则 $\boldsymbol{a}$ 可由 $\boldsymbol{b}, \boldsymbol{c}$ 线性表出，与三向量不共面矛盾。

!!! definition math-env numbered "定义 4.8（线性相关与线性无关）"
    设 $\boldsymbol{a}_1, \boldsymbol{a}_2, \dots, \boldsymbol{a}_n$ 为 $n$ 个向量。如果存在不全为零的实数 $k_1, k_2, \dots, k_n$，使得

    $$
    \sum_{i=1}^{n} k_i \boldsymbol{a}_i = \boldsymbol{0},
    $$

    则称向量组 $\boldsymbol{a}_1, \boldsymbol{a}_2, \dots, \boldsymbol{a}_n$ **线性相关（linearly dependent）**；否则称它们**线性无关（linearly independent）**。

!!! theorem math-env numbered "定理 4.6"
    向量组 $\boldsymbol{a}_1, \boldsymbol{a}_2, \dots, \boldsymbol{a}_n$ 线性相关的充要条件是其中至少有一个向量可由其余 $n - 1$ 个向量线性表出。

!!! theorem math-env numbered "定理 4.7"
    若向量组 $\boldsymbol{a}_1, \boldsymbol{a}_2, \dots, \boldsymbol{a}_n$ 的某一部分线性相关，则整个向量组也线性相关。

结合定理 4.3 至定理 4.7，三维空间中向量的线性相关性具有清晰的几何意义：

!!! corollary math-env numbered "推论 4.8（线性相关性的几何刻画）"
    1. 单个向量 $\boldsymbol{a}$ 线性相关的充要条件是 $\boldsymbol{a} = \boldsymbol{0}$；
    2. 两个向量线性相关的充要条件是它们共线；
    3. 三个向量线性相关的充要条件是它们共面；
    4. 三维空间中任意四个（或更多）向量必线性相关。

!!! example math-env numbered "例 4.3（定比分点公式与中点公式）"
    设直线上三点 $A, B, P$ 满足 $\overrightarrow{AP} = \lambda \overrightarrow{PB}$（$\lambda \neq -1$），$O$ 为空间任意一点，证明：

    $$
    \overrightarrow{OP} = \frac{\overrightarrow{OA} + \lambda \overrightarrow{OB}}{1 + \lambda}.
    $$

    *证明*：$\overrightarrow{OP} = \overrightarrow{OA} + \overrightarrow{AP} = \overrightarrow{OA} + \lambda \overrightarrow{PB} = \overrightarrow{OA} + \lambda(\overrightarrow{OB} - \overrightarrow{OP})$，移项整理即得 $(1 + \lambda)\overrightarrow{OP} = \overrightarrow{OA} + \lambda \overrightarrow{OB}$，两端除以 $1 + \lambda$ 即证。特别地，当 $\lambda = 1$ 时得到线段 $AB$ 的**中点公式**：$\overrightarrow{OP} = \dfrac{1}{2}(\overrightarrow{OA} + \overrightarrow{OB})$。

!!! example math-env numbered "例 4.4（三角形三条中线共点）"
    用向量法证明：$\triangle ABC$ 的三条中线交于一点，且交点到各顶点的距离等于对应中线长的 $\dfrac{2}{3}$。

    *证明*：设 $D, E, F$ 分别为 $BC, AC, AB$ 的中点，中线 $AD$ 与 $BE$ 交于 $G$。设 $\overrightarrow{AG} = \lambda \overrightarrow{AD}$，$\overrightarrow{BG} = \mu \overrightarrow{BE}$。由中点关系有 $\overrightarrow{AD} = \overrightarrow{AB} + \dfrac{1}{2}\overrightarrow{BC}$，$\overrightarrow{BE} = \overrightarrow{BC} + \dfrac{1}{2}\overrightarrow{CA}$。在 $\triangle ABG$ 中 $\overrightarrow{AB} + \overrightarrow{BG} - \overrightarrow{AG} = \boldsymbol{0}$，代入并用 $\overrightarrow{CA} = -\overrightarrow{AB} - \overrightarrow{BC}$ 消去 $\overrightarrow{CA}$ 得

    $$
    \left(1 - \lambda - \frac{1}{2}\mu\right)\overrightarrow{AB} + \frac{1}{2}(\mu - \lambda)\overrightarrow{BC} = \boldsymbol{0}.
    $$

    由于 $\overrightarrow{AB}, \overrightarrow{BC}$ 不共线，两系数均为零，解得 $\lambda = \mu = \dfrac{2}{3}$。同理，$AD$ 与 $CF$ 的交点也在 $AD$ 上距 $A$ 为 $\dfrac{2}{3}|\overrightarrow{AD}|$ 处，故三中线共点于 $G$。

!!! example math-env numbered "例 4.5（判定三向量共面）"
    已知 $\boldsymbol{e}_1, \boldsymbol{e}_2, \boldsymbol{e}_3$ 不共面，判定 $\boldsymbol{a} = \boldsymbol{e}_1 + \boldsymbol{e}_2 + \boldsymbol{e}_3$，$\boldsymbol{b} = \boldsymbol{e}_1 + 2\boldsymbol{e}_2$，$\boldsymbol{c} = \boldsymbol{e}_1 + \boldsymbol{e}_2 + 2\boldsymbol{e}_3$ 是否共面。

    *解*：由推论 4.8，只需判定 $\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}$ 是否线性相关。设 $\lambda_1\boldsymbol{a} + \lambda_2\boldsymbol{b} + \lambda_3\boldsymbol{c} = \boldsymbol{0}$，整理得

    $$
    (\lambda_1 + \lambda_2 + \lambda_3)\boldsymbol{e}_1 + (\lambda_1 + 2\lambda_2 + \lambda_3)\boldsymbol{e}_2 + (\lambda_1 + 2\lambda_3)\boldsymbol{e}_3 = \boldsymbol{0}.
    $$

    因 $\boldsymbol{e}_1, \boldsymbol{e}_2, \boldsymbol{e}_3$ 不共面（线性无关），三个系数均为零，其系数行列式为

    $$
    \begin{vmatrix}
    1 & 1 & 1 \\
    1 & 2 & 1 \\
    1 & 0 & 2
    \end{vmatrix} = 1 \neq 0,
    $$

    故齐次方程组只有零解 $\lambda_1 = \lambda_2 = \lambda_3 = 0$，因此 $\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}$ 线性无关，即不共面。

---

## 2. 标架与坐标

### 2.1 标架与坐标系

!!! definition math-env numbered "定义 4.9（仿射标架与直角标架）"
    三维空间中一个定点 $O$ 连同三个不共面的有序向量 $\boldsymbol{e}_1, \boldsymbol{e}_2, \boldsymbol{e}_3$ 称为空间的一个**仿射标架（affine frame）**，记作 $\{O; \boldsymbol{e}_1, \boldsymbol{e}_2, \boldsymbol{e}_3\}$，点 $O$ 称为原点。

    如果 $\boldsymbol{e}_1, \boldsymbol{e}_2, \boldsymbol{e}_3$ 都是单位向量且两两相互垂直，则称 $\{O; \boldsymbol{e}_1, \boldsymbol{e}_2, \boldsymbol{e}_3\}$ 为**直角标架（rectangular / Cartesian frame）**，也称**幺正标架（orthonormal frame）**。

取定仿射标架 $\{O; \boldsymbol{e}_1, \boldsymbol{e}_2, \boldsymbol{e}_3\}$ 后，由定理 4.5，空间任意向量 $\boldsymbol{a}$ 可唯一分解为

$$
\boldsymbol{a} = x\boldsymbol{e}_1 + y\boldsymbol{e}_2 + z\boldsymbol{e}_3,
$$

有序三元实数组 $(x, y, z)$ 称为向量 $\boldsymbol{a}$ 关于该标架的**坐标（coordinates）**，简记为 $\boldsymbol{a} = (x, y, z)$。对空间任意点 $P$，向量 $\overrightarrow{OP}$ 称为点 $P$ 的**径向量**或**向径（position vector）**，$\overrightarrow{OP}$ 的坐标 $(x, y, z)$ 即定义为点 $P$ 的坐标。

由此建立起空间全体点与全体有序实数组 $\mathbb{R}^3$ 之间的一一对应，称为空间的**仿射坐标系（affine coordinate system）**，向量组 $\{\boldsymbol{e}_1, \boldsymbol{e}_2, \boldsymbol{e}_3\}$ 称为这个坐标系的一组**基（basis）**（或坐标向量）。

**标架的定向（左右手系）**：用右手四指从 $\boldsymbol{e}_1$ 转向 $\boldsymbol{e}_2$（转角小于 $\pi$），若拇指指向与 $\boldsymbol{e}_3$ 在 $\boldsymbol{e}_1, \boldsymbol{e}_2$ 所张平面的同侧，则称 $\{O; \boldsymbol{e}_1, \boldsymbol{e}_2, \boldsymbol{e}_3\}$ 为**右手标架（right-handed frame）**（或右旋标架）；若用左手满足此规则，则称为**左手标架（left-handed frame）**。

解析几何中通常采用**右手直角坐标系**，其标架记为 $\{O; \boldsymbol{i}, \boldsymbol{j}, \boldsymbol{k}\}$ 或 $O\text{-}xyz$。三个坐标平面 $xOy, yOz, zOx$ 将空间划分为八个**卦限（octants）**，各卦限内点的坐标符号如下表所示：

| 卦限 | I | II | III | IV | V | VI | VII | VIII |
|------|---|----|-----|----|---|----|-----|------|
| $x$ | $+$ | $-$ | $-$ | $+$ | $+$ | $-$ | $-$ | $+$ |
| $y$ | $+$ | $+$ | $-$ | $-$ | $+$ | $+$ | $-$ | $-$ |
| $z$ | $+$ | $+$ | $+$ | $+$ | $-$ | $-$ | $-$ | $-$ |

### 2.2 向量及其线性运算的坐标表示

在仿射标架 $\{O; \boldsymbol{e}_1, \boldsymbol{e}_2, \boldsymbol{e}_3\}$ 下：

1. **有向线段的坐标**：若 $P_1(x_1, y_1, z_1)$，$P_2(x_2, y_2, z_2)$，则

    $$
    \overrightarrow{P_1 P_2} = \overrightarrow{OP_2} - \overrightarrow{OP_1} = (x_2 - x_1, y_2 - y_1, z_2 - z_1),
    $$

    即向量坐标等于终点坐标减去始点坐标。

2. **线性运算的坐标**：设 $\boldsymbol{r}_1 = (x_1, y_1, z_1)$，$\boldsymbol{r}_2 = (x_2, y_2, z_2)$，$\lambda \in \mathbb{R}$，则

    $$
    \boldsymbol{r}_1 + \boldsymbol{r}_2 = (x_1 + x_2, y_1 + y_2, z_1 + z_2), \qquad \lambda \boldsymbol{r}_1 = (\lambda x_1, \lambda y_1, \lambda z_1).
    $$

利用坐标可直接判定共线与共面关系。

!!! theorem math-env numbered "定理 4.9（两向量共线的坐标条件）"
    在仿射坐标系下，两非零向量 $\boldsymbol{r}_1 = (x_1, y_1, z_1)$ 与 $\boldsymbol{r}_2 = (x_2, y_2, z_2)$ 共线的充要条件是对应坐标成比例：

    $$
    \frac{x_1}{x_2} = \frac{y_1}{y_2} = \frac{z_1}{z_2} \quad (\text{约定某分母为零时对应分子也为零}).
    $$

!!! corollary math-env numbered "推论 4.10（三点共线条件）"
    三点 $P_1(x_1, y_1, z_1)$，$P_2(x_2, y_2, z_2)$，$P_3(x_3, y_3, z_3)$（$P_1 \neq P_3$）共线的充要条件是

    $$
    \frac{x_2 - x_1}{x_3 - x_1} = \frac{y_2 - y_1}{y_3 - y_1} = \frac{z_2 - z_1}{z_3 - z_1}.
    $$

!!! theorem math-env numbered "定理 4.11（三向量共面的坐标条件）"
    在仿射坐标系下，三个向量 $\boldsymbol{r}_1 = (x_1, y_1, z_1)$，$\boldsymbol{r}_2 = (x_2, y_2, z_2)$，$\boldsymbol{r}_3 = (x_3, y_3, z_3)$ 共面的充要条件是

    $$
    \begin{vmatrix}
    x_1 & y_1 & z_1 \\
    x_2 & y_2 & z_2 \\
    x_3 & y_3 & z_3
    \end{vmatrix} = 0.
    $$

*证明要点*：由推论 4.8，三向量共面等价于存在不全为零的 $\lambda, \mu, \nu$ 使 $\lambda\boldsymbol{r}_1 + \mu\boldsymbol{r}_2 + \nu\boldsymbol{r}_3 = \boldsymbol{0}$，即以坐标矩阵转置为系数矩阵的齐次线性方程组有非零解，由[行列式与线性方程组理论](02-determinants.md)可知这等价于系数行列式为零。

!!! corollary math-env numbered "推论 4.12（四点共面条件）"
    四点 $P_i(x_i, y_i, z_i)$（$i = 1, 2, 3, 4$）共面的充要条件是向量 $\overrightarrow{P_1 P_2}, \overrightarrow{P_1 P_3}, \overrightarrow{P_1 P_4}$ 共面，即

    $$
    \begin{vmatrix}
    x_2 - x_1 & y_2 - y_1 & z_2 - z_1 \\
    x_3 - x_1 & y_3 - y_1 & z_3 - z_1 \\
    x_4 - x_1 & y_4 - y_1 & z_4 - z_1
    \end{vmatrix} = 0 \iff
    \begin{vmatrix}
    x_1 & y_1 & z_1 & 1 \\
    x_2 & y_2 & z_2 & 1 \\
    x_3 & y_3 & z_3 & 1 \\
    x_4 & y_4 & z_4 & 1
    \end{vmatrix} = 0.
    $$

!!! proposition math-env numbered "命题 4.13（定比分点坐标公式）"
    设有向线段 $\overrightarrow{P_1 P_2}$ 两端点为 $P_1(x_1, y_1, z_1)$ 与 $P_2(x_2, y_2, z_2)$（$P_1 \neq P_2$），若分点 $P(x, y, z)$ 满足 $\overrightarrow{P_1 P} = \lambda \overrightarrow{P P_2}$（$\lambda \neq -1$），则

    $$
    x = \frac{x_1 + \lambda x_2}{1 + \lambda}, \qquad y = \frac{y_1 + \lambda y_2}{1 + \lambda}, \qquad z = \frac{z_1 + \lambda z_2}{1 + \lambda}.
    $$

!!! corollary math-env numbered "推论 4.14（中点坐标公式）"
    取 $\lambda = 1$，线段 $P_1 P_2$ 的中点坐标为 $\left(\dfrac{x_1 + x_2}{2}, \dfrac{y_1 + y_2}{2}, \dfrac{z_1 + z_2}{2}\right)$。

!!! example math-env numbered "例 4.6（三角形重心坐标）"
    在仿射标架下，已知 $\triangle P_1 P_2 P_3$ 的三个顶点为 $P_i(x_i, y_i, z_i)$（$i = 1, 2, 3$），求重心 $G$ 的坐标。

    *解*：设 $P_2 P_3$ 的中点为 $M_1$，由中点公式得 $M_1\left(\dfrac{x_2 + x_3}{2}, \dfrac{y_2 + y_3}{2}, \dfrac{z_2 + z_3}{2}\right)$。由例 4.4 知重心 $G$ 满足 $\overrightarrow{P_1 G} = 2\overrightarrow{G M_1}$，即以定比 $\lambda = 2$ 分有向线段 $\overrightarrow{P_1 M_1}$。代入命题 4.13 得

    $$
    G = \left(\frac{x_1 + x_2 + x_3}{3},\ \frac{y_1 + y_2 + y_3}{3},\ \frac{z_1 + z_2 + z_3}{3}\right).
    $$

!!! remark math-env unnumbered "注"
    本节所有结论在一般仿射坐标系下均成立。然而在计算长度、夹角、内积与外积时，一般仿射坐标的表达式包含基向量之间的交叉项，形式繁琐；采用直角坐标系则可大幅简化公式。

---

## 3. 向量的内积

### 3.1 向量在轴上的射影

!!! definition math-env numbered "定义 4.10（射影与射影向量）"
    在空间中取定一条有向直线（称为**轴**）$S$，设 $\boldsymbol{e}$ 为与 $S$ 同向的单位向量。对给定向量 $\boldsymbol{r} = \overrightarrow{AB}$，过 $A, B$ 作平面垂直于轴 $S$，交 $S$ 于 $A', B'$。有向线段 $\overrightarrow{A'B'}$ 在轴 $S$ 上的代数长称为 $\boldsymbol{r}$ 在轴 $S$ 上的**射影（projection）**，记作 $\operatorname{Prj}_S \boldsymbol{r}$（或 $\operatorname{Prj}_{\boldsymbol{e}} \boldsymbol{r}$）；向量 $\overrightarrow{A'B'}$ 称为 $\boldsymbol{r}$ 在轴 $S$ 上的**射影向量（projection vector）**，记作 $\overrightarrow{\operatorname{Prj}}_S \boldsymbol{r}$。

设 $\varphi = \angle(\boldsymbol{r}, \boldsymbol{e}) \in [0, \pi]$，由直角三角形几何关系立得：

$$
\operatorname{Prj}_S \boldsymbol{r} = |\boldsymbol{r}|\cos\varphi, \qquad \overrightarrow{\operatorname{Prj}}_S \boldsymbol{r} = (\operatorname{Prj}_S \boldsymbol{r})\boldsymbol{e} = (|\boldsymbol{r}|\cos\varphi)\boldsymbol{e}.
$$

相等的向量在同一轴上有相同的射影与射影向量。射影运算具有线性性质：

!!! theorem math-env numbered "定理 4.15（射影的可加性）"
    对任意向量 $\boldsymbol{a}, \boldsymbol{b}$ 与任意轴 $S$，成立

    $$
    \operatorname{Prj}_S(\boldsymbol{a} + \boldsymbol{b}) = \operatorname{Prj}_S \boldsymbol{a} + \operatorname{Prj}_S \boldsymbol{b}.
    $$

*证明*：设 $\boldsymbol{a} = \overrightarrow{AB}$，$\boldsymbol{b} = \overrightarrow{BC}$，则 $\boldsymbol{a} + \boldsymbol{b} = \overrightarrow{AC}$。设 $A, B, C$ 在轴 $S$ 上的正投影为 $A', B', C'$，则 $\overrightarrow{A'C'} = \overrightarrow{A'B'} + \overrightarrow{B'C'}$。用单位向量 $\boldsymbol{e}$ 表示即 $(\operatorname{Prj}_S\overrightarrow{AC})\boldsymbol{e} = (\operatorname{Prj}_S\overrightarrow{AB} + \operatorname{Prj}_S\overrightarrow{BC})\boldsymbol{e}$，比较系数即得证。

!!! theorem math-env numbered "定理 4.16（射影的齐次性）"
    对任意向量 $\boldsymbol{a}$、任意实数 $\lambda$ 与任意轴 $S$，成立

    $$
    \operatorname{Prj}_S(\lambda \boldsymbol{a}) = \lambda \operatorname{Prj}_S \boldsymbol{a}.
    $$

!!! example math-env numbered "例 4.7（直角坐标即坐标轴上的射影）"
    在直角坐标系 $\{O; \boldsymbol{i}, \boldsymbol{j}, \boldsymbol{k}\}$ 下，任意向量 $\boldsymbol{r}$ 满足

    $$
    \boldsymbol{r} = (\operatorname{Prj}_{\boldsymbol{i}}\boldsymbol{r})\boldsymbol{i} + (\operatorname{Prj}_{\boldsymbol{j}}\boldsymbol{r})\boldsymbol{j} + (\operatorname{Prj}_{\boldsymbol{k}}\boldsymbol{r})\boldsymbol{k}.
    $$

    *证明*：设 $\overrightarrow{OP} = \boldsymbol{r}$，过 $P$ 分别作垂直于 $x, y, z$ 轴的平面交三坐标轴于 $A, B, C$，由长方体对角线关系有 $\overrightarrow{OP} = \overrightarrow{OA} + \overrightarrow{OB} + \overrightarrow{OC}$。而 $\overrightarrow{OA} = (\operatorname{Prj}_{\boldsymbol{i}}\boldsymbol{r})\boldsymbol{i}$，$\overrightarrow{OB} = (\operatorname{Prj}_{\boldsymbol{j}}\boldsymbol{r})\boldsymbol{j}$，$\overrightarrow{OC} = (\operatorname{Prj}_{\boldsymbol{k}}\boldsymbol{r})\boldsymbol{k}$，代入即证。这说明在直角坐标系下，向量的三个坐标分量恰好是它在三个坐标轴上的射影。

### 3.2 内积的定义与运算规律

物理学中力 $\boldsymbol{f}$ 使质点产生位移 $\boldsymbol{s}$ 时所做的功为 $W = |\boldsymbol{f}|\,|\boldsymbol{s}|\cos\angle(\boldsymbol{f}, \boldsymbol{s})$，由此抽象出内积的定义。

!!! definition math-env numbered "定义 4.11（向量的内积）"
    两个向量 $\boldsymbol{a}, \boldsymbol{b}$ 的模与它们夹角余弦的乘积称为 $\boldsymbol{a}$ 与 $\boldsymbol{b}$ 的**内积（inner product）**（或**数量积 / 点积，dot product**），记作 $\boldsymbol{a} \cdot \boldsymbol{b}$：

    $$
    \boldsymbol{a} \cdot \boldsymbol{b} = |\boldsymbol{a}|\,|\boldsymbol{b}|\cos\angle(\boldsymbol{a}, \boldsymbol{b}).
    $$

    当 $\boldsymbol{a}, \boldsymbol{b}$ 中至少有一个为零向量时，规定 $\boldsymbol{a} \cdot \boldsymbol{b} = 0$。

内积的结果是一个实数。由定义可直接读出以下重要关系：

- **与射影的关系**：若 $\boldsymbol{a}, \boldsymbol{b}$ 非零，则 $\boldsymbol{a} \cdot \boldsymbol{b} = |\boldsymbol{b}|\operatorname{Prj}_{\boldsymbol{b}}\boldsymbol{a} = |\boldsymbol{a}|\operatorname{Prj}_{\boldsymbol{a}}\boldsymbol{b}$；特别地，与单位向量 $\boldsymbol{b}^0$ 的内积就是射影：$\boldsymbol{a} \cdot \boldsymbol{b}^0 = \operatorname{Prj}_{\boldsymbol{b}^0}\boldsymbol{a}$。
- **模长公式**：$\boldsymbol{a} \cdot \boldsymbol{a} = |\boldsymbol{a}|^2$（常记为 $\boldsymbol{a}^2$），即 $|\boldsymbol{a}| = \sqrt{\boldsymbol{a} \cdot \boldsymbol{a}}$。
- **夹角公式**：两非零向量的夹角满足 $\cos\angle(\boldsymbol{a}, \boldsymbol{b}) = \dfrac{\boldsymbol{a} \cdot \boldsymbol{b}}{|\boldsymbol{a}|\,|\boldsymbol{b}|}$。

!!! theorem math-env numbered "定理 4.17（正交条件与 Schwarz 不等式）"
    1. 两个向量 $\boldsymbol{a}, \boldsymbol{b}$ 互相垂直（记作 $\boldsymbol{a} \perp \boldsymbol{b}$）的充要条件是 $\boldsymbol{a} \cdot \boldsymbol{b} = 0$（约定零向量与任何向量垂直）。
    2. **Schwarz 不等式**：对任意向量 $\boldsymbol{a}, \boldsymbol{b}$，有 $|\boldsymbol{a} \cdot \boldsymbol{b}| \leqslant |\boldsymbol{a}|\,|\boldsymbol{b}|$，等号成立当且仅当 $\boldsymbol{a}, \boldsymbol{b}$ 共线。

!!! theorem math-env numbered "定理 4.18（内积的运算规律）"
    对任意向量 $\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}$ 与任意实数 $\lambda$，成立：

    1. **交换律**：$\boldsymbol{a} \cdot \boldsymbol{b} = \boldsymbol{b} \cdot \boldsymbol{a}$；
    2. **结合律（数乘齐次性）**：$(\lambda \boldsymbol{a}) \cdot \boldsymbol{b} = \lambda(\boldsymbol{a} \cdot \boldsymbol{b})$；
    3. **分配律**：$\boldsymbol{a} \cdot (\boldsymbol{b} + \boldsymbol{c}) = \boldsymbol{a} \cdot \boldsymbol{b} + \boldsymbol{a} \cdot \boldsymbol{c}$。

*证明要点（分配律）*：若 $\boldsymbol{a} = \boldsymbol{0}$，等式显然成立。若 $\boldsymbol{a} \neq \boldsymbol{0}$，利用内积的射影表示和定理 4.15 得

$$
\boldsymbol{a} \cdot (\boldsymbol{b} + \boldsymbol{c}) = |\boldsymbol{a}|\operatorname{Prj}_{\boldsymbol{a}}(\boldsymbol{b} + \boldsymbol{c}) = |\boldsymbol{a}|\big(\operatorname{Prj}_{\boldsymbol{a}}\boldsymbol{b} + \operatorname{Prj}_{\boldsymbol{a}}\boldsymbol{c}\big) = \boldsymbol{a} \cdot \boldsymbol{b} + \boldsymbol{a} \cdot \boldsymbol{c}.
$$

由上述运算律，两个线性组合的内积可按多项式乘法法则展开：

$$
\left(\sum_{i=1}^{m} \lambda_i \boldsymbol{a}_i\right) \cdot \left(\sum_{j=1}^{n} \mu_j \boldsymbol{b}_j\right) = \sum_{i=1}^{m}\sum_{j=1}^{n} \lambda_i \mu_j (\boldsymbol{a}_i \cdot \boldsymbol{b}_j).
$$

!!! example math-env numbered "例 4.8（三角形三条高线共点）"
    证明 $\triangle ABC$ 的三条高线交于一点。

    *证明*：设 $BC$ 边上的高与 $AC$ 边上的高交于点 $H$，即 $\overrightarrow{HA} \perp \overrightarrow{BC}$ 且 $\overrightarrow{HB} \perp \overrightarrow{CA}$，从而 $\overrightarrow{HA} \cdot \overrightarrow{BC} = 0$，$\overrightarrow{HB} \cdot \overrightarrow{CA} = 0$。两式相加：

    $$
    \begin{aligned}
    0 &= \overrightarrow{HA} \cdot (\overrightarrow{HC} - \overrightarrow{HB}) + \overrightarrow{HB} \cdot (\overrightarrow{HA} - \overrightarrow{HC}) \\
      &= \overrightarrow{HC} \cdot \overrightarrow{HA} - \overrightarrow{HC} \cdot \overrightarrow{HB} = \overrightarrow{HC} \cdot (\overrightarrow{HA} - \overrightarrow{HB}) = \overrightarrow{HC} \cdot \overrightarrow{BA},
    \end{aligned}
    $$

    故 $\overrightarrow{HC} \perp \overrightarrow{AB}$，即 $C$ 到 $AB$ 的高线也经过点 $H$。

!!! example math-env numbered "例 4.9（余弦定理与中线长度公式）"
    用内积推导 $\triangle ABC$ 的余弦定理与中线 $AD$（$D$ 为 $BC$ 中点）的长度公式。

    *解*：由 $\overrightarrow{AC} = \overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{BC} - \overrightarrow{BA}$，取平方得

    $$
    |\overrightarrow{AC}|^2 = (\overrightarrow{BC} - \overrightarrow{BA})^2 = |\overrightarrow{BC}|^2 + |\overrightarrow{BA}|^2 - 2|\overrightarrow{BA}|\,|\overrightarrow{BC}|\cos\angle ABC,
    $$

    即余弦定理。又由 $\overrightarrow{AD} = \overrightarrow{AC} + \dfrac{1}{2}\overrightarrow{CB} = \overrightarrow{AB} + \dfrac{1}{2}\overrightarrow{BC}$，分别求平方并相加：

    $$
    2|\overrightarrow{AD}|^2 = |\overrightarrow{AC}|^2 + |\overrightarrow{AB}|^2 + \frac{1}{2}|\overrightarrow{BC}|^2 + (\overrightarrow{AB} - \overrightarrow{AC}) \cdot \overrightarrow{BC} = |\overrightarrow{AB}|^2 + |\overrightarrow{AC}|^2 - \frac{1}{2}|\overrightarrow{BC}|^2,
    $$

    故中线长 $|\overrightarrow{AD}| = \dfrac{1}{2}\sqrt{2\big(|\overrightarrow{AB}|^2 + |\overrightarrow{AC}|^2\big) - |\overrightarrow{BC}|^2}$。

### 3.3 内积的坐标表示

在一般仿射标架 $\{O; \boldsymbol{e}_1, \boldsymbol{e}_2, \boldsymbol{e}_3\}$ 下，设 $\boldsymbol{r}_1 = x_1\boldsymbol{e}_1 + y_1\boldsymbol{e}_2 + z_1\boldsymbol{e}_3$，$\boldsymbol{r}_2 = x_2\boldsymbol{e}_1 + y_2\boldsymbol{e}_2 + z_2\boldsymbol{e}_3$，展开内积会产生 $9$ 项 $\boldsymbol{e}_i \cdot \boldsymbol{e}_j$。

若改取**直角标架** $\{O; \boldsymbol{i}, \boldsymbol{j}, \boldsymbol{k}\}$，则基向量满足正交归一关系

$$
\boldsymbol{i} \cdot \boldsymbol{j} = \boldsymbol{j} \cdot \boldsymbol{k} = \boldsymbol{k} \cdot \boldsymbol{i} = 0, \qquad \boldsymbol{i}^2 = \boldsymbol{j}^2 = \boldsymbol{k}^2 = 1.
$$

由此直接导出直角坐标系下的一整套度量公式：设 $\boldsymbol{r}_1 = (x_1, y_1, z_1)$，$\boldsymbol{r}_2 = (x_2, y_2, z_2)$，点 $P_1(x_1, y_1, z_1)$，$P_2(x_2, y_2, z_2)$，则

- **内积公式**：$\boldsymbol{r}_1 \cdot \boldsymbol{r}_2 = x_1 x_2 + y_1 y_2 + z_1 z_2$；
- **模长公式**：$|\boldsymbol{r}_1| = \sqrt{x_1^2 + y_1^2 + z_1^2}$；
- **夹角公式**：$\cos\angle(\boldsymbol{r}_1, \boldsymbol{r}_2) = \dfrac{x_1 x_2 + y_1 y_2 + z_1 z_2}{\sqrt{x_1^2 + y_1^2 + z_1^2}\,\sqrt{x_2^2 + y_2^2 + z_2^2}}$（$\boldsymbol{r}_1, \boldsymbol{r}_2 \neq \boldsymbol{0}$）；
- **两点距离公式**：$|P_1 P_2| = |\overrightarrow{P_1 P_2}| = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$。

**方向角与方向余弦**：非零向量 $\boldsymbol{r} = (x, y, z)$ 与 $x, y, z$ 轴正向的夹角 $\alpha, \beta, \gamma \in [0, \pi]$ 称为 $\boldsymbol{r}$ 的**方向角（direction angles）**，其余弦称为**方向余弦（direction cosines）**：

$$
\cos\alpha = \frac{x}{|\boldsymbol{r}|}, \qquad \cos\beta = \frac{y}{|\boldsymbol{r}|}, \qquad \cos\gamma = \frac{z}{|\boldsymbol{r}|}.
$$

方向余弦恰好构成同向单位向量 $\boldsymbol{r}^0 = (\cos\alpha, \cos\beta, \cos\gamma)$ 的坐标，因此恒有 $\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1$。

!!! example math-env numbered "例 4.10（Cauchy-Schwarz 不等式与射影计算）"
    1. 设 $\boldsymbol{a} = (a_1, a_2, a_3)$，$\boldsymbol{b} = (b_1, b_2, b_3)$，由 Schwarz 不等式 $|\boldsymbol{a} \cdot \boldsymbol{b}| \leqslant |\boldsymbol{a}|\,|\boldsymbol{b}|$ 两边平方即得三维 **Cauchy-Schwarz 不等式**：

        $$
        \left(\sum_{i=1}^{3} a_i b_i\right)^2 \leqslant \left(\sum_{i=1}^{3} a_i^2\right)\left(\sum_{i=1}^{3} b_i^2\right).
        $$

    2. 求 $\boldsymbol{a} = (3, 4, 5)$ 在 $\boldsymbol{b} = (-1, 2, 0)$ 上的射影。

        *解*：由 $\boldsymbol{a} \cdot \boldsymbol{b} = |\boldsymbol{b}|\operatorname{Prj}_{\boldsymbol{b}}\boldsymbol{a}$ 得

        $$
        \operatorname{Prj}_{\boldsymbol{b}}\boldsymbol{a} = \frac{\boldsymbol{a} \cdot \boldsymbol{b}}{|\boldsymbol{b}|} = \frac{3(-1) + 4 \cdot 2 + 5 \cdot 0}{\sqrt{(-1)^2 + 2^2 + 0^2}} = \frac{5}{\sqrt{5}} = \sqrt{5}.
        $$

---

## 4. 向量的外积

### 4.1 外积的定义与运算规律

物理学中作用点为 $P$（$\overrightarrow{OP} = \boldsymbol{r}$）的力 $\boldsymbol{f}$ 对点 $O$ 的力矩 $\boldsymbol{m}$ 是一个向量：大小为 $|\boldsymbol{r}|\,|\boldsymbol{f}|\sin\angle(\boldsymbol{r}, \boldsymbol{f})$，方向垂直于 $\boldsymbol{r}, \boldsymbol{f}$ 所定平面，且 $\boldsymbol{r}, \boldsymbol{f}, \boldsymbol{m}$ 构成右手系。由此引出外积的定义。

!!! definition math-env numbered "定义 4.12（向量的外积）"
    两向量 $\boldsymbol{a}$ 与 $\boldsymbol{b}$ 的**外积（outer / cross product）**（也称**向量积**）是一个向量，记作 $\boldsymbol{a} \times \boldsymbol{b}$，规定为：

    - **长度**：$|\boldsymbol{a} \times \boldsymbol{b}| = |\boldsymbol{a}|\,|\boldsymbol{b}|\sin\angle(\boldsymbol{a}, \boldsymbol{b})$；
    - **方向**：当 $\boldsymbol{a}, \boldsymbol{b}$ 不共线时，$\boldsymbol{a} \times \boldsymbol{b}$ 同时垂直于 $\boldsymbol{a}$ 与 $\boldsymbol{b}$，且使 $\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{a} \times \boldsymbol{b}$ 构成右手系；当 $\boldsymbol{a}, \boldsymbol{b}$ 共线时，$\boldsymbol{a} \times \boldsymbol{b} = \boldsymbol{0}$。

**几何意义**：当 $\boldsymbol{a}, \boldsymbol{b}$ 不共线时，$|\boldsymbol{a} \times \boldsymbol{b}|$ 等于以 $\boldsymbol{a}, \boldsymbol{b}$ 为邻边的平行四边形的面积，而 $\dfrac{1}{2}|\boldsymbol{a} \times \boldsymbol{b}|$ 是对应三角形的面积。若 $\boldsymbol{a}, \boldsymbol{b}$ 是互相垂直的非零向量，则 $\left\{O; \dfrac{\boldsymbol{a}}{|\boldsymbol{a}|}, \dfrac{\boldsymbol{b}}{|\boldsymbol{b}|}, \dfrac{\boldsymbol{a} \times \boldsymbol{b}}{|\boldsymbol{a} \times \boldsymbol{b}|}\right\}$ 构成右手幺正标架。

!!! theorem math-env numbered "定理 4.19（共线的充要条件）"
    两向量 $\boldsymbol{a}$ 与 $\boldsymbol{b}$ 共线的充要条件是 $\boldsymbol{a} \times \boldsymbol{b} = \boldsymbol{0}$。

!!! theorem math-env numbered "定理 4.20（外积的运算规律）"
    对任意向量 $\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}$ 与任意实数 $\lambda$，外积满足：

    1. **反交换律**：$\boldsymbol{a} \times \boldsymbol{b} = -\boldsymbol{b} \times \boldsymbol{a}$；
    2. **数乘结合律**：$(\lambda \boldsymbol{a}) \times \boldsymbol{b} = \lambda(\boldsymbol{a} \times \boldsymbol{b}) = \boldsymbol{a} \times (\lambda \boldsymbol{b})$；
    3. **右分配律**：$(\boldsymbol{a} + \boldsymbol{b}) \times \boldsymbol{c} = \boldsymbol{a} \times \boldsymbol{c} + \boldsymbol{b} \times \boldsymbol{c}$。

*证明要点（右分配律）*：若 $\boldsymbol{c} = \boldsymbol{0}$ 则显然成立。设 $\boldsymbol{c} \neq \boldsymbol{0}$，令 $\boldsymbol{c}^0 = \dfrac{\boldsymbol{c}}{|\boldsymbol{c}|}$，由数乘结合律只需证 $(\boldsymbol{a} + \boldsymbol{b}) \times \boldsymbol{c}^0 = \boldsymbol{a} \times \boldsymbol{c}^0 + \boldsymbol{b} \times \boldsymbol{c}^0$。过公共始点 $O$ 作垂直于 $\boldsymbol{c}^0$ 的平面 $\pi$。对任一向量 $\boldsymbol{v}$，容易验证 $\boldsymbol{v} \times \boldsymbol{c}^0$ 恰好等于先将 $\boldsymbol{v}$ 正投影到平面 $\pi$ 上得到 $\boldsymbol{v}_\pi$，再将 $\boldsymbol{v}_\pi$ 在 $\pi$ 内绕 $O$ 点（从 $\boldsymbol{c}^0$ 的终点俯视平面 $\pi$）顺时针旋转 $90^\circ$ 所得的向量。由于正投影保持平行四边形（即保持向量加法），平面内的刚体旋转也保持平行四边形，故合成映射 $\boldsymbol{v} \mapsto \boldsymbol{v} \times \boldsymbol{c}^0$ 保持加法，右分配律得证。

结合反交换律与右分配律立得左分配律：

!!! corollary math-env numbered "推论 4.21（左分配律）"
    $\boldsymbol{c} \times (\boldsymbol{a} + \boldsymbol{b}) = \boldsymbol{c} \times \boldsymbol{a} + \boldsymbol{c} \times \boldsymbol{b}$。

由此，两个线性组合的外积同样可以逐项展开，但**必须保持因子前后顺序**：

$$
\left(\sum_{i=1}^{m} \lambda_i \boldsymbol{a}_i\right) \times \left(\sum_{j=1}^{n} \mu_j \boldsymbol{b}_j\right) = \sum_{i=1}^{m}\sum_{j=1}^{n} \lambda_i \mu_j (\boldsymbol{a}_i \times \boldsymbol{b}_j).
$$

!!! example math-env numbered "例 4.11（外积与内积恒等式、正弦定理）"
    1. 证明恒等式 $(\boldsymbol{a} \times \boldsymbol{b})^2 + (\boldsymbol{a} \cdot \boldsymbol{b})^2 = \boldsymbol{a}^2 \boldsymbol{b}^2$。

        *证明*：$(\boldsymbol{a} \times \boldsymbol{b})^2 + (\boldsymbol{a} \cdot \boldsymbol{b})^2 = |\boldsymbol{a}|^2|\boldsymbol{b}|^2\big(\sin^2\angle(\boldsymbol{a}, \boldsymbol{b}) + \cos^2\angle(\boldsymbol{a}, \boldsymbol{b})\big) = \boldsymbol{a}^2\boldsymbol{b}^2$。

    2. 用外积推导 $\triangle ABC$ 的正弦定理（内角 $\alpha, \beta, \gamma$ 对边长 $a, b, c$）。

        *证明*：由 $\overrightarrow{AB} = \overrightarrow{AC} + \overrightarrow{CB}$ 两边右叉乘 $\overrightarrow{AB}$ 得 $\boldsymbol{0} = \overrightarrow{AC} \times \overrightarrow{AB} + \overrightarrow{CB} \times \overrightarrow{AB}$，即 $|\overrightarrow{AC} \times \overrightarrow{AB}| = |\overrightarrow{CB} \times \overrightarrow{AB}|$，从而 $bc\sin\alpha = ac\sin\beta$，即 $\dfrac{a}{\sin\alpha} = \dfrac{b}{\sin\beta}$。同理可得 $\dfrac{b}{\sin\beta} = \dfrac{c}{\sin\gamma}$。

!!! example math-env numbered "例 4.12（向量绕轴旋转与三点共线的外积刻画）"
    1. 已知非零向量 $\boldsymbol{r}_1 \perp \boldsymbol{r}_2$，将 $\boldsymbol{r}_2$ 绕 $\boldsymbol{r}_1$ 逆时针（从 $\boldsymbol{r}_1$ 终点向始点看）旋转角 $\theta$ 得 $\boldsymbol{r}_3$，用 $\boldsymbol{r}_1, \boldsymbol{r}_2, \theta$ 表示 $\boldsymbol{r}_3$。

        *解*：向量组 $\boldsymbol{e}_1 = \dfrac{\boldsymbol{r}_1}{|\boldsymbol{r}_1|}$，$\boldsymbol{e}_2 = \dfrac{\boldsymbol{r}_2}{|\boldsymbol{r}_2|}$，$\boldsymbol{e}_3 = \boldsymbol{e}_1 \times \boldsymbol{e}_2$ 构成右手幺正标架。在 $(\boldsymbol{e}_2, \boldsymbol{e}_3)$ 平面内将 $\boldsymbol{r}_2$ 逆时针旋转 $\theta$ 得

        $$
        \boldsymbol{r}_3 = |\boldsymbol{r}_2|\big(\cos\theta\,\boldsymbol{e}_2 + \sin\theta\,\boldsymbol{e}_3\big) = \cos\theta\,\boldsymbol{r}_2 + \frac{\sin\theta}{|\boldsymbol{r}_1|}(\boldsymbol{r}_1 \times \boldsymbol{r}_2).
        $$

    2. 证明空间三点 $A, B, C$ 共线的充要条件是对任一点 $O$ 有 $\overrightarrow{OA} \times \overrightarrow{OB} + \overrightarrow{OB} \times \overrightarrow{OC} + \overrightarrow{OC} \times \overrightarrow{OA} = \boldsymbol{0}$。

        *证明*：$A, B, C$ 共线等价于 $\overrightarrow{AB} \times \overrightarrow{AC} = \boldsymbol{0}$，展开即

        $$
        (\overrightarrow{OB} - \overrightarrow{OA}) \times (\overrightarrow{OC} - \overrightarrow{OA}) = \overrightarrow{OB} \times \overrightarrow{OC} - \overrightarrow{OB} \times \overrightarrow{OA} - \overrightarrow{OA} \times \overrightarrow{OC} = \overrightarrow{OA} \times \overrightarrow{OB} + \overrightarrow{OB} \times \overrightarrow{OC} + \overrightarrow{OC} \times \overrightarrow{OA}.
        $$

### 4.2 外积的坐标表示

在右手直角坐标系 $\{O; \boldsymbol{i}, \boldsymbol{j}, \boldsymbol{k}\}$ 中，坐标基向量的外积满足：

| $\times$ | $\boldsymbol{i}$ | $\boldsymbol{j}$ | $\boldsymbol{k}$ |
|----------|------------------|------------------|------------------|
| $\boldsymbol{i}$ | $\boldsymbol{0}$ | $\boldsymbol{k}$ | $-\boldsymbol{j}$ |
| $\boldsymbol{j}$ | $-\boldsymbol{k}$ | $\boldsymbol{0}$ | $\boldsymbol{i}$ |
| $\boldsymbol{k}$ | $\boldsymbol{j}$ | $-\boldsymbol{i}$ | $\boldsymbol{0}$ |

设 $\boldsymbol{v}_1 = (x_1, y_1, z_1)$，$\boldsymbol{v}_2 = (x_2, y_2, z_2)$，按分配律展开并代入上表即得

$$
\boldsymbol{v}_1 \times \boldsymbol{v}_2 = (y_1 z_2 - y_2 z_1)\boldsymbol{i} + (z_1 x_2 - z_2 x_1)\boldsymbol{j} + (x_1 y_2 - x_2 y_1)\boldsymbol{k}
= \begin{vmatrix} y_1 & z_1 \\ y_2 & z_2 \end{vmatrix}\boldsymbol{i}
+ \begin{vmatrix} z_1 & x_1 \\ z_2 & x_2 \end{vmatrix}\boldsymbol{j}
+ \begin{vmatrix} x_1 & y_1 \\ x_2 & y_2 \end{vmatrix}\boldsymbol{k}.
$$

为便于记忆，常写成三阶形式行列式（按第一行展开）：

$$
\boldsymbol{v}_1 \times \boldsymbol{v}_2 = \begin{vmatrix}
\boldsymbol{i} & \boldsymbol{j} & \boldsymbol{k} \\
x_1 & y_1 & z_1 \\
x_2 & y_2 & z_2
\end{vmatrix}.
$$

!!! example math-env numbered "例 4.13（求空间三角形的面积与高）"
    已知 $\triangle ABC$ 的三个顶点为 $A(1, 0, 1)$，$B(2, 1, 1)$，$C(3, -1, 1)$，求它的面积 $S$ 及 $AB$ 边上的高 $h$。

    *解*：$\overrightarrow{AB} = (1, 1, 0)$，$\overrightarrow{AC} = (2, -1, 0)$，计算外积：

    $$
    \overrightarrow{AB} \times \overrightarrow{AC} = \begin{vmatrix}
    \boldsymbol{i} & \boldsymbol{j} & \boldsymbol{k} \\
    1 & 1 & 0 \\
    2 & -1 & 0
    \end{vmatrix} = -3\boldsymbol{k}.
    $$

    因此面积 $S = \dfrac{1}{2}|\overrightarrow{AB} \times \overrightarrow{AC}| = \dfrac{3}{2}$，$AB$ 边上的高 $h = \dfrac{2S}{|\overrightarrow{AB}|} = \dfrac{3}{\sqrt{1^2 + 1^2}} = \dfrac{3\sqrt{2}}{2}$。

---

## 5. 向量的多重乘积

### 5.1 向量的混合积及其坐标表示

!!! definition math-env numbered "定义 4.13（向量的混合积）"
    给定三个向量 $\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}$，先作 $\boldsymbol{a} \times \boldsymbol{b}$，再与 $\boldsymbol{c}$ 作内积所得的实数称为 $\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}$ 的**混合积（scalar triple product）**，记作 $(\boldsymbol{a} \times \boldsymbol{b}) \cdot \boldsymbol{c}$ 或 $(\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c})$。

!!! theorem math-env numbered "定理 4.22（混合积的几何性质）"
    三个不共面向量 $\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}$ 的混合积的绝对值 $|(\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c})|$ 等于以 $\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}$ 为棱的平行六面体的体积 $V$；且当 $\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}$ 构成右手系时 $(\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}) = V > 0$，构成左手系时 $(\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}) = -V < 0$。

*证明*：以 $\boldsymbol{a}, \boldsymbol{b}$ 为邻边的平行四边形底面积为 $S = |\boldsymbol{a} \times \boldsymbol{b}|$，对应的高为 $h = |\operatorname{Prj}_{\boldsymbol{a} \times \boldsymbol{b}}\boldsymbol{c}|$，于是

$$
V = Sh = |\boldsymbol{a} \times \boldsymbol{b}|\,|\operatorname{Prj}_{\boldsymbol{a} \times \boldsymbol{b}}\boldsymbol{c}| = |(\boldsymbol{a} \times \boldsymbol{b}) \cdot \boldsymbol{c}|.
$$

当 $\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}$ 构成右手系时，$\boldsymbol{c}$ 与 $\boldsymbol{a} \times \boldsymbol{b}$ 夹角为锐角，$\operatorname{Prj}_{\boldsymbol{a} \times \boldsymbol{b}}\boldsymbol{c} > 0$，故 $(\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}) = V > 0$；构成左手系时夹角为钝角，故 $(\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}) = -V < 0$。

!!! remark math-env unnumbered "注"
    以 $\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}$ 为共顶点三条棱的四面体体积为 $V_{\text{四面体}} = \dfrac{1}{6}|(\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c})|$。

!!! theorem math-env numbered "定理 4.23（三向量共面的混合积判别法）"
    三个向量 $\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}$ 共面的充要条件是 $(\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}) = 0$。

*证明要点*：若三向量共面，则 $\boldsymbol{a} \times \boldsymbol{b}$ 垂直于三者所在平面，必垂直于 $\boldsymbol{c}$，故 $(\boldsymbol{a} \times \boldsymbol{b}) \cdot \boldsymbol{c} = 0$。反之，若 $(\boldsymbol{a} \times \boldsymbol{b}) \cdot \boldsymbol{c} = 0$，当 $\boldsymbol{a} \times \boldsymbol{b} = \boldsymbol{0}$ 时 $\boldsymbol{a}, \boldsymbol{b}$ 共线，三向量自然共面；当 $\boldsymbol{a} \times \boldsymbol{b} \neq \boldsymbol{0}$ 时，$\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}$ 均垂直于同一非零向量 $\boldsymbol{a} \times \boldsymbol{b}$，故必共面。

!!! theorem math-env numbered "定理 4.24（混合积的直角坐标公式）"
    在右手直角坐标系 $\{O; \boldsymbol{i}, \boldsymbol{j}, \boldsymbol{k}\}$ 下，设 $\boldsymbol{a} = (x_1, y_1, z_1)$，$\boldsymbol{b} = (x_2, y_2, z_2)$，$\boldsymbol{c} = (x_3, y_3, z_3)$，则

    $$
    (\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}) = \begin{vmatrix}
    x_1 & y_1 & z_1 \\
    x_2 & y_2 & z_2 \\
    x_3 & y_3 & z_3
    \end{vmatrix}.
    $$

*证明*：直接将外积坐标公式与 $\boldsymbol{c} = x_3\boldsymbol{i} + y_3\boldsymbol{j} + z_3\boldsymbol{k}$ 作内积，即相当于把外积形式行列式第一行的 $\boldsymbol{i}, \boldsymbol{j}, \boldsymbol{k}$ 替换为 $x_3, y_3, z_3$，再将第三行与前两行作两次行交换（符号不变），即得上式。

由行列式对行轮换与对换的性质，立得混合积的对称与反对称律：

!!! theorem math-env numbered "定理 4.25（混合积的轮换性与反对称性）"
    轮换混合积的三个因子不改变其值，对调任意两个因子则改变符号：

    $$
    (\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}) = (\boldsymbol{b}, \boldsymbol{c}, \boldsymbol{a}) = (\boldsymbol{c}, \boldsymbol{a}, \boldsymbol{b}) = -(\boldsymbol{b}, \boldsymbol{a}, \boldsymbol{c}) = -(\boldsymbol{c}, \boldsymbol{b}, \boldsymbol{a}) = -(\boldsymbol{a}, \boldsymbol{c}, \boldsymbol{b}).
    $$

由此特别有 $(\boldsymbol{a} \times \boldsymbol{b}) \cdot \boldsymbol{c} = \boldsymbol{a} \cdot (\boldsymbol{b} \times \boldsymbol{c})$，即混合积中点乘与叉乘的符号可以互换。

!!! example math-env numbered "例 4.14（空间向量分解的混合积公式）"
    设 $\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}$ 不共面，将任意向量 $\boldsymbol{r}$ 表示为它们的线性组合 $\boldsymbol{r} = \lambda_1\boldsymbol{a} + \lambda_2\boldsymbol{b} + \lambda_3\boldsymbol{c}$。

    *解*：两边同时与 $\boldsymbol{b} \times \boldsymbol{c}$ 作内积，因 $\boldsymbol{b} \cdot (\boldsymbol{b} \times \boldsymbol{c}) = \boldsymbol{c} \cdot (\boldsymbol{b} \times \boldsymbol{c}) = 0$，得

    $$
    \boldsymbol{r} \cdot (\boldsymbol{b} \times \boldsymbol{c}) = \lambda_1 \boldsymbol{a} \cdot (\boldsymbol{b} \times \boldsymbol{c}) = \lambda_1 (\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}),
    $$

    从而 $\lambda_1 = \dfrac{(\boldsymbol{r}, \boldsymbol{b}, \boldsymbol{c})}{(\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c})}$。同理求得 $\lambda_2, \lambda_3$，故

    $$
    \boldsymbol{r} = \frac{1}{(\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c})}\Big((\boldsymbol{r}, \boldsymbol{b}, \boldsymbol{c})\boldsymbol{a} + (\boldsymbol{a}, \boldsymbol{r}, \boldsymbol{c})\boldsymbol{b} + (\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{r})\boldsymbol{c}\Big).
    $$

    在直角坐标系下用行列式写出各混合积，上式恰好就是三元线性方程组的 **Cramer 法则**。

### 5.2 双重外积

!!! definition math-env numbered "定义 4.14（双重外积）"
    给定三个向量 $\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}$，先作其中两个向量的外积，再与第三个向量作外积，所得向量 $(\boldsymbol{a} \times \boldsymbol{b}) \times \boldsymbol{c}$ 或 $\boldsymbol{a} \times (\boldsymbol{b} \times \boldsymbol{c})$ 称为**双重外积（vector triple product）**（或双重向量积）。

由于外积不满足结合律，一般情况下 $(\boldsymbol{a} \times \boldsymbol{b}) \times \boldsymbol{c} \neq \boldsymbol{a} \times (\boldsymbol{b} \times \boldsymbol{c})$，括号不可省略。

!!! theorem math-env numbered "定理 4.26（双重外积公式）"
    对任意三个向量 $\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}$，成立

    $$
    (\boldsymbol{a} \times \boldsymbol{b}) \times \boldsymbol{c} = (\boldsymbol{a} \cdot \boldsymbol{c})\boldsymbol{b} - (\boldsymbol{b} \cdot \boldsymbol{c})\boldsymbol{a},
    $$

    $$
    \boldsymbol{a} \times (\boldsymbol{b} \times \boldsymbol{c}) = (\boldsymbol{a} \cdot \boldsymbol{c})\boldsymbol{b} - (\boldsymbol{a} \cdot \boldsymbol{b})\boldsymbol{c}.
    $$

*证明*：若 $\boldsymbol{a} \times \boldsymbol{b} = \boldsymbol{0}$，则 $\boldsymbol{a}, \boldsymbol{b}$ 共线，容易直接验证第一式两边均为 $\boldsymbol{0}$。不妨设 $\boldsymbol{a} \times \boldsymbol{b} \neq \boldsymbol{0}$，利用 $\boldsymbol{a}, \boldsymbol{b}$ 构造右手幺正标架：

$$
\boldsymbol{e}_1 = \frac{\boldsymbol{a}}{|\boldsymbol{a}|}, \qquad
\boldsymbol{e}_2 = \frac{\boldsymbol{b} - \dfrac{\boldsymbol{a} \cdot \boldsymbol{b}}{|\boldsymbol{a}|^2}\boldsymbol{a}}{\left|\boldsymbol{b} - \dfrac{\boldsymbol{a} \cdot \boldsymbol{b}}{|\boldsymbol{a}|^2}\boldsymbol{a}\right|} = \frac{|\boldsymbol{a}|}{|\boldsymbol{a} \times \boldsymbol{b}|}\left(\boldsymbol{b} - \frac{\boldsymbol{a} \cdot \boldsymbol{b}}{|\boldsymbol{a}|^2}\boldsymbol{a}\right), \qquad
\boldsymbol{e}_3 = \boldsymbol{e}_1 \times \boldsymbol{e}_2 = \frac{\boldsymbol{a} \times \boldsymbol{b}}{|\boldsymbol{a} \times \boldsymbol{b}|}.
$$

将 $\boldsymbol{c}$ 在该标架下分解为 $\boldsymbol{c} = (\boldsymbol{c} \cdot \boldsymbol{e}_1)\boldsymbol{e}_1 + (\boldsymbol{c} \cdot \boldsymbol{e}_2)\boldsymbol{e}_2 + (\boldsymbol{c} \cdot \boldsymbol{e}_3)\boldsymbol{e}_3$，利用 $\boldsymbol{e}_3 \times \boldsymbol{e}_1 = \boldsymbol{e}_2$、$\boldsymbol{e}_3 \times \boldsymbol{e}_2 = -\boldsymbol{e}_1$、$\boldsymbol{e}_3 \times \boldsymbol{e}_3 = \boldsymbol{0}$，计算得

$$
\begin{aligned}
(\boldsymbol{a} \times \boldsymbol{b}) \times \boldsymbol{c}
&= |\boldsymbol{a} \times \boldsymbol{b}|\,\boldsymbol{e}_3 \times \boldsymbol{c} = |\boldsymbol{a} \times \boldsymbol{b}|\big((\boldsymbol{c} \cdot \boldsymbol{e}_1)\boldsymbol{e}_2 - (\boldsymbol{c} \cdot \boldsymbol{e}_2)\boldsymbol{e}_1\big) \\
&= (\boldsymbol{a} \cdot \boldsymbol{c})\left(\boldsymbol{b} - \frac{\boldsymbol{a} \cdot \boldsymbol{b}}{|\boldsymbol{a}|^2}\boldsymbol{a}\right) - \left(\boldsymbol{b} \cdot \boldsymbol{c} - \frac{(\boldsymbol{a} \cdot \boldsymbol{b})(\boldsymbol{a} \cdot \boldsymbol{c})}{|\boldsymbol{a}|^2}\right)\boldsymbol{a} \\
&= (\boldsymbol{a} \cdot \boldsymbol{c})\boldsymbol{b} - (\boldsymbol{b} \cdot \boldsymbol{c})\boldsymbol{a}.
\end{aligned}
$$

再由外积反交换律得 $\boldsymbol{a} \times (\boldsymbol{b} \times \boldsymbol{c}) = -(\boldsymbol{b} \times \boldsymbol{c}) \times \boldsymbol{a} = -\big((\boldsymbol{b} \cdot \boldsymbol{a})\boldsymbol{c} - (\boldsymbol{c} \cdot \boldsymbol{a})\boldsymbol{b}\big) = (\boldsymbol{a} \cdot \boldsymbol{c})\boldsymbol{b} - (\boldsymbol{a} \cdot \boldsymbol{b})\boldsymbol{c}$。

!!! remark math-env unnumbered "注（记忆规律）"
    双重外积展开结果的向量必落在括号内两个向量所张成的平面内，可按“先远后近（中间项减去另一项）”记忆：$\boldsymbol{a} \times (\boldsymbol{b} \times \boldsymbol{c}) = (\boldsymbol{a} \cdot \boldsymbol{c})\boldsymbol{b} - (\boldsymbol{a} \cdot \boldsymbol{b})\boldsymbol{c}$（常简记为 $BAC - CAB$ 规则）。

!!! example math-env numbered "例 4.15（Jacobi 恒等式、Lagrange 恒等式与四重外积）"
    证明以下三条重要恒等式：

    1. **Jacobi 恒等式**：$(\boldsymbol{a} \times \boldsymbol{b}) \times \boldsymbol{c} + (\boldsymbol{b} \times \boldsymbol{c}) \times \boldsymbol{a} + (\boldsymbol{c} \times \boldsymbol{a}) \times \boldsymbol{b} = \boldsymbol{0}$；
    2. **Lagrange 恒等式**：$(\boldsymbol{a} \times \boldsymbol{b}) \cdot (\boldsymbol{c} \times \boldsymbol{d}) = (\boldsymbol{a} \cdot \boldsymbol{c})(\boldsymbol{b} \cdot \boldsymbol{d}) - (\boldsymbol{a} \cdot \boldsymbol{d})(\boldsymbol{b} \cdot \boldsymbol{c}) = \begin{vmatrix} \boldsymbol{a} \cdot \boldsymbol{c} & \boldsymbol{a} \cdot \boldsymbol{d} \\ \boldsymbol{b} \cdot \boldsymbol{c} & \boldsymbol{b} \cdot \boldsymbol{d} \end{vmatrix}$；
    3. **四重外积展开**：$(\boldsymbol{a} \times \boldsymbol{b}) \times (\boldsymbol{c} \times \boldsymbol{d}) = (\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{d})\boldsymbol{c} - (\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c})\boldsymbol{d} = (\boldsymbol{a}, \boldsymbol{c}, \boldsymbol{d})\boldsymbol{b} - (\boldsymbol{b}, \boldsymbol{c}, \boldsymbol{d})\boldsymbol{a}$。

    *证明*：

    1. 将三项依次按定理 4.26 展开：

        $$
        (\boldsymbol{a} \cdot \boldsymbol{c})\boldsymbol{b} - (\boldsymbol{b} \cdot \boldsymbol{c})\boldsymbol{a} + (\boldsymbol{b} \cdot \boldsymbol{a})\boldsymbol{c} - (\boldsymbol{c} \cdot \boldsymbol{a})\boldsymbol{b} + (\boldsymbol{c} \cdot \boldsymbol{b})\boldsymbol{a} - (\boldsymbol{a} \cdot \boldsymbol{b})\boldsymbol{c} = \boldsymbol{0}.
        $$

    2. 利用混合积轮换性与双重外积公式：

        $$
        \begin{aligned}
        (\boldsymbol{a} \times \boldsymbol{b}) \cdot (\boldsymbol{c} \times \boldsymbol{d})
        &= (\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c} \times \boldsymbol{d}) = (\boldsymbol{b}, \boldsymbol{c} \times \boldsymbol{d}, \boldsymbol{a}) = \big(\boldsymbol{b} \times (\boldsymbol{c} \times \boldsymbol{d})\big) \cdot \boldsymbol{a} \\
        &= \big((\boldsymbol{b} \cdot \boldsymbol{d})\boldsymbol{c} - (\boldsymbol{b} \cdot \boldsymbol{c})\boldsymbol{d}\big) \cdot \boldsymbol{a} = (\boldsymbol{a} \cdot \boldsymbol{c})(\boldsymbol{b} \cdot \boldsymbol{d}) - (\boldsymbol{a} \cdot \boldsymbol{d})(\boldsymbol{b} \cdot \boldsymbol{c}).
        \end{aligned}
        $$

    3. 将 $\boldsymbol{a} \times \boldsymbol{b}$ 视为整体套用第二式，得 $\big((\boldsymbol{a} \times \boldsymbol{b}) \cdot \boldsymbol{d}\big)\boldsymbol{c} - \big((\boldsymbol{a} \times \boldsymbol{b}) \cdot \boldsymbol{c}\big)\boldsymbol{d} = (\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{d})\boldsymbol{c} - (\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c})\boldsymbol{d}$；将 $\boldsymbol{c} \times \boldsymbol{d}$ 视为整体套用第一式，即得另一表达式。

### 本章四种向量乘积对比

| 运算名称 | 记号 | 结果类型 | 直角坐标公式 / 展开式 | 几何意义与判别用途 |
|----------|------|----------|------------------------|----------------------|
| 内积（数量积） | $\boldsymbol{a} \cdot \boldsymbol{b}$ | 实数 | $x_1 x_2 + y_1 y_2 + z_1 z_2$ | 长度、夹角、射影；$= 0 \iff$ 垂直 |
| 外积（向量积） | $\boldsymbol{a} \times \boldsymbol{b}$ | 向量 | $\begin{vmatrix}\boldsymbol{i} & \boldsymbol{j} & \boldsymbol{k} \\ x_1 & y_1 & z_1 \\ x_2 & y_2 & z_2\end{vmatrix}$ | 垂直于两向量；模为平行四边形面积；$= \boldsymbol{0} \iff$ 共线 |
| 混合积 | $(\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c})$ | 实数 | $\begin{vmatrix}x_1 & y_1 & z_1 \\ x_2 & y_2 & z_2 \\ x_3 & y_3 & z_3\end{vmatrix}$ | 平行六面体有向体积；正负判左右手系；$= 0 \iff$ 共面 |
| 双重外积 | $(\boldsymbol{a} \times \boldsymbol{b}) \times \boldsymbol{c}$ | 向量 | $(\boldsymbol{a} \cdot \boldsymbol{c})\boldsymbol{b} - (\boldsymbol{b} \cdot \boldsymbol{c})\boldsymbol{a}$ | 位于 $\boldsymbol{a}, \boldsymbol{b}$ 所张平面内且垂直于 $\boldsymbol{c}$ |

---

## 参考资料

1. 盛为民、李方主编：《高等代数与解析几何》（上册），科学出版社，2024 年第 1 版，第 4 章（第 91–124 页）。
