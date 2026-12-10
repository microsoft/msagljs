// Showcase: Game of Thrones, precomputed by website/tools/build-cracktro-showcase.mjs.
window.CracktroDeck.slide({
  id: "showcase-got",
  build: (kit) =>
    kit.showcase({
      id: "got",
      n: 1,
      of: 12,
      title: "Game of Thrones",
      about: "Characters who appear together, from the books",
      nodes: 406,
      edges: 2637,
      algorithm: "mds",
      routing: "bundled",
      ms: 35877,
      kb: 185,
      stops: 3,
      notes:
        "Game of Thrones: 406 nodes and 2,637 edges from website/static/webgl-sleeve/graphs/gameofthrones.json. msagl-js laid it out ahead of time (mds, bundled edges) in 35.9 s; the deck streams a 185 KB packed layout and draws it with WebGL. Step through the tour: the hubs, the biggest hub and its neighbours, then a path between two hubs.",
    }),
});
