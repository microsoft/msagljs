// Sugiyama splines: the layered layout's own router, compared with the general routers on the same layers.
window.CracktroDeck.slide({
  id: "sugiyama-splines",
  build: ({ feature, G, em }) => {
    const graph = seed => Object.assign(G.dag(14, 8, seed), { layout: { type: "sugiyama" } });
    const code = mode => `const s = new SugiyamaLayoutSettings()
s.commonSettings.edgeRoutingSettings
  .EdgeRoutingMode = **EdgeRoutingMode.${mode}**
layoutGeomGraph(geom)`;
    return Object.assign(
      feature({
        cls: "amber",
        kicker: "EDGE ROUTING · SUGIYAMA SPLINES",
        title: ["Routing that ", em("knows the layers")],
        lede: "The layered layout routes its own edges. Long edges pass through virtual nodes between layers, so the curves flow with the hierarchy.",
        intro: "This mode is available only with the layered layout. The other routers ignore the layers and see just obstacles.",
        label: "A layered DAG with the Sugiyama spline router and alternatives",
        variants: [
          { label: "Sugiyama splines", note: "Curves follow the layer structure and stay vertical between layers.", code: code("SugiyamaSplines"), spec: s => Object.assign(graph(s), { routing: "sugiyama" }) },
          { label: "Spline router", note: "The general spline router on the same layers.", code: code("Spline"), spec: s => Object.assign(graph(s), { routing: "spline" }) },
          { label: "Straight", note: "Straight lines show where the long edges would cut across.", code: code("StraightLine"), spec: s => Object.assign(graph(s), { routing: "straight" }) },
        ],
      }),
      {
        id: "sugiyama-splines",
        group: "routing",
        notes:
          "What: EdgeRoutingMode.SugiyamaSplines, the router built into the layered layout, compared with the general spline router and straight lines.\nWhy: Long edges become chains of virtual nodes during layering, so the router already knows a good path for them.\nWhen: Press → to compare the three on the same layered layout.",
      }
    );
  },
});
