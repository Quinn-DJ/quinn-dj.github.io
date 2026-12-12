---
title: "Hi, I'm Quinn."
hide:
  - navigation
  - toc
---

<style>
.md-typeset .headerlink {
  display: none !important;
  pointer-events: none;
}

.md-content {
  min-width: 0;
}

.md-content__inner {
  padding-top: 1.1rem !important;
}

/* Seasonal Botanical Ink Background (Homepage only) */
.bp-season-bg {
  position: fixed;
  top: 98px;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
  color: #284b8c;
  opacity: 0;
  transition: opacity 240ms ease;
}

.bp-season-bg.ready {
  opacity: 0.34;
}

.bp-season-bg svg {
  width: 100%;
  height: 100%;
  display: block;
}

[data-md-color-scheme="slate"] .bp-season-bg {
  color: #8fb4ff;
}

[data-md-color-scheme="slate"] .bp-season-bg.ready {
  opacity: 0.3;
}

/* Winter Falling Snow Canvas (only active when season === winter) */
.bp-snow-canvas {
  position: fixed;
  top: 98px;
  left: 0;
  width: 100%;
  height: calc(100vh - 98px);
  pointer-events: none;
  z-index: 4;
  opacity: 0;
  transition: opacity 320ms ease;
}

.bp-snow-canvas.active {
  opacity: 1;
}

@media (max-width: 1120px) {
  .bp-season-bg.ready,
  [data-md-color-scheme="slate"] .bp-season-bg.ready {
    opacity: 0.16;
  }
}

@media (max-width: 768px) {
  .bp-season-bg,
  .bp-season-switch {
    display: none !important;
  }

  .bp-snow-canvas {
    top: 48px;
    height: calc(100vh - 48px);
  }
}

.bp-wrap {
  position: relative;
  z-index: 1;
  box-sizing: border-box;
  width: 100%;
  --bp-card: #ffffff;
  --bp-tint: #f4f6fa;
  --bp-ink: #141a26;
  --bp-muted: #4b576d;
  --bp-faint: #78849a;
  --bp-border: rgba(20, 26, 38, 0.09);
  --bp-accent: #284B8C;
  --bp-accent-soft: rgba(40, 75, 140, 0.11);
  --bp-cell-0: rgba(20, 26, 38, 0.06);
  --bp-cell-1: rgba(40, 75, 140, 0.26);
  --bp-cell-2: rgba(40, 75, 140, 0.50);
  --bp-cell-3: rgba(40, 75, 140, 0.74);
  --bp-cell-4: rgba(40, 75, 140, 1.0);
  --bp-tip-bg: rgba(20, 26, 38, 0.94);
  max-width: 960px;
  margin: 0 auto;
  padding: 0.6rem 0.2rem 1.8rem;
  color: var(--bp-ink);
}

[data-md-color-scheme="slate"] .bp-wrap {
  --bp-card: #1b1e25;
  --bp-tint: #222630;
  --bp-ink: #eef1f7;
  --bp-muted: #a6b0c3;
  --bp-faint: #7a8499;
  --bp-border: rgba(255, 255, 255, 0.09);
  --bp-accent: #74a0f5;
  --bp-accent-soft: rgba(116, 160, 245, 0.14);
  --bp-cell-0: rgba(255, 255, 255, 0.06);
  --bp-cell-1: rgba(116, 160, 245, 0.26);
  --bp-cell-2: rgba(116, 160, 245, 0.50);
  --bp-cell-3: rgba(116, 160, 245, 0.75);
  --bp-cell-4: rgba(116, 160, 245, 1.0);
  --bp-tip-bg: rgba(14, 16, 20, 0.96);
}

.bp-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.32fr) minmax(0, 1fr);
  gap: 14px;
}

.bp-card {
  position: relative;
  min-width: 0;
  overflow: visible;
  background: var(--bp-card);
  border: 1px solid var(--bp-border);
  border-radius: 16px;
  padding: 1.35rem 1.45rem;
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.03);
  transition: border-color 280ms ease, box-shadow 280ms ease;
}

/* Winter Frost & Snow-Cap Styling on Cards */
.bp-wrap[data-season="winter"] .bp-card {
  border-color: rgba(110, 158, 224, 0.34);
  box-shadow:
    0 2px 12px rgba(40, 75, 140, 0.06),
    inset 0 1px 0 rgba(255, 255, 255, 0.9),
    inset 0 0 24px rgba(182, 214, 255, 0.16);
}

[data-md-color-scheme="slate"] .bp-wrap[data-season="winter"] .bp-card {
  border-color: rgba(186, 218, 255, 0.24);
  box-shadow:
    0 4px 18px rgba(0, 0, 0, 0.26),
    inset 0 1px 0 rgba(220, 238, 255, 0.22),
    inset 0 0 28px rgba(145, 195, 255, 0.08);
}

.bp-snow-cap {
  position: absolute;
  bottom: 100%;
  left: 15px;
  width: calc(100% - 30px);
  height: 6px;
  pointer-events: none;
  z-index: 3;
  opacity: 0;
  transition: opacity 280ms ease;
}

.bp-snow-cap .snow-fill {
  fill: #e8f1ff;
}

.bp-snow-cap .snow-ridge {
  fill: none;
  stroke: rgba(112, 158, 224, 0.58);
  stroke-width: 0.9;
  stroke-linecap: round;
  vector-effect: non-scaling-stroke;
}

[data-md-color-scheme="slate"] .bp-snow-cap {
  filter: drop-shadow(0 -1px 3px rgba(185, 220, 255, 0.28));
}

[data-md-color-scheme="slate"] .bp-snow-cap .snow-fill {
  fill: #d8e7fa;
}

[data-md-color-scheme="slate"] .bp-snow-cap .snow-ridge {
  stroke: rgba(244, 249, 255, 0.82);
  stroke-width: 0.9;
}

.bp-colophon .bp-snow-cap {
  left: 11px;
  width: calc(100% - 22px);
  height: 4.5px;
}

.bp-frost-layer {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  overflow: hidden;
  pointer-events: none;
  z-index: 2;
  opacity: 0;
  transition: opacity 280ms ease;
}

.bp-frost-layer::before {
  content: "";
  position: absolute;
  inset: 0;
  background:
    radial-gradient(150px 85px at 100% 0%, rgba(160, 205, 255, 0.28), transparent 72%),
    radial-gradient(125px 72px at 0% 100%, rgba(160, 205, 255, 0.2), transparent 72%);
}

[data-md-color-scheme="slate"] .bp-frost-layer::before {
  background:
    radial-gradient(165px 92px at 100% 0%, rgba(180, 218, 255, 0.16), transparent 72%),
    radial-gradient(135px 78px at 0% 100%, rgba(170, 212, 255, 0.11), transparent 72%);
}

.bp-frost-svg {
  position: absolute;
  width: 118px;
  height: 76px;
  stroke: rgba(82, 134, 210, 0.42);
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
}

[data-md-color-scheme="slate"] .bp-frost-svg {
  stroke: rgba(212, 234, 255, 0.48);
}

.bp-frost-tr {
  top: 0;
  right: 0;
}

.bp-frost-bl {
  bottom: 0;
  left: 0;
  width: 96px;
  height: 62px;
  transform: rotate(180deg);
  opacity: 0.78;
}

.bp-wrap[data-season="winter"] .bp-snow-cap,
.bp-wrap[data-season="winter"] .bp-frost-layer {
  opacity: 1;
}

.bp-card-tint {
  background: var(--bp-tint);
}

.bp-full {
  grid-column: 1 / -1;
}

.bp-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.bp-id-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.bp-profile-top {
  display: flex;
  align-items: center;
  gap: 1.15rem;
  margin-bottom: 1.05rem;
}

.bp-avatar {
  width: 78px;
  height: 78px;
  border-radius: 20px;
  object-fit: cover;
  border: 2px solid var(--bp-border);
  flex-shrink: 0;
  background: var(--bp-tint);
}

.bp-pill-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--md-code-font-family), ui-monospace, monospace;
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--bp-accent);
  background: var(--bp-accent-soft);
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
  margin-bottom: 0.38rem;
}

.md-typeset .bp-h1 {
  font-size: 1.85rem !important;
  font-weight: 800 !important;
  margin: 0 !important;
  line-height: 1.2 !important;
  color: var(--bp-ink) !important;
}

.bp-bio {
  font-size: 0.94rem;
  line-height: 1.78;
  color: var(--bp-muted);
  margin: 0 0 1.15rem 0 !important;
}

.bp-type-line {
  font-family: var(--md-code-font-family), ui-monospace, monospace;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--bp-accent);
  padding: 0.55rem 0.85rem;
  border-radius: 9px;
  background: var(--bp-tint);
  border: 1px solid var(--bp-border);
  margin-bottom: 1.2rem;
  min-height: 2.35rem;
  display: flex;
  align-items: center;
  gap: 8px;
}

.bp-cursor {
  display: inline-block;
  width: 2px;
  height: 1.05em;
  background: var(--bp-accent);
  animation: bpBlink 0.9s infinite;
}

@keyframes bpBlink {
  50% { opacity: 0; }
}

.bp-btn-row {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
}

.bp-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 0.46rem 0.95rem;
  border-radius: 9px;
  font-size: 0.82rem;
  font-weight: 600;
  text-decoration: none !important;
  border: 1px solid var(--bp-border);
  color: var(--bp-ink) !important;
  background: var(--bp-tint);
  transition: border-color 0.18s ease, transform 0.18s ease;
}

.bp-btn:hover {
  border-color: var(--bp-accent);
  transform: translateY(-1px);
}

.bp-btn-solid {
  background: var(--bp-accent);
  border-color: var(--bp-accent);
  color: #ffffff !important;
}

.bp-btn-solid:hover {
  opacity: 0.92;
}

.bp-kicker {
  font-family: var(--md-code-font-family), ui-monospace, monospace;
  font-size: 0.7rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--bp-accent);
  font-weight: 700;
  margin-bottom: 0.55rem;
}

.bp-quote {
  margin: 0 !important;
  font-size: 0.88rem;
  line-height: 1.82;
  color: var(--bp-muted);
}

.bp-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.bp-tag {
  font-size: 0.78rem;
  padding: 0.28rem 0.68rem;
  border-radius: 8px;
  background: var(--bp-tint);
  border: 1px solid var(--bp-border);
  color: var(--bp-ink);
  font-weight: 500;
}

/* GitHub Heatmap */
.bp-heat-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 0.75rem;
}

.bp-heat-title {
  font-size: 0.96rem;
  font-weight: 700;
  color: var(--bp-ink);
}

.bp-heat-stat {
  font-family: var(--md-code-font-family), ui-monospace, monospace;
  font-size: 0.76rem;
  color: var(--bp-faint);
}

.bp-heat-stat strong {
  color: var(--bp-accent);
  font-weight: 700;
}

.bp-heat-scroll {
  min-width: 0;
  max-width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  padding-bottom: 2px;
  -webkit-overflow-scrolling: touch;
}

.bp-heat-svg {
  width: 100%;
  min-width: 660px;
  height: auto;
  display: block;
}

.bp-heat-cell {
  transition: opacity 0.15s ease, stroke 0.15s ease;
  cursor: pointer;
}

.bp-heat-cell:hover {
  stroke: var(--bp-ink);
  stroke-width: 1px;
}

.bp-heat-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 0.65rem;
  font-size: 0.72rem;
  color: var(--bp-faint);
}

.bp-legend {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.bp-legend-dot {
  width: 10px;
  height: 10px;
  border-radius: 2px;
}

.bp-tooltip {
  position: fixed;
  pointer-events: none;
  z-index: 1000;
  display: none;
  background: var(--bp-tip-bg);
  color: #ffffff;
  font-size: 0.74rem;
  font-weight: 500;
  padding: 6px 10px;
  border-radius: 7px;
  white-space: nowrap;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
}

.bp-tooltip.visible {
  display: block;
}

.bp-colophon {
  position: relative;
  margin-top: 14px;
  padding: 0.78rem 1.25rem;
  border-radius: 12px;
  background: var(--bp-card);
  border: 1px solid var(--bp-border);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 16px;
  font-size: 0.77rem;
  color: var(--bp-faint);
  transition: border-color 280ms ease, box-shadow 280ms ease;
}

.bp-wrap[data-season="winter"] .bp-colophon {
  border-color: rgba(110, 158, 224, 0.3);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.85);
}

[data-md-color-scheme="slate"] .bp-wrap[data-season="winter"] .bp-colophon {
  border-color: rgba(186, 218, 255, 0.22);
  box-shadow: inset 0 1px 0 rgba(220, 238, 255, 0.18);
}

.bp-colophon a {
  color: var(--bp-accent) !important;
  text-decoration: none;
}

.bp-colophon a:hover {
  text-decoration: underline;
}

.bp-colophon-right {
  display: inline-flex;
  align-items: center;
  gap: 14px;
}

.bp-season-switch {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  border-radius: 999px;
  background: var(--bp-tint);
  border: 1px solid var(--bp-border);
}

.bp-season-btn {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--bp-faint);
  font-family: inherit;
  font-size: 0.72rem;
  line-height: 1;
  padding: 4px 8px;
  border-radius: 999px;
  cursor: pointer;
  transition: color 160ms ease, background-color 160ms ease;
}

.bp-season-btn:hover {
  color: var(--bp-ink);
}

.bp-season-btn[aria-pressed="true"] {
  background: var(--bp-card);
  color: var(--bp-accent);
  font-weight: 600;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08);
}

@media (max-width: 820px) {
  .bp-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 520px) {
  .bp-card {
    padding: 1.1rem 1.1rem;
  }

  .bp-avatar {
    width: 64px;
    height: 64px;
    border-radius: 16px;
  }

  .md-typeset .bp-h1 {
    font-size: 1.55rem !important;
  }
}

@media (prefers-reduced-motion: reduce) {
  .bp-cursor {
    animation: none;
  }

  .bp-btn,
  .bp-card,
  .bp-colophon,
  .bp-season-bg,
  .bp-season-btn,
  .bp-snow-cap,
  .bp-frost-layer,
  .bp-snow-canvas {
    transition: none;
  }
}
</style>

<div class="bp-season-bg" id="bp-season-bg" aria-hidden="true"></div>
<canvas class="bp-snow-canvas" id="bp-snow-canvas" aria-hidden="true"></canvas>

<div class="bp-wrap" id="bp-wrap">
  <div class="bp-grid">
    <section class="bp-card bp-id-card">
      <div>
        <div class="bp-profile-top">
          <img class="bp-avatar" src="https://avatars.githubusercontent.com/u/184342973" alt="Quinn avatar">
          <div>
            <div class="bp-pill-badge">ZJU · A College Student</div>
            <h1 class="bp-h1">Hi, I'm Quinn.</h1>
          </div>
        </div>
        <p class="bp-bio">
          欢迎来到我的博客！这里是存放数学笔记、算法推演与编程实验的个人角落。想翻阅具体内容，可以从上方导航栏进入各学科分区。
        </p>
        <div class="bp-type-line" aria-live="off">
          <span>&gt;_</span>
          <span id="bp-typewriter">生如逆旅，一苇以航。</span><span class="bp-cursor"></span>
        </div>
      </div>
      <div class="bp-btn-row">
        <a class="bp-btn bp-btn-solid" href="https://github.com/quinn-dj">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.79-.26.79-.58v-2.23c-3.34.73-4.03-1.42-4.03-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.31.76-1.6-2.67-.31-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.19.69.8.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/></svg>
          GitHub
        </a>
        <a class="bp-btn" href="mailto:yv40403@gmail.com">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>
          Email me
        </a>
        <a class="bp-btn" href="links/">友情链接</a>
      </div>
    </section>

    <div class="bp-stack">
      <section class="bp-card">
        <div class="bp-kicker">INTERESTS · 关注方向</div>
        <div class="bp-tags">
          <span class="bp-tag">数学与推理</span>
          <span class="bp-tag">数据结构与算法</span>
          <span class="bp-tag">数值计算</span>
          <span class="bp-tag">C++ / 系统性能</span>
          <span class="bp-tag">可视化交互</span>
        </div>
      </section>

      <section class="bp-card bp-card-tint" style="flex: 1;">
        <div class="bp-kicker">EPIGRAPH</div>
        <p class="bp-quote">
          “这些漂亮的数学问题带给我很多思考的乐趣，这些乐趣让我感觉在一生之中稍有所得，比那些在思想真空中挣扎一世的人幸福。”
        </p>
      </section>
    </div>

    <section class="bp-card bp-full">
      <div class="bp-heat-head">
        <span class="bp-heat-title">GitHub 编码记录 · @quinn-dj</span>
        <span class="bp-heat-stat" id="bp-heat-stat" aria-live="polite">过去一年提交记录加载中…</span>
      </div>
      <div class="bp-heat-scroll">
        <svg class="bp-heat-svg" id="bp-heat-svg" viewBox="0 0 760 116" role="img" aria-label="GitHub 过去一年提交热力图"></svg>
      </div>
      <div class="bp-heat-foot">
        <span>Data via github-contributions-api</span>
        <span class="bp-legend">
          <span>Less</span>
          <span class="bp-legend-dot" style="background: var(--bp-cell-0);"></span>
          <span class="bp-legend-dot" style="background: var(--bp-cell-1);"></span>
          <span class="bp-legend-dot" style="background: var(--bp-cell-2);"></span>
          <span class="bp-legend-dot" style="background: var(--bp-cell-3);"></span>
          <span class="bp-legend-dot" style="background: var(--bp-cell-4);"></span>
          <span>More</span>
        </span>
      </div>
    </section>
  </div>

  <div class="bp-colophon">
    <span>参考资料：在构建本网站的过程中参考了 <a href="https://wcowin.work/Zensical-Chinese-Tutorial/">Wcowin 同学的 Zensical 中文教程</a></span>
    <span class="bp-colophon-right">
      <span class="bp-season-switch" role="group" aria-label="背景季节切换">
        <button class="bp-season-btn" type="button" data-season="spring" aria-pressed="false">春</button>
        <button class="bp-season-btn" type="button" data-season="summer" aria-pressed="false">夏</button>
        <button class="bp-season-btn" type="button" data-season="autumn" aria-pressed="false">秋</button>
        <button class="bp-season-btn" type="button" data-season="winter" aria-pressed="false">冬</button>
      </span>
      <span>Just carry on!</span>
    </span>
  </div>
</div>

<div class="bp-tooltip" id="bp-heat-tooltip" role="tooltip"></div>

<script>
(() => {
  const PHRASES = [
    "生如逆旅，一苇以航。",
    "A College Student!",
    "Math is a science of patterns."
  ];
  let typeTimer = null;

  function initTypewriter() {
    const el = document.getElementById("bp-typewriter");
    if (!el) return;
    if (typeTimer) clearTimeout(typeTimer);

    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = PHRASES[0];
      return;
    }

    let phraseIdx = 0;
    let charIdx = PHRASES[0].length;
    let deleting = true;

    function tick() {
      if (!document.body.contains(el)) return;
      const phrase = PHRASES[phraseIdx];
      let delay = 110;

      if (deleting) {
        charIdx--;
        el.textContent = phrase.slice(0, charIdx);
        delay = 45;
        if (charIdx === 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % PHRASES.length;
          delay = 400;
        }
      } else {
        charIdx++;
        el.textContent = phrase.slice(0, charIdx);
        delay = 115;
        if (charIdx === phrase.length) {
          deleting = true;
          delay = 2200;
        }
      }

      typeTimer = setTimeout(tick, delay);
    }

    typeTimer = setTimeout(tick, 2200);
  }

  const USERNAME = "quinn-dj";
  const CELL = 11;
  const GAP = 3;
  const ROWS = 7;
  const LEFT = 28;
  const TOP = 16;
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const DAYS = ["", "Mon", "", "Wed", "", "Fri", ""];
  const FILLS = [
    "var(--bp-cell-0)",
    "var(--bp-cell-1)",
    "var(--bp-cell-2)",
    "var(--bp-cell-3)",
    "var(--bp-cell-4)"
  ];
  let cachedData = null;

  function formatDate(dateStr) {
    const parts = dateStr.split("-");
    if (parts.length !== 3) return dateStr;
    return `${parts[0]}年${parseInt(parts[1], 10)}月${parseInt(parts[2], 10)}日`;
  }

  function drawSkeleton(svg) {
    const ns = "http://www.w3.org/2000/svg";
    const cols = 52;
    svg.setAttribute("viewBox", `0 0 ${LEFT + cols * (CELL + GAP) + 18} ${TOP + ROWS * (CELL + GAP)}`);
    svg.innerHTML = "";

    for (let m = 0; m < 12; m++) {
      const t = document.createElementNS(ns, "text");
      t.setAttribute("x", LEFT + Math.round(m * (cols / 12)) * (CELL + GAP));
      t.setAttribute("y", 10);
      t.setAttribute("font-size", "9");
      t.setAttribute("fill", "currentColor");
      t.setAttribute("opacity", "0.45");
      t.textContent = MONTHS[m];
      svg.appendChild(t);
    }

    DAYS.forEach((d, r) => {
      if (!d) return;
      const t = document.createElementNS(ns, "text");
      t.setAttribute("x", 0);
      t.setAttribute("y", TOP + r * (CELL + GAP) + 9);
      t.setAttribute("font-size", "9");
      t.setAttribute("fill", "currentColor");
      t.setAttribute("opacity", "0.45");
      t.textContent = d;
      svg.appendChild(t);
    });

    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < ROWS; r++) {
        const rect = document.createElementNS(ns, "rect");
        rect.setAttribute("x", LEFT + c * (CELL + GAP));
        rect.setAttribute("y", TOP + r * (CELL + GAP));
        rect.setAttribute("width", CELL);
        rect.setAttribute("height", CELL);
        rect.setAttribute("rx", "2.5");
        rect.setAttribute("fill", "var(--bp-cell-0)");
        svg.appendChild(rect);
      }
    }
  }

  function renderHeatmap(data) {
    const svg = document.getElementById("bp-heat-svg");
    const statEl = document.getElementById("bp-heat-stat");
    const tipEl = document.getElementById("bp-heat-tooltip");
    if (!svg || !data || !Array.isArray(data.contributions)) return;

    const total = data.total && typeof data.total.lastYear === "number" ? data.total.lastYear : "--";
    if (statEl) {
      statEl.innerHTML = `过去一年共 <strong>${total}</strong> 次提交`;
    }

    const ns = "http://www.w3.org/2000/svg";
    const weeks = Math.ceil(data.contributions.length / ROWS);
    svg.setAttribute("viewBox", `0 0 ${LEFT + weeks * (CELL + GAP) + 18} ${TOP + ROWS * (CELL + GAP)}`);
    svg.innerHTML = "";

    let lastMonth = -1;
    for (let w = 0; w < weeks; w++) {
      const idx = w * ROWS;
      if (idx < data.contributions.length) {
        const month = new Date(data.contributions[idx].date).getMonth();
        if (month !== lastMonth) {
          const t = document.createElementNS(ns, "text");
          t.setAttribute("x", LEFT + w * (CELL + GAP));
          t.setAttribute("y", 10);
          t.setAttribute("font-size", "9");
          t.setAttribute("fill", "currentColor");
          t.setAttribute("opacity", "0.45");
          t.textContent = MONTHS[month];
          svg.appendChild(t);
          lastMonth = month;
        }
      }
    }

    DAYS.forEach((d, r) => {
      if (!d) return;
      const t = document.createElementNS(ns, "text");
      t.setAttribute("x", 0);
      t.setAttribute("y", TOP + r * (CELL + GAP) + 9);
      t.setAttribute("font-size", "9");
      t.setAttribute("fill", "currentColor");
      t.setAttribute("opacity", "0.45");
      t.textContent = d;
      svg.appendChild(t);
    });

    function showTip(day, target) {
      if (!tipEl) return;
      tipEl.textContent = day.count > 0
        ? `${formatDate(day.date)}：${day.count} 次提交`
        : `${formatDate(day.date)}：无提交`;
      tipEl.classList.add("visible");
      const r = target.getBoundingClientRect();
      const tr = tipEl.getBoundingClientRect();
      let x = r.left + r.width / 2 - tr.width / 2;
      let y = r.top - tr.height - 8;
      x = Math.max(8, Math.min(x, window.innerWidth - tr.width - 8));
      if (y < 8) y = r.bottom + 8;
      tipEl.style.left = `${x}px`;
      tipEl.style.top = `${y}px`;
    }

    data.contributions.forEach((day, idx) => {
      const col = Math.floor(idx / ROWS);
      const row = idx % ROWS;
      const rect = document.createElementNS(ns, "rect");
      rect.setAttribute("x", LEFT + col * (CELL + GAP));
      rect.setAttribute("y", TOP + row * (CELL + GAP));
      rect.setAttribute("width", CELL);
      rect.setAttribute("height", CELL);
      rect.setAttribute("rx", "2.5");
      rect.setAttribute("class", "bp-heat-cell");
      rect.setAttribute("fill", FILLS[Math.min(4, Math.max(0, day.level || 0))]);

      rect.addEventListener("mouseenter", (e) => showTip(day, e.currentTarget));
      rect.addEventListener("mouseleave", () => {
        if (tipEl) tipEl.classList.remove("visible");
      });
      svg.appendChild(rect);
    });
  }

  async function initHeatmap() {
    const svg = document.getElementById("bp-heat-svg");
    const statEl = document.getElementById("bp-heat-stat");
    if (!svg) return;

    if (cachedData) {
      renderHeatmap(cachedData);
      return;
    }

    drawSkeleton(svg);
    try {
      const resp = await fetch(`https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      cachedData = await resp.json();
      renderHeatmap(cachedData);
    } catch (err) {
      if (statEl) statEl.textContent = "过去一年提交记录（离线暂未加载）";
    }
  }

  const SEASONS = ["spring", "summer", "autumn", "winter"];
  const SEASON_STORAGE_KEY = "bp-season-preview";
  const svgCache = {};
  let activeSeasonReq = 0;

  /* Slim organic snow drift ridges sitting strictly flush on each card's top border */
  const SNOW_CAPS = [
    "M 0 6 C 14 2.4, 34 3.6, 58 2.2 C 84 1.0, 112 3.5, 142 2.0 C 174 0.9, 206 3.4, 238 2.1 C 270 1.0, 302 3.6, 334 2.2 C 364 1.1, 386 2.6, 400 6",
    "M 0 6 C 18 2.0, 44 3.8, 74 2.3 C 104 1.0, 134 3.6, 168 2.2 C 202 1.1, 234 3.5, 268 1.9 C 302 0.9, 332 3.7, 362 2.4 C 380 1.7, 392 3.0, 400 6",
    "M 0 6 C 16 2.8, 40 1.4, 70 2.7 C 102 3.8, 134 1.5, 168 2.5 C 202 3.6, 234 1.3, 268 2.4 C 300 3.6, 332 1.5, 362 2.6 C 380 3.2, 390 2.8, 400 6",
    "M 0 6 C 12 2.4, 30 3.4, 52 2.0 C 76 1.0, 100 3.3, 126 2.1 C 152 1.1, 178 3.4, 206 2.0 C 234 0.9, 262 3.3, 290 2.1 C 318 1.0, 346 3.4, 372 2.2 C 386 1.6, 394 3.0, 400 6"
  ];

  function createSnowCapSvg(ridgePath) {
    const snowSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    snowSvg.setAttribute("class", "bp-snow-cap");
    snowSvg.setAttribute("viewBox", "0 0 400 6");
    snowSvg.setAttribute("preserveAspectRatio", "none");
    snowSvg.setAttribute("aria-hidden", "true");
    snowSvg.innerHTML =
      `<path class="snow-fill" d="${ridgePath} L 400 6 L 0 6 Z"/>` +
      `<path class="snow-ridge" d="${ridgePath}"/>`;
    return snowSvg;
  }

  /* Delicate corner frost dendrites (mirrors icy dialog corner crystals) */
  const FROST_CORNER_SVG = `
    <g stroke-width="1">
      <path d="M 118 0 L 96 14 L 82 20 M 96 14 L 102 28 M 106 8 L 96 6 M 88 18 L 80 12" opacity="0.85"/>
      <path d="M 118 8 L 98 28 L 86 44 M 98 28 L 112 36 M 92 36 L 78 34 M 106 20 L 104 10" opacity="0.78"/>
      <path d="M 118 22 L 106 42 L 102 62 M 106 42 L 92 48 M 112 32 L 102 30 M 104 52 L 96 58" opacity="0.65"/>
      <path d="M 88 0 L 70 10 L 54 14 M 70 10 L 74 22 M 62 12 L 56 6" opacity="0.58"/>
      <path d="M 60 0 L 42 7 L 26 9 M 42 7 L 46 15" opacity="0.38"/>
    </g>
    <g stroke-width="0.7" opacity="0.65">
      <path d="M 110 14 L 104 22 M 102 22 L 114 26 M 84 26 L 76 30 M 94 42 L 88 52 M 74 16 L 66 22 M 114 46 L 108 56"/>
      <path d="M 100 4 L 94 10 M 78 4 L 74 10 M 114 16 L 108 18"/>
    </g>
    <g fill="currentColor" stroke="none" opacity="0.45">
      <circle cx="88" cy="26" r="1.1"/>
      <circle cx="72" cy="18" r="0.9"/>
      <circle cx="100" cy="48" r="1"/>
      <circle cx="62" cy="10" r="0.8"/>
    </g>
  `;

  function mountWinterDecor() {
    const cards = Array.from(document.querySelectorAll(".bp-wrap .bp-card"));
    cards.forEach((card, idx) => {
      if (card.dataset.winterDecor === "1") return;
      card.dataset.winterDecor = "1";
      card.appendChild(createSnowCapSvg(SNOW_CAPS[idx % SNOW_CAPS.length]));

      const frost = document.createElement("div");
      frost.className = "bp-frost-layer";
      frost.setAttribute("aria-hidden", "true");
      frost.innerHTML =
        `<svg class="bp-frost-svg bp-frost-tr" viewBox="0 0 118 76">${FROST_CORNER_SVG}</svg>` +
        `<svg class="bp-frost-svg bp-frost-bl" viewBox="0 0 118 76">${FROST_CORNER_SVG}</svg>`;
      card.appendChild(frost);
    });

    const colophon = document.querySelector(".bp-wrap .bp-colophon");
    if (colophon && colophon.dataset.winterDecor !== "1") {
      colophon.dataset.winterDecor = "1";
      colophon.appendChild(createSnowCapSvg(SNOW_CAPS[3]));
    }
  }

  /* Lightweight Falling Snow Canvas (Winter only, pauses when hidden) */
  let snowRaf = null;
  let snowFlakes = [];
  let snowResizeBound = false;

  function stopSnow() {
    if (snowRaf) {
      cancelAnimationFrame(snowRaf);
      snowRaf = null;
    }
    const canvas = document.getElementById("bp-snow-canvas");
    if (canvas) {
      canvas.classList.remove("active");
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  function startSnow() {
    const canvas = document.getElementById("bp-snow-canvas");
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      stopSnow();
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = rect.width <= 768 ? 24 : 58;
      snowFlakes = Array.from({ length: count }, () => ({
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        r: 1.0 + Math.random() * 2.1,
        vy: 0.32 + Math.random() * 0.62,
        vx: -0.18 + Math.random() * 0.36,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.35 + Math.random() * 0.55
      }));
    }

    resize();
    if (!snowResizeBound) {
      snowResizeBound = true;
      window.addEventListener("resize", () => {
        if (snowRaf && document.getElementById("bp-snow-canvas")) resize();
      });
    }

    canvas.classList.add("active");
    if (snowRaf) cancelAnimationFrame(snowRaf);

    function frame() {
      if (!document.body.contains(canvas)) {
        snowRaf = null;
        return;
      }
      const wrap = document.getElementById("bp-wrap");
      if (!wrap || wrap.dataset.season !== "winter") {
        stopSnow();
        return;
      }
      if (document.hidden) {
        snowRaf = requestAnimationFrame(frame);
        return;
      }

      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const isDark = document.body.getAttribute("data-md-color-scheme") === "slate";

      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < snowFlakes.length; i++) {
        const f = snowFlakes[i];
        f.phase += 0.012;
        f.y += f.vy;
        f.x += f.vx + Math.sin(f.phase) * 0.28;

        if (f.y > h + 6) {
          f.y = -6;
          f.x = Math.random() * w;
        }
        if (f.x < -6) f.x = w + 6;
        if (f.x > w + 6) f.x = -6;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? `rgba(232, 243, 255, ${f.alpha})`
          : `rgba(104, 152, 224, ${(f.alpha * 0.62).toFixed(2)})`;
        ctx.fill();
      }

      snowRaf = requestAnimationFrame(frame);
    }

    snowRaf = requestAnimationFrame(frame);
  }

  function getAutoSeason() {
    const m = new Date().getMonth() + 1;
    if (m >= 3 && m <= 5) return "spring";
    if (m >= 6 && m <= 8) return "summer";
    if (m >= 9 && m <= 11) return "autumn";
    return "winter";
  }

  function resolveInitialSeason() {
    const q = new URLSearchParams(window.location.search).get("season");
    if (SEASONS.includes(q)) return q;
    try {
      const saved = sessionStorage.getItem(SEASON_STORAGE_KEY);
      if (SEASONS.includes(saved)) return saved;
    } catch (_) {}
    return getAutoSeason();
  }

  async function loadSeasonSvg(season) {
    if (svgCache[season]) return svgCache[season];
    const resp = await fetch(`assets/seasons/${season}.svg`);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const text = await resp.text();
    svgCache[season] = text;
    return text;
  }

  function initSeasonalBg() {
    const bg = document.getElementById("bp-season-bg");
    const wrap = document.getElementById("bp-wrap");
    if (!bg || !wrap) return;

    mountWinterDecor();

    const buttons = Array.from(document.querySelectorAll(".bp-season-btn"));
    let currentSeason = resolveInitialSeason();

    async function applySeason(season, persist) {
      if (!SEASONS.includes(season)) return;
      currentSeason = season;
      wrap.dataset.season = season;
      if (persist) {
        try {
          sessionStorage.setItem(SEASON_STORAGE_KEY, season);
        } catch (_) {}
      }
      buttons.forEach((btn) => {
        btn.setAttribute("aria-pressed", btn.dataset.season === season ? "true" : "false");
      });

      if (season === "winter") {
        startSnow();
      } else {
        stopSnow();
      }

      if (window.matchMedia && window.matchMedia("(max-width: 768px)").matches) {
        return;
      }

      const reqId = ++activeSeasonReq;
      bg.classList.remove("ready");
      try {
        const svgMarkup = await loadSeasonSvg(season);
        if (reqId !== activeSeasonReq || !document.body.contains(bg)) return;
        bg.innerHTML = svgMarkup;
        requestAnimationFrame(() => {
          if (reqId === activeSeasonReq && document.body.contains(bg)) {
            bg.classList.add("ready");
          }
        });
      } catch (_) {}
    }

    buttons.forEach((btn) => {
      if (btn.dataset.bound === "1") return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", () => applySeason(btn.dataset.season, true));
    });

    applySeason(currentSeason, false);
  }

  function boot() {
    initSeasonalBg();
    initTypewriter();
    initHeatmap();
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(boot);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
</script>
