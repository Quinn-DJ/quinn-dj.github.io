---
title: 把 Minecraft 26.3 渲染管线迁到 Apple Metal：后端接入与 FFM 桥接
comments: true
date: 2026-12-22
description: 记录 cidercore 如何在 Minecraft 26.3 的 renderpearl 抽象层上接入原生 Apple Metal 后端，用 Java 25 FFM 替代 JNI 桥接 Objective-C，并设计 FrameExtension 隔离光影模块。
tags:
  - 研究记录
  - 图形学
  - Metal
  - Minecraft
---

# 把 Minecraft 26.3 渲染管线迁到 Apple Metal：后端接入与 FFM 桥接

> [!WARNING]
> **AI 编程与写作提示**
>
> 本文记录的 `cidercore` / `ciderlight` 项目代码与本篇研发分享笔记均由 AI 辅助编程与撰写整理，涉及的源码结构、参数约束与实测数据均取自当前仓库快照，尚未经过完整的人工逐行校对，阅读或复现时请以实际源码为准。

> macOS 上的 OpenGL 停在 4.1 已经很多年了，好在 Minecraft 26.3 把渲染器拆成了可插拔的 `renderpearl` 后端。这篇笔记记一下 `cidercore` 怎么借着这层抽象接进原生 Apple Metal，顺便聊聊跨 Java 和 Objective-C 边界时踩过的几个暗坑。

---

## 为什么选择现在重写 Metal 后端

在 macOS 上玩 Minecraft Java 版，以前基本只有两种办法，要么硬扛早已不再更新的 OpenGL 4.1 驱动，要么套一层转译把图形调用转成 Metal。转译层确实能跑起来，但中间多了一道翻译开销，Apple Silicon 芯片真正拿手的硬件特性也使不上劲，像分块延迟渲染（Tile-Based Deferred Rendering，TBDR）的片上帧缓冲读取、CPU 和 GPU 共享的统一内存架构（Unified Memory Architecture，UMA），以及系统自带的 MetalFX 时域缩放，走 OpenGL 都沾不到边。

Minecraft 26.3 给了一个很顺手的时机。官方在这一版把底层图形接口收进了 `renderpearl`，原版自带 OpenGL 和 Vulkan 两个后端，并通过 `GpuBackend` 把从设备窗口创建到命令编码、管线编译这一整套基础操作都定成了统一接口。照着这套接口补上第三个 Metal 后端，游戏里的世界渲染和 GUI 界面，连带资源包与核心着色器，就能顺着原路跑通，不用把 Minecraft 整个渲染主循环推倒重写。

拆模块的时候，我们也把底层后端和上层光影分开了，不想让只想加速原版画面的玩家背上一整套光影代码。`cidercore` 专管原生 Metal 后端和生命周期，顺带提供设置页面与扩展 API；完整光影 `ciderlight` 和轻量彩色光 `ciderglow` 作为可选子模块挂在上面，同一时刻只能启用其中一个来接管帧图。`cidercore` 自己的类路径里不碰任何子模块代码，两边全靠公开接口对话。

---

## 整体分层与 `renderpearl` 接入

`cidercore` 接进游戏渲染主流程的路径挺直接，从 Minecraft 上层一直落到 Apple Metal 一共四层。

```mermaid
flowchart TD
    MC["Minecraft 26.3 渲染主循环"] --> RP["renderpearl 前端 (FrontendGpuDevice)"]
    RP --> MB["MetalBackend / MetalDevice / MetalCommandEncoder / MetalRenderPass"]
    MB --> EXT["FrameExtension 单槽位钩子 (ciderlight / ciderglow)"]
    MB --> FFM["Java 25 FFM 绑定 (MetalNative)"]
    FFM --> C["薄 C-ABI 桥接层 (ciderlight.m / libciderlight.dylib)"]
    C --> MTL["Apple Metal / MetalFX / CAMetalLayer"]
```

### 平台准入与窗口接管

`MetalBackend` 实现了 `com.mojang.renderpearl.api.device.GpuBackend`。在真正加载动态库之前，`unsupportedReason()` 会先过三道门槛：系统得是 macOS，JVM 架构得是 `arm64` / `aarch64`（免得有人不小心拿 Intel 版 JDK 在 Rosetta 下跑），系统版本也不能低于 macOS 14。等设备创建出来，原生层还会再查一次 GPU 家族是不是 Apple7 及以上（也就是 Apple Silicon 芯片）。卡得这么死其实很现实，上层光影直接用到了 Apple GPU 独有的片上帧缓冲读取能力，老款 Intel 或 AMD 显卡根本跑不动。

创建窗口时，`MetalBackend.createWindow` 直接把 `SDL_WINDOW_METAL` 标志塞给 SDL3 的 `SDL_CreateWindow`，接着由 `MetalSurface` 配好窗口对应的 `CAMetalLayer`，把画面交给 Metal 直接输出。整条显示路径里就彻底没了 OpenGL 上下文的影子。

### 懒创建命令缓冲与 Clear 合并

在 `MetalCommandEncoder` 里，每一轮提交对应一个 `MTLCommandBuffer`。Metal 驱动自己会盯着相邻渲染通道（Render Pass）之间的资源读写依赖，所以这里不像写 Vulkan 那样到处手工插内存屏障。编码器主要操心两件事，一个是控制 CPU 最多提前录几帧，另一个是把多余的清屏合并掉。

默认设置下 `FRAMES_IN_FLIGHT = 1`，CPU 最多只比 GPU 提前录一帧。这样做在 GPU 吃满时手感最跟手，鼠标动起来画面贴得更紧，输入延迟更低；要是更在意帧率吞吐，也可以加 `-Dciderlight.framesInFlight=2` 把在飞帧数放宽到 2。资源销毁则统一挂到 `destroyQueue` 上，按提交序号 `submitIndex` 排队等着，直到 GPU 确认对应那次提交跑完了才真正释放。

另一个在 Apple Silicon 上特别划算的细节是**清屏合并（Pending Clear Coalescing）**。Minecraft 很喜欢先调一次整张纹理的清屏，紧接着就开一个渲染通道往同一张纹理里画东西。如果老老实实把清屏编成一个独立的空 Pass，TBDR 硬件就得把刚清空的 tile 写回主存，下一个 Pass 再把它们重新读回片上内存，白白折腾一趟带宽。`MetalCommandEncoder` 的办法是先把整张纹理的清屏请求记在 `pendingColorClear` 和 `pendingDepthClear` 里，等下一条真正开始的 Render Pass 刚好画向同一张纹理时，直接折成这个 Pass 的 `MTLLoadActionClear`，省掉一整轮主存往返。只有中途撞上别的 Pass 或依赖这张纹理的命令，才把攒着的清屏刷出去。

![Apple Silicon TBDR 架构下清屏合并与独立空 Clear Pass 的主存带宽对比](figures/pending-clear-coalescing.svg)

---

## 用 Java 25 FFM 替代 JNI 桥接 Objective-C

Java 调原生 Metal 接口，过去基本只能硬写 JNI 胶水，又是生成头文件，又要在 C 代码里伺候 `JNIEnv*`，还得小心翼翼管局部引用和数组临界区。好在 Minecraft 26.3 跑在 JDK 25 上，Java 的外部函数与内存 API（Foreign Function & Memory API，FFM）已经正式稳定，整条跨语言边界一下子能压得很薄。

| 维度 | 传统 JNI | Java 25 FFM（cidercore 方案） |
| --- | --- | --- |
| 原生侧函数签名 | 必须带 `JNIEnv*`、`jobject` 和特定命名修饰 | 普通 C 函数导出（`EXPORT`），直接对应 `libciderlight.dylib` 符号 |
| 热路径调用开销 | 每次跨界需要维护 JNI 帧状态 | 对短小无回调的调用挂载 `Linker.Option.critical(true)` |
| 指针与内存传递 | `jlong` 强转指针，数组需 `GetPrimitiveArrayCritical` | 原生对象句柄按 `JAVA_LONG` 传值，数组通过堆上 `MemorySegment` 直传 |
| 枚举一致性 | 容易在两侧硬编码原生常量 | Java 侧定义稳定的 `MetalConst` 编号，原生侧 `switch` 映射到真实 Metal 枚举 |

`MetalNative.java` 在启动时会把打包在 JAR 里 `/natives/libciderlight.dylib` 解压到临时目录，用 `SymbolLookup.libraryLookup` 加载，再借 `Linker.nativeLinker().downcallHandle(...)` 一次性绑完所有原生函数句柄。对于 `mc_release`、`mc_buffer_contents` 这类不会回调 Java、耗时只在纳秒级的小函数（还有 `mc_context_completed` 和 `mc_media_time`），都顺手挂上了 `Linker.Option.critical(true)`，尽量把 FFM 跨界开销压到最低。

```java
private static final Linker LINKER = Linker.nativeLinker();
private static final Linker.Option CRITICAL = Linker.Option.critical(true);

release = fn("mc_release", v(JAVA_LONG), CRITICAL);
bufferContents = fn("mc_buffer_contents", r(JAVA_LONG, JAVA_LONG), CRITICAL);
contextCompleted = fn("mc_context_completed", r(JAVA_LONG, JAVA_LONG), CRITICAL);
```

### 跨边界最隐蔽的坑：JVM 线程与 `@autoreleasepool`

Objective-C 和 Metal 里一大堆工厂方法返回的都是 autoreleased 对象。写普通 macOS 应用时几乎感觉不到它们的存在，因为主线程的 RunLoop 每跑完一轮事件循环都会自动清一次自动释放池。但 Minecraft 的渲染线程是 JVM 自己起的普通线程，压根不会去碰 Cocoa 的自动释放池。要是放着不管，每帧录制命令时 Metal 内部顺手造出来的临时命令缓冲、编码器和描述符就会一直滞留在内存里，连带着把它们引用的顶点缓冲和纹理也一起钉死，玩不了几分钟显存就会涨爆。

为了把内存生命周期管住，`ciderlight.m` 定了两条铁律。

1. **显式所有权交接**：凡是要交回给 Java 拿着的 Metal 对象，原生侧一律用 `CFBridgingRetain` 转成 `+1` 引用计数的不透明指针，最后由 Java 在延迟销毁队列里调 `mc_release` 放掉；热路径上的编码函数则全部用 `BORROW(type, p)`（也就是 `__bridge`）临时借用指针，完全不碰 retain 和 release。
2. **帧级自动释放池**：所有创建或释放 Metal 对象的冷路径调用，函数内部都套一层 `@autoreleasepool`；渲染热路径上，`MetalCommandEncoder` 第一次取当前帧命令缓冲时调 `mc_pool_push()` 开一个帧级池，整帧提交完再由 `mc_pool_pop()` 一把扫干净。

```objc
#define EXPORT __attribute__((visibility("default")))
#define BORROW(type, p) ((__bridge type)(p))
```

---

## `FrameExtension`：把后端和光影干净切开

最早做原型的时候，Metal 后端和光影代码全都揉在一块。后来想明白一件事：只装 `cidercore` 就该能享受到原版画面的 Metal 加速，想开光影时再把 `ciderlight` 或 `ciderglow` 当子模块插进来接管整帧渲染，两边互不拖累。

于是 `cidercore` 抽出了一个单槽位接口 `FrameExtension`，把 `MetalRenderPass` 和 `MetalCommandEncoder` 在主通道里原本硬调光影的切点全部换成了接口回调。主世界画一帧时，内核和扩展之间就是按下面这条时间线配合的。

```mermaid
sequenceDiagram
    participant Enc as MetalCommandEncoder
    participant Pass as MetalRenderPass
    participant Ext as FrameExtension (Ciderlight)
    participant GPU as Apple GPU

    Enc->>Enc: mc_pool_push() & frameBegin()
    Enc->>Ext: prepareMain(frame, colorTex, depthTex, w, h)
    Pass->>Ext: bindFrame(encoder)
    Pass->>Ext: drawSky(...)
    loop 地形与实体绘制
        Pass->>Ext: onTerrainDraw / onEntityDraw / onCloudDraw
    end
    Pass->>Ext: snapshotOpaque(frame)
    Note over Pass,Ext: 不透明几何体结束，快照供水面反射采样
    Pass->>Pass: 绘制半透明地形 (水 / 玻璃)
    Pass->>Ext: finishMain(encoder)
    Enc->>Ext: endMain(frame)
    Note over Enc,Ext: 回放阴影图、GTAO、体积雾、Composite 与放大
    Enc->>GPU: frameCommit()
    Enc->>Enc: mc_pool_pop() & 推进延迟销毁队列
```

这样切完之后，不装光影或者在设置里关掉光影时，`FrameExtension.isEnabled()` 直接返回 `false`，`MetalRenderPass` 走纯原版 Metal 路径，一个多余 Pass 都没有。要是子模块还想挂自定义管线或轻量渲染阶段，可以配合 `CidercoreApi` v3 里的 `PipelineRegistrar` 和 `RenderTypeFactory`，再结合 `FrameStage`（`BEFORE_FRAME` / `AFTER_OPAQUE`）与 `SectionRenderer`，按能力位（capability bit）探测内核支持哪些功能，省得自己写一堆脆弱的 Mixin 去钩原版私有类。

---

## 接入 Metal 后的直接收益

在 M1 Pro 上跑同一片丛林场景（窗口分辨率 1708×960，视距 16 区块，关掉垂直同步），光是把底层后端换成 Metal，帧率就已经拉开了很明显的差距。

| 配置 | 中位 FPS | 1% low FPS | 说明 |
| --- | ---: | ---: | --- |
| 原版 OpenGL | 95.4 | 26.5 | macOS OpenGL 4.1 驱动，卡顿掉帧明显 |
| Cidercore Metal（光影关闭） | 215.7 | 109.2 | 原版画面，纯 Metal 后端 |
| Cidercore + Ciderlight（光影开启，晴天） | 191.9 | 126.5 | 含阴影、水反射、GTAO 与体积雾 |
| Cidercore + Ciderlight（光影开启，雨天） | 160.9 | 103.1 | 叠加雨天水面波纹与大气散射 |

纯 Metal 后端把中位帧率从 95.4 拉到了 215.7，1% low 从 26.5 提到 109.2，哪怕把整套原生光影全打开，中位和 1% low 还是把原版 OpenGL 甩开一大截。

后端总算是顺利接进来了，Java 和 Objective-C 之间也能踏实对话。下一篇继续往渲染管线里走，看看 `cidercore` 怎么把 Minecraft 的 GLSL 着色器自动翻成 MSL 3.0，怎么在 Apple Silicon 的统一内存上避开缓冲抖动，以及怎么用分节间接绘制（`SectionRenderer`）把成千上万个区块压成寥寥几次提交。

---

## 参考资料

1. `cidercore` 源码：`MetalBackend.java`、`MetalNative.java`、`MetalCommandEncoder.java`、`FrameExtension.java` 与原生桥接层 `ciderlight.m`。
2. `cidercore` 扩展契约文档：`cidercore/docs/render-extension-api.md`。
3. 基准数据来源：`ciderlight/README.md`（M1 Pro 1708×960 RD16 丛林场景实测）。
