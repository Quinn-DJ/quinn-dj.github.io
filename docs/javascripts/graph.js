/* ==================================================================
   全站知识图谱交互脚本（基于 force-graph 2D Canvas）
   - 仅在包含 [data-kg-root] 的页面激活，对其他页面零开销
   - 兼容 Zensical / Material 的 navigation.instant 无刷新导航
   ================================================================== */
(function () {
  "use strict";

  var FORCE_GRAPH_CDNS = [
    "https://cdn.jsdelivr.net/npm/force-graph/dist/force-graph.min.js",
    "https://unpkg.com/force-graph"
  ];

  /* 15 色槽调色板：亮色/暗色分别微调对比度，相邻色相充分错开 */
  var PALETTE_LIGHT = [
    "#3b5bdb", "#0ca678", "#e8590c", "#7950f2", "#d6336c",
    "#1098ad", "#f08c00", "#2f9e44", "#ae3ec9", "#1c7ed6",
    "#c92a2a", "#5c940d", "#0b7285", "#d9480f", "#6741d9"
  ];

  var PALETTE_DARK = [
    "#74a0f5", "#38d9a9", "#ff922b", "#b197fc", "#f783ac",
    "#3bc9db", "#fcc419", "#69db7c", "#da77f2", "#4dabf7",
    "#ff8787", "#a9e34b", "#66d9e8", "#ffa94d", "#9775fa"
  ];

  var loaderPromise = null;

  function loadForceGraph() {
    if (typeof window.ForceGraph === "function") {
      return Promise.resolve(window.ForceGraph);
    }
    if (loaderPromise) return loaderPromise;

    loaderPromise = new Promise(function (resolve, reject) {
      var idx = 0;
      function tryNext() {
        if (idx >= FORCE_GRAPH_CDNS.length) {
          loaderPromise = null;
          reject(new Error("无法从 CDN 加载 force-graph"));
          return;
        }
        var script = document.createElement("script");
        script.src = FORCE_GRAPH_CDNS[idx++];
        script.async = true;
        script.onload = function () {
          if (typeof window.ForceGraph === "function") {
            resolve(window.ForceGraph);
          } else {
            tryNext();
          }
        };
        script.onerror = tryNext;
        document.head.appendChild(script);
      }
      tryNext();
    });
    return loaderPromise;
  }

  function isDark() {
    return document.body && document.body.getAttribute("data-md-color-scheme") === "slate";
  }

  function palette() {
    return isDark() ? PALETTE_DARK : PALETTE_LIGHT;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function initGraphPage(root) {
    if (root.dataset.kgBound === "1") return;
    root.dataset.kgBound = "1";

    var dataUrl = root.getAttribute("data-src") || "../assets/graph-data.json";
    var basePrefix = root.getAttribute("data-base") || "../";

    var searchInput = root.querySelector("[data-kg-search]");
    var searchResults = root.querySelector("[data-kg-search-results]");
    var toggleUpBtn = root.querySelector("[data-kg-toggle-up]");
    var toggleLabelsBtn = root.querySelector("[data-kg-toggle-labels]");
    var resetBtn = root.querySelector("[data-kg-reset]");
    var statsEl = root.querySelector("[data-kg-stats]");
    var shareBar = root.querySelector("[data-kg-share-bar]");
    var chipsBox = root.querySelector("[data-kg-chips]");
    var stage = root.querySelector("[data-kg-stage]");
    var canvasHost = root.querySelector("[data-kg-canvas]");
    var loadingEl = root.querySelector("[data-kg-loading]");
    var inspector = root.querySelector("[data-kg-inspector]");

    var state = {
      showUp: true,
      alwaysLabels: false,
      activeGroup: null,
      hoverNode: null,
      selectedNode: null,
      raw: null,
      graph: null,
      groupColorIdx: {},
      neighbors: new Map(),
      adjLinks: new Map(),
      nodeById: new Map(),
      lastClickId: null,
      lastClickTime: 0
    };

    function colorForGroup(groupId) {
      var idx = state.groupColorIdx[groupId] || 0;
      var pal = palette();
      return pal[idx % pal.length];
    }

    function nodeUrl(node) {
      return basePrefix + node.url;
    }

    function buildAdjacency(raw) {
      state.neighbors.clear();
      state.adjLinks.clear();
      state.nodeById.clear();
      raw.nodes.forEach(function (n) {
        state.nodeById.set(n.id, n);
        state.neighbors.set(n.id, new Set());
        state.adjLinks.set(n.id, []);
      });
      raw.links.forEach(function (l) {
        var s = typeof l.source === "object" ? l.source.id : l.source;
        var t = typeof l.target === "object" ? l.target.id : l.target;
        if (state.neighbors.has(s) && state.neighbors.has(t)) {
          state.neighbors.get(s).add(t);
          state.neighbors.get(t).add(s);
          state.adjLinks.get(s).push({ other: t, type: l.type, dir: "out" });
          state.adjLinks.get(t).push({ other: s, type: l.type, dir: "in" });
        }
      });
    }

    function filteredGraphData() {
      var raw = state.raw;
      var nodes = raw.nodes.filter(function (n) {
        return !state.activeGroup || n.group === state.activeGroup;
      });
      var allowed = new Set(nodes.map(function (n) { return n.id; }));
      var links = raw.links.filter(function (l) {
        if (!state.showUp && l.type === "up") return false;
        var s = typeof l.source === "object" ? l.source.id : l.source;
        var t = typeof l.target === "object" ? l.target.id : l.target;
        return allowed.has(s) && allowed.has(t);
      });
      return { nodes: nodes, links: links };
    }

    function updateStats(current) {
      if (!statsEl || !current) return;
      statsEl.textContent = current.nodes.length + " 篇笔记 · " + current.links.length + " 条关联";
    }

    function renderGroupBar() {
      if (!shareBar || !chipsBox || !state.raw) return;
      shareBar.innerHTML = "";
      chipsBox.innerHTML = "";

      state.raw.groups.forEach(function (g) {
        var col = colorForGroup(g.id);
        var isActive = state.activeGroup === g.id;
        var isDim = state.activeGroup && !isActive;

        var seg = el("button", "kg-share-seg" + (isDim ? " is-dim" : ""));
        seg.type = "button";
        seg.style.flexGrow = String(g.count);
        seg.style.background = col;
        seg.title = g.label + "（" + g.count + " 篇）";
        seg.setAttribute("aria-label", seg.title);
        seg.addEventListener("click", function () { toggleGroup(g.id); });
        shareBar.appendChild(seg);

        var chip = el("button", "kg-chip" + (isActive ? " is-active" : "") + (isDim ? " is-dim" : ""));
        chip.type = "button";
        var dot = el("span", "kg-dot");
        dot.style.background = col;
        chip.appendChild(dot);
        chip.appendChild(el("span", "", g.label));
        chip.appendChild(el("span", "kg-chip-count", String(g.count)));
        chip.addEventListener("click", function () { toggleGroup(g.id); });
        chipsBox.appendChild(chip);
      });
    }

    function renderInspector() {
      if (!inspector || !state.raw) return;
      inspector.innerHTML = "";

      var node = state.selectedNode;
      if (!node) {
        inspector.appendChild(el("span", "kg-inspector-badge", "全局知识图谱"));
        inspector.appendChild(el("h3", "kg-inspector-title", "点击节点查看关联"));
        inspector.appendChild(
          el("p", "kg-inspector-meta", "滚轮缩放、拖拽画布，单击节点查看上下文，双击节点直接打开文章。")
        );

        var hubs = state.raw.nodes
          .slice()
          .sort(function (a, b) { return b.degree - a.degree; })
          .slice(0, 8);

        inspector.appendChild(el("div", "kg-sec-title", "核心枢纽文章（按关联度）"));
        var list = el("ul", "kg-rel-list");
        hubs.forEach(function (h) {
          var li = el("li");
          var btn = el("button", "kg-rel-btn");
          btn.type = "button";
          var dot = el("span", "kg-dot");
          dot.style.background = colorForGroup(h.group);
          btn.appendChild(dot);
          var tx = el("span", "kg-rel-text");
          tx.appendChild(el("span", "kg-rel-name", h.title));
          tx.appendChild(el("span", "kg-rel-sub", h.groupLabel + " · " + h.degree + " 连线"));
          btn.appendChild(tx);
          btn.addEventListener("click", function () { focusNode(h.id); });
          li.appendChild(btn);
          list.appendChild(li);
        });
        inspector.appendChild(list);
        return;
      }

      var badge = el("span", "kg-inspector-badge");
      var bdot = el("span", "kg-dot");
      bdot.style.background = colorForGroup(node.group);
      badge.appendChild(bdot);
      badge.appendChild(el("span", "", node.groupLabel));
      inspector.appendChild(badge);

      inspector.appendChild(el("h3", "kg-inspector-title", node.title));
      inspector.appendChild(
        el("p", "kg-inspector-meta", "入度 " + node.inDegree + " · 出度 " + node.outDegree + " · 路径 " + node.id)
      );

      if (node.tags && node.tags.length) {
        var tagsWrap = el("div", "kg-tags");
        node.tags.forEach(function (t) {
          tagsWrap.appendChild(el("span", "kg-tag", "#" + t));
        });
        inspector.appendChild(tagsWrap);
      }

      var openA = el("a", "kg-open-link", "打开这篇文章 →");
      openA.href = nodeUrl(node);
      inspector.appendChild(openA);

      var rels = state.adjLinks.get(node.id) || [];
      var upRels = rels.filter(function (r) { return r.type === "up"; });
      var refRels = rels.filter(function (r) { return r.type === "link"; });

      function appendRelGroup(heading, items) {
        if (!items.length) return;
        inspector.appendChild(el("div", "kg-sec-title", heading + "（" + items.length + "）"));
        var ul = el("ul", "kg-rel-list");
        var seen = new Set();
        items.forEach(function (item) {
          if (seen.has(item.other)) return;
          seen.add(item.other);
          var target = state.nodeById.get(item.other);
          if (!target) return;
          var li = el("li");
          var btn = el("button", "kg-rel-btn");
          btn.type = "button";
          var d = el("span", "kg-dot");
          d.style.background = colorForGroup(target.group);
          btn.appendChild(d);
          var hint = item.type === "up"
            ? (item.dir === "in" ? "上一章" : "下一章")
            : target.groupLabel;
          var tx = el("span", "kg-rel-text");
          tx.appendChild(el("span", "kg-rel-name", target.title));
          tx.appendChild(el("span", "kg-rel-sub", hint));
          btn.appendChild(tx);
          btn.addEventListener("click", function () { focusNode(target.id); });
          li.appendChild(btn);
          ul.appendChild(li);
        });
        inspector.appendChild(ul);
      }

      appendRelGroup("相关引用", refRels);
      appendRelGroup("章节脉络", upRels);
    }

    function applyFilterAndRefresh(fitAfter) {
      if (!state.graph || !state.raw) return;
      var current = filteredGraphData();
      state.graph.graphData(current);
      updateStats(current);
      renderGroupBar();
      if (fitAfter) {
        setTimeout(function () {
          if (state.graph && root.isConnected) {
            state.graph.zoomToFit(450, 48);
          }
        }, 320);
      }
    }

    function toggleGroup(groupId) {
      state.activeGroup = state.activeGroup === groupId ? null : groupId;
      if (state.selectedNode && state.activeGroup && state.selectedNode.group !== state.activeGroup) {
        state.selectedNode = null;
        renderInspector();
      }
      applyFilterAndRefresh(true);
    }

    function focusNode(nodeId) {
      var target = state.nodeById.get(nodeId);
      if (!target) return;
      if (state.activeGroup && target.group !== state.activeGroup) {
        state.activeGroup = null;
        applyFilterAndRefresh(false);
      }
      state.selectedNode = target;
      renderInspector();
      if (state.graph && typeof target.x === "number" && typeof target.y === "number") {
        state.graph.centerAt(target.x, target.y, 450);
        state.graph.zoom(2.4, 450);
      }
    }

    function isNodeHighlighted(node) {
      var focus = state.hoverNode || state.selectedNode;
      if (!focus) return true;
      if (node.id === focus.id) return true;
      var set = state.neighbors.get(focus.id);
      return set ? set.has(node.id) : false;
    }

    function isLinkHighlighted(link) {
      var focus = state.hoverNode || state.selectedNode;
      if (!focus) return true;
      var s = typeof link.source === "object" ? link.source.id : link.source;
      var t = typeof link.target === "object" ? link.target.id : link.target;
      return s === focus.id || t === focus.id;
    }

    function setupSearch() {
      if (!searchInput || !searchResults) return;
      searchInput.addEventListener("input", function () {
        var q = searchInput.value.trim().toLowerCase();
        searchResults.innerHTML = "";
        if (!q || !state.raw) {
          searchResults.hidden = true;
          return;
        }
        var hits = state.raw.nodes.filter(function (n) {
          if (n.title.toLowerCase().indexOf(q) >= 0) return true;
          if (n.groupLabel.toLowerCase().indexOf(q) >= 0) return true;
          if (n.tags && n.tags.some(function (t) { return t.toLowerCase().indexOf(q) >= 0; })) return true;
          return false;
        }).slice(0, 10);

        if (!hits.length) {
          searchResults.hidden = true;
          return;
        }

        hits.forEach(function (n) {
          var btn = el("button", "kg-search-item");
          btn.type = "button";
          var dot = el("span", "kg-dot");
          dot.style.background = colorForGroup(n.group);
          btn.appendChild(dot);
          btn.appendChild(el("span", "", n.title));
          btn.appendChild(el("span", "kg-search-item-group", n.groupLabel));
          btn.addEventListener("click", function () {
            searchInput.value = n.title;
            searchResults.hidden = true;
            focusNode(n.id);
          });
          searchResults.appendChild(btn);
        });
        searchResults.hidden = false;
      });

      document.addEventListener("click", function (ev) {
        if (!root.isConnected) return;
        if (!searchResults.hidden && !searchInput.contains(ev.target) && !searchResults.contains(ev.target)) {
          searchResults.hidden = true;
        }
      });
    }

    if (toggleUpBtn) {
      toggleUpBtn.addEventListener("click", function () {
        state.showUp = !state.showUp;
        toggleUpBtn.setAttribute("aria-pressed", String(state.showUp));
        applyFilterAndRefresh(false);
      });
    }

    if (toggleLabelsBtn) {
      toggleLabelsBtn.addEventListener("click", function () {
        state.alwaysLabels = !state.alwaysLabels;
        toggleLabelsBtn.setAttribute("aria-pressed", String(state.alwaysLabels));
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        state.activeGroup = null;
        state.selectedNode = null;
        state.hoverNode = null;
        if (searchInput) searchInput.value = "";
        if (searchResults) searchResults.hidden = true;
        renderInspector();
        applyFilterAndRefresh(true);
      });
    }

    setupSearch();

    Promise.all([
      fetch(dataUrl).then(function (res) {
        if (!res.ok) throw new Error("无法读取图谱数据 (" + res.status + ")");
        return res.json();
      }),
      loadForceGraph()
    ]).then(function (results) {
      if (!root.isConnected) return;
      var raw = results[0];
      var ForceGraph = results[1];

      state.raw = raw;
      raw.groups.forEach(function (g) { state.groupColorIdx[g.id] = g.colorIndex; });
      buildAdjacency(raw);

      if (loadingEl) loadingEl.remove();

      var rect = stage.getBoundingClientRect();
      var g = ForceGraph()(canvasHost)
        .width(Math.max(300, Math.floor(rect.width)))
        .height(Math.max(320, Math.floor(rect.height)))
        .backgroundColor("rgba(0,0,0,0)")
        .nodeId("id")
        .nodeLabel(function (n) { return n.title + " · " + n.groupLabel; })
        .nodeRelSize(4)
        .linkLineDash(function (l) { return l.type === "up" ? [4, 3] : null; })
        .linkWidth(function (l) {
          var focus = state.hoverNode || state.selectedNode;
          if (focus && isLinkHighlighted(l)) return l.type === "link" ? 2.2 : 1.7;
          return l.type === "link" ? 1.2 : 0.9;
        })
        .linkColor(function (l) {
          var dark = isDark();
          var focus = state.hoverNode || state.selectedNode;
          if (focus && !isLinkHighlighted(l)) {
            return dark ? "rgba(150,165,195,0.06)" : "rgba(40,75,140,0.06)";
          }
          if (l.type === "up") {
            return dark ? "rgba(147,182,250,0.34)" : "rgba(40,75,140,0.28)";
          }
          return dark ? "rgba(180,198,230,0.48)" : "rgba(40,75,140,0.42)";
        })
        .linkDirectionalArrowLength(function (l) { return l.type === "link" ? 3.5 : 0; })
        .linkDirectionalArrowRelPos(1)
        .nodeCanvasObject(function (node, ctx, globalScale) {
          var r = Math.min(12.5, 4.5 + Math.sqrt(node.degree || 1) * 1.65);
          var highlighted = isNodeHighlighted(node);
          var isSelected = state.selectedNode && state.selectedNode.id === node.id;
          var isHovered = state.hoverNode && state.hoverNode.id === node.id;
          var col = colorForGroup(node.group);

          ctx.save();
          ctx.globalAlpha = highlighted ? 1 : 0.16;

          /* 外光环（选中或悬停） */
          if (isSelected || isHovered) {
            ctx.beginPath();
            ctx.arc(node.x, node.y, r + 4 / globalScale, 0, 2 * Math.PI, false);
            ctx.fillStyle = isDark() ? "rgba(116,160,245,0.26)" : "rgba(40,75,140,0.2)";
            ctx.fill();
          }

          /* 节点主体 */
          ctx.beginPath();
          ctx.arc(node.x, node.y, r, 0, 2 * Math.PI, false);
          ctx.fillStyle = col;
          ctx.fill();
          ctx.lineWidth = (isSelected ? 2.2 : 1.1) / globalScale;
          ctx.strokeStyle = isSelected
            ? (isDark() ? "#ffffff" : "#14161a")
            : (isDark() ? "#161920" : "#ffffff");
          ctx.stroke();

          /* 智能文字标签：始终显示 / 放大后显示 / 枢纽节点 / 悬停选中 */
          var showLabel = state.alwaysLabels
            || isSelected
            || isHovered
            || (globalScale >= 1.65 && highlighted)
            || (globalScale >= 1.0 && node.degree >= 4 && highlighted);

          if (showLabel) {
            var fontSize = Math.max(9, Math.min(13.5, 12 / Math.pow(globalScale, 0.55)));
            ctx.font = (isSelected || isHovered ? "600 " : "400 ") + fontSize + 'px "LXGW WenKai", "PingFang SC", sans-serif';
            ctx.textAlign = "center";
            ctx.textBaseline = "top";
            var labelY = node.y + r + 3 / globalScale;
            ctx.lineWidth = 3 / globalScale;
            ctx.strokeStyle = isDark() ? "rgba(22,25,32,0.88)" : "rgba(250,251,253,0.92)";
            ctx.strokeText(node.title, node.x, labelY);
            ctx.fillStyle = isDark() ? "#e6ebf5" : "#1c2434";
            ctx.fillText(node.title, node.x, labelY);
          }

          ctx.restore();
        })
        .nodePointerAreaPaint(function (node, color, ctx) {
          var r = Math.min(12.5, 4.5 + Math.sqrt(node.degree || 1) * 1.65) + 4;
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(node.x, node.y, r, 0, 2 * Math.PI, false);
          ctx.fill();
        })
        .onNodeHover(function (node) {
          state.hoverNode = node || null;
          canvasHost.style.cursor = node ? "pointer" : "grab";
        })
        .onNodeClick(function (node) {
          var now = Date.now();
          if (state.lastClickId === node.id && now - state.lastClickTime < 380) {
            window.location.href = nodeUrl(node);
            return;
          }
          state.lastClickId = node.id;
          state.lastClickTime = now;
          state.selectedNode = node;
          renderInspector();
        })
        .onBackgroundClick(function () {
          state.selectedNode = null;
          renderInspector();
        })
        .d3VelocityDecay(0.32)
        .cooldownTicks(140)
        .onEngineStop(function () {
          if (!state.selectedNode && root.isConnected) {
            g.zoomToFit(420, 28);
          }
        });

      g.d3Force("charge").strength(-135);
      g.d3Force("link").distance(function (l) { return l.type === "up" ? 36 : 62; });

      state.graph = g;
      renderInspector();
      applyFilterAndRefresh(true);

      /* 响应容器尺寸变化 */
      var ro = null;
      if (window.ResizeObserver) {
        ro = new window.ResizeObserver(function () {
          if (!root.isConnected) {
            ro.disconnect();
            if (state.graph && typeof state.graph._destructor === "function") {
              state.graph._destructor();
            }
            return;
          }
          var r = stage.getBoundingClientRect();
          if (r.width > 0 && r.height > 0) {
            g.width(Math.floor(r.width)).height(Math.floor(r.height));
          }
        });
        ro.observe(stage);
      }

      /* 响应亮/暗主题切换 */
      var mo = new MutationObserver(function () {
        if (!root.isConnected) {
          mo.disconnect();
          return;
        }
        renderGroupBar();
        renderInspector();
      });
      if (document.body) {
        mo.observe(document.body, { attributes: true, attributeFilter: ["data-md-color-scheme"] });
      }
    }).catch(function (err) {
      if (loadingEl) {
        loadingEl.textContent = "图谱加载失败：" + (err && err.message ? err.message : "请检查网络连接");
      }
    });
  }

  function boot() {
    var roots = document.querySelectorAll("[data-kg-root]");
    for (var i = 0; i < roots.length; i++) {
      initGraphPage(roots[i]);
    }
  }

  if (window.document$ && typeof window.document$.subscribe === "function") {
    window.document$.subscribe(boot);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
