// Packing: disconnected components are laid out separately, then packed into one picture.
window.CracktroDeck.slide({
  id: "packing",
  build: ({ feature, G, em }) => {
    const graph = (seed, packing) => Object.assign(G.pieces(seed), { layout: { type: "sugiyama" }, routing: "sugiyama", packing });
    return Object.assign(
      feature({
        cls: "green",
        kicker: "COMPONENT PACKING",
        title: ["Many pieces, ", em("one picture")],
        lede: "msagl-js lays out each connected component separately, then packs the bounding boxes together. Optimal packing searches for the tightest fit at a chosen aspect ratio.",
        intro: "Twelve disconnected pieces of different sizes. Only the packing changes between steps.",
        label: "Twelve disconnected components packed in different ways",
        variants: [
          { label: "One row", note: "Side by side in one row: a very wide strip.", code: `// naive: one row, left to right\nfor (const r of boxes) **r.left = x**, x += r.width`, spec: s => graph(s, { method: "row" }) },
          { label: "Optimal 1.5", note: "Optimal packing at aspect ratio 1.5, which fits a slide.", code: `const p = new OptimalRectanglePacking(boxes, **1.5**)\np.run()`, spec: s => graph(s, { method: "optimal", aspect: 1.5 }) },
          { label: "Optimal 0.6", note: "Aspect ratio 0.6 produces a tall column, for a sidebar or a phone screen.", code: `const p = new OptimalRectanglePacking(boxes, **0.6**)\np.run()`, spec: s => graph(s, { method: "optimal", aspect: 0.6 }) },
          { label: "Greedy", note: "Greedy packing: one fast pass, nearly as tight.", code: `const p = new **GreedyRectanglePacking**(boxes, width)\np.run()`, spec: s => graph(s, { method: "greedy", aspect: 1.5 }) },
        ],
      }),
      {
        id: "packing",
        group: "finish",
        notes:
          "What: Packing of disconnected components with OptimalRectanglePacking at two aspect ratios and with GreedyRectanglePacking, compared against a single row.\nWhy: Real graphs often have many components. Packing keeps them compact and fits them to the screen's shape.\nWhen: Press → to step from a row to optimal packing, a tall aspect ratio, and greedy packing.",
      }
    );
  },
});
