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

.bp-wrap {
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
  min-width: 0;
  overflow: hidden;
  background: var(--bp-card);
  border: 1px solid var(--bp-border);
  border-radius: 16px;
  padding: 1.35rem 1.45rem;
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.03);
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
  margin-top: 14px;
  padding: 0.78rem 1.25rem;
  border-radius: 12px;
  background: var(--bp-card);
  border: 1px solid var(--bp-border);
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 0.77rem;
  color: var(--bp-faint);
}

.bp-colophon a {
  color: var(--bp-accent) !important;
  text-decoration: none;
}

.bp-colophon a:hover {
  text-decoration: underline;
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

  .bp-btn {
    transition: none;
  }
}
</style>

<div class="bp-wrap">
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
    <span>Just carry on!</span>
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

  function boot() {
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
