---
title: 计算机算术与舍入误差
up: index.md
tags:
  - 数值分析
  - 浮点数
  - 误差分析
---

# 第 1 讲：计算机算术与舍入误差

> 计算机只能用有限位存储实数，几乎每一步算术运算都会引入微小舍入误差。本讲从浮点数系统的构造出发，梳理 IEEE-754 标准、就近舍入误差上界以及误差在连续运算中的传播规律，最后分析灾难性抵消的成因与规避方法。

---

## 浮点数系统（Floating-Point Number System）

### 正规浮点数与系统参数

在科学计数法中，一个非零实数可以写成 $\pm m \times \beta^e$，其中 $\beta$ 为**基数（base）**，$m$ 为**尾数（mantissa / significand）**，$e$ 为**指数（exponent）**。计算机受存储位宽限制，只能保留有限位有效数字，且指数也落在有限整数区间内。

!!! definition math-env numbered "Definition 1.1（正规浮点数系统）"
    给定整数基数 $\beta \ge 2$、精度（precision）$p \ge 1$ 以及指数范围 $[L, U]$（$L, U \in \mathbb{Z},\ L \le U$），对应的**正规浮点数系统（normalized floating-point number system）** $\mathcal{F} = \mathcal{F}(\beta, p, L, U)$ 由 $0$ 和所有形如

    $$
    \pm m \times \beta^e, \qquad m = (d_0.d_1 d_2 \cdots d_{p-1})_\beta = \sum_{i=0}^{p-1} d_i \beta^{-i}
    $$

    的数组成，其中各位数字满足 $0 \le d_i < \beta$，首位满足 $d_0 \ge 1$（即 $1 \le m < \beta$），指数满足 $L \le e \le U$。

要求 $d_0 \ge 1$ 可以消除同一数值的多种写法（例如 $0.10_2 \times 2^1$ 和 $1.00_2 \times 2^0$），让每个非零正规浮点数都有唯一表示，同时把有限的 $p$ 位精度全部用在有效数字上。

正规浮点数系统能表示的最大正数和最小正数分别称为**上溢界（overflow limit, OFL）**和**下溢界（underflow limit, UFL）**：

- 上溢界取各位最大数字 $d_0 = d_1 = \cdots = d_{p-1} = \beta - 1$ 且 $e = U$：

    $$
    \mathrm{OFL}(\mathcal{F}) = \max |\mathcal{F}| = \beta^U \bigl(\beta - \beta^{1-p}\bigr).
    $$

- 下溢界取最小正规尾数 $d_0 = 1,\ d_1 = \cdots = d_{p-1} = 0$ 且 $e = L$：

    $$
    \mathrm{UFL}(\mathcal{F}) = \min \bigl|\mathcal{F} \setminus \{0\}\bigr| = \beta^L.
    $$

!!! example math-env numbered "Example 1.1（玩具浮点系统）"
    考察 $\beta = 2,\ p = 3,\ L = -1,\ U = 1$ 的正规浮点数系统，其非零元素形如 $\pm (d_0.d_1 d_2)_2 \times 2^e$（$d_0 = 1,\ e \in \{-1, 0, 1\}$）。

    - 最大正数：$\mathrm{OFL} = 1.11_2 \times 2^1 = (1 + 2^{-1} + 2^{-2}) \times 2 = 1.75 \times 2 = 3.5$。
    - 最小正数：$\mathrm{UFL} = 1.00_2 \times 2^{-1} = 0.5$。
    - 按指数分区间列出全部正正规数：
        - $e = -1$：$0.5,\ 0.625,\ 0.75,\ 0.875$（步长 $\Delta = 1/8$）；
        - $e = 0$：$1.0,\ 1.25,\ 1.5,\ 1.75$（步长 $\Delta = 1/4$）；
        - $e = 1$：$2.0,\ 2.5,\ 3.0,\ 3.5$（步长 $\Delta = 1/2$）。

从上面三组数可以看出，浮点数在实数轴上分布极不均匀：每跨入下一个指数区间，相邻两个浮点数的绝对间距就翻倍（一般地乘以 $\beta$），离原点越远越稀疏。

### 次正规浮点数（Subnormal Floating-Point Numbers）

观察 Example 1.1 的正半轴分布：$e = -1$ 区间内相邻正规数间距为 $1/8$，但从 $0$ 到最小正规数 $\mathrm{UFL} = 0.5$ 之间却空出了一段宽度为 $0.5$ 的空隙。如果计算结果落在这个空隙里并直接截断为 $0$，会导致两个不相等的浮点数相减却得到 $0$。

!!! definition math-env numbered "Definition 1.2（次正规浮点数与扩展浮点系统）"
    固定指数 $e = L$，放宽首位限制允许 $d_0 = 0$ 且至少有一位 $d_i \neq 0$，形如

    $$
    \pm (0.d_1 d_2 \cdots d_{p-1})_\beta \times \beta^L, \qquad 0 < m < 1
    $$

    的数称为**次正规浮点数（subnormal floating-point numbers）**。把正规浮点数系统 $\mathcal{F}$ 与全体次正规数合并，就得到扩展浮点系统。

回到 Example 1.1（$\beta = 2,\ p = 3,\ L = -1,\ U = 1$），正次正规数形如 $(0.d_1 d_2)_2 \times 2^{-1}$，共有 3 个：

$$
\begin{aligned}
0.01_2 \times 2^{-1} &= 2^{-3} = 0.125, \\
0.10_2 \times 2^{-1} &= 2^{-2} = 0.25, \\
0.11_2 \times 2^{-1} &= 3 \times 2^{-3} = 0.375.
\end{aligned}
$$

它们以步长 $1/8$（与 $e = -1$ 区间相同）均匀填满 $(0, 0.5)$，实现**渐进下溢（gradual underflow）**。下图把玩具系统的零点、次正规数和三段正规数画在同一条正半轴上，可以对照着观察步长翻倍和空隙填补的效果。

![浮点系统 beta=2, p=3, L=-1, U=1 正半轴分布图](figures/toy-fpn-line.svg)

### 十进制整数转二进制

计算机内部使用 $\beta = 2$，将十进制正整数转为二进制的常规做法是反复除以 $2$ 记录余数，再将余数自下而上拼接。

!!! example math-env numbered "Example 1.2（$156_{10}$ 转为二进制）"
    对 $156$ 反复除以 $2$，记下每一步的商和余数：

    $$
    \begin{aligned}
    156 / 2 &= 78 \;\cdots\; 0, & 9 / 2 &= 4 \;\cdots\; 1, \\
    78 / 2 &= 39 \;\cdots\; 0, & 4 / 2 &= 2 \;\cdots\; 0, \\
    39 / 2 &= 19 \;\cdots\; 1, & 2 / 2 &= 1 \;\cdots\; 0, \\
    19 / 2 &= 9 \;\cdots\; 1, & 1 / 2 &= 0 \;\cdots\; 1.
    \end{aligned}
    $$

    自下而上读取余数，得到 $156_{10} = 10011100_2$。

    为什么余数要倒序排列？把上面的整除关系逐层代回即可看清：

    $$
    \begin{aligned}
    156 &= 2 \cdot 78 + 0 = 2(2 \cdot 39 + 0) + 0 = 2^2(2 \cdot 19 + 1) + 0 \\
        &= \cdots = 2^7 \cdot 1 + 2^6 \cdot 0 + 2^5 \cdot 0 + 2^4 \cdot 1 + 2^3 \cdot 1 + 2^2 \cdot 1 + 2^1 \cdot 0 + 2^0 \cdot 0.
    \end{aligned}
    $$

    最先算出的余数对应最低位 $2^0$，最后算出的余数对应最高位 $2^7$。

---

## IEEE-754 浮点标准

现代硬件普遍遵循 IEEE-754 二进制浮点标准（$\beta = 2$）。因为二进制下任意正规数的尾数首位必然满足 $d_0 = 1$，硬件存储时不必为 $d_0$ 单独留出比特位，只需保存小数点后的 $p - 1$ 位，这一做法称为**隐含首位（implicit leading bit）**。

以 32 位**单精度（single precision）**为例，32 个比特按如下方式分配：

- 1 位符号位（sign）：决定正负；
- 8 位指数位（exponent）：共有 $2^8 = 256$ 种编码；
- 23 位尾数位（fraction）：加上隐含的 $d_0 = 1$，实际精度为 $p = 23 + 1 = 24$。

8 位指数若直接按无符号数解释，范围是 $0 \sim 255$（或 $1 \sim 256$）。为了让指数对称地覆盖正负值，IEEE-754 减去偏置量 $127$，把指数平移到 $-127 \le e \le 128$，并保留首尾两个极端编码用于特殊值：

- $e = 128$（全 $1$ 编码）：保留给 $\pm\infty$ 和 $\mathrm{NaN}$（Not a Number）；
- $e = -127$（全 $0$ 编码）：保留给 $\pm 0$ 和次正规数。次正规数 $0.d_1 d_2 \cdots d_{p-1} \times 2^{-126}$ 在数值上等于 $d_1.d_2 \cdots d_{p-1} \times 2^{-127}$，正好借用 $e = -127$ 这一编码与正规数区分开。

去掉这两个保留值，单精度正规数的指数范围就是 $L = -126,\ U = 127$。64 位**双精度（double precision）**采用同样的机制（1 位符号、11 位指数、52 位尾数，偏置量 $1023$）。下表汇总了两种常用格式的参数（常数近似值参考课程讲义 Table 1.1）：

| 格式 | 总位宽 | 符号 / 指数 / 尾数位 | 精度 $p$ | 指数范围 $[L, U]$ | $\epsilon_M = 2^{1-p}$ | $\mathrm{UFL} = 2^L$ | $\mathrm{OFL}$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 单精度（float） | 32 | 1 / 8 / 23 | 24 | $[-126, 127]$ | $2^{-23} \approx 1.19 \times 10^{-7}$ | $2^{-126} \approx 1.18 \times 10^{-38}$ | $(2 - 2^{-23})2^{127} \approx 3.40 \times 10^{38}$ |
| 双精度（double） | 64 | 1 / 11 / 52 | 53 | $[-1022, 1023]$ | $2^{-52} \approx 2.22 \times 10^{-16}$ | $2^{-1022} \approx 2.23 \times 10^{-308}$ | $(2 - 2^{-52})2^{1023} \approx 1.80 \times 10^{308}$ |

---

## 舍入（Rounding）与误差上界

### 就近舍入与向偶舍入（Round-to-Even）

记正规浮点系统能覆盖的实数范围为

$$
\mathcal{R}(\mathcal{F}) = \bigl\{x \in \mathbb{R} : \mathrm{UFL}(\mathcal{F}) \le |x| \le \mathrm{OFL}(\mathcal{F})\bigr\}.
$$

对任意落在 $\mathcal{R}(\mathcal{F})$ 内的实数 $x$，我们需要一个舍入映射 $\mathrm{fl}: \mathcal{R}(\mathcal{F}) \to \mathcal{F}$，把它映成某个浮点数 $\mathrm{fl}(x)$。IEEE-754 默认采用**就近舍入（round to nearest）**：取距离 $x$ 最近的浮点数；如果 $x$ 恰好位于两个相邻浮点数的正中点，则按**向偶舍入（round-to-even）**规则，选末位为偶数的那一个。

!!! example math-env numbered "Example 1.3（玩具系统中的舍入与平局处理）"
    继续使用 Example 1.1 的系统 $(\beta = 2,\ p = 3,\ L = -1,\ U = 1)$，在区间 $[2, 3.5]$ 内可表示的浮点数为 $2.0,\ 2.5,\ 3.0,\ 3.5$：

    - $x = 2.2$ 离 $2.0$ 更近，故 $\mathrm{fl}(2.2) = 2.0$；
    - $x = 2.8$ 离 $3.0$ 更近，故 $\mathrm{fl}(2.8) = 3.0$；
    - $x = 2.25$ 恰好在 $2.0$ 和 $2.5$ 的中点。写成二进制尾数：$2.0 = 1.00_2 \times 2^1$（末位 $0$，偶），$2.5 = 1.01_2 \times 2^1$（末位 $1$，奇）。按向偶舍入规则，取 $\mathrm{fl}(2.25) = 2.0$。

向偶舍入的好处在于，大量运算遇到中点时一半向上、一半向下，可以避免像“四舍五入总是向上进位”那样累积系统偏差。

### 单位舍入与机器精度

!!! definition math-env numbered "Definition 1.3（机器精度与单位舍入）"
    对浮点系统 $\mathcal{F}(\beta, p, L, U)$，定义**机器精度（machine epsilon）** $\epsilon_M$ 与**单位舍入（unit roundoff）** $\epsilon_u$ 为

    $$
    \epsilon_M = \beta^{1-p}, \qquad \epsilon_u = \frac{1}{2}\beta^{1-p} = \frac{1}{2}\epsilon_M.
    $$

在二进制下，$\epsilon_M = 2^{1-p}$ 恰好是 $1$ 到比 $1$ 大的最小浮点数之间的距离（即 $1.0\cdots 01_2 - 1 = 2^{-(p-1)}$）。对双精度浮点数，$\epsilon_M = 2^{-52} \approx 2.22 \times 10^{-16}$，$\epsilon_u = 2^{-53} \approx 1.11 \times 10^{-16}$。

!!! theorem math-env numbered "Theorem 1.1（就近舍入的相对误差上界）"
    对任意 $x \in \mathcal{R}(\mathcal{F})$，就近舍入满足

    $$
    \frac{|\mathrm{fl}(x) - x|}{|x|} \le \epsilon_u = \frac{1}{2}\beta^{1-p}.
    $$

    等价地，存在 $\delta \in \mathbb{R}$ 满足 $|\delta| \le \epsilon_u$，使得

    $$
    \mathrm{fl}(x) = x(1 + \delta).
    $$

**证明**：不失一般性设 $x > 0$，将其规范化写作 $x = m \beta^e$，其中 $1 \le m < \beta$ 且 $L \le e \le U$。在指数为 $e$ 的区间内，相邻两个浮点数的尾数仅在最后一位相差 $1$，因此相邻间距为

$$
\Delta = (0.\underbrace{0\cdots 0}_{p-2}1)_\beta \times \beta^e = \beta^{-(p-1)} \beta^e = \beta^{1-p}\beta^e.
$$

因为 $x$ 落在某两个间距为 $\Delta$ 的相邻浮点数之间，就近舍入保证绝对误差不超过半个步长：

$$
|\mathrm{fl}(x) - x| \le \frac{1}{2}\Delta = \frac{1}{2}\beta^{1-p}\beta^e.
$$

两边除以 $|x| = m\beta^e$，并利用 $m \ge 1$，得

$$
\frac{|\mathrm{fl}(x) - x|}{|x|} \le \frac{\frac{1}{2}\beta^{1-p}\beta^e}{m\beta^e} = \frac{1}{2}\frac{\beta^{1-p}}{m} \le \frac{1}{2}\beta^{1-p} = \epsilon_u.
$$

令 $\delta = \frac{\mathrm{fl}(x) - x}{x}$，即得 $\mathrm{fl}(x) = x(1 + \delta)$ 且 $|\delta| \le \epsilon_u$。$\square$

!!! remark math-env numbered "Remark 1.1（对偶写法）"
    在部分反向误差分析中，也会把舍入结果写成 $\mathrm{fl}(x) = \frac{x}{1 + \tilde{\delta}}$（$|\tilde{\delta}| \le \epsilon_u$，见讲义 Theorem 1.30），证明思路相同，只需把分母换成 $|\mathrm{fl}(x)|$ 并核对边界情形。

---

## 机器算术模型与误差传播

### 浮点四则运算与寄存器精度

即使操作数 $a, b$ 本身都是浮点数（$a, b \in \mathcal{F}$），它们的精确和 $a + b$ 也未必落在 $\mathcal{F}$ 中：要么超出 $[\mathrm{UFL}, \mathrm{OFL}]$ 触发上溢或下溢，要么落在 $\mathcal{R}(\mathcal{F}) \setminus \mathcal{F}$ 中，需要再舍入一次。

!!! example math-env numbered "Example 1.4（浮点加法的对阶与舍入）"
    设浮点系统为 $\beta = 10,\ p = 4,\ L = -7,\ U = 8$，取 $a = 1.234 \times 10^4$，$b = 5.678 \times 10^0$。计算机执行 $a + b$ 分三步：

    1. 对阶（align exponent）：将指数较小的 $b$ 对齐到 $10^4$，写成 $b = 0.0005678 \times 10^4$；
    2. 在高位宽的浮点运算单元（FPU）寄存器中相加：若寄存器精度为 $2p = 8$ 位，可精确得到 $a + b = 1.2345678 \times 10^4 \notin \mathcal{F}$；
    3. 舍入回 $\mathcal{F}$：就近舍入到 4 位有效数字，得 $\mathrm{fl}(a + b) = 1.235 \times 10^4 \in \mathcal{F}$。

只要硬件在 FPU 内部提供足够宽的临时寄存器（加、减、乘法需要 $2p$ 位，除法需要 $2p + 1$ 位），单次基本运算的结果就能达到“先精确算出来、再就近舍入”的同等精度。由此得到数值分析中最常用的机器算术模型。

!!! theorem math-env numbered "Theorem 1.2（机器算术模型）"
    设 $a, b \in \mathcal{F}$，算符 $\odot \in \{+, -, \times, /\}$（除法要求 $b \neq 0$）。若精确结果 $a \odot b \in \mathcal{R}(\mathcal{F})$，则存在 $\delta \in \mathbb{R}$ 满足 $|\delta| \le \epsilon_u$，使得

    $$
    \mathrm{fl}(a \odot b) = (a \odot b)(1 + \delta).
    $$

!!! remark math-env numbered "Remark 1.2（操作数不在 $\mathcal{F}$ 时的记号区分）"
    Theorem 1.2 的前提是 $a, b \in \mathcal{F}$。如果 $a, b$ 是一般实数（$a, b \notin \mathcal{F}$），计算机必须先把它们舍入成浮点数再做运算，实际结果是 $\mathrm{fl}(\mathrm{fl}(a) \odot \mathrm{fl}(b))$，通常不等于 $\mathrm{fl}(a \odot b)$。

### 连续加法与连乘的误差传播

单步运算的相对误差只有 $\epsilon_u$，但实际算法往往要做几百上千万步。误差会不会在连续运算中失控？先看三个浮点数 $a, b, c \in \mathcal{F}$ 从左到右相加：

$$
\begin{aligned}
\mathrm{fl}\bigl(\mathrm{fl}(a + b) + c\bigr)
&= \bigl[(a + b)(1 + \delta_1) + c\bigr](1 + \delta_2) \\
&= (a + b + c)\left(1 + \frac{a + b}{a + b + c}\,\delta_1\right)(1 + \delta_2),
\end{aligned}
$$

其中 $|\delta_1|, |\delta_2| \le \epsilon_u$。

如果限定 $a, b, c > 0$，那么系数 $0 < \frac{a + b}{a + b + c} < 1$。记 $\tilde{\delta}_1 = \frac{a + b}{a + b + c}\,\delta_1$，立即有 $|\tilde{\delta}_1| \le \epsilon_u$，于是

$$
\mathrm{fl}\bigl(\mathrm{fl}(a + b) + c\bigr) = (a + b + c)(1 + \delta),
$$

其中

$$
\begin{aligned}
|\delta| &= |(1 + \tilde{\delta}_1)(1 + \delta_2) - 1| \\
&\le (1 + \epsilon_u)^2 - 1 = 2\epsilon_u + \epsilon_u^2 = 2\epsilon_u + O(\epsilon_u^2).
\end{aligned}
$$

用同样的方法对 $n + 1$ 个正浮点数 $a_0, a_1, \dots, a_n \in \mathcal{F}$（$a_i > 0$）做归纳，从左到右累加满足

$$
\begin{gathered}
\mathrm{fl}(a_0 + a_1 + \cdots + a_n) = (a_0 + a_1 + \cdots + a_n)(1 + \delta), \\
|\delta| \le (1 + \epsilon_u)^n - 1 \approx n\epsilon_u \quad (n\epsilon_u \ll 1).
\end{gathered}
$$

然而，一旦去掉“各项同号”的条件，这个相对误差界就会彻底失效。

!!! example math-env numbered "Example 1.5（异号连加的相对误差失控）"
    取 $\beta = 10,\ p = 3$（此时 $\epsilon_u = 0.005$），计算 $a_0 + a_1 + a_2 + a_3$，其中

    $$
    a_0 = 1000, \qquad a_1 = 1, \qquad a_2 = -1000, \qquad a_3 = 1.
    $$

    精确和为 $2$。如果按从左到右的顺序执行浮点加法：

    1. $\mathrm{fl}(1000 + 1) = \mathrm{fl}(1001) = 1000$（$1$ 被“大数吃小数”吞掉了）；
    2. $\mathrm{fl}(1000 + (-1000)) = 0$；
    3. $\mathrm{fl}(0 + 1) = 1$。

    计算结果是 $1$，相对误差高达 $\frac{|1 - 2|}{2} = 50\%$，远大于 $3\epsilon_u = 1.5\%$。

!!! remark math-env numbered "Remark 1.3（异号连加的绝对误差界）"
    当 $a_0, \dots, a_n \in \mathcal{F}$ 允许异号时，把递推展开式逐项取绝对值，成立的是**绝对误差界**：

    $$
    \begin{aligned}
    \bigl|\mathrm{fl}(a_0 + \cdots + a_n) - (a_0 + \cdots + a_n)\bigr| \\
    \le \bigl(|a_0| + \cdots + |a_n|\bigr)\bigl((1 + \epsilon_u)^n - 1\bigr).
    \end{aligned}
    $$

    两边除以 $|a_0 + \cdots + a_n|$（假设和不为零），相对误差上界中多出一个放大因子 $\frac{\sum_{i=0}^n |a_i|}{|\sum_{i=0}^n a_i|}$。在 Example 1.5 中，这个因子等于 $\frac{2002}{2} = 1001$，正负抵消把大数阶段丢掉的精度暴露了出来。

相比之下，**连乘**不需要各项同号。对任意 $n + 1$ 个浮点数 $a_0, a_1, \dots, a_n \in \mathcal{F}$（只要中间结果不溢出或下溢），每次乘法只是把相对误差因子直接相乘：

$$
\mathrm{fl}(a_0 a_1 \cdots a_n) = a_0 a_1 \cdots a_n \prod_{k=1}^{n} (1 + \delta_k) = a_0 a_1 \cdots a_n (1 + \delta),
$$

其中 $|\delta_k| \le \epsilon_u$，从而恒有 $|\delta| \le (1 + \epsilon_u)^n - 1 \approx n\epsilon_u$。

---

## 灾难性抵消（Catastrophic Cancellation）

### 非浮点数输入的乘法与加法对比

现在回到 Remark 1.2 的情形：假设输入 $a, b \notin \mathcal{F}$，必须先舍入为 $\mathrm{fl}(a) = a(1 + \delta_1)$ 和 $\mathrm{fl}(b) = b(1 + \delta_2)$（$|\delta_1|, |\delta_2| \le \epsilon_u$），再执行浮点运算。

- **乘法**：

    $$
    \mathrm{fl}\bigl(\mathrm{fl}(a)\mathrm{fl}(b)\bigr) = a(1 + \delta_1)\,b(1 + \delta_2)(1 + \delta_3) = ab(1 + \delta),
    $$

    总相对误差 $|\delta| \le (1 + \epsilon_u)^3 - 1 \approx 3\epsilon_u$，依然可控。

- **加法**：

    $$
    \begin{aligned}
    \mathrm{fl}\bigl(\mathrm{fl}(a) + \mathrm{fl}(b)\bigr)
    &= \bigl[a(1 + \delta_1) + b(1 + \delta_2)\bigr](1 + \delta_3) \\
    &= (a + b)\left(1 + \frac{a\delta_1 + b\delta_2}{a + b}\right)(1 + \delta_3).
    \end{aligned}
    $$

    这里出现了一项 $\frac{a\delta_1 + b\delta_2}{a + b}$。当 $a$ 与 $b$ 异号且绝对值非常接近时，$|a + b| \ll \max(|a|, |b|)$，分母变得极小，输入端原本只有 $O(\epsilon_u)$ 的舍入误差会被放大到远超 $\epsilon_u$ 的量级。两个相近数相减导致高位有效数字相互抵消、相对误差急剧放大的现象，称为**灾难性抵消（catastrophic cancellation）**。

!!! example math-env numbered "Example 1.6（相近数相减的精度崩塌）"
    设 $\beta = 10,\ p = 6$，取两个非浮点数

    $$
    a = 1.2345651, \qquad b = 1.2345649.
    $$

    精确差为 $a - b = 2 \times 10^{-7}$。先把 $a, b$ 舍入到 6 位有效数字：

    $$
    \mathrm{fl}(a) = 1.23457, \qquad \mathrm{fl}(b) = 1.23456.
    $$

    相减得到 $\mathrm{fl}(a) - \mathrm{fl}(b) = 10^{-5}$。与精确值比较，相对误差达到

    $$
    \frac{|10^{-5} - 2 \times 10^{-7}|}{2 \times 10^{-7}} = 49 \approx 50,
    $$

    即约 $4900\%$ 的相对误差，结果已经完全失去有效数字。

下面的定量定理（来自课程讲义 Theorem 1.46）给出了两个相近数相减时会损失多少位有效数字的快速估计。

!!! theorem math-env numbered "Theorem 1.3（有效数字损失定理）"
    设 $x, y \in \mathcal{F}$ 为正浮点数且 $y < x$。若存在正整数 $s, t$ 使得

    $$
    \beta^{-t} \le 1 - \frac{y}{x} \le \beta^{-s},
    $$

    则在计算 $x - y$ 时，至少损失 $s$ 位、至多损失 $t$ 位有效数字。

### 避免灾难性抵消的常见改写

在数值计算中，发现公式里存在“两个几乎相等的数相减”时，通常可以通过代数变形或级数展开把减法改写成无抵消的等价形式。

!!! example math-env numbered "Example 1.7（分子有理化）"
    当 $x \gg 1$ 时，$\sqrt{x^2 + 1}$ 与 $x$ 非常接近，直接计算 $\sqrt{x^2 + 1} - x$ 会触发灾难性抵消。将其分子有理化：

    $$
    \sqrt{x^2 + 1} - x = \frac{(\sqrt{x^2 + 1} - x)(\sqrt{x^2 + 1} + x)}{\sqrt{x^2 + 1} + x} = \frac{1}{\sqrt{x^2 + 1} + x}.
    $$

    分母变为两个正数相加，彻底消除了抵消。

!!! example math-env numbered "Example 1.8（Taylor 展开）"
    当 $0 < x \ll 1$ 时，$\sin x \approx x$，直接计算 $x - \sin x$ 会损失大量有效数字。将 $\sin x$ 在 $0$ 处做 Taylor 展开：

    $$
    x - \sin x = x - \left(x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots\right) = \frac{x^3}{6} - \frac{x^5}{120} + O(x^7).
    $$

    当 $x$ 很小时，在解析层面先抵消掉一次项 $x$，再直接计算 $\frac{x^3}{6}$（或按精度要求保留到高阶项），就能避开数值减法带来的精度损失。

---

## 参考资料

1. 课堂手写笔记：`Note Sep 17, 2026.pdf`（本讲主体结构、玩具浮点系统、十进制转二进制、IEEE-754 位宽推导、连加反例与避免抵消的两个算例均取自课堂板书；对第 2 页留空的次正规数 $0.11_2 \times 2^{-1} = 0.375$、第 10 页异号连加误差界的绝对误差表述以及第 12 页 Taylor 展开首项 $\frac{x^3}{6}$ 做了补全与勘误）。
2. 课程讲义：Qinghai Zhang, *Notes on Numerical Analysis and Numerical Methods for Differential Equations* (Spring 2026), Chapter 1: Computer Arithmetic（用于核对 IEEE-754 常数表与 FPU 寄存器精度要求，并补充了 Remark 1.1 和 Theorem 1.3）。
