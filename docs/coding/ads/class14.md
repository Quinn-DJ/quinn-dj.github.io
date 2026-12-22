---
title: "并行算法"
up: class13.md
tags:
  - ADS
  - 并行算法
  - 算法分析
---

# 第十四讲：并行算法（Parallel Algorithms）

> 串行算法只关心总操作次数，因为所有操作都在同一个处理器上排队执行。一旦引入多个处理器，算法分析就需要同时盯着两个指标：总共要做多少工作（Work），以及最短多少轮能算完（Depth / Time）。这一讲先建立 PRAM 和 Work-Depth 这两套抽象模型，再用求和、前缀和、并行归并和求最大值四个问题，串起平衡二叉树、划分范式、双对数规约和随机采样这几种并行设计套路。

---

## 并行计算模型：PRAM 与 Work-Depth

### 机器并行与算法并行

硬件层面的并行（machine parallelism）有多种形态，常见的包括多处理器并行（processor parallelism）、指令流水线（pipelining）以及超长指令字（Very-Long Instruction Word, VLIW）。但编译器很难从一段写死的串行 C 代码里自动榨出足够的并发度，因此算法设计者需要在算法层面显式表达并行性。描述并行算法最常用的两套程序员模型是 **PRAM** 和 **Work-Depth（WD）**。

### PRAM 模型与冲突解决规则

**并行随机存取机（Parallel Random Access Machine, PRAM）**假设有 $p$ 个同步处理器 $P_1, P_2, \dots, P_p$，它们共享同一块全局内存，且每个处理器在单位时间内都可以完成一次共享内存读、写或本地计算。伪代码里用 `pardo` 表示并发循环：

```text
for P_i, 1 <= i <= n pardo
    A(i) := B(i)
```

多个处理器在同一拍访问同一块共享内存地址时，需要规定冲突处理方式，由此分出三类 PRAM：

| 模型 | 并发读 | 并发写 | 并发写冲突解决规则 |
|------|--------|--------|--------------------|
| EREW | 禁止 | 禁止 | 不允许同时读写同一地址 |
| CREW | 允许 | 禁止 | 允许多个处理器同时读同一地址，写仍互斥 |
| CRCW | 允许 | 允许 | Arbitrary（任意一个成功）、Priority（编号最小者成功）、Common（仅当所有写入值相同时允许） |

### 求和问题：从 PRAM 到 Work-Depth

给定数组 $A(1), A(2), \dots, A(n)$（设 $n = 2^k$），求总和 $A(1) + \dots + A(n)$。串行需要 $O(n)$ 时间；并行可以把相邻两项配对相加，沿着一棵平衡二叉树自底向上规约：

$$
B(0, i) = A(i), \qquad B(h, i) = B(h-1, 2i-1) + B(h-1, 2i).
$$

在 PRAM 模型里，必须把每一步精确指派到每个处理器上，闲着的处理器还要显式写 `stay idle`：

```text
for P_i, 1 <= i <= n pardo
    B(0, i) := A(i)
    for h = 1 to log n do
        if i <= n / 2^h
            B(h, i) := B(h-1, 2i-1) + B(h-1, 2i)
        else
            stay idle
    for i = 1: output B(log n, 1); for i > 1: stay idle
```

这种写法有两个毛病：一是看不出换不同数量的处理器时怎么运行；二是把“哪些操作可以同时做”和“具体派给哪号处理器”搅在一起，引入了不必要的调度细节。

**Work-Depth（WD）描述**把调度细节抽离出去，只写每一轮可以并发执行哪些操作：

```text
for P_i, 1 <= i <= n pardo
    B(0, i) := A(i)
for h = 1 to log n
    for P_i, 1 <= i <= n / 2^h pardo
        B(h, i) := B(h-1, 2i-1) + B(h-1, 2i)
for i = 1 pardo
    output B(log n, 1)
```

在 WD 模型里，算法性能由两个量刻画：

- **工作量（work load）$W(n)$**：算法执行的总操作次数；
- **时间 / 深度（running time / depth）$T(n)$**：并行执行的轮数（最坏时间）。

对上面的求和算法，第 1 步做 $n$ 次赋值，中间 $\log n$ 轮分别做 $n/2, n/4, \dots, 1$ 次加法，最后输出 1 次，因此

$$
T(n) = \log n + 2 = O(\log n), \qquad W(n) = n + \sum_{h=1}^{\log n} \frac{n}{2^h} + 1 = 2n = O(n).
$$

### 性能度量与 WD 充分性定理

在渐近意义下，下面四种对同一并行算法的描述完全等价：

1. WD 模型下需要 $W(n)$ 工作量和 $T(n)$ 时间；
2. PRAM 上用 $P(n) = W(n)/T(n)$ 个处理器，耗时 $T(n)$；
3. PRAM 上用任意 $p \le W(n)/T(n)$ 个处理器，耗时 $W(n)/p$；
4. PRAM 上用任意 $p$ 个处理器，耗时 $W(n)/p + T(n)$。

> [!IMPORTANT]
> **定理：WD 充分性定理（WD-presentation Sufficiency Theorem / Brent 定理）**
>
> 任意一个工作量为 $W(n)$、深度为 $T(n)$ 的 WD 算法，都可以用任意 $P(n)$ 个处理器在
>
> $$
> O\!\left(\frac{W(n)}{P(n)} + T(n)\right)
> $$
>
> 时间内实现，且保持与 WD 描述相同的并发写规则。

这条定理让我们可以放心地在 WD 模型里设计算法：只要做到 $W(n)$ 与最优串行算法同阶（即**工作最优，work-optimal**），同时 $T(n)$ 尽量小，实际落到任意核数的机器上都能自动拿到近乎线性的加速比。

---

## 平衡二叉树技术：前缀和（Prefix-Sums）

### 问题与双向扫描递推

**前缀和（prefix-sums）**问题的输入是 $A(1), \dots, A(n)$，要求同时输出全部 $n$ 个前缀和 $\sum_{k=1}^{i} A(k)$（$1 \le i \le n$）。

如果只自底向上建一棵求和树，我们只拿到每个完整子树的和 $B(h, i)$。要得到任意位置的前缀和，再增加一趟**自顶向下**的扫描：对树上每个节点 $(h, i)$，定义 $C(h, i)$ 为“以 $(h, i)$ 为根的子树中最右侧叶子 $(0, \alpha)$ 对应的前缀和”，也就是 $\sum_{k=1}^{\alpha} A(k)$。

观察节点 $(h, i)$ 在第 $h$ 层的位置，可以分三种情况由上层 $C(h+1, \cdot)$ 直接推出 $C(h, i)$：

- 若 $i = 1$：节点 $(h, 1)$ 在整棵树的最左边界，它左侧没有任何元素，因此 $C(h, 1) := B(h, 1)$。
- 若 $i$ 为偶数：节点 $(h, i)$ 是父节点 $(h+1, i/2)$ 的右孩子，两者的最右侧叶子完全相同，因此 $C(h, i) := C(h+1, i/2)$。
- 若 $i$ 为奇数且 $i \ge 3$：节点 $(h, i)$ 是左孩子，它左侧全部元素正好组成节点 $(h+1, (i-1)/2)$ 所覆盖的区间（即父节点的左兄弟），再加上自身子树和 $B(h, i)$ 即得

    $$
    C(h, i) := C\!\left(h+1, \frac{i-1}{2}\right) + B(h, i).
    $$

### 伪代码与样例追踪

```text
for P_i, 1 <= i <= n pardo
    B(0, i) := A(i)
for h = 1 to log n
    for i, 1 <= i <= n / 2^h pardo
        B(h, i) := B(h-1, 2i-1) + B(h-1, 2i)
for h = log n downto 0
    for i even, 1 <= i <= n / 2^h pardo
        C(h, i) := C(h+1, i/2)
    for i = 1 pardo
        C(h, 1) := B(h, 1)
    for i odd, 3 <= i <= n / 2^h pardo
        C(h, i) := C(h+1, (i-1)/2) + B(h, i)
for P_i, 1 <= i <= n pardo
    output C(0, i)
```

<div style="padding-bottom:0.5rem;">
  <img src="figures/parallel-prefix-sum.svg"
       alt="平衡二叉树并行前缀和示例：输入 [1, 1, 2, 3, 6, 2, 0, 1]，上行计算子树和 B，下行计算前缀和 C 得到 [1, 2, 4, 7, 13, 15, 15, 16]"
       style="display:block; width:100%; height:auto;">
</div>

点击图片可放大查看。以课件样本 $A = [1, 1, 2, 3, 6, 2, 0, 1]$ 为例，上行算出根 $B(3, 1) = 16$；下行时 $C(1, 3)$ 是奇数节点且 $i=3$，由 $C(2, 1) + B(1, 3) = 7 + 8 = 15$ 得出。最终底层 $C(0, 1\dots 8) = [1, 2, 4, 7, 13, 15, 15, 16]$。

上下两趟都只在平衡二叉树的每个节点上做常数次运算，总节点数为 $2n - 1$，树高 $\log n$，因此 $T(n) = O(\log n)$，$W(n) = O(n)$，在 EREW 模型下即可做到工作最优。

---

## 划分范式：并行归并（Merging via Partitioning）

### 划分范式与排名问题（Ranking）

**划分范式（partitioning paradigm）**把一个大问题分成两步：

1. **划分（partitioning）**：把输入切成 $p$ 个相互独立的小任务，使最大小任务的规模约为 $n/p$；
2. **实际计算（actual work）**：并发处理所有小任务，每个小任务内部可以直接用串行算法解决。

考虑**归并问题（merging）**：把两个非递减数组 $A(1\dots n)$ 和 $B(1\dots m)$ 合并为有序数组 $C(1\dots n+m)$。为方便分析，设所有元素互异、$n = m$，且 $\log n$ 与 $n/\log n$ 均为整数。

归并可以一步归约为**排名问题（ranking）**。定义元素 $B(j)$ 在 $A$ 中的排名 $\text{RANK}(j, A)$ 为 $A$ 中小于 $B(j)$ 的元素个数：

$$
\text{RANK}(j, A) = \begin{cases}
0, & B(j) < A(1), \\
i, & A(i) < B(j) < A(i+1),\quad 1 \le i < n, \\
n, & B(j) > A(n).
\end{cases}
$$

同理定义 $\text{RANK}(i, B)$。只要拿到所有元素的排名，每个元素在结果数组 $C$ 里的最终下标就已经确定了：

```text
for P_i, 1 <= i <= n pardo
    C(i + RANK(i, B)) := A(i)
for P_i, 1 <= i <= n pardo
    C(i + RANK(i, A)) := B(i)
```

这一步耗时 $T = O(1)$，工作量 $W = O(n + m)$。以课件样本 $A = [11, 12, 15, 17]$、$B = [13, 14, 16, 18]$ 为例：

| 下标 $i$ | $A(i)$ | $\text{RANK}(i, B)$ | $A(i)$ 写入 $C$ 的位置 | $B(i)$ | $\text{RANK}(i, A)$ | $B(i)$ 写入 $C$ 的位置 |
|----------|--------|---------------------|------------------------|--------|---------------------|------------------------|
| 1 | 11 | 0 | 1 | 13 | 2 | 3 |
| 2 | 12 | 0 | 2 | 14 | 2 | 4 |
| 3 | 15 | 2 | 5 | 16 | 3 | 6 |
| 4 | 17 | 3 | 7 | 18 | 4 | 8 |

### 两种朴素排名与两阶段并行排名

求排名先看两种极端做法：

- **全员并行二分查找**：对每个 $A(i)$ 在 $B$ 中二分，对每个 $B(i)$ 在 $A$ 中二分。时间 $T(n) = O(\log n)$ 很快，但工作量膨胀到 $W(n) = O(n \log n)$，不是工作最优。
- **串行双指针排名**：设哨兵 $A(n+1) = B(m+1) = +\infty$，用双指针扫一遍即可求出全部排名。工作量 $W(n) = O(n)$ 最优，但时间退化回 $T(n) = O(n)$。

两阶段**并行排名（Parallel Ranking）**把两者结合起来，取 $p = n / \log n$：

1. **Stage 1（划分）**：在 $A$ 和 $B$ 中每隔 $\log n$ 个位置选一个代表元素（共 $2p$ 个）：

    $$
    A_{\text{Select}}(i) = A(1 + (i-1)\log n), \qquad B_{\text{Select}}(i) = B(1 + (i-1)\log n), \qquad 1 \le i \le p.
    $$

    只对这 $2p$ 个代表元素并行做二分查找，求出它们在对方数组中的 `RANK`。这一阶段时间 $T = O(\log n)$，工作量 $W = O(p \log n) = O(n)$。
2. **Stage 2（实际排名）**：这 $2p$ 个代表元素连同它们在对方数组里的排名位置，把整个 $A$ 和 $B$ 切成至多 $2p$ 对互不重叠的小子数组；每对小子数组来自 $A$ 和 $B$ 的元素个数都不超过 $\log n$（总长 $O(\log n)$）。对每对小子数组并行调用**串行双指针排名**，耗时 $T = O(\log n)$，总工作量等于所有小子数组长度之和，即 $W = O(n)$。

合起来，并行归并在 CREW 模型下同时达到 $T(n) = O(\log n)$ 和 $W(n) = O(n)$，既快又工作最优。

---

## 并行求最大值（Maximum Finding）

给定数组 $A(1\dots n)$，求最大元素。把求和里的 `+` 换成 `max` 可以立刻得到 $T(n) = O(\log n)$、$W(n) = O(n)$ 的 EREW 算法。如果允许使用 CRCW，还能把时间一路压到 $O(\log\log n)$ 甚至高概率 $O(1)$。

### 常数时间两两比较（All-Pairs Comparison）

如果不惜用 $O(n^2)$ 工作量，可以把所有 $n^2$ 对元素同时比较一遍：谁输过一次就把标记 $B(i)$ 置为 1，最后唯一保持 $B(i) = 0$ 的就是最大值。

```text
for P_i, 1 <= i <= n pardo
    B(i) := 0
for i and j, 1 <= i, j <= n pardo
    if (A(i) < A(j)) || (A(i) == A(j) && i < j)
        B(i) := 1
    else
        B(j) := 1
for P_i, 1 <= i <= n pardo
    if B(i) == 0
        output A(i) as the maximum
```

> [!NOTE]
> **Discussion 21：如何解决写冲突？**
>
> 第二个并发循环里，如果 $A(i)$ 同时小于多个其他元素，多个处理器会在同一拍往同一个地址 $B(i)$ 写入。注意到所有写入该地址的处理器**写入的都是同一个值 `1`**，因此只需采用 **Common CRCW** 约定即可合法解决冲突（Arbitrary 和 Priority CRCW 自然也兼容）。

这一步需要 $T(n) = O(1)$ 时间、$W(n) = O(n^2)$ 工作量。它是后面两种更快算法的底层积木。

### 双对数范式（Doubly-Logarithmic Paradigm）

怎样在保持超快时间的同时把 $O(n^2)$ 工作量压回 $O(n)$？分两步走。

**第一步：按 $\sqrt{n}$ 递归分块（$T = O(\log\log n), W = O(n\log\log n)$）。**设 $n = 2^{2^h}$（即 $h = \log\log n$）。把数组 $A$ 分成 $\sqrt{n}$ 块，每块大小 $\sqrt{n}$；递归并发求出每块的最大值，然后对这 $\sqrt{n}$ 个块最大值调用上面的常数时间两两比较算法。因为 $(\sqrt{n})^2 = n$，合并这一层只需 $O(1)$ 时间和 $O(n)$ 工作量。递推式为

$$
T(n) \le T(\sqrt{n}) + c_1, \qquad W(n) \le \sqrt{n}\,W(\sqrt{n}) + c_2 n.
$$

每次开方使指数 $2^h$ 变为 $2^{h-1}$，共递归 $h = \log\log n$ 层，每层总工作量均为 $O(n)$，因此

$$
T(n) = O(\log\log n), \qquad W(n) = O(n \log\log n).
$$

**第二步：按 $h = \log\log n$ 预分块降工作量（$T = O(\log\log n), W = O(n)$）。**这种先用慢算法缩小规模、再接快算法的技巧称为**加速级联（accelerating cascades）**：

1. 把输入 $A$ 切成 $n / \log\log n$ 块，每块大小 $\log\log n$；每块内并行调用**串行**线性扫描求最大值。耗时 $T = O(\log\log n)$，工作量 $W = O(n)$。
2. 对得到的 $m = n / \log\log n$ 个块最大值调用第一步的双对数算法。时间 $T(m) = O(\log\log m) = O(\log\log n)$，工作量

    $$
    W(m) = O(m \log\log m) = O\!\left(\frac{n}{\log\log n} \log\log n\right) = O(n).
    $$

于是在 Common CRCW PRAM 上，确定性求最大值达到 $T(n) = O(\log\log n)$ 和 $W(n) = O(n)$。

### 随机采样（Random Sampling）

引入随机化并改用 **Arbitrary CRCW PRAM** 后，甚至可以把时间再压到高概率 $O(1)$、工作量仍为 $O(n)$。

算法分三步：

1. **随机采样**：开一个大小为 $n^{7/8}$ 的辅助数组 $B$，每个槽位独立均匀随机从 $A$ 中抽取一个元素。耗时 $T = O(1)$，工作量 $W = O(n^{7/8})$。
2. **三轮确定性求样本最大值 $M$**：对大小为 $n^{7/8}$ 的数组 $B$，只跑三轮固定步数的分块两两比较：
   - 第 1 轮：切成 $n^{3/4}$ 块、每块 $n^{1/8}$ 个元素，块内两两比较工作量 $(n^{1/8})^2 = n^{1/4}$，总工作量 $n^{3/4} \cdot n^{1/4} = n$，剩 $n^{3/4}$ 个候选；
   - 第 2 轮：切成 $n^{1/2}$ 块、每块 $n^{1/4}$ 个元素，块内两两比较工作量 $(n^{1/4})^2 = n^{1/2}$，总工作量 $n^{1/2} \cdot n^{1/2} = n$，剩 $n^{1/2}$ 个候选；
   - 第 3 轮：对剩余 $n^{1/2}$ 个候选直接两两比较，工作量 $(n^{1/2})^2 = n$，求出样本最大值 $M$。
   三轮总计 $T = O(1)$，$W = O(n)$。
3. **淘汰重投**：
   ```text
   while (there is an element in A larger than M) {
       for (each element in A larger than M)
           Throw it into a random place in a new B of size n^(7/8);
       Compute a new M in B by Step 2;
   }
   ```

<div style="padding-bottom:0.5rem;">
  <img src="figures/parallel-max-sampling.svg"
       alt="随机采样求最大值中 Step 2 的三轮确定性规约：从 n^(7/8) 经 n^(3/4)、n^(1/2) 到 1，每轮 O(1) 时间、O(n) 工作量"
       style="display:block; width:100%; height:auto;">
</div>

点击图片可放大查看。每轮块大小的平方乘以块数恰好等于 $n$，从而用常数轮就把 $n^{7/8}$ 个样本规约成一个最大值 $M$。

> [!IMPORTANT]
> **定理：随机采样求最大值的高概率复杂度**
>
> 上述算法总能正确找出 $n$ 个元素的最大值，且以极高概率在 $O(1)$ 时间和 $O(n)$ 工作量内结束；未能在此复杂度内完成的概率不超过 $O(1/n^c)$（$c > 0$ 为正常数）。

直观上，之所以几乎只需一轮 `while` 循环，有两层高概率保障：第一，从 $n$ 个数里随机抽 $n^{7/8}$ 个，全部错过前 $n^{1/4}$ 大元素的概率不超过 $(1 - n^{-3/4})^{n^{7/8}} \le e^{-n^{1/8}}$，因此 Step 2 后大于 $M$ 的元素极可能不超过 $n^{1/4}$ 个；第二，把至多 $n^{1/4}$ 个元素随机丢进 $n^{7/8}$ 个槽位，发生碰撞（被 Arbitrary CRCW 覆盖）的概率至多为 $O(n^{-3/8})$，几乎全部安全落入空位，一次 Step 2 就能直接筛出全局最大值。

### 求最大值算法对比

| 算法 | PRAM 模型 | 时间 $T(n)$ | 工作量 $W(n)$ | 特点 |
|------|-----------|-------------|---------------|------|
| 平衡二叉树规约 | EREW | $O(\log n)$ | $O(n)$ | 无需并发写，工作最优 |
| 两两比较 | Common CRCW | $O(1)$ | $O(n^2)$ | 最快但工作量过大 |
| $\sqrt{n}$ 递归分块 | Common CRCW | $O(\log\log n)$ | $O(n\log\log n)$ | 双对数时间基础版 |
| 加速级联双对数 | Common CRCW | $O(\log\log n)$ | $O(n)$ | 确定性、工作最优 |
| 随机采样 | Arbitrary CRCW | $O(1)$（高概率） | $O(n)$（高概率） | 常数时间且工作最优 |

---

## 参考资料

1. 课程材料：第十四讲 Parallel Algorithms 课件（含讲者备注），PRAM/WD 模型、冲突规则、求和、前缀和、并行归并、两两比较（Discussion 21）、双对数范式和随机采样均取自该课件。
2. 课程补充阅读：`Thinking in Parallel: Some Basic Data-Parallel Algorithms and Techniques`（Uzi Vishkin, University of Maryland class notes, 2010），重点对应第 2 章（PRAM 与 WD）、第 3 章（平衡二叉树与前缀和）、第 4.1 节（划分范式与归并）以及第 8 章（双对数树、加速级联与随机采样求最大值的完整证明）。
