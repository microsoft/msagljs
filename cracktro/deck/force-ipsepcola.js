// Force-directed (FastIncrementalLayout / IPSep-CoLa): structure emerges from springs and repulsion.
window.CracktroDeck.slide({
  id: "force-ipsepcola",
  build: ({ feature, G, em }) => {
    const code = shape => `// graph: **${shape}**
const s = new FastIncrementalLayoutSettings()
s.MaxIterations = 100
geom.layoutSettings = s
layoutGeomGraph(geom)`;
    return Object.assign(
      feature({
        cls: "violet",
        kicker: "FORCE-DIRECTED · IPSEP-COLA",
        title: ["Let the ", em("springs"), " find the shape"],
        lede: "Edges pull like springs and nodes push each other apart. Separation constraints keep nodes from overlapping while the layout settles.",
        intro: "Force layouts reveal symmetry: a grid comes out square, a tree fans out, and rings separate from each other.",
        label: "A structured graph laid out by the force-directed IPSep-CoLa layout",
        shuffle: false,
        variants: [
          { label: "Grid", code: code("6 × 5 grid"), note: "A grid has no hierarchy, but the forces recover its rows and columns.", spec: () => Object.assign(G.grid(5, 6), { layout: { type: "force" }, routing: "spline", directed: false }) },
          { label: "Tree", code: code("tree, fan-out 3"), note: "A tree fans out radially from its centre.", spec: () => Object.assign(G.tree(26, 3), { layout: { type: "force" }, routing: "spline", directed: false }) },
          { label: "Ring of rings", code: code("5 rings of 6"), note: "Five rings linked at one node each come apart like a flower.", spec: () => Object.assign(G.rings(5, 6), { layout: { type: "force" }, routing: "spline", directed: false }) },
        ],
      }),
      {
        id: "force-ipsepcola",
        group: "layouts",
        notes:
          "What: FastIncrementalLayoutSettings, msagl's force-directed layout with IPSep-CoLa separation constraints, on a grid, a tree and a ring of rings.\nWhy: Force layouts expose a graph's symmetry, and they support incremental re-layout when the graph changes.\nWhen: Press → to switch between the three shapes.",
      }
    );
  },
});
