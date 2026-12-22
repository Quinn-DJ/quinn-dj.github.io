---
title: "局部搜索"
up: class11.md
tags:
  - ADS
  - 图论
  - 算法分析
---

# 第十二讲：局部搜索（Local Search）

> 上一讲的近似算法大多一次性构造可行解。局部搜索换了一条路线：先随便找一个可行解，再在它附近反复做小改动，只要目标函数变好就走一步，直到周围找不到任何改进为止。难点在于三个问题：算法能不能在有限步内停下来、停下来的局部最优离全局最优有多远、以及怎样设计邻域才能既不卡在很差的坑里又不过度拖慢搜索。

---

## 局部搜索框架（Framework of Local Search）

### 邻域与局部最优

局部搜索（local search）在可行解集合 $FS$ 上定义一种小改动关系，把“搜遍整个解空间”换成“只在当前解的附近找更优解”。

> [!IMPORTANT]
> **定义：邻域关系与局部最优**
>
> 1. **邻域关系（neighbor relation）**：记 $S \sim S'$ 表示 $S'$ 可以由 $S$ 经过一次小改动得到。
> 2. **邻域（neighborhood）**：解 $S$ 的邻域为 $N(S) = \{S' \in FS : S \sim S'\}$。
> 3. **局部最优（local optimum）**：若对所有 $S' \in N(S)$ 都有 $\text{cost}(S') \ge \text{cost}(S)$（最大化问题则相反），则称 $S$ 为局部最优解。

整个搜索过程分两步：先取一个可行解 $S \in FS$，然后在 $N(S)$ 中寻找代价更低的解 $S'$；只要找到改进就令 $S \leftarrow S'$，找不到时停止并返回 $S$。

### 梯度下降（Gradient Descent）

最基本的局部搜索策略每次在邻域里选代价最低的邻居，类似于连续优化里沿着负梯度方向找碗底，因此课件把它称作**梯度下降（gradient descent）**。

```text
SolutionType Gradient_descent()
{
    Start from a feasible solution S in FS;
    MinCost = cost(S);
    while (1) {
        S' = Search(N(S));   /* 在 N(S) 中找最好的 S' */
        CurrentCost = cost(S');
        if (CurrentCost < MinCost) {
            MinCost = CurrentCost;
            S = S';
        }
        else break;
    }
    return S;
}
```

如果每一步都严格降低代价，且可行解集合 $FS$ 有限（或代价只取有限个离散值、有下界且每次至少下降一个固定正步长），算法就不会回到访问过的状态，必然在有限步内终止。不过“有限步终止”不等于“多项式时间终止”，后面 Hopfield 网络和最大割问题会专门处理步数上界的问题。

---

## 顶点覆盖与跳出局部最优（Vertex Cover & Escaping Local Optima）

### 顶点覆盖的局部搜索建模

**顶点覆盖（vertex cover）**问题有两个常见表述：

- 判定版本：给定无向图 $G=(V,E)$ 和整数 $K$，判断是否存在子集 $V' \subseteq V$ 满足 $|V'| \le K$ 且 $G$ 中每条边至少有一个端点在 $V'$ 中。
- 优化版本：给定无向图 $G=(V,E)$，求最小的顶点覆盖 $S \subseteq V$。

把它放进局部搜索框架：

| 要素 | 设定 |
|------|------|
| 可行解集合 $FS$ | $G$ 的所有顶点覆盖（显然全集 $V \in FS$） |
| 代价函数 $\text{cost}(S)$ | 顶点个数 $|S|$ |
| 邻域关系 $S \sim S'$ | 对 $S$ 增加或删除单个顶点得到 $S'$（每个 $S$ 至多有 $|V|$ 个邻居） |
| 梯度下降策略 | 从 $S = V$ 出发，每次尝试删去一个顶点；若删后仍是顶点覆盖就保留，直到删不掉任何点 |

### 梯度下降卡住的情形

只允许单点删除时，结果高度依赖删点顺序：

- **Case 0（无边图或单点情形）**：全图没有边时，任何点都可以安全删除，梯度下降一路删到 $S = \emptyset$，拿到全局最优解。
- **Case 1（星形图）**：中心点 $c$ 连向 $k$ 个叶子 $v_1, \dots, v_k$。若第一步先删掉中心点 $c$，剩下的 $S = \{v_1, \dots, v_k\}$ 仍是合法顶点覆盖，但此后删掉任意叶子都会暴露它与 $c$ 之间的边。算法卡在 $|S| = k$，而全局最优是 $\{c\}$，大小只有 1。
- **Case 2（一般图与 Discussion 17）**：类似反例很容易继续构造。例如长度为 3 的路径 $a - b - c - d$（4 个顶点、3 条边），最优覆盖是 $\{b, c\}$（大小 2）；若从全集出发先删掉 $b$，剩下 $\{a, c, d\}$ 中删 $a$ 会暴露 $(a,b)$，删 $c$ 会暴露 $(b,c)$，删 $d$ 会暴露 $(c,d)$，结果卡在大小 3 的局部最优。换成完全二分图 $K_{m,n}$（$m \ll n$）时，只要先删掉小侧的任意一个点，大侧全部 $n$ 个点就都被锁死，局部最优与全局最优之比可以任意大。

<div style="padding-bottom:0.5rem;">
  <img src="figures/local-search-landscape.svg"
       alt="左图展示梯度下降陷入局部极小而模拟退火越过势垒到达全局极小；右图展示顶点覆盖星形图的局部最优与全局最优"
       style="display:block; width:100%; height:auto;">
</div>

点击图片可放大查看。左图表示目标函数的地形：严格下降只能滑到最近的谷底，跨不过中间的“山丘”。右图对应星形图反例，一旦删错中心点，单点删除就再也回不到 $\{c\}$。

### Metropolis 算法与模拟退火（Simulated Annealing）

要从坏的谷底爬出来，必须允许算法偶尔往代价更高的方向走一步。在顶点覆盖里，这意味着邻域同时允许**加点**和删点，让算法有机会先把中心点加回来，再把叶子删掉。

**Metropolis 算法**的做法是随机挑一个邻居 $S' \in N(S)$：如果更优就直接接受；如果变差（$\Delta \text{cost} = \text{cost}(S') - \text{cost}(S) > 0$），则以概率 $e^{-\Delta \text{cost} / (kT)}$ 接受这次“上坡”，其中 $k$ 为正常数，$T$ 为温度参数。

```text
SolutionType Metropolis()
{
    Define constants k and T;
    Start from a feasible solution S in FS;
    MinCost = cost(S);
    while (1) {
        S' = Randomly chosen from N(S);
        CurrentCost = cost(S');
        if (CurrentCost < MinCost) {
            MinCost = CurrentCost;
            S = S';
        }
        else {
            With probability exp(-(CurrentCost - MinCost) / (k * T)),
                let S = S';
            else break;
        }
    }
    return S;
}
```

固定温度 $T$ 存在两难：

- 当 $T$ 很高时，$e^{-\Delta \text{cost}/(kT)} \to 1$，上坡几乎总被接受。虽然能跳出 Case 1 的局部最优，但在 Case 0 这种简单图里也可能在谷底反复“加 1 又减 1”地无限震荡。
- 当 $T \to 0$ 时，$e^{-\Delta \text{cost}/(kT)} \to 0$，上坡概率趋近于 0，算法退化回普通梯度下降，再次卡死在局部最优。

**模拟退火（simulated annealing）**借用了金属退火的思路：不再固定单一温度，而是设计一个逐步下降的**降温计划（cooling schedule）** $T = \{T_1, T_2, \dots\}$。前期保持高温，让搜索充分探索解空间、越过势垒；后期缓慢降温，让系统在各个中间温度下接近平衡，最后在低温区收敛到较深的谷底。

---

## Hopfield 神经网络（Hopfield Neural Networks）

前面一直在问“会不会陷入差的局部最优”，但有些问题本身只要求找到一个满足局部一致性的稳定状态。Hopfield 神经网络就是这类问题的代表。

### 模型与稳定配置

给定无向图 $G=(V,E)$，每条边 $e=(u,v)$ 有非零整数权 $w_e$（可正可负）。网络的一个**配置（configuration）** $S$ 给每个节点 $u \in V$ 分配状态 $s_u \in \{-1, +1\}$。边权的正负表示两个端点的偏好：

- $w_e < 0$ 时，$u$ 和 $v$ 希望处于相同状态；
- $w_e > 0$ 时，$u$ 和 $v$ 希望处于相反状态；
- $|w_e|$ 表示这条约束的强度。

很多图无法同时满足所有边的要求（比如三条正权边围成一个三角形，三个节点不可能两两异态），因此目标是找一个“足够好”的配置。

> [!IMPORTANT]
> **定义：好边、满意节点与稳定配置**
>
> 在配置 $S$ 下：
>
> 1. 边 $e=(u,v)$ 称为**好边（good edge）**，当且仅当 $w_e s_u s_v < 0$（即 $w_e < 0$ 时 $s_u = s_v$，$w_e > 0$ 时 $s_u \ne s_v$）；否则称为**坏边（bad edge）**。
> 2. 节点 $u$ 称为**满意节点（satisfied node）**，如果与 $u$ 相连的好边权值绝对值之和不小于坏边权值绝对值之和，即
>
>     $$
>     \sum_{e=(u,v)\text{ good}} |w_e| \ge \sum_{e=(u,v)\text{ bad}} |w_e|
>     \quad\Longleftrightarrow\quad
>     \sum_{e=(u,v)} w_e s_u s_v \le 0.
>     $$
>
> 3. 如果图中所有节点都满意，称配置 $S$ 为**稳定配置（stable configuration）**。

### 状态翻转算法与终止性证明

每个 Hopfield 网络是否都存在稳定配置？**状态翻转算法（state-flipping algorithm）**用一种极其直接的方式同时给出了存在性证明和构造方法：只要存在不满意节点，就翻转它的状态。

```text
ConfigType State_flipping()
{
    Start from an arbitrary configuration S;
    while (!IsStable(S)) {
        u = GetUnsatisfied(S);
        s_u = -s_u;
    }
    return S;
}
```

> [!IMPORTANT]
> **定理：状态翻转算法的终止性**
>
> 记总权绝对值和为 $W = \sum_{e \in E} |w_e|$。状态翻转算法至多经过 $W$ 次迭代就必然终止在一个稳定配置。

*证明*：定义势能函数（衡量进展的量）为当前所有好边的权值绝对值之和：

$$
\Phi(S) = \sum_{e \text{ is good}} |w_e|.
$$

当算法选中一个不满意节点 $u$ 并翻转 $s_u$ 得到新配置 $S'$ 时，与 $u$ 相连的边中，原本的好边全部变成坏边，原本的坏边全部变成好边，不与 $u$ 相连的边状态不变。因此

$$
\Phi(S') - \Phi(S)
= \sum_{e=(u,v)\text{ bad in }S} |w_e| - \sum_{e=(u,v)\text{ good in }S} |w_e|.
$$

因为 $u$ 在 $S$ 中不满意，上式严格大于 0；又因为所有边权均为整数，所以 $\Phi(S') - \Phi(S) \ge 1$。同时，对任意配置都有 $0 \le \Phi(S) \le W$。势能每步至少增加 1 且不超过 $W$，故最多执行 $W$ 次翻转后必然没有不满意节点，算法终止。

### 与局部搜索的联系及时间复杂度

把状态翻转放回局部搜索框架，对应关系很清楚：目标是最大化 $\Phi(S)$，可行解是所有配置，邻域 $S \sim S'$ 为翻转单个节点的状态。任何关于 $\Phi$ 的局部极大值都不存在能让 $\Phi$ 严格增大的单点翻转，因此必然是稳定配置。

需要注意复杂度里的陷阱：输入边权用二进制编码时，输入规模只与 $n$ 和 $\log W$ 成多项式关系，而 $W$ 本身关于输入比特数是指数级的。因此 $O(W)$ 步属于**伪多项式时间（pseudo-polynomial time）**，只有当边权被 $n$ 的多项式界住时才是真正的多项式时间。能否在关于 $n$ 和 $\log W$ 的多项式时间内（或者仅用关于 $n$ 的多项式次基本算术运算，与 $W$ 无关）找到稳定配置，至今仍是开放问题。

---

## 最大割问题（Maximum Cut Problem）

### 问题定义与 Hopfield 归约

> [!IMPORTANT]
> **定义：最大割问题（MAX-CUT）**
>
> 给定无向图 $G=(V,E)$ 及正整数边权 $w_e > 0$，求顶点集的一个划分 $(A, B)$（$A \cup B = V$ 且 $A \cap B = \emptyset$），使得跨割边总权值
>
> $$
> w(A, B) = \sum_{u \in A,\, v \in B} w_{(u,v)}
> $$
>
> 达到最大。

一个直观的玩具场景是排活动：有 $n$ 项活动和 $m$ 个人，每个人想参加其中两项活动，要把活动分到上午和下午两场，让尽量多的人能同时参加自己想去的两个活动（把活动当顶点、每个人对应连接两项活动的一条边）。在工程里，MAX-CUT 也出现在电路布局和统计物理（自旋玻璃模型）中。

MAX-CUT 其实是 Hopfield 神经网络的一个特例：所有边权 $w_e$ 全为正整数。令 $s_u = +1$ 表示 $u \in A$，$s_u = -1$ 表示 $u \in B$，一条边是好边当且仅当它跨越 $(A, B)$，于是势能函数 $\Phi(S)$ 正好等于割值 $w(A, B)$。单点翻转邻域（single-flip neighborhood）就是把一个顶点从 $A$ 移到 $B$，或者从 $B$ 移到 $A$。

<div style="padding-bottom:0.5rem;">
  <img src="figures/maxcut-state-flip.svg"
       alt="MAX-CUT 单点翻转示例：翻转不满意节点 u 使割值从 7 增至 13，所有节点达到满意状态"
       style="display:block; width:100%; height:auto;">
</div>

点击图片可放大查看。绿色实线表示跨割的好边，红色虚线表示同侧的坏边。翻转前节点 $u$ 在集合 $A$ 中，与它相连的好边权和为 3，坏边权和为 $5 + 4 = 9$；将 $u$ 移入 $B$ 后，割值从 7 升至 13，且四个节点全部满足局部最优条件。

### 局部最优割的 2-近似证明

顶点覆盖的局部最优可以差任意倍，但 MAX-CUT 的单点翻转局部最优有很强的质量保证。

> [!IMPORTANT]
> **定理：MAX-CUT 单点翻转局部最优的近似比**
>
> 设 $(A, B)$ 为单点翻转邻域下的局部最优划分，$(A^*, B^*)$ 为全局最优划分，则
>
> $$
> w(A, B) \ge \frac{1}{2} w(A^*, B^*).
> $$

*证明*：因为 $(A, B)$ 是局部最优，把任意节点 $u \in A$ 移到 $B$ 都不会增大割值，这意味着 $u$ 连向 $A$ 内部的边权和不超过它连向 $B$ 的边权和：

$$
\sum_{v \in A} w_{uv} \le \sum_{v \in B} w_{uv}.
$$

对所有 $u \in A$ 求和。左边每条落在 $A$ 内部的边会被两个端点各算一次，右边每条跨割边恰被其在 $A$ 中的端点算一次，得到

$$
2 \sum_{\{u,v\} \subseteq A} w_{uv} \le w(A, B).
$$

同理，对所有 $u \in B$ 求和得到

$$
2 \sum_{\{u,v\} \subseteq B} w_{uv} \le w(A, B).
$$

将两式相加再除以 2：

$$
\sum_{\{u,v\} \subseteq A} w_{uv} + \sum_{\{u,v\} \subseteq B} w_{uv} \le w(A, B).
$$

两边同时加上 $w(A, B)$，左边正好是全图所有边的总权值 $W = \sum_{e \in E} w_e$：

$$
W = w(A, B) + \sum_{\{u,v\} \subseteq A} w_{uv} + \sum_{\{u,v\} \subseteq B} w_{uv} \le 2 w(A, B).
$$

因为任何割的权值都不超过总边权 $W$，即 $w(A^*, B^*) \le W$，立即得出 $w(A, B) \ge \frac{1}{2} W \ge \frac{1}{2} w(A^*, B^*)$。

历史上 MAX-CUT 近似比的关键里程碑如下：

| 年份与作者 | 结果 |
|------------|------|
| Sahni–Gonzalez (1976) | 多项式时间 2-近似算法 |
| Goemans–Williamson (1995) | 基于半正定规划（SDP）的 $1.1382$-近似（割值至少为最优的 $0.87856$ 倍） |
| Håstad (1997) | 除非 $\mathrm{P}=\mathrm{NP}$，不存在 $17/16$（$=1.0625$）-近似算法 |

### 大改进翻转（Big-Improvement-Flip）

单点翻转拿到了 2-近似，但仍有一个漏洞：如果边权很大，算法可能需要 $O(W)$ 步才停下来，不是多项式时间。解决办法是**只要改进不够大就提前收手**。

固定常数 $\varepsilon > 0$，**大改进翻转（big-improvement-flip）**算法只允许选择这样的节点 $u$：翻转 $u$ 后，割值至少增加

$$
\frac{2\varepsilon}{n} w(A, B).
$$

一旦找不到满足该阈值的节点，算法直接停止。

> [!IMPORTANT]
> **定理：大改进翻转的近似比与运行时间**
>
> 1. 终止时返回的割 $(A, B)$ 满足 $(2 + \varepsilon)\, w(A, B) \ge w(A^*, B^*)$。
> 2. 算法至多执行 $O\!\left(\frac{n}{\varepsilon} \log W\right)$ 次翻转即可终止，关于输入规模是多项式时间。

*证明*：

先证近似比。算法终止时，对任意 $u \in A$，把它移到 $B$ 带来的增量不超过阈值：

$$
\sum_{v \in A} w_{uv} - \sum_{v \in B} w_{uv} \le \frac{2\varepsilon}{n} w(A, B).
$$

对所有 $u \in A$ 求和，并与对所有 $u \in B$ 求和的不等式相加（共有 $|A| + |B| = n$ 个不等式）：

$$
2 \sum_{\{u,v\} \subseteq A} w_{uv} + 2 \sum_{\{u,v\} \subseteq B} w_{uv} - 2 w(A, B)
\le n \cdot \frac{2\varepsilon}{n} w(A, B) = 2\varepsilon\, w(A, B).
$$

两边除以 2 并移项得 $\sum_{\{u,v\} \subseteq A} w_{uv} + \sum_{\{u,v\} \subseteq B} w_{uv} \le (1 + \varepsilon) w(A, B)$。两边再加上 $w(A, B)$，得到

$$
w(A^*, B^*) \le W \le (2 + \varepsilon)\, w(A, B).
$$

再证步数上界。初始时只要任取一条边让两端分属 $A$ 和 $B$，就有 $w(A, B) \ge 1$。之后每次大改进翻转都使割值至少乘以 $\left(1 + \frac{2\varepsilon}{n}\right)$。利用不等式 $\left(1 + \frac{1}{x}\right)^x \ge 2$（$x \ge 1$），连续执行 $\left\lceil \frac{n}{2\varepsilon} \right\rceil$ 次翻转后，割值至少翻一倍。因为割值始终不超过总边权 $W$，翻倍的次数不会超过 $\log_2 W$，故总翻转次数不超过

$$
\left\lceil \frac{n}{2\varepsilon} \right\rceil \log_2 W = O\!\left(\frac{n}{\varepsilon} \log W\right).
$$

这里牺牲了一点点近似比（从 $2$ 放宽到 $2 + \varepsilon$），把运行时间从伪多项式 $O(W)$ 拉回真正的多项式 $O(\frac{n}{\varepsilon}\log W)$。

### 更好的邻域与 Kernighan-Lin 启发式

邻域设计始终面临一对矛盾：

- 邻域太小，解容易卡在质量很差的局部最优；
- 邻域太大，单步搜索邻域的开销太高。例如把单点翻转推广到 **$k$-flip**（一次翻转至多 $k$ 个点），邻域大小会膨胀到 $\Theta(n^k)$，搜索一遍的代价随 $k$ 指数上升。

**Kernighan-Lin（K-L）启发式（1970）**折中了这两个方向：它通过一连串贪心单步，从当前划分 $(A, B)$ 构造出一条只含 $n-1$ 个候选解的窄邻域，同时允许中间步骤暂时让割值变小，从而越过单点翻转的局部山丘。

具体步骤如下：

1. 初始所有节点均未标记，令 $(A_0, B_0) = (A, B)$。
2. 第 $k$ 步（$k = 1, 2, \dots, n$）：在所有**未标记**节点里，选一个翻转后使割值增量最大（即使所有增量都为负，也选下降最少的那个）的节点 $v_k$，将其翻转得到 $(A_k, B_k)$，并把 $v_k$ 标记。这一步需要检查 $n - k + 1$ 个未标记节点。
3. 走完 $n$ 步后，所有点都被翻过一次，$(A_n, B_n) = (B, A)$，割值与出发时相同。
4. 定义 $(A, B)$ 的邻域为 $N(A, B) = \{(A_1, B_1), (A_2, B_2), \dots, (A_{n-1}, B_{n-1})\}$。若其中最好划分的割值严格大于 $w(A, B)$，就跳到该划分并开始下一轮；否则终止。

K-L 启发式在图划分和电路布局中实际效果非常好，但它的最坏情况步数与近似比至今没有完整的理论分析，仍属于开放问题。

---

## 课程项目：Research Project 7（Skip Lists）

这一讲末尾布置了第七个研究项目：**跳表（Skip Lists）**。跳表用多层随机索引链表实现有序集合，支持查找、插入和删除，期望时间复杂度均为 $O(\log N)$。项目要求系统介绍跳表原理，实现插入、删除与查找操作，并对性能做实验分析（具体要求见 pintia.cn）。跳表的随机化思想也正好衔接到下一讲的随机算法。

---

## 参考资料

1. 课程材料：第十二讲 Local Search 课件（含讲者备注），梯度下降、顶点覆盖反例、Metropolis 与模拟退火、Hopfield 神经网络、MAX-CUT 局部最优证明、大改进翻转和 K-L 启发式均取自该课件。
2. Jon Kleinberg, Éva Tardos, *Algorithm Design*, Addison-Wesley, 2005: Ch.12（p.661–706，Local Search）。
3. 正文补充：Discussion 17 的路径与完全二分图反例、MAX-CUT 单点翻转数值示例（图与数值已独立验算），以及大改进翻转阈值系数 $\frac{2\varepsilon}{n}$ 的完整推导。
