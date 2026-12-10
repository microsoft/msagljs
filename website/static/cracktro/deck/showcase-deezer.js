// Showcase: Deezer Europe, precomputed by website/tools/build-cracktro-showcase.mjs.
window.CracktroDeck.slide({
  id: "showcase-deezer",
  build: (kit) =>
    kit.showcase({
      id: "deezer",
      n: 11,
      of: 12,
      title: "Deezer Europe",
      about: "Mutual follows between Deezer users (SNAP)",
      nodes: 28281,
      edges: 92752,
      algorithm: "mds",
      routing: "straight",
      ms: 26550,
      kb: 2263,
      stops: 3,
      notes:
        "Deezer Europe: 28,281 nodes and 92,752 edges from website/static/webgl-sleeve/graphs/deezer_europe_edges.csv.gz. msagl-js laid it out ahead of time (mds, straight edges) in 26.6 s; the deck streams a 2,263 KB packed layout and draws it with WebGL. Step through the tour: the hubs, the biggest hub and its neighbours, then a path between two hubs.",
    }),
});
