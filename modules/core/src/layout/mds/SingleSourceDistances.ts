import {Algorithm} from '../../utils/algorithm'
import {GeomEdge} from '../core/geomEdge'
import {GeomNode} from '../core/geomNode'
import {IGeomGraph} from '../initialLayout/iGeomGraph'

/** The shallow nodes of a graph with their adjacency, ignoring edge directions, stored in index form
 * so that Dijkstra can run from many sources cheaply. Edges leading outside of the shallow nodes are ignored. */
export class ShallowNodeDistances {
  readonly nodes: GeomNode[]
  readonly nodeIndex = new Map<GeomNode, number>()
  private start: Int32Array
  private neighbors: Int32Array
  private lengths: Float64Array
  private heapNodes: number[] = []
  private heapPriorities: number[] = []

  constructor(graph: IGeomGraph, length: (e: GeomEdge) => number) {
    this.nodes = Array.from(graph.shallowNodes)
    this.nodes.forEach((node, i) => this.nodeIndex.set(node, i))
    const n = this.nodes.length
    const neighbors: number[] = []
    const lengths: number[] = []
    this.start = new Int32Array(n + 1)
    for (let i = 0; i < n; i++) {
      const u = this.nodes[i]
      for (const e of u.inEdges()) this.addNeighbor(e.source, length(e), neighbors, lengths)
      for (const e of u.outEdges()) this.addNeighbor(e.target, length(e), neighbors, lengths)
      this.start[i + 1] = neighbors.length
    }
    this.neighbors = Int32Array.from(neighbors)
    this.lengths = Float64Array.from(lengths)
  }

  private addNeighbor(v: GeomNode, l: number, neighbors: number[], lengths: number[]) {
    const j = this.nodeIndex.get(v)
    if (j === undefined) return
    neighbors.push(j)
    lengths.push(l)
  }

  /** Dijkstra: returns the distances from the source to all nodes, indexed as 'nodes';
   * the distance to a node that cannot be reached is Number.POSITIVE_INFINITY */
  distancesFrom(source: number): number[] {
    const dist = new Array<number>(this.nodes.length).fill(Number.POSITIVE_INFINITY)
    if (source < 0 || source >= dist.length) return dist
    dist[source] = 0
    this.push(source, 0)
    while (this.heapNodes.length > 0) {
      const du = this.heapPriorities[0]
      const u = this.pop()
      if (du > dist[u]) continue // a stale entry
      for (let k = this.start[u]; k < this.start[u + 1]; k++) {
        const v = this.neighbors[k]
        const nl = du + this.lengths[k]
        if (nl < dist[v]) {
          dist[v] = nl
          this.push(v, nl)
        }
      }
    }
    return dist
  }

  private push(node: number, priority: number) {
    const nodes = this.heapNodes
    const prs = this.heapPriorities
    let i = nodes.length
    nodes.push(node)
    prs.push(priority)
    while (i > 0) {
      const p = (i - 1) >> 1
      if (prs[p] <= priority) break
      nodes[i] = nodes[p]
      prs[i] = prs[p]
      i = p
    }
    nodes[i] = node
    prs[i] = priority
  }

  private pop(): number {
    const nodes = this.heapNodes
    const prs = this.heapPriorities
    const top = nodes[0]
    const lastNode = nodes.pop()
    const lastPr = prs.pop()
    const n = nodes.length
    if (n > 0) {
      let i = 0
      for (;;) {
        let c = 2 * i + 1
        if (c >= n) break
        if (c + 1 < n && prs[c + 1] < prs[c]) c++
        if (prs[c] >= lastPr) break
        nodes[i] = nodes[c]
        prs[i] = prs[c]
        i = c
      }
      nodes[i] = lastNode
      prs[i] = lastPr
    }
    return top
  }
}

// Provides functionality for computing distances in a graph.
export class SingleSourceDistances extends Algorithm {
  private graph: IGeomGraph

  private source: GeomNode
  private length: (e: GeomEdge) => number
  private result: number[]

  // Dijkstra algorithm. Computes graph-theoretic distances from a node to
  // all other nodes in a graph with nonnegative edge lengths.
  // The distance between a node and itself is 0; the distance between a pair of
  // nodes for which no connecting path exists is Number.POSITIVE_INFINITY.
  constructor(graph: IGeomGraph, source: GeomNode, length: (e: GeomEdge) => number) {
    super(null) // todo: pass the canceltoken
    this.graph = graph
    this.source = source
    this.length = length
  }
  // An array of distances from the source node to all shallow nodes.
  // Nodes are indexed when iterating over them.
  public get Result(): number[] {
    return this.result
  }

  // Executes the algorithm.
  run() {
    const distances = new ShallowNodeDistances(this.graph, this.length)
    const s = distances.nodeIndex.get(this.source)
    this.result = distances.distancesFrom(s === undefined ? -1 : s)
  }
}
