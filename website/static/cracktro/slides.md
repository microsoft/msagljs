# Cracktro slide list

Talk track for the MSAGL-JS deck. Keep in sync with deck.js and deck/*.js; run
`node .agents/skills/cracktro/scaffold.mjs --reading` after editing.

### MSAGL-JS {#title}

#### Summary

MSAGL-JS, Microsoft's Automatic Graph Layout in TypeScript, presented with live demos. Every drawing in this deck is computed now, in your browser, by this repository's @msagl/core.

#### Keywords

msagl-js, graph layout, introduction

#### Captions

- MSAGL-JS, Microsoft's Automatic Graph Layout in TypeScript, presented with live demos.
- Every drawing in this deck is computed now, in your browser, by this repository's @msagl/core.
- The background graph is this repository's own packages.
- Watch it switch between layered, MDS, force and rectilinear layouts.

### Structure in, geometry out {#pipeline}

#### Summary

The whole API in four lines. Build a Graph, wrap it in a GeomGraph with node sizes, choose layout settings, then call layoutGeomGraph.

#### Keywords

api, Graph, GeomGraph, layoutGeomGraph

#### Captions

- The whole API in four lines.
- Build a Graph, wrap it in a GeomGraph with node sizes, choose layout settings, then call layoutGeomGraph.
- Structure and geometry are kept separate, so one graph can be laid out many ways.
- The demo is this repository's own package graph.

### Layouts {#layouts}

#### Summary

Band header (Layouts): Four engines that place the nodes.

#### Keywords

layouts, layout algorithms, band

#### Captions

- Layouts.
- Four engines that place the nodes.

### Every edge points one way {#layered-sugiyama}

#### Summary

SugiyamaLayoutSettings with all four layer directions on the same random DAG.

#### Keywords

sugiyama, layered layout, DAG

#### Captions

- SugiyamaLayoutSettings with all four layer directions on the same random DAG.
- The layered algorithm runs in four phases: rank the nodes, reduce crossings, place nodes, then route Sugiyama splines.

### Distance on screen = distance in the graph {#pivot-mds}

#### Summary

MdsLayoutSettings (Pivot MDS) on graphs of 20, 60 and 150 nodes. Each run is timed in the Web Worker.

#### Keywords

MDS, pivot MDS, distance

#### Captions

- MdsLayoutSettings (Pivot MDS) on graphs of 20, 60 and 150 nodes.
- Each run is timed in the Web Worker.
- Classical MDS is quadratic.
- Pivot MDS computes distances only from a few pivots, so large graphs stay fast.

### Let the springs find the shape {#force-ipsepcola}

#### Summary

FastIncrementalLayoutSettings, msagl's force-directed layout with IPSep-CoLa separation constraints, on a grid, a tree and a ring of rings.

#### Keywords

force-directed, IPSepCola, incremental

#### Captions

- FastIncrementalLayoutSettings, msagl's force-directed layout with IPSep-CoLa separation constraints, on a grid, a tree and a ring of rings.
- Force layouts expose a graph's symmetry, and they support incremental re-layout when the graph changes.

### A Graph is also a Node {#clusters}

#### Summary

Clusters. A Graph is a Node, so subgraphs nest. The demo shows this repository's packages flat, in two clusters, and with routing nested inside core.

#### Keywords

clusters, subgraphs, nesting

#### Captions

- Clusters.
- A Graph is a Node, so subgraphs nest.
- Real diagrams have modules, namespaces and teams.
- Clusters keep each group together and label it.

### Edge routing {#edge-routing}

#### Summary

Band header (Edge routing): Six ways to draw the edges around them.

#### Keywords

edge routing, routers, band

#### Captions

- Edge routing.
- Six ways to draw the edges around them.

### Curves that go around nodes {#spline-routing}

#### Summary

EdgeRoutingMode.Spline compared with straight lines on identical node positions; MDS is seeded, so it is deterministic.

#### Keywords

splines, edge routing, obstacles

#### Captions

- EdgeRoutingMode.Spline compared with straight lines on identical node positions; MDS is seeded, so it is deterministic.
- The router computes visibility around the node boundaries and smooths the shortest paths, so no edge passes through a node.

### Routing that knows the layers {#sugiyama-splines}

#### Summary

EdgeRoutingMode.SugiyamaSplines, the router built into the layered layout, compared with the general spline router and straight lines.

#### Keywords

sugiyama splines, layered routing

#### Captions

- EdgeRoutingMode.SugiyamaSplines, the router built into the layered layout, compared with the general spline router and straight lines.
- Long edges become chains of virtual nodes during layering, so the router already knows a good path for them.

### Sometimes a line is enough {#straight-lines}

#### Summary

EdgeRoutingMode.StraightLine on a small and a large graph, then splines on the large graph for a timing comparison.

#### Keywords

straight edges, speed

#### Captions

- EdgeRoutingMode.StraightLine on a small and a large graph, then splines on the large graph for a timing comparison.
- Straight lines are the right default for big, dense networks, where curves add cost but little clarity.

### Right angles, fewest bends {#rectilinear}

#### Summary

EdgeRoutingMode.Rectilinear on a left-to-right layered layout, an MDS layout and a grid.

#### Keywords

rectilinear, orthogonal, bends

#### Captions

- EdgeRoutingMode.Rectilinear on a left-to-right layered layout, an MDS layout and a grid.
- Orthogonal edges are the convention in engineering diagrams, and msagl searches for paths that are both short and low-bend.

### Edges that travel together {#bundling}

#### Summary

EdgeRoutingMode.SplineBundling compared with plain splines on a dense network, then with a wider separation inside each bundle.

#### Keywords

edge bundling, bundles

#### Captions

- EdgeRoutingMode.SplineBundling compared with plain splines on a dense network, then with a wider separation inside each bundle.
- Bundling reduces clutter by merging nearby paths into shared channels while keeping every edge separate.

### A shortest path through a sleeve {#sleeve}

#### Summary

EdgeRoutingMode.Sleeve. A constrained Delaunay triangulation of the free space gives each edge a channel of triangles, and the route is the shortest curve through that channel.

#### Keywords

sleeve routing, shortest path

#### Captions

- EdgeRoutingMode.Sleeve.
- A constrained Delaunay triangulation of the free space gives each edge a channel of triangles, and the route is the shortest curve through that channel.
- The triangulation is shared across all edges, so the router scales to large graphs.

### Finishing touches {#finishing-touches}

#### Summary

Band header (Finishing touches): Labels, overlaps and disconnected pieces.

#### Keywords

labels, overlap removal, packing, band

#### Captions

- Finishing touches.
- Labels, overlaps and disconnected pieces.

### Room for every word {#edge-labels}

#### Summary

Edge labels. A Label with a GeomLabel size is laid out with the graph, and the layered layout reserves space for it.

#### Keywords

edge labels, label placement

#### Captions

- Edge labels.
- A Label with a GeomLabel size is laid out with the graph, and the layered layout reserves space for it.
- Labels placed after layout collide with nodes.
- Placed during layout, they get their own space.

### Untangle the pile {#overlap-removal}

#### Summary

GTreeOverlapRemoval applied to nodes at fixed, overlapping positions, then edges routed with routeEdges.

#### Keywords

overlap removal, node overlap

#### Captions

- GTreeOverlapRemoval applied to nodes at fixed, overlapping positions, then edges routed with routeEdges.
- Interactive editors and imported coordinates produce overlaps.
- GTree removes them with little movement and keeps the arrangement recognisable.

### Many pieces, one picture {#packing}

#### Summary

Packing of disconnected components with OptimalRectanglePacking at two aspect ratios and with GreedyRectanglePacking, compared against a single row.

#### Keywords

packing, components

#### Captions

- Packing of disconnected components with OptimalRectanglePacking at two aspect ratios and with GreedyRectanglePacking, compared against a single row.
- Real graphs often have many components.
- Packing keeps them compact and fits them to the screen's shape.

### Showcase {#showcase}

#### Summary

Band header (Showcase): Every big graph in this repository, precomputed and drawn with WebGL.

#### Keywords

showcase, large graphs, WebGL, band

#### Captions

- Showcase.
- Every big graph in this repository, precomputed and drawn with WebGL.

### Game of Thrones: 406 nodes {#showcase-got}

#### Summary

Game of Thrones: 406 nodes and 2,637 edges from website/static/webgl-sleeve/graphs/gameofthrones.json.

#### Keywords

showcase, large graph, precomputed layout, WebGL, Game of Thrones

#### Captions

- msagl-js laid it out ahead of time (mds, bundled edges) in 35.9 s; the deck streams a 185 KB packed layout and draws it with WebGL.
- Step through the tour: the hubs, the biggest hub and its neighbours, then a path between two hubs.

### b100.gv: 1,463 nodes {#showcase-b100}

#### Summary

b100.gv: 1,463 nodes and 5,806 edges from modules/core/test/data/graphvis/b100.gv.

#### Keywords

showcase, large graph, precomputed layout, WebGL, b100.gv

#### Captions

- msagl-js laid it out ahead of time (layered, Sugiyama splines) in 85.7 s; the deck streams a 181 KB packed layout and draws it with WebGL.
- Step through the tour: the hubs, the biggest hub and its neighbours, then a path between two hubs.

### b103.gv: 944 nodes {#showcase-b103}

#### Summary

b103.gv: 944 nodes and 2,438 edges from modules/core/test/data/graphvis/b103.gv.

#### Keywords

showcase, large graph, precomputed layout, WebGL, b103.gv

#### Captions

- msagl-js laid it out ahead of time (layered, Sugiyama splines) in 11.1 s; the deck streams a 88 KB packed layout and draws it with WebGL.
- Step through the tour: the hubs, the biggest hub and its neighbours, then a path between two hubs.

### Citations: 2,766 nodes {#showcase-citations}

#### Summary

Citations: 2,766 nodes and 9,915 edges from website/static/citation-graph/rise_3k.json.

#### Keywords

showcase, large graph, precomputed layout, WebGL, Citations

#### Captions

- msagl-js laid it out ahead of time (layered, Sugiyama splines) in 125.0 s; the deck streams a 460 KB packed layout and draws it with WebGL.
- Step through the tour: the hubs, the biggest hub and its neighbours, then a path between two hubs.

### Composers: 2,815 nodes {#showcase-composers}

#### Summary

Composers: 2,815 nodes and 11,429 edges from website/static/webgl-sleeve/graphs/composers.json.

#### Keywords

showcase, large graph, precomputed layout, WebGL, Composers

#### Captions

- msagl-js laid it out ahead of time (mds, straight edges) in 1.2 s; the deck streams a 310 KB packed layout and draws it with WebGL.
- Step through the tour: the hubs, the biggest hub and its neighbours, then a path between two hubs.

### Facebook circles: 4,039 nodes {#showcase-facebook}

#### Summary

Facebook circles: 4,039 nodes and 88,234 edges from website/static/webgl-sleeve/graphs/facebook_combined.txt.gz.

#### Keywords

showcase, large graph, precomputed layout, WebGL, Facebook circles

#### Captions

- msagl-js laid it out ahead of time (mds, straight edges) in 3.8 s; the deck streams a 1,504 KB packed layout and draws it with WebGL.
- Step through the tour: the hubs, the biggest hub and its neighbours, then a path between two hubs.

### ca-GrQc: 5,241 nodes {#showcase-grqc}

#### Summary

ca-GrQc: 5,241 nodes and 14,484 edges from website/static/webgl-sleeve/graphs/ca-GrQc.txt.gz.

#### Keywords

showcase, large graph, precomputed layout, WebGL, ca-GrQc

#### Captions

- msagl-js laid it out ahead of time (mds, straight edges) in 1.4 s; the deck streams a 332 KB packed layout and draws it with WebGL.
- Step through the tour: the hubs, the biggest hub and its neighbours, then a path between two hubs.

### ca-HepTh: 9,875 nodes {#showcase-hepth}

#### Summary

ca-HepTh: 9,875 nodes and 25,973 edges from website/static/webgl-sleeve/graphs/ca-HepTh.txt.gz.

#### Keywords

showcase, large graph, precomputed layout, WebGL, ca-HepTh

#### Captions

- msagl-js laid it out ahead of time (mds, straight edges) in 5.0 s; the deck streams a 630 KB packed layout and draws it with WebGL.
- Step through the tour: the hubs, the biggest hub and its neighbours, then a path between two hubs.

### ca-HepPh: 12,006 nodes {#showcase-hepph}

#### Summary

ca-HepPh: 12,006 nodes and 118,489 edges from website/static/webgl-sleeve/graphs/ca-HepPh.txt.gz.

#### Keywords

showcase, large graph, precomputed layout, WebGL, ca-HepPh

#### Captions

- msagl-js laid it out ahead of time (mds, straight edges) in 9.7 s; the deck streams a 2,210 KB packed layout and draws it with WebGL.
- Step through the tour: the hubs, the biggest hub and its neighbours, then a path between two hubs.

### ca-CondMat: 23,133 nodes {#showcase-condmat}

#### Summary

ca-CondMat: 23,133 nodes and 93,439 edges from website/static/webgl-sleeve/graphs/ca-CondMat.txt.gz.

#### Keywords

showcase, large graph, precomputed layout, WebGL, ca-CondMat

#### Captions

- msagl-js laid it out ahead of time (mds, straight edges) in 18.7 s; the deck streams a 2,107 KB packed layout and draws it with WebGL.
- Step through the tour: the hubs, the biggest hub and its neighbours, then a path between two hubs.

### Deezer Europe: 28,281 nodes {#showcase-deezer}

#### Summary

Deezer Europe: 28,281 nodes and 92,752 edges from website/static/webgl-sleeve/graphs/deezer_europe_edges.csv.gz.

#### Keywords

showcase, large graph, precomputed layout, WebGL, Deezer Europe

#### Captions

- msagl-js laid it out ahead of time (mds, straight edges) in 26.6 s; the deck streams a 2,263 KB packed layout and draws it with WebGL.
- Step through the tour: the hubs, the biggest hub and its neighbours, then a path between two hubs.

### delaunay_n15: 32,768 nodes {#showcase-delaunay}

#### Summary

delaunay_n15: 32,768 nodes and 98,274 edges from website/static/webgl-sleeve/graphs/delaunay_n15.mtx.gz.

#### Keywords

showcase, large graph, precomputed layout, WebGL, delaunay_n15

#### Captions

- msagl-js laid it out ahead of time (mds, straight edges) in 26.5 s; the deck streams a 2,287 KB packed layout and draws it with WebGL.
- Step through the tour: the hubs, the biggest hub and its neighbours, then a path between two hubs.

### Pick your lines {#finale}

#### Summary

The same twelve-node graph under all six edge routers (the five non-layered ones share fixed node positions), side by side, each computed live. Then where to get msagl-js.

#### Keywords

routers, comparison, npm, finale

#### Captions

- The same twelve-node graph under all six edge routers (the five non-layered ones share fixed node positions), side by side, each computed live.
- Then where to get msagl-js.
- Choosing a router is a trade-off between clarity, style and speed, and seeing them together makes the choice concrete.
