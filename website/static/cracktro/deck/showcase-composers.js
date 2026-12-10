// Showcase: Composers, precomputed by website/tools/build-cracktro-showcase.mjs.
window.CracktroDeck.slide({
  id: "showcase-composers",
  build: (kit) =>
    kit.showcase({
      id: "composers",
      n: 5,
      of: 12,
      title: "Composers",
      about: "Composers linked by influence (Wikidata)",
      nodes: 2815,
      edges: 11429,
      algorithm: "mds",
      routing: "straight",
      ms: 1156,
      kb: 310,
      stops: 3,
      notes:
        "Composers: 2,815 nodes and 11,429 edges from website/static/webgl-sleeve/graphs/composers.json. msagl-js laid it out ahead of time (mds, straight edges) in 1.2 s; the deck streams a 310 KB packed layout and draws it with WebGL. Step through the tour: the hubs, the biggest hub and its neighbours, then a path between two hubs.",
    }),
});
