// Showcase: delaunay_n15, precomputed by website/tools/build-cracktro-showcase.mjs.
window.CracktroDeck.slide({
  id: "showcase-delaunay",
  build: (kit) =>
    kit.showcase({
      id: "delaunay",
      n: 12,
      of: 12,
      title: "delaunay_n15",
      about: "A Delaunay triangulation of 32,768 random points (SuiteSparse)",
      nodes: 32768,
      edges: 98274,
      algorithm: "mds",
      routing: "straight",
      ms: 26469,
      kb: 2287,
      stops: 3,
      notes:
        "delaunay_n15: 32,768 nodes and 98,274 edges from website/static/webgl-sleeve/graphs/delaunay_n15.mtx.gz. msagl-js laid it out ahead of time (mds, straight edges) in 26.5 s; the deck streams a 2,287 KB packed layout and draws it with WebGL. Step through the tour: the hubs, the biggest hub and its neighbours, then a path between two hubs.",
    }),
});
