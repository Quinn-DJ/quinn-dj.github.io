#!/usr/bin/env node
/**
 * 生成 docs/notes/figures/cholesky-*.svg
 *
 *   node tools/figures/build-cholesky-figures.js
 *
 * 数据来源：Mac M3 (Apple Clang 21.0.0) 与树莓派 5 (Cortex-A76, GCC 14.2.0)
 * 对 n = 100..2000 的实测结果（同一份 chol_sweep.cpp）。
 */

const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '../../docs/notes/figures');
fs.mkdirSync(OUT_DIR, { recursive: true });

const N = [100,200,300,400,500,600,700,800,900,1000,1100,1200,1300,1400,1500,1600,1700,1800,1900,2000];

const MAC = {
  gauss_row:      [0.16,1.13,2.21,3.64,7.17,12.58,19.65,30.13,44.02,60.48,78.47,102.81,134.44,165.88,206.24,251.53,303.00,360.84,428.03,506.42],
  pgauss_row:     [0.16,1.12,2.00,3.66,7.21,12.51,20.44,30.04,43.74,60.04,79.67,105.54,133.49,165.79,204.29,249.77,304.12,361.25,431.36,509.30],
  chol_dot:       [0.19,1.04,2.14,4.49,9.29,17.00,28.14,43.52,63.92,89.47,121.81,161.75,207.56,262.93,327.00,401.08,487.04,581.32,688.15,814.33],
  chol_dot_u4:    [0.18,0.67,1.41,2.90,5.66,9.79,15.34,23.16,33.52,46.61,60.94,80.26,102.20,129.25,159.10,194.52,232.36,278.67,326.60,392.49],
  chol_upper_row: [0.09,0.38,0.84,1.83,3.69,6.31,10.22,15.14,21.48,29.88,39.35,51.76,66.74,83.87,103.39,124.91,153.10,182.92,217.23,258.14],
  chol_dot_col:   [0.21,1.21,2.81,6.90,14.37,26.25,43.51,68.22,99.96,139.44,188.98,250.23,319.20,403.69,500.10,644.25,738.33,889.01,1073.35,1288.90],
  gauss_row_fm:   [0.17,1.19,2.82,4.61,7.74,12.96,20.65,30.92,45.50,61.19,82.28,110.75,135.93,169.04,208.78,254.61,305.19,362.03,430.11,518.68],
  chol_dot_fm:    [0.09,0.46,1.04,1.82,3.15,5.34,8.22,12.34,17.77,24.39,31.76,41.64,52.59,64.84,78.08,96.06,116.30,137.16,173.53,209.75]
};

const PI5 = {
  gauss_row:      [0.29,2.27,7.65,18.37,35.84,65.68,127.02,231.78,377.67,555.50,770.13,1051.55,1363.97,1737.85,2187.41,2727.80,3305.85,3986.82,4775.19,5618.53],
  pgauss_row:     [0.29,2.29,7.70,18.35,35.91,65.00,125.77,224.14,377.14,540.27,765.80,1023.74,1342.19,1693.45,2149.10,2628.81,3248.07,3850.12,4705.34,5407.66],
  chol_dot:       [0.13,1.07,3.72,9.21,18.31,32.38,55.55,93.94,144.82,207.48,286.01,380.76,493.14,611.93,754.23,909.21,1105.83,1302.75,1519.38,1766.08],
  chol_dot_u4:    [0.08,0.53,1.75,4.36,9.04,17.42,33.34,60.49,96.00,141.10,194.39,258.38,337.01,422.86,523.82,636.27,762.64,902.00,1056.99,1221.95],
  chol_upper_row: [0.14,1.09,3.67,8.91,17.40,30.79,55.05,97.87,169.21,256.74,373.34,508.13,679.35,868.32,1098.21,1351.08,1663.42,1988.96,2394.98,2781.93],
  chol_dot_col:   [0.15,1.20,3.99,12.64,21.18,39.73,67.13,216.30,210.42,305.63,481.21,824.52,874.49,1046.58,1427.88,3031.02,2162.85,2447.95,3203.59,4660.85],
  gauss_row_fm:   [0.29,2.27,7.66,18.40,35.81,65.59,126.62,236.50,390.45,566.21,804.01,1054.58,1364.21,1740.27,2174.63,2721.40,3325.04,3991.84,4804.79,5645.99],
  chol_dot_fm:    [0.13,1.12,3.74,9.22,18.34,32.28,56.40,94.30,144.37,206.25,288.73,382.14,492.72,612.57,754.13,910.86,1105.00,1304.20,1521.45,1765.33]
};

const FONT = `'LXGW WenKai','LXGW WenKai Screen','PingFang SC','Noto Sans SC',ui-sans-serif,-apple-system,Arial,sans-serif`;

const STYLE = `
    .bg{fill:#ffffff}
    .grid{stroke:#e4e7ee;stroke-width:1}
    .axis{stroke:#6c7280;stroke-width:1.4;fill:none}
    .ref{stroke:#8b92a1;stroke-width:1.3;stroke-dasharray:5 4;fill:none}
    .txt{fill:#262b36;font-family:${FONT};font-size:12.5px}
    .muted{fill:#636b7a;font-family:${FONT};font-size:11.5px}
    .title{fill:#1f2330;font-family:${FONT};font-size:15px;font-weight:600;text-anchor:middle}
    .legend{fill:#262b36;font-family:${FONT};font-size:12px}
    .annot{fill:#4b5563;font-family:${FONT};font-size:11.5px}
    .band{fill:#eef1ff;opacity:0.7}
    .c-gauss{stroke:#3f51b5}
    .c-dot{stroke:#d94848}
    .c-dotfm{stroke:#16a34a}
    .c-u4{stroke:#d97706}
    .c-upper{stroke:#0284c7}
    .c-col{stroke:#7c3aed}
    .ln{fill:none;stroke-width:2.3;stroke-linecap:round;stroke-linejoin:round}
    .ln-dash{stroke-dasharray:6 4}
    .dot{stroke-width:0}
    .f-gauss{fill:#3f51b5}
    .f-dot{fill:#d94848}
    .f-dotfm{fill:#16a34a}
    .f-u4{fill:#d97706}
    .f-upper{fill:#0284c7}
    .f-col{fill:#7c3aed}
    @media (prefers-color-scheme: dark){
      .bg{fill:#1b1e28}
      .grid{stroke:#2f3445}
      .axis{stroke:#9aa0b0}
      .ref{stroke:#8e96a8}
      .txt{fill:#e6e8f2}
      .muted{fill:#a4abbc}
      .title{fill:#eef0f8}
      .legend{fill:#dde0ec}
      .annot{fill:#b7bdd0}
      .band{fill:#2a314c;opacity:0.55}
      .c-gauss{stroke:#8fa0f5}
      .c-dot{stroke:#f87171}
      .c-dotfm{stroke:#4ade80}
      .c-u4{stroke:#fbbf24}
      .c-upper{stroke:#38bdf8}
      .c-col{stroke:#c084fc}
      .f-gauss{fill:#8fa0f5}
      .f-dot{fill:#f87171}
      .f-dotfm{fill:#4ade80}
      .f-u4{fill:#fbbf24}
      .f-upper{fill:#38bdf8}
      .f-col{fill:#c084fc}
    }`;

function makeChart({ filename, aria, title, yLabel, yMax, yTicks, yFmt, xTicks, series, refLines = [], band = null, annots = [], legendCols = 3 }) {
  const W = 780, H = 430;
  const padL = 66, padR = 26, padT = 46, padB = 104;
  const pw = W - padL - padR;
  const ph = H - padT - padB;
  const xMin = 100, xMax = 2000;

  const sx = x => padL + ((x - xMin) / (xMax - xMin)) * pw;
  const sy = y => padT + ph - (y / yMax) * ph;

  let out = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${aria}">\n`;
  out += `  <style>${STYLE}\n  </style>\n`;
  out += `  <rect class="bg" x="0" y="0" width="${W}" height="${H}" rx="10"/>\n`;
  out += `  <text class="title" x="${W / 2}" y="27">${title}</text>\n`;

  if (band) {
    const x1 = sx(band.x1), x2 = sx(band.x2);
    out += `  <rect class="band" x="${x1.toFixed(1)}" y="${padT}" width="${(x2 - x1).toFixed(1)}" height="${ph}"/>\n`;
    const lines = Array.isArray(band.label) ? band.label : [band.label];
    lines.forEach((ln, idx) => {
      out += `  <text class="annot" x="${((x1 + x2) / 2).toFixed(1)}" y="${padT + 16 + idx * 15}" text-anchor="middle">${ln}</text>\n`;
    });
  }

  for (const yt of yTicks) {
    const y = sy(yt);
    out += `  <line class="grid" x1="${padL}" y1="${y.toFixed(1)}" x2="${padL + pw}" y2="${y.toFixed(1)}"/>\n`;
    out += `  <text class="muted" x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end">${yFmt(yt)}</text>\n`;
  }
  for (const xt of xTicks) {
    const x = sx(xt);
    out += `  <line class="grid" x1="${x.toFixed(1)}" y1="${padT}" x2="${x.toFixed(1)}" y2="${padT + ph}"/>\n`;
    out += `  <text class="muted" x="${x.toFixed(1)}" y="${padT + ph + 18}" text-anchor="middle">${xt}</text>\n`;
  }

  for (const r of refLines) {
    const y = sy(r.y);
    out += `  <line class="ref" x1="${padL}" y1="${y.toFixed(1)}" x2="${padL + pw}" y2="${y.toFixed(1)}"/>\n`;
    const alignRight = r.align === 'right';
    const rx = alignRight ? padL + pw - 6 : padL + 6;
    const anchor = alignRight ? 'end' : 'start';
    out += `  <text class="annot" x="${rx}" y="${(y - 6).toFixed(1)}" text-anchor="${anchor}">${r.label}</text>\n`;
  }

  out += `  <line class="axis" x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + ph}"/>\n`;
  out += `  <line class="axis" x1="${padL}" y1="${padT + ph}" x2="${padL + pw}" y2="${padT + ph}"/>\n`;
  out += `  <text class="txt" x="${padL + pw / 2}" y="${padT + ph + 38}" text-anchor="middle">矩阵阶数 n</text>\n`;
  out += `  <text class="txt" x="18" y="${padT + ph / 2}" text-anchor="middle" transform="rotate(-90 18 ${padT + ph / 2})">${yLabel}</text>\n`;

  for (const s of series) {
    const pts = N.map((n, i) => `${sx(n).toFixed(1)},${sy(s.data[i]).toFixed(1)}`).join(' ');
    out += `  <polyline class="ln ${s.cls}${s.dash ? ' ln-dash' : ''}" points="${pts}"/>\n`;
    const lastX = sx(N[N.length - 1]);
    const lastY = sy(s.data[s.data.length - 1]);
    out += `  <circle class="dot ${s.fcls}" cx="${lastX.toFixed(1)}" cy="${lastY.toFixed(1)}" r="3.2"/>\n`;
  }

  for (const a of annots) {
    out += `  <text class="annot" x="${sx(a.x).toFixed(1)}" y="${sy(a.y).toFixed(1)}" text-anchor="${a.anchor || 'start'}">${a.text}</text>\n`;
  }

  // Legend below axis
  const rowH = 22;
  const colW = pw / legendCols;
  const startY = padT + ph + 62;
  series.forEach((s, idx) => {
    const col = idx % legendCols;
    const row = Math.floor(idx / legendCols);
    const lx = padL + col * colW;
    const ly = startY + row * rowH;
    out += `  <line class="ln ${s.cls}${s.dash ? ' ln-dash' : ''}" x1="${lx.toFixed(1)}" y1="${ly - 4}" x2="${(lx + 22).toFixed(1)}" y2="${ly - 4}"/>\n`;
    out += `  <text class="legend" x="${(lx + 28).toFixed(1)}" y="${ly}">${s.label}</text>\n`;
  });

  out += `</svg>\n`;
  fs.writeFileSync(path.join(OUT_DIR, filename), out);
  console.log(`wrote ${filename} (${(out.length / 1024).toFixed(1)} KB)`);
}

// 1. Mac M3 sweep
makeChart({
  filename: 'cholesky-mac-sweep.svg',
  aria: 'Mac M3 上不同 Cholesky 与 Gauss 实现的耗时随矩阵阶数 n 的变化曲线',
  title: 'Mac M3（Apple Clang 21.0）：耗时随 n 变化',
  yLabel: '耗时 (ms)',
  yMax: 1400,
  yTicks: [0, 200, 400, 600, 800, 1000, 1200, 1400],
  yFmt: v => `${v}`,
  xTicks: [200, 500, 800, 1100, 1400, 1700, 2000],
  series: [
    { label: 'chol_dot_col (列主序/真步长n)', data: MAC.chol_dot_col,   cls: 'c-col',   fcls: 'f-col' },
    { label: 'chol_dot (-O2)',                data: MAC.chol_dot,       cls: 'c-dot',   fcls: 'f-dot' },
    { label: 'gauss_row (-O2)',               data: MAC.gauss_row,      cls: 'c-gauss', fcls: 'f-gauss' },
    { label: 'chol_dot_u4 (4累加器)',          data: MAC.chol_dot_u4,    cls: 'c-u4',    fcls: 'f-u4' },
    { label: 'chol_upper_row (-O2)',          data: MAC.chol_upper_row, cls: 'c-upper', fcls: 'f-upper' },
    { label: 'chol_dot (-O2 -ffast-math)',   data: MAC.chol_dot_fm,    cls: 'c-dotfm', fcls: 'f-dotfm', dash: true }
  ],
  legendCols: 3
});

// 2. Raspberry Pi 5 sweep
makeChart({
  filename: 'cholesky-pi5-sweep.svg',
  aria: '树莓派 5 上不同 Cholesky 与 Gauss 实现的耗时随矩阵阶数 n 的变化曲线',
  title: '树莓派 5（Cortex-A76, GCC 14.2）：耗时随 n 变化',
  yLabel: '耗时 (s)',
  yMax: 6.0,
  yTicks: [0, 1, 2, 3, 4, 5, 6],
  yFmt: v => `${v}`,
  xTicks: [200, 500, 800, 1100, 1400, 1700, 2000],
  band: { x1: 500, x2: 700, label: ['矩阵溢出', '2 MiB L3'] },
  series: [
    { label: 'gauss_row (-O2)',               data: PI5.gauss_row.map(v => v / 1000),      cls: 'c-gauss', fcls: 'f-gauss' },
    { label: 'chol_dot_col (列主序/真步长n)', data: PI5.chol_dot_col.map(v => v / 1000),   cls: 'c-col',   fcls: 'f-col' },
    { label: 'chol_upper_row (-O2)',          data: PI5.chol_upper_row.map(v => v / 1000), cls: 'c-upper', fcls: 'f-upper' },
    { label: 'chol_dot (-O2)',                data: PI5.chol_dot.map(v => v / 1000),       cls: 'c-dot',   fcls: 'f-dot' },
    { label: 'chol_dot (-O2 -ffast-math)',   data: PI5.chol_dot_fm.map(v => v / 1000),    cls: 'c-dotfm', fcls: 'f-dotfm', dash: true },
    { label: 'chol_dot_u4 (4累加器)',          data: PI5.chol_dot_u4.map(v => v / 1000),    cls: 'c-u4',    fcls: 'f-u4' }
  ],
  legendCols: 3
});

// 3. Ratio to gauss_row across n (both platforms)
const ratio = (arr, base) => arr.map((v, i) => v / base[i]);
makeChart({
  filename: 'cholesky-ratio-vs-n.svg',
  aria: 'Cholesky 各实现相对 gauss_row 的耗时比随 n 变化，对比理论 0.5x 与 1.0x',
  title: '相对 gauss_row 耗时比（越小越快）',
  yLabel: '耗时比 t / t_gauss',
  yMax: 1.9,
  yTicks: [0, 0.5, 1.0, 1.5],
  yFmt: v => `${v.toFixed(1)}x`,
  xTicks: [200, 500, 800, 1100, 1400, 1700, 2000],
  refLines: [
    { y: 1.0, label: '1.0x（与 gauss_row 持平）', align: 'right' },
    { y: 0.5, label: '0.5x（理论 FLOPs 比）', align: 'right' }
  ],
  band: { x1: 500, x2: 700, label: ['树莓派', 'L3 溢出区'] },
  series: [
    { label: 'Mac chol_dot (-O2)',            data: ratio(MAC.chol_dot, MAC.gauss_row),             cls: 'c-dot',   fcls: 'f-dot' },
    { label: 'Mac chol_upper_row (-O2)',      data: ratio(MAC.chol_upper_row, MAC.gauss_row),       cls: 'c-upper', fcls: 'f-upper' },
    { label: 'Mac chol_dot (-ffast-math)',    data: ratio(MAC.chol_dot_fm, MAC.gauss_row_fm),       cls: 'c-dotfm', fcls: 'f-dotfm', dash: true },
    { label: 'Pi5 chol_upper_row (-O2)',      data: ratio(PI5.chol_upper_row, PI5.gauss_row),       cls: 'c-gauss', fcls: 'f-gauss', dash: true },
    { label: 'Pi5 chol_dot (-O2)',            data: ratio(PI5.chol_dot, PI5.gauss_row),             cls: 'c-u4',    fcls: 'f-u4' }
  ],
  legendCols: 3
});

// 4. Fine-grained stride aliasing zoom at fixed n=1600 on Raspberry Pi 5
const STRIDE_ZOOM = [
  { s: 1536, b: 12288, ms: 8215.17, tag: '4096 B' },
  { s: 1544, b: 12352, ms: 1662.95, tag: '' },
  { s: 1552, b: 12416, ms: 2190.77, tag: '128 B' },
  { s: 1560, b: 12480, ms: 1649.90, tag: '' },
  { s: 1568, b: 12544, ms: 2429.50, tag: '256 B' },
  { s: 1576, b: 12608, ms: 1635.90, tag: '' },
  { s: 1584, b: 12672, ms: 2170.89, tag: '128 B' },
  { s: 1592, b: 12736, ms: 1627.91, tag: '' },
  { s: 1596, b: 12768, ms: 1767.66, tag: '' },
  { s: 1599, b: 12792, ms: 3013.67, tag: '' },
  { s: 1600, b: 12800, ms: 2998.13, tag: '512 B' },
  { s: 1601, b: 12808, ms: 2952.66, tag: '' },
  { s: 1604, b: 12832, ms: 1789.32, tag: '' },
  { s: 1608, b: 12864, ms: 1636.49, tag: '' },
  { s: 1616, b: 12928, ms: 2169.38, tag: '128 B' },
  { s: 1624, b: 12992, ms: 1638.27, tag: '' },
  { s: 1632, b: 13056, ms: 2444.04, tag: '256 B' },
  { s: 1640, b: 13120, ms: 1647.06, tag: '' },
  { s: 1648, b: 13184, ms: 2186.56, tag: '128 B' },
  { s: 1656, b: 13248, ms: 1640.09, tag: '' },
  { s: 1664, b: 13312, ms: 4114.03, tag: '1024 B' }
];

function makeStrideChart() {
  const W = 780, H = 410;
  const padL = 62, padR = 26, padT = 48, padB = 72;
  const pw = W - padL - padR;
  const ph = H - padT - padB;
  const yMax = 9.0;
  const count = STRIDE_ZOOM.length;
  const slot = pw / count;
  const bw = Math.min(20, slot * 0.66);
  const sy = s => padT + ph - (s / yMax) * ph;

  let out = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="树莓派 5 固定 n=1600 时不同列跨度 stride 触发的周期性缓存组冲突尖峰">\n`;
  out += `  <style>${STYLE}\n  </style>\n`;
  out += `  <rect class="bg" x="0" y="0" width="${W}" height="${H}" rx="10"/>\n`;
  out += `  <text class="title" x="${W / 2}" y="27">树莓派 5（固定 n=1600，FLOPs 相同）：列跨度 stride 细扫</text>\n`;

  for (const yt of [0, 2, 4, 6, 8]) {
    const y = sy(yt);
    out += `  <line class="grid" x1="${padL}" y1="${y.toFixed(1)}" x2="${padL + pw}" y2="${y.toFixed(1)}"/>\n`;
    out += `  <text class="muted" x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end">${yt}</text>\n`;
  }

  // Baseline ~1.64s
  const yBase = sy(1.64);
  out += `  <line class="ref" x1="${padL}" y1="${yBase.toFixed(1)}" x2="${padL + pw}" y2="${yBase.toFixed(1)}"/>\n`;
  out += `  <text class="annot" x="${padL + pw - 6}" y="${padT + 18}" text-anchor="end">虚线：奇数 × 64 B 基线 ≈ 1.64 s</text>\n`;

  STRIDE_ZOOM.forEach((d, i) => {
    const sec = d.ms / 1000;
    const cx = padL + (i + 0.5) * slot;
    const y = sy(sec);
    const h = padT + ph - y;
    const fillCls = d.ms > 3500 ? 'f-dot' : (d.ms > 2700 ? 'f-col' : (d.ms > 2000 ? 'f-u4' : 'f-upper'));
    out += `  <rect class="${fillCls}" x="${(cx - bw / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="2.5" opacity="0.9"/>\n`;
    if (d.tag) {
      out += `  <text class="annot" x="${cx.toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle">${d.tag}</text>\n`;
    }
    const showTick = (d.s % 16 === 0) || d.s === 1599 || d.s === 1601;
    if (showTick) {
      const ty = (d.s === 1599 || d.s === 1601) ? padT + ph + 30 : padT + ph + 16;
      out += `  <text class="muted" x="${cx.toFixed(1)}" y="${ty}" text-anchor="middle">${d.s}</text>\n`;
    }
  });

  out += `  <line class="axis" x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + ph}"/>\n`;
  out += `  <line class="axis" x1="${padL}" y1="${padT + ph}" x2="${padL + pw}" y2="${padT + ph}"/>\n`;
  out += `  <text class="txt" x="${padL + pw / 2}" y="${padT + ph + 52}" text-anchor="middle">列跨度 stride（元素个数，1536–1664，每格约 64 B）</text>\n`;
  out += `  <text class="txt" x="18" y="${padT + ph / 2}" text-anchor="middle" transform="rotate(-90 18 ${padT + ph / 2})">耗时 (s)</text>\n`;
  out += `</svg>\n`;

  const filename = 'cholesky-stride-aliasing.svg';
  fs.writeFileSync(path.join(OUT_DIR, filename), out);
  console.log(`wrote ${filename} (${(out.length / 1024).toFixed(1)} KB)`);
}

makeStrideChart();

// 5. macOS M3 optimization ladder (horizontal bars, n=2000)
const MAC_OPT = [
  { name: 'chol_dot (-O2)',                    sub: '原始点积型，浮点累加依赖链',   ms: 817.30, spd: '1.0x',  cls: 'f-dot' },
  { name: 'chol_dot_u4 (-O2)',                 sub: '手动拆 4 个累加器',           ms: 390.23, spd: '2.1x',  cls: 'f-u4' },
  { name: 'chol_upper_row (-O2)',              sub: '右看型上三角，无归约依赖',     ms: 269.19, spd: '3.0x',  cls: 'f-upper' },
  { name: 'chol_blocked64 (-O2)',              sub: '分块 B=64，提升缓存复用',      ms: 229.41, spd: '3.6x',  cls: 'f-gauss' },
  { name: 'chol_dot (-ffast-math -mcpu=native)', sub: '允许重排并针对 M3 编译',     ms: 206.48, spd: '4.0x',  cls: 'f-col' },
  { name: 'Accelerate dpotrf_',                sub: '苹果原生 BLAS/LAPACK 库',     ms: 11.03,  spd: '74.1x', cls: 'f-dotfm' }
];

function makeOptLadderChart() {
  const W = 780, H = 370;
  const padL = 266, padR = 112, padT = 56, padB = 52;
  const pw = W - padL - padR;
  const ph = H - padT - padB;
  const maxMs = 850;
  const rowH = ph / MAC_OPT.length;
  const bh = 24;
  const sx = v => padL + (v / maxMs) * pw;

  let out = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Mac M3 上 n=2000 的 Cholesky 优化阶梯横向条形图，从 817.3 ms 降到 11.03 ms">\n`;
  out += `  <style>${STYLE}\n  </style>\n`;
  out += `  <rect class="bg" x="0" y="0" width="${W}" height="${H}" rx="10"/>\n`;
  out += `  <text class="title" x="${W / 2}" y="28">Mac M3（n=2000）：Cholesky 优化阶梯（线性尺度）</text>\n`;

  for (const xt of [0, 200, 400, 600, 800]) {
    const x = sx(xt);
    out += `  <line class="grid" x1="${x.toFixed(1)}" y1="${padT}" x2="${x.toFixed(1)}" y2="${padT + ph}"/>\n`;
    out += `  <text class="muted" x="${x.toFixed(1)}" y="${padT + ph + 18}" text-anchor="middle">${xt}</text>\n`;
  }
  out += `  <text class="txt" x="${padL + pw / 2}" y="${padT + ph + 40}" text-anchor="middle">耗时 (ms，越短越快)</text>\n`;

  MAC_OPT.forEach((d, i) => {
    const cy = padT + (i + 0.5) * rowH;
    const barW = Math.max(4, (d.ms / maxMs) * pw);
    // Label on the left
    out += `  <text class="txt" x="${padL - 12}" y="${(cy - 3).toFixed(1)}" text-anchor="end">${d.name}</text>\n`;
    out += `  <text class="muted" x="${padL - 12}" y="${(cy + 13).toFixed(1)}" text-anchor="end">${d.sub}</text>\n`;
    // Subtle track
    out += `  <rect class="band" x="${padL}" y="${(cy - bh / 2).toFixed(1)}" width="${pw}" height="${bh}" rx="4" opacity="0.35"/>\n`;
    // Bar
    out += `  <rect class="${d.cls}" x="${padL}" y="${(cy - bh / 2).toFixed(1)}" width="${barW.toFixed(1)}" height="${bh}" rx="4" opacity="0.92"/>\n`;
    // Value + speedup label right of bar
    const lx = padL + barW + 8;
    const isLast = i === MAC_OPT.length - 1;
    out += `  <text class="txt" x="${lx.toFixed(1)}" y="${(cy + 4.5).toFixed(1)}"${isLast ? ' font-weight="600"' : ''}>${d.ms.toFixed(2)} ms · ${d.spd}</text>\n`;
  });

  out += `  <line class="axis" x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + ph}"/>\n`;
  out += `</svg>\n`;

  const filename = 'cholesky-mac-opt-ladder.svg';
  fs.writeFileSync(path.join(OUT_DIR, filename), out);
  console.log(`wrote ${filename} (${(out.length / 1024).toFixed(1)} KB)`);
}

makeOptLadderChart();
