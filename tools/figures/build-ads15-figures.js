#!/usr/bin/env node
/**
 * 生成第十五讲（外部排序）的 SVG 图。
 *
 *   node tools/figures/build-ads15-figures.js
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
    .hdr{fill:#eef1ff;stroke:#4b5bb7;stroke-width:1.4}
    .cell{fill:#ffffff;stroke:#cfd5e2;stroke-width:1.1}
    .cell-zero{fill:#f2f4f8;stroke:#cfd5e2;stroke-width:1.1}
    .cell-out{fill:#e7f4e8;stroke:#2e7d32;stroke-width:1.5}
    .cell-done{fill:#fff4e2;stroke:#c47a1c;stroke-width:1.8}
    .node-int{fill:#eef1ff;stroke:#4b5bb7;stroke-width:1.8}
    .node-leaf{fill:#e7f4e8;stroke:#2e7d32;stroke-width:1.8}
    .box-act{fill:#eef1ff;stroke:#4b5bb7;stroke-width:1.8}
    .box-frz{fill:#fdecec;stroke:#b94a48;stroke-width:1.8;stroke-dasharray:5 3}
    .edge{stroke:#8c95a6;stroke-width:1.7;fill:none}
    .title{fill:#1f2330;font-size:17px;font-weight:700;text-anchor:middle;dominant-baseline:central}
    .txt{fill:#1f2330;font-size:14px;font-weight:600;text-anchor:middle;dominant-baseline:central}
    .lbl{fill:#3c4043;font-size:13px;font-weight:500;text-anchor:middle;dominant-baseline:central}
    .small{fill:#5f6673;font-size:12px;font-weight:500;text-anchor:middle;dominant-baseline:central}
    .accent{fill:#3b4ca8;font-size:13.5px;font-weight:700;text-anchor:middle;dominant-baseline:central}
    .good{fill:#1f6f2c;font-size:13.5px;font-weight:700;text-anchor:middle;dominant-baseline:central}
    .bad{fill:#a83333;font-size:13px;font-weight:700;text-anchor:middle;dominant-baseline:central}
    @media (prefers-color-scheme: dark){
      .panel{fill:#222635;stroke:#41485c}
      .hdr{fill:#29345f;stroke:#aeb8ff}
      .cell{fill:#292e3d;stroke:#485066}
      .cell-zero{fill:#252938;stroke:#485066}
      .cell-out{fill:#24452f;stroke:#81c784}
      .cell-done{fill:#4a3920;stroke:#f3b562}
      .node-int{fill:#29345f;stroke:#aeb8ff}
      .node-leaf{fill:#24452f;stroke:#81c784}
      .box-act{fill:#29345f;stroke:#aeb8ff}
      .box-frz{fill:#4a292b;stroke:#ef9a9a}
      .edge{stroke:#a0a8b8}
      .title{fill:#eef0f6}
      .txt{fill:#eef0f6}
      .lbl{fill:#d6d9e2}
      .small{fill:#b7bcc9}
      .accent{fill:#aeb8ff}
      .good{fill:#a5d6a7}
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

// 1. 3 磁带 2-路多相归并（34 个顺串，Fibonacci 21+13）
function polyphaseMerge() {
  const w = 1040;
  const h = 340;
  let s = header(w, h, '3 条磁带 2-路多相归并过程：34 个顺串按 Fibonacci 数 21 与 13 分配到 T2 和 T3，经 7 趟无复制归并得到 1 个有序顺串');

  s += `  <rect class="panel" x="20" y="20" width="1000" height="300" rx="12"/>\n`;
  s += `  <text class="title" x="520" y="50">多相归并（Polyphase Merge）：34 个顺串按 21 + 13 分配（0 次额外复制）</text>\n`;

  const cols = [
    { label: '磁带', vals: ['T1', 'T2', 'T3'] },
    { label: '初始', vals: ['34', '0', '0'], out: -1 },
    { label: '分配', vals: ['0', '21', '13'], out: -1 },
    { label: '第 1 趟', vals: ['13', '8', '0'], out: 0 },
    { label: '第 2 趟', vals: ['5', '0', '8'], out: 2 },
    { label: '第 3 趟', vals: ['0', '5', '3'], out: 1 },
    { label: '第 4 趟', vals: ['3', '2', '0'], out: 0 },
    { label: '第 5 趟', vals: ['1', '0', '2'], out: 2 },
    { label: '第 6 趟', vals: ['0', '1', '1'], out: 1 },
    { label: '第 7 趟', vals: ['1', '0', '0'], out: 0, done: true },
  ];

  const startX = 48;
  const colW = 94;
  const startY = 82;
  const rowH = 48;

  cols.forEach((c, ci) => {
    const x = startX + ci * colW;
    s += `  <rect class="hdr" x="${x}" y="${startY}" width="${colW - 6}" height="38" rx="6"/>\n`;
    s += `  <text class="accent" x="${x + (colW - 6) / 2}" y="${startY + 19}">${c.label}</text>\n`;

    c.vals.forEach((v, ri) => {
      const y = startY + 44 + ri * rowH;
      let cls = 'cell';
      if (ci === 0) cls = 'hdr';
      else if (c.done && ri === 0) cls = 'cell-done';
      else if (c.out === ri) cls = 'cell-out';
      else if (v === '0') cls = 'cell-zero';

      s += `  <rect class="${cls}" x="${x}" y="${y}" width="${colW - 6}" height="${rowH - 6}" rx="6"/>\n`;
      const txtCls = ci === 0 ? 'accent' : c.out === ri ? 'good' : v === '0' ? 'small' : 'txt';
      s += `  <text class="${txtCls}" x="${x + (colW - 6) / 2}" y="${y + (rowH - 6) / 2}">${v}</text>\n`;
    });
  });

  s += `  <text class="good" x="520" y="290">绿色格为该趟的输出磁带：每趟恰好倒空一条输入磁带，顺串数沿 Fibonacci 数列 34 → 21,13 → 13,8 → 8,5 → 5,3 → 3,2 → 2,1 → 1,1 → 1 收敛</text>\n`;

  return save('polyphase-merge.svg', s);
}

// 2. 置换选择状态示意 + Huffman 最优归并树
function replacementSelectionHuffman() {
  const w = 1040;
  const h = 400;
  let s = header(w, h, '左图展示置换选择最小堆与冻结区如何生成超过内存容量 M=3 的顺串；右图展示长度 2、4、5、15 的 Huffman 最优归并树');

  // 左面板：置换选择（M=3，展示 Run 1 的关键变化）
  s += `  <rect class="panel" x="20" y="20" width="535" height="360" rx="12"/>\n`;
  s += `  <text class="title" x="287" y="50">置换选择（M = 3）：生成 Run 1 过程</text>\n`;
  s += `  <text class="small" x="287" y="74">蓝框为当前顺串活跃堆，红虚框为冻结区（留给下一顺串）</text>\n`;

  const steps = [
    { lbl: '初始堆', act: ['11', '81', '94'], frz: [], out: '—' },
    { lbl: '出 11 读 96', act: ['81', '94', '96'], frz: [], out: '11' },
    { lbl: '出 81 读 12', act: ['94', '96'], frz: ['12'], out: '11, 81' },
    { lbl: '出 94 读 35', act: ['96'], frz: ['12', '35'], out: '11, 81, 94' },
    { lbl: '出 96 读 17', act: [], frz: ['12', '35', '17'], out: '11, 81, 94, 96' },
  ];

  steps.forEach((st, idx) => {
    const y = 104 + idx * 50;
    s += `  <text class="lbl" x="92" y="${y + 16}">${st.lbl}</text>\n`;
    for (let i = 0; i < 3; i++) {
      const bx = 162 + i * 62;
      if (i < st.act.length) {
        s += `  <rect class="box-act" x="${bx}" y="${y}" width="54" height="32" rx="6"/>\n`;
        s += `  <text class="accent" x="${bx + 27}" y="${y + 16}">${st.act[i]}</text>\n`;
      } else {
        const fi = i - st.act.length;
        s += `  <rect class="box-frz" x="${bx}" y="${y}" width="54" height="32" rx="6"/>\n`;
        s += `  <text class="bad" x="${bx + 27}" y="${y + 16}">${st.frz[fi]}</text>\n`;
      }
    }
    s += `  <text class="good" x="452" y="${y + 16}">${st.out}</text>\n`;
  });

  s += `  <text class="small" x="452" y="92">当前 Run 1 输出</text>\n`;
  s += `  <text class="lbl" x="287" y="356">Run 1 长度 4；解冻 [12, 35, 17] 后 Run 2 长达 8，总顺串数由 5 降为 3</text>\n`;

  // 右面板：Huffman 最优归并树（2, 4, 5, 15）
  s += `  <rect class="panel" x="575" y="20" width="445" height="360" rx="12"/>\n`;
  s += `  <text class="title" x="797" y="50">不等长顺串最优归并（Huffman 树）</text>\n`;

  const nodes = {
    n26: [810, 110, '26', 'node-int'],
    n11: [740, 185, '11', 'node-int'],
    n15: [890, 185, '15', 'node-leaf'],
    n6: [680, 260, '6', 'node-int'],
    n5: [800, 260, '5', 'node-leaf'],
    n2: [635, 328, '2', 'node-leaf'],
    n4: [725, 328, '4', 'node-leaf'],
  };
  const edges = [
    ['n26', 'n11'],
    ['n26', 'n15'],
    ['n11', 'n6'],
    ['n11', 'n5'],
    ['n6', 'n2'],
    ['n6', 'n4'],
  ];

  for (const [u, v] of edges) {
    s += `  <line class="edge" x1="${nodes[u][0]}" y1="${nodes[u][1]}" x2="${nodes[v][0]}" y2="${nodes[v][1]}"/>\n`;
  }
  for (const k of Object.keys(nodes)) {
    const [x, y, val, cls] = nodes[k];
    s += `  <circle class="${cls}" cx="${x}" cy="${y}" r="21"/>\n`;
    s += `  <text class="txt" x="${x}" y="${y}">${val}</text>\n`;
  }

  s += `  <text class="good" x="885" y="316">总归并记录数：</text>\n`;
  s += `  <text class="lbl" x="885" y="340">6 + 11 + 26 = 43</text>\n`;
  s += `  <text class="small" x="885" y="362">(= 2×3 + 4×3 + 5×2 + 15×1)</text>\n`;

  return save('replacement-selection-huffman.svg', s);
}

console.log('Generated:');
console.log(' -', polyphaseMerge());
console.log(' -', replacementSelectionHuffman());
