// Clusters: the same package graph flat, grouped, and with a nested group.
window.CracktroDeck.slide({
  id: "clusters",
  build: ({ feature, G, em }) => {
    const PKG = ["drawing", "parser", "renderer-common", "renderer-svg", "renderer-webgl"];
    const CORE = ["core", "layered", "mds", "incremental", "math", "geometry", "structs", "packing", "labels"];
    const ROUTE = ["routing", "rectilinear", "bundling", "sleeve"];
    const spec = mode => {
      const g = G.modules();
      if (mode === "flat") return Object.assign(g, { layout: { type: "sugiyama" }, routing: "spline" });
      const clusters = [
        { id: "c-packages", label: "packages" },
        { id: "c-core", label: "@msagl/core" },
      ];
      if (mode === "nested") clusters.push({ id: "c-routing", label: "routing", parent: "c-core" });
      const parentOf = id =>
        PKG.includes(id) ? "c-packages" : ROUTE.includes(id) ? (mode === "nested" ? "c-routing" : "c-core") : CORE.includes(id) ? "c-core" : undefined;
      g.nodes.forEach(n => (n.parent = parentOf(n.id)));
      return Object.assign(g, { clusters, layout: { type: "sugiyama" }, routing: "spline" });
    };
    return Object.assign(
      feature({
        cls: "violet",
        kicker: "CLUSTERS · SUBGRAPHS",
        title: ["A ", em("Graph"), " is also a Node"],
        lede: "In msagl-js a Graph extends Node, so any node can be a whole subgraph. Clusters are laid out as boxes, and edges are routed around and into them.",
        intro: "Grouping changes the layout: members of a cluster stay together and the cluster's box gets a label.",
        label: "This repository's package graph with optional clusters",
        shuffle: false,
        variants: [
          { label: "Flat", note: "No clusters: the layered layout places nodes freely.", code: `const root = new Graph()\nroot.addNode(new Node('core'))\n// **no subgraphs**`, spec: () => spec("flat") },
          { label: "Clusters", note: "Two subgraphs, the packages and @msagl/core, each drawn as a labelled box.", code: `const core = new Graph('@msagl/core')\n**root.addNode(core)**  // a Graph is a Node\ncore.addNode(new Node('layered'))\nnew GeomGraph(core).labelSize = new Size(120, 22)`, spec: () => spec("clusters") },
          { label: "Nested", note: "Routing nests inside core. Clusters can contain clusters to any depth.", code: `const routing = new Graph('routing')\n**core.addNode(routing)**  // nested subgraph\nrouting.addNode(new Node('sleeve'))\nnew GeomGraph(routing)`, spec: () => spec("nested") },
        ],
      }),
      {
        id: "clusters",
        group: "layouts",
        notes:
          "What: Clusters. A Graph is a Node, so subgraphs nest. The demo shows this repository's packages flat, in two clusters, and with routing nested inside core.\nWhy: Real diagrams have modules, namespaces and teams. Clusters keep each group together and label it.\nWhen: Press → to add clusters, then a nested cluster.",
      }
    );
  },
});
