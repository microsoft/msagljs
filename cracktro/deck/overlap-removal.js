// Overlap removal: GTree pushes piled-up nodes apart while keeping their relative positions.
window.CracktroDeck.slide({
  id: "overlap-removal",
  build: ({ feature, G, em }) => {
    const code = sep => `// nodes keep their given centres
${sep ? `**GTreeOverlapRemoval.RemoveOverlaps(nodes, ${sep})**` : "// **no overlap removal**"}
routeEdges(geom, edges)`;
    return Object.assign(
      feature({
        cls: "green",
        kicker: "OVERLAP REMOVAL · GTREE",
        title: ["Untangle the ", em("pile")],
        lede: "When nodes come from a user's drag, a sketch or a naive placement, they overlap. GTree overlap removal pushes them apart along a spanning tree and keeps their relative order.",
        intro: "The same overlap removal runs inside MDS and force layouts. Here it runs alone on nodes dropped on top of each other.",
        label: "Overlapping nodes before and after overlap removal",
        variants: [
          { label: "As dropped", note: "Fourteen nodes piled up: most labels are unreadable.", code: code(0), spec: s => Object.assign(G.pile(14, s), { layout: { type: "fixed" }, routing: "straight" }) },
          { label: "Removed", note: "After GTree: no overlaps, and neighbours stay near each other.", code: code(8), spec: s => Object.assign(G.pile(14, s), { layout: { type: "fixed", removeOverlaps: true, nodeSep: 8 }, routing: "spline" }) },
          { label: "Removed · wide", note: "A larger separation leaves room for the edges.", code: code(36), spec: s => Object.assign(G.pile(14, s), { layout: { type: "fixed", removeOverlaps: true, nodeSep: 36 }, routing: "spline" }) },
        ],
      }),
      {
        id: "overlap-removal",
        group: "finish",
        notes:
          "What: GTreeOverlapRemoval applied to nodes at fixed, overlapping positions, then edges routed with routeEdges.\nWhy: Interactive editors and imported coordinates produce overlaps. GTree removes them with little movement and keeps the arrangement recognisable.\nWhen: Press → to remove the overlaps, then increase the separation.",
      }
    );
  },
});
