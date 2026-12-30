// Rectilinear routing: orthogonal edges with as few bends as possible.
window.CracktroDeck.slide({
  id: "rectilinear",
  build: ({ feature, G, em }) => {
    const code = (layout, extra) => `geom.layoutSettings = new ${layout}()${extra ? `\n${extra}` : ""}
ers.EdgeRoutingMode = **EdgeRoutingMode.Rectilinear**
layoutGeomGraph(geom)`;
    return Object.assign(
      feature({
        cls: "amber",
        kicker: "EDGE ROUTING · RECTILINEAR",
        title: ["Right angles, ", em("fewest bends")],
        lede: "The rectilinear router draws only horizontal and vertical segments. It searches a sparse visibility graph for paths that are short and have few bends, then nudges parallel edges apart.",
        intro: "Rectilinear edges suit circuit, network and architecture diagrams. They work with any layout.",
        label: "A graph with orthogonal edges from the rectilinear router",
        variants: [
          { label: "Layered · LR", note: "Left to right with orthogonal edges, like a block diagram.", code: code("SugiyamaLayoutSettings", "s.layerDirection = LayerDirectionEnum.LR"), spec: s => Object.assign(G.dag(14, 6, s), { layout: { type: "sugiyama", dir: "LR" }, routing: "rect" }) },
          { label: "MDS", note: "Free placement with orthogonal edges: the router still finds low-bend paths.", code: code("MdsLayoutSettings"), spec: s => Object.assign(G.dag(16, 8, s), { layout: { type: "mds" }, routing: "rect" }) },
          { label: "Grid", note: "On a grid, rectilinear edges line up into straight runs.", code: code("FastIncrementalLayoutSettings"), spec: () => Object.assign(G.grid(4, 5), { layout: { type: "force" }, routing: "rect", directed: false }) },
        ],
      }),
      {
        id: "rectilinear",
        group: "routing",
        notes:
          "What: EdgeRoutingMode.Rectilinear on a left-to-right layered layout, an MDS layout and a grid.\nWhy: Orthogonal edges are the convention in engineering diagrams, and msagl searches for paths that are both short and low-bend.\nWhen: Press → to see the same router on three layouts.",
      }
    );
  },
});
