// Layered (Sugiyama): one DAG in all four layer directions.
window.CracktroDeck.slide({
  id: "layered-sugiyama",
  build: ({ feature, G, em }) => {
    const v = (dir, note) => ({
      label: dir,
      note,
      code: `const s = new SugiyamaLayoutSettings()
s.layerDirection = **LayerDirectionEnum.${dir}**
s.LayerSeparation = 40
geom.layoutSettings = s
layoutGeomGraph(geom)`,
      spec: seed => Object.assign(G.dag(15, 7, seed), { layout: { type: "sugiyama", dir }, routing: "sugiyama" }),
    });
    return Object.assign(
      feature({
        cls: "violet",
        kicker: "LAYERED · SUGIYAMA",
        title: ["Every edge points ", em("one way")],
        lede: "The layered layout ranks nodes into layers, orders each layer to reduce crossings, then places nodes and draws smooth splines between layers.",
        intro: "Best for dependency graphs, call graphs, flows and state machines: anything with a direction.",
        label: "A random DAG laid out by the Sugiyama algorithm",
        variants: [
          v("TB", "Top to bottom, the default. Sources at the top, sinks at the bottom."),
          v("LR", "Left to right reads like a pipeline, and wide labels fit better."),
          v("BT", "Bottom to top: the same ranking with the axis flipped."),
          v("RL", "Right to left, for right-to-left reading or mirrored diagrams."),
        ],
      }),
      {
        id: "layered-sugiyama",
        group: "layouts",
        notes:
          "What: SugiyamaLayoutSettings with all four layer directions on the same random DAG.\nWhy: The layered algorithm runs in four phases: rank the nodes, reduce crossings, place nodes, then route Sugiyama splines.\nWhen: Press → to rotate through TB, LR, BT and RL, or click New graph to reseed.",
      }
    );
  },
});
