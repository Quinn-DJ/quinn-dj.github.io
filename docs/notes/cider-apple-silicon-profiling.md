---
title: Apple Silicon 性能画像：cidercore 与 ciderlight 的 CPU/GPU 瓶颈拆解与优化实战
comments: true
date: 2026-12-22
description: 基于 Apple M3 实机数据，拆解 cidercore + ciderlight 在 RD16 与 RD32 下的 GPU 分 Pass 耗时、渲染线程 CPU 热点与 GC 暂停，以及 60 Hz 与 120 Hz 预算下的抗锯齿选型权衡。
tags:
  - 研究记录
  - 图形学
  - Metal
  - 性能优化
  - Minecraft
---

# Apple Silicon 性能画像：cidercore 与 ciderlight 的 CPU/GPU 瓶颈拆解与优化实战

> [!WARNING]
> **AI 编程与写作提示**
>
> 本文记录的 `cidercore` / `ciderlight` 项目代码与本篇研发分享笔记均由 AI 辅助编程与撰写整理，涉及的源码结构、参数约束与实测数据均取自当前仓库快照，尚未经过完整的人工逐行校对，阅读或复现时请以实际源码为准。

> 光影跑起来之后，最容易犯的毛病就是凭感觉乱优化：一看帧率低就去砍分辨率，一觉得卡顿就去抠着色器算术。这篇笔记记一下我们在 Apple M3（8 核 CPU / 10 核 GPU / 16 GB 统一内存）上给 `cidercore` 和 `ciderlight` 做性能体检的过程，拿真机数据看清楚三件事：GPU 时间到底烧在哪些 Pass、走动时 1% low 为什么会暴跌到 33 FPS，以及抗锯齿为什么直接淘汰了 MSAA。

---

## 先校准尺子：可复现的 Profiling 体系与口径坑

为了不让每次测出来的数字跟着视角、天气或后台程序乱飘，我们在工作区里固定了一套自动化测试脚本 `dev/cpu-profile.sh` 和固定机位存档 `ref_scene`（正午晴天、固定坐标、关闭垂直同步），每次跑完能拿到四路数据。

| 工具 | 采集内容 | 开启方式 |
| --- | --- | --- |
| Metal GPU Timestamp | 每 Pass 的 GPU 耗时（`ms/submit`） | `-Dciderlight.gpuProfile=true` |
| `HitchTrace` | 渲染线程 CPU 占比、7 类原生命令编码耗时、上传量、GPU 等待 | `-Pdebug=true` |
| JFR（1 ms 采样） | Java 与 FFM 跨界方法级 self time、GC 暂停与堆峰值 | `jcmd <pid> JFR.start` |
| 内置 Bench | 帧时间中位数、均值与 1% low | `-Pbench=<秒>` |

这套计时本身几乎不拖后腿。在 RD16 同场景下开关 `-Pdebug`，中位帧率分别是 118.9 和 119.3 FPS，算下来单帧计时开销只有大约 0.01 ms。

> [!WARNING]
> **macOS 窗口模式的口径陷阱**
>
> 测着测着我们踩到一个很隐蔽的坑：在开发机 1708×960 窗口模式下，`renderScale` 从 0.67 调到 0.85 再调到 1.0，帧率全都死死钉在 117 到 120 FPS，反而不如全屏 2940×1846 跑出来的 132.5 FPS。翻完 `HitchTrace` 才发现，窗口模式下每秒有将近一半的帧处于 `not presented` 状态，FPS 被系统窗口合成路径锁住了天花板。所以评估真实玩家帧率必须看全屏数据，窗口模式只适合用来看分 Pass 的相对变化。

---

## GPU 画像：RD16 与 RD32 是两类完全不同的瓶颈

### RD16 全屏（2940×1846）：像素缩放是最大杠杆

在 16 GB 内存的 Mac 上，视距 16 区块（RD16）是比较稳妥的日常档位。开全套光影（LOW 画质），把默认 `renderScale = 0.67` 和原生 `1.00` 的全屏成绩摆在一起看，差距很直观。

| Render Scale | 中位 FPS | 平均 FPS | 1% low FPS | 渲染线程 CPU 占比 | GPU 每提交耗时（近似） |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.67（Auto / LOW） | 132.5 | 130.2 | 99.3 | 23%–25% | 8.6–8.9 ms |
| 1.00（原生分辨率） | 79.1 | 77.9 | 51.0 | 20% | 12.9–13.4 ms |

再把单帧拆到每个 Pass（单位 ms/submit），就能一眼看出分辨率到底涨在了谁头上。

```mermaid
xychart-beta
    title "RD16 全屏 2940x1846 各 Pass GPU 耗时对比 (ms/submit)"
    x-axis ["Main frag", "Composite", "AO", "Volumetric", "Upscale", "Main vert", "Shadow vert", "Far shadow vert", "Shadow frag+trans"]
    y-axis "GPU 耗时 (ms)" 0 --> 3.2
    bar [1.5, 0.9, 1.1, 0.7, 0.4, 1.3, 1.1, 0.6, 0.6]
    bar [2.9, 2.0, 1.3, 0.7, 0.0, 1.5, 1.1, 0.6, 0.6]
```

图里前一组柱子是 `0.67`，后一组是 `1.00`，两条规律非常醒目。

1. **像素相关 Pass 几乎跟着像素数翻倍**：`Main (fragment)` 从 1.5 ms 涨到 2.9 ms，`composite` 从 0.9 ms 涨到 2.0 ms。哪怕 1.0 档省掉了 0.4 ms 的 `upscale`，总 GPU 耗时还是多出约 4.6 ms，直接跌出 120 Hz 的 8.3 ms 预算。
2. **阴影是跟分辨率无关的固定开销**：近景阴影顶点（1.1 ms）、远景阴影顶点（0.6 ms）加上阴影片元和透光色图（0.6 ms），合起来大概 2.3–2.5 ms，不管怎么调分辨率都纹丝不动。想在 RD16 下给 120 Hz 多挤点余量，缩阴影距离、调刷新频率，比继续砍分辨率划算得多。毕竟阴影投射体的覆盖面积和阴影距离 $d$ 成平方关系：

$$
A_{\text{caster}} \propto d^2
$$

把默认 `shadowDistance` 从 112 格收紧到 96 格，投射体面积就能少大约 $1 - (96/112)^2 \approx 26.5\%$；要是收到 80 格，能少掉将近一半（约 $49.0\%$）。

### RD32 压力场景：降分辨率救不了 Vertex-Bound

把视距一口气拉到 32 区块（RD32，半径 512 格，4225 个区块），画风就完全变了。全屏 0.67 关掉垂直同步，中位帧率掉到 69.9 FPS（平均 66.0，1% low 45.6）。要是开着 60 Hz 垂直同步，单帧只要一超过 16.7 ms 就会直接掉档到 30 FPS。

拆开 RD32 的分 Pass 耗时一看，大头出乎意料地不在片元上。

| Pass | 常规地形（ms） | 水面 + 树林场景（ms） | 瓶颈属性 |
| --- | ---: | ---: | --- |
| Main (vertex) | 5.27 | 1.42 | RD32 常规地形最大单项，顶点受限 |
| Main (fragment) | 2.44 | 2.46 | 地形着色、阴影 PCF 与 AO |
| far shadow map (vertex) | 2.31 | 2.40 | 远景雾阴影，1/4 条带/帧 |
| shadow map (vertex) | 1.58 | 1.15 | 近景阴影 2048² |
| Main (translucent, fragment) | — | 4.42 | 水面着色 + 屏幕空间反射追踪 |
| AO (GTAO) | 1.17 | 1.20 | 400 行半分辨率 |
| composite | 1.03 | 2.04 | 雾、光柱、折射与调色 |
| volumetric | 0.90 | 0.71 | 体积雾 16 步步进 |

常规地形里，主地形顶点（5.27–6.2 ms）加上近远阴影顶点（约 3.9 ms）就吃掉了快 10 ms。我们试着把 `renderScale` 从 67% 狠心砍到 50%，`Main (fragment)` 确实从 2.44 ms 降到 1.73 ms，可 `Main (vertex)` 照样稳稳占着 5.96 ms，整帧总共才省了 0.3 ms。RD32 常规场景已经实打实撞进了**顶点受限（Vertex-Bound）**区间，真正能把耗时压下去的办法只有远景区块 LOD，这也是 `cidercore` 在 API v3 提前把 `SectionRenderer` 做好铺路的原因。

换到大片水面场景，瓶颈又立马切成了**片元受限（Fragment-Bound）**：水半透明 Pass（4.42 ms）叠上带水折射的 Composite（2.04 ms）一共吃掉 6.46 ms。把设置里的 `Water Reflections` 关掉后，这两项立刻跌回 0.13 ms 和 0.67 ms，当场省出好几毫秒。

---

## CPU 画像：为什么走动时 1% low 掉到 33.9 FPS

看完 GPU 再看渲染线程 CPU，四个场景摆在一张表里，问题一下就露出来了。

| 场景 | 帧时间 | 渲染线程 CPU | CPU 占渲染线程比例 | Section 列表长度 | 备注 |
| --- | ---: | ---: | ---: | ---: | --- |
| RD16，光影关 | 3.9 ms | 1.0–1.15 ms | 26%–30% | 606 | 纯 Metal 后端极轻 |
| RD32，光影关 | 5.1–5.3 ms | 2.6–3.2 ms | 51%–58% | 2227 | 随区块数线性增长 |
| RD32，光影开（静态） | 9.4–10.3 ms | 3.5–5.5 ms | 37%–53% | 3245 | 其中 1011 段只为投影 |
| RD32，光影开（走动） | 12.2 ms | 9.4 ms | 71%–78% | 随加载变化 | 1% low 跌至 33.9 FPS |

原地站着不动时，渲染线程 CPU 耗时 3.5–5.5 ms，还算宽裕；玩家只要往前一走，渲染线程立马冲到 9.4 ms，直接把 120 Hz 的 8.3 ms 预算打穿。拿着 JFR 1 ms 采样和 `HitchTrace` 顺藤摸瓜，几个罪魁祸首按耗时排得明明白白。

| 排序 | 热点来源 | JFR 占比 / 实测耗时 | 根因与优化方向 |
| --- | --- | --- | --- |
| 1 | `ShadowCasterSweep.sweep`（`ciderlight`） | 12.5% / 单次 9.75 ms | RD32 下对 65×65×24（约 10 万格）做全量扫描，每跨 1 个方块触发一次（走动时 4.3 次/秒），单次峰值叠加到 12 ms 帧上直接变成 22 ms 卡顿；应改为增量更新或降频 |
| 2 | 原版逐段装配（`UberGpuBuffer.getAllocation` 等） | 9.8% + 3.4% + 3.0% / 约 0.5–1.0 ms/帧 | `HashMap.getNode` 查表与每段每层一次的顶点格式绑定查询；可用轻量 Mixin 缓存掉大头 |
| 3 | 逐段绘制编码碎片化（`passDrawIndexedIndirect` + `passDrawSectionsCulled`） | 5.6% + 4.0% / 合计 0.4–0.9 ms/帧 | 见下文碎片化分析；长期解法是引入 `MTLIndirectCommandBuffer`（ICB）缓存 |
| 4 | JVM GC 暂停 | 32 秒内 68 次、合计 565 ms（中位 6.2 ms） | 原版每帧重建 6700 个 `RenderSectionBufferSlice` 与 3245 个 `ChunkSectionInfo`，叠加绘制捕获 record 分配；复用对象池可明显改善 1% low |

### 逐段编码碎片化：为什么 3 层地形被切成了 166 次 Draw

排在第三的碎片化问题挺有意思。RD32 开光影时，区块列表里一共挂着 3,245 个 Section，但其中 1,011 个其实根本不在主相机视野里，留着它们纯粹是为了给太阳投阴影（`casterOnlySections`）。

主通道画三层地形时，得把这 1,011 个纯投影段跳过去。过滤扫描本身飞快，只占约 0.05 ms。麻烦在于这些纯投影段东一块西一块地穿插在列表里，把原本连续的 3 段间接绘制切碎成了 **166 段短绘制**。Metal 又没有原生的多段间接绘制循环接口，底层只好挨个去调 `drawIndexedPrimitives:`，一次调用大概 130 ns，3,245 条攒下来就吃掉 0.42 ms/帧，阴影通道也同样挨了一刀。想把这笔开销再压低一个数量级，后面得上 `MTLIndirectCommandBuffer`（ICB），把整组命令直接缓存在 GPU 里。

![RD32 开光影时纯投影段打断连续间接绘制导致碎片化的示意图](figures/section-draw-fragmentation.svg)

---

## 抗锯齿（AA）选型权衡：60 Hz 与 120 Hz 的分水岭

在 RD16 全屏 0.67 缩放下，不少反馈都说画面锯齿太扎眼。实际放大排查后，锅不能全甩给 0.67 对应的 45% 像素数（全屏 2940×1846 乘 0.67 还有 1969×1237，像素其实并不少）。更直接的推手是 `upscale_fragment` 里默认开着 `UPSCALE_SHARPNESS = 0.6` 的 CAS 锐化，低分辨率放大留下的阶梯边被高强度锐化一拉对比度，锯齿立刻变得格外刺眼；再加上树叶和草这类 Alpha-Tested 方块一走动就闪个不停，观感自然不好。

我们把五种候选方案拉到同一张表里算了笔账。

| 方案 | 解决的问题 | 全屏额外 GPU 成本 | 架构代价与取舍 |
| --- | --- | --- | --- |
| 拉高 `renderScale` 至 1.0 | 减少放大锯齿 | +4.6 ms（132 → 79 FPS） | 120 Hz 直接出局，且不治树叶闪烁 |
| 降低 CAS（0.6 → 0.2）+ FXAA | 静态几何边缘平滑 | 约 0.2–0.3 ms | 最便宜，但暗部和远景略糊，不治闪烁 |
| SMAA 1x | 边缘检测更干净 | 约 0.6–1.0 ms | 0.67 缩放下仍能守住 120 Hz，但需要预计算查找纹理，仍不治闪烁 |
| MSAA 4x | 硬件几何抗锯齿 | TBDR 片上带宽较小 | 与混合延迟帧图冲突：AO、SSR、雾和 Composite 都要读深度，MSAA 需额外 Resolve 颜色和深度，且在 0.67 缩放下会被放大步骤抵消，明确淘汰 |
| MetalFX Temporal（TAA + 超分） | 锯齿、树叶闪烁与低分辨率超分一并治本 | 约 5–6 ms（2940×1846） | 定位 60 Hz 档；需要投影 Jitter、深度/植被 Motion Vector 与 Reactive Mask |

最后干脆分两档让玩家自己选。默认关掉 Temporal AA，保住 0.67 档稳跑 120 Hz，同时建议把 CAS 锐化调低一点缓和边缘锯齿；要是更看重画面稳当、能接受 60 Hz 档位，在设置页里一键打开 `ciderlight` 0.3.0 自带的 MetalFX Temporal，就能直接拿到不闪树叶的时域抗锯齿加超分效果。

---

## 小结

四篇写完，回头看从 `cidercore` 到 `ciderlight` 这一整趟折腾，其实每一步都是顺着 Apple Silicon 的硬件脾气在做取舍。

- 接进 Minecraft 26.3 时，靠 `renderpearl` 和 Java 25 FFM 把底层边界压薄，把跨界开销和 ObjC 内存生命周期先管踏实。
- 往管线里走，用 SPIRV-Cross 兜住原版和资源包兼容，再靠共享块池和 `SectionRenderer` 把统一内存的优势吃出来。
- 写上层光影时，绕开高分辨率 G-Buffer 的带宽坑，靠 Alpha 通道零误差编码、连续高光滚降和坡度方差过滤，在 8-bit 管线上硬是抠出了不错的画面表现。
- 调性能时死守真机数据不靠猜，拿 GPU Timestamp、HitchTrace 和 JFR 把顶点瓶颈与水面 SSR 热点，连带投射体全量扫描和 GC 暂停，一个个揪出来按轻重缓急处理。

---

## 参考资料

1. RD16 GPU 基线文档：`docs/perf/ciderlight-rd16-gpu-profile.md`。
2. RD32 压力场景画像：`docs/perf/ciderlight-rd32-profile.md`。
3. 渲染线程 CPU 与 JFR 剖析：`docs/perf/core-light-cpu-profile.md`。
4. 抗锯齿选型与 MetalFX 评估：`docs/anti-aliasing-options.md`。
