---
title: 数值分析
tags:
  - 数值分析
  - 数学
---

# 数值分析

> 课程笔记整理自课堂手写板书，并参照课程讲义 *Notes on Numerical Analysis and Numerical Methods for Differential Equations*（Qinghai Zhang）的章节结构进行归类与合并（讲义第 3、10、11 及 13–15 章未在课堂讲授）。

## 章节目录

- [第 1 章：计算机算术与舍入误差](01-computer-arithmetic.md)
- [第 2 章：稳定性与条件数](02-stability-and-condition-number.md)
- [第 3 章：非线性方程求根](03-nonlinear-equations.md)
- [第 4 章：一致逼近](04-uniform-approximation.md)
- [第 5 章：多项式插值](05-polynomial-interpolation.md)
- [第 6 章：一元多项式样条](06-polynomial-splines.md)
- [第 7 章：最小二乘逼近](07-least-squares-approximation.md)
- [第 8 章：数值积分](08-numerical-integration.md)
- [第 9 章：常微分方程初值问题](09-ode-ivp.md)

## 与课程讲义的对应关系

| 笔记章节 | 对应讲义章节 | 主要内容 |
| --- | --- | --- |
| 第 1 章 | Ch. 1 Computer Arithmetic | 浮点数系统、IEEE-754、舍入误差传播与灾难性抵消 |
| 第 2 章 | Ch. 2 Stability and Conditioning | 前向/后向误差、条件数、多项式求根与线性方程组扰动界 |
| 第 3 章 | Ch. 4 Solving Nonlinear Equations | 二分法、Newton 法、割线法超线性收敛、不动点迭代与高维 Newton 法 |
| 第 4 章 | Ch. 5 Uniform Approximation | 最佳逼近存在唯一性、Chebyshev 交错定理、Bernstein/Weierstrass、Jackson 定理与 Chebyshev 极小化性质 |
| 第 5 章 | Ch. 6 Polynomial Interpolation | 插值存在唯一性与余项、Lagrange 与 Newton 差商插值、有限差分与分段三次 Hermite 插值 |
| 第 6 章 | Ch. 7 Univariate Polynomial Splines | 样条空间、三次样条弯矩方程、边界条件与自然三次样条四阶误差证明 |
| 第 7 章 | Ch. 8 Least-squares Approximation | $L^2$ 最佳平方逼近、Legendre/Chebyshev 正交多项式、Gram-Schmidt、Bessel/Parseval、离散最小二乘与薄 QR 分解 |
| 第 8 章 | Ch. 9 Numerical Integration | 复合梯形公式、插值型求积、Simpson 与 Newton-Cotes 公式、Gauss-Legendre 求积与 Golub-Welsch 算法 |
| 第 9 章 | Ch. 12 Initial Value Problems for ODEs | 一阶常微分方程初值问题、显式 Euler 法一阶收敛证明、局部截断误差与隐式方法简介 |
