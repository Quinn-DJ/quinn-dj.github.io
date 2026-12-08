---
title: "ODE 数学环境样式预览"
---

# ODE 数学环境样式预览

这页用于检查 Zensical 中定理、定义、例题和解答的真实渲染效果。内容只覆盖常见结构，方便对比日间与夜间主题。

## 1. 一阶线性方程

!!! definition math-env numbered "Definition 2.1"
    若 $p(x), q(x) \in C(I)$，则称

    $$
    y' = p(x)y + q(x)
    $$

    为区间 $I$ 上的线性 ODE。

!!! theorem math-env numbered "Theorem 2.1（通解形式）"
    设 $p,q \in C(I)$，则线性方程

    $$
    y' = p(x)y + q(x)
    $$

    在 $I$ 上的通解为

    $$
    y = e^{\int p(x)\,dx}
    \left(\int q(x)e^{-\int p(x)\,dx}\,dx + C\right),
    \qquad C \in \mathbb{R}.
    $$

!!! lemma math-env numbered "Lemma 2.2"
    若 $y_1$ 与 $y_2$ 都是齐次方程的解，则它们的任意线性组合仍是齐次方程的解。

!!! example math-env numbered "Example 2.1（Logistic 模型）"
    考虑人口增长模型

    $$
    y'(t) = 0.005 - \frac{y(t)}{900}, \qquad y(0)=0.
    $$

    先判断方程类型，再求它的解。

!!! problem math-env numbered "Problem 2.2"
    求方程

    $$
    y' = 2xy
    $$

    满足初值条件 $y(0)=1$ 的解。

!!! solution math-env numbered "Solution"
    分离变量后得到

    $$
    \frac{dy}{y} = 2x\,dx,
    \qquad \ln|y| = x^2 + C.
    $$

    由 $y(0)=1$ 得 $C=0$，因此

    $$
    y = e^{x^2}.
    $$

!!! remark math-env numbered "Remark 2.3"
    通解中的任意常数需要在给定初值条件后确定。这里的初值条件同时决定存在区间。

## 2. 无编号定理

!!! theorem math-env unnumbered "Theorem（Arzelà-Ascoli）"
    若函数列一致有界且等度连续，则存在一致收敛的子列。

## 3. 行内结构

!!! definition math-env numbered "Definition 3.1"
    对于集合 $G \subset \mathbb{R}^2$，如果函数 $f:G\to\mathbb{R}$ 满足局部 Lipschitz 条件，那么：

    - 方程在每一点附近都有唯一解；
    - 解可以延拓到最大存在区间；
    - 延拓后的解在边界附近可能出现有限时间爆破。
