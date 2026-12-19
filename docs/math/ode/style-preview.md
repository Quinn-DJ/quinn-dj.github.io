---
title: "ODE 数学环境样式预览"
---

# ODE 数学环境样式预览

这页用于检查 Zensical 与 Typora 2.0 兼容的 GitHub Callout 数学环境渲染效果，涵盖四类映射（`IMPORTANT` / `NOTE` / `TIP` / `WARNING`），方便对比日间与夜间主题。

## 1. 一阶线性方程

> [!IMPORTANT]
> **Definition 2.1**
>
> 若 $p(x), q(x) \in C(I)$，则称
>
> $$
> y' = p(x)y + q(x)
> $$
>
> 为区间 $I$ 上的线性 ODE。

> [!IMPORTANT]
> **Theorem 2.1（通解形式）**
>
> 设 $p,q \in C(I)$，则线性方程
>
> $$
> y' = p(x)y + q(x)
> $$
>
> 在 $I$ 上的通解为
>
> $$
> y = e^{\int p(x)\,dx}
> \left(\int q(x)e^{-\int p(x)\,dx}\,dx + C\right),
> \qquad C \in \mathbb{R}.
> $$

> [!IMPORTANT]
> **Lemma 2.2**
>
> 若 $y_1$ 与 $y_2$ 都是齐次方程的解，则它们的任意线性组合仍是齐次方程的解。

*证明*：设 $y = c_1 y_1 + c_2 y_2$（$c_1, c_2 \in \mathbb{R}$），由求导的线性性有

$$
y' = c_1 y_1' + c_2 y_2' = c_1 p(x) y_1 + c_2 p(x) y_2 = p(x)(c_1 y_1 + c_2 y_2) = p(x) y,
$$

故 $y$ 仍是齐次方程的解。

> [!NOTE]
> **Example 2.1（Logistic 模型）**
>
> 考虑人口增长模型
>
> $$
> y'(t) = 0.005 - \frac{y(t)}{900}, \qquad y(0)=0.
> $$
>
> 先判断方程类型，再求它的解。

> [!NOTE]
> **Problem 2.2**
>
> 求方程
>
> $$
> y' = 2xy
> $$
>
> 满足初值条件 $y(0)=1$ 的解。

> [!NOTE]
> **Solution**
>
> 分离变量后得到
>
> $$
> \frac{dy}{y} = 2x\,dx,
> \qquad \ln|y| = x^2 + C.
> $$
>
> 由 $y(0)=1$ 得 $C=0$，因此
>
> $$
> y = e^{x^2}.
> $$

> [!TIP]
> **Remark 2.3**
>
> 通解中的任意常数需要在给定初值条件后确定。这里的初值条件同时决定存在区间。

> [!WARNING]
> **易错点：分离变量时的漏解**
>
> 两边同除以 $y$ 之前，必须先单独检查 $y \equiv 0$ 是否满足原方程，否则会漏掉常数解。

## 2. 无编号定理

> [!IMPORTANT]
> **Theorem（Arzelà-Ascoli）**
>
> 若函数列一致有界且等度连续，则存在一致收敛的子列。

## 3. 行内结构

> [!IMPORTANT]
> **Definition 3.1**
>
> 对于集合 $G \subset \mathbb{R}^2$，如果函数 $f:G\to\mathbb{R}$ 满足局部 Lipschitz 条件，那么：
>
> - 方程在每一点附近都有唯一解；
> - 解可以延拓到最大存在区间；
> - 延拓后的解在边界附近可能出现有限时间爆破。
