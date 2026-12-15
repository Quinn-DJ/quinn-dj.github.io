---
title: 数项级数
up: 08-improper-integrals.md
tags:
  - 数学分析
  - 数项级数
  - 无穷乘积
---

# 第9章：数项级数

!!! note math-env unnumbered "记号约定"
    本章讨论实数项无穷级数 $\sum_{n=1}^{\infty} x_n$ 与无穷乘积 $\prod_{n=1}^{\infty} p_n$ 的敛散性及运算性质。记级数的部分和为 $S_n = \sum_{k=1}^n x_k$，收敛时的余和为 $r_n = \sum_{k=n+1}^{\infty} x_k = S - S_n$；记无穷乘积的部分积为 $P_n = \prod_{k=1}^n p_k$。

## 1. 数项级数的收敛性

### 1.1 基本定义与经典级数

!!! definition math-env numbered "定义 9.1.1（数项级数的收敛与发散）"
    设 $\{x_n\}$ 为实数数列，称形式和 $x_1 + x_2 + \dots + x_n + \dots$ 为**无穷数项级数**（简称为级数），记作 $\sum_{n=1}^{\infty} x_n$，其中 $x_n$ 称为通项。若其部分和数列 $\{S_n\}$ 收敛于有限实数 $S$，则称级数**收敛**（convergent），称 $S$ 为级数的和，记作

    $$S = \sum_{n=1}^{\infty} x_n;$$

    若 $\{S_n\}$ 发散，则称级数**发散**（divergent）。

三类最基本的参考级数：

| 级数名称 | 表达式 | 收敛条件与和 | 发散条件 |
| :--- | :--- | :--- | :--- |
| 几何级数（等比级数） | $\sum_{n=0}^{\infty} q^n$ | $\lvert q \rvert < 1$，和为 $\dfrac{1}{1 - q}$ | $\lvert q \rvert \geqslant 1$ |
| $p$-级数 | $\sum_{n=1}^{\infty} \dfrac{1}{n^p}$ | $p > 1$ | $p \leqslant 1$（$p = 1$ 为调和级数） |
| 交错等值级数 | $\sum_{n=1}^{\infty} (-1)^{n-1}$ | 无 | 恒发散（部分和在 $1, 0$ 间摆动） |

### 1.2 级数的基本性质

!!! theorem math-env numbered "定理 9.1.1（级数收敛的必要条件）"
    若级数 $\sum_{n=1}^{\infty} x_n$ 收敛，则其通项必趋于零：

    $$\lim_{n \to \infty} x_n = 0.$$

*证明*：设 $\lim_{n \to \infty} S_n = S$，则 $\lim_{n \to \infty} x_n = \lim_{n \to \infty} (S_n - S_{n-1}) = S - S = 0$。

逆命题不成立，例如调和级数 $\sum_{n=1}^{\infty} \frac{1}{n}$ 通项趋于 $0$ 但发散。定理 9.1.1 常以逆否形式用于快速判定发散。

!!! theorem math-env numbered "定理 9.1.2（线性性与加法结合律）"
    1. **线性性**：若 $\sum_{n=1}^{\infty} a_n = A$，$\sum_{n=1}^{\infty} b_n = B$，则对任意常数 $\alpha, \beta$，有 $\sum_{n=1}^{\infty} (\alpha a_n + \beta b_n) = \alpha A + \beta B$。
    2. **有限项不变性**：改变、增删级数的前有限项不改变其敛散性（但可能改变其和）。
    3. **加法结合律（加括号不变性）**：若 $\sum_{n=1}^{\infty} x_n$ 收敛，则在求和式中任意添加括号所得的新级数仍收敛，且和不变。

*证明要点*：加括号后新级数的部分和数列 $\{U_k\} = \{S_{n_k}\}$ 是原部分和数列 $\{S_n\}$ 的一个子列，故极限相同。注意逆命题不成立：对发散级数 $\sum_{n=1}^{\infty} (-1)^{n-1}$，不同加括号方式可分别得到 $(1 - 1) + (1 - 1) + \dots = 0$ 与 $1 + (-1 + 1) + \dots = 1$。

---

## 2. 上极限与下极限

### 2.1 定义与等价刻画

!!! definition math-env numbered "定义 9.2.1（极限点、上极限与下极限）"
    设 $\{x_n\}$ 为实数数列。若存在子列 $\{x_{n_k}\}$ 满足 $\lim_{k \to \infty} x_{n_k} = \xi$（$-\infty \leqslant \xi \leqslant +\infty$），则称 $\xi$ 为 $\{x_n\}$ 的一个**极限点**。记所有极限点的集合为 $E$，则 $E$ 必有最大值与最小值（在广义实数系 $[-\infty, +\infty]$ 中），分别称为 $\{x_n\}$ 的**上极限**（limit superior）与**下极限**（limit inferior）：

    $$\varlimsup_{n \to \infty} x_n = \max E, \qquad \varliminf_{n \to \infty} x_n = \min E.$$

!!! theorem math-env numbered "定理 9.2.1（上、下极限的等价定义与收敛充要条件）"
    对任意实数数列 $\{x_n\}$：

    1. **收敛充要条件**：$\lim_{n \to \infty} x_n$ 存在（有限或 $\pm\infty$）当且仅当 $\varlimsup_{n \to \infty} x_n = \varliminf_{n \to \infty} x_n$。
    2. **单调确界刻画**（定理 9.2.6）：令 $b_n = \sup_{k > n} x_k$，$a_n = \inf_{k > n} x_k$，则 $\{b_n\}$ 单调递减、$\{a_n\}$ 单调递增，且

        $$\varlimsup_{n \to \infty} x_n = \lim_{n \to \infty} \sup_{k > n} x_k = \inf_{n \geqslant 1} \sup_{k > n} x_k, \qquad \varliminf_{n \to \infty} x_n = \lim_{n \to \infty} \inf_{k > n} x_k = \sup_{n \geqslant 1} \inf_{k > n} x_k.$$

    3. **$\varepsilon$-$N$ 刻画**（对有界数列，定理 9.2.3）：$\varlimsup_{n \to \infty} x_n = H$ 当且仅当对任意 $\varepsilon > 0$，存在 $N$ 使一切 $n > N$ 均有 $x_n < H + \varepsilon$，且有无穷多项满足 $x_n > H - \varepsilon$。下极限 $\varliminf_{n \to \infty} x_n = h$ 对称地刻画为：存在 $N$ 使一切 $n > N$ 均有 $x_n > h - \varepsilon$，且有无穷多项满足 $x_n < h + \varepsilon$。

### 2.2 上极限与下极限的运算性质

!!! theorem math-env numbered "定理 9.2.2（上、下极限的不等式与运算）"
    在右端不出现不定式（如 $(+\infty) + (-\infty)$ 或 $0 \cdot (+\infty)$）的前提下：

    1. **加法**：

        $$\varlimsup_{n \to \infty} (x_n + y_n) \leqslant \varlimsup_{n \to \infty} x_n + \varlimsup_{n \to \infty} y_n, \qquad \varliminf_{n \to \infty} (x_n + y_n) \geqslant \varliminf_{n \to \infty} x_n + \varliminf_{n \to \infty} y_n.$$

        若 $\lim_{n \to \infty} x_n$ 存在，则上述两式均取等号。
    2. **乘法**（设 $x_n \geqslant 0, y_n \geqslant 0$）：

        $$\varlimsup_{n \to \infty} (x_n y_n) \leqslant \varlimsup_{n \to \infty} x_n \cdot \varlimsup_{n \to \infty} y_n, \qquad \varliminf_{n \to \infty} (x_n y_n) \geqslant \varliminf_{n \to \infty} x_n \cdot \varliminf_{n \to \infty} y_n.$$

        若 $\lim_{n \to \infty} x_n = x \in (0, +\infty)$，则上述两式均取等号；若 $x \in (-\infty, 0)$，则上下极限互换：$\varlimsup (x_n y_n) = x \cdot \varliminf y_n$，$\varliminf (x_n y_n) = x \cdot \varlimsup y_n$。

---

## 3. 正项级数

若对一切 $n \geqslant 1$ 有 $x_n \geqslant 0$，则称 $\sum_{n=1}^{\infty} x_n$ 为**正项级数**。其部分和数列 $\{S_n\}$ 单调递增，故有最基本的判别准则：

!!! theorem math-env numbered "定理 9.3.1（正项级数的收敛原理）"
    正项级数 $\sum_{n=1}^{\infty} x_n$ 收敛的充要条件是其部分和数列 $\{S_n\}$ 有上界；否则发散于 $+\infty$。

### 3.1 比较判别法

!!! theorem math-env numbered "定理 9.3.2（比较判别法及其极限形式）"
    设 $\sum_{n=1}^{\infty} x_n$ 与 $\sum_{n=1}^{\infty} y_n$ 为正项级数：

    1. **不等式形式**：若存在 $N$ 与常数 $A > 0$ 使一切 $n > N$ 有 $x_n \leqslant A y_n$，则 $\sum y_n$ 收敛推出 $\sum x_n$ 收敛；$\sum x_n$ 发散推出 $\sum y_n$ 发散。
    2. **极限形式**：设 $\lim_{n \to \infty} \frac{x_n}{y_n} = l$（$0 \leqslant l \leqslant +\infty$）。若 $0 \leqslant l < +\infty$ 且 $\sum y_n$ 收敛，则 $\sum x_n$ 收敛；若 $0 < l \leqslant +\infty$ 且 $\sum y_n$ 发散，则 $\sum x_n$ 发散。特别地，当 $0 < l < +\infty$ 时两者同敛散。

### 3.2 Cauchy 根值判别法与 d'Alembert 比值判别法

!!! lemma math-env numbered "引理 9.3.1（比值极限与根值极限的序关系）"
    对任意正项数列 $\{x_n\}$（$x_n > 0$），恒有

    $$\varliminf_{n \to \infty} \frac{x_{n+1}}{x_n} \leqslant \varliminf_{n \to \infty} \sqrt[n]{x_n} \leqslant \varlimsup_{n \to \infty} \sqrt[n]{x_n} \leqslant \varlimsup_{n \to \infty} \frac{x_{n+1}}{x_n}.$$

*证明要点*：设 $\bar{r} = \varlimsup \frac{x_{n+1}}{x_n} < +\infty$。对任意 $\varepsilon > 0$，存在 $N$ 使 $n > N$ 时 $\frac{x_{n+1}}{x_n} < \bar{r} + \varepsilon$，连乘得 $x_n < (\bar{r} + \varepsilon)^{n - N - 1} x_{N+1}$，开 $n$ 次方取上极限得 $\varlimsup \sqrt[n]{x_n} \leqslant \bar{r} + \varepsilon$，由 $\varepsilon$ 任意性即得右端不等式；左端对称。

!!! theorem math-env numbered "定理 9.3.3（Cauchy 判别法与 d'Alembert 判别法）"
    设 $\sum_{n=1}^{\infty} x_n$ 为正项级数：

    1. **Cauchy（根值）判别法**：令 $r = \varlimsup_{n \to \infty} \sqrt[n]{x_n}$。当 $r < 1$ 时级数收敛；当 $r > 1$ 时级数发散；当 $r = 1$ 时判别法失效。
    2. **d'Alembert（比值）判别法**（$x_n > 0$）：令 $\bar{r} = \varlimsup_{n \to \infty} \frac{x_{n+1}}{x_n}$，$\underline{r} = \varliminf_{n \to \infty} \frac{x_{n+1}}{x_n}$。当 $\bar{r} < 1$ 时收敛；当 $\underline{r} > 1$ 时发散；当 $\underline{r} \leqslant 1 \leqslant \bar{r}$ 时判别法失效。

由引理 9.3.1，凡 d'Alembert 判别法能判定的正项级数，Cauchy 判别法必能判定，反之不然（例如交替等比级数 $\frac{1}{2} + \frac{1}{3} + \frac{1}{2^2} + \frac{1}{3^2} + \dots$ 的根值上极限为 $\frac{1}{\sqrt{2}} < 1$，但比值下极限为 $0$、上极限为 $+\infty$）。

### 3.3 Raabe 判别法与积分判别法

当 $\lim_{n \to \infty} \frac{x_{n+1}}{x_n} = 1$ 时，根值与比值判别法均失效，需进一步比较与 $p$-级数的衰减阶：

!!! theorem math-env numbered "定理 9.3.4（Raabe 判别法）"
    设 $\sum_{n=1}^{\infty} x_n$（$x_n > 0$）为正项级数，且 $\lim_{n \to \infty} n\left(\frac{x_n}{x_{n+1}} - 1\right) = r$（允许 $r = \pm\infty$）：

    - 当 $r > 1$ 时，级数收敛；
    - 当 $r < 1$ 时，级数发散；
    - 当 $r = 1$ 时判别法失效（可进一步使用 Bertrand 判别法 $\lim (\ln n)\left[n\left(\frac{x_n}{x_{n+1}} - 1\right) - 1\right]$）。

*证明*：当 $r > 1$ 时，取 $r > s > t > 1$。由 $1 + sx > (1 + x)^t$（$x > 0$ 充分小），对充分大的 $n$ 有 $\frac{x_n}{x_{n+1}} > 1 + \frac{s}{n} > \left(1 + \frac{1}{n}\right)^t = \frac{(n+1)^t}{n^t}$，即 $\{n^t x_n\}$ 最终单调递减有上界 $A$，故 $x_n \leqslant \frac{A}{n^t}$，由 $p$-级数收敛。当 $r < 1$ 时，对充分大的 $n$ 有 $\frac{x_n}{x_{n+1}} < 1 + \frac{1}{n} = \frac{n+1}{n}$，即 $\{n x_n\}$ 最终单调递增，存在 $\alpha > 0$ 使 $x_n > \frac{\alpha}{n}$，由调和级数发散。

!!! theorem math-env numbered "定理 9.3.5（积分判别法）"
    设 $f(x) \geqslant 0$ 在 $[a, +\infty)$ 上局部 Riemann 可积，$\{a_n\}$ 单调递增趋于 $+\infty$（$a_1 = a$），令 $u_n = \int_{a_n}^{a_{n+1}} f(x)\,\mathrm{d}x$，则反常积分 $\int_a^{+\infty} f(x)\,\mathrm{d}x$ 与正项级数 $\sum_{n=1}^{\infty} u_n$ 同敛散且值相等。

    特别地，若 $f(x) \geqslant 0$ 在 $[a, +\infty)$ 上单调递减，则 $\int_a^{+\infty} f(x)\,\mathrm{d}x$ 与正项级数 $\sum_{n = [a]+1}^{\infty} f(n)$ 同敛散。

由积分判别法立即得到对数标尺级数的敛散性：$\sum_{n=2}^{\infty} \frac{1}{n\ln^q n}$ 在 $q > 1$ 时收敛，在 $q \leqslant 1$ 时发散。积分判别法也可逆用，借由离散级数判定振荡非负反常积分（如 $\int_0^{+\infty}\frac{\mathrm{d}x}{1 + x^2\sin^2 x}$ 发散，而 $\int_0^{+\infty}\frac{\mathrm{d}x}{1 + x^4\sin^2 x}$ 收敛）。

---

## 4. 任意项级数

### 4.1 Cauchy 收敛原理、Leibniz 与 A-D 判别法

!!! theorem math-env numbered "定理 9.4.1（级数的 Cauchy 收敛原理）"
    级数 $\sum_{n=1}^{\infty} x_n$ 收敛的充要条件是：对任意 $\varepsilon > 0$，存在 $N \in \mathbb{N}_+$，使得对一切 $n > N$ 与一切正整数 $p$，有

    $$\left| \sum_{k=1}^p x_{n+k} \right| < \varepsilon.$$

!!! theorem math-env numbered "定理 9.4.2（Leibniz 判别法）"
    若交错级数 $\sum_{n=1}^{\infty} (-1)^{n+1} u_n$ 满足 $u_n \geqslant u_{n+1} > 0$ 且 $\lim_{n \to \infty} u_n = 0$（称为 **Leibniz 级数**），则该级数收敛，且其余和满足估计

    $$0 \leqslant \sum_{n=1}^{\infty} (-1)^{n+1} u_n \leqslant u_1, \qquad |r_n| = \left| \sum_{k=n+1}^{\infty} (-1)^{k+1} u_k \right| \leqslant u_{n+1}.$$

!!! lemma math-env numbered "引理 9.4.1（Abel 变换与 Abel 引理）"
    1. **Abel 变换**（分部求和公式）：记 $B_k = \sum_{i=1}^k b_i$，则

        $$\sum_{k=1}^p a_k b_k = a_p B_p - \sum_{k=1}^{p-1} (a_{k+1} - a_k) B_k.$$

    2. **Abel 引理**：若 $\{a_k\}$ 单调，且对一切 $k$ 有 $|B_k| \leqslant M$，则

        $$\left| \sum_{k=1}^p a_k b_k \right| \leqslant M(|a_1| + 2|a_p|).$$

*证明*：由 Abel 变换与 $\{a_k\}$ 单调性，$\sum_{k=1}^{p-1} |a_{k+1} - a_k| = |a_p - a_1| \leqslant |a_1| + |a_p|$，故 $\left|\sum_{k=1}^p a_k b_k\right| \leqslant M(|a_p| + |a_1| + |a_p|) = M(|a_1| + 2|a_p|)$。

!!! theorem math-env numbered "定理 9.4.3（Abel 判别法与 Dirichlet 判别法）"
    若以下条件之一成立，则级数 $\sum_{n=1}^{\infty} a_n b_n$ 收敛：

    1. **Abel 判别法**：$\{a_n\}$ 单调有界，且 $\sum_{n=1}^{\infty} b_n$ 收敛；
    2. **Dirichlet 判别法**：$\{a_n\}$ 单调趋于 $0$，且部分和数列 $\left\{\sum_{i=1}^n b_i\right\}$ 有界。

*证明*：对 Cauchy 段 $\sum_{k=n+1}^{n+p} a_k b_k$ 直接应用 Abel 引理与 Cauchy 收敛原理即得。Leibniz 判别法（取 $b_n = (-1)^{n+1}$）与 Abel 判别法（取 $\tilde{a}_n = a_n - \lim a_k$）本质上都是 Dirichlet 判别法的特例。

典型应用：利用三角求和公式 $2\sin\frac{x}{2}\sum_{k=1}^n \sin kx = \cos\frac{x}{2} - \cos\frac{2n+1}{2}x$，得 $\left|\sum_{k=1}^n \sin kx\right| \leqslant \frac{1}{|\sin(x/2)|}$（$x \ne 2k\pi$）。故只要 $\{a_n\}$ 单调趋于 $0$，就有 $\sum_{n=1}^{\infty} a_n \sin nx$ 对一切 $x \in \mathbb{R}$ 收敛，$\sum_{n=1}^{\infty} a_n \cos nx$ 对一切 $x \ne 2k\pi$ 收敛。

### 4.2 绝对收敛、条件收敛与重排定理

!!! definition math-env numbered "定义 9.4.1（绝对收敛与条件收敛）"
    若 $\sum_{n=1}^{\infty} |x_n|$ 收敛，则称 $\sum_{n=1}^{\infty} x_n$ **绝对收敛**（absolutely convergent）；若 $\sum_{n=1}^{\infty} x_n$ 收敛而 $\sum_{n=1}^{\infty} |x_n|$ 发散，则称其**条件收敛**（conditionally convergent）。

由三角不等式与 Cauchy 收敛原理，绝对收敛必收敛。注意若用 Cauchy 根值或 d'Alembert 比值判别法判定 $\sum |x_n|$ 发散，则必有 $|x_n| \not\to 0$，故原级数 $\sum x_n$ 本身也发散。

将通项拆分为正部与负部 $x_n^+ = \frac{|x_n| + x_n}{2}$，$x_n^- = \frac{|x_n| - x_n}{2}$，有 $x_n = x_n^+ - x_n^-$ 与 $|x_n| = x_n^+ + x_n^-$：

- $\sum x_n$ 绝对收敛 $\iff \sum x_n^+$ 与 $\sum x_n^-$ 均收敛；
- $\sum x_n$ 条件收敛 $\implies \sum x_n^+ = +\infty$ 且 $\sum x_n^- = +\infty$。

将级数各项按任意双射重新排列得到**更序级数** $\sum_{n=1}^{\infty} x_n'$。是否满足加法交换律是绝对收敛与条件收敛的根本分界：

!!! theorem math-env numbered "定理 9.4.4（绝对收敛级数的重排不变性与 Riemann 重排定理）"
    1. **绝对收敛级数**：若 $\sum_{n=1}^{\infty} x_n$ 绝对收敛，则其任意更序级数 $\sum_{n=1}^{\infty} x_n'$ 也绝对收敛，且和不变：$\sum_{n=1}^{\infty} x_n' = \sum_{n=1}^{\infty} x_n$。
    2. **Riemann 重排定理**：若 $\sum_{n=1}^{\infty} x_n$ 条件收敛，则对任意给定的广义实数 $a \in [-\infty, +\infty]$，都存在某个更序级数 $\sum_{n=1}^{\infty} x_n'$，使其和等于 $a$（甚至可重排为振荡发散）。

*Riemann 重排定理证明思路*（有限 $a$）：因 $\sum x_n^+ = \sum x_n^- = +\infty$，依次取最少正项使部分和刚超过 $a$，再取最少负项使部分和刚低于 $a$，如此交替。由于 $x_n^+, x_n^- \to 0$，每一步越过 $a$ 的幅度趋于 $0$，故重排后的部分和收敛于 $a$。例如交错调和级数 $\sum \frac{(-1)^{n+1}}{n} = \ln 2$，按「一正两负」重排后其和变为 $\frac{1}{2}\ln 2$。

### 4.3 级数的乘法（Cauchy 乘积）

对两个级数 $\sum_{n=1}^{\infty} a_n$ 与 $\sum_{n=1}^{\infty} b_n$，所有乘积项 $a_i b_j$ 构成无穷矩阵。按反对角线分组求和得到的级数

$$\sum_{n=1}^{\infty} c_n, \qquad c_n = \sum_{i+j=n+1} a_i b_j = a_1 b_n + a_2 b_{n-1} + \dots + a_n b_1$$

称为两级数的 **Cauchy 乘积**。两个条件收敛级数的 Cauchy 乘积可能发散（反例：取 $a_n = b_n = \frac{(-1)^{n+1}}{\sqrt{n}}$，则 $|c_n| = \sum_{i+j=n+1}\frac{1}{\sqrt{ij}} \geqslant \frac{2n}{n+1} \not\to 0$）。

!!! theorem math-env numbered "定理 9.4.5（绝对收敛级数的乘法定理）"
    若 $\sum_{n=1}^{\infty} a_n$ 与 $\sum_{n=1}^{\infty} b_n$ 均绝对收敛，则将全体 $a_i b_j$ 按任意次序排列（特别地，按 Cauchy 乘积排列）所得的级数均绝对收敛，且其和等于 $\left(\sum_{n=1}^{\infty} a_n\right)\left(\sum_{n=1}^{\infty} b_n\right)$。

---

## 5. 无穷乘积

### 5.1 定义与基本必要条件

!!! definition math-env numbered "定义 9.5.1（无穷乘积的收敛与发散）"
    设实数数列 $\{p_n\}$ 满足 $p_n \ne 0$，记部分积 $P_n = \prod_{k=1}^n p_k$。若 $\lim_{n \to \infty} P_n = P$ 存在且 **$P \ne 0$**，则称无穷乘积 $\prod_{n=1}^{\infty} p_n$ **收敛**于 $P$；若 $\{P_n\}$ 发散或 $\lim_{n \to \infty} P_n = 0$，则称该无穷乘积**发散**（后者称为发散于 $0$）。

!!! theorem math-env numbered "定理 9.5.1（无穷乘积收敛的必要条件）"
    若 $\prod_{n=1}^{\infty} p_n$ 收敛，则 $\lim_{n \to \infty} p_n = 1$（写成 $\prod (1 + a_n)$ 时即 $\lim_{n \to \infty} a_n = 0$），且尾积 $\lim_{m \to \infty} \prod_{n=m+1}^{\infty} p_n = 1$。

经典无穷乘积公式：

- **Wallis 公式**：$\prod_{n=1}^{\infty} \left(1 - \frac{1}{(2n)^2}\right) = \frac{2}{\pi}$，即 $\frac{\pi}{2} = \frac{2}{1}\cdot\frac{2}{3}\cdot\frac{4}{3}\cdot\frac{4}{5}\cdots$；
- **Viète 公式**：由 $\prod_{n=1}^{\infty} \cos\frac{x}{2^n} = \frac{\sin x}{x}$（$0 < x < \pi$）取 $x = \frac{\pi}{2}$ 得 $\frac{2}{\pi} = \cos\frac{\pi}{4}\cdot\cos\frac{\pi}{8}\cdot\cos\frac{\pi}{16}\cdots$。

### 5.2 无穷乘积与无穷级数的联系

因收敛必要条件蕴含 $p_n$ 最终恒正，讨论敛散性时可不妨设 $p_n = 1 + a_n > 0$。取对数即把乘积转化为级数：

!!! theorem math-env numbered "定理 9.5.2（无穷乘积收敛的充要条件与推论）"
    设 $p_n = 1 + a_n > 0$，则：

    1. **对数等价**：$\prod_{n=1}^{\infty} p_n$ 收敛当且仅当级数 $\sum_{n=1}^{\infty} \ln p_n$ 收敛（发散于 $0$ 当且仅当 $\sum \ln p_n = -\infty$）。
    2. **定号情形**（推论 9.5.1）：若 $a_n$ 保持定号（全正或全负），则 $\prod_{n=1}^{\infty} (1 + a_n)$ 收敛当且仅当 $\sum_{n=1}^{\infty} a_n$ 收敛。
    3. **变号情形**（推论 9.5.2）：若 $\sum_{n=1}^{\infty} a_n$ 收敛，则 $\prod_{n=1}^{\infty} (1 + a_n)$ 收敛当且仅当 $\sum_{n=1}^{\infty} a_n^2$ 收敛（若 $\sum a_n^2 = +\infty$ 则乘积发散于 $0$）。

*推论 9.5.2 证明要点*：当 $a_n \to 0$ 时，$a_n - \ln(1 + a_n) \geqslant 0$ 且 $\lim_{n\to\infty}\frac{a_n - \ln(1+a_n)}{a_n^2} = \frac{1}{2}$，由正项级数比较判别法，$\sum (a_n - \ln(1 + a_n))$ 与 $\sum a_n^2$ 同敛散。

!!! theorem math-env numbered "定理 9.5.3（无穷乘积的绝对收敛）"
    若 $\sum_{n=1}^{\infty} \ln(1 + a_n)$ 绝对收敛，则称 $\prod_{n=1}^{\infty} (1 + a_n)$ **绝对收敛**（此时乘积收敛且满足乘法交换律）。对 $a_n > -1$，以下三命题等价：

    1. $\prod_{n=1}^{\infty} (1 + a_n)$ 绝对收敛；
    2. $\prod_{n=1}^{\infty} (1 + |a_n|)$ 收敛；
    3. $\sum_{n=1}^{\infty} |a_n|$ 收敛。

!!! example math-env numbered "例 9.5.1（Stirling 公式的无穷乘积证明）"
    令 $b_n = \frac{n!\,\mathrm{e}^n}{n^{n + 1/2}}$，计算比值

    $$\frac{b_n}{b_{n-1}} = \mathrm{e}\left(1 - \frac{1}{n}\right)^{n - 1/2} = \exp\!\left(1 + \left(n - \frac{1}{2}\right)\ln\!\left(1 - \frac{1}{n}\right)\right) = 1 - \frac{1}{12n^2} + o\!\left(\frac{1}{n^2}\right).$$

    因 $\sum \frac{1}{12n^2}$ 收敛，由推论 9.5.1 知 $\prod_{n=2}^{\infty} \frac{b_n}{b_{n-1}}$ 收敛于非零常数，故 $\lim_{n \to \infty} b_n = A > 0$ 存在。再由 Wallis 公式算得 $A = \lim_{n \to \infty} \frac{b_n^2}{b_{2n}} = \lim_{n \to \infty} \frac{(2n)!!}{(2n-1)!!}\sqrt{\frac{2}{n}} = \sqrt{2\pi}$，即得 **Stirling 公式**：

    $$n! \sim \sqrt{2\pi}\, n^{n + \frac{1}{2}}\mathrm{e}^{-n} \qquad (n \to \infty).$$

---

## 参考资料

1. 陈纪修、於崇华、金路：《数学分析》（第三版，下册），高等教育出版社，第九章「数项级数」。
