// Showcase: ca-HepTh, precomputed by website/tools/build-cracktro-showcase.mjs.
window.CracktroDeck.slide({
  id: "showcase-hepth",
  build: (kit) =>
    kit.showcase({
      id: "hepth",
      n: 8,
      of: 12,
      title: "ca-HepTh",
      about: "High-energy physics theory co-authorship (SNAP)",
      nodes: 9875,
      edges: 25973,
      algorithm: "mds",
      routing: "straight",
      ms: 5023,
      kb: 630,
      stops: 3,
      notes:
        "ca-HepTh: 9,875 nodes and 25,973 edges from website/static/webgl-sleeve/graphs/ca-HepTh.txt.gz. msagl-js laid it out ahead of time (mds, straight edges) in 5.0 s; the deck streams a 630 KB packed layout and draws it with WebGL. Step through the tour: the hubs, the biggest hub and its neighbours, then a path between two hubs.",
    }),
});
