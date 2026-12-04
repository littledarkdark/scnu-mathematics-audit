import assert from "node:assert/strict";

let x = 11n;
let z = 27n;
const steps = [[x, z]];
for (let k = 0; k < 4; k += 1) {
  assert.equal((3n * x + z) % 4n, 0n);
  x = (3n * x + z) / 4n;
  const absoluteX = x < 0n ? -x : x;
  const numerator = 4n * (10n * absoluteX - 19n * x);
  assert.equal(numerator % 9n, 0n);
  z += numerator / 9n;
  steps.push([x, z]);
}
assert.deepEqual(steps, [[11n, 27n], [15n, -33n], [3n, -45n], [-9n, 71n], [11n, 27n]]);
assert.ok(29 * 2 < 7 * 9);
console.log("Case 0001: exact four-step period, with the limiting parameter inequality satisfied.");

const edges = [[0, 1], [1, 2], [0, 3], [3, 4], [0, 5], [5, 6]];
const graph = Array.from({ length: 7 }, () => []);
for (const [u, v] of edges) {
  graph[u].push(v);
  graph[v].push(u);
}
let distanceThree = 0;
for (let start = 0; start < graph.length; start += 1) {
  const distance = Array(graph.length).fill(-1);
  distance[start] = 0;
  const queue = [start];
  for (const at of queue) {
    for (const next of graph[at]) {
      if (distance[next] >= 0) continue;
      distance[next] = distance[at] + 1;
      queue.push(next);
    }
  }
  distanceThree += distance.slice(start + 1).filter(value => value === 3).length;
}
const maxDegree = Math.max(...graph.map(neighbors => neighbors.length));
assert.equal(maxDegree, 3);
assert.equal(distanceThree, 3 * (graph.length - 5));
console.log("Case 0451: maximum degree 3 and Wiener polarity index 6.");

// Multiply both sides of the low-order comparison by 12.
assert.equal(12 / 2, 6);
assert.equal(2 * (12 / 3) - 12 / 4, 5);
console.log("Case 0453: the actual value 6/12 exceeds 5/12.");
