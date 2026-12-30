// Showcase: Facebook circles, precomputed by website/tools/build-cracktro-showcase.mjs.
window.CracktroDeck.slide({
  id: "showcase-facebook",
  build: (kit) =>
    kit.showcase({
      id: "facebook",
      n: 6,
      of: 12,
      title: "Facebook circles",
      about: "Ego networks of ten Facebook users (SNAP)",
      nodes: 4039,
      edges: 88234,
      algorithm: "mds",
      routing: "straight",
      ms: 3765,
      kb: 1504,
      stops: 3,
      notes:
        "Facebook circles: 4,039 nodes and 88,234 edges from website/static/webgl-sleeve/graphs/facebook_combined.txt.gz. msagl-js laid it out ahead of time (mds, straight edges) in 3.8 s; the deck streams a 1,504 KB packed layout and draws it with WebGL. Step through the tour: the hubs, the biggest hub and its neighbours, then a path between two hubs.",
    }),
});
