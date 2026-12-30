// Showcase: ca-CondMat, precomputed by website/tools/build-cracktro-showcase.mjs.
window.CracktroDeck.slide({
  id: "showcase-condmat",
  build: (kit) =>
    kit.showcase({
      id: "condmat",
      n: 10,
      of: 12,
      title: "ca-CondMat",
      about: "Condensed matter physics co-authorship (SNAP)",
      nodes: 23133,
      edges: 93439,
      algorithm: "mds",
      routing: "straight",
      ms: 18729,
      kb: 2107,
      stops: 3,
      notes:
        "ca-CondMat: 23,133 nodes and 93,439 edges from website/static/webgl-sleeve/graphs/ca-CondMat.txt.gz. msagl-js laid it out ahead of time (mds, straight edges) in 18.7 s; the deck streams a 2,107 KB packed layout and draws it with WebGL. Step through the tour: the hubs, the biggest hub and its neighbours, then a path between two hubs.",
    }),
});
