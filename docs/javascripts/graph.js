/* ==================================================================
   全站知识图谱交互脚本（基于 force-graph 2D Canvas）
   - 仅在包含 [data-kg-root] 的页面激活，对其他页面零开销
   - 兼容 Zensical / Material 的 navigation.instant 无刷新导航
   - 目录聚类引力 + 分组半透明外壳 + 固定屏幕像素节点尺寸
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

  /* 固定屏幕像素半径（不随画布缩放变小或变大） */
  function nodeScreenRadius(node) {
    return Math.min(13, 5.5 + Math.sqrt(node.degree || 1) * 1.45);
  }

  /* 有机同组引力 + 全局轻向心引力：
     - 同目录节点自然向本组动态质心靠拢，但不强行画地为牢，允许跨课引用自然穿插
     - 全局向心引力防止关闭章节脉络时节点四散或中间空心 */
  function createOrganicClusterForce(cohesion, gravity) {
    var simNodes = [];
    function force(alpha) {
      var sums = {};
      var i, n, g, s;
      for (i = 0; i < simNodes.length; i++) {
        n = simNodes[i];
        g = n.group;
        if (!sums[g]) sums[g] = { x: 0, y: 0, count: 0 };
        sums[g].x += n.x;
        sums[g].y += n.y;
        sums[g].count += 1;
      }
      var kc = cohesion * alpha;
      var kg = gravity * alpha;
      for (i = 0; i < simNodes.length; i++) {
        n = simNodes[i];
        s = sums[n.group];
        if (s && s.count > 1) {
          var cx = s.x / s.count;
          var cy = s.y / s.count;
          n.vx += (cx - n.x) * kc;
          n.vy += (cy - n.y) * kc;
        }
        n.vx += (0 - n.x) * kg;
        n.vy += (0 - n.y) * kg;
      }
    }
    force.initialize = function (nodes) {
      simNodes = nodes || [];
    };
    return force;
  }

  /* 简单确定性伪随机，保证同目录初始落点稳定不乱跳 */
  function hashAngle(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return ((h >>> 0) % 3600) * (Math.PI / 1800);
  }

  function hexToRgba(hex, alpha) {
    var clean = hex.replace("#", "");
    var num = parseInt(clean, 16);
    var r = (num >> 16) & 255;
    var g = (num >> 8) & 255;
    var b = num & 255;
    return "rgba(" + r + "," + g + "," + b + "," + alpha + ")";
  }

  function initGraphPage(root) {
    if (root.dataset.kgBound === "1") return;
    root.dataset.kgBound = "1";

    var dataUrl = root.getAttribute("data-src") || "../assets/graph-data.json";
    var basePrefix = root.getAttribute("data-base") || "../";

    var searchInput = root.querySelector("[data-kg-search]");
    var searchResults = root.querySelector("[data-kg-search-results]");
    var toggleUpBtn = root.querySelector("[data-kg-toggle-up]");
    var toggleHullsBtn = root.querySelector("[data-kg-toggle-hulls]");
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
      showHulls: false,
      alwaysLabels: false,
      activeGroup: null,
      hoverNode: null,
      selectedNode: null,
      raw: null,
      graph: null,
      groupColorIdx: {},
      groupCenters: {},
      groupLabelById: {},
      neighbors: new Map(),
      adjLinks: new Map(),
      nodeById: new Map(),
      currentScale: 1,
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

    function computeGroupCenters(groups) {
      var centers = {};
      var count = groups.length;
      if (count <= 1) {
        if (count === 1) centers[groups[0].id] = { x: 0, y: 0 };
        return centers;
      }
      /* 轻度初始分布：小半径起手，让真实连线主导拓扑并自然填充中心 */
      var radius = 48;
      for (var i = 0; i < count; i++) {
        var angle = -Math.PI / 2 + (2 * Math.PI * i) / count;
        centers[groups[i].id] = {
          x: Math.cos(angle) * radius,
          y: Math.sin(angle) * radius * 0.82
        };
      }
      return centers;
    }

    function seedNodePositions(raw) {
      var centers = state.groupCenters;
      raw.nodes.forEach(function (n) {
        var c = centers[n.group] || { x: 0, y: 0 };
        var ang = hashAngle(n.id);
        var rad = 14 + (hashAngle(n.title) / (2 * Math.PI)) * 28;
        n.x = c.x + Math.cos(ang) * rad;
        n.y = c.y + Math.sin(ang) * rad;
      });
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
            state.graph.zoomToFit(420, 42);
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
        state.graph.centerAt(target.x, target.y, 420);
        state.graph.zoom(2.2, 420);
      }
    }

    function getNodeTier(node) {
      var focus = state.hoverNode || state.selectedNode;
      if (!focus) return "rest";
      if (node.id === focus.id) return "focus";
      var set = state.neighbors.get(focus.id);
      return set && set.has(node.id) ? "neighbor" : "dim";
    }

    function isLinkHighlighted(link) {
      var focus = state.hoverNode || state.selectedNode;
      if (!focus) return true;
      var s = typeof link.source === "object" ? link.source.id : link.source;
      var t = typeof link.target === "object" ? link.target.id : link.target;
      return s === focus.id || t === focus.id;
    }

    function computeGroupBounds(nodes) {
      var members = {};
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        if (typeof n.x !== "number" || typeof n.y !== "number") continue;
        if (!members[n.group]) members[n.group] = [];
        members[n.group].push(n);
      }
      var result = [];
      Object.keys(members).forEach(function (groupId) {
        var arr = members[groupId];
        if (arr.length < 2) return;
        var sumX = 0, sumY = 0;
        var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        for (var j = 0; j < arr.length; j++) {
          sumX += arr[j].x;
          sumY += arr[j].y;
          if (arr[j].x < minX) minX = arr[j].x;
          if (arr[j].x > maxX) maxX = arr[j].x;
          if (arr[j].y < minY) minY = arr[j].y;
          if (arr[j].y > maxY) maxY = arr[j].y;
        }
        result.push({
          id: groupId,
          meanX: sumX / arr.length,
          meanY: sumY / arr.length,
          cx: (minX + maxX) / 2,
          cy: (minY + maxY) / 2,
          halfW: (maxX - minX) / 2,
          halfH: (maxY - minY) / 2
        });
      });
      return result;
    }

    /* 底层：仅在开启「分组外壳」时绘制椭圆框 */
    function drawGroupHulls(ctx, globalScale) {
      if (!state.showHulls || !state.graph || !state.raw) return;
      var current = state.graph.graphData();
      if (!current || !current.nodes) return;

      var dark = isDark();
      var focus = state.hoverNode || state.selectedNode;
      var pad = 16 / globalScale;
      var bounds = computeGroupBounds(current.nodes);

      bounds.forEach(function (b) {
        var col = colorForGroup(b.id);
        var dimmed = focus && focus.group !== b.id;
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(b.cx, b.cy, b.halfW * 1.12 + pad, b.halfH * 1.12 + pad, 0, 0, 2 * Math.PI);
        ctx.fillStyle = hexToRgba(col, dimmed ? 0.02 : (dark ? 0.06 : 0.05));
        ctx.fill();
        ctx.lineWidth = 1 / globalScale;
        ctx.strokeStyle = hexToRgba(col, dimmed ? 0.08 : (dark ? 0.24 : 0.22));
        ctx.stroke();
        ctx.restore();
      });
    }

    /* 顶层：静息态清晰突出课程名，悬停/选中节点时退淡让位 */
    function drawGroupLabels(ctx, globalScale) {
      if (!state.graph || !state.raw) return;
      var current = state.graph.graphData();
      if (!current || !current.nodes) return;

      var dark = isDark();
      var focus = state.hoverNode || state.selectedNode;
      var bounds = computeGroupBounds(current.nodes);

      bounds.forEach(function (b) {
        var col = colorForGroup(b.id);
        var label = state.groupLabelById[b.id] || b.id;
        var fontSize = 14 / globalScale;
        var alpha;
        if (!focus) {
          alpha = dark ? 0.9 : 0.92;
        } else if (focus.group === b.id) {
          alpha = dark ? 0.42 : 0.45;
        } else {
          alpha = 0.14;
        }

        ctx.save();
        ctx.font = '700 ' + fontSize + 'px "LXGW WenKai", "PingFang SC", sans-serif';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.globalAlpha = alpha;
        ctx.lineWidth = 4 / globalScale;
        ctx.lineJoin = "round";
        ctx.strokeStyle = dark ? "rgba(22,25,32,0.9)" : "rgba(250,251,253,0.94)";
        ctx.strokeText(label, b.meanX, b.meanY);
        ctx.fillStyle = col;
        ctx.fillText(label, b.meanX, b.meanY);
        ctx.restore();
      });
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

    if (toggleHullsBtn) {
      toggleHullsBtn.addEventListener("click", function () {
        state.showHulls = !state.showHulls;
        toggleHullsBtn.setAttribute("aria-pressed", String(state.showHulls));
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
      raw.groups.forEach(function (g) {
        state.groupColorIdx[g.id] = g.colorIndex;
        state.groupLabelById[g.id] = g.label;
      });
      state.groupCenters = computeGroupCenters(raw.groups);
      seedNodePositions(raw);
      buildAdjacency(raw);

      if (loadingEl) loadingEl.remove();

      var rect = stage.getBoundingClientRect();
      var g = ForceGraph()(canvasHost)
        .width(Math.max(300, Math.floor(rect.width)))
        .height(Math.max(320, Math.floor(rect.height)))
        .backgroundColor("rgba(0,0,0,0)")
        .autoPauseRedraw(false)
        .nodeId("id")
        .nodeLabel(function (n) { return n.title + " · " + n.groupLabel; })
        .onRenderFramePre(function (ctx, globalScale) {
          state.currentScale = globalScale || 1;
          drawGroupHulls(ctx, state.currentScale);
        })
        .onRenderFramePost(function (ctx, globalScale) {
          state.currentScale = globalScale || 1;
          drawGroupLabels(ctx, state.currentScale);
        })
        .linkLineDash(function (l) {
          var s = state.currentScale || 1;
          return l.type === "up" ? [4 / s, 3 / s] : null;
        })
        .linkWidth(function (l) {
          var s = state.currentScale || 1;
          var focus = state.hoverNode || state.selectedNode;
          if (focus && isLinkHighlighted(l)) return (l.type === "link" ? 2.2 : 1.7) / s;
          return (l.type === "link" ? 1.1 : 0.85) / s;
        })
        .linkColor(function (l) {
          var dark = isDark();
          var focus = state.hoverNode || state.selectedNode;
          if (focus) {
            if (!isLinkHighlighted(l)) {
              return dark ? "rgba(150,165,195,0.05)" : "rgba(40,75,140,0.05)";
            }
            if (l.type === "up") {
              return dark ? "rgba(147,182,250,0.65)" : "rgba(40,75,140,0.6)";
            }
            return dark ? "rgba(205,220,248,0.85)" : "rgba(40,75,140,0.78)";
          }
          if (l.type === "up") {
            return dark ? "rgba(147,182,250,0.18)" : "rgba(40,75,140,0.16)";
          }
          return dark ? "rgba(180,198,230,0.28)" : "rgba(40,75,140,0.24)";
        })
        .linkDirectionalArrowLength(function (l) {
          return l.type === "link" ? 4.5 / (state.currentScale || 1) : 0;
        })
        .linkDirectionalArrowRelPos(1)
        .nodeCanvasObject(function (node, ctx, globalScale) {
          state.currentScale = globalScale || 1;
          /* 节点半径按屏幕像素固定，不随缩放变小或变大 */
          var r = nodeScreenRadius(node) / globalScale;
          var tier = getNodeTier(node);
          var isFocus = tier === "focus";
          var isNeighbor = tier === "neighbor";
          var col = colorForGroup(node.group);
          var dark = isDark();

          /* 四档透明度：焦点(1.0) > 1层邻居(0.76) > 静息淡态(0.42/0.46) > 其余退隐(0.14) */
          var alpha = isFocus ? 1
            : isNeighbor ? 0.76
            : tier === "rest" ? (dark ? 0.42 : 0.46)
            : 0.14;

          ctx.save();
          ctx.globalAlpha = alpha;

          /* 外光环（仅焦点节点） */
          if (isFocus) {
            ctx.beginPath();
            ctx.arc(node.x, node.y, r + 5 / globalScale, 0, 2 * Math.PI, false);
            ctx.fillStyle = dark ? "rgba(116,160,245,0.32)" : "rgba(40,75,140,0.24)";
            ctx.fill();
          }

          /* 节点主体 */
          ctx.beginPath();
          ctx.arc(node.x, node.y, r, 0, 2 * Math.PI, false);
          ctx.fillStyle = col;
          ctx.fill();
          ctx.lineWidth = (isFocus ? 2.2 : isNeighbor ? 1.4 : 1) / globalScale;
          ctx.strokeStyle = isFocus
            ? (dark ? "#ffffff" : "#14161a")
            : (dark ? "#161920" : "#ffffff");
          ctx.stroke();

          /* 智能文字标签（恒定屏幕字号）：焦点最醒目，1层邻居清晰，静息态仅在开启始终显示或放大时出现 */
          var showLabel = state.alwaysLabels
            || isFocus
            || isNeighbor
            || (tier === "rest" && globalScale >= 1.65);

          if (showLabel) {
            var fontSize = (isFocus ? 13 : 11.5) / globalScale;
            ctx.font = (isFocus ? "600 " : "400 ") + fontSize + 'px "LXGW WenKai", "PingFang SC", sans-serif';
            ctx.textAlign = "center";
            ctx.textBaseline = "top";
            ctx.globalAlpha = isFocus ? 1 : isNeighbor ? 0.82 : 0.72;
            var labelY = node.y + r + 3.5 / globalScale;
            ctx.lineWidth = 3 / globalScale;
            ctx.strokeStyle = dark ? "rgba(22,25,32,0.9)" : "rgba(250,251,253,0.92)";
            ctx.strokeText(node.title, node.x, labelY);
            ctx.fillStyle = dark ? "#e6ebf5" : "#1c2434";
            ctx.fillText(node.title, node.x, labelY);
          }

          ctx.restore();
        })
        .nodePointerAreaPaint(function (node, color, ctx) {
          var s = state.currentScale || 1;
          var r = (nodeScreenRadius(node) + 5) / s;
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
        .d3VelocityDecay(0.38)
        .cooldownTicks(150)
        .onEngineStop(function () {
          if (!state.selectedNode && root.isConnected) {
            g.zoomToFit(420, 42);
          }
        });

      /* 有机力学参数：允许跨课引用自然穿插，同目录柔和靠拢，整体居中不空心 */
      g.d3Force("charge").strength(-55).distanceMax(180);
      g.d3Force("link")
        .distance(function (l) { return l.type === "up" ? 28 : 42; })
        .strength(function (l) { return l.type === "up" ? 0.45 : 0.32; });
      g.d3Force("cluster", createOrganicClusterForce(0.065, 0.045));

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

      /* 切后台标签页时暂停渲染循环，切回后恢复，避免空耗 CPU */
      function handleVisibility() {
        if (!root.isConnected) {
          document.removeEventListener("visibilitychange", handleVisibility);
          return;
        }
        if (document.hidden) {
          g.pauseAnimation();
        } else {
          g.resumeAnimation();
        }
      }
      document.addEventListener("visibilitychange", handleVisibility);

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
