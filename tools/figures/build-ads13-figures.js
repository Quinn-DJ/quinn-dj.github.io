#!/usr/bin/env node
/**
 * 生成第十三讲（随机算法）的 SVG 图。
 *
 *   node tools/figures/build-ads13-figures.js
 *
 * 只使用 Node 内置模块。颜色和字体都写在 SVG 内，浅色与深色主题
 * 由 prefers-color-scheme 切换。
 */

const fs = require('fs');
const path = require('path');

const FIG_DIR = path.join(__dirname, '../../docs/coding/ads/figures');
const FONT =
  "'LXGW WenKai','LXGW WenKai Screen','PingFang SC','Noto Sans SC',ui-sans-serif,-apple-system,Arial,sans-serif";

const STYLE = `
    text{font-family:${FONT}}
    .panel{fill:#f7f8fb;stroke:#d9dde7;stroke-width:1.2}
    .box{fill:#ffffff;stroke:#5f6c82;stroke-width:1.5}
    .box-obs{fill:#eef1ff;stroke:#4b5bb7;stroke-width:1.8}
    .box-skip{fill:#f2f4f8;stroke:#8c95a6;stroke-width:1.5;stroke-dasharray:5 3}
    .box-good{fill:#e7f4e8;stroke:#2e7d32;stroke-width:2}
    .box-warn{fill:#fdecec;stroke:#b94a48;stroke-width:1.6}
    .box-mid{fill:#fff4e2;stroke:#c47a1c;stroke-width:2}
    .axis{stroke:#8c95a6;stroke-width:1.4;fill:none}
    .curve{fill:none;stroke:#4b5bb7;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
    .guide{stroke:#2e7d32;stroke-width:1.5;stroke-dasharray:5 4;fill:none}
    .edge{stroke:#8c95a6;stroke-width:1.6;fill:none}
    .title{fill:#1f2330;font-size:17px;font-weight:700;text-anchor:middle;dominant-baseline:central}
    .txt{fill:#1f2330;font-size:14px;font-weight:600;text-anchor:middle;dominant-baseline:central}
    .lbl{fill:#3c4043;font-size:13px;font-weight:500;text-anchor:middle;dominant-baseline:central}
    .small{fill:#5f6673;font-size:12px;font-weight:500;text-anchor:middle;dominant-baseline:central}
    .good{fill:#1f6f2c;font-size:13px;font-weight:700;text-anchor:middle;dominant-baseline:central}
    .accent{fill:#3b4ca8;font-size:13px;font-weight:700;text-anchor:middle;dominant-baseline:central}
    .bad{fill:#a83333;font-size:13px;font-weight:700;text-anchor:middle;dominant-baseline:central}
    @media (prefers-color-scheme: dark){
      .panel{fill:#222635;stroke:#41485c}
      .box{fill:#292e3d;stroke:#c2c7d2}
      .box-obs{fill:#29345f;stroke:#aeb8ff}
      .box-skip{fill:#2b3040;stroke:#98a0b2}
      .box-good{fill:#24452f;stroke:#81c784}
      .box-warn{fill:#4a292b;stroke:#ef9a9a}
      .box-mid{fill:#4a3920;stroke:#f3b562}
      .axis{stroke:#a0a8b8}
      .curve{stroke:#9aa8ff}
      .guide{stroke:#81c784}
      .edge{stroke:#a0a8b8}
      .title{fill:#eef0f6}
      .txt{fill:#eef0f6}
      .lbl{fill:#d6d9e2}
      .small{fill:#b7bcc9}
      .good{fill:#a5d6a7}
      .accent{fill:#aeb8ff}
      .bad{fill:#ef9a9a}
    }`;

const header = (w, h, label) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">
  <style>${STYLE}
  </style>`;

const save = (name, svg) => {
  fs.writeFileSync(path.join(FIG_DIR, name), svg + '</svg>\n');
  return `${name}（${(svg.length / 1024).toFixed(1)} KB）`;
};

// 1. 在线雇佣（秘书问题）事件结构与成功概率曲线
function onlineHiringCurve() {
  const w = 1040;
  const h = 420;
  let s = header(w, h, '左图展示在线雇佣事件 Si 的成功条件，右图展示成功概率下界 (k/N) ln(N/k) 在 k/N = 1/e 处取最大值 1/e');

  // 左面板：序列区间划分
  s += `  <rect class="panel" x="20" y="20" width="515" height="380" rx="12"/>\n`;
  s += `  <text class="title" x="277" y="52">事件 Si：第 i 位是最佳且恰好被雇佣</text>\n`;

  // 4 段序列条
  const yBar = 155;
  const barH = 56;
  s += `  <rect class="box-obs" x="48" y="${yBar}" width="150" height="${barH}" rx="8"/>\n`;
  s += `  <text class="txt" x="123" y="${yBar + 20}">1 … k</text>\n`;
  s += `  <text class="small" x="123" y="${yBar + 40}">只面试，取 BestQ</text>\n`;

  s += `  <rect class="box-skip" x="206" y="${yBar}" width="128" height="${barH}" rx="8"/>\n`;
  s += `  <text class="txt" x="270" y="${yBar + 20}">k+1 … i-1</text>\n`;
  s += `  <text class="small" x="270" y="${yBar + 40}">无人超过 BestQ</text>\n`;

  s += `  <rect class="box-good" x="342" y="${yBar}" width="64" height="${barH}" rx="8"/>\n`;
  s += `  <text class="good" x="374" y="${yBar + 20}">第 i 位</text>\n`;
  s += `  <text class="small" x="374" y="${yBar + 40}">全场最佳</text>\n`;

  s += `  <rect class="box" x="414" y="${yBar}" width="92" height="${barH}" rx="8"/>\n`;
  s += `  <text class="txt" x="460" y="${yBar + 20}">i+1 … N</text>\n`;
  s += `  <text class="small" x="460" y="${yBar + 40}">已结束</text>\n`;

  // 条件说明
  s += `  <text class="accent" x="277" y="262">事件 Bi（前 i-1 人中的最佳落在 1…k）：概率 = k / (i - 1)</text>\n`;
  s += `  <text class="good" x="277" y="294">事件 Ai（全场最佳恰好在位置 i）：概率 = 1 / N</text>\n`;
  s += `  <text class="lbl" x="277" y="330">Ai 与 Bi 相互独立，故 Pr[Si] = (1 / N) · k / (i - 1)</text>\n`;
  s += `  <text class="small" x="277" y="360">对 i = k+1 … N 求和，积分放缩得下界 (k / N) ln(N / k)</text>\n`;

  // 右面板：曲线 f(x) = -x ln x
  s += `  <rect class="panel" x="555" y="20" width="465" height="380" rx="12"/>\n`;
  s += `  <text class="title" x="787" y="52">成功概率下界 f(x) = -x ln x（x = k / N）</text>\n`;

  const x0 = 615;
  const y0 = 335;
  const plotW = 360;
  const plotH = 225;
  s += `  <line class="axis" x1="${x0}" y1="${y0}" x2="${x0 + plotW + 16}" y2="${y0}"/>\n`;
  s += `  <line class="axis" x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - plotH - 16}"/>\n`;
  s += `  <text class="small" x="${x0 + plotW + 6}" y="${y0 + 22}">x = k/N</text>\n`;
  s += `  <text class="small" x="${x0 + 28}" y="${y0 - plotH - 12}">概率下界</text>\n`;

  // 采样曲线 yMax = 0.45
  const yMax = 0.45;
  const pts = [];
  for (let t = 0; t <= 80; t++) {
    const xv = t / 80;
    const yv = xv === 0 ? 0 : -xv * Math.log(xv);
    const px = x0 + xv * plotW;
    const py = y0 - (yv / yMax) * plotH;
    pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
  }
  s += `  <polyline class="curve" points="${pts.join(' ')}"/>\n`;

  // 峰值 (1/e, 1/e)
  const invE = 1 / Math.E;
  const peakX = x0 + invE * plotW;
  const peakY = y0 - (invE / yMax) * plotH;
  s += `  <line class="guide" x1="${peakX.toFixed(1)}" y1="${y0}" x2="${peakX.toFixed(1)}" y2="${peakY.toFixed(1)}"/>\n`;
  s += `  <line class="guide" x1="${x0}" y1="${peakY.toFixed(1)}" x2="${peakX.toFixed(1)}" y2="${peakY.toFixed(1)}"/>\n`;
  s += `  <circle class="box-good" cx="${peakX.toFixed(1)}" cy="${peakY.toFixed(1)}" r="6.5"/>\n`;
  s += `  <text class="good" x="${(peakX + 82).toFixed(1)}" y="${(peakY - 12).toFixed(1)}">峰值 (1/e, 1/e)</text>\n`;
  s += `  <text class="small" x="${(peakX + 82).toFixed(1)}" y="${(peakY + 10).toFixed(1)}">≈ (0.368, 0.368)</text>\n`;
  s += `  <text class="small" x="${x0}" y="${y0 + 18}">0</text>\n`;
  s += `  <text class="good" x="${peakX.toFixed(1)}" y="${y0 + 18}">1/e</text>\n`;
  s += `  <text class="small" x="${x0 + plotW}" y="${y0 + 18}">1</text>\n`;
  s += `  <text class="good" x="${x0 - 24}" y="${peakY.toFixed(1)}">1/e</text>\n`;

  return save('online-hiring-curve.svg', s);
}

// 2. 中心分割元与 Type j 分层分析
function centralSplitterTypes() {
  const w = 1040;
  const h = 400;
  let s = header(w, h, '左图展示排序后位于中间 N/2 区间的中心分割元，右图展示按规模分层的 Type j 子问题互不相交');

  // 左面板：中心分割元
  s += `  <rect class="panel" x="20" y="20" width="465" height="360" rx="12"/>\n`;
  s += `  <text class="title" x="252" y="52">中心分割元（Central Splitter）</text>\n`;

  const bx = 55;
  const by = 148;
  const bw = 395;
  const bh = 58;
  s += `  <rect class="box-warn" x="${bx}" y="${by}" width="${bw * 0.25}" height="${bh}" rx="6"/>\n`;
  s += `  <rect class="box-good" x="${bx + bw * 0.25}" y="${by}" width="${bw * 0.5}" height="${bh}" rx="6"/>\n`;
  s += `  <rect class="box-warn" x="${bx + bw * 0.75}" y="${by}" width="${bw * 0.25}" height="${bh}" rx="6"/>\n`;

  s += `  <text class="bad" x="${bx + bw * 0.125}" y="${by + 29}">前 N/4</text>\n`;
  s += `  <text class="good" x="${bx + bw * 0.5}" y="${by + 20}">中间 N/2 个元素</text>\n`;
  s += `  <text class="small" x="${bx + bw * 0.5}" y="${by + 41}">两侧各至少 N/4</text>\n`;
  s += `  <text class="bad" x="${bx + bw * 0.875}" y="${by + 29}">后 N/4</text>\n`;

  s += `  <text class="lbl" x="252" y="122">按值排序后的当前集合 S（大小 |S| = N）</text>\n`;
  s += `  <text class="good" x="252" y="248">随机选主元命中的概率 Pr = 1/2</text>\n`;
  s += `  <text class="lbl" x="252" y="280">期望尝试次数 ≤ 2，单子问题期望耗时 O(|S|)</text>\n`;
  s += `  <text class="small" x="252" y="314">拆分后左右子问题规模均 ≤ (3/4)|S|</text>\n`;

  // 右面板：Type j 分层
  s += `  <rect class="panel" x="505" y="20" width="515" height="360" rx="12"/>\n`;
  s += `  <text class="title" x="762" y="52">按规模分型（Type j）汇总期望工作量</text>\n`;

  const rows = [
    { label: 'Type 0', range: '(3/4)N < |S| ≤ N', blocks: [[535, 360, 'box-obs', '≤ 1 个子问题']] },
    { label: 'Type 1', range: '(3/4)²N < |S| ≤ (3/4)N', blocks: [[535, 172, 'box-good', '子问题 A'], [717, 178, 'box-good', '子问题 B']] },
    { label: 'Type j', range: '(3/4)^(j+1)N < |S| ≤ (3/4)^j N', blocks: [[535, 82, 'box-mid', 'S₁'], [625, 82, 'box-mid', 'S₂'], [715, 82, 'box-mid', '…'], [805, 90, 'box-mid', '≤ (4/3)^(j+1) 个']] },
  ];

  rows.forEach((r, idx) => {
    const ry = 95 + idx * 78;
    s += `  <text class="accent" x="955" y="${ry + 12}">${r.label}</text>\n`;
    s += `  <text class="small" x="955" y="${ry + 32}">总期望 O(N)</text>\n`;
    s += `  <text class="small" x="715" y="${ry - 6}">${r.range}</text>\n`;
    for (const [x, bw2, cls, txt] of r.blocks) {
      s += `  <rect class="${cls}" x="${x}" y="${ry + 6}" width="${bw2}" height="36" rx="7"/>\n`;
      s += `  <text class="txt" x="${x + bw2 / 2}" y="${ry + 24}">${txt}</text>\n`;
    }
  });

  s += `  <text class="lbl" x="762" y="330">同一 Type j 的子问题两两不相交，每个期望耗时 O(N·(3/4)^j)</text>\n`;
  s += `  <text class="good" x="762" y="356">共 ≤ log_{4/3} N 个类型 ⇒ 总期望运行时间 O(N log N)</text>\n`;

  return save('central-splitter-types.svg', s);
}

console.log('Generated:');
console.log(' -', onlineHiringCurve());
console.log(' -', centralSplitterTypes());
