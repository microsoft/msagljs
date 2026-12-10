// Showcase: ca-GrQc, precomputed by website/tools/build-cracktro-showcase.mjs.
window.CracktroDeck.slide({
  id: "showcase-grqc",
  build: (kit) =>
    kit.showcase({
      id: "grqc",
      n: 7,
      of: 12,
      title: "ca-GrQc",
      about: "General relativity co-authorship (SNAP)",
      nodes: 5241,
      edges: 14484,
      algorithm: "mds",
      routing: "straight",
      ms: 1434,
      kb: 332,
      stops: 3,
      notes:
        "ca-GrQc: 5,241 nodes and 14,484 edges from website/static/webgl-sleeve/graphs/ca-GrQc.txt.gz. msagl-js laid it out ahead of time (mds, straight edges) in 1.4 s; the deck streams a 332 KB packed layout and draws it with WebGL. Step through the tour: the hubs, the biggest hub and its neighbours, then a path between two hubs.",
    }),
});
