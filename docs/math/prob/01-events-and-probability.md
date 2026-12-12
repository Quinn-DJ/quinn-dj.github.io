---
title: 事件与概率
up: index.md
tags:
  - 概率论
  - 古典概型
  - 公理化定义
  - 条件概率
---

# 第一章：事件与概率

> 本章从随机现象与频率稳定性出发，依次介绍古典概型、几何概型与柯尔莫哥洛夫公理化体系，并建立条件概率、全概率公式、贝叶斯公式与独立性等基本工具。

!!! note math-env unnumbered "记号约定"
    若没有特别说明，本章采用以下记号：

    - $\Omega$ 表示样本空间（必然事件），$\omega$ 表示样本点，$\varnothing$ 表示不可能事件。
    - $\mathscr{F}$ 表示事件域（$\sigma$-代数），未加声明时所讨论的事件均假定属于 $\mathscr{F}$。
    - $\mathbb{P}(A)$ 表示事件 $A$ 的概率，$\#A$ 表示有限集 $A$ 的元素个数，$m(g)$ 表示区域 $g$ 的测度。
    - $\bar{A}$ 或 $A^c$ 表示事件 $A$ 的对立事件；互不相容事件 $A, B$ 的并可记作 $A + B$。

---

## 随机现象与统计规律性

### 随机现象与随机试验

自然界与人类社会中的现象可分为两类：

| 类型 | 特征 |
|------|------|
| 确定性现象 | 在一定条件下必定发生或必定不发生 |
| 随机现象 | 在一定条件下可能发生，也可能不发生 |

概率论研究随机现象的数量规律性。将对随机现象的观察或实验抽象为**随机试验（random experiment）**。

!!! definition math-env numbered "定义 1.1（随机试验）"
    满足下列三个条件的对随机现象的观察、记录或实验称为随机试验，简称试验：

    1. 在相同的条件下可重复进行；
    2. 试验前事先知道所有可能出现的结果；
    3. 每次试验会出现哪一结果无法预知。

单次试验的结果无法预测，反映出偶然性；大量重复试验后，结果分布会呈现出稳定的规律，称为**统计规律性**。

随机试验的某一可能结果称为**随机事件（random event）**，简称事件。必定发生的事件称为**必然事件**，记作 $\Omega$；必定不发生的事件称为**不可能事件**，记作 $\varnothing$。为了处理方便，必然事件与不可能事件均作为随机事件看待。

### 概率的统计定义

在相同条件下重复做 $N$ 次互不影响的试验，记事件 $A$ 出现的次数（频数）为 $n$，则称

$$
F_N(A) = \frac{n}{N}
$$

为 $A$ 在 $N$ 次试验中出现的**频率（frequency）**。

当 $N$ 很大时，频率会在某个常数附近摆动（$N \to \infty$ 时 $F_N(A) \to c$），这一现象称为**频率的稳定性**，由瑞士数学家雅各布·伯努利（Jakob Bernoulli）在《猜度术》中最早正式指出并证明。

**概率的统计定义**：把频率所稳定到的常数作为事件 $A$ 在一次试验中发生可能性大小的度量，称为**概率（probability）**，记作 $\mathbb{P}(A)$。

频率满足三条基本性质：

1. 非负性：$F_N(A) \geqslant 0$；
2. 规范性：对必然事件 $\Omega$，$F_N(\Omega) = 1$；
3. 有限可加性：若 $A$ 与 $B$ 不会同时发生，以 $A + B$ 记“$A$ 与 $B$ 至少有一个发生”，则 $F_N(A + B) = F_N(A) + F_N(B)$，且可推广至任意有限个两两不会同时发生的事件。

由统计定义，统计概率同样具有非负性、规范性和有限可加性。

---

## 古典概型与几何概型

### 样本空间与样本点

随机试验的每一可能结果称为**样本点（sample point）**（或基本事件），记作 $\omega$。样本点的全体构成**样本空间（sample space）**，记作 $\Omega$。样本空间按元素个数可分为有限集、可列无穷集和不可列无穷集。

!!! remark math-env unnumbered "注"
    即便是同一试验，若试验目的不同，样本空间也可能不同。讨论问题前必须先取定样本空间。

### 古典概型

!!! definition math-env numbered "定义 1.2（古典概型 / 拉普拉斯试验）"
    满足下列两个条件的试验模型称为**古典概型（classical probability model）**：

    1. 有限性：样本空间是有限的，即 $\Omega = \{\omega_1, \omega_2, \dots, \omega_n\}$；
    2. 等可能性：各样本点的出现是等可能的。

    若事件 $A$ 包含其中 $m$ 个样本点，则事件 $A$ 的**古典概率（classical probability）**定义为

    $$
    \mathbb{P}(A) = \frac{m}{n} = \frac{A \text{ 包含的样本点个数}}{\text{样本空间中的样本点总数}} =: \frac{\#A}{\#\Omega}.
    $$

!!! remark math-env unnumbered "注"
    等可能性无法从数学上确切证明或证伪，通常依据对称性与实际背景判断。古典概率满足非负性、规范性和有限可加性；若 $A$ 与 $B$ 有且只有一个发生，则 $\mathbb{P}(A) + \mathbb{P}(B) = 1$。

古典概率计算中常用的四种计数方法：

| 抽样与分组方式 | 结果总数 | 说明 |
|----------------|----------|------|
| 从 $n$ 个不同元素中有放回依次抽取 $m$ 个排成一列 | $n^m$ | 可重复排列 |
| 从 $n$ 个不同元素中不放回抽取 $m$ 个排成一列 | $\mathrm{A}_n^m = \dfrac{n!}{(n-m)!}$ | 选排列数 |
| 从 $n$ 个不同元素中不放回抽取 $m$ 个组成一组 | $\mathrm{C}_n^m = \dfrac{n!}{m!(n-m)!}$ | 组合数 |
| 将 $n$ 个不同元素分成有次序的 $k$ 组，第 $i$ 组恰有 $n_i$ 个 | $\dfrac{n!}{n_1!n_2!\cdots n_k!}$ | 多项系数，$\sum_{i=1}^k n_i = n$ |

**古典概型的推广**：若样本空间 $\Omega = \{\omega_1, \omega_2, \dots\}$ 含有可列个样本点，$\omega_i$ 出现的可能性为 $p(\omega_i) \geqslant 0$ 且 $\sum_{i=1}^{\infty} p(\omega_i) = 1$，则事件 $A$ 的概率定义为

$$
\mathbb{P}(A) = \sum_{\omega_i \in A} p(\omega_i).
$$

这样定义的 $\mathbb{P}(\cdot)$ 仍满足非负性、规范性和可加性。

### 几何概型

当样本空间 $\Omega$ 是包含不可列个点的区域（一维、二维或 $n$ 维）时，用点数度量样本点多少失去意义。此时将“等可能性”理解为：对任意两个子区域，当它们的测度（长度、面积、体积等）相等时，样本点落在两区域上的可能性相等，与形状和位置无关。

!!! definition math-env numbered "定义 1.3（几何概率）"
    假设上述等可能性成立，且 $\Omega$ 具有有限正测度。记 $A_g = \{\omega : \omega \in g \subset \Omega\}$，定义 $A_g$ 发生的**几何概率（geometric probability）**为

    $$
    \mathbb{P}(A_g) = \frac{g \text{ 的测度}}{\Omega \text{ 的测度}} =: \frac{m(g)}{m(\Omega)}.
    $$

几何概率同样满足非负性、规范性和有限可加性。

---

## 概率的公理化定义

统计定义属于描述性定义；古典定义和几何定义建立在“等可能性”假设之上，只适用于特定模型，且对“等可能性”的不同理解会导致相互矛盾的结论（如著名的**贝特朗（Bertrand）悖论**）。1933 年，苏联数学家**柯尔莫哥洛夫（A. N. Kolmogorov）**借助测度论给出了概率的公理化定义。

### 事件的集合论表示与运算

在公理化体系中，将**样本空间 $\Omega$ 的子集**定义为事件，记作 $A, B, C$ 等。在一次试验中样本点 $\omega$ 出现且 $\omega \in A$ 时，称事件 $A$ 发生。全集 $\Omega$ 为必然事件，空集 $\varnothing$ 为不可能事件。

事件间的关系与运算如下：

| 名称 | 记号 | 概率含义 |
|------|------|----------|
| 包含 | $A \subset B$（或 $B \supset A$） | $A$ 发生必导致 $B$ 发生 |
| 相等 | $A = B$ | $A \subset B$ 且 $B \subset A$ |
| 和 / 并事件 | $A \cup B$ | $A$ 与 $B$ 至少有一个发生 |
| 积 / 交事件 | $A \cap B$ 或 $AB$ | $A$ 与 $B$ 同时发生 |
| 差事件 | $A \setminus B$（$B \subset A$ 时可写 $A - B$） | $A$ 发生且 $B$ 不发生 |
| 互不相容 | $AB = \varnothing$ | $A$ 与 $B$ 不能同时发生，此时 $A \cup B$ 可记作 $A + B$ |
| 逆 / 对立 / 余事件 | $\bar{A}$ 或 $A^c$ | $A$ 与 $\bar{A}$ 有且只有一个发生（$A\bar{A}=\varnothing$ 且 $A\cup\bar{A}=\Omega$） |

利用对立事件，差事件可写成 $A \setminus B = A\bar{B} = A - AB$。事件运算满足以下定律：

1. 交换律：$A \cup B = B \cup A$，$AB = BA$；
2. 结合律：$(A \cup B) \cup C = A \cup (B \cup C)$，$(AB)C = A(BC)$；
3. 分配律：$(A \cup B)C = AC \cup BC$，$(AB) \cup C = (A \cup C)(B \cup C)$；
4. 德摩根（De Morgan）律：$\overline{A \cup B} = \bar{A} \cap \bar{B}$，$\overline{A \cap B} = \bar{A} \cup \bar{B}$。

### 概率空间与概率公理

在几何概型中，若子区域 $g$ 的测度不存在，则无法定义 $\mathbb{P}(A_g)$。因此不能把 $\Omega$ 的所有子集都纳入讨论，而是选取一个对集合运算封闭的子集族。

!!! definition math-env numbered "定义 1.4（事件域 / $\sigma$-代数）"
    称样本空间 $\Omega$ 的子集构成的集类 $\mathscr{F}$ 为**事件域**（也称 $\sigma$-域或 $\sigma$-代数），若它满足：

    1. $\Omega \in \mathscr{F}$；
    2. 若 $A \in \mathscr{F}$，则 $\bar{A} \in \mathscr{F}$；
    3. 若 $A_1, A_2, \dots, A_n, \dots \in \mathscr{F}$，则 $\bigcup_{n=1}^{\infty} A_n \in \mathscr{F}$。

    在测度论中，称 $(\Omega, \mathscr{F})$ 为可测空间，称 $\mathscr{F}$ 中的元素为可测集。

由定义直接可得事件域的三条性质：

1. $\varnothing = \bar{\Omega} \in \mathscr{F}$；
2. 对可列交封闭：若 $A_n \in \mathscr{F}$，则 $\bigcap_{n=1}^{\infty} A_n = \overline{\bigcup_{n=1}^{\infty} \bar{A}_n} \in \mathscr{F}$；
3. 对有限并和有限交封闭。

常见事件域的选取方式：

1. 只关心 $\Omega$ 的一个子集 $A$：取 $\mathscr{F} = \{A, \bar{A}, \varnothing, \Omega\}$。
2. $\Omega$ 有限或可列：取 $\Omega$ 的一切子集构成的集类作为 $\mathscr{F}$。
3. $\Omega = \mathbb{R}$：由一切左开右闭有界区间经有限和可列并、交、补运算构成的集类，称为一维**博雷尔（Borel）$\sigma$-域** $\mathscr{B}^1$。因为

    $$
    \{x\} = \bigcap_{n=1}^{\infty}\left(x - \frac{1}{n}, x\right], \quad (x, y) = (x, y] - \{y\}, \quad [x, y] = (x, y] + \{x\}, \quad [x, y) = \{x\} + (x, y),
    $$

    $\mathscr{B}^1$ 包含一切开区间、闭区间、半开半闭区间、单点集及可列点集。
4. $\Omega = \mathbb{R}^n$：由一切左开右闭有界 $n$ 维矩形生成的 $\sigma$-域，记作 $\mathscr{B}^n$，称 $(\mathbb{R}^n, \mathscr{B}^n)$ 为博雷尔可测空间，其中元素称为博雷尔集。

!!! definition math-env numbered "定义 1.5（概率的公理化定义，Kolmogorov, 1933）"
    设 $(\Omega, \mathscr{F})$ 为可测空间。定义在 $\mathscr{F}$ 上的实值集函数 $\mathbb{P}: \mathscr{F} \to \mathbb{R}$ 若满足下列三条公理，则称为**概率（测度）**：

    1. **非负性**：对任一 $A \in \mathscr{F}$，$\mathbb{P}(A) \geqslant 0$；
    2. **规范性**：$\mathbb{P}(\Omega) = 1$；
    3. **可列可加性**：若 $\{A_n, n \geqslant 1\}$ 是 $\mathscr{F}$ 中两两互不相容的事件序列，则

        $$
        \mathbb{P}\left(\sum_{n=1}^{\infty} A_n\right) = \sum_{n=1}^{\infty} \mathbb{P}(A_n).
        $$

    三元组 $(\Omega, \mathscr{F}, \mathbb{P})$ 称为**概率空间（probability space）**。

!!! remark math-env unnumbered "注（事件域的作用与测度视角）"
    - 事件域兼顾了两方面要求：集类不能太小，需对必要的事件运算封闭；也不能太大，以保证能赋予每个集合合理的概率并维持可加性。
    - 公理化定义只规定概率必须满足的基本性质，不直接解决具体场合如何赋值的问题；它为严格的概率理论奠定基础，并支持从简单事件的概率推算复杂事件的概率。
    - 概率是定义在 $\sigma$-代数上的规范化测度。一般地，可测空间 $(\Omega, \mathscr{F})$ 上的非负集函数 $m: \mathscr{F} \to [0, \infty]$ 若满足 $m(\varnothing) = 0$ 且具有可列可加性，则称为**测度**。若 $m(\Omega) < \infty$ 称为有限测度；若存在两两不交的 $\{A_n\}$ 使 $\bigcup_{n=1}^{\infty} A_n = \Omega$ 且 $m(A_n) < \infty$，称为 $\sigma$-有限测度。

三类典型概率空间的构造：

- 二值空间：$\Omega = \{A, \bar{A}\}$，$\mathscr{F} = \{A, \bar{A}, \varnothing, \Omega\}$，$\mathbb{P}(A) = p \in [0, 1]$，$\mathbb{P}(\bar{A}) = 1 - p$。
- 离散概率空间：$\Omega = \{\omega_1, \omega_2, \dots\}$，$\mathscr{F}$ 为全体子集，$\mathbb{P}(\{\omega_i\}) = p_i$ 满足 $\sum_{i=1}^{\infty} p_i = 1$，$\mathbb{P}(A) = \sum_{\omega_i \in A} p_i$（有限且各 $p_i$ 相等时为古典概率空间）。
- 几何概率空间：$\Omega = [0, 1]$，$\mathscr{F} = \mathscr{B}_{[0, 1]}$，$m$ 为勒贝格（Lebesgue）测度（$m((a, b]) = b - a$）。

### 概率的基本性质

由三条公理可推出以下性质：

1. **$\mathbb{P}(\varnothing) = 0$**。
   *证*：由 $\Omega = \Omega + \varnothing + \varnothing + \cdots$ 及可列可加性得 $\mathbb{P}(\Omega) = \mathbb{P}(\Omega) + \mathbb{P}(\varnothing) + \mathbb{P}(\varnothing) + \cdots$，消去 $\mathbb{P}(\Omega) = 1$ 即得。

2. **有限可加性**：若 $A_1, \dots, A_n$ 两两互不相容，则

    $$
    \mathbb{P}\left(\sum_{i=1}^n A_i\right) = \sum_{i=1}^n \mathbb{P}(A_i).
    $$

    *证*：在可列可加性中令 $A_i = \varnothing$（$i > n$），结合性质 1 即得。

3. **对立事件公式**：$\mathbb{P}(\bar{A}) = 1 - \mathbb{P}(A)$（由 $\Omega = A + \bar{A}$）。

4. **可减性**：若 $B \subset A$，则 $\mathbb{P}(A \setminus B) = \mathbb{P}(A - B) = \mathbb{P}(A) - \mathbb{P}(B)$（由 $A = B + (A - B)$）。
    - 推论（单调性）：若 $B \subset A$，则 $\mathbb{P}(B) \leqslant \mathbb{P}(A)$。
    - 推论（有界性）：对任意 $B \in \mathscr{F}$，有 $0 \leqslant \mathbb{P}(B) \leqslant 1$。

5. **一般差事件公式**：$\mathbb{P}(A \setminus B) = \mathbb{P}(A) - \mathbb{P}(AB)$（由 $A \setminus B = A \setminus (AB)$ 且 $AB \subset A$）。

6. **加法公式**：$\mathbb{P}(A \cup B) = \mathbb{P}(A) + \mathbb{P}(B) - \mathbb{P}(AB)$（由 $A \cup B = A + (B \setminus A)$）。

7. **多还少补公式（容斥原理 / inclusion-exclusion）**：

    $$
    \begin{aligned}
    \mathbb{P}\left(\bigcup_{i=1}^n A_i\right)
    &= \sum_{i=1}^n \mathbb{P}(A_i) - \sum_{1 \leqslant i < j \leqslant n} \mathbb{P}(A_i A_j) \\
    &\quad + \sum_{1 \leqslant i < j < k \leqslant n} \mathbb{P}(A_i A_j A_k) - \cdots + (-1)^{n-1}\mathbb{P}(A_1 A_2 \cdots A_n).
    \end{aligned}
    $$

    记 $p_k = \sum_{1 \leqslant i_1 < \cdots < i_k \leqslant n} \mathbb{P}(A_{i_1}\cdots A_{i_k})$，上式可写成 Jordan 公式 $\mathbb{P}\left(\bigcup_{i=1}^n A_i\right) = \sum_{k=1}^n (-1)^{k-1} p_k$。

8. **次可加性（Boole 不等式）**：

    $$
    \mathbb{P}\left(\bigcup_{i=1}^{\infty} A_i\right) \leqslant \sum_{i=1}^{\infty} \mathbb{P}(A_i), \qquad \mathbb{P}\left(\bigcup_{i=1}^{n} A_i\right) \leqslant \sum_{i=1}^{n} \mathbb{P}(A_i).
    $$

    *证*：令 $B_1 = A_1$，$B_2 = \bar{A}_1 A_2$，$\dots$，$B_n = \bar{A}_1\cdots\bar{A}_{n-1}A_n$。则 $\{B_i\}$ 两两互不相容，且 $B_i \subset A_i$、$\bigcup_{i=1}^{\infty} A_i = \bigcup_{i=1}^{\infty} B_i$，由可列可加性与单调性得

    $$
    \mathbb{P}\left(\bigcup_{i=1}^{\infty} A_i\right) = \mathbb{P}\left(\bigcup_{i=1}^{\infty} B_i\right) = \sum_{i=1}^{\infty}\mathbb{P}(B_i) \leqslant \sum_{i=1}^{\infty}\mathbb{P}(A_i).
    $$

    由次可加性与德摩根律还可立刻推出常用的交事件下界（Bonferroni 不等式）：

    $$
    \begin{aligned}
    \mathbb{P}\left(\bigcap_{i=1}^n A_i\right)
    &= 1 - \mathbb{P}\left(\bigcup_{i=1}^n \bar{A}_i\right) \\
    &\geqslant 1 - \sum_{i=1}^n \mathbb{P}(\bar{A}_i) = \sum_{i=1}^n \mathbb{P}(A_i) - (n - 1).
    \end{aligned}
    $$

### 概率测度的连续性

设 $\{A_n \in \mathscr{F}, n \geqslant 1\}$ 是事件序列：

- 若单调增加（$A_1 \subset A_2 \subset \cdots \subset A_n \subset \cdots$），记 $A = \bigcup_{n=1}^{\infty} A_n$，称 $A$ 为 $A_n$ 的极限（记作 $A_n \nearrow A$）；
- 若单调减少（$A_1 \supset A_2 \supset \cdots \supset A_n \supset \cdots$），记 $A = \bigcap_{n=1}^{\infty} A_n$，称 $A$ 为 $A_n$ 的极限（记作 $A_n \searrow A$）。

!!! theorem math-env numbered "定理 1.1（概率测度的连续性）"
    如果 $\{A_n \in \mathscr{F}, n \geqslant 1\}$ 是单调增加（或单调减少）的事件序列，具有极限 $A$，则

    $$
    \mathbb{P}(A) = \lim_{n \to \infty} \mathbb{P}(A_n).
    $$

    单调增加情形称为概率测度的**下连续性**，单调减少情形称为**上连续性**。

*证明（单调增加情形）*：令 $A_0 = \varnothing$，$B_k = A_k - A_{k-1}$（$k \geqslant 1$）。则 $\{B_k\}$ 两两互不相容，且 $A = \bigcup_{n=1}^{\infty} A_n = \bigcup_{n=1}^{\infty} B_n$。由可列可加性与可减性：

$$
\mathbb{P}(A) = \sum_{n=1}^{\infty}\mathbb{P}(B_n) = \lim_{n\to\infty}\sum_{k=1}^n \big[\mathbb{P}(A_k) - \mathbb{P}(A_{k-1})\big] = \lim_{n\to\infty}\mathbb{P}(A_n).
$$

单调减少情形对 $\{\bar{A}_n\}$ 应用下连续性即得。

!!! remark math-env unnumbered "注（一般事件列的极限与可列可加性的等价刻画）"
    - 对一般事件列 $\{A_n\}$，定义下极限 $\liminf_{n\to\infty} A_n = \bigcup_{n=1}^{\infty}\bigcap_{m=n}^{\infty} A_m$ 与上极限 $\limsup_{n\to\infty} A_n = \bigcap_{n=1}^{\infty}\bigcup_{m=n}^{\infty} A_m$，总有 $\liminf A_n \subset \limsup A_n$。两者相等时称极限 $\lim_{n\to\infty} A_n$ 存在，且同样有 $\mathbb{P}(\lim_{n\to\infty} A_n) = \lim_{n\to\infty} \mathbb{P}(A_n)$。
    - **等价刻画**：概率的“可列可加性”等价于“有限可加性”加上“$\varnothing$ 处的上连续性”（$A_n \searrow \varnothing \implies Q(A_n) \searrow 0$）。
      *证*：设非负集函数 $Q: \mathscr{F} \to [0, 1]$ 有限可加且在 $\varnothing$ 处上连续。对两两互不相容的 $\{A_n\}$，令 $B_n = \sum_{j=n+1}^{\infty} A_j$，由有限可加性得 $Q\left(\sum_{n=1}^{\infty} A_n\right) = \sum_{j=1}^n Q(A_j) + Q(B_n)$。又因 $B_n \searrow \bigcap_{j=1}^{\infty} B_j = \varnothing$，有 $Q(B_n) \searrow 0$，两边令 $n \to \infty$ 即证可列可加性。

---

## 条件概率与事件的独立性

### 条件概率与乘法公式

在已知事件 $B$ 发生的前提下，样本空间被压缩为 $B$ 中的样本点，此时事件 $A$ 发生的概率记作 $\mathbb{P}(A \mid B)$。它与原空间的 $\mathbb{P}(A)$ 是在不同概率空间下对 $A$ 的度量，通常不相等。

!!! definition math-env numbered "定义 1.6（条件概率）"
    对事件 $A$ 和 $B$，若 $\mathbb{P}(B) \neq 0$，称在 $B$ 发生的条件下 $A$ 发生的概率为**条件概率（conditional probability）**，定义为

    $$
    \mathbb{P}(A \mid B) = \frac{\mathbb{P}(AB)}{\mathbb{P}(B)}.
    $$

固定条件 $B$（$\mathbb{P}(B) > 0$），集函数 $A \mapsto \mathbb{P}(A \mid B)$ 满足非负性、规范性和可列可加性，因此**条件概率具有概率的一切性质**。

由定义直接可得**概率的乘法公式**：

- 若 $\mathbb{P}(B) \neq 0$，则 $\mathbb{P}(AB) = \mathbb{P}(B)\mathbb{P}(A \mid B)$；若 $\mathbb{P}(A) \neq 0$，则 $\mathbb{P}(AB) = \mathbb{P}(A)\mathbb{P}(B \mid A)$。
- 若 $\mathbb{P}(A_1 A_2 \cdots A_{n-1}) \neq 0$，则

    $$
    \mathbb{P}(A_1 A_2 \cdots A_n) = \mathbb{P}(A_1)\,\mathbb{P}(A_2 \mid A_1)\,\mathbb{P}(A_3 \mid A_1 A_2)\cdots \mathbb{P}(A_n \mid A_1 A_2 \cdots A_{n-1}).
    $$

### 全概率公式与贝叶斯公式

!!! definition math-env numbered "定义 1.7（完备事件组 / 划分）"
    若事件序列 $\{A_i, i = 1, 2, \dots, n\}$（$n \leqslant \infty$）满足：

    1. 不交：两两互不相容，且 $\mathbb{P}(A_i) > 0$；
    2. 不漏：$\sum_{i=1}^n A_i = \Omega$；

    则称 $\{A_i\}$ 是 $\Omega$ 的一个**完备事件组**（也称分割或划分）。最简单的完备事件组是 $\{A, \bar{A}\}$（$0 < \mathbb{P}(A) < 1$）。

!!! theorem math-env numbered "定理 1.2（全概率公式，Law of Total Probability）"
    若 $\{A_i, i = 1, 2, \dots, n\}$（$n \leqslant \infty$）是 $\Omega$ 的一个完备事件组，则对任意事件 $B$，

    $$
    \mathbb{P}(B) = \sum_{i=1}^n \mathbb{P}(A_i)\,\mathbb{P}(B \mid A_i).
    $$

*证明*：由 $A_i B \subset A_i$ 知 $\{A_i B\}$ 两两互不相容，结合可加性与乘法公式得

$$
\mathbb{P}(B) = \mathbb{P}(B\Omega) = \mathbb{P}\left(\sum_{i=1}^n A_i B\right) = \sum_{i=1}^n \mathbb{P}(A_i B) = \sum_{i=1}^n \mathbb{P}(A_i)\,\mathbb{P}(B \mid A_i).
$$

全概率公式的基本思想是“化整为零、分块计算”，从各个“原因” $A_i$ 推断“结果” $B$ 的概率。在条件概率空间下，全概率公式同样适用：

$$
\mathbb{P}(B \mid A) = \mathbb{P}(C \mid A)\,\mathbb{P}(B \mid AC) + \mathbb{P}(\bar{C} \mid A)\,\mathbb{P}(B \mid A\bar{C}).
$$

反过来，若已知“结果” $B$ 发生，需要追溯各个“原因” $A_i$ 的可能性，则使用**贝叶斯公式（Bayes' theorem）**。

!!! theorem math-env numbered "定理 1.3（贝叶斯公式，Bayes' Theorem）"
    若 $\{A_i, i = 1, 2, \dots, n\}$（$n \leqslant \infty$）是 $\Omega$ 的一个完备事件组，且 $\mathbb{P}(B) > 0$，则

    $$
    \mathbb{P}(A_i \mid B) = \frac{\mathbb{P}(A_i B)}{\mathbb{P}(B)} = \frac{\mathbb{P}(A_i)\,\mathbb{P}(B \mid A_i)}{\sum_{k=1}^n \mathbb{P}(A_k)\,\mathbb{P}(B \mid A_k)}, \qquad i = 1, 2, \dots, n.
    $$

其中 $\mathbb{P}(A_i)$ 是在尚无进一步信息时对 $A_i$ 的初始认知，称为**先验概率（priori probability）**；获得新信息“$B$ 发生”后更新得到的条件概率 $\mathbb{P}(A_i \mid B)$ 称为**后验概率（posteriori probability）**。随着新信息 $B_1, B_2, \dots$ 不断到来，可将上一步的后验概率作为下一步的先验概率持续迭代更新。

### 事件的独立性

直观上，两个事件独立是指彼此是否发生互不影响，即 $\mathbb{P}(A \mid B) = \mathbb{P}(A)$。当 $\mathbb{P}(B) > 0$ 时这等价于 $\mathbb{P}(AB) = \mathbb{P}(A)\mathbb{P}(B)$，后者关于 $A, B$ 对称、不要求分母非零，且便于推广到多个事件，因此选作正式定义。

!!! definition math-env numbered "定义 1.8（事件的独立性）"
    1. **两个事件独立**：若 $\mathbb{P}(AB) = \mathbb{P}(A)\mathbb{P}(B)$，称 $A$ 与 $B$ **相互独立**（或统计独立）。
    2. **两个事件域独立**：若对任意 $A_1 \in \mathscr{F}_1$、$A_2 \in \mathscr{F}_2$ 都有 $\mathbb{P}(A_1 A_2) = \mathbb{P}(A_1)\mathbb{P}(A_2)$，称 $\mathscr{F}_1$ 与 $\mathscr{F}_2$ 关于 $\mathbb{P}$ 独立。
    3. **$n$ 个事件相互独立**：对 $A_1, A_2, \dots, A_n$，若对其中的任意 $k$（$2 \leqslant k \leqslant n$）个事件 $A_{i_1}, \dots, A_{i_k}$ 均有

        $$
        \mathbb{P}(A_{i_1} A_{i_2} \cdots A_{i_k}) = \mathbb{P}(A_{i_1})\,\mathbb{P}(A_{i_2})\cdots \mathbb{P}(A_{i_k}),
        $$

        则称 $A_1, \dots, A_n$ **相互独立**。
    4. **可列个事件相互独立**：若其中任意有限个事件都相互独立，则称该可列事件族相互独立。

独立性的基本结论与注意点：

- 任何事件都与 $\varnothing$ 相互独立，也与 $\Omega$ 相互独立。
- 若 $A$ 与 $B$ 相互独立，则 $A$ 与 $\bar{B}$、$\bar{A}$ 与 $B$、$\bar{A}$ 与 $\bar{B}$ 也相互独立（因为 $\mathbb{P}(A\bar{B}) = \mathbb{P}(A) - \mathbb{P}(AB) = \mathbb{P}(A)[1 - \mathbb{P}(B)] = \mathbb{P}(A)\mathbb{P}(\bar{B})$）。该结论可推广到 $n$ 个相互独立事件。
- 判定 $n$ 个事件相互独立，共需验证 $\mathrm{C}_n^2 + \mathrm{C}_n^3 + \cdots + \mathrm{C}_n^n = 2^n - n - 1$ 个等式。**两两独立不能推出相互独立**（例如三个事件时，前三个两两乘积等式推不出 $\mathbb{P}(ABC) = \mathbb{P}(A)\mathbb{P}(B)\mathbb{P}(C)$）。
- 设 $A_1, \dots, A_n$ 相互独立且 $\mathbb{P}(A_i) = p_i$，则全不发生、至少发生一个、恰好发生一个的概率分别为：

    $$
    \begin{aligned}
    \mathbb{P}(\bar{A}_1\cdots\bar{A}_n) &= \prod_{i=1}^n (1 - p_i), \qquad
    \mathbb{P}\left(\bigcup_{i=1}^n A_i\right) = 1 - \prod_{i=1}^n (1 - p_i), \\
    \mathbb{P}(\text{恰有一个发生}) &= \sum_{k=1}^n p_k \prod_{i=1,\, i\neq k}^n (1 - p_i).
    \end{aligned}
    $$

### 试验的独立性与伯努利概型

设 $E_1, \dots, E_n$ 为 $n$ 个试验，$E_i$ 的样本空间为 $\Omega_i$。构造复合试验 $E = (E_1, \dots, E_n)$，其样本空间为乘积空间

$$
\Omega_1 \times \Omega_2 \times \cdots \times \Omega_n := \{(\omega_1, \omega_2, \dots, \omega_n) : \omega_i \in \Omega_i,\; i = 1, 2, \dots, n\}.
$$

将 $E_i$ 的任一事件 $A^{(i)}$ 放入复合样本空间成为复合事件 $\Omega_1 \times \cdots \times A^{(i)} \times \cdots \times \Omega_n$（仍记作 $A^{(i)}$）。若对一切复合事件均有

$$
\mathbb{P}\big(A^{(1)}A^{(2)}\cdots A^{(n)}\big) = \mathbb{P}\big(A^{(1)}\big)\,\mathbb{P}\big(A^{(2)}\big)\cdots \mathbb{P}\big(A^{(n)}\big),
$$

则称试验 $E_1, \dots, E_n$ **相互独立**。若各次试验样本空间相同（$\Omega_1 = \cdots = \Omega_n$）且同样事件发生的概率相同，则称为 **$n$ 次独立重复试验**。

!!! definition math-env numbered "定义 1.9（伯努利概型 / $n$ 重伯努利试验）"
    只有两个结果 $\{A, \bar{A}\}$ 的试验称为伯努利试验。若试验 $E$ 满足以下三个条件，则称为**伯努利（Bernoulli）概型**：

    1. 是 $n$ 次独立重复试验；
    2. 每次试验只关心两个结果：$A$ 与 $\bar{A}$；
    3. 每次试验中 $A$ 发生的概率固定不变：$\mathbb{P}(A) = p$。

!!! remark math-env unnumbered "注"
    伯努利概型的样本点形如 $\omega = (\omega_1, \dots, \omega_n)$（每个 $\omega_i$ 为 $A$ 或 $\bar{A}$），样本点总数为 $2^n$。它虽然是有限样本空间，但当 $p \neq 1/2$ 时各样本点不等可能，因此不一定是古典概型。

在 $n$ 重伯努利试验中，事件 $A$ 恰好发生 $k$ 次（记为事件 $B_k$）的概率为

$$
b(k; n, p) := \mathbb{P}(B_k) = \mathrm{C}_n^k p^k (1 - p)^{n-k}, \qquad k = 0, 1, \dots, n.
$$

因为 $b(k; n, p)$ 是二项展开式 $[p + (1-p)]^n = \sum_{k=0}^n \mathrm{C}_n^k p^k (1-p)^{n-k} = 1$ 的通项，称为参数为 $n, p$ 的**二项分布（binomial distribution）**，记作 $\mathrm{B}(n, p)$。

若将单次试验推广为 $k$（$k \geqslant 3$）个构成完备事件组的结果 $A_1, A_2, \dots, A_k$，且 $\mathbb{P}(A_i) = p_i > 0$（$\sum_{i=1}^k p_i = 1$），则在 $n$ 次独立重复试验中 $A_1, \dots, A_k$ 分别出现 $n_1, \dots, n_k$ 次（$n_1 + \cdots + n_k = n$）的概率为

$$
\begin{aligned}
&\mathrm{C}_n^{n_1} p_1^{n_1} \mathrm{C}_{n-n_1}^{n_2} p_2^{n_2} \cdots \mathrm{C}_{n-n_1-\cdots-n_{k-1}}^{n_k} p_k^{n_k} \\
&\quad = \frac{n!}{n_1! n_2! \cdots n_k!}\, p_1^{n_1} p_2^{n_2} \cdots p_k^{n_k}.
\end{aligned}
$$

这称为参数为 $n, p_1, \dots, p_k$ 的**多项分布（multinomial distribution）**，记作 $\mathrm{Mult}(n, p_1, p_2, \dots, p_k)$。
