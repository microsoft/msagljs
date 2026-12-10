// Runs one msagl-js layout request and returns plain geometry for the deck to draw.
// Loaded by layout-worker.js (inside a Web Worker) and by deck.js as a main-thread fallback.
// Requires assets/msagl-live.js (globalThis.msagl), built from this repository by website/tools/build-cracktro-msagl.mjs.
;(function (root) {
  'use strict'

  const ROUTING = {
    spline: 'Spline',
    bundle: 'SplineBundling',
    straight: 'StraightLine',
    sugiyama: 'SugiyamaSplines',
    rect: 'Rectilinear',
    sleeve: 'Sleeve',
    none: 'None',
  }
  const DIRS = {TB: 'TB', LR: 'LR', BT: 'BT', RL: 'RL'}

  function fmt(n) {
    return Math.round(n * 10) / 10
  }

  // msagl is y-up; the deck draws in SVG space, which is y-down.
  function pt(p) {
    return fmt(p.x) + ' ' + fmt(-p.y)
  }

  function segPath(m, seg, out) {
    if (seg instanceof m.LineSegment) {
      out.push('L' + pt(seg.end))
    } else if (seg instanceof m.BezierSeg) {
      out.push('C' + pt(seg.B(1)) + ' ' + pt(seg.B(2)) + ' ' + pt(seg.B(3)))
    } else if (seg instanceof m.Curve) {
      for (const s of seg.segs) segPath(m, s, out)
    } else if (seg instanceof m.Polyline) {
      let first = true
      for (const p of seg.points()) {
        if (first) first = false
        else out.push('L' + pt(p))
      }
      if (seg.closed) out.push('Z')
    } else {
      const a = seg.parStart
      const b = seg.parEnd
      const n = 16
      for (let i = 1; i <= n; i++) out.push('L' + pt(seg.value(a + ((b - a) * i) / n)))
    }
  }

  function curvePath(m, c) {
    if (!c) return ''
    const out = ['M' + pt(c.start)]
    segPath(m, c, out)
    return out.join('')
  }

  function makeNodeCurve(m, w, h, shape) {
    const c = new m.Point(0, 0)
    if (shape === 'ellipse') return m.CurveFactory.mkEllipse(w / 2, h / 2, c)
    if (shape === 'circle') return m.CurveFactory.mkCircle(Math.max(w, h) / 2, c)
    return m.CurveFactory.mkRectangleWithRoundedCorners(w, h, Math.min(8, h / 3), Math.min(8, h / 3), c)
  }

  function layoutSettings(m, spec) {
    const L = spec.layout || {type: 'sugiyama'}
    let s
    if (L.type === 'mds') {
      s = new m.MdsLayoutSettings()
      if (L.scale) {
        s.ScaleX = L.scale
        s.ScaleY = L.scale
      }
      if (L.pivots) s.PivotNumber = L.pivots
      s.removeOverlaps = L.removeOverlaps !== false
    } else if (L.type === 'force') {
      s = new m.FastIncrementalLayoutSettings()
      if (L.iterations) s.MaxIterations = L.iterations
      if (L.gravity != null) s.GravityConstant = L.gravity
    } else {
      s = new m.SugiyamaLayoutSettings()
      s.layerDirection = m.LayerDirectionEnum[DIRS[L.dir] || 'TB']
      if (L.layerSep) s.LayerSeparation = L.layerSep
    }
    if (L.nodeSep && L.type !== 'fixed') s.NodeSeparation = L.nodeSep
    const ers = new m.EdgeRoutingSettings()
    ers.EdgeRoutingMode = m.EdgeRoutingMode[ROUTING[spec.routing || 'spline']]
    if (spec.routing === 'bundle') {
      ers.bundlingSettings = new m.BundlingSettings()
      if (spec.bundleSep) ers.bundlingSettings.edgeSeparation = spec.bundleSep
    }
    if (spec.padding) ers.Padding = spec.padding
    s.commonSettings.edgeRoutingSettings = ers
    return s
  }

  function build(m, spec) {
    const graph = new m.Graph('g')
    const geomGraph = new m.GeomGraph(graph)
    const owners = new Map([['', graph]])
    for (const c of spec.clusters || []) {
      const sub = new m.Graph(c.id)
      ;(owners.get(c.parent || '') || graph).addNode(sub)
      const gg = new m.GeomGraph(sub)
      gg.labelSize = new m.Size(c.label ? c.label.length * 9 + 16 : 1, c.label ? 22 : 1)
      owners.set(c.id, sub)
    }
    const nodes = new Map()
    for (const n of spec.nodes) {
      const node = new m.Node(n.id)
      ;(owners.get(n.parent || '') || graph).addNode(node)
      const gn = new m.GeomNode(node)
      const w = n.w || Math.max(36, (n.label || n.id).length * 10 + 20)
      const h = n.h || 32
      gn.boundaryCurve = makeNodeCurve(m, w, h, n.shape)
      if (n.x != null) gn.center = new m.Point(n.x, -n.y)
      nodes.set(n.id, node)
    }
    const directed = spec.directed !== false
    const edges = []
    for (const e of spec.edges) {
      const s = nodes.get(e.s) || owners.get(e.s)
      const t = nodes.get(e.t) || owners.get(e.t)
      if (!s || !t) continue
      const edge = new m.Edge(s, t)
      const ge = new m.GeomEdge(edge)
      if (directed) ge.targetArrowhead = new m.Arrowhead()
      if (e.label) {
        edge.label = new m.Label(edge)
        new m.GeomLabel(edge.label, new m.Size(e.label.length * 9 + 8, 20))
      }
      edges.push({spec: e, edge})
    }
    geomGraph.layoutSettings = layoutSettings(m, spec)
    return {graph, geomGraph, nodes, owners, edges}
  }

  function packer(m, spec) {
    const P = spec.packing
    if (!P) return null
    return function (geomGraph, subGraphs) {
      const pairs = subGraphs.map((g) => [g, g.boundingBox])
      const rects = pairs.map((p) => p[1])
      let packing
      if (P.method === 'row') {
        let x = 0
        let hmax = 0
        for (const r of rects) {
          r.center = new m.Point(x + r.width / 2, r.height / 2)
          x += r.width + 10
          hmax = Math.max(hmax, r.height)
        }
        packing = {PackedWidth: x, PackedHeight: hmax}
      } else if (P.method === 'greedy') {
        const total = rects.reduce((a, r) => a + r.width * r.height, 0)
        packing = new m.GreedyRectanglePacking(rects, Math.sqrt(total * (P.aspect || 1.5)) * 1.1)
        packing.run()
      } else {
        packing = new m.OptimalRectanglePacking(rects, P.aspect || 1.5)
        packing.run()
      }
      for (const [g, rect] of pairs) g.translate(rect.leftBottom.sub(g.boundingBox.leftBottom))
      geomGraph.boundingBox = new m.Rectangle({left: 0, bottom: 0, right: packing.PackedWidth, top: packing.PackedHeight})
    }
  }

  function run(spec) {
    const m = root.msagl
    if (!m) throw new Error('msagl-live.js is not loaded')
    const t0 = Date.now()
    const b = build(m, spec)
    const L = spec.layout || {}
    if (L.type === 'fixed') {
      // Node positions come from the spec; optionally remove overlaps, then route.
      if (L.removeOverlaps) m.GTreeOverlapRemoval.RemoveOverlaps(Array.from(b.geomGraph.shallowNodes), L.nodeSep || 8)
      b.geomGraph.boundingBox = b.geomGraph.pumpTheBoxToTheGraphWithMargins()
      if (spec.routing !== 'none') {
        const ges = b.edges.map((x) => m.GeomEdge.getGeom(x.edge))
        m.routeEdges(b.geomGraph, ges, null)
      }
    } else {
      const pack = packer(m, spec)
      if (pack) {
        m.layoutGeomGraphInternal(
          b.geomGraph,
          null,
          (g) => {
            const s = g.layoutSettings
            if (s instanceof m.SugiyamaLayoutSettings) new m.LayeredLayout(g, s, null).run()
            else if (s instanceof m.MdsLayoutSettings) new m.PivotMDS(g, null, () => 1, s).run()
            else new m.LayeredLayout(g, new m.SugiyamaLayoutSettings(), null).run()
          },
          m.routeEdges,
          pack,
        )
      } else {
        m.layoutGeomGraph(b.geomGraph, null)
      }
    }
    const ms = Date.now() - t0
    return spec.flat ? serializeFlat(m, b, ms) : serialize(m, spec, b, ms)
  }

  // Compact output for large graphs drawn with WebGL: integer node boxes and each edge as a sampled polyline.
  function samplePoints(m, seg, out) {
    if (seg instanceof m.LineSegment) {
      out.push(Math.round(seg.end.x), Math.round(-seg.end.y))
    } else if (seg instanceof m.Curve) {
      for (const s of seg.segs) samplePoints(m, s, out)
    } else if (seg instanceof m.Polyline) {
      let first = true
      for (const p of seg.points()) {
        if (first) first = false
        else out.push(Math.round(p.x), Math.round(-p.y))
      }
    } else {
      const a = seg.parStart
      const b = seg.parEnd
      const n = seg instanceof m.BezierSeg ? 6 : 12
      for (let i = 1; i <= n; i++) {
        const p = seg.value(a + ((b - a) * i) / n)
        out.push(Math.round(p.x), Math.round(-p.y))
      }
    }
  }

  function serializeFlat(m, b, ms) {
    const n = []
    for (const [, node] of b.nodes) {
      const gn = m.GeomNode.getGeom(node)
      n.push(Math.round(gn.center.x), Math.round(-gn.center.y), Math.round(gn.boundingBox.width), Math.round(gn.boundingBox.height))
    }
    // e holds every edge as [k, x1, y1, …, xk, yk].
    const e = []
    for (const {edge} of b.edges) {
      const c = m.GeomEdge.getGeom(edge).curve
      if (!c) continue
      const pts = [Math.round(c.start.x), Math.round(-c.start.y)]
      samplePoints(m, c, pts)
      e.push(pts.length / 2, ...pts)
    }
    const bb = b.geomGraph.boundingBox
    return {n, e, box: [Math.round(bb.left), Math.round(-bb.top), Math.round(bb.width), Math.round(bb.height)], ms}
  }

  function serialize(m, spec, b, ms) {
    const nodes = []
    for (const [id, node] of b.nodes) {
      const gn = m.GeomNode.getGeom(node)
      const bb = gn.boundingBox
      nodes.push({id, x: fmt(gn.center.x), y: fmt(-gn.center.y), w: fmt(bb.width), h: fmt(bb.height)})
    }
    const clusters = []
    for (const [id, g] of b.owners) {
      if (!id) continue
      const gg = m.GeomGraph.getGeom(g)
      const bb = gg.boundingBox
      clusters.push({id, x: fmt(bb.left), y: fmt(-bb.top), w: fmt(bb.width), h: fmt(bb.height)})
    }
    const edges = []
    for (const {spec: es, edge} of b.edges) {
      const ge = m.GeomEdge.getGeom(edge)
      const rec = {s: es.s, t: es.t, d: curvePath(m, ge.curve)}
      if (ge.targetArrowhead && ge.targetArrowhead.tipPosition && ge.curve) {
        const a = ge.curve.end
        const tip = ge.targetArrowhead.tipPosition
        rec.arrow = [fmt(a.x), fmt(-a.y), fmt(tip.x), fmt(-tip.y)]
      }
      if (es.label && edge.label) {
        const gl = m.GeomLabel.getGeom(edge.label)
        if (gl && gl.boundingBox) {
          const c = gl.boundingBox.center
          rec.label = {text: es.label, x: fmt(c.x), y: fmt(-c.y), w: fmt(gl.boundingBox.width), h: fmt(gl.boundingBox.height)}
        }
      }
      edges.push(rec)
    }
    const bb = b.geomGraph.boundingBox
    return {
      nodes,
      clusters,
      edges,
      box: {x: fmt(bb.left), y: fmt(-bb.top), w: fmt(bb.width), h: fmt(bb.height)},
      ms,
    }
  }

  root.MsaglLayout = {run}
})(typeof self !== 'undefined' ? self : globalThis)
