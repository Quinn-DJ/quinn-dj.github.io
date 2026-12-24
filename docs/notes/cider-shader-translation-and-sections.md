---
title: 着色器翻译、统一内存与分节间接绘制：cidercore 渲染管线深潜
comments: true
date: 2026-12-22
description: 拆解 cidercore 如何用 SPIRV-Cross 将 Minecraft 的 GLSL 无缝编译为 MSL 3.0，如何借助 Apple Silicon 统一内存规避瞬态缓冲抖动，以及如何设计 API v3 分节间接绘制管线。
tags:
  - 研究记录
  - 图形学
  - Metal
  - Minecraft
---

# 着色器翻译、统一内存与分节间接绘制：cidercore 渲染管线深潜

> [!WARNING]
> **AI 编程与写作提示**
>
> 本文记录的 `cidercore` / `ciderlight` 项目代码与本篇研发分享笔记均由 AI 辅助编程与撰写整理，涉及的源码结构、参数约束与实测数据均取自当前仓库快照，尚未经过完整的人工逐行校对，阅读或复现时请以实际源码为准。

> 上一篇刚把 Metal 后端接进 Minecraft 26.3 的 `renderpearl` 框架。窗口亮起来只是第一步，接下来马上会撞上三个很实际的问题：原版和资源包里那堆 GLSL 着色器怎么自动变成 Metal 代码、每帧频繁分配的临时缓冲怎么在统一内存上不涨爆显存，以及满屏成千上万个地形区块怎么收成寥寥几次绘制提交。

---

## 着色器翻译管线：GLSL 到 MSL 3.0

Minecraft 26.3 的 `renderpearl` 前端已经帮我们省了一半力气，它会先把原版和资源包里的 GLSL 着色器编成 SPIR-V 中间表示（`SpvModule`）。`cidercore` 顺着这条现成的流水线往下接，在 `MetalShaderCompiler` 里调用 LWJGL 提供的 SPIRV-Cross C 绑定，把 SPIR-V 翻成 Metal Shading Language（MSL）3.0，再丢给原生层编成 `MTLLibrary` 和渲染管线状态对象（PSO）。

```mermaid
flowchart LR
    GLSL["Minecraft / 资源包 GLSL"] --> SPV["renderpearl 编译为 SPIR-V"]
    SPV --> SPVC["SPIRV-Cross (MetalShaderCompiler)"]
    SPVC --> MSL["MSL 3.0 源码 + 清洗后入口名"]
    MSL --> LIB["mc_library_create -> MTLLibrary"]
    LIB --> PSO["mc_pipeline_create -> MTLRenderPipelineState"]
```

玩家完全不用手动改资源包，只要原版 GLSL 编译器能过的核心着色器，跑到这里都会自动生成对应的 Metal 管线。

### 固定参数表布局约定

Vulkan 和 SPIR-V 习惯用 Descriptor Set 加 Binding 编号来管资源，Metal 却给每个着色器阶段分别留了独立的 Buffer、Texture 和 Sampler 参数表。如果每次画之前都靠反射去动态查表找位置，热路径上会凭空多出一堆分支判断。

干脆省掉动态查表，`MetalShaderCompiler.java` 和 `ciderlight.m` 事先约好了一张固定的参数表布局。

| 资源类型 | SPIR-V 来源 | Metal 槽位索引 | 说明 |
| --- | --- | --- | --- |
| Uniform / 纹理 / 采样器 | `desc_set = 0, binding = i` | Buffer / Texture / Sampler `i`（`0` 到 `14`） | 最多 15 个槽位，与 `MetalRenderPass.MAX_UNIFORMS` 对齐 |
| Push Constants | `SPVC_MSL_PUSH_CONSTANT_DESC_SET` | Buffer `15`（`MC_PUSH_CONSTANT_INDEX`） | 小块每帧/每绘制常量直接走 `setBytes` |
| 顶点缓冲 | 管线顶点描述符槽位 `s` | Buffer `16 + s`（`MC_VERTEX_BUFFER_BASE + s`） | 槽位 0 为逐顶点数据，槽位 1 为逐实例区块数据 |

翻译的时候，SPIRV-Cross 按这套编号自动生成 `[[buffer(i)]]`、`[[texture(i)]]` 和 `[[sampler(i)]]` 属性。真正跑起来时，`MetalRenderPass` 只要按槽位号直接往 `MTLRenderCommandEncoder` 里塞资源，两边就能严丝合缝地对上。

### 跨图形 API 的三个语义对齐细节

把原本写给 OpenGL/Vulkan 的着色器搬到 Metal 上，还有三个脾气不一样的地方得在翻译层和格式映射层提前处理好。

1. **帧缓冲 Y 轴方向**：Metal 的纹理内存原点在左上角，跟 Vulkan/OpenGL 的渲染目标上下正好反着来。`MetalShaderCompiler` 在翻顶点着色器时打开了 `SPVC_COMPILER_OPTION_FLIP_VERTEX_Y`，让离屏渲染目标的内存排布和原版后端保持一致，后面的采样、后处理和 UI 贴图就不用挨个去翻 UV 了。
2. **点图元内置输出 `[[point_size]]`**：Metal 的校验很严，非点图元的管线里只要顶点着色器声明了 `[[point_size]]` 输出，编译当场报错。所以 `SPVC_COMPILER_OPTION_MSL_ENABLE_POINT_SIZE_BUILTIN` 和 `DEFAULT` 两个选项只给点图元拓扑开着，别的管线一律关掉。
3. **像素格式缺口**：Apple GPU 既不支持 `D24S8`（24 位深度加 8 位模板），也不支持任何 3 分量纹理格式（比如 `RGB8`）。`ciderlight.m` 里的 `mc_pixel_format` 把要 `D24S8` 的请求统一转成 `MTLPixelFormatDepth32Float_Stencil8`，碰到原生不支持的三分量格式就老老实实返回 `MTLPixelFormatInvalid`，省得后面悄悄出错不好查。

---

## 统一内存管理与状态绑定缓存

### 统一内存上的瞬态缓冲回收陷阱

在独立显卡上，CPU 传动态顶点或 Uniform 通常得先写进主机可见的 Staging Buffer，再让命令缓冲发一次 GPU DMA 拷贝。Apple Silicon 用的是统一内存架构，CPU 和 GPU 读写的就是同一片物理内存。`MetalTransientMemory` 直接借了这份便利，把 Staging、GPU 专用和 GPU 映射三类瞬态分配全并进同一个 4 MB 共享块池（`BLOCK_SIZE = 4 MiB`，`MAX_ALIGNMENT = 4096`），CPU 拿到 `MetalBuffer.contents()` 的指针直接 `memcpy`，多余的拷贝一步都不用做。

不过统一内存也有一个很容易踩中的坑。原版 `TransientBlockAllocator` 习惯在每次提交结束时把当帧没用完的块直接释放掉，下一帧要用再重新申请。放到 Metal 驱动下，一块刚参与过绘制的 `MTLBuffer` 就算调了释放，只要内部引用还没完全退干净，物理页就不会立刻还给系统。实测在 30 FPS 下，这种每帧新建再释放的折腾会让常驻显存以每秒约 120 MB 的速度一路往上涨，直到把系统逼到开始换出 GPU 内存。

`MetalTransientMemory` 的改法挺朴素，自己留一个最多存 16 个 4 MB 标准块（上限 64 MB）的空闲栈 `spareBlocks`。分配器回收标准块时不再调 `mc_release`，直接压回空闲栈留给下一帧接着用；真正提交给 GPU 的旋转操作则放进 `encoder.queueForDestroy`，等 GPU 把对应 `submitIndex` 跑完再还回来。

### 位掩码驱动的 `MetalBindingCache`

每个 `MetalRenderPass` 里还挂了个轻量状态缓存 `MetalBindingCache`。它拿一个 32 位整型位掩码 `valid` 记着 15 个资源槽位有没有生效，同时记下每个槽位上次绑的资源类型与着色器阶段，连同对象句柄、采样器和偏移量。每次绘制前同步资源，如果某个槽位的所有字段跟上次一模一样就直接略过，只把真变了的槽位打包成一次 FFM 调用推给原生编码器。配上 `MetalCommandEncoder` 的延迟销毁和清屏合并，整条热路径里的跨语言调用和驱动状态切换都被压得很低。

---

## 分节间接绘制：`SectionRenderer`（API v3）

不管是原版世界还是远景层次细节（Level of Detail，LOD）模块，Minecraft 地形都有个共同点：整个世界被切成成千上万个 16×16×16 的小网格（Section），每个小网格各有各的世界坐标和可见性。要是傻傻地给每个 Section 单独发一次 `drawIndexed`，几千次提交很快就能把渲染线程 CPU 吃满，GPU 反而闲着。

在 `cidercore` 0.4.0（API v3）里，我们照着原版 26.3 的地形绘制路子，把一套通用的分节间接绘制能力抽成了 `SectionRenderer`。

### 三种组织方案的权衡

定方案之前，我们比了三种把 Section 位置交给着色器的办法。

| 方案 | 数据组织方式 | 10k 区块额外内存 | Draw Call 数量 | 结论 |
| --- | --- | --- | --- | --- |
| 方案 A：位置烘焙进顶点 | 每个顶点多存 12 B 世界偏移 | 约 24 MB（按 200 顶点/段计） | 按材质分桶 | 内存膨胀严重，且同一网格无法在多处复用 |
| 方案 B：Per-Instance 记录 + `baseInstance` | 顶点槽位 1 存 16 B/段实例记录，间接命令用 `baseInstance` 索引 | 约 160 KB | 每材质组 1 次（目标不超过 8 次） | 采纳，与原版 `CHUNK_DATA_INSTANCED` 完全同构 |
| 方案 C：逐段 Uniform（`drawMultipleIndexed`） | 每段切换一次 Uniform | 极小 | 等于区块总数 | Metal 无原生带独立 Uniform 的 Multi-Draw，前端只能循环提交，淘汰 |

方案 B 胜出并不意外，原版 26.3 自己的地形渲染跑的就是同一套结构。

- 顶点缓冲槽位 0 放局部坐标的 `BLOCK` 顶点格式（步长 28 B，stepRate 0：位置 `RGB32_FLOAT`、颜色 `RGBA8_UNORM`、贴图坐标 `UV0`、光照坐标 `UV2`）。
- 顶点缓冲槽位 1 放逐实例区块记录 `CHUNK_DATA_INSTANCED`（步长 16 B，stepRate 1：`int3 ChunkPosition` 占 12 B，`float ChunkVisibility` 占 4 B）。
- 间接命令缓冲里每条命令占 20 B，字段是 `(indexCount, instanceCount, firstIndex, baseVertex, baseInstance)`。

玩家跑出世界原点很远时，直接拿单精度浮点算世界坐标会出现肉眼可见的方块抖动。所以着色器把局部顶点还原到相机相对坐标（Camera-Relative Coordinates）时，会先用整数把区块原点和相机所在方块坐标相减，再补上相机在当前方块里的浮点小数偏移：

$$
\mathbf{p}_{\text{cam}} = \mathbf{p}_{\text{local}} + (\mathbf{C}_{\text{section}} - \mathbf{C}_{\text{cam}}) + \mathbf{o}_{\text{cam}}
$$

其中 $\mathbf{p}_{\text{local}}$ 是区块内局部坐标，$\mathbf{C}_{\text{section}}$ 和 $\mathbf{C}_{\text{cam}}$ 分别是区块原点与相机所在方块的整数坐标，$\mathbf{o}_{\text{cam}}$ 是相机在当前方块里的浮点偏移。

### 内存池分配与步长对齐

`SectionArena` 默认先划好几块大内存：192 MB 给顶点缓冲，64 MB 给索引缓冲，另外各留 65536 条实例记录（1 MB）和 65536 条间接命令（约 1.3 MB）。底层 `SectionAllocator` 用支持相邻块合并的首次适配（First-Fit）空闲链表来切分和回收切片。

间接绘制命令里的 `baseVertex` 按顶点个数计数，所以顶点切片的起始字节位置既要满足 Metal 的 16 字节对齐，又得能被当前顶点步长 `vertexStride` 整除，这样算出来的 `baseVertex` 才会刚好落在这个区块的第一个顶点上：

$$
\text{align} = \operatorname{lcm}(16, \text{vertexStride}), \qquad \text{baseVertex} = \frac{\text{vertexOffset}}{\text{vertexStride}}
$$

靠着 Apple Silicon 的统一内存，上传区块时直接往共享 `MetalBuffer.contents()` 里做一次 `memcpy` 就完事；每帧可见区块列表则在 CPU 数组里按材质桶排好实例记录和间接命令，整块拷过去之后，每个非空材质桶只发一条 `drawIndexedIndirect`。

拿 10,000 个区块做基准测试，视锥和距离剔除之后还剩 4,992 条间接命令，整帧列表构建的中位耗时约 0.2 ms，最后真正交到 GPU 手上的绘制调用只有 3 次。

```mermaid
flowchart LR
    A["SectionArena (192MB 顶点 / 64MB 索引)"] -->|"baseVertex + firstIndex"| CMD["间接命令缓冲 (20B × N)"]
    B["实例记录缓冲 (16B × N, Slot 1)"] -->|"baseInstance 索引"| VS["地形顶点着色器"]
    CMD -->|"每材质桶 1 次 Indirect Draw"| VS
```

写到这里，`cidercore` 底层这套架子基本就齐活了：FFM 桥接和生命周期管住了，SPIRV-Cross 翻译通了，统一内存缓冲池和分节间接绘制也跑顺了。下一篇我们切到上层子模块 `ciderlight`，聊聊怎么顺着 Apple Silicon 的脾气从零搭一套原生 Metal 光影，以及着色器里藏着的几处有意思的数学设计。

---

## 参考资料

1. `cidercore` 源码：`MetalShaderCompiler.java`、`MetalTransientMemory.java`、`MetalBindingCache.java`、`MetalRenderPass.java`、`ciderlight.m`。
2. `cidercore` 架构决策记录：`cidercore/docs/section-draw-adr.md`（API v3 分节绘制契约与 Phase 1 实测）。
