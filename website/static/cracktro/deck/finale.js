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
    // Sparse random layouts leave every edge a clear line of sight, so most routers return the same straight
    // segments. Here two tall obstacles sit right on the direct lines and leave an S-shaped corridor between them:
    // straight lines cut through them, splines weave between them, bundling merges the parallel edges into thick
    // trunks and sleeves pull taut, kinked polylines over the corners. Eight edges keep each panel readable at
    // thumbnail size. The layered panel gets normal-size obstacle nodes, since it places nodes itself.
    const graph = obstacles => {
      const col = (x, words) => words.map((label, i) => ({ id: label, label, x, y: (i - 1) * 60 }));
      const wall = (label, x, y) => Object.assign({ id: label, label, x, y }, obstacles && { w: 120, h: 220 });
      const nodes = [...col(0, ["parse", "lex", "graph"]), ...col(800, ["label", "pack", "draw"]), wall("layer", 260, -50), wall("route", 540, 50)];
      const edges = [
        ["parse", "label"], ["lex", "pack"], ["graph", "draw"], ["parse", "draw"],
        ["graph", "label"], ["lex", "label"], ["lex", "draw"], ["parse", "pack"],
      ].map(([s, t]) => ({ s, t }));
      return { nodes, edges };
    };
    const fixed = { layout: { type: "fixed" }, obstacles: true };
    const cells = [
      ["Sugiyama splines", { layout: { type: "sugiyama", dir: "LR" }, routing: "sugiyama", obstacles: false }],
      ["Splines", Object.assign({ routing: "spline" }, fixed)],
      ["Straight", Object.assign({ routing: "straight" }, fixed)],
      ["Rectilinear", Object.assign({ routing: "rect" }, fixed)],
      ["Bundled", Object.assign({ routing: "bundle", bundleSep: 3 }, fixed)],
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
        const spec = Object.assign(graph(c.opts.obstacles), c.opts);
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
        "What: The same eight-node graph under all six edge routers, side by side, each computed live. The five non-layered panels share fixed node positions, with two tall obstacles in the way. Then where to get msagl-js.\nWhy: Choosing a router is a trade-off between clarity, style and speed, and seeing them together makes the choice concrete.\nWhen: Close the talk here. Open the repository or install @msagl/core from npm.",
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
