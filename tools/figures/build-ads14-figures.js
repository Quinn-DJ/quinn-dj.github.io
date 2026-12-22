#!/usr/bin/env node
/**
 * 生成第十四讲（并行算法）的 SVG 图。
 *
 *   node tools/figures/build-ads14-figures.js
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
    .edge{stroke:#8c95a6;stroke-width:1.6;fill:none}
    .node-b{fill:#eef1ff;stroke:#4b5bb7;stroke-width:1.8}
    .node-c{fill:#e7f4e8;stroke:#2e7d32;stroke-width:1.8}
    .box{fill:#ffffff;stroke:#5f6c82;stroke-width:1.6}
    .box-a{fill:#eef1ff;stroke:#4b5bb7;stroke-width:1.8}
    .box-g{fill:#e7f4e8;stroke:#2e7d32;stroke-width:1.8}
    .box-o{fill:#fff4e2;stroke:#c47a1c;stroke-width:1.8}
    .arrow{stroke:#4b5bb7;stroke-width:2;fill:none}
    .title{fill:#1f2330;font-size:17px;font-weight:700;text-anchor:middle;dominant-baseline:central}
    .txt{fill:#1f2330;font-size:13.5px;font-weight:600;text-anchor:middle;dominant-baseline:central}
    .lbl{fill:#3c4043;font-size:13px;font-weight:500;text-anchor:middle;dominant-baseline:central}
    .small{fill:#5f6673;font-size:11.5px;font-weight:500;text-anchor:middle;dominant-baseline:central}
    .accent{fill:#3b4ca8;font-size:13px;font-weight:700;text-anchor:middle;dominant-baseline:central}
    .good{fill:#1f6f2c;font-size:13px;font-weight:700;text-anchor:middle;dominant-baseline:central}
    .orange{fill:#a8640f;font-size:13px;font-weight:700;text-anchor:middle;dominant-baseline:central}
    @media (prefers-color-scheme: dark){
      .panel{fill:#222635;stroke:#41485c}
      .edge{stroke:#a0a8b8}
      .node-b{fill:#29345f;stroke:#aeb8ff}
      .node-c{fill:#24452f;stroke:#81c784}
      .box{fill:#292e3d;stroke:#c2c7d2}
      .box-a{fill:#29345f;stroke:#aeb8ff}
      .box-g{fill:#24452f;stroke:#81c784}
      .box-o{fill:#4a3920;stroke:#f3b562}
      .arrow{stroke:#9aa8ff}
      .title{fill:#eef0f6}
      .txt{fill:#eef0f6}
      .lbl{fill:#d6d9e2}
      .small{fill:#b7bcc9}
      .accent{fill:#aeb8ff}
      .good{fill:#a5d6a7}
      .orange{fill:#f3b562}
    }`;

const header = (w, h, label) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">
  <style>${STYLE}
  </style>
  <defs>
    <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#4b5bb7"/>
    </marker>
  </defs>`;

const save = (name, svg) => {
  fs.writeFileSync(path.join(FIG_DIR, name), svg + '</svg>\n');
  return `${name}（${(svg.length / 1024).toFixed(1)} KB）`;
};

// 1. 平衡二叉树前缀和（课件样本 A = [1,1,2,3,6,2,0,1]）
function parallelPrefixSum() {
  const w = 1040;
  const h = 450;
  let s = header(w, h, '平衡二叉树并行前缀和示例：输入 [1, 1, 2, 3, 6, 2, 0, 1]，上行计算子树和 B，下行计算前缀和 C 得到 [1, 2, 4, 7, 13, 15, 15, 16]');

  s += `  <rect class="panel" x="20" y="20" width="1000" height="410" rx="12"/>\n`;
  s += `  <text class="title" x="520" y="50">平衡二叉树求前缀和：上行算 B(h, i)，下行算 C(h, i)</text>\n`;
  s += `  <text class="small" x="520" y="74">蓝格为子树和 B（自底向上），绿格为该子树最右叶子的前缀和 C（自顶向下）</text>\n`;

  const B = [
    [1, 1, 2, 3, 6, 2, 0, 1],
    [2, 5, 8, 1],
    [7, 9],
    [16],
  ];
  const C = [
    [1, 2, 4, 7, 13, 15, 15, 16],
    [2, 7, 15, 16],
    [7, 16],
    [16],
  ];

  // 计算每层坐标：h=3 在顶部，h=0 在底部
  const ys = [360, 275, 190, 112];
  const xs = [];
  xs[0] = Array.from({ length: 8 }, (_, i) => 100 + i * 120);
  for (let lv = 1; lv <= 3; lv++) {
    xs[lv] = [];
    for (let i = 0; i < xs[lv - 1].length / 2; i++) {
      xs[lv].push((xs[lv - 1][2 * i] + xs[lv - 1][2 * i + 1]) / 2);
    }
  }

  // 先画树边
  for (let lv = 1; lv <= 3; lv++) {
    for (let i = 0; i < xs[lv].length; i++) {
      const px = xs[lv][i];
      const py = ys[lv];
      const lx = xs[lv - 1][2 * i];
      const rx = xs[lv - 1][2 * i + 1];
      const cy = ys[lv - 1];
      s += `  <line class="edge" x1="${px}" y1="${py + 18}" x2="${lx}" y2="${cy - 18}"/>\n`;
      s += `  <line class="edge" x1="${px}" y1="${py + 18}" x2="${rx}" y2="${cy - 18}"/>\n`;
    }
  }

  // 画每层节点（左半 B，右半 C）
  for (let lv = 0; lv <= 3; lv++) {
    s += `  <text class="small" x="45" y="${ys[lv]}">h = ${lv}</text>\n`;
    for (let i = 0; i < xs[lv].length; i++) {
      const x = xs[lv][i];
      const y = ys[lv];
      s += `  <rect class="node-b" x="${x - 38}" y="${y - 17}" width="37" height="34" rx="5"/>\n`;
      s += `  <rect class="node-c" x="${x + 1}" y="${y - 17}" width="37" height="34" rx="5"/>\n`;
      s += `  <text class="accent" x="${x - 19.5}" y="${y}">${B[lv][i]}</text>\n`;
      s += `  <text class="good" x="${x + 19.5}" y="${y}">${C[lv][i]}</text>\n`;
    }
  }

  s += `  <text class="lbl" x="520" y="408">输出 C(0, 1..8) = [1, 2, 4, 7, 13, 15, 15, 16]；深度 T(n) = O(log n)，总工作量 W(n) = O(n)</text>\n`;

  return save('parallel-prefix-sum.svg', s);
}

// 2. 随机采样求最大值：三轮 O(1) 时间、O(n) 工作量规约
function parallelMaxSampling() {
  const w = 1040;
  const h = 360;
  let s = header(w, h, '随机采样求最大值中 Step 2 的三轮确定性规约：从 n^(7/8) 经 n^(3/4)、n^(1/2) 到 1，每轮 O(1) 时间、O(n) 工作量');

  s += `  <rect class="panel" x="20" y="20" width="1000" height="320" rx="12"/>\n`;
  s += `  <text class="title" x="520" y="50">随机采样求最大值：Step 2 三轮 O(1) 时间、O(n) 工作量规约</text>\n`;

  const stages = [
    { x: 50, w: 180, cls: 'box', t1: '输入数组 A', t2: 'n 个元素', sub: '随机抽取 n^(7/8) 个' },
    { x: 280, w: 195, cls: 'box-a', t1: '样本数组 B', t2: 'n^(7/8) 个元素', sub: '分 n^(3/4) 块 × n^(1/8)' },
    { x: 525, w: 195, cls: 'box-o', t1: '第 1 轮块最大值', t2: 'n^(3/4) 个候选', sub: '分 n^(1/2) 块 × n^(1/4)' },
    { x: 770, w: 205, cls: 'box-g', t1: '第 2 轮块最大值', t2: 'n^(1/2) 个候选 → M', sub: '两两比较得 M' },
  ];

  stages.forEach((st, idx) => {
    const cy = 155;
    s += `  <rect class="${st.cls}" x="${st.x}" y="${cy - 42}" width="${st.w}" height="84" rx="10"/>\n`;
    s += `  <text class="txt" x="${st.x + st.w / 2}" y="${cy - 14}">${st.t1}</text>\n`;
    s += `  <text class="accent" x="${st.x + st.w / 2}" y="${cy + 16}">${st.t2}</text>\n`;
    s += `  <text class="small" x="${st.x + st.w / 2}" y="${cy + 62}">${st.sub}</text>\n`;

    if (idx < stages.length - 1) {
      const next = stages[idx + 1];
      s += `  <line class="arrow" x1="${st.x + st.w + 4}" y1="${cy}" x2="${next.x - 6}" y2="${cy}" marker-end="url(#arr)"/>\n`;
    }
  });

  // 底部工作量核算条
  s += `  <text class="lbl" x="377" y="254">第 1 轮工作量：n^(3/4) × (n^(1/8))² = O(n)</text>\n`;
  s += `  <text class="lbl" x="622" y="254">第 2 轮工作量：n^(1/2) × (n^(1/4))² = O(n)</text>\n`;
  s += `  <text class="lbl" x="872" y="254">第 3 轮：(n^(1/2))² = O(n)</text>\n`;
  s += `  <text class="good" x="520" y="302">高概率下 A 中大于 M 的元素 ≤ n^(1/4) 个；Step 3 一次无碰撞重投即可找出全局最大值（总计 T = O(1), W = O(n)）</text>\n`;

  return save('parallel-max-sampling.svg', s);
}

console.log('Generated:');
console.log(' -', parallelPrefixSum());
console.log(' -', parallelMaxSampling());
