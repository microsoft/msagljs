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

test('MdsLayoutSettings scales majorization iterations down to its threshold', () => {
  const settings = new MdsLayoutSettings()
  expect(settings.GetNumberOfIterationsWithMajorization(1000)).toBe(15)
  expect(settings.GetNumberOfIterationsWithMajorization(1999)).toBe(0)
  expect(settings.GetNumberOfIterationsWithMajorization(2000)).toBe(0)
  expect(settings.GetNumberOfIterationsWithMajorization(2001)).toBe(0)

  settings.CallIterationsWithMajorizationThreshold = 0
  expect(settings.GetNumberOfIterationsWithMajorization(0)).toBe(0)
})

test('MdsLayoutSettings only serializes a non-default majorization threshold', () => {
  const settings = new MdsLayoutSettings()
  expect(settings.toJSON()).not.toHaveProperty('_callIterationsWithMajorizationThreshold')

  settings.CallIterationsWithMajorizationThreshold = 1500
  const serialized = settings.toJSON()
  expect(serialized._callIterationsWithMajorizationThreshold).toBe(1500)
  expect(MdsLayoutSettings.fromJSON(serialized).CallIterationsWithMajorizationThreshold).toBe(1500)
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
