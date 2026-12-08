#!/usr/bin/env node
/**
 * 生成 ODE 笔记中的两张矢量图：
 *
 *   node tools/figures/build-ode-figures.js
 *
 * 1. Bessel 方程在 n = 1/2 时的典型解
 * 2. y' = y(1 - y) 的方向场与代表解
 */

const fs = require('fs');
const path = require('path');

const FIG_DIR = path.join(__dirname, '../../docs/math/ode/figures');
fs.mkdirSync(FIG_DIR, {recursive: true});

const FONT = "'LXGW WenKai','LXGW WenKai Screen','PingFang SC','Noto Sans SC',ui-sans-serif,-apple-system,Arial,sans-serif";
const MONO = "'LXGW WenKai Mono','LXGW WenKai',ui-monospace,SFMono-Regular,Menlo,Consolas,monospace";

const STYLE = `
    .axis{stroke:#5f6368;stroke-width:1.5;fill:none}
    .grid{stroke:#b8bdc5;stroke-width:0.8;fill:none;opacity:.5}
    .curve{stroke:#3f51b5;stroke-width:2.5;fill:none;stroke-linecap:round}
    .sample{stroke:#d17a22;stroke-width:2.1;fill:none;stroke-linecap:round}
    .equilibrium{stroke:#2e7d32;stroke-width:1.8;fill:none;stroke-dasharray:7 6}
    .field{stroke:#5c6bc0;stroke-width:1.15;opacity:.55}
    .guide{stroke:#6b7280;stroke-width:1.2;fill:none;stroke-dasharray:4 4}
    .text{fill:#1f2330;font-family:${FONT};font-size:14px;font-weight:500;text-anchor:middle;dominant-baseline:central}
    .small{fill:#3c4043;font-family:${FONT};font-size:12.5px;font-weight:500;text-anchor:middle;dominant-baseline:central}
    .label{fill:#3c4043;font-family:${FONT};font-size:14px;font-weight:600}
    .mono{fill:#1f2330;font-family:${MONO};font-size:13.5px;font-weight:600;text-anchor:middle}
    .note{fill:#4b5563;font-family:${FONT};font-size:13px;font-weight:500}
    .dot{fill:#d84343;stroke:#b71c1c;stroke-width:1.2}
    @media (prefers-color-scheme: dark){
      .axis{stroke:#b0b5bf}
      .grid{stroke:#69707f}
      .curve{stroke:#9fa8da}
      .sample{stroke:#ffb74d}
      .equilibrium{stroke:#81c784}
      .field{stroke:#9fa8da;opacity:.5}
      .guide{stroke:#aab0bb}
      .text,.mono{fill:#e8eaf6}
      .small,.label{fill:#c7cad6}
      .note{fill:#c7cad6}
      .dot{fill:#ef9a9a;stroke:#c62828}
    }`;

function header(width, height, label) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"
  viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}">
  <style>${STYLE}
  </style>
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5"
      markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="#3f51b5"/>
    </marker>
  </defs>`;
}

function save(name, svg) {
  fs.writeFileSync(path.join(FIG_DIR, name), `${svg}</svg>\n`);
  return name;
}

function fixed(value) {
  return Number(value.toFixed(2));
}

function polyline(points, className, extra = '') {
  const data = points.map(([x, y]) => `${fixed(x)},${fixed(y)}`).join(' ');
  return `  <polyline class="${className}" points="${data}" ${extra}/>\n`;
}

function besselOscillation() {
  const width = 850;
  const height = 400;
  const left = 70;
  const right = 805;
  const top = 42;
  const bottom = 342;
  const tMin = 0.07;
  const tMax = 20;
  const yMin = -3.2;
  const yMax = 3.2;
  const X = (t) => left + (t - tMin) / (tMax - tMin) * (right - left);
  const Y = (value) => bottom - (value - yMin) / (yMax - yMin) * (bottom - top);
  const zeroY = Y(0);

  let svg = header(width, height, 'Bessel 方程在 n 等于二分之一时的典型解');
  svg += `  <clipPath id="plot"><rect x="${left}" y="${top}" width="${right - left}" height="${bottom - top}"/></clipPath>\n`;

  for (let t = 0; t <= 20; t += 2) {
    svg += `  <line class="grid" x1="${X(t)}" y1="${top}" x2="${X(t)}" y2="${bottom}"/>\n`;
    svg += `  <text class="small" x="${X(t)}" y="${bottom + 20}">${t}</text>\n`;
  }
  for (let value = -3; value <= 3; value += 1) {
    svg += `  <line class="grid" x1="${left}" y1="${Y(value)}" x2="${right}" y2="${Y(value)}"/>\n`;
    if (value !== 0) {
      svg += `  <text class="small" x="${left - 18}" y="${Y(value)}">${value}</text>\n`;
    }
  }

  svg += `  <line class="axis" x1="${left}" y1="${zeroY}" x2="${right + 5}" y2="${zeroY}" marker-end="url(#arrow)"/>\n`;
  svg += `  <line class="axis" x1="${left}" y1="${bottom}" x2="${left}" y2="${top - 5}" marker-end="url(#arrow)"/>\n`;
  svg += `  <text class="label" x="${right + 18}" y="${zeroY + 3}">t</text>\n`;
  svg += `  <text class="label" x="${left - 38}" y="${top + 5}">u</text>\n`;

  const points = [];
  for (let i = 0; i <= 900; i++) {
    const t = tMin + (tMax - tMin) * i / 900;
    const value = (Math.sin(t) - 0.7 * Math.cos(t)) / Math.sqrt(t);
    points.push([X(t), Y(value)]);
  }
  svg += polyline(points, 'curve', 'clip-path="url(#plot)"');

  const markX = X(Math.PI);
  const markY = Y(-0.7 / Math.sqrt(Math.PI));
  svg += `  <circle class="dot" cx="${markX}" cy="${markY}" r="4"/>\n`;
  svg += `  <line class="guide" x1="${markX}" y1="${markY}" x2="${markX + 72}" y2="${top + 48}"/>\n`;
  svg += `  <text class="note" x="${markX + 80}" y="${top + 45}" text-anchor="start">相邻零点间隔接近 π</text>\n`;
  svg += `  <text class="mono" x="${(left + right) / 2}" y="382">u(t) = (sin t − 0.7 cos t) / √t</text>\n`;
  return save('bessel-oscillation.svg', svg);
}

function directionField() {
  const width = 860;
  const height = 470;
  const left = 80;
  const right = 810;
  const top = 48;
  const bottom = 375;
  const xMin = -2.5;
  const xMax = 2.5;
  const yMin = -0.6;
  const yMax = 1.65;
  const X = (x) => left + (x - xMin) / (xMax - xMin) * (right - left);
  const Y = (y) => bottom - (y - yMin) / (yMax - yMin) * (bottom - top);

  let svg = header(width, height, '方程 y 导数等于 y 减 y 平方的方向场');
  svg += `  <clipPath id="field"><rect x="${left}" y="${top}" width="${right - left}" height="${bottom - top}"/></clipPath>\n`;

  for (let x = -2; x <= 2; x += 1) {
    svg += `  <line class="grid" x1="${X(x)}" y1="${top}" x2="${X(x)}" y2="${bottom}"/>\n`;
  }
  for (let y = 0; y <= 1.5; y += 0.5) {
    svg += `  <line class="grid" x1="${left}" y1="${Y(y)}" x2="${right}" y2="${Y(y)}"/>\n`;
  }

  const halfLength = 12;
  for (let x = -2.35; x <= 2.35; x += 0.18) {
    for (let y = -0.45; y <= 1.5; y += 0.1) {
      const slope = y - y * y;
      const length = Math.hypot(1, slope);
      const dx = halfLength / length;
      const dy = halfLength * slope / length;
      svg += `  <line class="field" x1="${X(x) - dx}" y1="${Y(y) + dy}" x2="${X(x) + dx}" y2="${Y(y) - dy}" clip-path="url(#field)"/>\n`;
    }
  }

  svg += `  <line class="equilibrium" x1="${left}" y1="${Y(0)}" x2="${right}" y2="${Y(0)}"/>\n`;
  svg += `  <line class="equilibrium" x1="${left}" y1="${Y(1)}" x2="${right}" y2="${Y(1)}"/>\n`;

  const logistic = (x, initial) => 1 / (1 + (1 / initial - 1) * Math.exp(-x));
  for (const initial of [0.2, 0.45, 0.75, 1.25]) {
    const points = [];
    for (let i = 0; i <= 260; i++) {
      const x = xMin + (xMax - xMin) * i / 260;
      points.push([X(x), Y(logistic(x, initial))]);
    }
    svg += polyline(points, 'sample', 'clip-path="url(#field)"');
  }

  const negative = [];
  for (let i = 0; i <= 190; i++) {
    const x = xMin + (1.45 - xMin) * i / 190;
    const y = logistic(x, -0.2);
    if (y >= yMin - 0.1) negative.push([X(x), Y(y)]);
  }
  svg += polyline(negative, 'curve', 'clip-path="url(#field)"');

  svg += `  <line class="axis" x1="${left}" y1="${Y(0)}" x2="${right + 6}" y2="${Y(0)}" marker-end="url(#arrow)"/>\n`;
  svg += `  <line class="axis" x1="${X(0)}" y1="${bottom}" x2="${X(0)}" y2="${top - 5}" marker-end="url(#arrow)"/>\n`;
  svg += `  <text class="label" x="${right}" y="${Y(0) + 24}" text-anchor="end">x</text>\n`;
  svg += `  <text class="label" x="${X(0) - 20}" y="${top + 6}">y</text>\n`;
  svg += `  <text class="label" x="${right - 5}" y="${Y(0) - 13}" text-anchor="end">y = 0</text>\n`;
  svg += `  <text class="label" x="${right - 5}" y="${Y(1) - 13}" text-anchor="end">稳定平衡 y = 1</text>\n`;
  svg += `  <text class="mono" x="${(left + right) / 2}" y="430">y′ = y(1 − y)</text>\n`;
  svg += `  <text class="small" x="${(left + right) / 2}" y="452">短线段表示方向场；橙色曲线对应几个不同的初值</text>\n`;
  return save('stability-direction-field.svg', svg);
}

console.log('已生成：');
console.log(`  ${besselOscillation()}`);
console.log(`  ${directionField()}`);
