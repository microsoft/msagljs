import {GeomGraph} from '../../../src'
import {MdsLayoutSettings} from '../../../src/layout/mds/mDSLayoutSettings'
import {PivotMDS} from '../../../src/layout/mds/pivotMDS'
import {Graph} from '../../../src/structs/graph'
import {Node} from '../../../src/structs/node'

test('default MdsLayoutSettings scale is 200', () => {
  const settings = new MdsLayoutSettings()
  expect(settings.ScaleX).toBe(200)
  expect(settings.ScaleY).toBe(200)
})

test('PivotMDS keeps ScaleX/ScaleY set by the caller', () => {
  const graph = new Graph()
  graph.addNode(new Node('a'))
  const geomGraph = new GeomGraph(graph)
  const settings = new MdsLayoutSettings()
  settings.ScaleX = 5
  settings.ScaleY = 7
  new PivotMDS(geomGraph, null, () => 1, settings)
  expect(settings.ScaleX).toBe(5)
  expect(settings.ScaleY).toBe(7)
})
