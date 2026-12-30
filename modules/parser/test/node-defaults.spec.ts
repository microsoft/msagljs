import {Color, DrawingNode, ShapeEnum} from '@msagl/drawing'
import {parseDot} from '../src/dotparser'

function drawingNodes(dot: string): Map<string, DrawingNode> {
  return new Map([...parseDot(dot).nodesBreadthFirst].map((n) => [n.id, DrawingNode.getDrawingObj(n) as DrawingNode]))
}

test('a default shape applies to the nodes created after it', () => {
  const nodes = drawingNodes('digraph { z; node [shape=diamond]; a; b [shape=box]; z; a -> c; node [shape=hexagon]; d }')
  expect(nodes.get('z').shape).toBe(ShapeEnum.box)
  expect(nodes.get('a').shape).toBe(ShapeEnum.diamond)
  expect(nodes.get('b').shape).toBe(ShapeEnum.box)
  expect(nodes.get('c').shape).toBe(ShapeEnum.diamond)
  expect(nodes.get('d').shape).toBe(ShapeEnum.hexagon)
})

test('a subgraph inherits the node defaults and keeps its own to itself', () => {
  const nodes = drawingNodes(`digraph {
    node [shape=diamond, color=red]
    subgraph cluster_x { a; node [shape=hexagon, color=blue]; b; subgraph cluster_y { c } }
    d
  }`)
  expect(['a', 'b', 'c', 'd'].map((id) => nodes.get(id).shape)).toEqual([
    ShapeEnum.diamond,
    ShapeEnum.hexagon,
    ShapeEnum.hexagon,
    ShapeEnum.diamond,
  ])
  expect(['a', 'b', 'c', 'd'].map((id) => nodes.get(id).color)).toEqual([Color.Red, Color.Blue, Color.Blue, Color.Red])
})

test('node defaults of a rank=same group end with the group', () => {
  const nodes = drawingNodes('digraph { node [shape=diamond]; { rank=same; node [shape=circle, color=red]; a }; b }')
  expect(nodes.get('a').shape).toBe(ShapeEnum.circle)
  expect(nodes.get('a').color).toEqual(Color.Red)
  expect(nodes.get('b').shape).toBe(ShapeEnum.diamond)
  expect(nodes.get('b').color).toBeUndefined()
})
