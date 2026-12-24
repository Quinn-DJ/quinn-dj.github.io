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
