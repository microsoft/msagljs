// Showcase: b103.gv, precomputed by website/tools/build-cracktro-showcase.mjs.
window.CracktroDeck.slide({
  id: "showcase-b103",
  build: (kit) =>
    kit.showcase({
      id: "b103",
      n: 3,
      of: 12,
      title: "b103.gv",
      about: "Another include graph from the Graphviz test suite",
      nodes: 944,
      edges: 2438,
      algorithm: "layered",
      routing: "sugiyama",
      ms: 11141,
      kb: 88,
      stops: 3,
      notes:
        "b103.gv: 944 nodes and 2,438 edges from modules/core/test/data/graphvis/b103.gv. msagl-js laid it out ahead of time (layered, Sugiyama splines) in 11.1 s; the deck streams a 88 KB packed layout and draws it with WebGL. Step through the tour: the hubs, the biggest hub and its neighbours, then a path between two hubs.",
    }),
});
