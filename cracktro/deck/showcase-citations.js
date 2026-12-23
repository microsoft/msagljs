// Showcase: Citations, precomputed by website/tools/build-cracktro-showcase.mjs.
window.CracktroDeck.slide({
  id: "showcase-citations",
  build: (kit) =>
    kit.showcase({
      id: "citations",
      n: 4,
      of: 12,
      title: "Citations",
      about: "Papers on SMT solving and the papers they cite (OpenAlex)",
      nodes: 2766,
      edges: 9915,
      algorithm: "layered",
      routing: "sugiyama",
      ms: 125036,
      kb: 460,
      stops: 3,
      notes:
        "Citations: 2,766 nodes and 9,915 edges from website/static/citation-graph/rise_3k.json. msagl-js laid it out ahead of time (layered, Sugiyama splines) in 125.0 s; the deck streams a 460 KB packed layout and draws it with WebGL. Step through the tour: the hubs, the biggest hub and its neighbours, then a path between two hubs.",
    }),
});
