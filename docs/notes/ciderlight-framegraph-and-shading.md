---
title: 为 Apple Silicon 写一套原生 Metal 光影：Ciderlight 帧图设计与数学推导
comments: true
date: 2026-12-22
description: 拆解 Ciderlight 如何围绕 Apple Silicon TBDR 架构从零设计原生 Metal 光影帧图，并推导 8-bit 连续高光滚降、零量化误差 Alpha 光照编码、GTAO 视野积分、水面坡度方差过滤与 MetalFX 时域抗锯齿。
tags:
  - 研究记录
  - 图形学
  - Metal
  - Minecraft
---

# 为 Apple Silicon 写一套原生 Metal 光影：Ciderlight 帧图设计与数学推导

> [!WARNING]
> **AI 编程与写作提示**
>
> 本文记录的 `cidercore` / `ciderlight` 项目代码与本篇研发分享笔记均由 AI 辅助编程与撰写整理，涉及的源码结构、参数约束与实测数据均取自当前仓库快照，尚未经过完整的人工逐行校对，阅读或复现时请以实际源码为准。

> 有了 `cidercore` 打底的 Metal 后端和 `FrameExtension` 接口，上层光影 `ciderlight` 终于能甩开 OptiFine 和 Iris 那套老包袱，直接顺着 Apple Silicon 的硬件特点写原生 MSL 着色器。这篇笔记顺着一帧画面怎么从无到有画出来，拆一下整套帧图的编排，再把光照阴影、AO 水面和时域抗锯齿里几处好玩的数学设计摊开讲讲。

---

## 一帧的完整帧图（Frame Graph）

在 Retina 高分辨率屏幕上，传统全尺寸延迟渲染那套厚重的 G-Buffer 太吃带宽和显存。`ciderlight` 走的是前向为主、局部延迟合成的混合路子：世界画面先画在可缩放的 `renderScale` 目标上（LOW 档默认 0.67），等光影和后处理全算完，最后再统一放大到窗口分辨率。

下面这张图是整帧各个渲染通道（Render Pass）的先后依赖。

```mermaid
flowchart TD
    Main["主通道：不透明地形 + 实体 (写入 Scene RGBA8 + Depth32F)"] --> Capture["捕获 Terrain / Entity 绘制命令"]
    Main --> Snap["Opaque Snapshot (不透明场景快照)"]
    Snap --> Water["半透明通道：水面波浪 + 屏幕空间反射 SSR"]
    Water --> AO["半分辨率时域 GTAO"]
    Water --> Vol["体积雾与太阳光柱 (16 步射线步进)"]
    Capture --> ShadowNear["近景阴影图 (2048², 112 格) + 透光色图"]
    Capture --> ShadowFar["远景阴影图 (1/4 条带分帧刷新)"]
    ShadowNear --> Comp["Composite 延迟合成 (实体阴影 + 雾 + 调色)"]
    ShadowFar --> Comp
    AO --> Comp
    Vol --> Comp
    Comp --> Up["Upscale + CAS 锐化 / MetalFX Temporal AA"]
    Up --> HUD["第一人称手持物与 2D HUD"]
```

这条帧图里藏着两个挺取巧的工程折中。一个是阴影图通过**捕获并回放**主通道的绘制命令来生成，而且本帧画好的阴影图留到下一帧再采。太阳在天上挪得很慢，晚一帧基本看不出破绽，却把主通道和阴影通道的先后依赖彻底解开了。另一个是既然省掉了厚重的 G-Buffer，后续那些需要分辨像素身份的步骤（比如延迟实体阴影、让 GTAO 绕开细草），就干脆全塞进主场景颜色纹理 `RGBA8` 的 Alpha 通道里传。

---

## 光照模型与 8-bit 管线的三个巧思

### 替换原版固定面阴影

原版 Minecraft 在拼区块网格时，会往顶点颜色里直接乘一套写死的方向明暗系数（`CardinalLighting.DEFAULT`）：顶面 1.0，南北面 0.8，东西面 0.6，底面 0.5，非轴对齐的交叉植物面为 1.0。这套假明暗在没光影时能让方块更有立体感，但一旦叠上真实的太阳光就会穿帮，正对着太阳的东西墙反而可能比背阴的南北墙更暗。

`frame.metal` 的处理很干脆：进着色器后先按法线把 `vanilla_face_shade(n)` 反除掉，还原出干净的原始反照率，再重新算两项光照，一项是太阳或月亮的直射光，另一项是面向天空的半球环境光权重 `sky_face_shade`：

$$
S_{\text{sky}}(\mathbf{n}) = (0.775 + 0.225\, n_y)\bigl(1 + 0.04\,|n_z| - 0.04\,|n_x|\bigr)
$$

算下来顶面吃到 100% 的天空光，垂直墙面大约 77.5%（南北面 0.806、东西面 0.744，保留一点点微弱差别，防止纯阴影里的建筑墙角糊成一片），底面大约 55%。把两套权重直接画到同一个方块上对比，就能看出为什么原版的东西墙更容易和直射阳光打架：

![原版固定面阴影与 Ciderlight 天空半球环境光权重对比](figures/face-shade-comparison.svg)

### 8-bit SDR 下的连续高光滚降

为了省高分辨率下的显存和带宽，主场景缓冲用的是 8-bit 纹理，没上 16-bit 浮点 HDR。麻烦也跟着来了：大太阳直晒在雪地、沙子或浅色石头上，线性亮度很容易冲破 1.0，要是直接 `saturate` 硬截断，亮处就会死白成一块平板，细节全无。

`frame.metal` 里的 `highlight_rolloff` 给它接了一条在拐点 $k = 0.68$ 处一阶导数连续（$C^1$ 连续）的指数压缩曲线：

$$
f(c) =
\begin{cases}
c, & c \le k \\
k + (1 - k)\left(1 - e^{-\frac{c - k}{1 - k}}\right), & c > k
\end{cases}
$$

随手验一下它在 $c = k$ 处的左右导数就能看到接缝有多平滑：

$$
f'(k^-) = 1, \qquad f'(k^+) = \left. (1 - k)\cdot \frac{1}{1 - k}\, e^{-\frac{c - k}{1 - k}} \right|_{c = k} = 1
$$

$c \to +\infty$ 时，$f(c)$ 会渐近趋向 1。把 `highlight_rolloff` 和直接硬截断 `saturate(c) = min(c, 1)` 画在同一张坐标系里，能直观看出差别：拐点 $k = 0.68$ 以下两条曲线完全重合，保持颜色线性不发灰；超过拐点后，硬截断在 $c = 1.0$ 处撞出折角并把所有亮部压平死白，连续高光滚降则把超亮区间平滑收进 `[0.68, 1.0)`，雪地和沙地的层次留住了，整条主渲染目标也不用被迫升到 `RGBA16Float`。

![8-bit SDR 下连续高光滚降与硬截断函数对比](figures/highlight-rolloff-comparison.svg)

### Alpha 通道零量化误差光照编码

`ciderlight` 在主通道里把实体先画出来，实体的太阳阴影则拖到 Composite 阶段再从深度图反算。为了不让躲在洞穴里的实体被室外的太阳阴影错涂成一团黑，Composite 得知道每个实体像素的方块光等级（Minecraft 里是 0 到 15 共 16 级），还得知道它是不是在洞穴里（天空光是否小于 4/15）。

主场景颜色是 `RGBA8`，Alpha 通道刚好有 256 个离散整数刻度（0 到 255）。`frame.metal` 和 `ao.metal` 把这 256 个刻度切成了互不打架的几段，硬是挤出了 6 种像素语义。

| Alpha 浮点区间（对应 8-bit 刻度） | 语义归属 | 用途说明 |
| --- | --- | --- |
| `0.00` 到 `0.44`（`0..112`） | 普通地形 | 记录该像素允许被 GTAO 压暗的比例 |
| `0.47` 附近（`120`） | 细薄植被（草、花、蕨） | 告诉 GTAO 跳过此类像素，防止草丛在地面投出黑斑 |
| `128/255` 到 `173/255`（`128..173`） | 室外实体（天空光 $\ge 4/15$） | 宽度恰好为 45，对应 0..15 方块光，每级占 3 个刻度 |
| `188/255` 到 `233/255`（`188..233`） | 洞穴实体（天空光 $< 4/15$） | 宽度同样为 45，每级方块光占 3 个刻度，解码零量化误差 |
| `0.975`（`249`） | 自发光像素（火焰、发光怪物眼睛） | Composite 跳过阴影与压暗，保持原色常亮 |
| `1.00`（`255`） | 未知光照的原版几何体 | 按默认路径处理 |

把每段实体方块光宽度正好设成 45 步（$15 \times 3 = 45$），`encode_entity_light` 写进 `RGBA8` 再读回来就能做到**零量化误差**，白省一张独立的 G-Buffer 纹理。把这 256 个刻度摊成一条色带，再把室外实体段放大来看，分段边界和步进关系就很直观：

![RGBA8 Alpha 通道 0..255 分段编码与零量化误差示意](figures/alpha-channel-encoding.svg)

---

## 核心视觉效果推导

### 双级阴影与 Anchor 相对精度

太阳阴影拆成了近远两级：近景默认 2048²，管周围 112 格；远景一直拉到雾程，每帧只重绘 1/4 条带，四帧滚完一轮。玩家走动时阴影边缘最怕跟着抖动闪烁，所以阴影投影矩阵直接对齐到世界网格上的一个锚点（Shadow Anchor）来算，不再以世界原点做参考。`FrameData` 把 `camToAnchor` 向量传进着色器，着色器先在相机相对坐标上加上 `camToAnchor`，再乘 `shadowMat`。

染色玻璃、冰块和水这些透光材质还会单独跑一趟 `shadow transmission` 通道，把透射色写进透光图。主通道采阴影时顺带乘上这层颜色，阳光穿过大片彩色玻璃就能在地上投出彩色光斑。

### 屏幕空间 GTAO 与 Minecraft 适配

`ao.metal` 照着 SIGGRAPH 2016 的 Ground-Truth Ambient Occlusion（GTAO）论文从头实现了一遍。对每个像素，沿屏幕空间的几个切片方向（`AO_SLICES = 2`）往两侧各走 `AO_STEPS = 4` 步，找出最大地平线遮挡角 $h_1 \le 0 \le h_2$，再把法线投影到切片平面里的夹角记作 $n$。把遮挡角裁进法线半球后，余弦加权的可见弧度可以直接解析积分出来：

$$
\operatorname{arc}(h, n) = \frac{1}{4}\bigl(-\cos(2h - n) + \cos n + 2h \sin n\bigr)
$$

单个切片的可见度就是 $\operatorname{arc}(h_1, n) + \operatorname{arc}(h_2, n)$。只跑 2 个切片在斜面上容易有估计方差，`ao.metal` 用无遮挡时的解析值 $\operatorname{open}(n) = \cos n + n \sin n$ 做了一步归一化，保证开阔平面不管切片转到哪个角度，结果都严格等于 1。

![屏幕空间 GTAO 地平线积分几何与 Minecraft 适配示意图](figures/gtao-horizon-slice.svg)

直接把标准 GTAO 套进方块世界会有不少违和感，实现里顺着 Minecraft 的几何脾气加了三处改动（右下图展示了其中按 Alpha 掩码分档的搜索半径）。

1. **按像素深度梯度修正采样点**：步进样本落在切片直线上，但经常偏离 texel 中心，直接采样会让掠射角下的开阔地面发灰。这里用中心像素的深度梯度把采样深度平移回精确位置，把灰边消掉了。
2. **基于 Alpha 掩码的差异化遮挡半径**：`AoSceneMask` 从场景 Alpha 通道里认出像素身份，普通地形给 2.0 格搜索半径，实体和生物缩到 `0.5` 格（免得日落时怪物脚边围一圈大黑晕，把真正的方向阴影盖掉），细薄植被直接给 `0.0`，压根不参与遮挡。
3. **自适应分辨率与时域累积**：窗口模式下跑半分辨率，接近 1900 行的高分屏自动降到 1/3 分辨率，再拿上一帧矩阵反投影做时域累积，把每帧旋转切片带来的噪点揉平。

### 水面波浪：黄金角倍频与坡度方差过滤

`water_surface.metal` 用 6 层解析梯度值噪声（Value Noise）叠出水面的法线坡度。每往上一层，频率拉高到 1.85 倍、权重降到 0.8，还拿一个近似黄金角的旋转矩阵逐层转一下基底，省得不同倍频的波纹对齐出难看的网格感。每层里又叠加了一次反向漂移的错位采样，水面看起来就在原地翻涌演化，不像整张贴图一起平移。

高频小波浪到了远处最容易闪成一片刺眼的高光噪点。`water_waves` 会算每个像素在世界空间里覆盖的尺寸 `footprint`，把波长小于约 4 个像素的高频层平滑淡出：

$$
\text{keep}_i = 1 - \operatorname{smoothstep}(0.12\lambda_i,\, 0.35\lambda_i,\, \text{footprint})
$$

滤掉高频波浪后，这部分损失的坡度方差会按 $0.35\, w_i^2 (1 - \text{keep}_i^2)$ 累加进 `w.variance`，最后转成 GGX 微表面高光的粗糙度增量。远处的水面因此会自然过渡成柔和的反光面，既不闪锯齿，看着也符合能量守恒的直觉。下图画出了 6 层倍频随像素覆盖尺寸 `footprint` 逐层淡出、同时坡度方差同步抬升的联动过程：

![水面波浪六层倍频衰减与坡度方差转 GGX 粗糙度对比](figures/water-variance-filtering.svg)

下雨时再叠一层基于抖动网格的同心雨滴涟漪，配上不透明场景快照做屏幕空间反射（SSR）和 Beer-Lambert 深度吸收，整个水面就立起来了。

---

## 时域抗锯齿：接入 MetalFX Temporal

早期的 `ciderlight` 在 0.67 渲染缩放下只靠双线性放大叠一层强度 0.6 的 CAS 锐化，低分辨率边缘和树叶一动起来锯齿、闪烁都很明显。0.3.0 版本接进了 Apple 原生的 **MetalFX Temporal Scaler**，在一个 Pass 里同时干完时域抗锯齿和超分辨率。

要让这套时域缩放器正常工作，得喂给它三样输入。

1. **亚像素投影抖动（Halton 2,3 序列）**：`ProjectionJitter` 维护了一张周期 16 的 Halton(2, 3) 偏移表，经 `ProjectionJitterMixin` 注入到世界和第一人称手持物的投影矩阵里；2D GUI 走自己独立的 `hudProjectionMatrixBuffer`，天然不会跟着抖。
2. **运动矢量（Motion Vector，RG16Float）**：静态地形和相机移动靠当前帧深度图反投影就能算出来，设像素在当前帧和上一帧的归一化设备坐标为 $\text{NDC}_{\text{cur}}$ 和 $\text{NDC}_{\text{prev}}$，两者相减再乘分辨率就是屏幕像素位移；随风摆动的植被则多跑一趟 Motion Pass，把真实顶点位移写进去。
3. **Reactive Mask**：实体、粒子和水面波浪（以及第一人称手持物）目前不算逐物体运动矢量，直接写进 Reactive Mask 让 MetalFX 压低历史帧权重，防止移动时拖出鬼影，代价是这些动态物体本身吃不到时域抗锯齿。

窗口改大小或切换 `renderScale` 时，`MetalFxTemporal` 会重建缩放器并置位 `reset`，防止旧尺寸的历史缓冲串味。

光影怎么“画出来”的聊到这就差不多了。最后一篇我们把镜头切回真机实测数据，拿着 M1 Pro 和 M3 的 CPU/GPU 性能画像来拆拆账：到底哪些 Pass 最烧 GPU，为什么 RD32 降分辨率救不了帧率，为什么走动时 1% low 会掉到 33 FPS，以及 60 Hz 和 120 Hz 目标下抗锯齿该怎么选。

---

## 参考资料

1. `ciderlight` 着色器源码：`frame.metal`、`ao.metal`、`water_surface.metal`、`composite.metal`。
2. `ciderlight` Java 侧编排：`MetalShaders.java`、`ProjectionJitter.java`、`MetalFxTemporal.java`。
3. GTAO 理论参考：Jorge Jimenez 等，*Practical Realtime Strategies for Accurate Indirect Occlusion*（SIGGRAPH 2016 Course）。
