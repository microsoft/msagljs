// Title: msagl-js lays out this repository's own package graph behind the title, changing algorithm every few seconds.
window.CracktroDeck.slide({
  id: "title",
  build: ({ h, letters, resetIndex, TITLE, view, G, runLayout, labelled }) => {
    resetIndex();
    const v = view({ width: 1920, height: 1080, pad: 90, maxScale: 2.4, font: 16, label: "This repository's package graph, laid out live by msagl-js" });
    const modes = [
      { layout: { type: "sugiyama", dir: "LR" }, routing: "sugiyama" },
      { layout: { type: "mds" }, routing: "spline", directed: false },
      { layout: { type: "force" }, routing: "bundle", directed: false },
      { layout: { type: "sugiyama", dir: "TB" }, routing: "rect" },
    ];
    let k = 0;
    let last = 0;
    let busy = 0;
    let active = false;
    const reduced = () => window.CracktroDeck.reducedMotion();
    function go() {
      const spec = Object.assign(G.modules(), modes[k % modes.length]);
      busy++;
      runLayout(spec)
        .then(r => active && v.draw(labelled(spec, r), { animate: !reduced() }))
        .catch(() => {})
        .finally(() => busy--);
    }
    return {
      id: "title",
      group: "intro",
      notes:
        "What: MSAGL-JS, Microsoft's Automatic Graph Layout in TypeScript, presented with live demos. Every drawing in this deck is computed now, in your browser, by this repository's @msagl/core.\nWhy: The background graph is this repository's own packages. Watch it switch between layered, MDS, force and rectilinear layouts.\nWhen: Open the talk here. Press → to start the tour.",
      el: h(
        "section",
        { class: "slide mj mj-title home" },
        h("div", { class: "mj-bg", "aria-hidden": "true" }, v.svg),
        h("div", { class: "kicker" }, "MICROSOFT AUTOMATIC GRAPH LAYOUT"),
        h("h1", {}, letters(TITLE, "l-grad")),
        h("p", {}, "Layered, MDS and force layouts, six edge routers, clusters, labels and packing. Every drawing in this deck is computed live."),
        h("p", { class: "mj-cue" }, "Press → to begin · G for the map")
      ),
      enter() {
        active = true;
        k = 0;
        last = performance.now();
        go();
      },
      leave() {
        active = false;
      },
      tick() {
        if (!active || busy || reduced()) return;
        const now = performance.now();
        if (now - last > 4500) {
          last = now;
          k++;
          go();
        }
      },
      remaining: () => (active && busy ? 200 : 0),
    };
  },
});
