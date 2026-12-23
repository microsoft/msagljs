// Showcase: ca-HepPh, precomputed by website/tools/build-cracktro-showcase.mjs.
window.CracktroDeck.slide({
  id: "showcase-hepph",
  build: (kit) =>
    kit.showcase({
      id: "hepph",
      n: 9,
      of: 12,
      title: "ca-HepPh",
      about: "High-energy physics phenomenology co-authorship (SNAP)",
      nodes: 12006,
      edges: 118489,
      algorithm: "mds",
      routing: "straight",
      ms: 9687,
      kb: 2210,
      stops: 3,
      notes:
        "ca-HepPh: 12,006 nodes and 118,489 edges from website/static/webgl-sleeve/graphs/ca-HepPh.txt.gz. msagl-js laid it out ahead of time (mds, straight edges) in 9.7 s; the deck streams a 2,210 KB packed layout and draws it with WebGL. Step through the tour: the hubs, the biggest hub and its neighbours, then a path between two hubs.",
    }),
});
