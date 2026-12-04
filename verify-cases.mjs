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

const weights = [
  [2, 3, 5, 9],
  [3, 4, 6, 10],
  [5, 6, 8, 10],
  [9, 10, 10, 15],
];
const core = [[0, 1], [1, 2], [0, 3], [0, 4], [1, 5], [2, 6]];
const matching = Array.from({ length: 7 }, (_, i) => [i, i + 7]);
const treeEdges = [...core, ...matching];
const degree = Array(14).fill(0);
for (const [u, v] of treeEdges) {
  degree[u] += 1;
  degree[v] += 1;
}
assert.equal(Math.max(...degree), 4);
assert.equal(new Set(matching.flat()).size, 14);
assert.equal(treeEdges.reduce((sum, [u, v]) => sum + weights[degree[u]-1][degree[v]-1], 0), 96);
assert.equal(95 + weights[3][3] - weights[1][3] - weights[2][3] + weights[1][2], 96);
console.log("Case 0021: the specified matching tree gives 96 instead of the printed upper bound 95.");

function threeOctagons(position) {
  const resistance8 = (u, v) => {
    const delta = Math.abs(u - v);
    return delta * (8 - delta);
  };
  const entry = [0, 0, 0];
  const exit = [0, position, 0];
  const degree = Array(24).fill(2);
  degree[0] += 1;
  degree[8] += 1;
  degree[8 + position] += 1;
  degree[16] += 1;
  const sums8 = [0, 0, 0];
  for (let u = 0; u < 24; u += 1) {
    for (let v = u + 1; v < 24; v += 1) {
      const left = Math.floor(u / 8), right = Math.floor(v / 8);
      let r8;
      if (left === right) {
        r8 = resistance8(u % 8, v % 8);
      } else {
        r8 = 8 * (right - left) + resistance8(u % 8, exit[left]) + resistance8(entry[right], v % 8);
        for (let middle = left + 1; middle < right; middle += 1) {
          r8 += resistance8(entry[middle], exit[middle]);
        }
      }
      sums8[0] += r8;
      sums8[1] += r8 * degree[u] * degree[v];
      sums8[2] += r8 * (degree[u] + degree[v]);
    }
  }
  return sums8;
}

assert.deepEqual(threeOctagons(1), [942 * 8, 8491 * 4, 4002 * 8]);
assert.deepEqual(threeOctagons(2), [982 * 8, 4448 * 8, 4182 * 8]);
assert.ok(threeOctagons(1).every((value, i) => value < threeOctagons(2)[i]));
console.log("Case 0029: three exact Kirchhoff sums are smaller for attachment distance 1 than distance 2.");


assert.ok(25 * 13 > 4 * 72);
console.log("Case 0031: the bent and straight classes have distinct indices, so unequal multiplicities change the mean.");

function det3(matrix) {
  const [[a,b,c], [d,e,f], [g,h,i]] = matrix;
  return a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g);
}

function characteristicNumerator(n, numerator, denominator) {
  const B = [[1n, 0n, 1n], [0n, 2n*n-7n, 1n], [2n, n-3n, n-1n]];
  const scaled = B.map((row, i) => row.map((entry, j) => (i === j ? 2n*numerator : 0n) - denominator*entry));
  const determinant = det3(scaled);
  assert.equal(determinant % 2n, 0n);
  return determinant / 2n;
}
const n = 20n, denominator = 10000n, numerator = 170600n;
const corrected = characteristicNumerator(n, numerator, denominator);
const printed = corrected + 6n * denominator**3n;
assert.ok(corrected < 0n && printed > 0n);
assert.ok(numerator > (n-3n) * denominator);
assert.ok(2n*n*n-15n*n+24n > 0n);
console.log("Case 0040: the exact rational 17.06 separates the printed threshold from the true spectral radius.");


// Case 0044: determinants of the two leading walk-matrix minors.
function determinant(matrix) {
  if (matrix.length === 0) return 1n;
  return matrix[0].reduce((sum, value, column) => {
    const minor = matrix.slice(1).map(row => row.filter((_, i) => i !== column));
    return sum + (column % 2 === 0 ? value : -value) * determinant(minor);
  }, 0n);
}

for (const [size, expected] of [[5, -2n], [6, -4n]]) {
  const edges = Array.from({ length: size - 2 }, (_, i) => [i, i + 1]);
  edges.push([1, size - 1]);
  const walk = Array.from({ length: size }, () => []);
  let current = Array(size).fill(1n);
  for (let step = 0; step < size; step += 1) {
    for (let i = 0; i < size; i += 1) walk[i].push(current[i]);
    const next = Array(size).fill(0n);
    for (const [u, v] of edges) {
      next[u] += current[v];
      next[v] += current[u];
    }
    current = next;
  }
  assert.deepEqual(walk[0], walk[size - 1]);
  assert.equal(determinant(walk.slice(0, -1).map(row => row.slice(0, -1))), expected);
}
console.log("Case 0044: the exact minors certify almost controllability for both counterexamples.");

// Case 0048: the entries represent subsets of {1,2,3} in binary.
const supports = [[2, 5, 1], [5, 6, 1], [1, 1, 1]];
function combine(left, right) {
  let union = 0;
  for (let j = 0; j < 3; j += 1) {
    for (let k = 0; k < 3; k += 1) {
      if ((left & (1 << j)) && (right & (1 << k))) union |= supports[j][k];
    }
  }
  return union;
}
let columns = new Set([1, 2, 4]);
const counts = [columns.size];
for (let h = 1; h <= 6; h += 1) {
  const next = new Set();
  for (const left of columns) for (const right of columns) next.add(combine(left, right));
  columns = next;
  counts.push(columns.size);
  if (h < 6) assert.notDeepEqual([...columns], [7]);
}
assert.deepEqual(counts, [3, 4, 5, 4, 3, 2, 1]);
assert.deepEqual([...columns], [7]);
console.log("Case 0048: the specified tensor is first positive at power 6.");

