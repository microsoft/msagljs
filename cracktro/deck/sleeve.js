// Sleeve routing: shortest paths through a triangulation of the free space.
window.CracktroDeck.slide({
  id: "sleeve",
  build: ({ feature, G, em }) => {
    const code = layout => `geom.layoutSettings = new ${layout}()
ers.EdgeRoutingMode = **EdgeRoutingMode.Sleeve**
layoutGeomGraph(geom)`;
    return Object.assign(
      feature({
        cls: "amber",
        kicker: "EDGE ROUTING · SLEEVE",
        title: ["A shortest path through a ", em("sleeve")],
        lede: "The sleeve router triangulates the space between nodes, finds the chain of triangles each edge must cross (its sleeve), then fits the shortest smooth curve inside it.",
        intro: "Sleeve routing is fast on large graphs because the triangulation is built once and shared by every edge.",
        label: "A graph routed through a constrained Delaunay triangulation",
        variants: [
          { label: "Layered", note: "On a layered layout, sleeves give smooth curves that hug the nodes.", code: code("SugiyamaLayoutSettings"), spec: s => Object.assign(G.dag(14, 7, s), { layout: { type: "sugiyama" }, routing: "sleeve" }) },
          { label: "MDS", note: "On free placement, each edge slides through the gaps between nodes.", code: code("MdsLayoutSettings"), spec: s => Object.assign(G.dag(18, 9, s), { layout: { type: "mds" }, routing: "sleeve" }) },
          { label: "Force · rings", note: "Rings of rings: edges thread between the clusters.", code: code("FastIncrementalLayoutSettings"), spec: () => Object.assign(G.rings(4, 6), { layout: { type: "force" }, routing: "sleeve", directed: false }) },
        ],
      }),
      {
        id: "sleeve",
        group: "routing",
        notes:
          "What: EdgeRoutingMode.Sleeve. A constrained Delaunay triangulation of the free space gives each edge a channel of triangles, and the route is the shortest curve through that channel.\nWhy: The triangulation is shared across all edges, so the router scales to large graphs.\nWhen: Press → to try sleeves on layered, MDS and force layouts.",
      }
    );
  },
});
