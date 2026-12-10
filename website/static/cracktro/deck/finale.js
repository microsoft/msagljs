// Finale: six routers on the same graph, side by side, plus where to get msagl-js.
window.CracktroDeck.slide({
  id: "finale",
  css: `
    .mj-fin { padding: 80px 110px 130px; grid-template-rows: auto minmax(0, 1fr) auto; gap: 26px; }
    .mj-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); gap: 18px; min-height: 0; }
    .mj-cell { position: relative; display: grid; grid-template-rows: minmax(0, 1fr); min-height: 0; border: 1px solid #30363d; border-radius: 18px; background: #0d1117e8; overflow: hidden; }
    .mj-cell figcaption { position: absolute; left: 16px; top: 10px; color: var(--ac); font: 600 20px/1.2 var(--mono); }
    .mj-cell figcaption span { color: #9198a1; font-weight: 400; }
    .mj-fin figure { margin: 0; }
    .mj-links { display: flex; flex-wrap: wrap; gap: 16px; justify-content: center; }
    .mj-links a { padding: 12px 24px; border: 1px solid #3d444d; border-radius: 999px; background: #0d1117e8; color: #f0f6fc; font: 600 26px/1 var(--mono); text-decoration: none; }
    .mj-links a:hover { border-color: var(--ac); }
    .mj-links a:focus-visible { outline: 3px solid var(--ac); outline-offset: 3px; }
  `,
  build: ({ h, em, head, view, runLayout, labelled }) => {
    // Sparse random layouts leave every edge a clear line of sight, so most routers all return the same straight
    // segments. Here sources and sinks sit on either side of a column of obstacles: straight lines cut through it,
    // splines and sleeves must thread the gaps, and the parallel crossings give bundling something to merge.
    const graph = () => {
      const col = (x, words, extra) => words.map((label, i) => Object.assign({ id: label, label, x, y: i * 100 }, extra));
      const nodes = [
        ...col(0, ["parse", "lex", "graph", "node"]),
        ...col(320, ["layer", "order", "route", "curve"], { w: 84, h: 44 }),
        ...col(640, ["label", "pack", "box", "draw"]),
      ];
      const edges = [
        ["parse", "label"], ["lex", "pack"], ["graph", "box"], ["node", "draw"],
        ["parse", "draw"], ["node", "label"], ["lex", "box"], ["graph", "pack"], ["parse", "pack"], ["node", "box"],
        ["parse", "layer"], ["layer", "order"], ["order", "route"], ["route", "curve"], ["curve", "draw"],
      ].map(([s, t]) => ({ s, t }));
      return { nodes, edges };
    };
    const fixed = { layout: { type: "fixed" } };
    const cells = [
      ["Sugiyama splines", { layout: { type: "sugiyama", dir: "LR" }, routing: "sugiyama" }],
      ["Splines", Object.assign({ routing: "spline" }, fixed)],
      ["Straight", Object.assign({ routing: "straight" }, fixed)],
      ["Rectilinear", Object.assign({ routing: "rect" }, fixed)],
      ["Bundled", Object.assign({ routing: "bundle" }, fixed)],
      ["Sleeve", Object.assign({ routing: "sleeve" }, fixed)],
    ].map(([name, opts]) => {
      const v = view({ width: 560, height: 330, pad: 26, maxScale: 1.2, font: 13, label: `The same graph routed with ${name}` });
      const time = h("span", {}, "");
      return { name, opts, v, time, el: h("figure", { class: "mj-cell" }, v.svg, h("figcaption", {}, name + " ", time)) };
    });
    let busy = 0;
    let done = false;
    function run() {
      if (done) return;
      done = true;
      for (const c of cells) {
        const spec = Object.assign(graph(), c.opts);
        busy++;
        runLayout(spec)
          .then(r => {
            c.v.draw(labelled(spec, r), { animate: !window.CracktroDeck.reducedMotion() });
            c.time.textContent = `· ${r.ms} ms`;
          })
          .catch(e => c.v.fail(e.message))
          .finally(() => busy--);
      }
    }
    const link = (href, text) => h("a", { href, target: "_blank", rel: "noopener noreferrer" }, text);
    return {
      id: "finale",
      group: "finale",
      notes:
        "What: The same twelve-node graph under all six edge routers (the five non-layered ones share fixed node positions), side by side, each computed live. Then where to get msagl-js.\nWhy: Choosing a router is a trade-off between clarity, style and speed, and seeing them together makes the choice concrete.\nWhen: Close the talk here. Open the repository or install @msagl/core from npm.",
      el: h(
        "section",
        { class: "slide mj mj-fin blue" },
        head("ONE GRAPH · SIX ROUTERS", ["Pick your ", em("lines")], "npm install @msagl/core, then try your own graph. Everything in this deck ran live in your browser."),
        h("div", { class: "mj-grid" }, ...cells.map(c => c.el)),
        h(
          "nav",
          { class: "mj-links", "aria-label": "msagl-js links" },
          link("https://github.com/microsoft/msagljs", "github.com/microsoft/msagljs"),
          link("https://www.npmjs.com/package/@msagl/core", "npm @msagl/core"),
          link("https://microsoft.github.io/msagljs/", "docs & examples")
        )
      ),
      enter: run,
      remaining: () => (busy ? 200 : 0),
    };
  },
});
