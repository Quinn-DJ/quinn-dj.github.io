#!/usr/bin/env node
/**
 * 生成 Ciderlight 笔记中的函数对比矢量图：
 *
 *   node tools/figures/build-cider-figures.js
 *
 * 1. 8-bit SDR 下连续高光滚降 highlight_rolloff(c) 与硬截断 saturate(c) 对比
 * 2. 原版固定面阴影 CardinalLighting 与 Ciderlight sky_face_shade(n) 对比
 * 3. 屏幕空间 GTAO 地平线积分几何与 Minecraft 适配示意图
 * 4. 水面波浪：6 层倍频 keep_i 衰减与 GGX 坡度方差补偿
 * 5. RGBA8 Alpha 通道 0..255 分段编码与零量化误差示意
 * 6. Apple Silicon TBDR 清屏合并（Pending Clear Coalescing）对比
 * 7. RD32 逐段编码碎片化：3 层地形被切碎为 166 次 Draw
 */

const fs = require('fs');
const path = require('path');

const FIG_DIR = path.join(__dirname, '../../docs/notes/figures');
fs.mkdirSync(FIG_DIR, {recursive: true});

const FONT = "'LXGW WenKai','LXGW WenKai Screen','PingFang SC','Noto Sans SC',ui-sans-serif,-apple-system,Arial,sans-serif";
const MONO = "'LXGW WenKai Mono','LXGW WenKai',ui-monospace,SFMono-Regular,Menlo,Consolas,monospace";

const STYLE = `
    .bg-band{fill:#3f51b5;opacity:.055}
    .axis{stroke:#5f6368;stroke-width:1.6;fill:none}
    .grid{stroke:#b8bdc5;stroke-width:0.8;fill:none;opacity:.55}
    .ref-linear{stroke:#8c939e;stroke-width:1.4;fill:none;stroke-dasharray:5 5}
    .asymptote{stroke:#2e7d32;stroke-width:1.4;fill:none;stroke-dasharray:6 5}
    .curve-clamp{stroke:#d17a22;stroke-width:2.3;fill:none;stroke-dasharray:8 5;stroke-linecap:round;stroke-linejoin:round}
    .curve-rolloff{stroke:#3f51b5;stroke-width:2.8;fill:none;stroke-linecap:round;stroke-linejoin:round}
    .guide{stroke:#6b7280;stroke-width:1.2;fill:none;stroke-dasharray:4 4}
    .legend-box{fill:#ffffff;fill-opacity:.92;stroke:#d1d5db;stroke-width:1.1}
    .text{fill:#1f2330;font-family:${FONT};font-size:14px;font-weight:500;text-anchor:middle;dominant-baseline:central}
    .small{fill:#3c4043;font-family:${FONT};font-size:12.5px;font-weight:500;text-anchor:middle;dominant-baseline:central}
    .label{fill:#1f2330;font-family:${FONT};font-size:13.5px;font-weight:600}
    .note{fill:#3c4043;font-family:${FONT};font-size:12.5px;font-weight:500}
    .note-accent{fill:#3f51b5;font-family:${FONT};font-size:12.5px;font-weight:600}
    .note-warn{fill:#b85d12;font-family:${FONT};font-size:12.5px;font-weight:600}
    .mono{fill:#1f2330;font-family:${MONO};font-size:12.5px;font-weight:500}
    .dot-knee{fill:#3f51b5;stroke:#ffffff;stroke-width:1.8}
    .dot-corner{fill:#d17a22;stroke:#ffffff;stroke-width:1.8}
    .arrow-head{fill:#5f6368}
    @media (prefers-color-scheme: dark){
      .bg-band{fill:#9fa8da;opacity:.08}
      .axis{stroke:#b0b5bf}
      .grid{stroke:#69707f;opacity:.45}
      .ref-linear{stroke:#8b92a0}
      .asymptote{stroke:#81c784}
      .curve-clamp{stroke:#ffb74d}
      .curve-rolloff{stroke:#9fa8da}
      .guide{stroke:#9aa1ae}
      .legend-box{fill:#1e2128;fill-opacity:.92;stroke:#424856}
      .text,.label,.mono{fill:#e8eaf6}
      .small,.note{fill:#c7cad6}
      .note-accent{fill:#9fa8da}
      .note-warn{fill:#ffb74d}
      .dot-knee{fill:#9fa8da;stroke:#1e2128}
      .dot-corner{fill:#ffb74d;stroke:#1e2128}
      .arrow-head{fill:#b0b5bf}
    }`;

function fixed(v) {
  return Number(v.toFixed(2));
}

function polyline(points, className, extra = '') {
  const data = points.map(([x, y]) => `${fixed(x)},${fixed(y)}`).join(' ');
  return `  <polyline class="${className}" points="${data}" ${extra}/>\n`;
}

function buildHighlightRolloff() {
  const width = 820;
  const height = 430;
  const left = 72;
  const right = 770;
  const top = 38;
  const bottom = 368;

  const cMin = 0;
  const cMax = 2.5;
  const yMin = 0;
  const yMax = 1.25;
  const k = 0.68;

  const X = (c) => left + (c - cMin) / (cMax - cMin) * (right - left);
  const Y = (y) => bottom - (y - yMin) / (yMax - yMin) * (bottom - top);
  const rolloff = (c) => (c <= k ? c : k + (1 - k) * (1 - Math.exp(-(c - k) / (1 - k))));

  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"
  viewBox="0 0 ${width} ${height}" role="img" aria-label="8-bit SDR 下连续高光滚降函数与硬截断 saturate 函数对比图">
  <style>${STYLE}
  </style>
  <defs>
    <marker id="axis-arrow" viewBox="0 0 10 10" refX="8.5" refY="5"
      markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M0,1 L10,5 L0,9 z" class="arrow-head"/>
    </marker>
    <clipPath id="plot-area">
      <rect x="${left}" y="${top}" width="${right - left}" height="${bottom - top}"/>
    </clipPath>
  </defs>\n`;

  // Shaded rolloff compression range y in [0.68, 1.0]
  svg += `  <rect class="bg-band" x="${left}" y="${fixed(Y(1.0))}" width="${right - left}" height="${fixed(Y(k) - Y(1.0))}"/>\n`;

  // Grid lines
  for (const c of [0.5, 1.0, 1.5, 2.0, 2.5]) {
    const x = fixed(X(c));
    svg += `  <line class="grid" x1="${x}" y1="${top}" x2="${x}" y2="${bottom}"/>\n`;
    svg += `  <text class="small" x="${x}" y="${bottom + 20}">${c.toFixed(1)}</text>\n`;
  }
  svg += `  <text class="small" x="${left}" y="${bottom + 20}">0</text>\n`;

  for (const y of [0.25, 0.5, 0.75, 1.0, 1.25]) {
    const py = fixed(Y(y));
    svg += `  <line class="grid" x1="${left}" y1="${py}" x2="${right}" y2="${py}"/>\n`;
    svg += `  <text class="small" x="${left - 24}" y="${py}">${y.toFixed(2)}</text>\n`;
  }

  // Axes
  svg += `  <line class="axis" x1="${left}" y1="${bottom}" x2="${right + 12}" y2="${bottom}" marker-end="url(#axis-arrow)"/>\n`;
  svg += `  <line class="axis" x1="${left}" y1="${bottom}" x2="${left}" y2="${top - 12}" marker-end="url(#axis-arrow)"/>\n`;
  svg += `  <text class="label" x="${right - 115}" y="${bottom + 44}">输入线性亮度 c</text>\n`;
  svg += `  <text class="label" x="${left + 12}" y="${top - 14}">输出 SDR 亮度 f(c)</text>\n`;

  // Asymptote y = 1.0
  svg += `  <line class="asymptote" x1="${left}" y1="${fixed(Y(1.0))}" x2="${right}" y2="${fixed(Y(1.0))}"/>\n`;
  svg += `  <text class="note" x="${right - 132}" y="${fixed(Y(1.0)) - 10}">8-bit 上限 y = 1.0</text>\n`;

  // Uncompressed linear reference y = c (up to y = 1.25)
  svg += `  <line class="ref-linear" x1="${fixed(X(0))}" y1="${fixed(Y(0))}" x2="${fixed(X(1.25))}" y2="${fixed(Y(1.25))}" clip-path="url(#plot-area)"/>\n`;
  svg += `  <text class="note" x="${fixed(X(1.27))}" y="${fixed(Y(1.20))}">未压缩 y = c</text>\n`;

  // Knee guides at c = k = 0.68
  const kx = fixed(X(k));
  const ky = fixed(Y(k));
  svg += `  <line class="guide" x1="${kx}" y1="${bottom}" x2="${kx}" y2="${ky}"/>\n`;
  svg += `  <line class="guide" x1="${left}" y1="${ky}" x2="${kx}" y2="${ky}"/>\n`;
  svg += `  <text class="note-accent" x="${kx}" y="${bottom + 38}" text-anchor="middle">k = 0.68</text>\n`;

  // Curve 1: Hard clamp saturate(c) = min(c, 1)
  const clampPts = [
    [X(0), Y(0)],
    [X(1.0), Y(1.0)],
    [X(cMax), Y(1.0)],
  ];
  svg += polyline(clampPts, 'curve-clamp', 'clip-path="url(#plot-area)"');

  // Curve 2: Continuous highlight_rolloff(c)
  const rolloffPts = [];
  for (let i = 0; i <= 400; i++) {
    const c = cMin + (cMax - cMin) * i / 400;
    rolloffPts.push([X(c), Y(rolloff(c))]);
  }
  svg += polyline(rolloffPts, 'curve-rolloff', 'clip-path="url(#plot-area)"');

  // Key markers
  svg += `  <circle class="dot-knee" cx="${kx}" cy="${ky}" r="4.8"/>\n`;
  svg += `  <circle class="dot-corner" cx="${fixed(X(1.0))}" cy="${fixed(Y(1.0))}" r="4.8"/>\n`;

  // Callout annotations
  // 1. Knee point callout
  svg += `  <line class="guide" x1="${kx + 6}" y1="${ky + 4}" x2="${kx + 56}" y2="${ky + 34}"/>\n`;
  svg += `  <text class="note-accent" x="${kx + 62}" y="${ky + 34}">拐点 (0.68, 0.68)</text>\n`;
  svg += `  <text class="note" x="${kx + 62}" y="${ky + 52}">左右导数均为 1，平滑衔接</text>\n`;

  // 2. Hard clamp corner callout
  const cx1 = fixed(X(1.0));
  const cy1 = fixed(Y(1.0));
  svg += `  <line class="guide" x1="${cx1 - 4}" y1="${cy1 - 6}" x2="${cx1 - 36}" y2="${cy1 - 30}"/>\n`;
  svg += `  <text class="note-warn" x="${cx1 - 218}" y="${cy1 - 38}">硬截断折角：c &gt; 1 全部压平死白</text>\n`;

  // 3. Compression band label on the right
  svg += `  <text class="note-accent" x="${fixed(X(1.62))}" y="${fixed(Y(0.84))}">高光压缩区 [0.68, 1.0)</text>\n`;
  svg += `  <text class="note" x="${fixed(X(1.62))}" y="${fixed(Y(0.76))}">保留雪地、沙地亮部层次</text>\n`;

  // Legend box in bottom-right empty area
  const lx = 468;
  const ly = 248;
  const lw = 282;
  const lh = 98;
  svg += `  <rect class="legend-box" x="${lx}" y="${ly}" width="${lw}" height="${lh}" rx="8"/>\n`;

  svg += `  <line class="curve-rolloff" x1="${lx + 16}" y1="${ly + 24}" x2="${lx + 52}" y2="${ly + 24}"/>\n`;
  svg += `  <text class="note" x="${lx + 62}" y="${ly + 28}">highlight_rolloff(c)（连续高光滚降）</text>\n`;

  svg += `  <line class="curve-clamp" x1="${lx + 16}" y1="${ly + 52}" x2="${lx + 52}" y2="${ly + 52}"/>\n`;
  svg += `  <text class="note" x="${lx + 62}" y="${ly + 56}">saturate(c) = min(c, 1)（硬截断）</text>\n`;

  svg += `  <line class="ref-linear" x1="${lx + 16}" y1="${ly + 79}" x2="${lx + 52}" y2="${ly + 79}"/>\n`;
  svg += `  <text class="note" x="${lx + 62}" y="${ly + 83}">y = c（线性原值参考）</text>\n`;

  svg += `</svg>\n`;
  const outPath = path.join(FIG_DIR, 'highlight-rolloff-comparison.svg');
  fs.writeFileSync(outPath, svg, 'utf8');
  console.log('Generated:', outPath, `(${Buffer.byteLength(svg, 'utf8')} bytes)`);
}

buildHighlightRolloff();

function shadeColor(factor) {
  const base = [240, 234, 222];
  const r = Math.round(base[0] * factor);
  const g = Math.round(base[1] * factor);
  const b = Math.round(base[2] * factor);
  return `rgb(${r},${g},${b})`;
}

function isoCube(cx, cy, s, faces) {
  const dx = s * Math.cos(Math.PI / 6);
  const dy = s * Math.sin(Math.PI / 6);

  // Vertices around center (cx, cy) which is the front-middle vertex
  const c = [cx, cy];
  const t = [cx, cy - s];
  const l = [cx - dx, cy - dy];
  const r = [cx + dx, cy - dy];
  const bl = [cx - dx, cy + dy];
  const br = [cx + dx, cy + dy];
  const b = [cx, cy + s];

  const poly = (pts) => pts.map(([x, y]) => `${fixed(x)},${fixed(y)}`).join(' ');

  // Top face (+Y): t -> r -> c -> l
  // Left face (±Z, 南北): l -> c -> b -> bl
  // Right face (±X, 东西): c -> r -> br -> b
  let out = '';
  out += `  <polygon points="${poly([t, r, c, l])}" fill="${shadeColor(faces.top)}" class="cube-edge"/>\n`;
  out += `  <polygon points="${poly([l, c, b, bl])}" fill="${shadeColor(faces.ns)}" class="cube-edge"/>\n`;
  out += `  <polygon points="${poly([c, r, br, b])}" fill="${shadeColor(faces.ew)}" class="cube-edge"/>\n`;

  // Face value labels (always dark ink on light stone faces for crisp readability in both light & dark themes)
  out += `  <text class="cube-lbl" x="${fixed(cx)}" y="${fixed(cy - s * 0.56)}">顶面 +Y</text>\n`;
  out += `  <text class="cube-val" x="${fixed(cx)}" y="${fixed(cy - s * 0.36)}">${faces.topText}</text>\n`;

  out += `  <text class="cube-lbl" x="${fixed(cx - dx * 0.50)}" y="${fixed(cy + dy * 0.20)}">南北 ±Z</text>\n`;
  out += `  <text class="cube-val" x="${fixed(cx - dx * 0.50)}" y="${fixed(cy + dy * 0.62)}">${faces.nsText}</text>\n`;

  out += `  <text class="cube-lbl" x="${fixed(cx + dx * 0.50)}" y="${fixed(cy + dy * 0.20)}">东西 ±X</text>\n`;
  out += `  <text class="cube-val" x="${fixed(cx + dx * 0.50)}" y="${fixed(cy + dy * 0.62)}">${faces.ewText}</text>\n`;

  // Bottom face chip underneath
  const chipY = cy + s + 22;
  out += `  <rect x="${fixed(cx - 58)}" y="${fixed(chipY - 12)}" width="116" height="24" rx="12" fill="${shadeColor(faces.bottom)}" class="cube-edge"/>\n`;
  out += `  <text class="cube-bot" x="${fixed(cx)}" y="${fixed(chipY + 1)}">底面 -Y：${faces.bottomText}</text>\n`;
  return out;
}

function buildFaceShadeComparison() {
  const width = 820;
  const height = 470;

  const extraStyle = `
    .panel{fill:#f8f9fc;stroke:#d8dde6;stroke-width:1.1}
    .cube-edge{stroke:#4a4e5a;stroke-width:1.25;stroke-linejoin:round}
    .cube-lbl{fill:#262934;font-family:${FONT};font-size:12px;font-weight:500;text-anchor:middle;dominant-baseline:central}
    .cube-val{fill:#11131a;font-family:${MONO};font-size:13.5px;font-weight:700;text-anchor:middle;dominant-baseline:central}
    .cube-bot{fill:#ffffff;font-family:${FONT};font-size:12px;font-weight:600;text-anchor:middle;dominant-baseline:central}
    .title{fill:#1f2330;font-family:${FONT};font-size:15px;font-weight:700;text-anchor:middle}
    .sub{fill:#4b5563;font-family:${FONT};font-size:12.5px;font-weight:500;text-anchor:middle}
    .bar-bg{fill:#e5e8f0}
    .bar-vanilla{fill:#d17a22}
    .bar-cider{fill:#3f51b5}
    .bar-lbl{fill:#1f2330;font-family:${FONT};font-size:13px;font-weight:600;text-anchor:end;dominant-baseline:central}
    .bar-num{fill:#3c4043;font-family:${MONO};font-size:12px;font-weight:600;dominant-baseline:central}
    .flow-arrow{stroke:#3f51b5;stroke-width:2.2;fill:none}
    .flow-head{fill:#3f51b5}
    .badge-warn{fill:#b85d12;font-family:${FONT};font-size:12px;font-weight:600;text-anchor:middle}
    .badge-ok{fill:#2e7d32;font-family:${FONT};font-size:12px;font-weight:600;text-anchor:middle}
    @media (prefers-color-scheme: dark){
      .panel{fill:#232731;stroke:#3b4150}
      .cube-edge{stroke:#2a2e38}
      .title{fill:#e8eaf6}
      .sub{fill:#b8becd}
      .bar-bg{fill:#323746}
      .bar-vanilla{fill:#ffb74d}
      .bar-cider{fill:#9fa8da}
      .bar-lbl{fill:#e8eaf6}
      .bar-num{fill:#c7cad6}
      .flow-arrow{stroke:#9fa8da}
      .flow-head{fill:#9fa8da}
      .badge-warn{fill:#ffb74d}
      .badge-ok{fill:#81c784}
    }`;

  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"
  viewBox="0 0 ${width} ${height}" role="img" aria-label="原版固定面阴影与 Ciderlight 天空半球环境光权重对比图">
  <style>${STYLE}${extraStyle}
  </style>
  <defs>
    <marker id="flow-arrow-head" viewBox="0 0 10 10" refX="8.5" refY="5"
      markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M0,1 L10,5 L0,9 z" class="flow-head"/>
    </marker>
  </defs>\n`;

  // Top two panels
  svg += `  <rect class="panel" x="20" y="18" width="335" height="252" rx="12"/>\n`;
  svg += `  <rect class="panel" x="465" y="18" width="335" height="252" rx="12"/>\n`;

  svg += `  <text class="title" x="187.5" y="45">原版 CardinalLighting.DEFAULT</text>\n`;
  svg += `  <text class="badge-warn" x="187.5" y="65">东西面偏暗 25%，叠太阳光易穿帮</text>\n`;

  svg += `  <text class="title" x="632.5" y="45">Ciderlight sky_face_shade(n)</text>\n`;
  svg += `  <text class="badge-ok" x="632.5" y="65">立面仅差 7.7%，保留棱角不抢直射光</text>\n`;

  // Isometric cubes
  svg += isoCube(187.5, 160, 66, {
    top: 1.0, topText: '1.00',
    ns: 0.80, nsText: '0.80',
    ew: 0.60, ewText: '0.60',
    bottom: 0.50, bottomText: '0.50',
  });

  svg += isoCube(632.5, 160, 66, {
    top: 1.0, topText: '1.000',
    ns: 0.806, nsText: '0.806',
    ew: 0.744, ewText: '0.744',
    bottom: 0.55, bottomText: '0.550',
  });

  // Middle conversion arrow
  svg += `  <line class="flow-arrow" x1="366" y1="154" x2="452" y2="154" marker-end="url(#flow-arrow-head)"/>\n`;
  svg += `  <text class="sub" x="410" y="138">反除原版</text>\n`;
  svg += `  <text class="sub" x="410" y="174">重算半球光</text>\n`;

  // Bottom bar comparison panel
  svg += `  <rect class="panel" x="20" y="286" width="780" height="166" rx="12"/>\n`;
  svg += `  <text class="label" x="40" y="312">各朝向面亮度权重对比（范围 0 ~ 1）</text>\n`;

  // Mini legend for bars
  svg += `  <rect class="bar-vanilla" x="470" y="301" width="14" height="10" rx="2"/>\n`;
  svg += `  <text class="note" x="490" y="310">原版固定面阴影</text>\n`;
  svg += `  <rect class="bar-cider" x="598" y="301" width="14" height="10" rx="2"/>\n`;
  svg += `  <text class="note" x="618" y="310">Ciderlight sky_face_shade</text>\n`;

  const rows = [
    { name: '顶面 (+Y)', v: 1.00, c: 1.000 },
    { name: '南北面 (±Z)', v: 0.80, c: 0.806 },
    { name: '东西面 (±X)', v: 0.60, c: 0.744 },
    { name: '底面 (-Y)', v: 0.50, c: 0.550 },
  ];

  const barX = 148;
  const barMaxW = 540;
  rows.forEach((row, idx) => {
    const y0 = 330 + idx * 29;
    svg += `  <text class="bar-lbl" x="${barX - 14}" y="${y0 + 10}">${row.name}</text>\n`;

    // Vanilla bar
    svg += `  <rect class="bar-bg" x="${barX}" y="${y0}" width="${barMaxW}" height="9" rx="4.5"/>\n`;
    svg += `  <rect class="bar-vanilla" x="${barX}" y="${y0}" width="${fixed(barMaxW * row.v)}" height="9" rx="4.5"/>\n`;
    svg += `  <text class="bar-num" x="${fixed(barX + barMaxW * row.v + 8)}" y="${y0 + 4.5}">${row.v.toFixed(2)}</text>\n`;

    // Ciderlight bar
    svg += `  <rect class="bar-bg" x="${barX}" y="${y0 + 11}" width="${barMaxW}" height="9" rx="4.5"/>\n`;
    svg += `  <rect class="bar-cider" x="${barX}" y="${y0 + 11}" width="${fixed(barMaxW * row.c)}" height="9" rx="4.5"/>\n`;
    svg += `  <text class="bar-num" x="${fixed(barX + barMaxW * row.c + 8)}" y="${y0 + 15.5}">${row.c.toFixed(3)}</text>\n`;
  });

  svg += `</svg>\n`;
  const outPath = path.join(FIG_DIR, 'face-shade-comparison.svg');
  fs.writeFileSync(outPath, svg, 'utf8');
  console.log('Generated:', outPath, `(${Buffer.byteLength(svg, 'utf8')} bytes)`);
}

buildFaceShadeComparison();

function buildGtaoDiagram() {
  const width = 820;
  const height = 450;

  const extraStyle = `
    .panel{fill:#f8f9fc;stroke:#d8dde6;stroke-width:1.1}
    .title{fill:#1f2330;font-family:${FONT};font-size:15px;font-weight:700;text-anchor:middle}
    .sub{fill:#4b5563;font-family:${FONT};font-size:12px;font-weight:500;text-anchor:middle}
    .terrain-fill{fill:#e4e7ef;stroke:#5f6368;stroke-width:1.5;stroke-linejoin:round}
    .hemi{stroke:#8c939e;stroke-width:1.3;fill:none;stroke-dasharray:5 4}
    .vis-wedge{fill:#3f51b5;opacity:.16}
    .occ-wedge{fill:#d17a22;opacity:.18}
    .ray-v{stroke:#5f6368;stroke-width:1.5;stroke-dasharray:5 4;fill:none}
    .ray-n{stroke:#3f51b5;stroke-width:2.3;fill:none}
    .ray-h{stroke:#d17a22;stroke-width:2.1;fill:none}
    .angle-arc{stroke:#3f51b5;stroke-width:1.4;fill:none}
    .angle-arc-h{stroke:#d17a22;stroke-width:1.4;fill:none}
    .step-dot{fill:#d17a22;stroke:#ffffff;stroke-width:1.2}
    .p-dot{fill:#3f51b5;stroke:#ffffff;stroke-width:1.8}
    .slice-line{stroke:#3f51b5;stroke-width:1.8;fill:none;opacity:.85}
    .slice-line2{stroke:#2e7d32;stroke-width:1.8;fill:none;opacity:.85}
    .slice-dot1{fill:#3f51b5}
    .slice-dot2{fill:#2e7d32}
    .grid-thin{stroke:#cfd5e0;stroke-width:0.8;fill:none}
    .rad-ring-lg{fill:#3f51b5;fill-opacity:.14;stroke:#3f51b5;stroke-width:1.6}
    .rad-ring-sm{fill:#d17a22;fill-opacity:.18;stroke:#d17a22;stroke-width:1.6}
    .rad-skip{stroke:#8c939e;stroke-width:1.6;fill:none;stroke-dasharray:3 3}
    .lbl-b{fill:#1f2330;font-family:${FONT};font-size:13px;font-weight:600}
    .lbl-s{fill:#4b5563;font-family:${FONT};font-size:12px;font-weight:500}
    .lbl-accent{fill:#3f51b5;font-family:${FONT};font-size:12.5px;font-weight:600}
    .lbl-warn{fill:#b85d12;font-family:${FONT};font-size:12.5px;font-weight:600}
    .head-v{fill:#5f6368}
    .head-n{fill:#3f51b5}
    .head-h{fill:#d17a22}
    @media (prefers-color-scheme: dark){
      .panel{fill:#232731;stroke:#3b4150}
      .title,.lbl-b{fill:#e8eaf6}
      .sub,.lbl-s{fill:#b8becd}
      .terrain-fill{fill:#2f3442;stroke:#9aa1ae}
      .hemi{stroke:#8b92a0}
      .vis-wedge{fill:#9fa8da;opacity:.22}
      .occ-wedge{fill:#ffb74d;opacity:.20}
      .ray-v{stroke:#b0b5bf}
      .ray-n{stroke:#9fa8da}
      .ray-h{stroke:#ffb74d}
      .angle-arc{stroke:#9fa8da}
      .angle-arc-h{stroke:#ffb74d}
      .step-dot{fill:#ffb74d;stroke:#232731}
      .p-dot{fill:#9fa8da;stroke:#232731}
      .slice-line{stroke:#9fa8da}
      .slice-line2{stroke:#81c784}
      .slice-dot1{fill:#9fa8da}
      .slice-dot2{fill:#81c784}
      .grid-thin{stroke:#3a404f}
      .rad-ring-lg{fill:#9fa8da;fill-opacity:.20;stroke:#9fa8da}
      .rad-ring-sm{fill:#ffb74d;fill-opacity:.22;stroke:#ffb74d}
      .rad-skip{stroke:#9aa1ae}
      .lbl-accent{fill:#9fa8da}
      .lbl-warn{fill:#ffb74d}
      .head-v{fill:#b0b5bf}
      .head-n{fill:#9fa8da}
      .head-h{fill:#ffb74d}
    }`;

  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"
  viewBox="0 0 ${width} ${height}" role="img" aria-label="屏幕空间 GTAO 地平线积分几何与 Minecraft 适配示意图">
  <style>${STYLE}${extraStyle}
  </style>
  <defs>
    <marker id="arr-v" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L10,5 L0,9 z" class="head-v"/>
    </marker>
    <marker id="arr-n" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L10,5 L0,9 z" class="head-n"/>
    </marker>
    <marker id="arr-h" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L10,5 L0,9 z" class="head-h"/>
    </marker>
  </defs>\n`;

  // Left panel: Horizon integral geometry in one slice plane
  svg += `  <rect class="panel" x="18" y="16" width="496" height="418" rx="12"/>\n`;
  svg += `  <text class="title" x="266" y="42">单个切片平面内的地平线积分几何</text>\n`;
  svg += `  <text class="sub" x="266" y="61">以视线方向 v 为 0°，向两侧步进找最大遮挡角 h₁ ≤ 0 ≤ h₂</text>\n`;

  // Geometry center P
  const px = 266;
  const py = 312;
  const R = 148;

  // Angles measured clockwise from straight UP (v = 0 deg)
  // Helper: convert angle in degrees (clockwise from +UP) to SVG point
  const pt = (deg, r) => {
    const rad = (deg * Math.PI) / 180;
    return [px + r * Math.sin(rad), py - r * Math.cos(rad)];
  };

  const nDeg = 14;       // projected normal tilted slightly right
  const h1Deg = -48.3;   // left horizon angle grazing top-left block corner (138, 198)
  const h2Deg = 64.8;    // right horizon angle grazing right ledge corner (364, 266)
  const tLeftDeg = nDeg - 90;  // -76 deg (normal hemisphere left edge)
  const tRightDeg = nDeg + 90; // 104 deg (normal hemisphere right edge)

  const sectorPath = (degA, degB, r) => {
    const [x1, y1] = pt(degA, r);
    const [x2, y2] = pt(degB, r);
    const large = Math.abs(degB - degA) > 180 ? 1 : 0;
    return `M ${fixed(px)},${fixed(py)} L ${fixed(x1)},${fixed(y1)} A ${r},${r} 0 ${large} 1 ${fixed(x2)},${fixed(y2)} Z`;
  };

  const arcPath = (degA, degB, r) => {
    const [x1, y1] = pt(degA, r);
    const [x2, y2] = pt(degB, r);
    const large = Math.abs(degB - degA) > 180 ? 1 : 0;
    return `M ${fixed(x1)},${fixed(y1)} A ${r},${r} 0 ${large} 1 ${fixed(x2)},${fixed(y2)}`;
  };

  // Shaded wedges inside normal hemisphere
  svg += `  <path class="occ-wedge" d="${sectorPath(tLeftDeg, h1Deg, R)}"/>\n`;
  svg += `  <path class="vis-wedge" d="${sectorPath(h1Deg, h2Deg, R)}"/>\n`;
  svg += `  <path class="occ-wedge" d="${sectorPath(h2Deg, tRightDeg, R)}"/>\n`;

  // Stepped Minecraft-like terrain profile below P
  // Left wall rises up to meet h1 ray; right ledge rises slightly to meet h2 ray
  const terrainPts = [
    [36, 412],
    [36, 198],
    [138, 198],
    [138, 250],
    [186, 250],
    [186, 304],
    [226, 304],
    [318, 326],
    [364, 326],
    [364, 266],
    [452, 266],
    [452, 240],
    [496, 240],
    [496, 412],
  ].map(([x, y]) => `${x},${y}`).join(' ');
  svg += `  <polygon class="terrain-fill" points="${terrainPts}"/>\n`;

  // Normal hemisphere boundary arc
  svg += `  <path class="hemi" d="${arcPath(tLeftDeg, tRightDeg, R)}"/>\n`;

  // View vector v (straight up)
  const [vx, vy] = pt(0, R + 24);
  svg += `  <line class="ray-v" x1="${px}" y1="${py}" x2="${fixed(vx)}" y2="${fixed(vy)}" marker-end="url(#arr-v)"/>\n`;
  svg += `  <text class="lbl-b" x="${fixed(vx) - 18}" y="${fixed(vy) + 4}">v</text>\n`;
  svg += `  <text class="lbl-s" x="${fixed(vx) - 52}" y="${fixed(vy) - 10}">视线方向</text>\n`;

  // Projected normal vector n_p
  const [nx, ny] = pt(nDeg, R + 16);
  svg += `  <line class="ray-n" x1="${px}" y1="${py}" x2="${fixed(nx)}" y2="${fixed(ny)}" marker-end="url(#arr-n)"/>\n`;
  svg += `  <text class="lbl-accent" x="${fixed(nx) + 6}" y="${fixed(ny) + 2}">n (投影法线)</text>\n`;

  // Horizon rays h1 and h2
  const [h1x, h1y] = pt(h1Deg, R + 6);
  const [h2x, h2y] = pt(h2Deg, R + 6);
  svg += `  <line class="ray-h" x1="${px}" y1="${py}" x2="${fixed(h1x)}" y2="${fixed(h1y)}" marker-end="url(#arr-h)"/>\n`;
  svg += `  <line class="ray-h" x1="${px}" y1="${py}" x2="${fixed(h2x)}" y2="${fixed(h2y)}" marker-end="url(#arr-h)"/>\n`;

  // Angle arcs for h1, n, h2
  svg += `  <path class="angle-arc-h" d="${arcPath(h1Deg, 0, 56)}"/>\n`;
  svg += `  <text class="lbl-warn" x="${fixed(pt(h1Deg / 2, 70)[0]) - 6}" y="${fixed(pt(h1Deg / 2, 70)[1])}">h₁</text>\n`;

  svg += `  <path class="angle-arc" d="${arcPath(0, nDeg, 82)}"/>\n`;
  svg += `  <text class="lbl-accent" x="${fixed(pt(nDeg / 2, 96)[0]) - 2}" y="${fixed(pt(nDeg / 2, 96)[1])}">n</text>\n`;

  svg += `  <path class="angle-arc-h" d="${arcPath(0, h2Deg, 56)}"/>\n`;
  svg += `  <text class="lbl-warn" x="${fixed(pt(h2Deg / 2 + 6, 70)[0])}" y="${fixed(pt(h2Deg / 2 + 6, 70)[1])}">h₂</text>\n`;

  // Sample dots along left & right terrain (4 steps each side)
  const leftSteps = [[224, 304], [190, 294], [156, 250], [138, 198]];
  const rightSteps = [[306, 322], [344, 326], [364, 266], [428, 266]];
  for (const [sx, sy] of [...leftSteps, ...rightSteps]) {
    svg += `  <circle class="step-dot" cx="${sx}" cy="${sy}" r="3.6"/>\n`;
  }

  // Center point P
  svg += `  <circle class="p-dot" cx="${px}" cy="${py}" r="5"/>\n`;
  svg += `  <text class="lbl-accent" x="${px - 18}" y="${py + 22}">像素点 P</text>\n`;

  // Region labels
  svg += `  <text class="lbl-accent" x="${px + 34}" y="${py - 92}">可见弧度（天空光）</text>\n`;
  svg += `  <text class="lbl-warn" x="72" y="294">被地形遮挡</text>\n`;
  svg += `  <text class="lbl-warn" x="406" y="316">被地形遮挡</text>\n`;
  svg += `  <text class="sub" x="266" y="394">可见度 = [ arc(h₁, n) + arc(h₂, n) ] / open(n)</text>\n`;

  // Right top panel: Screen-space slices (AO_SLICES=2, AO_STEPS=4)
  svg += `  <rect class="panel" x="530" y="16" width="272" height="202" rx="12"/>\n`;
  svg += `  <text class="title" x="666" y="42">屏幕空间切片采样</text>\n`;
  svg += `  <text class="sub" x="666" y="60">AO_SLICES = 2，每侧 AO_STEPS = 4</text>\n`;

  // Mini pixel grid centered at (666, 134)
  const gx = 666;
  const gy = 136;
  for (let i = -3; i <= 3; i++) {
    svg += `  <line class="grid-thin" x1="${gx - 54}" y1="${gy + i * 16}" x2="${gx + 54}" y2="${gy + i * 16}"/>\n`;
    svg += `  <line class="grid-thin" x1="${gx + i * 16}" y1="${gy - 48}" x2="${gx + i * 16}" y2="${gy + 48}"/>\n`;
  }
  // Two orthogonal rotated slices (28 deg and 118 deg)
  const sliceAngles = [
    { deg: 26, cls: 'slice-line', dcls: 'slice-dot1' },
    { deg: 116, cls: 'slice-line2', dcls: 'slice-dot2' },
  ];
  for (const s of sliceAngles) {
    const rad = (s.deg * Math.PI) / 180;
    const dx = Math.cos(rad);
    const dy = Math.sin(rad);
    svg += `  <line class="${s.cls}" x1="${fixed(gx - dx * 52)}" y1="${fixed(gy - dy * 52)}" x2="${fixed(gx + dx * 52)}" y2="${fixed(gy + dy * 52)}"/>\n`;
    for (const step of [-46, -33, -21, -11, 11, 21, 33, 46]) {
      svg += `  <circle class="${s.dcls}" cx="${fixed(gx + dx * step)}" cy="${fixed(gy + dy * step)}" r="2.7"/>\n`;
    }
  }
  svg += `  <circle class="p-dot" cx="${gx}" cy="${gy}" r="4.2"/>\n`;
  svg += `  <text class="sub" x="666" y="204">每帧旋转切片角度 + 时域累积去噪</text>\n`;

  // Right bottom panel: AoSceneMask radius adaptation
  svg += `  <rect class="panel" x="530" y="232" width="272" height="202" rx="12"/>\n`;
  svg += `  <text class="title" x="666" y="258">Alpha 掩码差异化半径</text>\n`;
  svg += `  <text class="sub" x="666" y="276">AoSceneMask 按像素身份分档</text>\n`;

  // Row 1: Terrain 2.0 blocks
  svg += `  <circle class="rad-ring-lg" cx="574" cy="312" r="21"/>\n`;
  svg += `  <circle class="p-dot" cx="574" cy="312" r="3.2"/>\n`;
  svg += `  <text class="lbl-b" x="610" y="307">普通地形：半径 2.0 格</text>\n`;
  svg += `  <text class="lbl-s" x="610" y="324">完整保留墙角与洞口压暗</text>\n`;

  // Row 2: Entity 0.5 blocks
  svg += `  <circle class="rad-ring-sm" cx="574" cy="364" r="10"/>\n`;
  svg += `  <circle class="step-dot" cx="574" cy="364" r="3.0"/>\n`;
  svg += `  <text class="lbl-b" x="610" y="359">实体 / 生物：半径 0.5 格</text>\n`;
  svg += `  <text class="lbl-s" x="610" y="376">防日落时四周出现黑晕</text>\n`;

  // Row 3: Thin vegetation 0.0
  svg += `  <circle class="rad-skip" cx="574" cy="408" r="11"/>\n`;
  svg += `  <line class="rad-skip" x1="566" y1="400" x2="582" y2="416" stroke-dasharray="none"/>\n`;
  svg += `  <text class="lbl-b" x="610" y="404">细薄植被：半径 0.0</text>\n`;
  svg += `  <text class="lbl-s" x="610" y="421">草花跳过遮挡，不投黑斑</text>\n`;

  svg += `</svg>\n`;
  const outPath = path.join(FIG_DIR, 'gtao-horizon-slice.svg');
  fs.writeFileSync(outPath, svg, 'utf8');
  console.log('Generated:', outPath, `(${Buffer.byteLength(svg, 'utf8')} bytes)`);
}

buildGtaoDiagram();

function smoothstep(e0, e1, x) {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}

function buildWaterVarianceFiltering() {
  const width = 820;
  const height = 476;
  const left = 72;
  const right = 772;
  const top1 = 44;
  const bot1 = 230;
  const top2 = 282;
  const bot2 = 414;

  const logMin = Math.log10(0.015);
  const logMax = Math.log10(3.5);
  const X = (fp) => left + (Math.log10(fp) - logMin) / (logMax - logMin) * (right - left);
  const Y1 = (v) => bot1 - v * (bot1 - top1);

  const lambdas = Array.from({ length: 6 }, (_, i) => 4.0 / Math.pow(1.85, i));
  const weights = Array.from({ length: 6 }, (_, i) => Math.pow(0.8, i));
  const keepAt = (i, fp) => 1 - smoothstep(0.12 * lambdas[i], 0.35 * lambdas[i], fp);
  const varAt = (fp) => {
    let s = 0;
    for (let i = 0; i < 6; i++) {
      const k = keepAt(i, fp);
      s += 0.35 * weights[i] * weights[i] * (1 - k * k);
    }
    return s;
  };
  const maxVar = varAt(100); // asymptotic sum of 0.35 * w_i^2 (~0.925)
  const Y2 = (v) => bot2 - (v / 1.05) * (bot2 - top2);

  const extraStyle = `
    .panel{fill:#f8f9fc;stroke:#d8dde6;stroke-width:1.1}
    .oct0{stroke:#283593;stroke-width:2.3;fill:none}
    .oct1{stroke:#3f51b5;stroke-width:2.1;fill:none}
    .oct2{stroke:#1976d2;stroke-width:2.0;fill:none}
    .oct3{stroke:#00897b;stroke-width:2.0;fill:none}
    .oct4{stroke:#43a047;stroke-width:1.9;fill:none}
    .oct5{stroke:#d17a22;stroke-width:2.1;fill:none}
    .var-fill{fill:#d17a22;opacity:.16}
    .var-line{stroke:#d17a22;stroke-width:2.5;fill:none}
    .title-l{fill:#1f2330;font-family:${FONT};font-size:14px;font-weight:700}
    .zone-lbl{fill:#4b5563;font-family:${FONT};font-size:12px;font-weight:500;text-anchor:middle}
    .oct-lbl{fill:#3c4043;font-family:${FONT};font-size:11.5px;font-weight:600;text-anchor:middle}
    @media (prefers-color-scheme: dark){
      .panel{fill:#232731;stroke:#3b4150}
      .oct0{stroke:#7986cb}
      .oct1{stroke:#9fa8da}
      .oct2{stroke:#64b5f6}
      .oct3{stroke:#4db6ac}
      .oct4{stroke:#81c784}
      .oct5{stroke:#ffb74d}
      .var-fill{fill:#ffb74d;opacity:.18}
      .var-line{stroke:#ffb74d}
      .title-l{fill:#e8eaf6}
      .zone-lbl,.oct-lbl{fill:#c7cad6}
    }`;

  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"
  viewBox="0 0 ${width} ${height}" role="img" aria-label="水面波浪六层倍频衰减与坡度方差转 GGX 粗糙度对比图">
  <style>${STYLE}${extraStyle}
  </style>
  <defs>
    <clipPath id="clip-top"><rect x="${left}" y="${top1}" width="${right - left}" height="${bot1 - top1}"/></clipPath>
    <clipPath id="clip-bot"><rect x="${left}" y="${top2}" width="${right - left}" height="${bot2 - top2}"/></clipPath>
  </defs>\n`;

  svg += `  <rect class="panel" x="16" y="12" width="788" height="238" rx="12"/>\n`;
  svg += `  <rect class="panel" x="16" y="258" width="788" height="206" rx="12"/>\n`;

  svg += `  <text class="title-l" x="${left}" y="33">上：6 层水面噪声保留权重 keepᵢ（随像素覆盖尺寸 footprint 增大逐层淡出）</text>\n`;
  svg += `  <text class="title-l" x="${left}" y="274">下：滤除高频后累加的坡度方差 w.variance（转为 GGX 粗糙度增量）</text>\n`;

  // Vertical grid (shared log x-axis)
  const ticks = [0.02, 0.05, 0.1, 0.2, 0.5, 1.0, 2.0];
  for (const t of ticks) {
    const x = fixed(X(t));
    svg += `  <line class="grid" x1="${x}" y1="${top1}" x2="${x}" y2="${bot1}"/>\n`;
    svg += `  <line class="grid" x1="${x}" y1="${top2}" x2="${x}" y2="${bot2}"/>\n`;
    svg += `  <text class="small" x="${x}" y="${bot2 + 18}">${t}</text>\n`;
  }
  svg += `  <text class="label" x="${(left + right) / 2 - 125}" y="${bot2 + 40}">像素在世界空间的覆盖尺寸 footprint（对数刻度，单位：格）</text>\n`;

  // Horizontal grids
  for (const v of [0, 0.5, 1.0]) {
    const y = fixed(Y1(v));
    svg += `  <line class="grid" x1="${left}" y1="${y}" x2="${right}" y2="${y}"/>\n`;
    svg += `  <text class="small" x="${left - 22}" y="${y}">${v.toFixed(1)}</text>\n`;
  }
  for (const v of [0, 0.5, 1.0]) {
    const y = fixed(Y2(v));
    svg += `  <line class="grid" x1="${left}" y1="${y}" x2="${right}" y2="${y}"/>\n`;
    svg += `  <text class="small" x="${left - 22}" y="${y}">${v.toFixed(1)}</text>\n`;
  }

  // Axes
  svg += `  <line class="axis" x1="${left}" y1="${bot1}" x2="${right}" y2="${bot1}"/>\n`;
  svg += `  <line class="axis" x1="${left}" y1="${top1}" x2="${left}" y2="${bot1}"/>\n`;
  svg += `  <line class="axis" x1="${left}" y1="${bot2}" x2="${right}" y2="${bot2}"/>\n`;
  svg += `  <line class="axis" x1="${left}" y1="${top2}" x2="${left}" y2="${bot2}"/>\n`;

  // 6 octave curves
  const N = 260;
  for (let i = 5; i >= 0; i--) {
    const pts = [];
    for (let s = 0; s <= N; s++) {
      const fp = Math.pow(10, logMin + (logMax - logMin) * s / N);
      pts.push([X(fp), Y1(keepAt(i, fp))]);
    }
    svg += polyline(pts, `oct${i}`, 'clip-path="url(#clip-top)"');
    // Label near mid-drop point
    const midFp = 0.22 * lambdas[i];
    const lx = fixed(X(midFp));
    const ly = fixed(Y1(0.54) + (i % 2 === 0 ? -10 : 12));
    const tag = i === 5 ? '第6层(高频)' : i === 0 ? '第1层(低频)' : `第${i + 1}层`;
    svg += `  <text class="oct-lbl" x="${lx}" y="${ly}">${tag}</text>\n`;
  }

  // Variance accumulation curve + area fill
  const varPts = [];
  for (let s = 0; s <= N; s++) {
    const fp = Math.pow(10, logMin + (logMax - logMin) * s / N);
    varPts.push([X(fp), Y2(varAt(fp))]);
  }
  const fillPath = `M ${fixed(left)},${fixed(bot2)} ` +
    varPts.map(([x, y]) => `L ${fixed(x)},${fixed(y)}`).join(' ') +
    ` L ${fixed(right)},${fixed(bot2)} Z`;
  svg += `  <path class="var-fill" d="${fillPath}" clip-path="url(#clip-bot)"/>\n`;
  svg += polyline(varPts, 'var-line', 'clip-path="url(#clip-bot)"');

  // Asymptotic max variance line
  svg += `  <line class="guide" x1="${left}" y1="${fixed(Y2(maxVar))}" x2="${right}" y2="${fixed(Y2(maxVar))}"/>\n`;
  svg += `  <text class="note-warn" x="${right - 160}" y="${fixed(Y2(maxVar)) - 7}">最大补偿方差 ≈ ${maxVar.toFixed(2)}</text>\n`;

  // Intuitive distance zone callouts in bottom chart (placed cleanly below the dashed asymptote)
  svg += `  <text class="zone-lbl" x="${fixed(X(0.03))}" y="${top2 + 44}">近处水面</text>\n`;
  svg += `  <text class="zone-lbl" x="${fixed(X(0.03))}" y="${top2 + 60}">6 层细波全保留</text>\n`;
  svg += `  <text class="zone-lbl" x="${fixed(X(0.26))}" y="${top2 + 44}">中距过渡</text>\n`;
  svg += `  <text class="zone-lbl" x="${fixed(X(0.26))}" y="${top2 + 60}">细波淡出，方差入粗糙度</text>\n`;
  svg += `  <text class="zone-lbl" x="${fixed(X(1.65))}" y="${bot2 - 22}">远处：无高频闪烁，平滑柔和反光</text>\n`;

  svg += `</svg>\n`;
  const outPath = path.join(FIG_DIR, 'water-variance-filtering.svg');
  fs.writeFileSync(outPath, svg, 'utf8');
  console.log('Generated:', outPath, `(${Buffer.byteLength(svg, 'utf8')} bytes)`);
}

function buildAlphaChannelEncoding() {
  const width = 820;
  const height = 376;

  const extraStyle = `
    .panel{fill:#f8f9fc;stroke:#d8dde6;stroke-width:1.1}
    .title{fill:#1f2330;font-family:${FONT};font-size:15px;font-weight:700;text-anchor:middle}
    .sub{fill:#4b5563;font-family:${FONT};font-size:12px;font-weight:500;text-anchor:middle}
    .strip-bg{fill:#e5e8f0;stroke:#9aa1ae;stroke-width:1.1}
    .seg-terrain{fill:#3f51b5}
    .seg-veg{fill:#2e7d32}
    .seg-out{fill:#d17a22}
    .seg-cave{fill:#7b1fa2}
    .seg-emis{fill:#d84343}
    .seg-unk{fill:#607d8b}
    .seg-txt{fill:#ffffff;font-family:${FONT};font-size:12px;font-weight:600;text-anchor:middle;dominant-baseline:central}
    .lbl-t{fill:#1f2330;font-family:${FONT};font-size:12.5px;font-weight:600;text-anchor:middle}
    .lbl-m{fill:#4b5563;font-family:${MONO};font-size:11.5px;font-weight:500;text-anchor:middle}
    .zoom-box{fill:#fff8ef;stroke:#d17a22;stroke-width:1.3;stroke-dasharray:4 3}
    .tick-cell{fill:#d17a22;fill-opacity:.22;stroke:#d17a22;stroke-width:1.0}
    .tick-center{fill:#d17a22}
    @media (prefers-color-scheme: dark){
      .panel{fill:#232731;stroke:#3b4150}
      .title,.lbl-t{fill:#e8eaf6}
      .sub,.lbl-m{fill:#b8becd}
      .strip-bg{fill:#323746;stroke:#5d6577}
      .seg-terrain{fill:#5c6bc0}
      .seg-veg{fill:#43a047}
      .seg-out{fill:#ef9a3e}
      .seg-cave{fill:#ab47bc}
      .seg-emis{fill:#e57373}
      .seg-unk{fill:#78909c}
      .zoom-box{fill:#2d261d;stroke:#ffb74d}
      .tick-cell{fill:#ffb74d;fill-opacity:.20;stroke:#ffb74d}
      .tick-center{fill:#ffb74d}
    }`;

  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"
  viewBox="0 0 ${width} ${height}" role="img" aria-label="RGBA8 Alpha 通道 0 到 255 分段语义编码与零量化误差示意">
  <style>${STYLE}${extraStyle}
  </style>\n`;

  svg += `  <rect class="panel" x="16" y="14" width="788" height="202" rx="12"/>\n`;
  svg += `  <text class="title" x="410" y="38">RGBA8 单字节 Alpha 通道分段编码（0 ~ 255，共 256 个离散刻度）</text>\n`;
  svg += `  <text class="sub" x="410" y="56">6 类语义互不重叠，留出安全空隙防止量化串段，省去独立 G-Buffer</text>\n`;

  const sx = 44;
  const sw = 732;
  const sy = 112;
  const sh = 40;
  const ax = (v) => sx + (v / 255) * sw;

  // Base strip
  svg += `  <rect class="strip-bg" x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="5"/>\n`;

  // Segments
  const segs = [
    { a: 0, b: 112, cls: 'seg-terrain', inText: '普通地形 (0..112)' },
    { a: 118, b: 122, cls: 'seg-veg', inText: '' },
    { a: 128, b: 173, cls: 'seg-out', inText: '室外实体' },
    { a: 188, b: 233, cls: 'seg-cave', inText: '洞穴实体' },
    { a: 247, b: 251, cls: 'seg-emis', inText: '' },
    { a: 253, b: 255, cls: 'seg-unk', inText: '' },
  ];
  for (const s of segs) {
    const x1 = fixed(ax(s.a));
    const w = Math.max(4, fixed(ax(s.b) - ax(s.a)));
    svg += `  <rect class="${s.cls}" x="${x1}" y="${sy}" width="${w}" height="${sh}" rx="2"/>\n`;
    if (s.inText) {
      svg += `  <text class="seg-txt" x="${fixed(x1 + w / 2)}" y="${sy + sh / 2}">${s.inText}</text>\n`;
    }
  }

  // Top/bottom callout annotations
  // Terrain
  svg += `  <text class="lbl-m" x="${fixed(ax(56))}" y="${sy + sh + 20}">GTAO 压暗比例 (0.00 ~ 0.44)</text>\n`;

  // Thin vegetation (120)
  const xVeg = fixed(ax(120));
  svg += `  <line class="guide" x1="${xVeg}" y1="${sy}" x2="${xVeg}" y2="${sy - 18}"/>\n`;
  svg += `  <text class="lbl-t" x="${xVeg}" y="${sy - 24}">细薄植被 ≈120</text>\n`;

  // Outdoor entities (128..173)
  const xOut = fixed(ax(150.5));
  svg += `  <text class="lbl-m" x="${xOut}" y="${sy - 10}">128..173 (宽 45)</text>\n`;

  // Cave entities (188..233)
  const xCave = fixed(ax(210.5));
  svg += `  <text class="lbl-m" x="${xCave}" y="${sy - 10}">188..233 (宽 45)</text>\n`;
  svg += `  <text class="lbl-m" x="${xCave}" y="${sy + sh + 20}">天空光 &lt; 4/15，0..15 方块光</text>\n`;

  // Emissive (249)
  const xEmis = fixed(ax(249));
  svg += `  <line class="guide" x1="${xEmis}" y1="${sy}" x2="${xEmis - 18}" y2="${sy - 20}"/>\n`;
  svg += `  <text class="lbl-t" x="${xEmis - 32}" y="${sy - 26}">自发光 249</text>\n`;

  // Unknown (255)
  const xUnk = fixed(ax(254.5));
  svg += `  <line class="guide" x1="${xUnk}" y1="${sy + sh}" x2="${xUnk}" y2="${sy + sh + 16}"/>\n`;
  svg += `  <text class="lbl-m" x="${xUnk - 20}" y="${sy + sh + 30}">未知 255</text>\n`;

  // Bottom zoomed-in callout for 128..173 zero-quantization encoding
  svg += `  <rect class="panel" x="16" y="232" width="788" height="130" rx="12"/>\n`;
  svg += `  <text class="title" x="410" y="256">局部放大：室外实体区间 128..173 如何做到零量化误差</text>\n`;
  svg += `  <text class="sub" x="410" y="274">Minecraft 方块光共 16 级（0..15），每级占 3 个 8-bit 整数刻度（15 × 3 = 45），写入再读回精确落回原档</text>\n`;

  // Connector lines from 128..173 down to top edge of bottom panel (avoid crossing labels)
  svg += `  <line class="guide" x1="${fixed(ax(128))}" y1="${sy + sh}" x2="210" y2="232"/>\n`;
  svg += `  <line class="guide" x1="${fixed(ax(173))}" y1="${sy + sh}" x2="610" y2="232"/>\n`;

  // Draw 16 light level buckets across x=54..766
  const zx = 54;
  const zw = 712;
  const cellW = zw / 16;
  for (let lv = 0; lv < 16; lv++) {
    const cx = zx + lv * cellW;
    const code = 128 + lv * 3;
    svg += `  <rect class="tick-cell" x="${fixed(cx + 1.5)}" y="290" width="${fixed(cellW - 3)}" height="32" rx="4"/>\n`;
    svg += `  <text class="lbl-t" x="${fixed(cx + cellW / 2)}" y="309">${lv}</text>\n`;
    svg += `  <text class="lbl-m" x="${fixed(cx + cellW / 2)}" y="340">${code}</text>\n`;
  }
  svg += `  <text class="lbl-m" x="34" y="309">光照</text>\n`;
  svg += `  <text class="lbl-m" x="34" y="340">刻度</text>\n`;

  svg += `</svg>\n`;
  const outPath = path.join(FIG_DIR, 'alpha-channel-encoding.svg');
  fs.writeFileSync(outPath, svg, 'utf8');
  console.log('Generated:', outPath, `(${Buffer.byteLength(svg, 'utf8')} bytes)`);
}

function buildPendingClearCoalescing() {
  const width = 820;
  const height = 370;

  const extraStyle = `
    .panel{fill:#f8f9fc;stroke:#d8dde6;stroke-width:1.1}
    .title-l{fill:#1f2330;font-family:${FONT};font-size:14.5px;font-weight:700}
    .badge-bad{fill:#b85d12;font-family:${FONT};font-size:12.5px;font-weight:600}
    .badge-good{fill:#2e7d32;font-family:${FONT};font-size:12.5px;font-weight:600}
    .box-tile{fill:#eef1fa;stroke:#3f51b5;stroke-width:1.5}
    .box-ram{fill:#fff4e8;stroke:#d17a22;stroke-width:1.5}
    .box-soft{fill:#f1f5f9;stroke:#64748b;stroke-width:1.4;stroke-dasharray:5 4}
    .box-ok{fill:#e8f5e9;stroke:#2e7d32;stroke-width:1.6}
    .b-title{fill:#1f2330;font-family:${FONT};font-size:13px;font-weight:700;text-anchor:middle}
    .b-sub{fill:#4b5563;font-family:${FONT};font-size:11.5px;font-weight:500;text-anchor:middle}
    .arr-bad{stroke:#d17a22;stroke-width:2.3;fill:none}
    .arr-ok{stroke:#2e7d32;stroke-width:2.3;fill:none}
    .arr-neutral{stroke:#5f6368;stroke-width:1.8;fill:none}
    .head-bad{fill:#d17a22}
    .head-ok{fill:#2e7d32}
    .head-neu{fill:#5f6368}
    .edge-bad{fill:#b85d12;font-family:${FONT};font-size:11.5px;font-weight:600;text-anchor:middle}
    .edge-ok{fill:#2e7d32;font-family:${FONT};font-size:11.5px;font-weight:600;text-anchor:middle}
    @media (prefers-color-scheme: dark){
      .panel{fill:#232731;stroke:#3b4150}
      .title-l,.b-title{fill:#e8eaf6}
      .b-sub{fill:#b8becd}
      .badge-bad,.edge-bad{fill:#ffb74d}
      .badge-good,.edge-ok{fill:#81c784}
      .box-tile{fill:#2a3048;stroke:#9fa8da}
      .box-ram{fill:#35291d;stroke:#ffb74d}
      .box-soft{fill:#2b303c;stroke:#94a3b8}
      .box-ok{fill:#1f3324;stroke:#81c784}
      .arr-bad{stroke:#ffb74d}
      .arr-ok{stroke:#81c784}
      .arr-neutral{stroke:#b0b5bf}
      .head-bad{fill:#ffb74d}
      .head-ok{fill:#81c784}
      .head-neu{fill:#b0b5bf}
    }`;

  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"
  viewBox="0 0 ${width} ${height}" role="img" aria-label="Apple Silicon TBDR 架构下清屏合并与独立空 Clear Pass 的主存带宽对比">
  <style>${STYLE}${extraStyle}
  </style>
  <defs>
    <marker id="ah-bad" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
      <path d="M0,1 L10,5 L0,9 z" class="head-bad"/>
    </marker>
    <marker id="ah-ok" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
      <path d="M0,1 L10,5 L0,9 z" class="head-ok"/>
    </marker>
    <marker id="ah-neu" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
      <path d="M0,1 L10,5 L0,9 z" class="head-neu"/>
    </marker>
  </defs>\n`;

  const box = (x, y, w, h, cls, t1, t2) => {
    let s = `  <rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="9"/>\n`;
    s += `  <text class="b-title" x="${x + w / 2}" y="${y + h / 2 - 7}">${t1}</text>\n`;
    s += `  <text class="b-sub" x="${x + w / 2}" y="${y + h / 2 + 12}">${t2}</text>\n`;
    return s;
  };

  // Top lane: Without coalescing
  svg += `  <rect class="panel" x="16" y="14" width="788" height="162" rx="12"/>\n`;
  svg += `  <text class="title-l" x="36" y="40">未合并：独立编排空 Clear Pass</text>\n`;
  svg += `  <text class="badge-bad" x="505" y="40">白白多出一整轮全屏主存 Store + Load</text>\n`;

  svg += box(36, 72, 140, 68, 'box-tile', '空 Clear Pass', '片上 Tile 清空');
  svg += `  <line class="arr-bad" x1="176" y1="106" x2="236" y2="106" marker-end="url(#ah-bad)"/>\n`;
  svg += `  <text class="edge-bad" x="206" y="96">Store</text>\n`;
  svg += `  <text class="edge-bad" x="206" y="124">写回主存</text>\n`;

  svg += box(240, 72, 130, 68, 'box-ram', '主存纹理', '统一内存 RAM');
  svg += `  <line class="arr-bad" x1="370" y1="106" x2="430" y2="106" marker-end="url(#ah-bad)"/>\n`;
  svg += `  <text class="edge-bad" x="400" y="96">Load</text>\n`;
  svg += `  <text class="edge-bad" x="400" y="124">读回片上</text>\n`;

  svg += box(434, 72, 152, 68, 'box-tile', '主 Render Pass', '片上 Tile 绘制');
  svg += `  <line class="arr-neutral" x1="586" y1="106" x2="646" y2="106" marker-end="url(#ah-neu)"/>\n`;
  svg += `  <text class="b-sub" x="616" y="96">Store</text>\n`;

  svg += box(650, 72, 134, 68, 'box-ram', '主存纹理', '最终帧结果');

  // Bottom lane: With pending clear coalescing
  svg += `  <rect class="panel" x="16" y="194" width="788" height="162" rx="12"/>\n`;
  svg += `  <text class="title-l" x="36" y="220">清屏合并：MetalCommandEncoder 折叠为 MTLLoadActionClear</text>\n`;
  svg += `  <text class="badge-good" x="528" y="220">零额外 Pass，全程留在片上内存</text>\n`;

  svg += box(36, 252, 186, 68, 'box-soft', '暂存 pendingClear', 'CPU 仅记标记，不发 GPU Pass');
  svg += `  <line class="arr-ok" x1="222" y1="286" x2="296" y2="286" marker-end="url(#ah-ok)"/>\n`;
  svg += `  <text class="edge-ok" x="259" y="276">命中同纹理</text>\n`;
  svg += `  <text class="edge-ok" x="259" y="304">直接折叠</text>\n`;

  svg += box(296, 252, 266, 68, 'box-ok', '主 Render Pass（MTLLoadActionClear）', '片上 Tile 直接清零 → 原地绘制，无需 Load');
  svg += `  <line class="arr-ok" x1="562" y1="286" x2="646" y2="286" marker-end="url(#ah-ok)"/>\n`;
  svg += `  <text class="edge-ok" x="604" y="276">仅 1 次 Store</text>\n`;

  svg += box(650, 252, 134, 68, 'box-ram', '主存纹理', '最终帧结果');

  svg += `</svg>\n`;
  const outPath = path.join(FIG_DIR, 'pending-clear-coalescing.svg');
  fs.writeFileSync(outPath, svg, 'utf8');
  console.log('Generated:', outPath, `(${Buffer.byteLength(svg, 'utf8')} bytes)`);
}

function buildSectionDrawFragmentation() {
  const width = 820;
  const height = 376;

  const extraStyle = `
    .panel{fill:#f8f9fc;stroke:#d8dde6;stroke-width:1.1}
    .title-l{fill:#1f2330;font-family:${FONT};font-size:14.5px;font-weight:700}
    .sub-l{fill:#4b5563;font-family:${FONT};font-size:12px;font-weight:500}
    .sec-vis{fill:#3f51b5}
    .sec-vis2{fill:#2e7d32}
    .sec-vis3{fill:#00897b}
    .sec-caster{fill:#d17a22}
    .run-bracket{stroke:#3f51b5;stroke-width:1.5;fill:none}
    .run-bad{stroke:#d17a22;stroke-width:1.4;fill:none}
    .badge-ok{fill:#2e7d32;font-family:${FONT};font-size:12.5px;font-weight:700}
    .badge-bad{fill:#b85d12;font-family:${FONT};font-size:12.5px;font-weight:700}
    .lbl-s{fill:#4b5563;font-family:${FONT};font-size:12px;font-weight:500;text-anchor:middle}
    .seg-txt{fill:#ffffff;font-family:${FONT};font-size:12px;font-weight:600;text-anchor:middle;dominant-baseline:central}
    @media (prefers-color-scheme: dark){
      .panel{fill:#232731;stroke:#3b4150}
      .title-l{fill:#e8eaf6}
      .sub-l,.lbl-s{fill:#b8becd}
      .sec-vis{fill:#5c6bc0}
      .sec-vis2{fill:#43a047}
      .sec-vis3{fill:#26a69a}
      .sec-caster{fill:#ef9a3e}
      .run-bracket{stroke:#9fa8da}
      .run-bad{stroke:#ffb74d}
      .badge-ok{fill:#81c784}
      .badge-bad{fill:#ffb74d}
    }`;

  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"
  viewBox="0 0 ${width} ${height}" role="img" aria-label="RD32 开光影时纯投影段打断连续间接绘制导致碎片化的示意图">
  <style>${STYLE}${extraStyle}
  </style>\n`;

  // Top panel: Ideal contiguous list
  svg += `  <rect class="panel" x="16" y="14" width="788" height="142" rx="12"/>\n`;
  svg += `  <text class="title-l" x="36" y="40">理想情况：无纯投影段穿插，按 3 层地形连续排列</text>\n`;
  svg += `  <text class="badge-ok" x="598" y="40">仅需 3 段连续间接绘制</text>\n`;

  const sx = 36;
  const sw = 748;
  svg += `  <rect class="sec-vis" x="${sx}" y="62" width="370" height="34" rx="4"/>\n`;
  svg += `  <text class="seg-txt" x="${sx + 185}" y="79">Solid 地形（连续可见段）</text>\n`;
  svg += `  <rect class="sec-vis2" x="${sx + 374}" y="62" width="236" height="34" rx="4"/>\n`;
  svg += `  <text class="seg-txt" x="${sx + 492}" y="79">Cutout 植被（连续可见段）</text>\n`;
  svg += `  <rect class="sec-vis3" x="${sx + 614}" y="62" width="134" height="34" rx="4"/>\n`;
  svg += `  <text class="seg-txt" x="${sx + 681}" y="79">Translucent</text>\n`;

  svg += `  <path class="run-bracket" d="M ${sx},104 L ${sx},112 L ${sx + 370},112 L ${sx + 370},104"/>\n`;
  svg += `  <text class="lbl-s" x="${sx + 185}" y="130">Draw #1</text>\n`;
  svg += `  <path class="run-bracket" d="M ${sx + 374},104 L ${sx + 374},112 L ${sx + 610},112 L ${sx + 610},104"/>\n`;
  svg += `  <text class="lbl-s" x="${sx + 492}" y="130">Draw #2</text>\n`;
  svg += `  <path class="run-bracket" d="M ${sx + 614},104 L ${sx + 614},112 L ${sx + 748},112 L ${sx + 748},104"/>\n`;
  svg += `  <text class="lbl-s" x="${sx + 681}" y="130">Draw #3</text>\n`;

  // Bottom panel: RD32 with 1,011 casterOnlySections interspersed
  svg += `  <rect class="panel" x="16" y="172" width="788" height="190" rx="12"/>\n`;
  svg += `  <text class="title-l" x="36" y="198">RD32 开光影实际列表（3,245 段中混入 1,011 个纯投影段）</text>\n`;
  svg += `  <text class="badge-bad" x="596" y="198">被打碎成 166 段短绘制</text>\n`;

  // Legend
  svg += `  <rect class="sec-vis" x="36" y="212" width="14" height="10" rx="2"/>\n`;
  svg += `  <text class="sub-l" x="56" y="221">主相机可见 Section（2,234 段）</text>\n`;
  svg += `  <rect class="sec-caster" x="260" y="212" width="14" height="10" rx="2"/>\n`;
  svg += `  <text class="sub-l" x="280" y="221">视锥外 casterOnlySections（1,011 段，主通道必须跳过）</text>\n`;

  // Deterministic pseudo-realistic fragmented strip (68 slices, ~31% orange)
  const pattern = [
    1,1,0,1,1,1,0,0,1,1,0,1,0,1,1,1,1,0,1,0,0,1,1,0,1,1,1,0,1,0,1,1,0,1,
    1,0,0,1,1,1,0,1,0,1,1,0,1,1,0,0,1,1,1,0,1,0,1,1,0,1,1,0,1,0,1,1,0,1
  ];
  const cellW = sw / pattern.length;
  const barY = 238;
  const barH = 38;
  let runStart = null;
  const runs = [];
  pattern.forEach((isVis, idx) => {
    const x = sx + idx * cellW;
    const cls = isVis ? (idx < 34 ? 'sec-vis' : idx < 56 ? 'sec-vis2' : 'sec-vis3') : 'sec-caster';
    svg += `  <rect class="${cls}" x="${fixed(x + 0.6)}" y="${barY}" width="${fixed(cellW - 1.2)}" height="${barH}" rx="1.5"/>\n`;
    if (isVis && runStart === null) runStart = idx;
    if (!isVis && runStart !== null) {
      runs.push([runStart, idx - 1]);
      runStart = null;
    }
  });
  if (runStart !== null) runs.push([runStart, pattern.length - 1]);

  // Draw small brackets under every fragmented visible run
  for (const [a, b] of runs) {
    const x1 = fixed(sx + a * cellW + 1);
    const x2 = fixed(sx + (b + 1) * cellW - 1);
    svg += `  <path class="run-bad" d="M ${x1},${barY + barH + 5} L ${x1},${barY + barH + 12} L ${x2},${barY + barH + 12} L ${x2},${barY + barH + 5}"/>\n`;
  }

  svg += `  <text class="lbl-s" x="410" y="314">每个橙色纯投影段都会打断连续批次 → 3 层地形被切出 166 段短绘制</text>\n`;
  svg += `  <text class="lbl-s" x="410" y="336">Metal 底层逐段循环调 drawIndexedPrimitives:（≈130 ns × 3,245 ≈ 0.42 ms/帧）；长期解法：GPU 侧 ICB 缓存</text>\n`;

  svg += `</svg>\n`;
  const outPath = path.join(FIG_DIR, 'section-draw-fragmentation.svg');
  fs.writeFileSync(outPath, svg, 'utf8');
  console.log('Generated:', outPath, `(${Buffer.byteLength(svg, 'utf8')} bytes)`);
}

buildWaterVarianceFiltering();
buildAlphaChannelEncoding();
buildPendingClearCoalescing();
buildSectionDrawFragmentation();
