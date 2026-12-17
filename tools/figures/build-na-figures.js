#!/usr/bin/env node
/**
 * 生成数值分析笔记中的矢量图：
 *
 *   node tools/figures/build-na-figures.js
 *
 * 1. toy-fpn-line.svg：浮点系统 (beta=2, p=3, L=-1, U=1) 在正半轴上的分布
 */

const fs = require('fs');
const path = require('path');

const FIG_DIR = path.join(__dirname, '../../docs/math/na/figures');
fs.mkdirSync(FIG_DIR, { recursive: true });

const FONT = "'LXGW WenKai','LXGW WenKai Screen','PingFang SC','Noto Sans SC',ui-sans-serif,-apple-system,Arial,sans-serif";
const MONO = "'LXGW WenKai Mono','LXGW WenKai',ui-monospace,SFMono-Regular,Menlo,Consolas,monospace";

const STYLE = `
    .axis{stroke:#5f6368;stroke-width:1.6;fill:none}
    .tick{stroke:#5f6368;stroke-width:1.2;fill:none}
    .bracket{stroke:#6b7280;stroke-width:1.25;fill:none}
    .bracket-sub{stroke:#d17a22;stroke-width:1.25;fill:none}
    .guide{stroke:#9aa0a6;stroke-width:1;fill:none;stroke-dasharray:3 3}
    .dot-norm{fill:#3f51b5;stroke:#283593;stroke-width:1.2}
    .dot-sub{fill:#d17a22;stroke:#9a5211;stroke-width:1.2}
    .dot-zero{fill:#ffffff;stroke:#5f6368;stroke-width:1.8}
    .title{fill:#1f2330;font-family:${FONT};font-size:15px;font-weight:600}
    .text{fill:#1f2330;font-family:${FONT};font-size:13px;font-weight:500;text-anchor:middle}
    .small{fill:#4b5563;font-family:${FONT};font-size:12px;font-weight:500;text-anchor:middle}
    .small-sub{fill:#9a5211;font-family:${FONT};font-size:12px;font-weight:500;text-anchor:middle}
    .mono{fill:#1f2330;font-family:${MONO};font-size:12.5px;font-weight:600;text-anchor:middle}
    .legend{fill:#3c4043;font-family:${FONT};font-size:12.5px;font-weight:500;dominant-baseline:central}
    .badge{fill:#3f51b5;font-family:${MONO};font-size:12px;font-weight:600;text-anchor:middle}
    .badge-left{fill:#3f51b5;font-family:${MONO};font-size:12px;font-weight:600;text-anchor:start}
    .small-left{fill:#4b5563;font-family:${FONT};font-size:12px;font-weight:500;text-anchor:start}
    .small-sub-left{fill:#9a5211;font-family:${FONT};font-size:12px;font-weight:500;text-anchor:start}
    .arrow-head{fill:#5f6368}
    @media (prefers-color-scheme: dark){
      .axis,.tick{stroke:#b0b5bf}
      .bracket{stroke:#9ca3af}
      .bracket-sub{stroke:#ffb74d}
      .guide{stroke:#6b7280}
      .dot-norm{fill:#9fa8da;stroke:#c5cae9}
      .dot-sub{fill:#ffb74d;stroke:#ffe0b2}
      .dot-zero{fill:#1e2128;stroke:#b0b5bf}
      .title,.text,.mono{fill:#e8eaf6}
      .small,.small-left,.legend{fill:#c7cad6}
      .small-sub,.small-sub-left{fill:#ffcc80}
      .badge,.badge-left{fill:#9fa8da}
      .arrow-head{fill:#b0b5bf}
    }`;

function fixed(v) {
  return Number(v.toFixed(2));
}

function topBracket(x1, x2, y, h, cls) {
  const mx = (x1 + x2) / 2;
  return `  <path class="${cls}" d="M${fixed(x1)},${fixed(y)} L${fixed(x1)},${fixed(y - h)} L${fixed(x2)},${fixed(y - h)} L${fixed(x2)},${fixed(y)}"/>\n`;
}

function toyFpnLine() {
  const width = 840;
  const height = 250;
  const left = 52;
  const right = 788;
  const axisY = 148;
  const maxVal = 3.7;
  const X = (v) => left + (v / maxVal) * (right - left);

  const subnormals = [0.125, 0.25, 0.375];
  const normEneg1 = [0.5, 0.625, 0.75, 0.875];
  const normE0 = [1.0, 1.25, 1.5, 1.75];
  const normE1 = [2.0, 2.5, 3.0, 3.5];
  const allNorm = [...normEneg1, ...normE0, ...normE1];

  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"
  viewBox="0 0 ${width} ${height}" role="img" aria-label="浮点系统 beta=2, p=3, L=-1, U=1 正半轴正规数与次正规数分布图">
  <style>${STYLE}
  </style>
  <defs>
    <marker id="axis-arrow" viewBox="0 0 10 10" refX="9" refY="5"
      markerWidth="6.5" markerHeight="6.5" orient="auto">
      <path class="arrow-head" d="M0,1 L10,5 L0,9 z"/>
    </marker>
  </defs>\n`;

  // Title & Legend
  svg += `  <text class="title" x="${left}" y="30">浮点系统 (β = 2, p = 3, L = -1, U = 1) 正半轴分布</text>\n`;

  const legY = 26;
  svg += `  <circle class="dot-norm" cx="520" cy="${legY}" r="4.5"/>\n`;
  svg += `  <text class="legend" x="531" y="${legY}">正规浮点数</text>\n`;
  svg += `  <circle class="dot-sub" cx="628" cy="${legY}" r="4.5"/>\n`;
  svg += `  <text class="legend" x="639" y="${legY}">次正规数</text>\n`;
  svg += `  <circle class="dot-zero" cx="720" cy="${legY}" r="4.5"/>\n`;
  svg += `  <text class="legend" x="731" y="${legY}">零点</text>\n`;

  // Subtle vertical guides at exponent boundaries 0.5, 1, 2, 3.5
  for (const b of [0.5, 1.0, 2.0, 3.5]) {
    svg += `  <line class="guide" x1="${fixed(X(b))}" y1="106" x2="${fixed(X(b))}" y2="${axisY - 6}"/>\n`;
  }

  // Top brackets showing exponent bins and step sizes
  const brY = 104;
  svg += topBracket(X(0.125), X(0.375), brY, 8, 'bracket-sub');
  svg += `  <text class="small-sub" x="${fixed((X(0.125) + X(0.375)) / 2)}" y="87">次正规</text>\n`;
  svg += `  <text class="small-sub" x="${fixed((X(0.125) + X(0.375)) / 2)}" y="71">Δ = 1/8</text>\n`;

  svg += topBracket(X(0.5), X(0.875), brY, 8, 'bracket');
  svg += `  <text class="small" x="${fixed((X(0.5) + X(0.875)) / 2)}" y="87">e = -1</text>\n`;
  svg += `  <text class="small" x="${fixed((X(0.5) + X(0.875)) / 2)}" y="71">Δ = 1/8</text>\n`;

  svg += topBracket(X(1.0), X(1.75), brY, 8, 'bracket');
  svg += `  <text class="small" x="${fixed((X(1.0) + X(1.75)) / 2)}" y="87">e = 0</text>\n`;
  svg += `  <text class="small" x="${fixed((X(1.0) + X(1.75)) / 2)}" y="71">Δ = 1/4</text>\n`;

  svg += topBracket(X(2.0), X(3.5), brY, 8, 'bracket');
  svg += `  <text class="small" x="${fixed((X(2.0) + X(3.5)) / 2)}" y="87">e = 1</text>\n`;
  svg += `  <text class="small" x="${fixed((X(2.0) + X(3.5)) / 2)}" y="71">Δ = 1/2</text>\n`;

  // Main number line
  svg += `  <line class="axis" x1="${left - 8}" y1="${axisY}" x2="${right + 16}" y2="${axisY}" marker-end="url(#axis-arrow)"/>\n`;

  // Major tick labels on axis
  const labeledTicks = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5];
  for (const v of labeledTicks) {
    const x = fixed(X(v));
    svg += `  <line class="tick" x1="${x}" y1="${axisY + 6}" x2="${x}" y2="${axisY + 13}"/>\n`;
    svg += `  <text class="mono" x="${x}" y="${axisY + 29}">${v}</text>\n`;
  }

  // Points on axis
  svg += `  <circle class="dot-zero" cx="${fixed(X(0))}" cy="${axisY}" r="5"/>\n`;
  for (const v of subnormals) {
    svg += `  <circle class="dot-sub" cx="${fixed(X(v))}" cy="${axisY}" r="4.3"/>\n`;
  }
  for (const v of allNorm) {
    svg += `  <circle class="dot-norm" cx="${fixed(X(v))}" cy="${axisY}" r="4.8"/>\n`;
  }

  // Bottom callouts for subnormals, UFL, and OFL (cleanly separated)
  const uflX = fixed(X(0.5));
  const oflX = fixed(X(3.5));
  const subMidX = fixed(X(0.25));

  // UFL elbow leader stops at y=200, pointing right to open space
  const uflLabelX = fixed(X(0.88));
  svg += `  <path class="guide" d="M${uflX},${axisY + 35} L${uflX},200 L${uflLabelX - 6},200"/>\n`;
  svg += `  <text class="badge-left" x="${uflLabelX}" y="204">UFL = 0.5  (1.00₂ × 2⁻¹)</text>\n`;

  // Subnormal leader drops from x=0.25 down to y=224 (well below UFL)
  svg += `  <line class="guide" x1="${subMidX}" y1="${axisY + 8}" x2="${subMidX}" y2="222"/>\n`;
  svg += `  <text class="small-sub-left" x="${left - 4}" y="236">次正规数填补 (0, UFL) 空隙：0.125, 0.25, 0.375</text>\n`;

  // OFL callout under 3.5
  svg += `  <line class="guide" x1="${oflX}" y1="${axisY + 35}" x2="${oflX}" y2="200"/>\n`;
  svg += `  <text class="badge" x="${oflX}" y="216">OFL = 3.5</text>\n`;
  svg += `  <text class="small" x="${oflX}" y="234">(1.11₂ × 2¹)</text>\n`;

  svg += `</svg>\n`;

  fs.writeFileSync(path.join(FIG_DIR, 'toy-fpn-line.svg'), svg);
  return 'toy-fpn-line.svg';
}

const out = toyFpnLine();
console.log('Generated:', path.join(FIG_DIR, out));
