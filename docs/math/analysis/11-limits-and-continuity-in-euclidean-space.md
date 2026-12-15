---
title: Euclid 空间上的极限和连续
up: 10-function-series.md
tags:
  - 数学分析
  - Euclid 空间
  - 多元函数连续性
---

# 第11章：Euclid 空间上的极限和连续

!!! note math-env unnumbered "记号约定"
    本章记 $\mathbb{R}^n = \{(x_1, x_2, \dots, x_n) \mid x_i \in \mathbb{R}\}$ 为 $n$ 维 Euclid 空间，点或向量用粗体 $\boldsymbol{x}, \boldsymbol{y}, \boldsymbol{a}$ 表示，内积记为 $\langle \boldsymbol{x}, \boldsymbol{y} \rangle = \sum_{k=1}^n x_k y_k$，Euclid 范数记为 $\|\boldsymbol{x}\| = \sqrt{\langle \boldsymbol{x}, \boldsymbol{x} \rangle}$，两点距离记为 $|\boldsymbol{x} - \boldsymbol{y}| = \|\boldsymbol{x} - \boldsymbol{y}\|$。记点 $\boldsymbol{a}$ 的 $\delta$ 邻域为 $O(\boldsymbol{a}, \delta) = \{\boldsymbol{x} \in \mathbb{R}^n \mid |\boldsymbol{x} - \boldsymbol{a}| < \delta\}$。

## 1. Euclid 空间上的基本定理

### 1.1 距离、点列收敛与点集拓扑基础

内积满足正定性、对称性、双线性性与 Cauchy-Schwarz 不等式 $\langle \boldsymbol{x}, \boldsymbol{y} \rangle^2 \leqslant \langle \boldsymbol{x}, \boldsymbol{x} \rangle \langle \boldsymbol{y}, \boldsymbol{y} \rangle$，由此导出的 Euclid 距离 $|\boldsymbol{x} - \boldsymbol{y}|$ 满足正定性、对称性与三角不等式 $|\boldsymbol{x} - \boldsymbol{z}| \leqslant |\boldsymbol{x} - \boldsymbol{y}| + |\boldsymbol{y} - \boldsymbol{z}|$。

!!! theorem math-env numbered "定理 11.1.1（点列收敛的分量等价性）"
    设 $\boldsymbol{x}_k = (x_1^k, \dots, x_n^k) \in \mathbb{R}^n$，$\boldsymbol{a} = (a_1, \dots, a_n) \in \mathbb{R}^n$，则 $\lim_{k \to \infty} \boldsymbol{x}_k = \boldsymbol{a}$（即 $\lim_{k \to \infty} |\boldsymbol{x}_k - \boldsymbol{a}| = 0$）当且仅当对每个分量 $i = 1, \dots, n$ 均有 $\lim_{k \to \infty} x_i^k = a_i$。

*证明要点*：由不等式 $|x_j^k - a_j| \leqslant |\boldsymbol{x}_k - \boldsymbol{a}| \leqslant \sum_{i=1}^n |x_i^k - a_i|$ 直接导出。

高维点列保留极限的唯一性、有界性与线性运算法则，但因 $\mathbb{R}^n$（$n \geqslant 2$）无全序结构，保序性与夹逼性不再适用。

设 $S \subset \mathbb{R}^n$，$S^c = \mathbb{R}^n \setminus S$。点与集合的拓扑关系如下：

| 概念 | 记号 | 定义 |
| :--- | :--- | :--- |
| 内点与内部 | $S^\circ$ | 存在 $\delta > 0$ 使 $O(\boldsymbol{x}, \delta) \subset S$；全体内点为 $S^\circ$ |
| 外点 | | 存在 $\delta > 0$ 使 $O(\boldsymbol{x}, \delta) \subset S^c$ |
| 边界点与边界 | $\partial S$ | 任一邻域既交 $S$ 又交 $S^c$；全体边界点为 $\partial S$ |
| 孤立点 | | 存在邻域中仅含 $\boldsymbol{x}$ 属于 $S$（必为边界点） |
| 聚点与导集 | $S'$ | 任一邻域均含 $S$ 中无穷多点（等价于存在 $S \setminus \{\boldsymbol{x}\}$ 中点列收敛于 $\boldsymbol{x}$） |
| 闭包 | $\overline{S}$ | $\overline{S} = S \cup S'$ |

!!! definition math-env numbered "定义 11.1.1（开集与闭集）"
    若 $S$ 中每一点都是 $S$ 的内点（即 $S = S^\circ$），称 $S$ 为**开集**（open set）；若 $S$ 包含它的全部聚点（即 $S' \subset S$），称 $S$ 为**闭集**（closed set）。

!!! theorem math-env numbered "定理 11.1.2（开集与闭集的对偶及集合运算）"
    1. $S \subset \mathbb{R}^n$ 为闭集当且仅当补集 $S^c$ 为开集。
    2. 任意多个开集的并是开集，有限个开集的交是开集。
    3. 任意多个闭集的交是闭集，有限个闭集的并是闭集。

### 1.2 Euclid 空间上的完备性基本定理与紧集

记非空集合 $S$ 的直径为 $\operatorname{diam} S = \sup \{|\boldsymbol{x} - \boldsymbol{y}| \mid \boldsymbol{x}, \boldsymbol{y} \in S\}$。若开集族 $\{U_\alpha\}$ 满足 $S \subset \bigcup_\alpha U_\alpha$，称其为 $S$ 的一个**开覆盖**；若 $S$ 的任意开覆盖都存在有限子覆盖，称 $S$ 为**紧集**（compact set）。

!!! theorem math-env numbered "定理 11.1.3（Euclid 空间上的四大完备性基本定理）"
    在 $\mathbb{R}^n$ 中以下定理均成立（且彼此等价）：

    1. **Cantor 闭区域套定理**：设 $\{S_k\}$ 为 $\mathbb{R}^n$ 中非空闭集列，$S_1 \supset S_2 \supset \dots$ 且 $\lim_{k \to \infty} \operatorname{diam} S_k = 0$，则 $\bigcap_{k=1}^{\infty} S_k$ 恰含唯一一点。
    2. **Bolzano-Weierstrass 定理**：$\mathbb{R}^n$ 中任何有界点列必有收敛子列（推论：有界无限点集至少有一个聚点）。
    3. **Cauchy 收敛原理**：$\mathbb{R}^n$ 中点列 $\{\boldsymbol{x}_k\}$ 收敛当且仅当它是基本点列（$\forall \varepsilon > 0, \exists K, \forall k, l > K, |\boldsymbol{x}_l - \boldsymbol{x}_k| < \varepsilon$）。
    4. **Heine-Borel 定理**（紧集等价刻画）：对 $S \subset \mathbb{R}^n$，以下三命题等价：
        - $S$ 是紧集（开覆盖存在有限子覆盖）；
        - $S$ 是有界闭集；
        - $S$ 的任一无限子集在 $S$ 中必有聚点（列紧性）。

*Heine-Borel 定理证明思路*（以 $\mathbb{R}^2$ 为例）：

- 紧 $\implies$ 有界闭：用 $\{O(\boldsymbol{x}, 1)\}_{\boldsymbol{x} \in S}$ 的有限子覆盖得有界性；若存在聚点 $\boldsymbol{a} \notin S$，则 $U_m = \{\boldsymbol{x} \mid |\boldsymbol{x} - \boldsymbol{a}| > \frac{1}{m}\}$ 构成 $S$ 的开覆盖但无有限子覆盖，矛盾。
- 有界闭 $\implies$ 紧：反证。将 $S$ 装入闭正方形 $I_1$，不断四等分，总能挑出不能被有限子覆盖的子正方形 $I_k \cap S$，其直径趋于 $0$，由 Cantor 闭集套定理得公共点 $\boldsymbol{a} \in \bigcap (I_k \cap S)$，取含 $\boldsymbol{a}$ 的开集 $U_*$ 及邻域 $O(\boldsymbol{a}, r) \subset U_*$，充分大时 $I_k \cap S \subset U_*$，矛盾。

---

## 2. 多元连续函数

### 2.1 多元函数的重极限与累次极限

!!! definition math-env numbered "定义 11.2.1（多元函数的重极限）"
    设 $D \subset \mathbb{R}^n$ 为开集，$\boldsymbol{x}_0 \in D$，$f: D \setminus \{\boldsymbol{x}_0\} \to \mathbb{R}$。若存在实数 $A$，对任意 $\varepsilon > 0$，存在 $\delta > 0$，使对一切 $\boldsymbol{x} \in O(\boldsymbol{x}_0, \delta) \setminus \{\boldsymbol{x}_0\}$ 有 $|f(\boldsymbol{x}) - A| < \varepsilon$，则称 $A$ 为 $f$ 当 $\boldsymbol{x} \to \boldsymbol{x}_0$ 时的**重极限**，记作 $\lim_{\boldsymbol{x} \to \boldsymbol{x}_0} f(\boldsymbol{x}) = A$。

重极限要求 $\boldsymbol{x}$ 沿**任意方式**趋于 $\boldsymbol{x}_0$ 时函数值都趋于同一极限。判断重极限不存在的常用方法是沿不同路径（直线或曲线）求极限：

- $f(x, y) = \frac{xy}{x^2 + y^2}$ 沿直线 $y = mx$ 趋于 $(0, 0)$ 时极限为 $\frac{m}{1 + m^2}$，随 $m$ 变化，故重极限不存在。
- $f(x, y) = \frac{(y^2 - x)^2}{y^4 + x^2}$ 沿**任何直线**趋于 $(0, 0)$ 时极限均为 $1$，但沿抛物线 $y^2 = x$ 趋于 $(0, 0)$ 时恒为 $0$，故重极限仍不存在。

对二元函数，若内层极限存在再取外层极限，称为**累次极限**（二次极限）$\lim_{y \to y_0}\lim_{x \to x_0} f(x, y)$ 与 $\lim_{x \to x_0}\lim_{y \to y_0} f(x, y)$。重极限与累次极限互不蕴含（如 $(x^2 + y^2)\sin\frac{1}{x}\cos\frac{1}{y}$ 重极限为 $0$ 但两个累次极限均不存在），但有以下相容定理：

!!! theorem math-env numbered "定理 11.2.1（重极限与累次极限的关系）"
    若二重极限 $\lim_{(x, y) \to (x_0, y_0)} f(x, y) = A$ 存在，且在 $x_0$ 的去心邻域内对每个 $x \ne x_0$ 存在单变量极限 $\lim_{y \to y_0} f(x, y) = \varphi(x)$，则累次极限 $\lim_{x \to x_0}\lim_{y \to y_0} f(x, y)$ 必存在且等于 $A$。

    特别地，若二重极限与两个累次极限都存在，则三者必相等。

### 2.2 连续性与向量值函数

若 $\lim_{\boldsymbol{x} \to \boldsymbol{x}_0} f(\boldsymbol{x}) = f(\boldsymbol{x}_0)$，称 $f$ 在 $\boldsymbol{x}_0$ 处**连续**。推广到映射（**向量值函数**）$\boldsymbol{f} = (f_1, \dots, f_m): D \to \mathbb{R}^m$，定义 $\lim_{\boldsymbol{x} \to \boldsymbol{x}_0} \boldsymbol{f}(\boldsymbol{x}) = \boldsymbol{A}$ 为 $|\boldsymbol{f}(\boldsymbol{x}) - \boldsymbol{A}| \to 0$，并在 $\boldsymbol{A} = \boldsymbol{f}(\boldsymbol{x}_0)$ 时称 $\boldsymbol{f}$ 在 $\boldsymbol{x}_0$ 处连续。

!!! theorem math-env numbered "定理 11.2.2（向量值函数的分量连续性与复合连续性）"
    1. 映射 $\boldsymbol{f} = (f_1, \dots, f_m): D \to \mathbb{R}^m$ 在 $\boldsymbol{x}_0$ 处连续当且仅当其所有坐标函数 $f_1, \dots, f_m$ 在 $\boldsymbol{x}_0$ 处连续。
    2. 若 $\boldsymbol{g}: D \to \Omega$ 连续且 $\boldsymbol{f}: \Omega \to \mathbb{R}^m$ 连续，则复合映射 $\boldsymbol{f} \circ \boldsymbol{g}: D \to \mathbb{R}^m$ 连续。

---

## 3. 连续函数的性质

将连续性推广至一般点集 $K \subset \mathbb{R}^n$（含边界点）：称 $\boldsymbol{f}: K \to \mathbb{R}^m$ 在 $\boldsymbol{x}_0 \in K$ 处连续，若 $\forall \varepsilon > 0, \exists \delta > 0$，对一切 $\boldsymbol{x} \in O(\boldsymbol{x}_0, \delta) \cap K$ 有 $|\boldsymbol{f}(\boldsymbol{x}) - \boldsymbol{f}(\boldsymbol{x}_0)| < \varepsilon$。

### 3.1 紧集上的连续映射

!!! theorem math-env numbered "定理 11.3.1（紧集上连续映射的性质）"
    设 $K \subset \mathbb{R}^n$ 为紧集（有界闭集），$\boldsymbol{f}: K \to \mathbb{R}^m$ 连续，则：

    1. **保紧性**：像集 $\boldsymbol{f}(K)$ 是 $\mathbb{R}^m$ 中的紧集。
    2. **有界性与最值定理**（当 $m = 1$）：连续实函数 $f: K \to \mathbb{R}$ 在 $K$ 上有界，且必在 $K$ 上取到最大值与最小值。
    3. **一致连续性定理**（Cantor 定理）：$\boldsymbol{f}$ 在 $K$ 上**一致连续**，即对任意 $\varepsilon > 0$，存在 $\delta > 0$，使对 $K$ 中一切满足 $|\boldsymbol{x}' - \boldsymbol{x}''| < \delta$ 的点都有 $|\boldsymbol{f}(\boldsymbol{x}') - \boldsymbol{f}(\boldsymbol{x}'')| < \varepsilon$。

*保紧性证明*：任取 $\boldsymbol{f}(K)$ 中点列 $\{\boldsymbol{y}_k = \boldsymbol{f}(\boldsymbol{x}_k)\}$。因 $K$ 紧，存在收敛子列 $\boldsymbol{x}_{k_l} \to \boldsymbol{a} \in K$；由连续性得 $\boldsymbol{y}_{k_l} \to \boldsymbol{f}(\boldsymbol{a}) \in \boldsymbol{f}(K)$，故 $\boldsymbol{f}(K)$ 紧。一致连续性则用有限子覆盖 $\{O(\boldsymbol{a}_j, \delta_{\boldsymbol{a}_j}/2)\}_{j=1}^p$ 与 $\delta = \frac{1}{2}\min_j \delta_{\boldsymbol{a}_j}$ 证得。

### 3.2 连通集与中间值定理

!!! definition math-env numbered "定义 11.3.1（道路连通集与区域）"
    若对 $S \subset \mathbb{R}^n$ 中任意两点 $\boldsymbol{x}, \boldsymbol{y}$，都存在连续映射 $\boldsymbol{\gamma}: [0, 1] \to S$ 满足 $\boldsymbol{\gamma}(0) = \boldsymbol{x}, \boldsymbol{\gamma}(1) = \boldsymbol{y}$，则称 $S$ 为**（道路）连通集**。连通的开集称为**（开）区域**，区域的闭包称为**闭区域**。

!!! theorem math-env numbered "定理 11.3.2（保连通性与中间值定理）"
    1. **保连通性**：连续映射 $\boldsymbol{f}: D \to \mathbb{R}^m$ 将连通集 $D$ 映为连通集 $\boldsymbol{f}(D)$（若 $\boldsymbol{\gamma}$ 是 $D$ 中道路，则 $\boldsymbol{f} \circ \boldsymbol{\gamma}$ 是 $\boldsymbol{f}(D)$ 中道路）。
    2. **中间值定理**：设 $K \subset \mathbb{R}^n$ 为连通紧集，$f: K \to \mathbb{R}$ 连续，则 $f(K) = [m, M]$，即 $f$ 取遍其最小值 $m$ 与最大值 $M$ 之间的一切值。

---

## 参考资料

1. 陈纪修、於崇华、金路：《数学分析》（第三版，下册），高等教育出版社，第十一章「Euclid 空间上的极限和连续」。
