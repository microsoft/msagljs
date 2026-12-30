import {LayerDirectionEnum} from '@msagl/core'
import {ArrowTypeEnum, Color, DirTypeEnum, DrawingEdge, DrawingGraph, DrawingNode, OrderingEnum, ShapeEnum, StyleEnum} from '@msagl/drawing'
import {graphToJSON, parseDot, parseJSON} from '../src/dotparser'

function roundTrip(dot: string) {
  return parseJSON(JSON.parse(JSON.stringify(graphToJSON(parseDot(dot)))))
}

const shapes = Object.keys(ShapeEnum).filter((name) => isNaN(Number(name)))

test.each(shapes)('node shape %s survives a JSON round trip', (shape) => {
  const graph = roundTrip(`digraph G { node [shape=${shape}]; a [shape=${shape}] }`)
  const expected = ShapeEnum[shape as keyof typeof ShapeEnum]
  expect((DrawingNode.getDrawingObj(graph.findNode('a')) as DrawingNode).shape).toBe(expected)
  expect((DrawingGraph.getDrawingGraph(graph).defaultNodeObject as DrawingNode).shape).toBe(expected)
})

test('a box stays a box when the default is another shape', () => {
  const graph = roundTrip('digraph G { a [shape=box]; node [shape=diamond]; b [shape=box] }')
  for (const id of ['a', 'b']) expect((DrawingNode.getDrawingObj(graph.findNode(id)) as DrawingNode).shape).toBe(ShapeEnum.box)
})

test('loads shapes from JSON exported with enum numbers', () => {
  const graph = parseJSON({
    type: 'digraph',
    id: 'G',
    children: [{type: 'node_stmt', node_id: {type: 'node_id', id: 'a'}, attr_list: [{type: 'attr', id: 'shape', eq: '19'}]}],
  })
  expect((DrawingNode.getDrawingObj(graph.findNode('a')) as DrawingNode).shape).toBe(ShapeEnum.hexagon)
})

test.each(['forward', 'back', 'both', 'none'])('edge dir=%s survives a JSON round trip', (dir) => {
  const [edge] = roundTrip(`digraph G { a -> b [dir=${dir}] }`).deepEdges
  expect(DrawingEdge.getDrawingObj(edge).dir).toBe(DirTypeEnum[dir as keyof typeof DirTypeEnum])
})

test('arrows on either end survive a JSON round trip', () => {
  const [directed, undirected] = [
    roundTrip('digraph G { a -> b [arrowhead=none, arrowtail=normal] }'),
    roundTrip('graph G { a -- b [arrowhead=normal] }'),
  ].map((graph) => DrawingEdge.getDrawingObj([...graph.deepEdges][0]))
  expect([directed.arrowhead, directed.arrowtail]).toEqual([ArrowTypeEnum.none, ArrowTypeEnum.normal])
  expect([undirected.arrowhead, undirected.arrowtail]).toEqual([ArrowTypeEnum.normal, ArrowTypeEnum.none])
})

test.each(['TB', 'LR', 'BT', 'RL'])('rankdir=%s survives a JSON round trip', (rankdir) => {
  const graph = roundTrip(`digraph G { rankdir=${rankdir}; a -> b }`)
  expect(DrawingGraph.getDrawingGraph(graph).rankdir).toBe(LayerDirectionEnum[rankdir as keyof typeof LayerDirectionEnum])
})

test('graph and cluster attributes survive a JSON round trip, with and without geometry', () => {
  for (const withGeometry of [false, true]) {
    let graph = parseDot(`digraph G {
      label="Top"; bgcolor=yellow; ranksep=2; nodesep=3; ordering=in; fontsize=30
      subgraph cluster_x { label="Box"; color=red; style=filled; a }
      a -> b
    }`)
    if (withGeometry) DrawingGraph.getDrawingGraph(graph).createGeometry()
    graph = parseJSON(JSON.parse(JSON.stringify(graphToJSON(graph))))

    const drawing = DrawingGraph.getDrawingGraph(graph)
    expect(drawing.labelText).toBe('Top')
    expect(drawing.bgcolor).toEqual(Color.Yellow)
    expect(drawing.ranksep).toBe(2)
    expect(drawing.nodesep).toBe(3)
    expect(drawing.ordering).toBe(OrderingEnum.in)
    expect(drawing.fontsize).toBe(30)

    const cluster = DrawingGraph.getDrawingObj(graph.findNode('cluster_x'))
    expect(cluster.labelText).toBe('Box')
    expect(cluster.color).toEqual(Color.Red)
    expect(cluster.styles).toEqual([StyleEnum.filled])
  }
})
