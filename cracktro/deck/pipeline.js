// Pipeline: Graph → GeomGraph → layoutGeomGraph, next to its live result on this repository's package graph.
window.CracktroDeck.slide({
  id: "pipeline",
  build: ({ feature, G, em }) => {
    const code = algo => `const graph = new Graph()
for (const [a, b] of deps) new Edge(node(a), node(b))
const geom = new GeomGraph(graph)  // + GeomNode, GeomEdge
geom.layoutSettings = **${algo}**
layoutGeomGraph(geom)  // positions + curves
for (const n of geom.shallowNodes) draw(n.center)`;
    return Object.assign(
      feature({
        cls: "blue",
        kicker: "THE PIPELINE",
        title: ["Structure in, ", em("geometry"), " out"],
        lede: "A Graph holds nodes and edges. A GeomGraph adds sizes. One call to layoutGeomGraph computes positions and edge curves.",
        intro: "The graph on the left is this repository's own packages. Pick a layout setting and msagl-js lays the graph out again in a Web Worker.",
        label: "This repository's package graph",
        shuffle: false,
        variants: [
          { label: "Sugiyama", code: code("new SugiyamaLayoutSettings()"), note: "Layered: dependencies flow downwards, one layer per depth.", spec: () => Object.assign(G.modules(), { layout: { type: "sugiyama" }, routing: "sugiyama" }) },
          { label: "MDS", code: code("new MdsLayoutSettings()"), note: "Pivot MDS: distances on screen follow distances in the graph.", spec: () => Object.assign(G.modules(), { layout: { type: "mds" }, routing: "spline" }) },
          { label: "Force", code: code("new FastIncrementalLayoutSettings()"), note: "Force-directed, with constraints that keep nodes apart.", spec: () => Object.assign(G.modules(), { layout: { type: "force" }, routing: "spline" }) },
        ],
      }),
      {
        id: "pipeline",
        group: "intro",
        notes:
          "What: The whole API in four lines. Build a Graph, wrap it in a GeomGraph with node sizes, choose layout settings, then call layoutGeomGraph.\nWhy: Structure and geometry are kept separate, so one graph can be laid out many ways. The demo is this repository's own package graph.\nWhen: Press → to switch between Sugiyama, MDS and force on the same graph.",
      }
    );
  },
});
