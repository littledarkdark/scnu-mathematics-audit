import assert from "node:assert/strict";

function pathGraph(order) {
  const graph = Array(order + 1).fill(0);
  for (let vertex = 1; vertex < 15; vertex++) setEdge(graph, vertex, vertex + 1, true);
  return graph;
}

function setEdge(graph, first, second, present) {
  const firstBit = 1 << (first - 1);
  const secondBit = 1 << (second - 1);
  if (present) {
    graph[first] |= secondBit;
    graph[second] |= firstBit;
  } else {
    graph[first] &= ~secondBit;
    graph[second] &= ~firstBit;
  }
}

function pathVertexSets(graph, length) {
  const seen = graph.map(() => new Set());
  const results = new Set();
  function visit(vertex, used, count) {
    if (seen[vertex].has(used)) return;
    seen[vertex].add(used);
    if (count === length) {
      results.add(used);
      return;
    }
    let available = graph[vertex] & ~used;
    while (available) {
      const next = available & -available;
      available ^= next;
      visit(32 - Math.clz32(next), used | next, count + 1);
    }
  }
  for (let vertex = 1; vertex < graph.length; vertex++) visit(vertex, 1 << (vertex - 1), 1);
  return results;
}

function containsForest(graph) {
  const shortPaths = pathVertexSets(graph, 7);
  const longPaths = pathVertexSets(graph, 9);
  if (graph.length === 17) {
    const allVertices = (1 << 16) - 1;
    return [...longPaths].some(long => shortPaths.has(allVertices ^ long));
  }
  return [...longPaths].some(long => [...shortPaths].some(short => !(long & short)));
}

function upperBound(graph) {
  let allowedEdges = 105;
  for (let first = 1; first <= 15; first++) {
    for (let second = first + 2; second <= 15; second++) {
      setEdge(graph, first, second, true);
      if (containsForest(graph)) allowedEdges--;
      setEdge(graph, first, second, false);
    }
  }
  return allowedEdges;
}

const equalityGraph = Array(8).fill(0);
let equalityEdges = 0;
for (let first = 1; first <= 2; first++) {
  for (let second = first + 1; second <= 7; second++) {
    setEdge(equalityGraph, first, second, true);
    equalityEdges++;
  }
}
assert.equal(equalityEdges, 11);
assert.equal(pathVertexSets(equalityGraph, 6).size, 0);

const permitted = [];
for (let vertex = 2; vertex <= 14; vertex++) {
  const graph = pathGraph(16);
  setEdge(graph, 16, vertex, true);
  if (!containsForest(graph)) permitted.push(vertex);
}
assert.deepEqual(permitted, [2, 3, 4, 5, 7, 9, 11, 12, 13, 14]);

const counts = Array(11).fill(0);
const maxima = Array(11).fill(0);
for (let mask = 1; mask < (1 << permitted.length); mask++) {
  const neighbors = permitted.filter((_, i) => mask & (1 << i));
  if (neighbors.some((vertex, i) => i > 0 && vertex === neighbors[i - 1] + 1)) continue;
  const graph = pathGraph(16);
  for (const vertex of neighbors) setEdge(graph, 16, vertex, true);
  if (containsForest(graph)) continue;
  const degree = neighbors.length;
  counts[degree]++;
  maxima[degree] = Math.max(maxima[degree], upperBound(graph));
}
assert.deepEqual(counts, [0, 10, 33, 52, 43, 18, 3, 0, 0, 0, 0]);
assert.deepEqual(maxima, [0, 99, 94, 84, 77, 65, 52, 0, 0, 0, 0]);

const forestFreeEdgeExtensions = [];
for (let vertex = 1; vertex <= 15; vertex++) {
  const edge = pathGraph(17);
  setEdge(edge, 16, 17, true);
  setEdge(edge, 16, vertex, true);
  if (!containsForest(edge)) forestFreeEdgeExtensions.push([vertex, upperBound(edge)]);

  const threeVertexPath = pathGraph(18);
  setEdge(threeVertexPath, 16, 17, true);
  setEdge(threeVertexPath, 17, 18, true);
  setEdge(threeVertexPath, 16, vertex, true);
  assert.ok(containsForest(threeVertexPath), `Missing forest at attachment ${vertex}`);
}
assert.deepEqual(forestFreeEdgeExtensions, [[3, 82], [4, 76], [12, 76], [13, 82]]);

console.log("The seven-vertex equality graph has 11 edges and no P6.");
console.log("Feasible counts by degree:", counts.slice(1, 7));
console.log("Maximum upper bounds by degree:", maxima.slice(1, 7));
console.log("Feasible attachments of an outside edge:", forestFreeEdgeExtensions);
