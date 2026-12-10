// Straight lines: the cheapest router, timed against splines on a larger graph.
window.CracktroDeck.slide({
  id: "straight-lines",
  build: ({ feature, G, em }) => {
    const graph = (n, seed) => {
      const g = G.dag(n, Math.round(n * 0.5), seed);
      if (n > 30) g.nodes.forEach(x => Object.assign(x, { label: "", w: 16, h: 16, shape: "circle" }));
      return Object.assign(g, { layout: { type: "mds" }, directed: false });
    };
    const code = (n, mode) => `// graph: ${n} nodes
ers.EdgeRoutingMode = **EdgeRoutingMode.${mode}**
layoutGeomGraph(geom)  // see the ms below`;
    return Object.assign(
      feature({
        cls: "amber",
        kicker: "EDGE ROUTING · STRAIGHT LINES",
        title: ["Sometimes ", em("a line"), " is enough"],
        lede: "Straight-line routing just clips a segment at each node's boundary. It is the fastest router, and with good node placement it is often all you need.",
        intro: "Compare the timings in the status bar. On a large graph, straight lines cost almost nothing next to splines.",
        label: "A network routed with straight lines or splines",
        variants: [
          { label: "Straight · 14 nodes", note: "A small graph: clean, with no visible crossings through nodes.", code: code(14, "StraightLine"), spec: s => Object.assign(graph(14, s), { routing: "straight" }) },
          { label: "Straight · 90 nodes", note: "Ninety nodes: routing still takes almost no time.", code: code(90, "StraightLine"), spec: s => Object.assign(graph(90, s), { routing: "straight" }) },
          { label: "Splines · 90 nodes", note: "The same 90 nodes with splines. Read the extra milliseconds that obstacle avoidance costs.", code: code(90, "Spline"), spec: s => Object.assign(graph(90, s), { routing: "spline" }) },
        ],
      }),
      {
        id: "straight-lines",
        group: "routing",
        notes:
          "What: EdgeRoutingMode.StraightLine on a small and a large graph, then splines on the large graph for a timing comparison.\nWhy: Straight lines are the right default for big, dense networks, where curves add cost but little clarity.\nWhen: Press → twice and compare the milliseconds in the status bar.",
      }
    );
  },
});
