---
title: "随机算法"
up: class12.md
tags:
  - ADS
  - 随机算法
  - 算法分析
---

# 第十三讲：随机算法（Randomized Algorithms）

> 前面分析快速排序平均复杂度时，我们假设所有输入排列等可能出现。现实中的数据往往带有规律甚至恶意构造，这时“平均情况”保证不了任何东西。随机算法把随机性搬进算法内部：不管输入长什么样，算法自己在执行过程中抛硬币做决定，让最坏输入也只能拿到跟平均一样好的期望表现。这一讲通过雇佣问题、在线雇佣和随机快速排序，展示指示器随机变量和中心分割元这两套常用的概率分析工具。

---

## 随机化的动机与分类（What & Why to Randomize）

### 平均情况分析与随机算法

讨论随机性时，先分清随机到底来自输入还是来自算法：

| 类别 | 随机来源 | 结论的适用范围 |
|------|----------|----------------|
| 平均情况分析（average-case analysis） | 输入按某种分布随机生成，算法本身确定 | 依赖输入分布假设，遇到对抗输入会退化 |
| 随机算法（randomized algorithm） | 算法运行中自行做随机决策，输入可任意固定 | 对所有输入（包括最坏输入）都成立 |

引入随机化通常有四类回报：

1. **高效且高概率正确**：运行时间严格受控，但允许以极小概率出错（常称蒙特卡洛型，Monte Carlo）。
2. **永远正确且期望高效**：输出一定正确，运行时间是随机变量，但期望很快（常称拉斯维加斯型，Las Vegas），本章的随机快速排序就属此类。
3. **实现更简单**：常常可以用几行随机选择省掉复杂的确定性平衡逻辑。
4. **打破对称性（symmetry-breaking）**：在分布式系统里，多个完全相同的进程可以靠各自掷骰子错开冲突。

### 概率符号速查

后面证明反复用到三个基本记号与一条核心性质：

- $\Pr[A]$：事件 $A$ 发生的概率；$\Pr[\overline{A}] = 1 - \Pr[A]$ 为其补事件的概率。
- $\mathbb{E}[X]$：随机变量 $X$ 的数学期望。
- **指示器随机变量（indicator random variable）**：对事件 $A$，定义 $I\{A\} = 1$（若 $A$ 发生）或 $0$（若 $A$ 不发生），显然 $\mathbb{E}[I\{A\}] = \Pr[A]$。
- **期望线性性**：$\mathbb{E}\!\left[\sum_{i=1}^n X_i\right] = \sum_{i=1}^n \mathbb{E}[X_i]$。这条性质不要求各 $X_i$ 相互独立，因此能把复杂的整体计数拆成单个局部事件的概率之和。

---

## 雇佣问题（The Hiring Problem）

### 问题与朴素做法

公司通过猎头招聘一名办公室助理，共安排 $N$ 天，每天面试一位候选人。设面试一人的代价为 $C_i$，雇佣一人的代价为 $C_h$，且 $C_i \ll C_h$。只要面试到比当前助理更优秀的候选人，就解雇旧助理、雇佣新候选人。

如果总共雇佣了 $M$ 人，总代价（用费用代替运行时间来衡量）为

$$
O(N C_i + M C_h).
$$

```c
int Hiring(EventType C[], int N)
{   /* 候选人 0 是能力最低的哨兵 */
    int Best = 0;
    int BestQ = quality(0);
    for (int i = 1; i <= N; i++) {
        int Qi = interview(i);   /* 代价 C_i */
        if (Qi > BestQ) {
            BestQ = Qi;
            Best = i;
            hire(i);             /* 代价 C_h */
        }
    }
    return Best;
}
```

最坏情况下，候选人恰好按能力从低到高依次到达，每天都会换人，共雇佣 $N$ 次，总代价高达 $O(N C_h)$。

### 随机顺序下的期望雇佣次数

假设候选人以均匀随机顺序到达。设随机变量 $X$ 为总雇佣次数，引入指示器随机变量

$$
X_i = \begin{cases}
1, & \text{第 } i \text{ 位候选人被雇佣}, \\
0, & \text{第 } i \text{ 位候选人未被雇佣}.
\end{cases}
$$

第 $i$ 位候选人被雇佣，当且仅当他在前 $i$ 位候选人里能力最强。因为到达顺序均匀随机，前 $i$ 人中任何一位排在第一的概率都相等，故

$$
\mathbb{E}[X_i] = \Pr[X_i = 1] = \frac{1}{i}.
$$

由期望线性性，总雇佣次数的期望为调和级数：

$$
\mathbb{E}[X] = \mathbb{E}\!\left[\sum_{i=1}^N X_i\right] = \sum_{i=1}^N \frac{1}{i} = H_N = \ln N + O(1).
$$

于是期望总代价从 $O(N C_h)$ 降到 $O(N C_i + C_h \ln N)$。

### 随机化雇佣与随机排列算法

现实中候选人未必按随机顺序上门。把算法改成随机算法，只需要在开始面试前先把候选人名单随机打乱（`randomly permute the list of candidates`），再跑同样的循环。这样不管猎头按什么顺序送人，期望雇佣次数都稳定在 $\ln N + O(1)$，代价只是多出一次生成随机排列的时间。

课件给出的随机排列算法是**按随机优先级排序（`PermuteBySorting`）**：

```c
void PermuteBySorting(ElemType A[], int N)
{
    for (int i = 1; i <= N; i++)
        A[i].P = 1 + rand() % (N * N * N);
        /* 在 1..N^3 中取随机数，使所有优先级互异的概率很高 */
    Sort(A, N);   /* 以 P 作为排序键 */
}
```

把优先级范围设到 $1 \dots N^3$ 是为了大幅降低碰撞：由并集界，任意两元素撞到同一优先级的概率至多为 $\binom{N}{2} \cdot \frac{1}{N^3} < \frac{1}{2N}$，所有优先级互异的概率至少为 $1 - \frac{1}{N}$。

> [!IMPORTANT]
> **命题：`PermuteBySorting` 生成均匀随机排列**
>
> 假设所有随机优先级 $P[1], \dots, P[N]$ 互不相同，则 `PermuteBySorting` 产生 $A$ 的每一种排列的概率均为 $\frac{1}{N!}$。

*证明*：任取一个目标排列 $\pi = \langle x_1, x_2, \dots, x_N \rangle$，记事件 $E_i$ 为“元素 $x_i$ 分到了所有元素中第 $i$ 小的优先级”。因为优先级在值域上独立均匀抽取且互异，所有 $N!$ 种相对大小顺序等可能出现：在 $E_1 \cap \dots \cap E_{i-1}$ 发生的条件下，剩余 $N - i + 1$ 个元素的优先级对称，$x_i$ 成为其中最小者的条件概率为 $\frac{1}{N - i + 1}$。由乘法公式：

$$
\Pr[E_1 \cap E_2 \cap \dots \cap E_N]
= \frac{1}{N} \cdot \frac{1}{N-1} \cdots \frac{1}{2} \cdot \frac{1}{1}
= \frac{1}{N!}.
$$

`PermuteBySorting` 排序需要 $O(N \log N)$ 时间。工程中更常用原地洗牌（Fisher–Yates / `Randomize-In-Place`），第 $i$ 步在 $[i, N]$ 中等概率选下标 $j$ 并交换 $A[i]$ 与 $A[j]$，只需 $O(N)$ 时间就能得到严格均匀的随机排列。

---

## 在线雇佣问题（Online Hiring Problem）

现在把规则改严：全程**只允许雇佣一次**，且面试完一个人必须当场决定要不要他，错过的人不能回头再招。这个经典模型也叫**秘书问题（secretary problem）**。

### 阈值策略

选定一个观察期长度 $k$（$1 \le k < N$）：先面试前 $k$ 位候选人，一个都不雇佣，只记下其中的最高水平 `BestQ`；从第 $k+1$ 位开始，只要遇到第一个能力超过 `BestQ` 的人就立刻雇佣并结束；若前面一直没人超过，最后只能雇佣第 $N$ 位。

```c
int OnlineHiring(EventType C[], int N, int k)
{
    int Best = N;
    int BestQ = -INF;
    for (int i = 1; i <= k; i++) {
        int Qi = interview(i);
        if (Qi > BestQ) BestQ = Qi;
    }
    for (int i = k + 1; i <= N; i++) {
        int Qi = interview(i);
        if (Qi > BestQ) {
            Best = i;
            break;
        }
    }
    return Best;
}
```

### 成功概率与最优 $k$（Discussion 18 & 19）

设事件 $S$ 表示“最终雇到了全场最佳候选人”，事件 $S_i$ 表示“全场最佳在第 $i$ 位且算法恰好雇佣了第 $i$ 位”。各个 $S_i$ 两两互斥，且前 $k$ 人永不被雇佣，因此

$$
\Pr[S] = \sum_{i=k+1}^{N} \Pr[S_i].
$$

要让 $S_i$ 发生，必须同时满足两件事：

- $A_i$：全场最佳候选人恰好排在第 $i$ 位，概率 $\Pr[A_i] = \frac{1}{N}$；
- $B_i$：第 $k+1$ 到第 $i-1$ 位无人被雇佣。这等价于“前 $i-1$ 位候选人里的最佳者落在前 $k$ 位中”，因此 $\Pr[B_i] = \frac{k}{i-1}$。

事件 $B_i$ 只取决于前 $i-1$ 位的相对排名，与第 $i$ 位是不是全场最佳相互独立。于是

$$
\Pr[S_i] = \Pr[A_i]\Pr[B_i] = \frac{1}{N} \cdot \frac{k}{i-1},
$$

求和得

$$
\Pr[S] = \sum_{i=k+1}^{N} \frac{k}{N(i-1)} = \frac{k}{N} \sum_{i=k}^{N-1} \frac{1}{i}.
$$

> [!NOTE]
> **Discussion 18：用积分放缩 $\Pr[S]$ 的上下界**
>
> 因为 $g(x) = \frac{1}{x}$ 在 $(0, +\infty)$ 上单调递减，对任意整数 $i \ge 2$ 都有 $\int_{i}^{i+1} \frac{1}{x}\,dx \le \frac{1}{i} \le \int_{i-1}^{i} \frac{1}{x}\,dx$。对 $i = k, \dots, N-1$ 求和得到
>
> $$
> \int_{k}^{N} \frac{1}{x}\,dx \le \sum_{i=k}^{N-1} \frac{1}{i} \le \int_{k-1}^{N-1} \frac{1}{x}\,dx,
> $$
>
> 乘以 $\frac{k}{N}$ 即证（$k \ge 2$）：
>
> $$
> \frac{k}{N} \ln \frac{N}{k} \le \Pr[S] \le \frac{k}{N} \ln \frac{N-1}{k-1}.
> $$

> [!NOTE]
> **Discussion 19：最大化下界与最优观察期 $k$**
>
> 令 $f(k) = \frac{k}{N} \ln \frac{N}{k} = \frac{k}{N}(\ln N - \ln k)$，对 $k$ 求导并令导数为 0：
>
> $$
> f'(k) = \frac{1}{N}(\ln N - \ln k - 1) = 0
> \quad\Longrightarrow\quad
> \ln k = \ln N - 1
> \quad\Longrightarrow\quad
> k = \frac{N}{e}.
> $$
>
> 此时 $f''(k) = -\frac{1}{Nk} < 0$，确为极大值。代回得 $\Pr[S] \ge \frac{1}{e} \approx 0.368$。

<div style="padding-bottom:0.5rem;">
  <img src="figures/online-hiring-curve.svg"
       alt="左图展示在线雇佣事件 Si 的成功条件，右图展示成功概率下界 (k/N) ln(N/k) 在 k/N = 1/e 处取最大值 1/e"
       style="display:block; width:100%; height:auto;">
</div>

点击图片可放大查看。左边把候选人序列分成观察期、跳过区、最佳者位置和已结束区四段；右边画出概率下界随 $k/N$ 的变化曲线，$k$ 太小会过早定下平庸人选，$k$ 太大又容易把最佳者放过在观察期里，折中点正好在 $k \approx N/e$。

---

## 随机快速排序（Randomized Quicksort）

### 从确定性快排到中心分割元

确定性快速排序在最坏输入下退化为 $\Theta(N^2)$，只有在假设所有输入排列等可能时才有 $\Theta(N \log N)$ 的平均时间。把选择主元（pivot / splitter）改成**在当前集合 $S$ 中均匀随机选取**，就能摆脱输入分布假设。

为了把期望时间证明写得足够干净，课件和参考资料（Kleinberg & Tardos 第 13.5 节）引入了**中心分割元（central splitter）**的概念：

> [!IMPORTANT]
> **定义：中心分割元与修改版快排（Modified Quicksort）**
>
> 1. 对集合 $S$，若主元 $a_i \in S$ 把其余元素划分为 $S^- = \{x \in S : x < a_i\}$ 与 $S^+ = \{x \in S : x > a_i\}$，且满足 $|S^-| \ge |S|/4$ 与 $|S^+| \ge |S|/4$（等价于两边规模都不超过 $\frac{3}{4}|S|$），称 $a_i$ 为**中心分割元**。
> 2. **修改版快排（Modified Quicksort）**在每次递归前循环随机抽取主元并划分；只有抽到中心分割元才对 $S^-$ 和 $S^+$ 递归，否则丢弃这次划分重新抽取。

```text
Modified_Quicksort(S):
    if |S| <= 3:
        Sort S directly and return
    while no central splitter has been found:
        Choose a splitter a_i in S uniformly at random
        Partition S into S- (< a_i) and S+ (> a_i)
        if |S-| >= |S|/4 and |S+| >= |S|/4:
            a_i is a central splitter
    Recursively call Modified_Quicksort(S-) and Modified_Quicksort(S+)
    Output S-, then a_i, then S+
```

原版随机快排不会丢弃非中心主元，而是直接递归利用已经做完的划分，直观上期望运行时间不会比修改版更差（严格证明同样得出 $O(N \log N)$）。

### 期望时间 $O(N \log N)$ 的证明

证明分三步，核心是把递归树按子问题规模分桶（Type $j$），避开直接解随机递推式。

**第一步：单个子问题的期望划分开销。**把 $S$ 按值排好序，去掉最小的 $|S|/4$ 个和最大的 $|S|/4$ 个，中间恰好有 $|S|/2$ 个元素是中心分割元。因此一次随机抽取命中中心分割元的概率至少为 $\frac{1}{2}$。在独立重复试验中，命中概率为 $p$ 时首次成功的期望尝试次数为 $\frac{1}{p}$，所以找到中心分割元的期望循环次数至多为 2。每次划分耗时 $O(|S|)$，故不含递归调用时，单个子问题 $S$ 的期望工作量为 $O(|S|)$。

**第二步：按规模定义 Type $j$ 并界定个数。**称一个子问题 $S$ 属于 **Type $j$**（$j = 0, 1, 2, \dots$），当且仅当其规模满足

$$
N\left(\frac{3}{4}\right)^{j+1} < |S| \le N\left(\frac{3}{4}\right)^j.
$$

因为每次划分都使用中心分割元，一个 Type $j$ 子问题拆出的两个子问题规模都至多为 $\frac{3}{4}|S| \le N\left(\frac{3}{4}\right)^{j+1}$，它们必然落入编号严格大于 $j$ 的类型中，不会再留在 Type $j$。由此得出一个关键事实：**所有 Type $j$ 子问题对应的元素集合两两不相交**。既然每个 Type $j$ 子问题至少包含 $N\left(\frac{3}{4}\right)^{j+1}$ 个元素，而总元素数只有 $N$，Type $j$ 子问题的个数至多为

$$
\frac{N}{N(3/4)^{j+1}} = \left(\frac{4}{3}\right)^{j+1}.
$$

**第三步：汇总所有类型。**对固定的 $j$，每个 Type $j$ 子问题的期望工作量为 $O\!\left(N\left(\frac{3}{4}\right)^j\right)$，个数不超过 $\left(\frac{4}{3}\right)^{j+1}$。由期望线性性，所有 Type $j$ 子问题的期望工作量总和为

$$
\left(\frac{4}{3}\right)^{j+1} \cdot O\!\left(N\left(\frac{3}{4}\right)^j\right) = O(N).
$$

因为当 $N\left(\frac{3}{4}\right)^j < 1$ 时子问题已经缩减到底，不同类型总数不超过 $\log_{4/3} N = O(\log N)$。将所有类型相加，修改版随机快排的总期望运行时间为 $O(N \log N)$。

<div style="padding-bottom:0.5rem;">
  <img src="figures/central-splitter-types.svg"
       alt="左图展示排序后位于中间 N/2 区间的中心分割元，右图展示按规模分层的 Type j 子问题互不相交"
       style="display:block; width:100%; height:auto;">
</div>

点击图片可放大查看。左图说明为什么随机主元有一半概率命中中心分割元；右图展示按规模分型后，同一 Type $j$ 内的子问题彼此不重叠，把所有类型每层的 $O(N)$ 期望开销加起来就是 $O(N \log N)$。

> [!TIP]
> **延伸：同套分析用于随机选择（`Select(n, k)`）**
>
> 参考资料开头给出了找第 $k$ 小元素的随机分治算法：每步同样随机选主元，但只向包含第 $k$ 小元素的那一侧递归。令阶段 $j$ 为集合规模落在 $(n(3/4)^{j+1}, n(3/4)^j]$ 的时期，每阶段期望最多 2 次迭代就遇到中心分割元并进入下一阶段，于是总期望时间收敛为等比级数：
>
> $$
> \mathbb{E}[X] \le \sum_{j \ge 0} 2cn\left(\frac{3}{4}\right)^j = 8cn = O(n).
> $$

---

## 课程项目预告

本讲末尾再次提示了 Research Project 7（Skip Lists），并引出 Research Project 8（**MapReduce**）：介绍 MapReduce 并行分布式编程框架（由 `Map()` 与 `Reduce()` 两个过程组成），并实现一个统计文档集合词频的 MapReduce 程序。下一讲将正式进入并行算法。

---

## 参考资料

1. 课程材料：第十三讲 Randomized Algorithms 课件，平均分析与随机算法区分、雇佣问题、随机排列、在线雇佣（Discussion 18/19）和随机快速排序主线均取自该课件。
2. 课程补充阅读：`Randomized quicksort(1).pdf`（节选自 Jon Kleinberg, Éva Tardos, *Algorithm Design*, Ch.13 的 13.5 节, p.731–734），提供 `Select(n, k)`、修改版快排伪代码与 Type $j$ 完整证明。
3. T. H. Cormen, C. E. Leiserson, R. L. Rivest, C. Stein, *Introduction to Algorithms* (3rd Edition): Ch.5（p.114–145，概率分析与随机算法）。
4. M. A. Weiss, *Data Structure and Algorithm Analysis in C* (2nd Edition), 陈越改编: Ch.10（p.399–401，随机化算法）。
