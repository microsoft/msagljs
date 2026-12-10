import {DrawingEdge, DrawingNode} from '@msagl/drawing'
import {Graph} from '@msagl/core'
import {graphToJSON, parseDot, parseJSON} from '../src/dotparser'
import {dotLabelValue, parseDotLabel} from '../src/label'

const LABELS = String.raw`digraph {
  block [shape=box, label="entry:\lx = 1\ly = x + 2\l"]
  mixed [label="Title\nleft\lright\r"]
  escaped [label="C:\\dir \{x\} \N"]
  trailing [label="one\ntwo\n"]
  block -> mixed [label="T\l"]
}`

function nodeLabel(graph: Graph, id: string) {
  const drawing = DrawingNode.getDrawingObj(graph.findNode(id)) as DrawingNode
  return [drawing.labelText, drawing.labelLineJustification]
}

function expectLabels(graph: Graph) {
  expect(nodeLabel(graph, 'block')).toEqual(['entry:\nx = 1\ny = x + 2', ['l', 'l', 'l']])
  expect(nodeLabel(graph, 'mixed')).toEqual(['Title\nleft\nright', ['n', 'l', 'r']])
  expect(nodeLabel(graph, 'escaped')).toEqual(['C:\\dir {x} \\N', undefined])
  expect(nodeLabel(graph, 'trailing')).toEqual(['one\ntwo', undefined])
  const edge = DrawingEdge.getDrawingObj(Array.from(graph.deepEdges)[0]) as DrawingEdge
  expect([edge.labelText, edge.labelLineJustification]).toEqual(['T', ['l']])
}

test('labels split at \\n, \\l and \\r and keep each line justification', () => {
  expectLabels(parseDot(LABELS))
})

test('label lines and justification survive two JSON round trips', () => {
  let graph = parseDot(LABELS)
  for (let transfer = 0; transfer < 2; transfer++) {
    graph = parseJSON(JSON.parse(JSON.stringify(graphToJSON(graph))))
    expectLabels(graph)
  }
})

test('label escapes follow Graphviz and written labels read back unchanged', () => {
  expect(parseDotLabel('a\nb')).toEqual({text: 'a\nb', lineJustification: undefined})
  expect(parseDotLabel('a\r\nb\\l')).toEqual({text: 'a\nb', lineJustification: ['n', 'l']})
  expect(parseDotLabel('long \\\nline')).toEqual({text: 'long line', lineJustification: undefined})
  expect(parseDotLabel('x\\l\\l')).toEqual({text: 'x\n', lineJustification: ['l', 'l']})
  for (const value of ['a\\lb\\rc', 'end\\n\\n', 'x\\l\\l', '\\l', 'C:\\\\dir', '\\G', 'tail\\']) {
    const label = parseDotLabel(value)
    expect(parseDotLabel(dotLabelValue(label.text, label.lineJustification))).toEqual(label)
  }
})
