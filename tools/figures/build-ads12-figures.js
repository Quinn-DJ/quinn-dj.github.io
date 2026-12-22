#!/usr/bin/env node
/**
 * 生成第十二讲（局部搜索）的 SVG 图。
 *
 *   node tools/figures/build-ads12-figures.js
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
    .curve{fill:none;stroke:#4b5bb7;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
    .axis{stroke:#8c95a6;stroke-width:1.4;fill:none}
    .edge{stroke:#8c95a6;stroke-width:1.8;fill:none}
    .edge-good{stroke:#2e7d32;stroke-width:2.4;fill:none}
    .edge-bad{stroke:#b94a48;stroke-width:2.2;fill:none;stroke-dasharray:6 4}
    .jump{fill:none;stroke:#c47a1c;stroke-width:2.2;stroke-dasharray:6 4}
    .node{fill:#ffffff;stroke:#5f6c82;stroke-width:1.8}
    .node-a{fill:#eef1ff;stroke:#4b5bb7;stroke-width:2.2}
    .node-b{fill:#e7f4e8;stroke:#2e7d32;stroke-width:2.2}
    .node-warn{fill:#fdecec;stroke:#b94a48;stroke-width:2.2}
    .node-sel{fill:#fff4e2;stroke:#c47a1c;stroke-width:2.4}
    .cut-line{stroke:#4b5bb7;stroke-width:1.8;stroke-dasharray:6 5;fill:none}
    .title{fill:#1f2330;font-size:17px;font-weight:700;text-anchor:middle;dominant-baseline:central}
    .txt{fill:#1f2330;font-size:14.5px;font-weight:600;text-anchor:middle;dominant-baseline:central}
    .lbl{fill:#3c4043;font-size:13px;font-weight:500;text-anchor:middle;dominant-baseline:central}
    .small{fill:#5f6673;font-size:12px;font-weight:500;text-anchor:middle;dominant-baseline:central}
    .good{fill:#1f6f2c;font-size:13px;font-weight:700;text-anchor:middle;dominant-baseline:central}
    .bad{fill:#a83333;font-size:13px;font-weight:700;text-anchor:middle;dominant-baseline:central}
    .orange{fill:#a8640f;font-size:13px;font-weight:700;text-anchor:middle;dominant-baseline:central}
    @media (prefers-color-scheme: dark){
      .panel{fill:#222635;stroke:#41485c}
      .curve{stroke:#9aa8ff}
      .axis{stroke:#a0a8b8}
      .edge{stroke:#a0a8b8}
      .edge-good{stroke:#81c784}
      .edge-bad{stroke:#ef9a9a}
      .jump{stroke:#f3b562}
      .node{fill:#292e3d;stroke:#c2c7d2}
      .node-a{fill:#29345f;stroke:#aeb8ff}
      .node-b{fill:#24452f;stroke:#81c784}
      .node-warn{fill:#4a292b;stroke:#ef9a9a}
      .node-sel{fill:#4a3920;stroke:#f3b562}
      .cut-line{stroke:#aeb8ff}
      .title{fill:#eef0f6}
      .txt{fill:#eef0f6}
      .lbl{fill:#d6d9e2}
      .small{fill:#b7bcc9}
      .good{fill:#a5d6a7}
      .bad{fill:#ef9a9a}
      .orange{fill:#f3b562}
    }`;

const header = (w, h, label) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">
  <style>${STYLE}
  </style>
  <defs>
    <marker id="arr-orange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#c47a1c"/>
    </marker>
    <marker id="arr-gray" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#8c95a6"/>
    </marker>
  </defs>`;

const save = (name, svg) => {
  fs.writeFileSync(path.join(FIG_DIR, name), svg + '</svg>\n');
  return `${name}（${(svg.length / 1024).toFixed(1)} KB）`;
};

// 1. 局部最优地形与顶点覆盖星形图反例
function localSearchLandscape() {
  const w = 1040;
  const h = 420;
  let s = header(w, h, '左图展示梯度下降陷入局部极小而模拟退火越过势垒到达全局极小；右图展示顶点覆盖星形图的局部最优与全局最优');

  // 左面板：能量/代价地形
  s += `  <rect class="panel" x="20" y="20" width="540" height="380" rx="12"/>\n`;
  s += `  <text class="title" x="290" y="50">代价地形：局部最优与越过势垒</text>\n`;

  // 坐标轴
  s += `  <line class="axis" x1="65" y1="340" x2="525" y2="340" marker-end="url(#arr-gray)"/>\n`;
  s += `  <line class="axis" x1="65" y1="340" x2="65" y2="85" marker-end="url(#arr-gray)"/>\n`;
  s += `  <text class="small" x="500" y="362">解空间 S</text>\n`;
  s += `  <text class="small" x="98" y="96">cost(S)</text>\n`;

  // 曲线：左高 -> 局部谷底 (210, 240) -> 势垒峰 (305, 165) -> 全局谷底 (420, 310) -> 右高
  s += `  <path class="curve" d="M 85 135 C 125 140, 160 245, 210 245 C 255 245, 270 165, 305 165 C 345 165, 375 310, 420 310 C 460 310, 485 180, 515 145"/>\n`;

  // 初始点、局部最优点、全局最优点
  s += `  <circle class="node-a" cx="122" cy="155" r="7"/>\n`;
  s += `  <text class="lbl" x="122" y="130">初始解</text>\n`;

  s += `  <circle class="node-warn" cx="210" cy="245" r="8"/>\n`;
  s += `  <text class="bad" x="210" y="274">局部最优</text>\n`;
  s += `  <text class="small" x="210" y="294">梯度下降停在这里</text>\n`;

  s += `  <circle class="node-b" cx="420" cy="310" r="8"/>\n`;
  s += `  <text class="good" x="420" y="330" dy="-42">全局最优</text>\n`;

  // 上坡跳跃箭头（模拟退火/Metropolis）
  s += `  <path class="jump" d="M 218 236 Q 275 110, 345 182" marker-end="url(#arr-orange)"/>\n`;
  s += `  <text class="orange" x="295" y="128">以概率 exp(-Δcost/kT) 上坡</text>\n`;

  // 右面板：顶点覆盖星形图
  s += `  <rect class="panel" x="585" y="20" width="435" height="380" rx="12"/>\n`;
  s += `  <text class="title" x="802" y="50">顶点覆盖反例：先删中心点</text>\n`;

  // 上半：局部最优（选 4 个叶子）
  const drawStar = (cx, cy, selectCenter, subtitle, subCls) => {
    const leaves = [
      [cx - 85, cy - 42],
      [cx - 85, cy + 42],
      [cx + 85, cy - 42],
      [cx + 85, cy + 42],
    ];
    for (const [lx, ly] of leaves) {
      s += `  <line class="edge" x1="${cx}" y1="${cy}" x2="${lx}" y2="${ly}"/>\n`;
    }
    s += `  <circle class="${selectCenter ? 'node-b' : 'node'}" cx="${cx}" cy="${cy}" r="16"/>\n`;
    s += `  <text class="txt" x="${cx}" y="${cy}">c</text>\n`;
    leaves.forEach(([lx, ly], idx) => {
      s += `  <circle class="${selectCenter ? 'node' : 'node-warn'}" cx="${lx}" cy="${ly}" r="15"/>\n`;
      s += `  <text class="txt" x="${lx}" y="${ly}">v${idx + 1}</text>\n`;
    });
    s += `  <text class="${subCls}" x="${cx}" y="${cy + 68}">${subtitle}</text>\n`;
  };

  drawStar(802, 138, false, '局部最优：|S| = 4（再删任意叶子都不覆盖）', 'bad');
  drawStar(802, 295, true, '全局最优：|S*| = 1（只留中心点 c）', 'good');

  return save('local-search-landscape.svg', s);
}

// 2. MAX-CUT / Hopfield 单点翻转过程
function maxcutStateFlip() {
  const w = 1040;
  const h = 390;
  let s = header(w, h, 'MAX-CUT 单点翻转示例：翻转不满意节点 u 使割值从 7 增至 13，所有节点达到满意状态');

  const drawState = (ox, title, uInA, phiText, footer, footCls) => {
    s += `  <rect class="panel" x="${ox}" y="20" width="465" height="350" rx="12"/>\n`;
    s += `  <text class="title" x="${ox + 232}" y="50">${title}</text>\n`;
    // 分割线
    const cutX = ox + 232;
    s += `  <line class="cut-line" x1="${cutX}" y1="78" x2="${cutX}" y2="295"/>\n`;
    s += `  <text class="lbl" x="${ox + 115}" y="82">集合 A (+1)</text>\n`;
    s += `  <text class="lbl" x="${ox + 350}" y="82">集合 B (-1)</text>\n`;

    // 4 个节点：a(左), b(左), u(左或右), d(右)
    const pos = {
      a: [ox + 95, 135],
      b: [ox + 95, 255],
      u: uInA ? [ox + 178, 195] : [ox + 288, 195],
      d: [ox + 375, 195],
    };
    const side = { a: 'A', b: 'A', u: uInA ? 'A' : 'B', d: 'B' };
    const edges = [
      ['a', 'u', 5],
      ['b', 'u', 4],
      ['u', 'd', 3],
      ['a', 'd', 4],
    ];

    for (const [p, q, wt] of edges) {
      const [x1, y1] = pos[p];
      const [x2, y2] = pos[q];
      const isGood = side[p] !== side[q];
      s += `  <line class="${isGood ? 'edge-good' : 'edge-bad'}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>\n`;
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2 - (p === 'a' && q === 'd' ? 14 : 11);
      s += `  <text class="${isGood ? 'good' : 'bad'}" x="${mx}" y="${my}">${wt}</text>\n`;
    }

    for (const k of ['a', 'b', 'u', 'd']) {
      const [x, y] = pos[k];
      let cls = side[k] === 'A' ? 'node-a' : 'node-b';
      if (k === 'u' && uInA) cls = 'node-sel';
      s += `  <circle class="${cls}" cx="${x}" cy="${y}" r="20"/>\n`;
      s += `  <text class="txt" x="${x}" y="${y}">${k}</text>\n`;
    }

    s += `  <text class="lbl" x="${ox + 232}" y="316">${phiText}</text>\n`;
    s += `  <text class="${footCls}" x="${ox + 232}" y="344">${footer}</text>\n`;
  };

  drawState(
    20,
    '翻转前：节点 u 不满意',
    true,
    'u 的好边权和 = 3，坏边权和 = 5 + 4 = 9',
    '割值 w(A, B) = 3 + 4 = 7',
    'bad'
  );

  // 中间箭头
  s += `  <line class="jump" x1="495" y1="195" x2="545" y2="195" marker-end="url(#arr-orange)"/>\n`;
  s += `  <text class="orange" x="520" y="172">翻转 u</text>\n`;

  drawState(
    555,
    '翻转后：u 移入集合 B',
    false,
    'u 的好边权和 = 5 + 4 = 9，坏边权和 = 3（所有点均满意）',
    '割值 w(A, B) = 5 + 4 + 4 = 13（增量为 +6）',
    'good'
  );

  return save('maxcut-state-flip.svg', s);
}

console.log('Generated:');
console.log(' -', localSearchLandscape());
console.log(' -', maxcutStateFlip());
