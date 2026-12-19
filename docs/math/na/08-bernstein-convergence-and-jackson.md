---
title: 最佳一致逼近唯一性、Bernstein 逼近速率与 Jackson 定理
up: index.md
tags:
  - 数值分析
  - 函数逼近
  - 误差分析
---

# 第 8 讲：最佳一致逼近唯一性、Bernstein 逼近速率与 Jackson 定理

> 本讲先由 Chebyshev 交错定理补全最佳一致逼近多项式的唯一性证明；接着利用 Bernstein 基的二阶矩完成 Weierstrass 定理的构造性证明，并讨论 Bernstein 算子的保形性质与深度神经网络的万能逼近性质；最后引入连续模，定量推导 Bernstein 逼近速率并对比 Jackson 定理与 Chebyshev 插值的收敛阶。

---

## 最佳一致逼近多项式的唯一性

> [!IMPORTANT]
> **Theorem 8.1（最佳一致逼近多项式的唯一性）**
>
> 对任意 $f \in C[a, b]$，在 $\mathcal{P}_n$ 中达到 $E = \min_{p \in \mathcal{P}_n} \|f - p\|_\infty$ 的最佳一致逼近多项式 $p_*$ 唯一。

*证明*：反证法。假设 $p_1, p_2 \in \mathcal{P}_n$ 均满足 $\|f - p_1\|_\infty = \|f - p_2\|_\infty = E$。考虑中点多项式 $\frac{p_1 + p_2}{2} \in \mathcal{P}_n$，由三角不等式

$$
\left\|f - \frac{p_1 + p_2}{2}\right\|_\infty
\le \frac{1}{2}\|f - p_1\|_\infty + \frac{1}{2}\|f - p_2\|_\infty = E,
$$

结合 $E$ 的最小性可知 $\left\|f - \frac{p_1 + p_2}{2}\right\|_\infty = E$，即 $\frac{p_1 + p_2}{2}$ 也是最佳一致逼近。

由第 7 讲 Chebyshev 交错定理，存在 $n + 2$ 个点 $a \le r_0 < r_1 < \cdots < r_{n+1} \le b$ 及固定符号 $\sigma \in \{+1, -1\}$，使得

$$
f(r_k) - \frac{p_1(r_k) + p_2(r_k)}{2} = \sigma (-1)^k E, \qquad 0 \le k \le n + 1.
$$

在任意一点 $r_k$ 处，因 $|f(r_k) - p_1(r_k)| \le E$ 且 $|f(r_k) - p_2(r_k)| \le E$：

- 若 $f(r_k) - \frac{p_1(r_k) + p_2(r_k)}{2} = E$，必有 $f(r_k) - p_1(r_k) = f(r_k) - p_2(r_k) = E$；
- 若 $f(r_k) - \frac{p_1(r_k) + p_2(r_k)}{2} = -E$，必有 $f(r_k) - p_1(r_k) = f(r_k) - p_2(r_k) = -E$。

无论哪种情况，均有 $p_1(r_k) = p_2(r_k)$（$0 \le k \le n + 1$）。于是 $p_1 - p_2 \in \mathcal{P}_n$ 有 $n + 2$ 个互异零点，必恒等于 $0$，即 $p_1 \equiv p_2$。$\square$

---

## Bernstein 逼近的收敛性与保形性质

### Weierstrass 定理的构造性证明

回顾第 7 讲中 Bernstein 算子 $(B_n f)(t) = \sum_{k=0}^{n} f\!\left(\frac{k}{n}\right) b_{n,k}(t)$ 的三条矩恒等式：

$$
\sum_{k=0}^{n} b_{n,k}(t) \equiv 1, \qquad
\sum_{k=0}^{n} k\,b_{n,k}(t) = nt, \qquad
\sum_{k=0}^{n} k^2\,b_{n,k}(t) = n(n - 1)t^2 + nt.
$$

由这三条恒等式立即算出方差恒等式：

$$
\begin{aligned}
\sum_{k=0}^{n} (nt - k)^2 b_{n,k}(t)
&= n^2 t^2 \sum_{k=0}^{n} b_{n,k}(t) - 2nt \sum_{k=0}^{n} k\,b_{n,k}(t) + \sum_{k=0}^{n} k^2\,b_{n,k}(t) \\
&= n^2 t^2 - 2n^2 t^2 + n^2 t^2 - nt^2 + nt = nt(1 - t).
\end{aligned}
$$

> [!IMPORTANT]
> **Theorem 8.2（Bernstein 多项式的一致收敛性）**
>
> 对任意 $f \in C[0, 1]$，有 $\|f - B_n f\|_\infty \to 0$（$n \to \infty$）。

*证明*：任取 $\varepsilon > 0$。因 $f$ 在闭区间 $[0, 1]$ 上一致连续，存在 $\delta > 0$，使得只要 $|t - s| \le \delta$ 就有 $|f(t) - f(s)| < \varepsilon$。利用 $\sum_{k=0}^{n} b_{n,k}(t) \equiv 1$ 与 $b_{n,k}(t) \ge 0$，把误差拆为近处和远处两部分：

$$
\begin{aligned}
|f(t) - B_n f(t)|
&= \left|\sum_{k=0}^{n} \left[f(t) - f\!\left(\frac{k}{n}\right)\right] b_{n,k}(t)\right| \\
&\le \sum_{\left|t - \frac{k}{n}\right| \le \delta} \left|f(t) - f\!\left(\frac{k}{n}\right)\right| b_{n,k}(t)
+ \sum_{\left|t - \frac{k}{n}\right| > \delta} \left|f(t) - f\!\left(\frac{k}{n}\right)\right| b_{n,k}(t).
\end{aligned}
$$

对第一项，用一致连续性得上界 $\varepsilon \sum b_{n,k}(t) \le \varepsilon$；对第二项，注意到 $|f(t) - f(\frac{k}{n})| \le 2\|f\|_\infty$，且当 $|nt - k| > n\delta$ 时有 $\frac{(nt - k)^2}{n^2 \delta^2} > 1$，结合方差恒等式与 $t(1 - t) \le \frac{1}{4}$：

$$
\begin{aligned}
|f(t) - B_n f(t)|
&< \varepsilon + 2\|f\|_\infty \sum_{|nt - k| > n\delta} \frac{(nt - k)^2}{n^2 \delta^2}\,b_{n,k}(t) \\
&\le \varepsilon + 2\|f\|_\infty \frac{nt(1 - t)}{n^2 \delta^2}
\le \varepsilon + \frac{\|f\|_\infty}{2 n \delta^2}.
\end{aligned}
$$

取 $N = \left\lceil \dfrac{\|f\|_\infty}{2\varepsilon\delta^2} \right\rceil$，则对所有 $n \ge N$ 均有 $\|f - B_n f\|_\infty < 2\varepsilon$，证毕。$\square$

### 保形性质与万能逼近性质

Bernstein 算子由于基函数非负且和为 $1$，具备一系列优良的**保形性质（shape-preserving properties）**：

- **保单调性（monotonicity）**：若 $f(t) \ge g(t)$ 对所有 $t \in [0, 1]$ 成立，则 $(B_n f)(t) - (B_n g)(t) = \sum_{k=0}^{n} \bigl[f(\frac{k}{n}) - g(\frac{k}{n})\bigr] b_{n,k}(t) \ge 0$。
- **保界性（无过冲）**：若 $m \le f(t) \le M$，则 $m \le (B_n f)(t) \le M$。相比之下，Lagrange 插值算子 $I_n f(t) = \sum_{k=0}^{n} f(t_k)\ell_k(t)$ 的基函数有正有负，插值曲线可能冲出 $[m, M]$ 产生振荡过冲。
- **保凸性**：若 $f$ 为凸函数，则 $B_n f$ 也为凸函数。

将上述一维构造推广到高维 $[0, 1]^d$（例如二维张量积 $B_n f(x, y) = \sum_{i=0}^{n}\sum_{j=0}^{n} f(\frac{i}{n}, \frac{j}{n}) b_{n,i}(x) b_{n,j}(y)$），可知多元多项式同样在 $C[0, 1]^d$ 中稠密。

> [!TIP]
> **Remark 8.1（深度神经网络的万能逼近性质）**
>
> 类比多项式集合 $\bigcup_{n \ge 0} \mathcal{P}_n$ 的稠密性，考察宽度为 $N$、深度为 $L$ 的 ReLU 深度神经网络函数类
>
> $$
> \mathrm{DNN}_{N, L} = \bigl\{A_L \circ \sigma \circ A_{L-1} \circ \cdots \circ A_1 \circ \sigma \circ A_0\bigr\} \subset C[0, 1]^d,
> $$
>
> 其中 $A_\ell(x) = W_\ell x + b_\ell$ 为仿射变换（$W_0 \in \mathbb{R}^{N \times d}$，$W_\ell \in \mathbb{R}^{N \times N}$，$W_L \in \mathbb{R}^{1 \times N}$），$\sigma(t) = \max(t, 0)$ 为逐分量 ReLU 激活函数。**万能逼近性质（universal approximation property, UAP）**表明：固定深度增加宽度（$\bigcup_{N \ge 1} \mathrm{DNN}_{N, 1}$）或固定足够宽度增加深度（$\bigcup_{L \ge 1} \mathrm{DNN}_{N, L}$），所得函数类在 $C[0, 1]^d$ 中均稠密。

---

## 连续模与 Bernstein 逼近速率

### 连续模的定义与性质

为了把“收敛”量化为具体的收敛阶，引入**连续模（modulus of continuity）**。

> [!IMPORTANT]
> **Definition 8.1（连续模）**
>
> 对 $f \in C[a, b]$ 与 $\delta > 0$，定义连续模
>
> $$
> \omega_f(\delta) \triangleq \sup_{\substack{|t - s| \le \delta \\ t, s \in [a, b]}} |f(t) - f(s)|.
> $$

连续模满足以下七条常用性质：

1. **单调性**：$0 < \delta_1 \le \delta_2 \implies \omega_f(\delta_1) \le \omega_f(\delta_2)$。
2. **正整数倍次可加性**：对任意 $n \in \mathbb{N}_+$，有 $\omega_f(n\delta) \le n\omega_f(\delta)$（将满足 $|t - s| \le n\delta$ 的区间 $n$ 等分后应用三角不等式即可）。
3. **一般正实数倍**：对任意 $\lambda > 0$，有 $\omega_f(\lambda\delta) \le \omega_f(\lceil\lambda\rceil\delta) \le \lceil\lambda\rceil\omega_f(\delta) \le (\lambda + 1)\omega_f(\delta)$。
4. **逐点控制**：$|f(t) - f(s)| \le \omega_f(|t - s|)$。
5. **Lipschitz 函数**：若 $|f(t) - f(s)| \le L|t - s|$，则 $\omega_f(\delta) \le L\delta$。
6. **$\alpha$-Hölder 函数**（$0 < \alpha \le 1$）：若 $|f(t) - f(s)| \le L|t - s|^\alpha$，则 $\omega_f(\delta) \le L\delta^\alpha$。
7. **一致连续等价性**：$f \in C[a, b] \implies \omega_f(\delta) \to 0$（$\delta \to 0$）。

### Bernstein 逼近的定量误差界

> [!IMPORTANT]
> **Theorem 8.3（Bernstein 逼近的定量收敛速率）**
>
> 对任意 $f \in C[0, 1]$ 与 $n \ge 1$，有
>
> $$
> \|f - B_n f\|_\infty \le \frac{3}{2}\,\omega_f\!\left(\frac{1}{\sqrt{n}}\right).
> $$
>
> 特别地，若 $f$ 为 $\alpha$-Hölder 连续，则 $\|f - B_n f\|_\infty \le \dfrac{3}{2} L n^{-\alpha/2}$；若 $f \in \mathrm{Lip}$，则 $\|f - B_n f\|_\infty \le \dfrac{3}{2} L n^{-1/2}$。

*证明*：对任意 $t \in [0, 1]$，依次使用性质 4 与性质 3（取 $\delta = \frac{1}{\sqrt{n}}$、$\lambda = \left|t - \frac{k}{n}\right|\sqrt{n}$）：

$$
\begin{aligned}
|f(t) - B_n f(t)|
&\le \sum_{k=0}^{n} \omega_f\!\left(\left|t - \frac{k}{n}\right|\right) b_{n,k}(t) \\
&\le \sum_{k=0}^{n} \left(\left|t - \frac{k}{n}\right|\sqrt{n} + 1\right)\omega_f\!\left(\frac{1}{\sqrt{n}}\right) b_{n,k}(t) \\
&= \omega_f\!\left(\frac{1}{\sqrt{n}}\right)\left[1 + \sqrt{n}\sum_{k=0}^{n} \left|t - \frac{k}{n}\right| b_{n,k}(t)\right].
\end{aligned}
$$

对内部和式用 Cauchy-Schwarz 不等式，并代入方差恒等式：

$$
\begin{aligned}
\sum_{k=0}^{n} \left|t - \frac{k}{n}\right| b_{n,k}(t)
&= \sum_{k=0}^{n} \left|t - \frac{k}{n}\right|\sqrt{b_{n,k}(t)}\cdot\sqrt{b_{n,k}(t)} \\
&\le \left(\sum_{k=0}^{n} \left(t - \frac{k}{n}\right)^2 b_{n,k}(t)\right)^{1/2}
\left(\sum_{k=0}^{n} b_{n,k}(t)\right)^{1/2} \\
&= \left(\frac{1}{n^2}\cdot nt(1 - t)\right)^{1/2} = \frac{\sqrt{t(1 - t)}}{\sqrt{n}} \le \frac{1}{2\sqrt{n}}.
\end{aligned}
$$

代回上式，立即得 $|f(t) - B_n f(t)| \le \omega_f\!\left(\frac{1}{\sqrt{n}}\right)\left(1 + \frac{1}{2}\right) = \frac{3}{2}\omega_f\!\left(\frac{1}{\sqrt{n}}\right)$。$\square$

---

## 最佳一致逼近速率与 Jackson 定理

Bernstein 多项式虽然保形且构造简单，但收敛速度很慢：即便 $f \in C^\infty$，其逼近误差也会饱和在 $\|f - B_n f\|_\infty = O(n^{-1})$，无法随光滑度提升而加速。相比之下，基于 Chebyshev 节点的 Lagrange 插值 $I_n f$ 对 $f \in C^\infty$ 能达到超代数收敛：对任意 $m \in \mathbb{N}$，$\|f - I_n f\|_\infty \le C_m n^{-m}$。

记最佳一致逼近误差为 $E_n(f) = \min_{p \in \mathcal{P}_n} \|f - p\|_\infty$。用 Bernstein 多项式只能推出 $E_n(f) \le \frac{3}{2}\omega_f\!\left(\frac{1}{\sqrt{n}}\right)$，而真正的最优阶由 **Jackson 定理（Jackson's theorem）** 给出：

> [!IMPORTANT]
> **Theorem 8.4（Jackson 定理）**
>
> 存在与 $f, n$ 无关的常数 $C > 0$，使得：
>
> 1. 对任意 $f \in C[a, b]$，有 $E_n(f) \le C\,\omega_f\!\left(\dfrac{1}{n}\right)$（故 $f \in \mathrm{Lip} \implies E_n(f) = O(n^{-1})$）；
> 2. **高阶 Jackson 定理**：若 $f \in C^r[a, b]$（$r \ge 0$），则
>
>     $$
>     E_n(f) \le C\,\frac{1}{n^r}\,\omega_{f^{(r)}}\!\left(\frac{1}{n}\right).
>     $$

除了多项式空间 $\mathcal{P}_n$，函数逼近还常用有理函数类 $\mathcal{R}_n = \left\{\frac{p}{q} : p, q \in \mathcal{P}_n\right\}$（例如求解分数阶方程 $(-\Delta)^{1/2}u = f$ 时用有理函数逼近 $\sqrt{x} \approx p_n/q_n$）以及深度神经网络类 $\mathrm{DNN}_{N, L}$。对 $[0, 1]^d$ 上的 Lipschitz 函数，深度网络的逼近误差 $E_{N, L}(f) = \inf_{g \in \mathrm{DNN}_{N, L}} \|f - g\|_\infty$ 可达到 $C N^{-2/d} L^{-2/d} \log^{\cdots}(NL)$ 的量级。

---

## 参考资料

1. 课堂手写笔记：`Nov-12-2026.pdf`（本讲全部内容取自课堂板书，包括最佳一致逼近唯一性证明、Bernstein 一致收敛证明与保形性质、DNN 万能逼近性质、连续模七条性质、Bernstein 定量速率证明及 Jackson 定理；修正了第 5 页 Bernstein 收敛证明末尾漏写的 $\delta^2$ 平方指数）。
2. 课程讲义：Qinghai Zhang, *Notes on Numerical Analysis and Numerical Methods for Differential Equations* (Spring 2026)（用于核对术语译名与逼近定理表述）。
