// Pivot MDS: the same algorithm on 20, 60 and 150 nodes, timed live.
window.CracktroDeck.slide({
  id: "pivot-mds",
  build: ({ feature, G, em }) => {
    const v = (n, note) => ({
      label: `${n} nodes`,
      note,
      code: `// graph: **${n} nodes**, ${Math.round(n * 1.4) - 1} edges
const s = new MdsLayoutSettings()
s.PivotNumber = 50
s.removeOverlaps = true
geom.layoutSettings = s
layoutGeomGraph(geom)`,
      spec: seed => {
        const g = G.dag(n, Math.round(n * 0.4), seed);
        if (n > 60) g.nodes.forEach(x => Object.assign(x, { label: "", w: 18, h: 18, shape: "circle" }));
        return Object.assign(g, { layout: { type: "mds", removeOverlaps: true }, routing: "straight", directed: false });
      },
    });
    return Object.assign(
      feature({
        cls: "violet",
        kicker: "PIVOT MDS",
        title: ["Distance on screen = ", em("distance in the graph")],
        lede: "Multidimensional scaling places nodes so that their distances on screen match their shortest-path distances in the graph. Pivots keep it fast.",
        intro: "Use MDS for undirected networks with no natural direction. Watch the timing in the status bar as the graph grows.",
        label: "A random network laid out by Pivot MDS",
        variants: [
          v(20, "Twenty nodes lay out in a few milliseconds."),
          v(60, "Sixty nodes: still interactive, because only the pivots need a full shortest-path search."),
          v(150, "150 nodes as dots. Pivot MDS stays near-linear in the number of nodes."),
        ],
      }),
      {
        id: "pivot-mds",
        group: "layouts",
        notes:
          "What: MdsLayoutSettings (Pivot MDS) on graphs of 20, 60 and 150 nodes. Each run is timed in the Web Worker.\nWhy: Classical MDS is quadratic. Pivot MDS computes distances only from a few pivots, so large graphs stay fast.\nWhen: Press → to grow the graph and read the milliseconds in the status bar.",
      }
    );
  },
});
