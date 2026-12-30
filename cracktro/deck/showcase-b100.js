// Showcase: b100.gv, precomputed by website/tools/build-cracktro-showcase.mjs.
window.CracktroDeck.slide({
  id: "showcase-b100",
  build: (kit) =>
    kit.showcase({
      id: "b100",
      n: 2,
      of: 12,
      title: "b100.gv",
      about: "A C++ include graph from the Graphviz test suite",
      nodes: 1463,
      edges: 5806,
      algorithm: "layered",
      routing: "sugiyama",
      ms: 85701,
      kb: 181,
      stops: 3,
      notes:
        "b100.gv: 1,463 nodes and 5,806 edges from modules/core/test/data/graphvis/b100.gv. msagl-js laid it out ahead of time (layered, Sugiyama splines) in 85.7 s; the deck streams a 181 KB packed layout and draws it with WebGL. Step through the tour: the hubs, the biggest hub and its neighbours, then a path between two hubs.",
    }),
});
