// Edge bundling: edges that travel together share a channel.
window.CracktroDeck.slide({
  id: "bundling",
  build: ({ feature, G, em }) => {
    const graph = seed => Object.assign(G.dag(22, 18, seed), { layout: { type: "mds" }, directed: false });
    const code = (mode, sep) => `ers.EdgeRoutingMode = **EdgeRoutingMode.${mode}**${sep ? `\nconst b = new BundlingSettings()\n**b.edgeSeparation = ${sep}**\ners.bundlingSettings = b` : ""}
layoutGeomGraph(geom)`;
    return Object.assign(
      feature({
        cls: "amber",
        kicker: "EDGE ROUTING · BUNDLING",
        title: ["Edges that travel ", em("together")],
        lede: "Bundling routes edges along shared channels, the way cables run in a tray. Dense graphs lose their hairball and show the main flows.",
        intro: "Bundling is a spline router with an extra step: it merges paths that run close together, then separates them by a small gap.",
        label: "A dense network with and without edge bundling",
        variants: [
          { label: "Splines", note: "Plain splines: each edge takes its own path.", code: code("Spline"), spec: s => Object.assign(graph(s), { routing: "spline" }) },
          { label: "Bundled", note: "Bundled: nearby edges merge into shared channels.", code: code("SplineBundling"), spec: s => Object.assign(graph(s), { routing: "bundle" }) },
          { label: "Bundled · wide", note: "A wider separation inside each bundle makes the individual edges readable.", code: code("SplineBundling", 4), spec: s => Object.assign(graph(s), { routing: "bundle", bundleSep: 4 }) },
        ],
      }),
      {
        id: "bundling",
        group: "routing",
        notes:
          "What: EdgeRoutingMode.SplineBundling compared with plain splines on a dense network, then with a wider separation inside each bundle.\nWhy: Bundling reduces clutter by merging nearby paths into shared channels while keeping every edge separate.\nWhen: Press → to bundle the edges, then widen the bundles.",
      }
    );
  },
});
