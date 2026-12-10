// Precomputes layouts of the large graphs in this repository for the cracktro deck's Showcase band.
//   node --max-old-space-size=12288 website/tools/build-cracktro-showcase.mjs            # every graph
//   node --max-old-space-size=12288 website/tools/build-cracktro-showcase.mjs got b100   # just these
// Each graph goes through the deck's own CracktroGraph.layoutSync (website/static/cracktro/graph.js) running
// website/static/cracktro/assets/msagl-live.js, @msagl/core built from this repository, and is written as a packed
// cracktro layout (.cgl) to website/static/cracktro/assets/graph/showcase-<id>.layout.cgl, which the slides draw with
// the cracktro WebGL viewer, plus a tour compiled from it (showcase-<id>.tour.json: the top hubs by MSAGL pageRank, the
// biggest hub and its neighbours, and a fly-through along the drawn edges between the two biggest hubs).
// The list of graphs, with titles and numbers for the slides, is written to showcase.json beside them.
//   ... build-cracktro-showcase.mjs --tours [ids]   recompiles only the tours from the existing layouts
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import zlib from 'node:zlib'
import {createRequire} from 'node:module'
import {fileURLToPath} from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const DECK = path.join(ROOT, 'website/static/cracktro')
const OUT = path.join(DECK, 'assets/graph')
const SLEEVE = 'website/static/webgl-sleeve/graphs/'
const GV = 'modules/core/test/data/graphvis/'
// ---------- readers: each returns {nodes: [{id, label?}], edges: [[sourceId, targetId]]} ----------
const read = (rel) => fs.readFileSync(path.join(ROOT, rel))
const text = (rel) => (rel.endsWith('.gz') ? zlib.gunzipSync(read(rel)) : read(rel)).toString('utf8')

function fromPairs(pairs, directed) {
  const ids = new Map()
  const edges = []
  const seen = new Set()
  for (const [a, b] of pairs) {
    if (a === b) continue
    const k = directed || a < b ? a + ' ' + b : b + ' ' + a
    if (seen.has(k)) continue
    seen.add(k)
    ids.set(a, true)
    ids.set(b, true)
    edges.push([a, b])
  }
  return {nodes: [...ids.keys()].map((id) => ({id})), edges}
}
function edgeList(rel, sep, skip) {
  const pairs = []
  for (const line of text(rel).split('\n')) {
    if (!line || skip(line)) continue
    const [a, b] = line.trim().split(sep)
    if (b !== undefined) pairs.push([a, b])
  }
  return fromPairs(pairs, false)
}
const snap = (rel) => edgeList(rel, /\s+/, (l) => l.startsWith('#'))
const csv = (rel) => edgeList(rel, ',', (l) => /^[a-z]/i.test(l))
const mtx = (rel) => {
  let header = false
  return edgeList(rel, /\s+/, (l) => {
    if (l.startsWith('%')) return true
    if (!header) return (header = true)
    return false
  })
}
function json(rel, label) {
  const j = JSON.parse(text(rel))
  const g = fromPairs(
    j.edges.map((e) => [String(e.source), String(e.target)]),
    false,
  )
  const byId = new Map(j.nodes.map((n) => [String(n.id), n]))
  for (const n of g.nodes) n.label = label(byId.get(n.id) || {id: n.id})
  return g
}
// The .gv files here are Doxygen include graphs: `NodeA [label="…"]` and `NodeA -> NodeB` statements.
function gv(rel) {
  const src = text(rel)
  const labels = new Map()
  for (const m of src.matchAll(/^\s*(\w+)\s*\[[^\]]*?label="([^"]*)"/gm)) labels.set(m[1], m[2])
  const pairs = [...src.matchAll(/^\s*(\w+)\s*->\s*(\w+)/gm)].map((m) => [m[1], m[2]])
  const g = fromPairs(pairs, true)
  for (const n of g.nodes) n.label = labels.get(n.id) || n.id
  return g
}
const clip = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s)

// ---------- the showcase ----------
// options are CracktroGraph layout options (graph.md); labels: false drops the labels (the ids of SNAP graphs are numbers).
const GRAPHS = [
  {id: 'got', title: 'Game of Thrones', about: 'Characters who appear together, from the books', source: SLEEVE + 'gameofthrones.json',
    read: (r) => json(r, (n) => n.label || n.id), options: {algorithm: 'mds', routing: 'bundled', simplify: 2}},
  {id: 'b100', title: 'b100.gv', about: 'A C++ include graph from the Graphviz test suite', source: GV + 'b100.gv',
    read: gv, options: {algorithm: 'layered', routing: 'sugiyama', simplify: 2}},
  {id: 'b103', title: 'b103.gv', about: 'Another include graph from the Graphviz test suite', source: GV + 'b103.gv',
    read: gv, options: {algorithm: 'layered', routing: 'sugiyama', simplify: 2}},
  {id: 'citations', title: 'Citations', about: 'Papers on SMT solving and the papers they cite (OpenAlex)', source: 'website/static/citation-graph/rise_3k.json',
    read: (r) => json(r, (n) => clip(n.title || n.id, 48)), options: {algorithm: 'layered', routing: 'sugiyama', simplify: 2}, directed: true},
  {id: 'composers', title: 'Composers', about: 'Composers linked by influence (Wikidata)', source: SLEEVE + 'composers.json',
    read: (r) => json(r, (n) => n.label || n.id), options: {algorithm: 'mds', routing: 'straight'}},
  {id: 'facebook', title: 'Facebook circles', about: 'Ego networks of ten Facebook users (SNAP)', source: SLEEVE + 'facebook_combined.txt.gz',
    read: snap, options: {algorithm: 'mds', routing: 'straight'}, labels: false},
  {id: 'grqc', title: 'ca-GrQc', about: 'General relativity co-authorship (SNAP)', source: SLEEVE + 'ca-GrQc.txt.gz',
    read: snap, options: {algorithm: 'mds', routing: 'straight'}, labels: false},
  {id: 'hepth', title: 'ca-HepTh', about: 'High-energy physics theory co-authorship (SNAP)', source: SLEEVE + 'ca-HepTh.txt.gz',
    read: snap, options: {algorithm: 'mds', routing: 'straight'}, labels: false},
  {id: 'hepph', title: 'ca-HepPh', about: 'High-energy physics phenomenology co-authorship (SNAP)', source: SLEEVE + 'ca-HepPh.txt.gz',
    read: snap, options: {algorithm: 'mds', routing: 'straight'}, labels: false},
  {id: 'condmat', title: 'ca-CondMat', about: 'Condensed matter physics co-authorship (SNAP)', source: SLEEVE + 'ca-CondMat.txt.gz',
    read: snap, options: {algorithm: 'mds', routing: 'straight'}, labels: false},
  {id: 'deezer', title: 'Deezer Europe', about: 'Mutual follows between Deezer users (SNAP)', source: SLEEVE + 'deezer_europe_edges.csv.gz',
    read: csv, options: {algorithm: 'mds', routing: 'straight'}, labels: false},
  {id: 'delaunay', title: 'delaunay_n15', about: 'A Delaunay triangulation of 32,768 random points (SuiteSparse)', source: SLEEVE + 'delaunay_n15.mtx.gz',
    read: mtx, options: {algorithm: 'mds', routing: 'straight'}, labels: false},
]

// ---------- layout ----------
const Graph = createRequire(import.meta.url)(path.join(DECK, 'graph.js'))
const quiet = {log() {}, warn() {}, error() {}, time() {}, timeEnd() {}}
const ctx = vm.createContext({console: quiet})
vm.runInContext(fs.readFileSync(path.join(DECK, 'assets/msagl-live.js'), 'utf8') + '\n;this.msagl = msagl;', ctx)
const M = ctx.msagl

function input(G, g) {
  const big = g.nodes.length > 2000
  return {
    directed: !!G.directed || G.read === gv,
    nodes: g.nodes.map((n) =>
      G.labels === false ? {id: n.id, label: '', shape: 'circle', w: big ? 8 : 12, h: big ? 8 : 12} : {id: n.id, label: n.label || n.id},
    ),
    edges: g.edges,
  }
}

const fmt = (n) => n.toLocaleString('en-US')
const name = (n) => n.label || 'node ' + n.id

// Stops chosen from the drawn graph: degree for the hubs, and the shortest path between the two biggest hubs that are
// joined at all (MSAGL ranks and routes them again when the tour compiles).
function tourSpec(G, layout) {
  const deg = new Map(layout.nodes.map((n) => [n.id, 0]))
  const adj = new Map(layout.nodes.map((n) => [n.id, []]))
  for (const e of layout.edges) {
    deg.set(e.source, deg.get(e.source) + 1)
    deg.set(e.target, deg.get(e.target) + 1)
    adj.get(e.source).push(e.target)
    adj.get(e.target).push(e.source)
  }
  const byId = new Map(layout.nodes.map((n) => [n.id, n]))
  const hubs = [...deg.entries()].sort((a, b) => b[1] - a[1]).map(([id]) => id)
  const top = hubs[0]
  const seen = new Set([top])
  const queue = [top]
  while (queue.length) for (const m of adj.get(queue.shift())) if (!seen.has(m)) seen.add(m), queue.push(m)
  const far = hubs.slice(1).find((id) => seen.has(id))
  const N = layout.nodes.length
  const stops = [
    {rank: 5, caption: `The five best-connected nodes, by MSAGL's pageRank.`},
    {node: top, neighbors: true, select: top, caption: `${name(byId.get(top))}: ${fmt(deg.get(top))} edges, the biggest hub.`},
  ]
  if (far) stops.push({path: [top, far], select: [top, far], caption: `From ${name(byId.get(top))} to ${name(byId.get(far))}, along the drawn edges.`})
  return {start: {caption: `${G.title}: ${fmt(N)} nodes and ${fmt(layout.edges.length)} edges, laid out ahead of time by msagl-js.`}, stops}
}

function writeTour(G, layout) {
  const tour = Graph.tourSync(M, layout, tourSpec(G, layout))
  const file = `showcase-${G.id}.tour.json`
  fs.writeFileSync(path.join(OUT, file), JSON.stringify(tour) + '\n')
  return {file, stops: tour.stops.length}
}

fs.mkdirSync(OUT, {recursive: true})
const index = path.join(OUT, 'showcase.json')
const list = fs.existsSync(index) ? JSON.parse(fs.readFileSync(index, 'utf8')) : []
const toursOnly = process.argv.includes('--tours')
const want = process.argv.slice(2).filter((a) => !a.startsWith('--'))
for (const G of GRAPHS) {
  if (want.length && !want.includes(G.id)) continue
  if (toursOnly) {
    const entry = list.find((x) => x.id === G.id)
    if (!entry) continue
    const t = writeTour(G, Graph.decodeLayout(fs.readFileSync(path.join(OUT, entry.file))))
    Object.assign(entry, {tour: t.file, stops: t.stops})
    fs.writeFileSync(index, JSON.stringify(list, null, 2) + '\n')
    console.log(`${G.id}: tour with ${t.stops} stops`)
    continue
  }
  const g = input(G, G.read(G.source))
  process.stdout.write(`${G.id}: ${g.nodes.length} nodes, ${g.edges.length} edges … `)
  const layout = Graph.layoutSync(M, g, G.options)
  layout.engine.name = 'msagl-js (this repository)'
  const bytes = Graph.encodeLayout(layout, {precision: 0.1})
  const file = `showcase-${G.id}.layout.cgl`
  fs.writeFileSync(path.join(OUT, file), bytes)
  const t = writeTour(G, Graph.decodeLayout(bytes))
  const e = layout.engine
  const entry = {tour: t.file, stops: t.stops, id: G.id, title: G.title, about: G.about, source: G.source, file, nodes: layout.nodes.length, edges: layout.edges.length,
    algorithm: e.algorithm, routing: e.routing, ms: e.ms, bytes: bytes.length}
  const at = list.findIndex((x) => x.id === G.id)
  if (at >= 0) list[at] = entry
  else list.push(entry)
  list.sort((a, b) => GRAPHS.findIndex((x) => x.id === a.id) - GRAPHS.findIndex((x) => x.id === b.id))
  fs.writeFileSync(index, JSON.stringify(list, null, 2) + '\n')
  console.log(`${e.algorithm}/${e.routing} in ${(e.ms / 1000).toFixed(1)} s, ${(bytes.length / 1024).toFixed(0)} KB${layout.diagnostics.length ? `, ${layout.diagnostics.length} diagnostics` : ''}`)
}
