// Spline routing: the same node positions with straight segments, then obstacle-avoiding splines.
window.CracktroDeck.slide({
  id: "spline-routing",
  build: ({ feature, G, em }) => {
    const graph = seed => Object.assign(G.dag(16, 9, seed), { layout: { type: "mds" } });
    const code = (mode, pad) => `const ers = new EdgeRoutingSettings()
ers.EdgeRoutingMode = **EdgeRoutingMode.${mode}**${pad ? `\n**ers.Padding = ${pad}**  // clearance around nodes` : ""}
s.commonSettings.edgeRoutingSettings = ers
layoutGeomGraph(geom)`;
    return Object.assign(
      feature({
        cls: "amber",
        kicker: "EDGE ROUTING · SPLINES",
        title: ["Curves that ", em("go around"), " nodes"],
        lede: "The spline router builds a visibility graph around node obstacles, finds the shortest path and smooths it into Bézier curves that never cross a node.",
        intro: "The nodes stay where MDS put them. Only the edge router changes, so compare the edges.",
        label: "A network with the same node positions under different edge routers",
        variants: [
          { label: "Straight", note: "Straight segments run straight through any node in their way.", code: code("StraightLine"), spec: s => Object.assign(graph(s), { routing: "straight" }) },
          { label: "Splines", note: "Spline routing bends each edge around obstacles with smooth curves.", code: code("Spline"), spec: s => Object.assign(graph(s), { routing: "spline" }) },
          { label: "Splines + padding", note: "Extra padding keeps the curves further from the nodes.", code: code("Spline", 8), spec: s => Object.assign(graph(s), { routing: "spline", padding: 8 }) },
        ],
      }),
      {
        id: "spline-routing",
        group: "routing",
        notes:
          "What: EdgeRoutingMode.Spline compared with straight lines on identical node positions; MDS is seeded, so it is deterministic.\nWhy: The router computes visibility around the node boundaries and smooths the shortest paths, so no edge passes through a node.\nWhen: Press → to go from straight lines to splines, then splines with extra padding.",
      }
    );
  },
});
