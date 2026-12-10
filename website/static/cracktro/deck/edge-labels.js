// Edge labels: labels are obstacles that the layout makes room for.
window.CracktroDeck.slide({
  id: "edge-labels",
  build: ({ feature, G, em }) => {
    const VERBS = ["calls", "reads", "owns", "emits", "uses", "maps", "sends", "builds", "wraps", "logs", "loads", "feeds", "joins", "tests", "runs"];
    const graph = (seed, labels) => {
      const g = G.dag(10, 4, seed);
      if (labels) g.edges.forEach((e, i) => (e.label = VERBS[(i + seed) % VERBS.length]));
      return g;
    };
    return Object.assign(
      feature({
        cls: "green",
        kicker: "EDGE LABELS",
        title: ["Room for ", em("every word")],
        lede: "An edge label has a size like a node. The layered layout gives it a slot between the layers, and the router places it next to its curve.",
        intro: "Labels are part of the layout, not stickers added afterwards, so they do not land on nodes or on each other.",
        label: "A labelled graph laid out with room for edge labels",
        variants: [
          { label: "No labels", note: "The graph without labels, for comparison.", code: `new Edge(a, b)\n// **no label**\nlayoutGeomGraph(geom)`, spec: s => Object.assign(graph(s, false), { layout: { type: "sugiyama" }, routing: "sugiyama" }) },
          { label: "Layered + labels", note: "Layers spread apart to fit each label beside its edge.", code: `const e = new Edge(a, b)\n**e.label = new Label(e)**\nnew GeomLabel(e.label, new Size(60, 20))\nlayoutGeomGraph(geom)`, spec: s => Object.assign(graph(s, true), { layout: { type: "sugiyama" }, routing: "sugiyama" }) },
          { label: "LR + labels", note: "Left to right: the labels sit along the horizontal edges.", code: `s.layerDirection = **LayerDirectionEnum.LR**\nnew GeomLabel(e.label, new Size(60, 20))\nlayoutGeomGraph(geom)`, spec: s => Object.assign(graph(s, true), { layout: { type: "sugiyama", dir: "LR" }, routing: "sugiyama" }) },
        ],
      }),
      {
        id: "edge-labels",
        group: "finish",
        notes:
          "What: Edge labels. A Label with a GeomLabel size is laid out with the graph, and the layered layout reserves space for it.\nWhy: Labels placed after layout collide with nodes. Placed during layout, they get their own space.\nWhen: Press → to add labels, then switch to left to right.",
      }
    );
  },
});
