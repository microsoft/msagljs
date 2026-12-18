// Talk content for the cracktro runtime (runtime.js): shared styles, band themes, skins, sound, typography and the slide
// kit. Each slide lives in its own deck/<id>.js file, loaded by index.html before this one in slide order.
// Every demo runs msagl-js live: assets/msagl-live.js is @msagl/core built from this repository's sources
// (website/tools/build-cracktro-msagl.mjs), assets/msagl-layout.js turns a graph spec into plain geometry, and
// assets/layout-worker.js runs it in a Web Worker so the deck never blocks while a layout is computed.
// Keep the slide list (website/static/cracktro/slides.md) in step with every slide added, moved or reworded.
(() => {
  const TITLE = "MSAGL-JS";
  const W = 1920,
    H = 1080;
  const SELF = document.currentScript;
  const ASSETS = new URL("assets/", (SELF && SELF.src) || location.href).href;

  // ---------- styles ----------
  // Prefix: mj-. Families come from TYPE as var(--sans), var(--display) and var(--mono).
  const css = `
    .mj { --ac: #79c0ff; --ac2: #4493f8; color: #e6edf3; font: 400 30px/1.4 var(--sans); box-sizing: border-box;
      padding: 96px 120px 140px; display: grid; grid-template-rows: auto minmax(0, 1fr); gap: 36px; }
    .mj *, .mj *::before, .mj *::after { box-sizing: border-box; }
    .mj.blue { --ac: #79c0ff; --ac2: #4493f8; }
    .mj.violet { --ac: #d2a8ff; --ac2: #ab7df8; }
    .mj.amber { --ac: #e3b341; --ac2: #d29922; }
    .mj.green { --ac: #5fed83; --ac2: #0fbf3e; }
    .mj.coral { --ac: #ffa198; --ac2: #f85149; }
    .mj.teal { --ac: #56d4dd; --ac2: #2aa1ab; }
    .mj.pink { --ac: #ff9bce; --ac2: #db61a2; }
    .mj h2 { margin: 0; font: 700 76px/1.04 var(--display); font-variation-settings: "wght" 700, "wdth" var(--wdth); color: #f0f6fc; }
    .mj .cr-lede { margin: 0; max-width: 1560px; font-size: 32px; line-height: 1.35; color: #c9d1d9; text-wrap: pretty; }
    .mj h2 em, .mj-acc { font-style: normal; color: var(--ac); }
    .mj code { font-family: var(--mono); color: var(--ac); }

    /* feature slide: live stage on the left, explanation and controls on the right */
    .mj-body { display: grid; grid-template-columns: minmax(0, 1fr) 560px; gap: 40px; min-height: 0; }
    .mj-stage { position: relative; display: grid; grid-template-rows: minmax(0, 1fr) auto; min-height: 0; border: 1px solid #30363d;
      border-radius: 24px; background: #0d1117e8; overflow: hidden; }
    .mj-svg { display: block; width: 100%; height: 100%; min-height: 0; }
    .mj-status { display: flex; justify-content: space-between; gap: 16px; padding: 12px 22px; border-top: 1px solid #30363d;
      color: #9198a1; font: 400 20px/1.3 var(--mono); }
    .mj-status b { color: var(--ac); font-weight: 500; }
    .mj-side { display: grid; align-content: start; gap: 22px; min-height: 0; }
    .mj-side p { margin: 0; font-size: 27px; color: #c9d1d9; }
    .mj-side p b { color: #f0f6fc; font-weight: 600; }
    .mj-lbl { color: #9198a1; font: 500 18px/1.3 var(--mono); letter-spacing: .1em; text-transform: uppercase; }
    .mj-opts { display: flex; flex-wrap: wrap; gap: 10px; }
    .mj-btn { appearance: none; cursor: pointer; padding: 10px 18px; border-radius: 12px; border: 2px solid #3d444d; background: #151b23;
      color: #e6edf3; font: 500 22px/1.2 var(--mono); }
    .mj-btn:hover { border-color: var(--ac); }
    .mj-btn:focus-visible { outline: 3px solid var(--ac); outline-offset: 3px; }
    .mj-btn[aria-pressed="true"] { border-color: var(--ac); background: #21262d; color: var(--ac); font-weight: 700; }
    .mj-btn[aria-pressed="true"]::before { content: "● "; }
    .mj-btn.ghost { border-style: dashed; color: #c9d1d9; }
    .mj-code { margin: 0; padding: 18px 22px; border-radius: 16px; background: #010409d0; border: 1px solid #30363d; color: #c9d1d9;
      font: 400 19px/1.45 var(--mono); white-space: pre-wrap; overflow-wrap: anywhere; overflow: hidden; }
    .mj-code b { color: var(--ac); font-weight: 600; }
    .mj-code i { color: #8b949e; font-style: normal; }
    .mj-note { min-height: 2.8em; }

    /* the live graph */
    .mj-svg .mj-n rect { fill: #161b22; stroke: var(--ac); stroke-width: 2.5; }
    .mj-svg .mj-n text { fill: #f0f6fc; font-family: var(--sans); font-weight: 600; dominant-baseline: central; transform-box: fill-box; transform: translateX(-50%); }
    .mj-svg .mj-n { transition: transform .7s cubic-bezier(.3, .7, .2, 1); }
    .mj-svg .mj-n rect { transition: width .7s, height .7s, x .7s, y .7s; }
    .mj-svg .mj-n.new { opacity: 0; }
    .mj-svg .mj-n.gone { opacity: 0; transition: opacity .3s; }
    .mj-svg .mj-c rect { fill: #ffffff08; stroke: #9198a1; stroke-width: 2; stroke-dasharray: 8 6; transition: width .7s, height .7s, x .7s, y .7s; }
    .mj-svg .mj-c text { fill: #c9d1d9; font: 500 16px var(--mono); letter-spacing: .04em; }
    .mj-svg .mj-e { fill: none; stroke: #8b949e; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
    .mj-svg .mj-a { fill: #8b949e; }
    .mj-svg .mj-edges { opacity: 1; transition: opacity .35s .55s; }
    .mj-svg .mj-edges.out { opacity: 0; transition: opacity .2s; }
    .mj-svg .mj-edges.draw .mj-e { stroke-dasharray: 1; animation: mj-draw .8s .55s ease-out backwards; }
    .mj-svg .mj-l rect { fill: #0d1117; stroke: #3d444d; stroke-width: 1.5; }
    .mj-svg .mj-l text { fill: var(--ac); font: 500 15px var(--mono); dominant-baseline: central; transform-box: fill-box; transform: translateX(-50%); }
    .mj-svg .mj-wait { fill: #9198a1; font: 400 26px var(--sans); text-anchor: middle; }
    @keyframes mj-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
    @media (prefers-reduced-motion: reduce) {
      .mj-svg .mj-n, .mj-svg .mj-n rect, .mj-svg .mj-c rect, .mj-svg .mj-edges { transition: none; }
      .mj-svg .mj-edges.draw .mj-e { animation: none; }
    }
    .motion-off .mj-svg .mj-n, .motion-off .mj-svg .mj-n rect, .motion-off .mj-svg .mj-c rect,
    .motion-off .mj-svg .mj-edges { transition: none; }
    .motion-off .mj-svg .mj-edges.draw .mj-e { animation: none; }

    /* title and finale */
    .mj-title { display: grid; grid-template-rows: auto; place-content: center; justify-items: center; text-align: center; gap: 26px;
      padding: 0 120px 120px; overflow: hidden; }
    .mj-title .mj-bg { position: absolute; inset: 0; opacity: .3; pointer-events: none;
      -webkit-mask-image: radial-gradient(ellipse 52% 40% at 50% 48%, transparent 45%, #000 100%); mask-image: radial-gradient(ellipse 52% 40% at 50% 48%, transparent 45%, #000 100%); }
    .mj-title .mj-bg .mj-svg { width: 100%; height: 100%; }
    .mj-title h1 { position: relative; margin: 0; font: 800 180px/1.02 var(--display); color: #f0f6fc; --lg: #79c0ff; }
    .mj-title .kicker { position: relative; color: #a5d6ff; }
    .mj-title p { position: relative; margin: 0; max-width: 1300px; font-size: 40px; color: #e6edf3; text-wrap: balance; }
    .mj-title .mj-cue { color: #9198a1; font: 400 26px var(--mono); }
      /* Showcase: a precomputed graph fills the window (CracktroGraph screen layer); the header floats over it. */
    .mj.mj-graph { grid-template-rows: auto; align-content: start; }
    .mj.mj-graph .cr-head { position: relative; z-index: 1; pointer-events: none; text-shadow: 0 2px 14px #000c; max-width: 1500px; }
    .mj.mj-graph .cr-lede { font-size: 26px; }
    .mj.mj-graph > .mj-gboard { position: absolute; inset: 0; display: grid; }
    .mj-ghost { position: relative; min-height: 0; display: grid; }
    .mj-ghost > .cg-embed { height: 100%; }
    .mj-gwait { margin: auto; color: #9198a1; font: 400 26px var(--sans); }
    .mj-gwait[hidden] { display: none; }
    .cg-screen[data-graph^="showcase-"] { background: #010409c8; }
    body.light .cg-screen[data-graph^="showcase-"] { background: #f6f8fac8; }
    body.light .mj.mj-graph .cr-head { text-shadow: 0 2px 14px #fffc; }
    body.light .mj-gwait { color: #59636e; }
`;

  // ---------- seeded graphs ----------
  const WORDS = [
    "parse", "lex", "graph", "node", "edge", "layer", "order", "route", "curve", "label", "pack", "box", "spline", "tree",
    "rank", "split", "merge", "solve", "clip", "draw", "port", "hub", "cdt", "path", "seg", "cone", "sweep", "grid",
    "bend", "fold", "join", "cut", "flip", "tile", "snap", "fit", "scan", "sort", "scale", "shift",
  ];
  function rng(seed) {
    let x = (seed * 2654435761) % 2147483647 || 1;
    return () => (x = (x * 16807) % 2147483647) / 2147483647;
  }
  const name = i => (i < WORDS.length ? WORDS[i] : WORDS[i % WORDS.length] + Math.floor(i / WORDS.length));
  const node = (i, extra) => Object.assign({ id: "n" + i, label: name(i) }, extra);
  const G = {
    // A connected DAG: each node hangs off an earlier one, plus `extra` forward edges.
    dag(n, extra, seed) {
      const r = rng(seed);
      const nodes = [...Array(n)].map((_, i) => node(i));
      const edges = [];
      const seen = new Set();
      const add = (a, b) => {
        const k = a + ">" + b;
        if (a === b || seen.has(k)) return false;
        seen.add(k);
        edges.push({ s: "n" + a, t: "n" + b });
        return true;
      };
      for (let i = 1; i < n; i++) add(Math.floor(r() * i), i);
      let guard = 0;
      while (edges.length < n - 1 + extra && guard++ < 5000) {
        const a = Math.floor(r() * n), b = Math.floor(r() * n);
        if (a < b) add(a, b);
      }
      return { nodes, edges };
    },
    // Rings of `m` nodes joined to a hub ring: symmetric structure that force layouts reveal.
    rings(k, m) {
      const nodes = [], edges = [];
      for (let i = 0; i < k; i++) {
        for (let j = 0; j < m; j++) {
          nodes.push({ id: `r${i}_${j}`, label: name(i * m + j), w: 54, h: 30 });
          edges.push({ s: `r${i}_${j}`, t: `r${i}_${(j + 1) % m}` });
        }
        edges.push({ s: `r${i}_0`, t: `r${(i + 1) % k}_0` });
      }
      return { nodes, edges };
    },
    grid(r, c) {
      const nodes = [], edges = [];
      for (let i = 0; i < r; i++)
        for (let j = 0; j < c; j++) {
          nodes.push({ id: `g${i}_${j}`, label: `${i},${j}`, w: 54, h: 30 });
          if (j) edges.push({ s: `g${i}_${j - 1}`, t: `g${i}_${j}` });
          if (i) edges.push({ s: `g${i - 1}_${j}`, t: `g${i}_${j}` });
        }
      return { nodes, edges };
    },
    tree(n, fan) {
      const nodes = [...Array(n)].map((_, i) => node(i, { w: 60, h: 30 }));
      const edges = [];
      for (let i = 1; i < n; i++) edges.push({ s: "n" + Math.floor((i - 1) / fan), t: "n" + i });
      return { nodes, edges };
    },
    // Several small connected pieces of different shapes and sizes.
    pieces(seed) {
      const r = rng(seed);
      const nodes = [], edges = [];
      let id = 0;
      const sizes = [7, 5, 4, 4, 3, 3, 2, 2, 6, 3, 2, 5];
      for (const size of sizes) {
        const first = id;
        for (let i = 0; i < size; i++) {
          nodes.push(node(id));
          if (i) edges.push({ s: "n" + (first + Math.floor(r() * i)), t: "n" + id });
          id++;
        }
      }
      return { nodes, edges };
    },
    // This repository's packages and a few of core's folders, as a dependency graph.
    modules() {
      const ids = ["core", "drawing", "parser", "renderer-common", "renderer-svg", "renderer-webgl", "layered", "mds", "incremental",
        "routing", "rectilinear", "bundling", "sleeve", "math", "geometry", "structs", "packing", "labels"];
      const nodes = ids.map(id => ({ id, label: id }));
      const e = [["drawing", "core"], ["parser", "drawing"], ["renderer-common", "parser"], ["renderer-svg", "renderer-common"],
        ["renderer-webgl", "renderer-common"], ["core", "layered"], ["core", "mds"], ["core", "incremental"], ["core", "routing"],
        ["routing", "rectilinear"], ["routing", "bundling"], ["routing", "sleeve"], ["layered", "math"], ["mds", "math"],
        ["incremental", "math"], ["routing", "geometry"], ["math", "geometry"], ["core", "structs"], ["core", "packing"],
        ["core", "labels"], ["labels", "geometry"], ["packing", "geometry"], ["sleeve", "geometry"], ["rectilinear", "geometry"]];
      return { nodes, edges: e.map(([s, t]) => ({ s, t })) };
    },
    // Nodes dropped on top of each other, as an interactive edit or a naive placement leaves them.
    pile(n, seed) {
      const r = rng(seed);
      const base = G.dag(n, Math.round(n / 3), seed);
      base.nodes.forEach((v, i) => Object.assign(v, { x: 220 * r() + (i % 3) * 10, y: 120 * r() }));
      return base;
    },
  };

  // ---------- layout client: one Web Worker for the deck, main-thread fallback ----------
  let worker = null;
  let workerFailed = false;
  let seq = 0;
  const pending = new Map();
  let fallback = null;
  function loadScript(src) {
    return new Promise((ok, no) => {
      const el = document.createElement("script");
      el.src = src;
      el.onload = ok;
      el.onerror = () => no(new Error("could not load " + src));
      document.head.appendChild(el);
    });
  }
  function onMessage(ev) {
    const p = pending.get(ev.data.id);
    if (!p) return;
    pending.delete(ev.data.id);
    if (ev.data.error) p.no(new Error(ev.data.error));
    else p.ok(Object.assign(ev.data.result, { where: "Web Worker" }));
  }
  function runLayout(spec) {
    if (!worker && !workerFailed) {
      try {
        worker = new Worker(ASSETS + "layout-worker.js");
        worker.onmessage = onMessage;
        worker.onerror = () => {
          workerFailed = true;
          worker = null;
          for (const [, p] of pending) runMain(p.spec).then(p.ok, p.no);
          pending.clear();
        };
      } catch (e) {
        workerFailed = true;
      }
    }
    if (worker) {
      return new Promise((ok, no) => {
        const id = ++seq;
        pending.set(id, { ok, no, spec });
        worker.postMessage({ id, spec });
      });
    }
    return runMain(spec);
  }
  function runMain(spec) {
    fallback ||= loadScript(ASSETS + "msagl-live.js").then(() => loadScript(ASSETS + "msagl-layout.js"));
    return fallback.then(
      () => new Promise(ok => setTimeout(() => ok(Object.assign(window.MsaglLayout.run(spec), { where: "main thread" })), 0))
    );
  }

  // ---------- slide kit ----------
  const kit = ({ h, s, head }) => {
    const em = t => h("em", {}, t);
    const fmt = n => Math.round(n * 10) / 10;

    // A live msagl-js drawing: draw(result) fits the geometry into the stage and animates nodes from where they were.
    function view({ width = 1100, height = 620, pad = 34, maxScale = 1.5, font = 17, label = "Live msagl-js layout" } = {}) {
      const svg = s("svg", { class: "mj-svg", viewBox: `0 0 ${width} ${height}`, role: "img", "aria-label": label });
      const gC = s("g", { class: "mj-clusters" });
      let gE = s("g", { class: "mj-edges" });
      const gN = s("g", { class: "mj-nodes" });
      const gL = s("g", { class: "mj-labels" });
      const wait = s("text", { class: "mj-wait", x: width / 2, y: height / 2 }, "Laying out…");
      svg.append(gC, gE, gN, gL, wait);
      const nodes = new Map();
      const clusters = new Map();
      // Labels may cross while nodes glide from one layout to the next: that is intended, so diagnostics skip
      // overlaps of a gliding node and check it again once it lands.
      const glideOf = g => g.getAnimations().find(a => a.transitionProperty === "transform");
      const watched = new WeakSet();
      const landed = e => {
        const g = e.currentTarget;
        if (e.target === g && e.propertyName === "transform" && !glideOf(g)) delete g.dataset.cracktroOverlap;
      };
      function gliding(g) {
        g.dataset.cracktroOverlap = "ignore";
        if (watched.has(g)) return;
        watched.add(g);
        g.addEventListener("transitionend", landed);
        g.addEventListener("transitioncancel", landed);
      }
      function draw(res, { animate = true } = {}) {
        wait.remove();
        const b = res.box;
        const k = Math.min((width - 2 * pad) / Math.max(b.w, 1), (height - 2 * pad) / Math.max(b.h, 1), maxScale);
        const ox = (width - b.w * k) / 2 - b.x * k;
        const oy = (height - b.h * k) / 2 - b.y * k;
        const X = x => fmt(ox + x * k), Y = y => fmt(oy + y * k);
        const fs = Math.max(9, Math.min(font * Math.min(k, 1.2), 22));

        // clusters
        const liveC = new Set();
        for (const c of res.clusters) {
          liveC.add(c.id);
          let g = clusters.get(c.id);
          if (!g) {
            g = s("g", { class: "mj-c" }, s("rect", { rx: 14 }), s("text", {}, c.label || c.id));
            clusters.set(c.id, g);
            gC.append(g);
          }
          const [r, t] = g.children;
          Object.assign(r.style, { x: X(c.x) + "px", y: Y(c.y) + "px", width: fmt(c.w * k) + "px", height: fmt(c.h * k) + "px" });
          t.setAttribute("x", fmt(X(c.x) + 10));
          t.setAttribute("y", fmt(Y(c.y) + 18));
          t.textContent = c.label || c.id;
        }
        for (const [id, g] of clusters) if (!liveC.has(id)) (g.remove(), clusters.delete(id));

        // nodes: reuse by id so they glide to their new place
        const liveN = new Set();
        const moved = [];
        for (const n of res.nodes) {
          liveN.add(n.id);
          let g = nodes.get(n.id);
          const fresh = !g;
          if (fresh) {
            g = s("g", { class: "mj-n" + (animate ? " new" : "") }, s("rect", { rx: 8 }), s("text", {}, n.label || n.id));
            nodes.set(n.id, g);
            gN.append(g);
          }
          g.classList.remove("gone");
          const [r, t] = g.children;
          const w = n.w * k, hh = n.h * k;
          g.style.transform = `translate(${X(n.x)}px, ${Y(n.y)}px)`;
          if (!fresh) moved.push(g);
          Object.assign(r.style, { x: fmt(-w / 2) + "px", y: fmt(-hh / 2) + "px", width: fmt(w) + "px", height: fmt(hh) + "px" });
          t.textContent = n.label || n.id;
          t.style.fontSize = fmt(fs) + "px";
          if (fresh && animate) requestAnimationFrame(() => g.classList.remove("new"));
        }
        for (const [id, g] of nodes) if (!liveN.has(id)) (g.remove(), nodes.delete(id));
        moved.filter(glideOf).forEach(gliding); // read every glide first: tagging between reads would restyle per node

        // edges and their labels are redrawn: the old set fades, the new one draws in once the nodes land
        const old = gE;
        gE = s("g", { class: "mj-edges" + (animate ? " draw" : "") });
        const tr = d => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => X(+x) + " " + Y(+y));
        const sw = fmt(Math.max(1.2, Math.min(2.6, 2.4 * k)));
        for (const e of res.edges) {
          if (e.d) gE.append(s("path", { class: "mj-e", d: tr(e.d), pathLength: 1, "stroke-width": sw }));
          if (e.arrow) {
            const [ax, ay, tx, ty] = e.arrow;
            const x0 = X(ax), y0 = Y(ay), x1 = X(tx), y1 = Y(ty);
            const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy) || 1;
            const wv = Math.max(3, len * 0.42), nx = (-dy / len) * wv, ny = (dx / len) * wv;
            gE.append(s("path", { class: "mj-a", d: `M${fmt(x1)} ${fmt(y1)}L${fmt(x0 + nx)} ${fmt(y0 + ny)}L${fmt(x0 - nx)} ${fmt(y0 - ny)}Z` }));
          }
        }
        old.classList.add("out");
        if (animate) setTimeout(() => old.remove(), 260);
        else old.remove();
        svg.insertBefore(gE, gN);
        gL.replaceChildren(
          ...res.edges
            .filter(e => e.label)
            .map(e => {
              const L = e.label, lw = L.w * k, lh = L.h * k;
              return s("g", { class: "mj-l" },
                s("rect", { x: fmt(X(L.x) - lw / 2), y: fmt(Y(L.y) - lh / 2), width: fmt(lw), height: fmt(lh), rx: 5 }),
                s("text", { x: X(L.x), y: Y(L.y), style: `font-size:${fmt(Math.max(9, Math.min(15 * k, 18)))}px` }, L.text));
            })
        );
      }
      function fail(msg) {
        wait.textContent = msg;
        svg.append(wait);
      }
      return { svg, draw, fail };
    }

    // Copies a spec's labels onto the result so the drawing can show them.
    function labelled(spec, res) {
      const byId = new Map(spec.nodes.map(n => [n.id, n]));
      for (const n of res.nodes) n.label = (byId.get(n.id) || {}).label;
      const cl = new Map((spec.clusters || []).map(c => [c.id, c]));
      for (const c of res.clusters) c.label = (cl.get(c.id) || {}).label;
      return res;
    }

    function codeBlock(src) {
      // **x** marks the setting a step changes; //… is a comment.
      const pre = h("pre", { class: "mj-code" });
      const set = text => {
        pre.replaceChildren(
          ...text.split(/(\*\*[^*]+\*\*|\/\/[^\n]*)/).map(part =>
            part.startsWith("**") ? h("b", {}, part.slice(2, -2)) : part.startsWith("//") ? h("i", {}, part) : part
          )
        );
      };
      set(src);
      return { el: pre, set };
    }

    // A feature slide: a live stage plus one button per variant. → and ← step through the variants; each step runs
    // a fresh layout in the worker. A "New graph" button reseeds the graph and re-runs the current variant.
    function feature({ cls, kicker, title, lede, intro, variants, code, label, shuffle = true, stage = {} }) {
      let i = 0;
      let seed = 1;
      let busy = 0;
      let token = 0;
      let active = false;
      let drawnFor = "";
      const v = view(Object.assign({ label }, stage));
      const status = h("div", { class: "mj-status", role: "status", "aria-live": "polite" }, h("span", {}, "msagl-js"), h("span", {}, ""));
      const note = h("p", { class: "mj-note" }, "");
      const cb = codeBlock(variants[0].code || code || "");
      const buttons = variants.map((vv, j) =>
        h("button", { class: "mj-btn", type: "button", "aria-pressed": "false", onclick: () => go(j) }, vv.label)
      );
      const reseed = shuffle
        ? h("button", { class: "mj-btn ghost", type: "button", onclick: () => ((seed += 1), run(true)), "aria-label": "Lay out a new random graph" }, "↻ New graph")
        : null;
      const el = h(
        "section",
        { class: `slide mj ${cls}` },
        head(kicker, title, lede),
        h(
          "div",
          { class: "mj-body" },
          h("div", { class: "mj-stage" }, v.svg, status),
          h(
            "div",
            { class: "mj-side" },
            intro ? h("p", {}, ...[].concat(intro)) : null,
            h("div", { class: "mj-lbl" }, "Try it live"),
            h("div", { class: "mj-opts" }, ...buttons, reseed),
            note,
            cb.el
          )
        )
      );
      function paint() {
        el.dataset.step = String(i);
        buttons.forEach((b, j) => b.setAttribute("aria-pressed", String(j === i)));
        const vv = variants[i];
        note.replaceChildren(...[].concat(vv.note || ""));
        cb.set(vv.code || code || "");
      }
      function run(force) {
        const vv = variants[i];
        const spec = vv.spec(seed);
        const key = i + ":" + seed;
        if (!force && key === drawnFor) return;
        const my = ++token;
        busy++;
        status.lastChild.textContent = "computing…";
        runLayout(spec)
          .then(res => {
            if (my !== token) return;
            drawnFor = key;
            v.draw(labelled(spec, res), { animate: !window.CracktroDeck.reducedMotion() });
            const n = res.nodes.length, m = res.edges.length;
            status.firstChild.replaceChildren(h("b", {}, vv.label), / nodes$/.test(vv.label) ? ` · ${m} edges` : ` · ${n} nodes · ${m} edges`);
            status.lastChild.textContent = `${res.ms} ms · ${res.where}`;
            v.svg.setAttribute("aria-label", `${label}: ${vv.label}. ${n} nodes and ${m} edges, laid out live by msagl-js in ${res.ms} milliseconds.`);
          })
          .catch(err => {
            if (my !== token) return;
            v.fail("Layout failed: " + err.message);
            status.lastChild.textContent = "error";
          })
          .finally(() => busy--);
      }
      function go(j) {
        i = Math.max(0, Math.min(variants.length - 1, j));
        paint();
        run(false);
      }
      paint();
      return {
        el,
        enter(dir) {
          active = true;
          go(dir < 0 ? variants.length - 1 : 0);
        },
        leave() {
          active = false;
        },
        steps: () => [i, variants.length - 1],
        onNext() {
          if (i >= variants.length - 1) return false;
          go(i + 1);
          return true;
        },
        onPrev() {
          if (i <= 0) return false;
          go(i - 1);
          return true;
        },
        remaining: () => (active && busy > 0 ? 200 : 0),
        describe: () => variants[i].label,
      };
    }

    // ---------- showcase: a big graph from the repo, precomputed, drawn by the cracktro WebGL viewer ----------
    // website/tools/build-cracktro-showcase.mjs lays each graph out with this repository's msagl-js and writes
    // assets/graph/showcase-<id>.layout.cgl (packed) and showcase-<id>.tour.json (compiled tour), so on stage the slide
    // only fetches and draws: no worker, no msagl.js, no layout wait. graph.js itself loads only from a neighbouring
    // slide or on entry, and the viewer fills the window (graph.md, Loading and Viewer).
    const DECK = new URL("../", ASSETS).href;
    let graphJs = null;
    const loadGraph = () =>
      (graphJs ||= new Promise((ok, no) => {
        if (window.CracktroGraph) return ok();
        const el = document.createElement("script");
        el.src = new URL("graph.js", DECK).href;
        el.onload = () => ok();
        el.onerror = () => no(new Error("could not load graph.js"));
        document.head.appendChild(el);
      }).catch((e) => ((graphJs = null), Promise.reject(e))));
    const num = (n) => n.toLocaleString("en-US");
    function showcase({ id, n, of, title, about, nodes, edges, algorithm, routing, ms, kb, stops, notes }) {
      const sid = `showcase-${id}`;
      const how = `${algorithm === "layered" ? "Sugiyama" : algorithm.toUpperCase()}, ${routing === "bundled" ? "bundled edges" : routing === "sugiyama" ? "Sugiyama splines" : "straight edges"}`;
      const wait = h("p", { class: "mj-gwait", role: "status" }, "Loading the graph viewer…");
      const host = h("div", { class: "mj-ghost" }, wait);
      const header = head(`SHOWCASE · ${n} / ${of}`, [title, " ", em(`${num(nodes)} nodes`)], `${about}. ${num(edges)} edges; ${how}, laid out by msagl-js in ${(ms / 1000).toFixed(1)} s ahead of time and drawn with WebGL from a ${num(kb)} KB file.`);
      const board = h("div", { class: "mj-gboard" }, host);
      const el = h("section", { class: "slide mj mj-graph blue" }, board, header);
      let inner = null,
        active = false,
        dir = 1;
      const mount = async () => {
        await loadGraph();
        if (!inner) {
          inner = window.CracktroGraph.slide({
            id: sid,
            group: "showcase",
            precomputed: new URL(`assets/graph/showcase-${id}.layout.cgl`, DECK).href,
            tour: new URL(`assets/graph/showcase-${id}.tour.json`, DECK).href,
            skin: "deck",
            embed: true,
            screen: true,
            inset: (r) => {
              const b = board.getBoundingClientRect(),
                k = b.height / (board.offsetHeight || b.height || 1);
              return { top: header.getBoundingClientRect().bottom - r.top + 12 * k, bottom: 64 };
            },
          });
          wait.hidden = true;
          host.appendChild(inner.el);
        }
        return inner;
      };
      const start = async () => {
        try {
          await mount();
        } catch (e) {
          wait.textContent = `The graph viewer is unavailable here (${e.message}). Serve the deck over http to load it.`;
          return;
        }
        if (active) inner.enter(dir);
      };
      // One slide away: load graph.js and prefetch the layout and tour, so entry draws at once.
      addEventListener("cracktro:slide", (e) => {
        const all = el.parentElement?.children;
        if (!inner && all && Math.abs([...all].indexOf(el) - e.detail.index) === 1) mount().then((g) => g.prefetch()).catch(() => {});
      });
      return {
        id: sid,
        group: "showcase",
        key: sid,
        notes,
        el,
        enter(d) {
          active = true;
          dir = d ?? 1;
          start();
        },
        leave() {
          active = false;
          inner?.leave();
        },
        steps: () => (inner?.steps ? inner.steps() : [0, stops]),
        stepNav: true,
        onNext: () => (inner ? inner.onNext() : false),
        onPrev: () => (inner ? inner.onPrev() : false),
        describe: () => inner?.describe?.() || `${title}: ${num(nodes)} nodes, ${num(edges)} edges.`,
      };
    }

    return { TITLE, W, H, THEME, BANDS, SKINS, sound, em, G, view, labelled, runLayout, codeBlock, feature, showcase };
  };

  // ---------- sound: the runtime synth (M to mute; starts muted) ----------
  const arp = (note, vol = 0.06) => [{ voice: "bell", note, every: 0.09, vol }];
  const sound = window.CracktroDeck.synth({
    muted: true,
    music: {
      intro: [...arp([60, 64, 67, 72]), { voice: "pad", note: [48, 55, 64], dur: 2.4, vol: 0.03 }],
      layouts: arp([62, 65, 69, 74]),
      routing: arp([57, 60, 64, 69]),
      finish: arp([59, 62, 66, 71]),
      showcase: [...arp([57, 61, 64, 69]), { voice: "pad", note: [45, 52, 61], dur: 2.4, vol: 0.025 }],
      finale: [...arp([60, 64, 67, 76], 0.07), { voice: "pad", note: [48, 55, 64, 72], dur: 3, vol: 0.035 }],
    },
  });

  // ---------- band themes ----------
  const RAD = Math.PI / 180;
  const THEME = {
    intro: {
      base: [9, 13, 24], pal: ["#0c2d6b", "#0a2350", "#102a5c", "#0b1f45"], grid: [121, 192, 255, 0.03, 0.08],
      ang: 15 * RAD, cell: 40, accent: ["#79c0ff", "#4493f8", "#cae8ff", "#0d419d"], music: "intro", prog: [0],
    },
    layouts: {
      base: [15, 11, 24], pal: ["#3c1e70", "#2e1660", "#251049", "#341a66"], grid: [210, 168, 255, 0.03, 0.08],
      ang: 30 * RAD, cell: 32, accent: ["#d2a8ff", "#ab7df8", "#ecdcff", "#5a32a3"], music: "layouts", prog: [0, 2, 4, 5],
    },
    routing: {
      base: [17, 14, 8], pal: ["#3d2a00", "#33240a", "#2e2006", "#40300a"], grid: [227, 179, 65, 0.03, 0.075],
      ang: -30 * RAD, cell: 44, accent: ["#e3b341", "#d29922", "#f8e3a1", "#7d4e00"], music: "routing", prog: [0, 3, 5, 7],
    },
    finish: {
      base: [9, 14, 12], pal: ["#0a3d1f", "#0a2e1a", "#06331a", "#0b3a24"], grid: [140, 242, 166, 0.03, 0.075],
      ang: 15 * RAD, cell: 36, accent: ["#5fed83", "#0fbf3e", "#bfffd1", "#08872b"], music: "finish", prog: [0, 2, 4, 7],
    },
    showcase: {
      base: [18, 9, 16], pal: ["#5c1340", "#47102f", "#3d0c2a", "#55143c"], grid: [255, 155, 206, 0.03, 0.08],
      ang: -30 * RAD, cell: 40, accent: ["#ff9bce", "#f778ba", "#ffd3eb", "#99286e"], music: "showcase", prog: [0, 3, 5, 2],
    },
    finale: {
      base: [9, 13, 24], pal: ["#0c2d6b", "#0a2350", "#102a5c", "#0b1f45"], grid: [121, 192, 255, 0.03, 0.08],
      ang: -15 * RAD, cell: 40, accent: ["#79c0ff", "#4493f8", "#cae8ff", "#0d419d"], music: "finale", prog: [0],
    },
  };

  // ---------- bands ----------
  const BANDS = {
    layouts: ["Layouts", "Four engines that place the nodes", "layouts"],
    routing: ["Edge routing", "Six ways to draw the edges around them", "edge-routing"],
    finish: ["Finishing touches", "Labels, overlaps and disconnected pieces", "finishing-touches"],
    showcase: ["Showcase", "Every big graph in this repository, precomputed and drawn with WebGL", "showcase"],
  };

  // ---------- start ----------
  const TYPE = {
    sans: '"Mona Sans", -apple-system, "Segoe UI", sans-serif',
    mono: '"Monaspace Neon", ui-monospace, Menlo, monospace',
    width: 100,
    faces: [
      { family: "Mona Sans", src: 'url("fonts/MonaSansVF.woff2") format("woff2")', weight: "200 900", stretch: "100% 125%", display: "block" },
      { family: "Monaspace Neon", src: 'url("fonts/MonaspaceNeonVF.woff") format("woff")', weight: "200 800", display: "block" },
    ],
  };
  const SKINS = {
    night: { title: "Night", summary: "deep canvas, drifting glows and a grid" },
    projector: {
      title: "Projector",
      summary: "quiet dots and still glows for washed-out rooms",
      dark: { pattern: "dots", glow: 0.5, drift: 0, cell: 36 },
      type: { weight: 500 },
      sound: { wave: "sine", echo: 0.4 },
    },
    blueprint: {
      title: "Blueprint",
      summary: "blue registration crosses, like a layout on graph paper",
      dark: {
        base: [7, 15, 23], pal: ["#0b2133", "#102638", "#0b1c2b", "#142a3b"],
        grid: [121, 192, 255, 0.025, 0.045], pattern: "cross", ang: 0, cell: 44, glow: 0.45, drift: 0.25,
        accent: ["#79c0ff", "#4493f8", "#cae8ff", "#0d419d"],
      },
      tokens: { "--ui-accent": "#79c0ff" },
      sound: { wave: "triangle", echo: 0.5, volume: 0.8 },
    },
    studio: {
      title: "Studio",
      summary: "plain charcoal with no pattern, glow or background music",
      dark: { base: [13, 17, 23], pattern: "none", glow: 0, drift: 0, accent: ["#79c0ff", "#4493f8", "#cae8ff", "#0d419d"] },
      tokens: { "--ui-accent": "#79c0ff" },
      sound: { music: false, echo: 0, volume: 0.7 },
    },
  };
  window.CracktroDeck.create({
    scheme: "auto",
    width: W,
    height: H,
    css,
    kit,
    themes: THEME,
    bands: BANDS,
    last: "finale",
    sound,
    type: TYPE,
    skins: SKINS,
    captions: window.CracktroCaptions,
    voice: window.CracktroVoice,
  });
})();
