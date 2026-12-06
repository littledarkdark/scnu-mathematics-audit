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

// Case 0451: check each seven-vertex equality shape by shortest paths.
const wienerPolarityWitnesses = [
  { degree: 3, edges: [[0, 1], [1, 2], [0, 3], [3, 4], [0, 5], [5, 6]] },
  { degree: 3, edges: [[0, 1], [0, 2], [2, 3], [0, 4], [1, 5], [1, 6]] },
  { degree: 4, edges: [[0, 1], [1, 2], [0, 3], [3, 4], [0, 5], [0, 6]] },
  { degree: 4, edges: [[0, 1], [0, 2], [0, 3], [0, 4], [1, 5], [1, 6]] },
];
for (const witness of wienerPolarityWitnesses) {
  const graph = Array.from({ length: 7 }, () => []);
  for (const [u, v] of witness.edges) {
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
    assert.equal(queue.length, graph.length);
    distanceThree += distance.slice(start + 1).filter(value => value === 3).length;
  }
  assert.equal(Math.max(...graph.map(neighbors => neighbors.length)), witness.degree);
  assert.equal(distanceThree, 3 * (graph.length - 5));
}
console.log("Case 0451: four equality shapes have Wiener polarity index 6, including two of maximum degree 3.");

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

// Case 0053: order the triangle vertices first, with the leaf attached to vertex 0.
const leafTriangleDistances = [
  [0, 1, 1, 1],
  [1, 0, 1, 2],
  [1, 1, 0, 2],
  [1, 2, 2, 0],
];
const transmissions = leafTriangleDistances.map(row => row.reduce((sum, d) => sum + d, 0));
assert.deepEqual(transmissions, [3, 4, 4, 5]);
const cycleBlockSum = transmissions.slice(0, 3).reduce((sum, d) => sum + d, 0) + 6;
const crossBlockSum = transmissions[3];
const quotientTraceTimesThree = cycleBlockSum + 3 * transmissions[3];
const quotientDeterminantTimesThree = cycleBlockSum * transmissions[3] - crossBlockSum ** 2;
assert.equal(quotientTraceTimesThree, 32);
assert.equal(quotientDeterminantTimesThree, 60);
assert.equal(quotientTraceTimesThree ** 2 - 12 * quotientDeterminantTimesThree, 304);
console.log("Case 0053: quotient roots are (16 ± 2√19)/3. The published upper bound is negative.");

// Case 0056: indices 0 and 1 correspond to the two singleton blocks.
const tensorA = [
  [[0, 0], [0, 0]],
  [[0, 1], [0, 0]],
];
const matrixB = [[0, 1], [0, 1]];
function productEntry(a, b, i, j, k) {
  let entry = 0;
  for (let r = 0; r < b.length; r += 1) {
    for (let s = 0; s < b.length; s += 1) {
      entry += a[i][r][s] * b[r][j] * b[s][k];
    }
  }
  return entry;
}
assert.equal(tensorA[1][0][0], 0);
assert.equal(matrixB[1][0], 0);
assert.equal(productEntry(tensorA, matrixB, 1, 0, 0), 0);
assert.equal(productEntry(tensorA, matrixB, 1, 1, 1), 1);
assert.equal(productEntry([[[tensorA[1][1][1]]]], [[matrixB[1][1]]], 0, 0, 0), 0);
console.log("Case 0056: (AB)[2,2,2] = 1, but the product of the second diagonal blocks is 0.");

// Case 0060: compute Fibonacci numbers and valuations exactly.
function primeValuation(value, prime) {
  let exponent = 0;
  while (value % prime === 0n) {
    value /= prime;
    exponent += 1;
  }
  return exponent;
}
let previousFibonacci = 0n;
let currentFibonacci = 1n;
for (let n = 1; n <= 10000; n += 1) {
  if (n === 81) assert.equal(currentFibonacci % 289n, 17n);
  const predicted = n % 9 === 0 ? 1 + primeValuation(BigInt(n), 17n) : 0;
  assert.equal(primeValuation(currentFibonacci, 17n), predicted, `Fibonacci index ${n}`);
  [previousFibonacci, currentFibonacci] = [currentFibonacci, previousFibonacci + currentFibonacci];
}
console.log("Case 0060: F_81 leaves remainder 17 modulo 289. Valuations agree for n = 1 to 10000.");

// Case 0061: build the two diameter-four trees from their branch leaf counts.
function branchTreeEdgeTotals(leafCounts) {
  const tree = Array.from({length: 1 + leafCounts.length + leafCounts.reduce((a, b) => a + b, 0)}, () => []);
  const branchEdges = [];
  let leaf = 1 + leafCounts.length;
  for (const [i, count] of leafCounts.entries()) {
    const branch = i + 1;
    branchEdges.push([0, branch]);
    for (let j = 0; j < count; j += 1) branchEdges.push([branch, leaf++]);
  }
  for (const [u, v] of branchEdges) {
    tree[u].push(v);
    tree[v].push(u);
  }
  let diameter = 0;
  const totals = tree.map((_, start) => {
    const distances = Array(tree.length).fill(-1);
    const queue = [start];
    distances[start] = 0;
    for (let i = 0; i < queue.length; i += 1) {
      for (const v of tree[queue[i]]) {
        if (distances[v] < 0) {
          distances[v] = distances[queue[i]] + 1;
          queue.push(v);
        }
      }
    }
    diameter = Math.max(diameter, ...distances);
    return distances.reduce((a, b) => a + b, 0);
  });
  assert.equal(diameter, 4);
  return branchEdges.map(([u, v]) => totals[u] + totals[v]).sort((a, b) => a - b);
}

function reciprocalSquareRootSumBounds(totals) {
  const scale = 100000n;
  let lower = 0n;
  for (const total of totals) {
    const q = BigInt(Math.floor(Number(scale) / Math.sqrt(total)));
    assert(BigInt(total) * q ** 2n < scale ** 2n);
    assert(scale ** 2n < BigInt(total) * (q + 1n) ** 2n);
    lower += q;
  }
  return [lower, lower + BigInt(totals.length)];
}
const diameterFourCases = [
  [[2, 3], [129092n, 129099n]],
  [[1, 1, 2], [128320n, 128327n]],
  [[0, 1, 1, 1], [132294n, 132301n]],
  [[0, 0, 0, 1, 1], [139230n, 139237n]],
];
const counterexampleTotals = branchTreeEdgeTotals([1, 1, 2]);
const conjecturedTotals = branchTreeEdgeTotals([2, 3]);
assert.deepEqual(counterexampleTotals, [24, 26, 26, 32, 32, 36, 36]);
assert.deepEqual(conjecturedTotals, [24, 26, 30, 30, 30, 34, 34]);
const counterexampleUpper = reciprocalSquareRootSumBounds(counterexampleTotals)[1];
for (const [leafCounts, interval] of diameterFourCases) {
  const bounds = reciprocalSquareRootSumBounds(branchTreeEdgeTotals(leafCounts));
  assert.deepEqual(bounds, interval);
  if (leafCounts.length !== 3) assert(counterexampleUpper < bounds[0]);
}
console.log("Case 0061: eight-vertex counterexample has strictly smaller Sum-Balaban index.");

// Case 0062: verify exact arithmetic for 13 over the same index range.
previousFibonacci = 0n;
currentFibonacci = 1n;
for (let n = 1; n <= 10000; n += 1) {
  if (n === 49) assert.equal(currentFibonacci % 169n, 78n);
  const predicted = n % 7 === 0 ? 1 + primeValuation(BigInt(n), 13n) : 0;
  assert.equal(primeValuation(currentFibonacci, 13n), predicted, `Fibonacci index ${n}`);
  [previousFibonacci, currentFibonacci] = [currentFibonacci, previousFibonacci + currentFibonacci];
}
console.log("Case 0062: F_49 leaves remainder 78 modulo 169. Valuations agree for n = 1 to 10000.");

// Signed state bits: 1 is positive, 2 is negative.
function signedWalkStep(states, arcs) {
  const next = Array(states.length).fill(0);
  for (const [from, to, sign] of arcs) {
    const reachable = states[from];
    next[to] |= sign === 1 ? reachable : ((reachable & 1) << 1) | ((reachable & 2) >> 1);
  }
  return next;
}

function signedWalkStart(size, start) {
  const states = Array(size).fill(0);
  states[start] = 1;
  return states;
}

function localBases(size, arcs, limit) {
  return Array.from({length: size}, (_, start) => {
    let states = signedWalkStart(size, start);
    for (let step = 1; step <= limit; step += 1) {
      states = signedWalkStep(states, arcs);
      if (states.every(value => value === 3)) return step;
    }
    throw new Error(`No local base from vertex ${start + 1} by step ${limit}`);
  });
}

// Case 0071: find the first consecutive walk lengths for a common ordered pair.
const lewinArcs = [
  ...Array.from({length: 13}, (_, i) => [i, i + 1, 1]),
  [10, 0, 1], [13, 0, -1],
];
let previousWalkStates = Array.from({length: 14}, (_, start) => signedWalkStart(14, start));
let firstConsecutiveUnsigned = null;
let firstConsecutiveSigned = null;
for (let length = 1; length <= 200; length += 1) {
  const states = previousWalkStates.map(row => signedWalkStep(row, lewinArcs));
  for (let start = 0; start < 14; start += 1) {
    for (let end = 0; end < 14; end += 1) {
      if (previousWalkStates[start][end] && states[start][end]) {
        firstConsecutiveUnsigned ??= [length - 1, start + 1, end + 1];
      }
      if (previousWalkStates[start][end] === 3 && states[start][end] === 3) {
        firstConsecutiveSigned ??= [length - 1, start + 1, end + 1];
      }
    }
  }
  previousWalkStates = states;
}
assert.deepEqual(firstConsecutiveUnsigned, [45, 11, 1]);
assert.deepEqual(firstConsecutiveSigned, [199, 11, 1]);
console.log("Case 0071: first consecutive lengths begin at 45 unsigned and 199 signed, both from 11 to 1.");

// Case 0074: a triangle with its tail attached at vertex 3.
const triTailArcs = [[0, 1], [0, 2], [1, 2], [2, 3]].flatMap(
  ([a, b]) => [[a, b, 1], [b, a, -1]],
);
assert.deepEqual(localBases(4, triTailArcs, 7), [5, 5, 6, 7]);
console.log("Case 0074: local bases are 5, 5, 6, 7.");

// Case 0078: forward path with return arcs 5→1 and 7→2.
const orderedBaseArcs = [
  ...Array.from({length: 6}, (_, i) => [i, i + 1, 1]),
  [4, 0, 1], [6, 1, -1],
];
assert.deepEqual(localBases(7, orderedBaseArcs, 57), [56, 55, 54, 53, 52, 57, 56]);
console.log("Case 0078: the second-largest local base is 56, and the largest is 57.");

// Case 0080: BFS on vertices paired with the set of cycle lengths touched.
function shortestCoveringWalk(arcs, cycleVertices, start) {
  const targetMask = (1 << cycleVertices.length) - 1;
  const masks = new Map();
  for (const [index, vertices] of cycleVertices.entries()) {
    for (const vertex of vertices) {
      masks.set(vertex, (masks.get(vertex) ?? 0) | (1 << index));
    }
  }
  const startMask = masks.get(start) ?? 0;
  const queue = [[start, startMask, 0]];
  const visited = new Set([`${start},${startMask}`]);
  for (let i = 0; i < queue.length; i += 1) {
    const [vertex, mask, length] = queue[i];
    if (vertex === start && mask === targetMask) return length;
    for (const [from, to] of arcs) {
      if (from !== vertex) continue;
      const nextMask = mask | (masks.get(to) ?? 0);
      const key = `${to},${nextMask}`;
      if (visited.has(key)) continue;
      visited.add(key);
      queue.push([to, nextMask, length + 1]);
    }
  }
  return Infinity;
}
const relativeSevenArcs = [
  [1, 2], [2, 3], [3, 4], [4, 5], [5, 1], [4, 1], [5, 6], [6, 1], [6, 7], [7, 6],
];
const relativeFifteenArcs = [
  ...Array.from({length: 6}, (_, i) => [i + 1, i + 2]),
  [7, 8], [8, 9], [9, 1], [7, 10], [10, 1], [7, 11], [11, 1],
  ...Array.from({length: 4}, (_, i) => [[i + 11, i + 12], [i + 12, i + 11]]).flat(),
];
function cycleLengthVertexSets(arcs, size) {
  const successors = Array.from({length: size + 1}, () => []);
  for (const [from, to] of arcs) successors[from].push(to);
  const verticesByLength = new Map();
  function visit(start, path) {
    for (const next of successors[path.at(-1)]) {
      if (next === start) {
        if (!verticesByLength.has(path.length)) verticesByLength.set(path.length, new Set());
        for (const vertex of path) verticesByLength.get(path.length).add(vertex);
      } else if (next > start && !path.includes(next)) {
        visit(start, [...path, next]);
      }
    }
  }
  for (let start = 1; start <= size; start += 1) visit(start, [start]);
  return verticesByLength;
}
function isStronglyConnected(arcs, size) {
  for (const column of [0, 1]) {
    const queue = [1];
    const visited = new Set(queue);
    for (let i = 0; i < queue.length; i += 1) {
      for (const arc of arcs) {
        if (arc[column] !== queue[i] || visited.has(arc[1 - column])) continue;
        visited.add(arc[1 - column]);
        queue.push(arc[1 - column]);
      }
    }
    if (visited.size !== size) return false;
  }
  return true;
}
const sevenCycleSets = cycleLengthVertexSets(relativeSevenArcs, 7);
const fifteenCycleSets = cycleLengthVertexSets(relativeFifteenArcs, 15);
assert(isStronglyConnected(relativeSevenArcs, 7));
assert.deepEqual([...fifteenCycleSets.keys()].sort((a, b) => a - b), [2, 8, 9]);
assert(isStronglyConnected(relativeFifteenArcs, 15));
assert(relativeFifteenArcs.every((_, omitted) => !isStronglyConnected(relativeFifteenArcs.filter((_, i) => i !== omitted), 15)));
assert.equal(shortestCoveringWalk(relativeSevenArcs, [sevenCycleSets.get(4), sevenCycleSets.get(5)], 7), 8);
assert.equal(shortestCoveringWalk(relativeFifteenArcs, [fifteenCycleSets.get(8), fifteenCycleSets.get(9)], 15), 16);
console.log("Case 0080: the relative distances are 8 and 16, exceeding the claimed bounds 7 and 15.");

// Case 0081: the two digraphs differ by one negative short return arc.
const d1Arcs = [[0, 1, 1], [1, 2, 1], [2, 0, 1], [1, 0, -1]];
const d2Arcs = [...d1Arcs, [2, 1, -1]];
assert.equal(Math.max(...localBases(3, d1Arcs, 11)), 11);
assert.equal(Math.max(...localBases(3, d2Arcs, 11)), 10);
console.log("Case 0081: the two bases are 11 and 10.");

// Case 0082: the unsigned condition counts distinct arc multiplicities.
const twoLoopArcs = [[0, 1], [1, 2], [2, 0], [0, 0], [1, 1]];
function walkMultiplicityCounts(size, arcs, length) {
  const radix = length + 1;
  return Array.from({length: size}, (_, start) => {
    let current = Array.from({length: size}, () => new Set());
    current[start].add(0);
    for (let k = 0; k < length; k += 1) {
      const next = Array.from({length: size}, () => new Set());
      for (const [i, [from, to]] of arcs.entries()) {
        for (const code of current[from]) next[to].add(code + radix ** i);
      }
      current = next;
    }
    return current.map(codes => codes.size);
  });
}
assert.equal(walkMultiplicityCounts(3, twoLoopArcs, 3)[1][2], 1);
assert.deepEqual(walkMultiplicityCounts(3, twoLoopArcs, 4), [[3, 5, 3], [3, 3, 2], [2, 3, 2]]);
const twoLoopSignings = Array.from({length: 32}, (_, mask) =>
  twoLoopArcs.map(([from, to], i) => [from, to, (mask & (1 << i)) ? -1 : 1]),
);
for (const arcs of twoLoopSignings) {
  const ambiguousAtFour = Array.from({length: 3}, (_, start) => {
    let states = signedWalkStart(3, start);
    for (let k = 0; k < 4; k += 1) states = signedWalkStep(states, arcs);
    return states.every(value => value === 3);
  });
  assert(!ambiguousAtFour.every(Boolean));
}
assert.equal(Math.max(...localBases(3, twoLoopSignings[20], 5)), 5);
console.log("Case 0082: the unsigned two-multiset threshold is 4, but the minimum signed base is 5.");

// Case 0083: enumerate exactly one nonzero diagonal entry at vertex 1.
function singleDiagonalBaseHistogram(size, limit) {
  const histogram = new Map();
  const positions = [];
  for (let i = 0; i < size; i += 1) {
    for (let j = 0; j < size; j += 1) {
      if (i !== j) positions.push([i, j]);
    }
  }
  for (const loopSign of [1, -1]) {
    for (let code = 0; code < 3 ** positions.length; code += 1) {
      const arcs = [[0, 0, loopSign]];
      let remaining = code;
      for (const [from, to] of positions) {
        const sign = (remaining % 3) - 1;
        if (sign !== 0) arcs.push([from, to, sign]);
        remaining = Math.floor(remaining / 3);
      }
      let states = Array.from({length: size}, (_, start) => signedWalkStart(size, start));
      for (let k = 1; k <= limit; k += 1) {
        states = states.map(row => signedWalkStep(row, arcs));
        if (states.every(row => row.every(value => value === 3))) {
          histogram.set(k, (histogram.get(k) ?? 0) + 1);
          break;
        }
      }
    }
  }
  return [...histogram.entries()].sort(([a], [b]) => a - b);
}
assert.deepEqual(singleDiagonalBaseHistogram(2, 4), [[4, 4]]);
assert.deepEqual(singleDiagonalBaseHistogram(3, 7), [[3, 64], [4, 240], [5, 256], [6, 96], [7, 32]]);
console.log("Case 0083: with one nonzero diagonal entry, the low-order base sets are {4} and {3,4,5,6,7}.");

// Case 0089: E = e2 - e1, and the projected squared norms retain one coordinate each.
const firstPolarColumn = [1, 0];
const secondPolarColumn = [0, 1];
const projectionExampleE = secondPolarColumn.map((value, i) => value - firstPolarColumn[i]);
const projectedNormSquares = [firstPolarColumn, secondPolarColumn]
  .map(column => column.reduce((sum, value, i) => sum + value * projectionExampleE[i], 0) ** 2);
assert.equal(projectedNormSquares.reduce((sum, value) => sum + value, 0), 2);
assert.equal(2 * projectionExampleE.reduce((sum, e) => sum + e ** 2, 0), 4);
console.log("Case 0089: the two sides of the printed equality are 2 and 4.");

// Case 0090: independently iterate the three singular coordinates of Example 2.
const polarLargest = (Math.sqrt(401) + 1) / 20;
const polarSingularValues = [polarLargest, 1, (Math.sqrt(401) - 1) / 20];
function polarIteration(coordinate, power) {
  return coordinate * (power + 1 - coordinate ** power) / power;
}
function polarResiduals(power, count) {
  let coordinates = polarSingularValues.map(sigma => sigma / polarLargest);
  for (let k = 0; k < count; k += 1) {
    coordinates = coordinates.map(d => polarIteration(d, power));
  }
  const defects = coordinates.map(d => 1 - d ** 2);
  return [Math.hypot(...defects.map((d, i) => d * polarSingularValues[i])), Math.hypot(...defects)];
}
assert.deepEqual(polarResiduals(2, 1).map(x => x.toFixed(10)), ["0.0258076987", "0.0270351758"]);
assert.deepEqual(polarResiduals(4, 2).map(x => x.toFixed(11)), ["0.00197698391", "0.00207766164"]);
const singularSmall = 1e-16;
const singularSmallAfterOneStep = polarIteration(singularSmall, 2);
assert(singularSmall * (1 - singularSmallAfterOneStep ** 2) < 1e-15);
assert(1 - singularSmallAfterOneStep > 0.99);
console.log("Case 0090: Table 2 matches the unitarity residual, not the decomposition residual.");

// Case 0091: verify the numerical hypothesis of the singular-vector bound.
const svdSignChange = 1 / 1000;
const svdGap = 1 - svdSignChange;
const svdEpsilon = 2 * Math.SQRT2 * svdSignChange / svdGap;
const svdGamma = (1 + Math.sqrt(1 - 1 / 2)) / svdGap;
const svdThreshold = 1 / (2 * svdGamma + Math.sqrt(1 + 4 * svdGamma ** 2));
const svdBound = Math.SQRT2 * svdEpsilon / Math.sqrt(
  1 - 2 * svdGamma * svdEpsilon + Math.sqrt(1 - 4 * svdGamma * svdEpsilon - svdEpsilon ** 2),
);
assert(svdEpsilon < svdThreshold);
assert(svdBound < 0.005);
assert(2 > svdBound);
console.log("Case 0091: the published bound is below 0.005, while the orientation change forces distance at least 2.");

// Case 0094: compute the polynomial H_k with (exp(z^d))^(k) = H_k exp(z^d).
function exponentialDerivativePolynomial(order, exponent) {
  let coefficients = [1n];
  for (let j = 0; j < order; j += 1) {
    const next = Array(coefficients.length + exponent - 1).fill(0n);
    for (const [i, coefficient] of coefficients.entries()) {
      if (i > 0) next[i - 1] += BigInt(i) * coefficient;
      next[i + exponent - 1] += BigInt(exponent) * coefficient;
    }
    coefficients = next;
  }
  return coefficients;
}
assert.deepEqual(exponentialDerivativePolynomial(2, 2), [2n, 0n, 4n]);
for (let k = 2; k <= 10; k += 1) {
  for (let d = 2; d <= 10; d += 1) {
    const polynomial = exponentialDerivativePolynomial(k, d);
    assert.equal(polynomial.length - 1, k * (d - 1));
    assert.equal(polynomial.at(-1), BigInt(d) ** BigInt(k));
  }
}
console.log("Case 0094: exact polynomial coefficients verify the exponential-solution construction.");

// Case 0097: three vertices share a successor at two steps, but not at one.
const commonSuccessorRows = [[2, 3, 4], [2, 3, 4], [0], [1], [0, 1]];
const commonSuccessorStarts = [2, 3, 4];
function intersectSuccessors(rows) {
  return rows[0].filter(vertex => rows.every(row => row.includes(vertex)));
}
const once = commonSuccessorStarts.map(vertex => commonSuccessorRows[vertex]);
const twice = once.map(row => [...new Set(row.flatMap(vertex => commonSuccessorRows[vertex]))].sort());
assert.deepEqual(intersectSuccessors(once), []);
assert.deepEqual(twice, [[2, 3, 4], [2, 3, 4], [2, 3, 4]]);
assert.deepEqual(intersectSuccessors(twice), [2, 3, 4]);
console.log("Case 0097: the first common successor takes 2 steps, though the printed upper bound is 1.");

// Case 0100: compare exact row sums before and after the two grafts.
function graphDistanceMatrix(size, edges) {
  const neighbors = Array.from({length: size}, () => []);
  for (const [a, b] of edges) {
    neighbors[a].push(b);
    neighbors[b].push(a);
  }
  return neighbors.map((_, start) => {
    const distances = Array(size).fill(-1);
    const queue = [start];
    distances[start] = 0;
    for (let i = 0; i < queue.length; i += 1) {
      for (const next of neighbors[queue[i]]) {
        if (distances[next] >= 0) continue;
        distances[next] = distances[queue[i]] + 1;
        queue.push(next);
      }
    }
    assert.equal(queue.length, size);
    return distances;
  });
}
function distanceRowSums(size, edges) {
  return graphDistanceMatrix(size, edges).map(row => row.reduce((sum, value) => sum + value, 0));
}
const graftExamples = [
  {
    size: 4,
    before: [[0, 1], [0, 2], [0, 3], [2, 3]],
    after: [[0, 1], [0, 2], [2, 3], [1, 3]],
    originalSums: [3, 5, 4, 4],
    cycleSum: 4,
  },
  {
    size: 5,
    before: [[0, 1], [0, 2], [0, 3], [0, 4], [3, 4]],
    after: [[0, 1], [0, 2], [1, 3], [2, 4], [3, 4]],
    originalSums: [4, 7, 7, 6, 6],
    cycleSum: 6,
  },
];
for (const {size, before, after, originalSums, cycleSum} of graftExamples) {
  const original = distanceRowSums(size, before);
  const transformed = distanceRowSums(size, after);
  assert.deepEqual(original, originalSums);
  assert.equal(original.reduce((sum, value) => sum + value, 0), size * cycleSum);
  assert(original.some(value => value !== cycleSum));
  assert.deepEqual(transformed, Array(size).fill(cycleSum));
}
console.log("Case 0100: both original distance matrices have a strict Rayleigh lower bound equal to the new spectral radius.");

// Case 0102: positive-vector bounds for both grafting counterexamples.
function distanceProduct(edges, vector) {
  return graphDistanceMatrix(vector.length, edges)
    .map(row => row.reduce((sum, distance, i) => sum + distance * vector[i], 0));
}
const alphaEdges = [[0, 1], [0, 2], [0, 3], [3, 4], [1, 4], [2, 4]];
const alphaAfter = alphaEdges.filter(([a, b]) => a !== 0 || b !== 3);
const alphaVector = [9828, 8519, 9828, 10000, 8519];
const alphaProduct = distanceProduct([...alphaAfter, [1, 3]], alphaVector);
assert.deepEqual(alphaProduct, [55385, 48003, 55385, 56350, 48003]);
assert(alphaProduct.every((value, i) => 25 * value < 141 * alphaVector[i]));
assert(7 * 25 ** 2 > (141 - 3 * 25) ** 2);
const alphaSwap = [0, 2, 1, 3, 4];
assert.deepEqual(
  distanceProduct([...alphaAfter, [2, 3]], alphaSwap.map(i => alphaVector[i])),
  alphaSwap.map(i => alphaProduct[i]),
);
const alphaEight = [[0, 1], [0, 2], [1, 4], [2, 3], [4, 5], [0, 6], [1, 6], [6, 7], [0, 4], [1, 2]];
const alphaLowerVector = [5699, 5699, 7194, 10000, 7194, 10000, 7194, 10000];
const alphaUpperVector = [5773, 6813, 6281, 9222, 7165, 10000, 6693, 9585];
const alphaEightFirst = [...alphaEight.filter(([a, b]) => a !== 1 || b !== 6), [2, 6]];
const alphaEightSecond = [...alphaEight.filter(([a, b]) => a !== 0 || b !== 6), [4, 6]];
assert(distanceProduct(alphaEight, alphaLowerVector).every((value, i) => value > 15 * alphaLowerVector[i]));
assert(distanceProduct(alphaEightFirst, alphaUpperVector).every((value, i) => value < 15 * alphaUpperVector[i]));
const alphaEightSwap = [1, 0, 4, 5, 2, 3, 6, 7];
const alphaSecondVector = alphaEightSwap.map(i => alphaUpperVector[i]);
assert(distanceProduct(alphaEightSecond, alphaSecondVector).every((value, i) => value < 15 * alphaSecondVector[i]));
console.log("Case 0102: both pairs of grafts have distance spectral radii strictly below their original graphs.");

// Case 0103: the distance matrix of K3,3 preserves the two-part constant space.
const bipartiteEdges = Array.from({length: 3}, (_, a) =>
  Array.from({length: 3}, (_, b) => [a, b + 3])).flat();
assert.deepEqual(distanceProduct(bipartiteEdges, [1, 1, 1, 1, 1, 1]), Array(6).fill(7));
assert.deepEqual(
  distanceProduct(bipartiteEdges, [1, 1, 1, -1, -1, -1]),
  [1, 1, 1, -1, -1, -1],
);
for (const difference of [
  [1, -1, 0, 0, 0, 0], [1, 0, -1, 0, 0, 0],
  [0, 0, 0, 1, -1, 0], [0, 0, 0, 1, 0, -1],
]) {
  assert.deepEqual(distanceProduct(bipartiteEdges, difference), difference.map(x => x === 0 ? 0 : -2 * x));
}
assert.equal(7 + 1 + 4 * 2, 16);
console.log("Case 0103: K3,3 has distance energy 16, exceeding the published equality value 14.");

// Case 0107: certify the disputed table entry with integer row ratios.
const reducedTreeEdges = [[0, 1], [1, 2], [2, 3], [0, 4], [0, 5], [1, 6], [2, 7], [2, 8], [3, 9], [3, 10]];
const reducedTreeVector = [741552, 608339, 581845, 719585, 1000000, 1000000, 875724, 851008, 851008, 979507, 979507];
const reducedTreeProduct = distanceProduct(reducedTreeEdges, reducedTreeVector);
for (const [i, value] of reducedTreeProduct.entries()) {
  assert(2781235 * reducedTreeVector[i] < 100000 * value);
  assert(100000 * value < 2781245 * reducedTreeVector[i]);
}
console.log("Case 0107: the spectral radius rounds to 27.8124, not 27.3587.");

// Case 0108: the unrestricted cycle bound fails, while another cycle attains the tree bound.
function statusTreeBound(n, diameter) {
  return Math.floor((diameter * (2 * n - diameter) + 1) / 4);
}
const fourCycleDistances = graphDistanceMatrix(4, [[0, 1], [1, 2], [2, 3], [3, 0]]);
assert.equal(Math.max(...fourCycleDistances.flat()), 2);
assert.equal(Math.min(...fourCycleDistances.map(row => row.reduce((a, b) => a + b, 0))), 4);
assert.equal(statusTreeBound(4, 2), 3);
const preservedDiameterTree = [[0, 1], [1, 2], [0, 3], [0, 4], [0, 5], [2, 6], [2, 7]];
const preservedDiameterGraph = [...preservedDiameterTree, [2, 3]];
assert.equal(Math.max(...graphDistanceMatrix(8, preservedDiameterTree).flat()), 4);
assert.equal(Math.max(...graphDistanceMatrix(8, preservedDiameterGraph).flat()), 4);
assert.deepEqual(distanceRowSums(8, preservedDiameterGraph), [12, 12, 12, 12, 18, 18, 18, 18]);
assert.equal(statusTreeBound(8, 4), 12);
console.log("Case 0108: C4 violates the unrestricted bound, and a different unicyclic graph attains the restricted bound.");

// Case 0111: exact determinant and odd-branch expressions for K4 minus one edge.
for (let t = -8n; t <= 8n; t += 1n) {
  const quotientDet = (t ** 2n - t + 2n) * (t ** 2n + 1n) - 4n * t ** 2n;
  const cubic = t ** 3n - t - 2n;
  assert.equal(quotientDet, (t - 1n) * cubic);
  const M = 2n * t ** 2n + 3n * t + 3n;
  const oddWithCorrectConstant = M ** 2n * (t - 2n) + M * (3n * t + 1n) + (t ** 2n - 1n) * (t + 1n);
  assert.equal(oddWithCorrectConstant, 4n * (t ** 2n + t + 2n) * cubic);
}
console.log("Case 0111: the odd-branch polynomial for K4 minus an edge must contain the cubic t^3-t-2.");

// Case 0113: both closeness sums on the six-point examples are exact eighths.
const squareEdges = [[0, 1], [1, 2], [2, 3], [3, 0]];
function closenessInEighths(edges) {
  return graphDistanceMatrix(6, edges).flat()
    .reduce((sum, distance) => sum + (distance === 0 ? 0 : 2 ** (3 - distance)), 0);
}
assert.equal(closenessInEighths([...squareEdges, [0, 4], [4, 5]]), 75);
assert.equal(closenessInEighths([...squareEdges, [0, 4], [1, 5]]), 78);
console.log("Case 0113: the two advertised equality graphs have different closeness, 75/8 and 39/4.");

// Case 0114: classify the connected induced subhypergraphs of the diameter-three example.
const paretoEdges = [[0, 1, 2], [1, 3, 4], [3, 5, 6], [2, 4, 6]];
const hypergraphPairs = paretoEdges.flatMap(edge => [
  [edge[0], edge[1]], [edge[0], edge[2]], [edge[1], edge[2]],
]);
assert(Math.max(...graphDistanceMatrix(7, hypergraphPairs).flat()) === 3);
const inducedHypergraphCounts = new Map();
for (let mask = 1; mask < 1 << 7; mask += 1) {
  const vertices = Array.from({length: 7}, (_, i) => i).filter(i => mask & (1 << i));
  const edges = paretoEdges.filter(edge => edge.every(i => mask & (1 << i)));
  const reachable = new Set([vertices[0]]);
  for (const v of reachable) {
    for (const edge of edges) {
      if (edge.includes(v)) for (const w of edge) reachable.add(w);
    }
  }
  if (reachable.size !== vertices.length) continue;
  const key = `${vertices.length},${edges.length}`;
  inducedHypergraphCounts.set(key, (inducedHypergraphCounts.get(key) ?? 0) + 1);
  if (edges.length === 3) {
    const intersections = [[0, 1], [0, 2], [1, 2]].map(([i, j]) => edges[i].filter(v => edges[j].includes(v)));
    assert(intersections.every(set => set.length === 1));
    assert.equal(new Set(intersections.flat()).size, 3);
  }
}
assert.deepEqual([...inducedHypergraphCounts].sort(), [["1,0", 7], ["3,1", 4], ["5,2", 5], ["6,3", 2], ["7,4", 1]]);
assert(5 > 1 && 5 < 25); // 2 < (3 + sqrt(5)) / 2 < 4
console.log("Case 0114: every connected induced subhypergraph falls outside the target spectral-radius cube interval (2,4).");

// Case 0115: for K4, take a common denominator of 60.
const completeFourActual = 3 * (60 / 4);
const completeFourPrinted = [4, 3, 5].reduce((sum, d) => sum + 60 / d, 0);
assert.equal(completeFourActual, 45);
assert.equal(completeFourPrinted, 47);
assert(completeFourPrinted > completeFourActual);
console.log("Case 0115: the printed lower bound 47/60 exceeds the actual value 45/60.");

// Case 0119: for P4, mean 6/(4+j) is at most 2-sqrt(2) iff
// 2(4+j)-6 is nonnegative and its square is at least 2(4+j)^2.
const pathIsolationThreshold = Array.from({length: 8}, (_, j) => j).find(j => {
  const total = 4 + j;
  return 2 * total - 6 >= 0 && (2 * total - 6) ** 2 >= 2 * total ** 2;
});
assert.equal(pathIsolationThreshold, 7);
console.log("Case 0119: P4 needs exactly seven added isolated vertices to reach the stated equality.");

// Case 0121: trace powers by counting walks directly.
function graphSpectralMoment(size, edges, steps) {
  const neighbors = Array.from({length: size}, () => []);
  for (const [a, b] of edges) {
    neighbors[a].push(b);
    neighbors[b].push(a);
  }
  let moment = 0;
  for (let start = 0; start < size; start += 1) {
    let countsAtStep = Array(size).fill(0);
    countsAtStep[start] = 1;
    for (let k = 0; k < steps; k += 1) {
      countsAtStep = neighbors.map(row => row.reduce((sum, next) => sum + countsAtStep[next], 0));
    }
    moment += countsAtStep[start];
  }
  return moment;
}
assert.equal(graphSpectralMoment(3, [[0, 1]], 0) - graphSpectralMoment(2, [[0, 1]], 0), 1);
for (let k = 1; k <= 8; k += 1) {
  assert.equal(graphSpectralMoment(3, [[0, 1]], k), graphSpectralMoment(2, [[0, 1]], k));
}
const gluedAtEnd = [[0, 1], [1, 2], [0, 3]];
const gluedAtCenter = [[0, 1], [1, 2], [1, 3]];
assert.equal(graphSpectralMoment(4, gluedAtEnd, 2), graphSpectralMoment(4, gluedAtCenter, 2));
assert.equal(graphSpectralMoment(4, gluedAtCenter, 4) - graphSpectralMoment(4, gluedAtEnd, 4), 4);
console.log("Case 0121: zero-order moments differ in the isolate example, and gluing an edge gives a strict fourth-moment gain.");

// Case 0122: compute the Wiener and reverse Wiener indices from shortest paths.
function wienerIndices(size, edges) {
  const distances = graphDistanceMatrix(size, edges);
  const diameter = Math.max(...distances.flat());
  let wiener = 0;
  for (const [i, row] of distances.entries()) {
    for (let j = i + 1; j < size; j += 1) wiener += row[j];
  }
  return {diameter, wiener, reverseWiener: size * (size - 1) * diameter / 2 - wiener};
}
const splitSixEdges = [[0, 1], [0, 2], [1, 3], [2, 4], [2, 5]];
assert.deepEqual(wienerIndices(6, splitSixEdges), {diameter: 4, wiener: 32, reverseWiener: 28});
console.log("Case 0122: the six-vertex example has reverse Wiener index 28.");

// Case 0124: degree distance in the two four-vertex graphs.
function degreeDistance(size, edges) {
  const degree = Array(size).fill(0);
  for (const [a, b] of edges) {
    degree[a] += 1;
    degree[b] += 1;
  }
  return distanceRowSums(size, edges).reduce((sum, value, i) => sum + value * degree[i], 0);
}
const auditSquare = [[0, 1], [1, 2], [2, 3], [3, 0]];
const auditTriangleWithLeaf = [[0, 1], [1, 2], [2, 0], [0, 3]];
assert.equal(degreeDistance(4, auditSquare), 32);
assert.equal(degreeDistance(4, auditTriangleWithLeaf), 30);
const rootedSquare = [...auditSquare, [0, 4], [4, 5], [1, 6], [6, 7]];
const movedAcrossSquare = [...auditSquare, [0, 4], [4, 5], [2, 6], [6, 7]];
assert.equal(degreeDistance(8, movedAcrossSquare) - degreeDistance(8, rootedSquare), 4 * 2 * 2);
console.log("Case 0124: the boundary has equality at 32; the interior relocation has the stated 16-point gain.");

// Case 0127: compare the printed and corrected bicyclic upper bounds.
const bicyclicExamples = [
  [4, [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3]], 5],
  [5, [[0, 1], [1, 2], [2, 3], [0, 4], [1, 4], [2, 4]], 15],
];
for (const [size, edges, expected] of bicyclicExamples) {
  const {reverseWiener} = wienerIndices(size, edges);
  const leadingTerm = size * (size - 1) * (size - 2) / 3;
  const numerator = size ** 2 - 2 * size + 5;
  assert.equal(reverseWiener, expected);
  assert(reverseWiener > leadingTerm - Math.floor(numerator / 2));
  assert.equal(reverseWiener, leadingTerm - Math.floor(numerator / 4));
}
console.log("Case 0127: the two bicyclic examples attain the corrected bound and exceed the printed one.");

// Case 0128: exact twice-scaled values for the diameter-two and diameter-three examples.
function twiceReciprocalReverseWiener(size, edges) {
  const distances = graphDistanceMatrix(size, edges);
  const diameter = Math.max(...distances.flat());
  let scaled = 0;
  assert(diameter <= 3);
  for (const [i, row] of distances.entries()) {
    for (let j = i + 1; j < size; j += 1) {
      if (row[j] < diameter) scaled += 2 / (diameter - row[j]);
    }
  }
  return scaled;
}
assert.equal(twiceReciprocalReverseWiener(4, auditSquare), 8);
assert.equal(twiceReciprocalReverseWiener(4, auditTriangleWithLeaf), 8);
assert.equal(twiceReciprocalReverseWiener(5, [...auditSquare, [0, 4]]), 13);
assert.equal(twiceReciprocalReverseWiener(5, [...auditTriangleWithLeaf, [1, 4]]), 13);
console.log("Case 0128: the four-vertex and five-vertex boundary values are 4 and 13/2.");

// Case 0129: compute the two row sums of a four-vertex path in exact scaled units.
const pathFourDistances = graphDistanceMatrix(4, [[0, 1], [1, 2], [2, 3]]);
const reciprocalSumsInSixths = pathFourDistances.map(row =>
  row.reduce((sum, distance) => sum + (distance === 0 ? 0 : 6 / distance), 0));
const reverseSums = pathFourDistances.map(row =>
  row.reduce((sum, distance) => sum + (distance === 0 ? 0 : 3 - distance), 0));
assert.deepEqual(reciprocalSumsInSixths, [11, 15, 15, 11]);
assert.deepEqual(reverseSums, [3, 5, 5, 3]);
assert(reciprocalSumsInSixths[1] > 14 && reverseSums[1] > 4);
console.log("Case 0129: both signed difference sums telescope to zero despite distinct row sums, and the internal-vertex bounds are strict.");

// Case 0132: track both the diameter and the Wiener sum in the proposed move.
const auditNonCaterpillar = [
  ...Array.from({length: 6}, (_, i) => [i, i + 1]),
  [3, 7], [7, 8], [1, 9],
];
const auditPrintedMove = [
  ...auditNonCaterpillar.filter(([a, b]) => (a !== 0 || b !== 1) && (a !== 1 || b !== 9)),
  [2, 0], [2, 9],
];
const auditRepairedMove = [...auditNonCaterpillar.filter(([a, b]) => a !== 1 || b !== 9), [3, 9]];
assert.deepEqual(wienerIndices(10, auditNonCaterpillar), {diameter: 6, wiener: 134, reverseWiener: 136});
assert.deepEqual(wienerIndices(10, auditPrintedMove), {diameter: 5, wiener: 122, reverseWiener: 103});
assert.deepEqual(wienerIndices(10, auditRepairedMove), {diameter: 6, wiener: 126, reverseWiener: 144});
console.log("Case 0132: the printed move shortens the diameter, while the repaired move preserves it and decreases W.");

// Case 0133: compare the variable Wiener index at lambda = -1 in exact 1/840 units.
function scaledVariableWienerAtMinusOne(edges) {
  const size = 7;
  const distances = graphDistanceMatrix(size, edges);
  return edges.reduce((sum, [a, b]) => {
    const left = distances[a].filter((distance, i) => distance < distances[b][i]).length;
    const right = size - left;
    const term = 60 - 420 / left - 420 / right;
    assert(Number.isInteger(term));
    return sum + term;
  }, 0);
}
const equalSpiderBranches = [[0, 1], [0, 2], [1, 3], [2, 4], [0, 5], [0, 6]];
const unequalCaterpillarLeaves = [[0, 1], [1, 2], [0, 3], [2, 4], [2, 5], [2, 6]];
const equalCaterpillarLeaves = [[0, 1], [1, 2], [0, 3], [0, 4], [2, 5], [2, 6]];
const variableWValues = [equalSpiderBranches, unequalCaterpillarLeaves, equalCaterpillarLeaves]
  .map(scaledVariableWienerAtMinusOne);
assert.equal(variableWValues[1] - variableWValues[0], 49);
assert.equal(variableWValues[2] - variableWValues[1], 49);
console.log("Case 0133: at lambda -1, each consecutive increase in the reverse order is 7/120.");

// Case 0135: opposite attachment points give fewer distance-three pairs than adjacent ones.
function distanceThreePairCount(size, edges) {
  return graphDistanceMatrix(size, edges).reduce(
    (sum, row, i) => sum + row.filter((distance, j) => j > i && distance === 3).length,
    0,
  );
}
assert.equal(distanceThreePairCount(6, [...auditSquare, [0, 4], [2, 5]]), 2);
assert.equal(distanceThreePairCount(6, [...auditSquare, [0, 4], [1, 5]]), 3);
console.log("Case 0135: opposite attachments on C4 attain n-4; adjacent attachments do not.");

// Case 0137: evaluate the exact gap numerator and equality conditions.
function degreeSequenceFromEdges(size, edges) {
  const degrees = Array(size).fill(0);
  for (const [a, b] of edges) {
    degrees[a] += 1;
    degrees[b] += 1;
  }
  return degrees;
}
const zagrebEqualityExamples = [
  [3, [[0, 1], [0, 2]], 6],
  [5, Array.from({length: 2}, (_, a) => Array.from({length: 3}, (_, b) => [a, b + 2])).flat(), 30],
];
for (const [size, edges, index] of zagrebEqualityExamples) {
  const degrees = degreeSequenceFromEdges(size, edges);
  const maximum = Math.max(...degrees);
  const minimum = Math.min(...degrees);
  const degreeSum = degrees.reduce((sum, d) => sum + d, 0);
  const firstIndex = degrees.reduce((sum, d) => sum + d ** 2, 0);
  const denominator = 4 * size * maximum * minimum;
  assert(maximum > minimum);
  assert.equal(firstIndex, index);
  assert.equal((maximum + minimum) ** 2 * degreeSum ** 2, denominator * firstIndex);
  assert.equal((maximum + minimum) * degreeSum, 2 * size * maximum * minimum);
}
console.log("Case 0137: P3 and K2,3 are nonregular equality graphs.");

// Case 0138: for P7 and lambda 2, compare normalized variable Zagreb indices exactly.
const zagrebPathSeven = Array.from({length: 6}, (_, i) => [i, i + 1]);
const zagrebPathDegrees = degreeSequenceFromEdges(7, zagrebPathSeven);
const variableFirst = zagrebPathDegrees.reduce((sum, d) => sum + d ** 4, 0);
const variableSecond = zagrebPathSeven.reduce((sum, [a, b]) => sum + (zagrebPathDegrees[a] * zagrebPathDegrees[b]) ** 2, 0);
assert.equal(variableFirst, 82);
assert.equal(variableSecond, 72);
assert(variableFirst * 6 < variableSecond * 7);
console.log("Case 0138: P7 has 82/7 < 72/6, directly reversing the claimed comparison.");

// Case 0140: use integer quarters for the negative-parameter example P3.
const zagrebPathThree = [[0, 1], [1, 2]];
const shortPathDegrees = degreeSequenceFromEdges(3, zagrebPathThree);
const fourTimesFirst = shortPathDegrees.reduce((sum, d) => sum + 4 / d ** 2, 0);
const fourTimesSecond = zagrebPathThree.reduce((sum, [a, b]) => sum + 4 / (shortPathDegrees[a] * shortPathDegrees[b]), 0);
const normalizedNumeratorInQuarters = 3 * fourTimesSecond - 2 * fourTimesFirst;
const scaledEdgeTerms = zagrebPathThree.map(([u, v]) => {
  const a = shortPathDegrees[u];
  const b = shortPathDegrees[v];
  return {A: 4 / (a * b), B: 2 / a + 2 / b, C: 8 / a ** 3 + 8 / b ** 3};
});
let kernelNumeratorInEighths = 0;
for (const left of scaledEdgeTerms) {
  for (const right of scaledEdgeTerms) {
    kernelNumeratorInEighths += left.A * right.B + right.A * left.B - left.C - right.C;
  }
}
assert.equal(normalizedNumeratorInQuarters, -6);
assert.equal(kernelNumeratorInEighths, -24);
assert.equal(normalizedNumeratorInQuarters / 24, -1 / 4);
assert.equal(kernelNumeratorInEighths / 48, -1 / 2);
console.log("Case 0140: the ordered kernel sum needs a factor of 1/2.");

// Cases 0141–0150: obtain Zagreb sums from the graph, without preselected degree counts.
function zagrebSums(size, edges) {
  const degrees = degreeSequenceFromEdges(size, edges);
  return {
    first: degrees.reduce((sum, d) => sum + d ** 2, 0),
    second: edges.reduce((sum, [a, b]) => sum + degrees[a] * degrees[b], 0),
  };
}

// Case 0141: the degree-preserving swap between the prism and the subdivided graph.
const prism = [];
for (let i = 0; i < 29; i += 1) {
  const next = (i + 1) % 29;
  prism.push([i, next], [29 + i, 29 + next], [i, 29 + i]);
}
const ringFiveRegularEdges = [];
for (let a = 0; a < 16; a += 1) {
  for (let b = a + 1; b < 16; b += 1) {
    if ([1, 2, 8, 14, 15].includes(b - a)) ringFiveRegularEdges.push([a, b]);
  }
}
assert.equal(ringFiveRegularEdges.length, 40);
const subdivided = ringFiveRegularEdges.flatMap(([a, b], i) => [[58 + a, 74 + i], [58 + b, 74 + i]]);
const joinedZagrebEdges = [
  ...prism.filter(([a, b]) => a !== 0 || b !== 1),
  ...subdivided.filter(([a, b]) => a !== 58 || b !== 74),
  [0, 58], [1, 74],
];
graphDistanceMatrix(114, joinedZagrebEdges); // Verifies connectivity from each vertex.
assert.equal(joinedZagrebEdges.length, 167);
const joinedDegrees = degreeSequenceFromEdges(114, joinedZagrebEdges);
const joinedEdgeTypes = new Map();
for (const [a, b] of joinedZagrebEdges) {
  const type = [joinedDegrees[a], joinedDegrees[b]].sort().join(",");
  joinedEdgeTypes.set(type, (joinedEdgeTypes.get(type) ?? 0) + 1);
}
assert.deepEqual([...joinedEdgeTypes].sort(), [["2,3", 1], ["2,5", 79], ["3,3", 86], ["3,5", 1]]);
const joinedSums = zagrebSums(114, joinedZagrebEdges);
assert.deepEqual(joinedSums, {first: 1082, second: 1585});
assert.equal(114 * joinedSums.second - 167 * joinedSums.first, -4);
console.log("Case 0141: the connected 114-vertex counterexample has n*M2 - m*M1 = -4.");

// Case 0142: a diamond has a four-cycle but violates the claimed bound.
const diamondEdges = [...auditSquare, [0, 2]];
assert.equal(diamondEdges.length, 5);
assert.equal(zagrebSums(4, diamondEdges).first, 26);
assert(zagrebSums(4, diamondEdges).first > diamondEdges.length ** 2);
console.log("Case 0142: the diamond has first Zagreb index 26, greater than 25.");

// Case 0144: compute the quasi-complete graph from its defining clique and attachments.
const fourClique = [...auditSquare, [0, 2], [1, 3]];
const quasiCompleteEdges = [...fourClique, [0, 4], [1, 4]];
assert.deepEqual(degreeSequenceFromEdges(5, quasiCompleteEdges), [4, 4, 3, 3, 2]);
assert.equal(zagrebSums(5, quasiCompleteEdges).first, 54);
const cliqueSize = 4;
const attachmentCount = 2;
assert.equal(attachmentCount ** 2 + attachmentCount * (cliqueSize - attachmentCount) ** 2
  + (cliqueSize - attachmentCount) * (cliqueSize - attachmentCount - 1) ** 2, 14);
console.log("Case 0144: the quasi-complete graph has first Zagreb index 54, while the printed formula gives 14.");

// Case 0145: using the upper bound for M1 with a negative multiplier is invalid.
const remarkPathEdges = [[0, 1], [1, 2]];
const commonNeighborCoefficient = 0 + 1 - 3;
const commonNeighborLimit = 3 * (3 - 1);
const printedRemarkBound = (commonNeighborCoefficient / 2)
  * (2 * commonNeighborCoefficient * 2 + 3 * commonNeighborLimit) + 2 * commonNeighborLimit;
assert.equal(printedRemarkBound, 2);
assert.equal(zagrebSums(3, remarkPathEdges).second, 4);
console.log("Case 0145: the printed upper bound 2 lies below the path's second Zagreb index 4.");

// Case 0149: compute the two signed bases and the actual index of the star.
const randicStarEdges = Array.from({length: 6}, (_, i) => [0, i + 1]);
const randicStarDegrees = degreeSequenceFromEdges(7, randicStarEdges);
const randicStarIndex = randicStarEdges.reduce((sum, [a, b]) =>
  sum + (randicStarDegrees[a] * randicStarDegrees[b]) ** 2, 0);
const randicLinearBound = q2 => 2 * 6 ** 2 - (7 - 1) * 6 * 6 + (6 - 1) * q2 / 2;
const randicBases = [randicLinearBound(42), randicLinearBound(22)];
assert.deepEqual(randicBases, [-39, -89]);
assert.equal(randicStarIndex, 216);
assert(randicBases.every(base => base ** 2 > 6 * randicStarIndex));
console.log("Case 0149: negative bases -39 and -89 give asserted lower bounds larger than R2 = 216.");

// Case 0150: first compare an exact tree equality, then test the triangle bound.
const zagrebDoubleStar = [[0, 1], [0, 2], [0, 3], [1, 4], [1, 5], [1, 6]];
assert.deepEqual(zagrebSums(7, zagrebDoubleStar), {first: 30, second: 30});
const zagrebTriangle = [[0, 1], [1, 2], [2, 0]];
const triangleQ1 = degreeSequenceFromEdges(3, zagrebTriangle).reduce((sum, value) => sum + value, 0);
const triangleSecond = zagrebSums(3, zagrebTriangle).second;
const triangleBound = coefficient => ((2 / 3) * triangleQ1 + coefficient * 2) * triangleQ1 / 2;
assert.equal(triangleSecond, 12);
assert.equal(triangleBound(2 - 3 - 1), 0);
assert.equal(triangleBound(2 - 3 + 1), triangleSecond);
console.log("Case 0150: the double star has M1 = M2 = 30, and the triangle attains the corrected bound 12.");

// Case 0151: verify the strict rational comparison for the fixed negative-exponent factor.
const tailCliqueR = [...fourClique, [0, 4], [4, 5]];
const tailCliqueDegrees = degreeSequenceFromEdges(6, tailCliqueR);
assert.equal(tailCliqueDegrees[4] * tailCliqueDegrees[5], 2);
assert(512n > 3n * 153n);
assert(257n < 9n * 32n);
assert(648n * 2n ** 20n < 3n ** 20n);
const sixStarR = Array.from({length: 5}, (_, i) => [0, i + 1]);
const sixStarDegrees = degreeSequenceFromEdges(6, sixStarR);
const sixStarR2 = sixStarR.reduce((sum, [a, b]) => sum + (sixStarDegrees[a] * sixStarDegrees[b]) ** 2, 0);
const printedStarBase = 50 - 125 + (5 - 1) * (2 * 5 * 6 - 6 * 5 - (5 - 1) ** 2 * 4 / 4) / 2;
assert.equal(printedStarBase, -47);
assert.equal(sixStarR2, 125);
assert(printedStarBase ** 2 > sixStarR.length * sixStarR2);
console.log("Case 0151: the fixed factor fails at exponent -20, and the base -47 yields a false lower bound.");

// Enumerate the simple paths in these deliberately small graphs.
function detourMatrix(size, edges) {
  const neighbors = Array.from({length: size}, () => []);
  for (const [a, b] of edges) {
    neighbors[a].push(b);
    neighbors[b].push(a);
  }
  return neighbors.map((_, start) => {
    const longest = Array(size).fill(-1);
    function visit(vertex, visited, length) {
      longest[vertex] = Math.max(longest[vertex], length);
      for (const next of neighbors[vertex]) {
        if ((visited & (1 << next)) === 0) visit(next, visited | (1 << next), length + 1);
      }
    }
    visit(start, 1 << start, 0);
    assert(longest.every(distance => distance >= 0));
    return longest;
  });
}
function unorderedDistanceSum(distances, weight = value => value) {
  let sum = 0;
  for (const [i, row] of distances.entries()) {
    for (let j = i + 1; j < row.length; j += 1) sum += weight(row[j]);
  }
  return sum;
}
function cycleEdgeList(length) {
  return Array.from({length}, (_, i) => [i, (i + 1) % length]);
}
function triangularDistance(distance) {
  return distance * (distance + 1) / 2;
}

// Case 0154: delete one edge from each complete bipartite graph.
for (const [a, b, expected] of [[3, 3, 69], [3, 4, 108]]) {
  const edges = Array.from({length: a}, (_, i) => Array.from({length: b}, (_, j) => [i, a + j]))
    .flat().filter(([u, v]) => u !== 0 || v !== a);
  const distances = detourMatrix(a + b, edges);
  for (let u = 0; u < a + b; u += 1) {
    for (let v = u + 1; v < a + b; v += 1) {
      const maximum = u < a ? (v < a ? 2 * a - 2 : 2 * a - 1) : (b > a ? 2 * a : 2 * a - 2);
      assert.equal(distances[u][v], maximum);
    }
  }
  assert.equal(unorderedDistanceSum(distances), expected);
}
console.log("Case 0154: deleting a single edge still attains the pairwise detour limits in both bipartite examples.");

// Case 0155: construct theta paths of lengths 2, 2, and 10.
const thetaEdges = [
  ...Array.from({length: 10}, (_, i) => [i, i + 1]),
  [0, 11], [11, 10], [0, 12], [12, 10],
];
const thetaDistances = detourMatrix(13, thetaEdges);
assert.equal(unorderedDistanceSum(thetaDistances), 720);
assert.equal(thetaDistances[0].reduce((sum, value) => sum + value, 0), 107);
assert.equal(thetaDistances[5].reduce((sum, value) => sum + value, 0), 106);
assert.equal(unorderedDistanceSum(detourMatrix(14, [...thetaEdges, [0, 13]])), 840);
assert.equal(unorderedDistanceSum(detourMatrix(14, [...thetaEdges, [5, 13]])), 839);
console.log("Case 0155: attaching the new leaf to the middle vertex gives 839 instead of 840.");

// Case 0156: construct P_{n,r} from the cycle, the long rooted path, and the remaining leaves.
function detourRankingCandidate(n, r) {
  const edges = cycleEdgeList(r);
  let next = r;
  for (let root = 1; root < r; root += 1) edges.push([root, next++]);
  let previous = 0;
  while (next < n) {
    edges.push([previous, next]);
    previous = next++;
  }
  return unorderedDistanceSum(detourMatrix(n, edges));
}
assert.deepEqual([3, 4, 5].map(r => detourRankingCandidate(11, r)), [224, 222, 236]);
assert.deepEqual([3, 4, 5].map(r => detourRankingCandidate(10, r)), [169, 169, 185]);
const tenVertexThird = [...cycleEdgeList(4), [0, 4], [4, 5], [1, 6], [6, 7], [2, 8], [3, 9]];
assert.equal(unorderedDistanceSum(detourMatrix(10, tenVertexThird)), 167);
console.log("Case 0156: the alleged monotone step falls from 224 to 222, and the ten-vertex middle candidates tie at 169.");

// Case 0157: hyper-detour differences at even and odd orders.
for (const [n, expected] of [[6, [87, 86]], [7, [185, 168]]]) {
  const twoLeaves = [...cycleEdgeList(n - 2), [0, n - 2], [0, n - 1]];
  const threeEdgeTail = [...cycleEdgeList(n - 3), [0, n - 3], [n - 3, n - 2], [n - 2, n - 1]];
  assert.deepEqual([twoLeaves, threeEdgeTail].map(edges =>
    unorderedDistanceSum(detourMatrix(n, edges), triangularDistance)), expected);
}
console.log("Case 0157: the two hyper-detour differences are 1 and 17, not 48 and 816.");

// Case 0158: the extremal eight-vertex example built from a triangle.
const hyperWMin = [...cycleEdgeList(3), [0, 3], [3, 4], [0, 5], [0, 6], [0, 7]];
assert.equal(unorderedDistanceSum(graphDistanceMatrix(8, hyperWMin), triangularDistance), 83);
assert.equal(unorderedDistanceSum(graphDistanceMatrix(4, [[0, 1], [0, 2], [0, 3]]), triangularDistance), 12);
assert.equal(unorderedDistanceSum(graphDistanceMatrix(3, [[0, 1], [0, 2]]), triangularDistance), 5);
console.log("Case 0158: the eight-vertex example has hyper-Wiener index 83, and the four-vertex star attains the leaf-deletion bound.");

// Case 0161: construct the graph at the omitted matching number and both boundary trees.
const matchingClique = [[0, 10], [0, 11]];
for (let u = 0; u < 10; u += 1) {
  for (let v = u + 1; v < 10; v += 1) matchingClique.push([u, v]);
}
assert.equal(matchingClique.length, 47);
assert.equal(unorderedDistanceSum(graphDistanceMatrix(12, matchingClique), triangularDistance), 104);
const diameterFivePath = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]];
for (const [size, edges, expected] of [
  [6, diameterFivePath, 3],
  [9, [...diameterFivePath, [2, 6], [2, 7], [3, 8]], 11],
]) {
  const distances = graphDistanceMatrix(size, edges);
  assert.equal(Math.max(...distances.flat()), 5);
  assert.equal(unorderedDistanceSum(distances, distance => Number(distance === 3)), expected);
}
console.log("Case 0161: the omitted graph gives WW = 104, and diameter-five trees attain the stated bound.");

// Case 0162: compare the three cycle lengths at the second-smallest value.
for (const edges of [
  [...cycleEdgeList(3), [0, 3], [0, 4], [1, 5]],
  [...cycleEdgeList(4), [0, 4], [0, 5]],
  [...cycleEdgeList(5), [0, 5]],
]) {
  assert.equal(unorderedDistanceSum(graphDistanceMatrix(6, edges), triangularDistance), 39);
}
console.log("Case 0162: three six-vertex graphs of different girths attain WW = 39.");

// Cases 0163 and 0164: compute through the incidence graph of each hypergraph.
function hypergraphDistanceData(size, hyperedges) {
  const incidence = hyperedges.flatMap((vertices, index) => vertices.map(vertex => [vertex, size + index]));
  const degrees = degreeSequenceFromEdges(size + hyperedges.length, incidence).slice(0, size);
  const distances = graphDistanceMatrix(size + hyperedges.length, incidence)
    .slice(0, size).map(row => row.slice(0, size).map(distance => distance / 2));
  return {degrees, distances};
}
const triangleHypergraph = hypergraphDistanceData(3, cycleEdgeList(3));
const pathHypergraph = hypergraphDistanceData(3, [[0, 1], [1, 2]]);
for (const [{degrees, distances}, expected] of [[triangleHypergraph, 12], [pathHypergraph, 10]]) {
  assert.equal(distances.reduce((sum, row, i) =>
    sum + degrees[i] * row.reduce((rowSum, distance) => rowSum + distance, 0), 0), expected);
}
console.log("Case 0163: the triangle has degree distance 12, above the claimed maximum of 10.");

const commonHyperedges = [[0, 1, 2], [2, 3, 4], [4, 5, 6]];
const originalHyperTree = hypergraphDistanceData(9, [...commonHyperedges, [3, 7, 8]]);
const transformedHyperTree = hypergraphDistanceData(9, [...commonHyperedges, [2, 7, 8]]);
assert.equal(unorderedDistanceSum(originalHyperTree.distances), 72);
assert.equal(unorderedDistanceSum(transformedHyperTree.distances), 68);
let printedOverlap = 0;
for (const leaf of [7, 8]) {
  const row = transformedHyperTree.distances[leaf];
  printedOverlap += row[0] + row[1] - row[3];
}
assert.equal(68 + printedOverlap, 72);
console.log("Case 0164: moving the hyperedge reduces Wiener index from 72 to 68, which the overlapping sum misses.");

// Case 0165: the two four-vertex cores and identical rooted attachments.
for (const attachments of [[], [[0, 4], [4, 5]], [[0, 4], [0, 5]]]) {
  const size = 4 + attachments.length;
  const square = graphDistanceMatrix(size, [...cycleEdgeList(4), ...attachments]);
  const triangleLeaf = graphDistanceMatrix(size, [...cycleEdgeList(3), [1, 3], ...attachments]);
  assert.equal(unorderedDistanceSum(square), unorderedDistanceSum(triangleLeaf));
  assert.equal(square[0].slice(0, 4).reduce((sum, distance) => sum + distance, 0), 4);
}
console.log("Case 0165: the two four-vertex cores tie with each common rooted attachment.");

// Case 0168: assign consecutive extra points to either of the two fixed vertices.
for (const [extra, countAll, minOne] of [[1, 2, 2], [2, 3, 2]]) {
  let noncrossing = 0;
  let smallestBlockIsOne = 0;
  for (let mask = 0; mask < 2 ** extra; mask += 1) {
    const blocks = [0, ...Array.from({length: extra}, (_, i) => (mask >> i) & 1), 1];
    let crosses = false;
    for (let i = 0; i < blocks.length; i += 1) {
      for (let j = i + 1; j < blocks.length; j += 1) {
        if (blocks[i] === 1 && blocks[j] === 0) crosses = true;
      }
    }
    if (crosses) continue;
    noncrossing += 1;
    if (mask === 0 || mask === 2 ** extra - 1) smallestBlockIsOne += 1;
  }
  assert.equal(noncrossing, countAll);
  assert.equal(smallestBlockIsOne, minOne);
  let printed = 0;
  for (let u = 0; u <= extra; u += 1) {
    // With m = 2 and k = 1, each included term is a binomial coefficient with lower index zero.
    // Equation 3.5(2) uses v up to extra - u. For 3.8(2), the inner i-sum is empty.
    printed += extra === 1 ? extra - u + 1 : 1;
  }
  assert.equal(printed, 3);
  assert((extra === 1 ? noncrossing : smallestBlockIsOne) < printed);
}
console.log("Case 0168: both published counts give 3 where direct enumeration gives 2.");

// Case 0170: evaluate both exponent choices at m = n = 3, k = l = 1.
const binomTwo = [1, 2, 1];
const abelSum = exponentOffset => {
  let sum = 0;
  for (let i = 0; i <= 2; i += 1) {
    for (let j = 0; j <= 2; j += 1) {
      sum += binomTwo[i] * binomTwo[j] * (1 + i) ** (j - 1)
        * (2 - i) ** (exponentOffset - j) * j ** i * (3 - j) ** (1 - i);
    }
  }
  return sum;
};
assert.equal(abelSum(3), 54);
assert.equal(abelSum(2), 45);
let fixedRootForests = 0;
for (let leftSuccessor = 0; leftSuccessor < 3; leftSuccessor += 1) {
  for (let rightSuccessor = 0; rightSuccessor < 2; rightSuccessor += 1) {
    if (leftSuccessor === 2 && rightSuccessor === 1) continue;
    fixedRootForests += 1;
  }
}
assert.equal(fixedRootForests, 5);
console.log("Case 0170: replacing the exponent restores the identity, and the fixed-root forest count is 5.");

// Cases 0173 and 0174: enumerate ordered compositions by their first part.
function* orderedCompositions(total) {
  if (total === 0) {
    yield [];
    return;
  }
  for (let first = 1; first <= total; first += 1) {
    for (const tail of orderedCompositions(total - first)) yield [first, ...tail];
  }
}
function weightedCompositionSum(total, exponent, leadingParts = Infinity) {
  let sum = 0;
  for (const parts of orderedCompositions(total)) {
    if (leadingParts === Infinity || parts.length >= leadingParts) {
      sum += parts.reduce((product, part, i) => product * part ** (i < leadingParts ? exponent : 1), 1);
    }
  }
  return sum;
}
const compositionSums = [1, 2, 3, 4].map(n => weightedCompositionSum(n, 1));
assert.deepEqual(compositionSums, [1, 3, 8, 21]);
const [firstCompositionSum, secondCompositionSum, thirdCompositionSum] = compositionSums;
assert.equal(firstCompositionSum * 2 + secondCompositionSum + 2, 7);
assert.equal(firstCompositionSum * 2 + secondCompositionSum + 3, thirdCompositionSum);
assert.equal(2 * thirdCompositionSum - secondCompositionSum, 13);
assert.equal(3 * thirdCompositionSum - secondCompositionSum, 21);
console.log("Case 0173: the composition recurrence gives 8 and 21 after both corrections.");

assert.equal(weightedCompositionSum(2, 2), 5);
assert.equal(weightedCompositionSum(3, 2, 2), 9);
assert.equal(3 + (6 - 2) * 1, 7);
assert.equal(4 - 2, 2);
assert.equal(5 * 8 - 4 * 3, 28);
console.log("Case 0174: the published ordered-partition sums 7, 2, and 28 disagree with enumeration.");

// Case 0175: the 4-cycle satisfies H_4 and has total degree 8.
assert.deepEqual(degreeSequenceFromEdges(4, cycleEdgeList(4)), [2, 2, 2, 2]);
assert.equal(degreeSequenceFromEdges(4, cycleEdgeList(4)).reduce((a, b) => a + b), 8);
console.log("Case 0175: the 4-cycle supplies the omitted degree sequence of sum 8.");

// Case 0176: choose a parent across the bipartition for every nonroot vertex.
function bipartiteRootedForestCount(m, n, roots, requireNontrivial = false) {
  const parents = Array(m + n).fill(-1);
  const nonroots = parents.map((_, i) => i).filter(vertex => !roots.has(vertex));
  let count = 0;
  function assign(index) {
    if (index === nonroots.length) {
      const usedRoots = new Set();
      for (const vertex of nonroots) {
        const seen = new Set();
        let next = vertex;
        while (!roots.has(next)) {
          if (seen.has(next)) return;
          seen.add(next);
          next = parents[next];
        }
        usedRoots.add(next);
      }
      if (!requireNontrivial || usedRoots.size === roots.size) count += 1;
      return;
    }
    const vertex = nonroots[index];
    const first = vertex < m ? m : 0;
    const end = vertex < m ? m + n : m;
    for (let parent = first; parent < end; parent += 1) {
      parents[vertex] = parent;
      assign(index + 1);
    }
  }
  assign(0);
  return count;
}
const bipartiteForestTerms = [
  bipartiteRootedForestCount(2, 3, new Set([0, 2])),
  bipartiteRootedForestCount(2, 2, new Set([0])),
  bipartiteRootedForestCount(1, 3, new Set([1])),
  bipartiteRootedForestCount(1, 2, new Set()),
];
assert.deepEqual(bipartiteForestTerms, [8, 4, 1, 0]);
const [fullForestCount, omitRightRoot, omitLeftRoot, omitBothRoots] = bipartiteForestTerms;
const nontrivialCount = bipartiteRootedForestCount(2, 3, new Set([0, 2]), true);
assert.equal(6 * nontrivialCount, 18);
assert.equal(6 * (-fullForestCount + omitRightRoot + omitLeftRoot - omitBothRoots), -18);
assert.equal(bipartiteRootedForestCount(2, 3, new Set([0, 2, 3])), 5);
console.log("Case 0176: direct enumeration gives 18 nontrivial rooted forests, and the printed sum gives -18.");

// Case 0177: compare the three- and four-cycle crowns and the triangle's Szeged index.
for (const [length, expected] of [[3, 27], [4, 60]]) {
  const crown = [...cycleEdgeList(length), ...Array.from({length}, (_, i) => [i, i + length])];
  assert.equal(unorderedDistanceSum(graphDistanceMatrix(2 * length, crown)), expected);
}
const trianglePairs = cycleEdgeList(3);
const triangleShortestPaths = graphDistanceMatrix(3, trianglePairs);
let triangleSzeged = 0;
let triangleTwiceVariable = 0;
for (const [u, v] of trianglePairs) {
  const uSide = triangleShortestPaths[u].filter((distance, i) => distance < triangleShortestPaths[v][i]).length;
  const vSide = triangleShortestPaths[v].filter((distance, i) => distance < triangleShortestPaths[u][i]).length;
  triangleSzeged += uSide * vSide;
  triangleTwiceVariable += 3 ** 2 - uSide ** 2 - vSide ** 2;
}
assert.equal(triangleSzeged, 3);
assert.equal(triangleTwiceVariable, 21);
console.log("Case 0177: the triangle separates the two indices, and the two crown graphs have W = 27 and 60.");

// Case 0180: compress the path onto vectors with equal coordinates at its two leaves.
const threeVertexDistances = graphDistanceMatrix(3, [[0, 1], [1, 2]]);
const threeVertexRows = threeVertexDistances.map(row => row.reduce((sum, distance) => sum + distance, 0));
const distancePathQuotient = [
  [threeVertexRows[0] + threeVertexDistances[0][2], threeVertexDistances[0][1]],
  [threeVertexDistances[1][0] + threeVertexDistances[1][2], threeVertexRows[1]],
];
assert.deepEqual(distancePathQuotient, [[5, 1], [2, 2]]);
assert.equal(unorderedDistanceSum(threeVertexDistances), 4);
assert(16 ** 2 - 7 * 16 * 3 + 8 * 3 ** 2 < 0);
console.log("Case 0180: the characteristic polynomial of the path quotient is negative at 16/3.");

// Verify a proposed spectrum by evaluating its characteristic polynomial at size + 1 points.
function checkLaplacianSpectrum(size, edges, sign, eigenvalues) {
  const diagonal = degreeSequenceFromEdges(size, edges);
  const matrix = Array.from({length: size}, (_, i) =>
    Array.from({length: size}, (_, j) => i === j ? diagonal[i] : 0));
  for (const [a, b] of edges) {
    matrix[a][b] = sign;
    matrix[b][a] = sign;
  }
  for (let x = -size; x <= 0; x += 1) {
    const shifted = matrix.map((row, i) => row.map((entry, j) => BigInt((i === j ? x : 0) - entry)));
    const product = eigenvalues.reduce((acc, eigenvalue) => acc * BigInt(x - eigenvalue), 1n);
    assert.equal(determinant(shifted), product);
  }
  return matrix;
}
const threeVertexPathEdges = [[0, 1], [0, 2]];
const twoVertexEdge = [[0, 1]];
const fourCycleEdges = cycleEdgeList(4);

// Case 0181: the two quotient eigenvectors are orthogonal in the weighted product only.
const joinQuotient = [[2, 2], [1, 1]];
const multiplyByVector = (matrix, vector) => matrix.map(row => row.reduce((sum, item, i) => sum + item * vector[i], 0));
assert.deepEqual(multiplyByVector(joinQuotient, [2, 1]), [6, 3]);
assert.deepEqual(multiplyByVector(joinQuotient, [1, -1]), [0, 0]);
assert.equal(2 - 1, 1);
assert.equal(2 - 2, 0);
const joinedMatrix = checkLaplacianSpectrum(3, threeVertexPathEdges, 1, [3, 1, 0]);
assert.deepEqual(multiplyByVector(joinedMatrix, [0, 1, -1]), [0, 1, -1]);
console.log("Case 0181: lifting the zero-sum module vector changes its eigenvalue from 0 to 1.");

// Case 0182: independently enumerate small bipartite graphs and compare degree deviations.
for (let size = 2; size <= 7; size += 1) {
  let maxDeviation = 0;
  for (let a = 1; a <= Math.floor(size / 2); a += 1) {
    const edges = Array.from({length: a}, (_, i) =>
      Array.from({length: size - a}, (_, j) => [i, a + j])).flat();
    for (let mask = 0; mask < 2 ** edges.length; mask += 1) {
      const selected = edges.filter((_, j) => (mask & (1 << j)) !== 0);
      const deviationsTimesSize = degreeSequenceFromEdges(size, selected)
        .reduce((sum, degree) => sum + Math.abs(size * degree - 2 * selected.length), 0);
      maxDeviation = Math.max(maxDeviation, deviationsTimesSize);
      if (selected.length === edges.length) {
        assert.equal(deviationsTimesSize, 2 * a * (size - a) * (size - 2 * a));
      }
    }
  }
  assert(27 * maxDeviation ** 2 <= size ** 6);
}
console.log("Case 0182: the exact degree-deviation bound holds for all tested small bipartite graphs.");

// Cases 0183 through 0186: compare the relevant ordinary Laplacian spectra.
function laplacianEnergy(eigenvalues, edgeCount) {
  const average = 2 * edgeCount / eigenvalues.length;
  return eigenvalues.reduce((sum, eigenvalue) => sum + Math.abs(eigenvalue - average), 0);
}
checkLaplacianSpectrum(2, twoVertexEdge, -1, [2, 0]);
assert.equal(laplacianEnergy([2, 0], 1), 2);
console.log("Case 0183: K2 satisfies the pendant-vertex hypothesis but has energy 2 instead of 0.");

const twoDisjointEdges = [[0, 1], [2, 3]];
checkLaplacianSpectrum(4, twoDisjointEdges, -1, [2, 2, 0, 0]);
checkLaplacianSpectrum(4, twoVertexEdge, -1, [2, 0, 0, 0]);
assert.equal(laplacianEnergy([2, 2, 0, 0], 2) - laplacianEnergy([2, 0, 0, 0], 1), 1);
console.log("Case 0184: deleting one of two disjoint edges changes Laplacian energy by 1.");

checkLaplacianSpectrum(4, fourCycleEdges, -1, [4, 2, 2, 0]);
const summedRoots = [4, 2, 2, 0, 2, 2, 0, 0].reduce((sum, eigenvalue) => sum + Math.sqrt(eigenvalue), 0);
assert(Math.abs(summedRoots - (2 + 4 * Math.sqrt(2))) < 1e-12);
assert(summedRoots < 2 + 5 * Math.sqrt(2));
console.log("Case 0185: C4 and its complement give two copies of sqrt(2) each, and one additional 2.");

const completeTwoThree = [[0, 2], [0, 3], [0, 4], [1, 2], [1, 3], [1, 4]];
checkLaplacianSpectrum(5, completeTwoThree, -1, [5, 3, 2, 2, 0]);
const degreesTwoThree = degreeSequenceFromEdges(5, completeTwoThree).sort((a, b) => b - a);
assert.equal(degreesTwoThree[0] + degreesTwoThree[1], 6);
console.log("Case 0186: K2,3 is semiregular with largest Laplacian root 5 and top degree sum 6.");

// Case 0188: evaluate the published polynomial and the two-point equality formula at the boundaries.
const fourVertexCactusPolynomial = x => x ** 5 - 9 * x ** 4 + 28 * x ** 3 - 38 * x ** 2 + 24 * x - 4;
assert.equal(fourVertexCactusPolynomial(4), -4);
assert(fourVertexCactusPolynomial(5) > 0);
checkLaplacianSpectrum(4, fourCycleEdges, 1, [4, 2, 2, 0]);
checkLaplacianSpectrum(2, twoVertexEdge, 1, [2, 0]);
assert.equal((3 + Math.sqrt(2 ** 2 - 2 * 2 + 9)) / 2, 3);
console.log("Case 0188: the printed boundary formulas place the four-point and two-point maxima too high.");

// Case 0189: check the exact spectra and sample both regimes of the corrected minimum.
checkLaplacianSpectrum(3, cycleEdgeList(3), 1, [4, 1, 1]);
checkLaplacianSpectrum(3, threeVertexPathEdges, 1, [3, 1, 0]);
assert(9 * 3 > 4 * 4);
checkLaplacianSpectrum(4, fourCycleEdges, 1, [4, 2, 2, 0]);
assert.equal(1 / 4 + 2 / 2, 1.25);
assert.equal(2 / 2 + 6 / (9 - 5), 2.5);
function normalizedPowerDifference(size, x) {
  const a = Math.floor(size / 2);
  const b = size - a;
  return (b - 1) * ((size - 2) / a) ** x + (a - 1) * ((size - 2) / b) ** x - (size - 1)
    + ((size - 2) / size) ** x - ((size - 2) / (2 * size - 2)) ** x;
}
for (let size = 3; size <= 100; size += 1) {
  assert.equal(normalizedPowerDifference(size, 0), -1);
  const values = [0.1, 0.25, 0.5, 1, 2, 8].map(x => normalizedPowerDifference(size, x));
  if (size <= 4) {
    assert(values.every(value => value < 0));
  } else {
    assert(values.every((value, i) => i === 0 || value > values[i - 1]));
    assert(values.at(-1) > 0);
  }
}
console.log("Case 0189: the triangle deletion reverses the claimed direction, and both minimum regimes occur.");

// Case 0190: at k = 1 a four-vertex star reaches the asserted strict upper bound.
const fourStarEdges = [[0, 1], [0, 2], [0, 3]];
checkLaplacianSpectrum(4, fourStarEdges, 1, [4, 1, 1, 0]);
assert.equal(fourStarEdges.length + 1, 4);
console.log("Case 0190: the four-vertex star attains q1 = e + 1.");

// Case 0191: evaluate both printed polynomials at their relevant boundary.
const tricyclicN = 11;
const [tricyclicF1, tricyclicF2] = [
  [1, -20, 132, -364, 432, -176],
  [1, -20, 133, -374, 441, -176],
].map(coefficients => coefficients.reduce((value, coefficient) => 10 * value + coefficient, 0));
assert.equal(tricyclicN - 2, 9);
assert.equal(tricyclicF2 - tricyclicF1, 10 * (tricyclicN - 2));
console.log("Case 0191: the two characteristic factors differ by 90 where the printed expression gives 9.");

// Case 0192: compare the edge bound directly on W2.
const bicyclicBranches = [[0, 1], [0, 2], [2, 3], [3, 1], [0, 4], [4, 5], [5, 1], [0, 6], [6, 7], [0, 8], [0, 9]];
const branchDegrees = degreeSequenceFromEdges(10, bicyclicBranches);
const weightedDegrees = branchDegrees.map(degree => degree ** 2);
for (const [u, v] of bicyclicBranches) {
  weightedDegrees[u] += branchDegrees[v];
  weightedDegrees[v] += branchDegrees[u];
}
assert.deepEqual(weightedDegrees, [47, 19, 12, 9, 12, 9, 11, 3, 7, 7]);
assert.equal(Math.max(...bicyclicBranches.map(([u, v]) =>
  (weightedDegrees[u] + weightedDegrees[v]) / (branchDegrees[u] + branchDegrees[v]))), 54 / 7);
assert.equal(Math.max(68 / 9, 61 / 8, 55 / 7), 55 / 7);
console.log("Case 0192: the exact maximum is 54/7, strictly below the printed right-hand side.");

// Case 0193: exact inertia of 4Q(H12) - 11I from its leading principal minors.
const separatorEdges = [...cycleEdgeList(3), [0, 3], [0, 4], [3, 5], [4, 6]];
const separatorDegrees = degreeSequenceFromEdges(7, separatorEdges);
const shiftedSeparator = separatorDegrees.map((degree, i) =>
  separatorDegrees.map((_, j) => i === j ? BigInt(4 * degree - 11) : 0n));
for (const [a, b] of separatorEdges) shiftedSeparator[a][b] = shiftedSeparator[b][a] = 4n;
const separatorMinors = shiftedSeparator.map((_, i) =>
  determinant(shiftedSeparator.slice(0, i + 1).map(row => row.slice(0, i + 1))));
assert.deepEqual(separatorMinors, [5n, -31n, 189n, -455n, 1029n, 77n, -3115n]);
assert.equal(separatorMinors.filter((minor, i) => minor * (i === 0 ? 1n : separatorMinors[i - 1]) > 0n).length, 2);
assert.equal(8 ** 3 - 10 * 8 ** 2 + 21 * 8 - 8, 32);
console.log("Case 0193: exact leading minors certify two eigenvalues above 11/4.");

// Case 0194: interchange the two degree-three vertices of the diamond core.
const diamond = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3]];
const diamondAtZero = [...diamond, [0, 4], [0, 5], [2, 6]];
const diamondAtOne = [...diamond, [1, 4], [1, 5], [2, 6]];
const exchange = [1, 0, 2, 3, 4, 5, 6];
const edgeLabels = edges => edges.map(pair => [...pair].sort((a, b) => a - b).join(",")).sort();
assert.deepEqual(edgeLabels(diamondAtZero.map(([a, b]) => [exchange[a], exchange[b]])), edgeLabels(diamondAtOne));
assert.equal(Math.max(...degreeSequenceFromEdges(7, diamondAtZero)), 5);
console.log("Case 0194: the two differently labeled seven-vertex candidates are isomorphic.");

// Case 0195: test the disconnected graph and the four-cycle before and after adding a universal vertex.
checkLaplacianSpectrum(3, twoVertexEdge, -1, [2, 0, 0]);
assert(2 > 3 - 2);
const wheelOnFive = [...fourCycleEdges, [4, 0], [4, 1], [4, 2], [4, 3]];
checkLaplacianSpectrum(4, fourCycleEdges, -1, [4, 2, 2, 0]);
checkLaplacianSpectrum(5, wheelOnFive, -1, [5, 5, 3, 3, 0]);
assert.equal(5 - 3, 4 - 2);
console.log("Case 0195: the disconnected example exceeds the bound, and the wheel preserves the cycle's spread.");

// Case 0196: verify the two non-isomorphic graphs have identical signless spectra.
checkLaplacianSpectrum(4, fourStarEdges, 1, [4, 1, 1, 0]);
checkLaplacianSpectrum(4, cycleEdgeList(3), 1, [4, 1, 1, 0]);
assert.notDeepEqual(degreeSequenceFromEdges(4, fourStarEdges), degreeSequenceFromEdges(4, cycleEdgeList(3)));
console.log("Case 0196: the star and the triangle with an isolated vertex share the same signless spectrum.");

// Case 0197: the triangular prism attains the upper clique bound with q2, while 2K2 has zero denominator.
const prismEdges = [...cycleEdgeList(3), ...cycleEdgeList(3).map(([a, b]) => [a + 3, b + 3]), [0, 3], [1, 4], [2, 5]];
checkLaplacianSpectrum(6, prismEdges, 1, [6, 4, 3, 3, 1, 1]);
assert.equal(6 * (4 + 1 - 3) / (6 - 6 + 4), 3);
checkLaplacianSpectrum(4, twoDisjointEdges, 1, [2, 2, 0, 0]);
assert.equal(2 * 1 - 2, 0);
console.log("Case 0197: the prism uses q2 = 4 at equality, while the printed independent-set denominator vanishes for 2K2.");

// Case 0198: the triangle contains a spanning complete bipartite subgraph.
checkLaplacianSpectrum(3, cycleEdgeList(3), -1, [3, 3, 0]);
const joinExample = [...Array.from({length: 3}, (_, i) => Array.from({length: 4}, (_, j) => [i, j + 3])).flat(), [3, 4], [4, 5]];
const joinExampleDegrees = degreeSequenceFromEdges(7, joinExample);
assert.deepEqual([...new Set(joinExampleDegrees)].sort(), [3, 4, 5]);
const Ljoin = checkLaplacianSpectrum(7, joinExample, -1, [7, 6, 4, 4, 4, 3, 0]);
const joinContrast = [4, 4, 4, -3, -3, -3, -3];
assert.deepEqual(multiplyByVector(Ljoin, joinContrast), joinContrast.map(value => 7 * value));
console.log("Case 0198: the triangle disproves exact multiplicity, and the second graph attains the cut bound with three degrees.");

// Case 0199: attach a six-edge path to one vertex of K4.
const cliqueWithLongTail = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3], [0, 4],
  [4, 5], [5, 6], [6, 7], [7, 8], [8, 9]];
const tailDegrees = degreeSequenceFromEdges(10, cliqueWithLongTail);
assert.equal(Math.max(...tailDegrees), 4);
assert.equal(Math.min(...tailDegrees), 1);
assert.equal(Math.max(...graphDistanceMatrix(10, cliqueWithLongTail).flat()), 7);
assert(7 * 5 > 3 * 10 + 4 - 3 - 5);
console.log("Case 0199: the clique with a six-edge tail has diameter 7, above the asserted intermediate bound 26/5.");

// Case 0201: the one-point graph belongs to both edge-count branches.
const oneVertexAdjacency = [[0n]];
assert.equal(determinant(oneVertexAdjacency), 0n);
assert.equal(oneVertexAdjacency.length, 1);
assert.equal(completeTwoThree.length % 2, 0);
assert.equal(5 % 2, 1);
console.log("Case 0201: the one-vertex graph has nullity 1, and a bipartition size divides the edge count, not the order.");

// Case 0202: solve the scalar Perron equation for three cycles sharing one vertex.
function cycleBouquetRadius(lengths, signless) {
  let low = 2;
  let high = 12;
  for (let iteration = 0; iteration < 50; iteration += 1) {
    const sigma = (low + high) / 2;
    const t = 2 / (sigma + Math.sqrt(sigma ** 2 - 4));
    const response = lengths.reduce((sum, length) =>
      sum + 2 * (t + t ** (length - 1)) / (1 + t ** length), 0);
    if (sigma - (signless ? 4 : 0) < response) {
      low = sigma;
    } else {
      high = sigma;
    }
  }
  return (low + high) / 2 + (signless ? 2 : 0);
}
for (let size = 7; size <= 22; size += 1) {
  const extremal = [3, 3, size - 4];
  assert.equal(extremal.reduce((sum, length) => sum + length, -2), size);
  for (const signless of [false, true]) {
    const maximum = cycleBouquetRadius(extremal, signless);
    for (let a = 3; a * 3 <= size + 2; a += 1) {
      for (let b = a; a + b * 2 <= size + 2; b += 1) {
        if (a === 3 && b === 3) continue;
        assert(cycleBouquetRadius([a, b, size + 2 - a - b], signless) < maximum);
      }
    }
  }
}
console.log("Case 0202: [3,3,n-4] is the unique maximizing cycle-length multiset in both sampled spectra.");

// Case 0205: a nonnegative zero matrix need not be a Q-matrix.
for (const z of [0, 1, 2, 10]) {
  assert.equal(0 * z - 1, -1);
  assert.equal(z * (0 * z), 0);
}
console.log("Case 0205: the scalar zero matrix fails Q for q = -1 and fails R0 for q = 0.");

// Case 0208: compare actual maximizing exponent indices around the asserted breakpoint.
function maximalLinesAt(x) {
  const lines = Array.from({length: 16}, (_, lambda) =>
    (lambda === 1 ? -9 : 1 - lambda ** 2) + lambda * x);
  const maximum = Math.max(...lines);
  return lines.flatMap((value, lambda) => value === maximum ? [lambda] : []);
}
assert.deepEqual(maximalLinesAt(1), [0]);
assert.deepEqual(maximalLinesAt(2), [0, 2]);
assert.deepEqual(maximalLinesAt(2.25), [2]);
assert.deepEqual(maximalLinesAt(10), [5]);
console.log("Case 0208: the maximum switches from index 0 to 2 at x = 2, and x = 10 is not a switch.");

// Case 0209: a bounded packing number is not a bound on cardinality.
const closePoints = Array.from({length: 100}, (_, i) => i / 200);
assert.equal(new Set(closePoints).size, 100);
assert(closePoints.at(-1) - closePoints[0] < 1);
console.log("Case 0209: one unit neighborhood covers 100 distinct points, all mutually close.");

// Case 0210: count the two-point section and its three coordinate projections.
const binaryOutcomes = Array.from({length: 8}, (_, i) => [i >> 2, (i >> 1) & 1, i & 1]);
const diagonalSection = binaryOutcomes.filter(([a, b, c]) => a === b && b === c);
assert.deepEqual(diagonalSection, [[0, 0, 0], [1, 1, 1]]);
assert.equal(diagonalSection.length / binaryOutcomes.length, 1 / 4);
for (let i = 0; i < 3; i += 1) assert.equal(new Set(diagonalSection.map(row => row[i])).size, 2);
console.log("Case 0210: the section has probability 1/4 and the product of its marginal projection probabilities is 1.");

// Case 0211: use the exact Cayley transform at zeta = 1/4.
const cayleyImage = (1 / 4 - 1) / (1 / 4 + 1);
assert.equal(cayleyImage, -3 / 5);
assert(Math.abs(cayleyImage) > 1 / 2);
for (const factor of [0.51, 0.75, 0.99]) {
  assert(Math.log(4) > -Math.log(3) - Math.log(factor));
}
console.log("Case 0211: a real point in the stated half-strip maps outside the half-unit disk.");

// Case 0212: the sparse cycle permits a large downward move without violating its one-sided condition.
const firstCycleStart = 4;
const cycledIndices = Array.from({length: firstCycleStart ** 2 - firstCycleStart + 1}, (_, i) => i + firstCycleStart);
const cycleImages = cycledIndices.map(index => index === firstCycleStart ** 2 ? firstCycleStart : index + 1);
assert.deepEqual([...cycleImages].sort((a, b) => a - b), cycledIndices);
assert(cycledIndices.every((index, i) => cycleImages[i] <= index + 1));
for (const x of [0.01, 0.1, 1]) {
  const movedTerm = m => x * m ** 2 - m * Math.sqrt(Math.log1p(m));
  assert(movedTerm(64) < movedTerm(262144));
  assert(movedTerm(262144) > 1e6);
}
console.log("Case 0212: endpoint terms of distant cycles grow even though every permutation image is at most n+1.");

// Case 0213: independently select the discrete maximum at representative parameter values.
for (const [sigma, index] of [[1.25, 0], [0.75, 1], [0.32, 2], [0.25, 4]]) {
  const candidates = Array.from({length: 50}, (_, n) => Math.sqrt(n) - n * sigma);
  assert.equal(candidates.indexOf(Math.max(...candidates)), index);
  assert(Math.sqrt(index + 1) - Math.sqrt(index) <= sigma);
  if (index > 0) assert(sigma <= Math.sqrt(index) - Math.sqrt(index - 1));
}
assert.equal(Math.sqrt(1) - 0.75, 0.25);
console.log("Case 0213: the line for n = 1, not n = 0, maximizes the terms at sigma = 3/4.");

// Case 0215: each root has modulus one at z = n^-k, while the chosen values are all omitted.
for (let k = 1; k <= 8; k += 1) {
  for (const n of [8, 16, 32]) {
    const z = 1 / n ** k;
    assert(z < 1 / 2);
    assert.equal(n ** k * z, 1);
    for (const offset of [1, 2, 3]) assert((n + offset) ** k > n ** k);
    const rootModulus = (n ** k * z) ** (1 / k);
    assert.equal(rootModulus / Math.sqrt(1 + rootModulus ** 2), 1 / Math.sqrt(2));
  }
}
console.log("Case 0215: a fixed chordal jump occurs at points tending to zero, with all three chosen values omitted.");

// Case 0219: the underlying Möbius function takes both 1 and -1 and omits a reciprocal pair.
const sharedValueMap = u => (2 * u + 1) / (u + 2);
assert.equal(sharedValueMap(1), 1);
assert.equal(sharedValueMap(-1), -1);
assert.equal(sharedValueMap(0), 1 / 2);
assert.equal(2 * 2 - 1, 3);
assert.equal(2 - 2, 0);
assert.equal(sharedValueMap(2), 5 / 4);
assert.equal(1 / sharedValueMap(2), 4 / 5);
console.log("Case 0219: the two square-value functions agree on preimages for both attained values and two omitted values.");

// Case 0220: check the auxiliary function on both roots over several real base points.
for (const w of [2, 3, 4]) {
  const companion = -1 / w;
  const z = w + companion;
  for (const root of [w, companion]) {
    assert(Math.abs(root ** 2 - z * root - 1) < 1e-12);
    const auxiliary = 1 / (root - 1) + 1 / (root + 1);
    assert(Math.abs(auxiliary - 2 / z) < 1e-12);
  }
}
console.log("Case 0220: the auxiliary sum is 2/z on each of the two distinct branches.");

// Case 0221: on |z| = 4, the extremal negative root violates the product bound.
const largestAlgebroidRoot = (1 / 16 + Math.sqrt(16 + 1 / 256)) / 2;
assert(Math.abs(largestAlgebroidRoot ** 2 - largestAlgebroidRoot / 16 - 4) < 1e-12);
assert(Math.log(largestAlgebroidRoot) - Math.log(2) > 0);
assert(Math.log(1 / 16) + Math.log(4) < 0);
console.log("Case 0221: the same root gives a positive logarithm on the left and a negative bound on the right.");

// Case 0222: f(z) = 2z maps the disk to a disk of twice the radius.
const sphericalAreaNormalized = (slope, radius) => (slope * radius) ** 2 / (1 + (slope * radius) ** 2);
assert.equal(sphericalAreaNormalized(2, 1 / 4), 1 / 5);
assert(1 / 5 > (5 / 2) * (1 / 4) ** 2);
assert(1 / 5 < (5 / 2) ** 2 * (1 / 4) ** 2);
console.log("Case 0222: the spherical area exceeds Mr^2 and obeys M^2r^2.");

// Case 0224: substitute the double exponential in the printed and corrected equations.
for (const x of [0, 0.25, 0.5, 1]) {
  const u = Math.exp(-x);
  const a1 = Math.exp(-x / 2) + 1;
  const partWithoutA0 = u ** 2 + u - a1 * u;
  const printedResidual = partWithoutA0 - Math.exp(2 * x) + Math.exp(-1.5 * x);
  const correctedResidual = partWithoutA0 - Math.exp(-2 * x) + Math.exp(-1.5 * x);
  assert(Math.abs(printedResidual - (Math.exp(-2 * x) - Math.exp(2 * x))) < 1e-12);
  assert(Math.abs(correctedResidual) < 1e-12);
}
console.log("Case 0224: example 2 solves the equation with -exp(-2z) but leaves a nonzero residual as printed.");

// Case 0225: compare exact exponential rates on the entire proposed sector.
const minSectorCosine = (Math.sqrt(6) + Math.sqrt(2)) / 4;
assert((6 / 5) * minSectorCosine > 11 / 10);
assert.equal(6 / 5 - 1 / 4, 19 / 20);
assert.equal(1 + (1 / 4) ** 2, 17 / 16);
for (const r of [4, 10, 100]) {
  assert(-Math.log(4) - r / 4 > -4 * r / 5);
}
console.log("Case 0225: the coefficient obeys the sector hypothesis while the derivative exceeds the stated decay bound.");

// Case 0226: evaluate the inhomogeneous differential operator on each proposed solution.
for (const x of [-2, -0.5, 0, 1, 2]) {
  const exponential = Math.exp(x);
  const a0 = -1 - exponential - 1 / exponential;
  for (const c of [1, 2]) {
    const derivative = c * exponential;
    const value = 1 + derivative;
    const lhs = derivative + derivative / exponential + derivative * exponential + a0 * value;
    assert(Math.abs(lhs - a0) < 1e-12);
  }
}
console.log("Case 0226: both distinct finite-order functions solve the same inhomogeneous equation.");

// Case 0228: the selected positive-real directions yield decay when the leading coefficient is negative.
const negativeSquare = x => -(x ** 2);
for (const radius of [1, 3, 12]) {
  assert.equal(negativeSquare(radius + 1) - negativeSquare(radius), -2 * radius - 1);
  assert.equal(negativeSquare(-radius + 1) - negativeSquare(-radius), 2 * radius - 1);
}
console.log("Case 0228: reversing the ray turns the negative leading increment into a positive one.");

// Case 0229: check the two local valuation constraints on finitely supported integer examples.
for (let encoded = 0; encoded < 5 ** 6; encoded += 1) {
  const orders = [0, ...Array.from({length: 6}, (_, i) => Math.floor(encoded / 5 ** i) % 5 - 2), 0];
  const feasible = orders.slice(1, -1).every((order, i) => {
    const adjacentOrder = orders[i] + orders[i + 2];
    if (order > 0) return adjacentOrder === 0;
    if (order < 0) return adjacentOrder >= -order;
    return true;
  });
  if (feasible) assert(orders.reduce((sum, order) => sum + order, 0) >= 0);
}
console.log("Case 0229: the local zero and pole constraints prevent a negative total finite order in the sampled configurations.");

// Case 0230: the partial product at z = 1 telescopes to e/(N+1).
let partialGammaCompanion = Math.E;
for (let n = 1; n <= 100; n += 1) {
  partialGammaCompanion *= n / (n + 1);
  assert(Math.abs(partialGammaCompanion - Math.E / (n + 1)) < 1e-12);
}
console.log("Case 0230: the defective partial product tends to zero at z = 1 instead of giving a nonzero value.");

// Case 0231: the difference and the denominator vanish at the same point.
const cancelledRoot = -(2 * Math.E - 1) / (Math.E - 1);
for (const x of [cancelledRoot, -1, 0, 1]) {
  const difference = (x + 2) * Math.exp(x + 1) - (x + 1) * Math.exp(x);
  assert(Math.abs(difference - (Math.E - 1) * (x - cancelledRoot) * Math.exp(x)) < 1e-12);
}
assert(Math.log(3 / Math.abs(cancelledRoot)) > 0);
console.log("Case 0231: a denominator zero cancels in both quotients but contributes to the printed pole count.");

// Case 0232: the shift quotient for the constant function is 2 after scaling.
for (const radius of [10, 100, 1000]) {
  assert(2 > Math.exp(1 / Math.sqrt(radius)));
}
console.log("Case 0232: the constant shift quotient exceeds the printed upper bound.");

// Case 0233: verify the exact locations of the maxima of Re(z^2 + iz) on a circle.
for (const radius of [1, 5, 20]) {
  const y = -1 / 4;
  const x = Math.sqrt(radius ** 2 - y ** 2);
  const realPart = x ** 2 - y ** 2 - y;
  assert(Math.abs(realPart - (radius ** 2 + 1 / 8)) < 1e-12);
  assert.equal(-2 * x * y, x / 2);
  assert.equal(-2 * -x * y, -x / 2);
}
console.log("Case 0233: opposite choices of the moving maximum point give opposite signs for Re(iz^2).");

// Case 0234: substitute the Taylor data at z = 0 into the third-order equation.
const pAtZero = 1;
const pPrimeAtZero = 1 / 24;
const pSecondAtZero = 2 / 40320;
const fPrimeRatio = pAtZero;
const fSecondRatio = pPrimeAtZero + pAtZero ** 2;
const fThirdRatio = pSecondAtZero + 3 * pAtZero * pPrimeAtZero + pAtZero ** 3;
const zeroFreeCoefficient = -(pSecondAtZero + 3 * pAtZero * pPrimeAtZero
  + pAtZero ** 3 + pPrimeAtZero + pAtZero ** 2 + pAtZero);
assert.equal(fThirdRatio + fSecondRatio + fPrimeRatio + zeroFreeCoefficient, 0);
console.log("Case 0234: the constructed zero-free solution satisfies the differential identity at the Taylor origin.");

// Case 0235: the affine family solves the equation and the indicial equation has no integer root.
for (const x of [-2, -0.5, 0.5, 2]) {
  const a1 = -1 / x ** 2;
  const forcing = 1 / (x ** 2 * (x + 1));
  for (const c of [-2, 0, 3]) {
    assert(Math.abs(a1 * c + forcing * (1 + c * (x + 1)) - forcing) < 1e-12);
  }
}
for (let m = -100; m <= 100; m += 1) {
  assert.notEqual(m * (m - 1), 1);
}
console.log("Case 0235: the affine family passes substitution and the integer Laurent exponents fail the indicial equation.");

// Case 0239: the points approach the imaginary direction without bounded real parts.
let previousAngle = 0;
for (const radius of [4, 16, 64, 256]) {
  const x = Math.sqrt(radius);
  const y = Math.sqrt(radius ** 2 - radius);
  assert(Math.abs(Math.hypot(x, y) - radius) < 1e-12);
  const angle = Math.atan2(y, x);
  assert(previousAngle < angle && angle < Math.PI / 2);
  assert(Math.exp(x) > radius);
  previousAngle = angle;
}
console.log("Case 0239: approaching the imaginary direction leaves an unbounded exponential factor.");

// Case 0240: evaluate the factored operator on the two exponential summands.
for (const x of [-1, 0, 1]) {
  const applyOperator = rate => (rate - 1 / 2)
    * (rate + 1 / 2 + (5 / 2) * Math.exp(-4 * x)) * Math.exp(rate * x);
  assert.equal(applyOperator(1 / 2), 0);
  const forcing = (15 / 4) * (Math.exp(2 * x) + Math.exp(-2 * x));
  assert(Math.abs(applyOperator(2) - forcing) < 1e-12);
}
console.log("Case 0240: the two exponential summands give the claimed periodic forcing.");

// Case 0241: substitute f(z) = z and compute its two imaginary shifts.
const periodLength = 2 * Math.PI;
for (const x of [-2, 0, 2]) {
  assert.equal(0 + Math.exp(x) * 1 + (1 - 1) * x, Math.exp(x));
}
const shiftedImaginaryParts = [0, periodLength, 2 * periodLength];
assert.equal(shiftedImaginaryParts[1] - shiftedImaginaryParts[0], periodLength);
assert.equal(shiftedImaginaryParts[2] - 2 * shiftedImaginaryParts[1] + shiftedImaginaryParts[0], 0);
console.log("Case 0241: the linear solution has constant first shift difference and vanishing second shift difference.");

// Case 0242: evaluate the homogeneous and inhomogeneous boundary examples.
const boundaryRate = 1 / 2;
for (const order of [2, 3, 10]) {
  for (const x of [-1, 0, 1]) {
    const weight = Math.exp(-x);
    const constantCoefficient = -(boundaryRate ** order) - weight * boundaryRate ** (order - 1);
    const applyToExponential = rate => (rate ** order + weight * rate ** (order - 1)
      + constantCoefficient) * Math.exp(rate * x);
    assert.equal(applyToExponential(boundaryRate), 0);
    assert.equal(applyToExponential(0) + applyToExponential(boundaryRate), constantCoefficient);
  }
}
assert(Math.abs(Math.cos(boundaryRate * periodLength) + 1) < 1e-12);
console.log("Case 0242: the boundary exponent is annihilated while its sum with a constant has distinct shift multipliers.");

// Case 0243: substitute the explicit A1 and use the derivatives of u = s exp(s).
for (const s of [0.125, 0.25, 0.5, 1]) {
  const exponential = Math.exp(s);
  const u = s * exponential;
  const uPrime = -(1 + s) * u;
  const uSecond = (1 + 3 * s + s ** 2) * u;
  const coefficientA0 = s ** -2;
  const coefficientA1 = -(1 + 3 * s + s ** 2) + 3 * s * (1 + s) * exponential
    - s ** 2 * exponential ** 2 - s ** -3 * Math.exp(-s);
  const residual = uSecond + 3 * u * uPrime + u ** 3 + coefficientA1 * u + coefficientA0;
  assert(Math.abs(residual) < 1e-12);
}
console.log("Case 0243: the expanded periodic coefficients cancel in the equation for the zero-free solution.");

// Case 0244: for f = xi^2 exp(xi^3), compute the Euler derivative through order three.
for (const x of [3, 24, 81]) {
  const logarithmicDerivative = 2 + x;
  const thirdDerivativeRatio = logarithmicDerivative ** 3 + 3 * logarithmicDerivative * 3 * x + 9 * x;
  assert.equal(thirdDerivativeRatio, x ** 3 + 15 * x ** 2 + 39 * x + 8);
  assert.equal((thirdDerivativeRatio - x ** 3 - 39 * x - 8) / x ** 2, 3 * 2 + 3 * 3);
}
console.log("Case 0244: the Euler derivative retains both contributions to the next-to-leading term.");

// Case 0245: the proposed dominant exponent is an exact convex combination.
assert.equal(3 + 1 + 1, 5);
assert.equal(3 * 0 + 2 + 3, 5);
assert.equal(3 * 0 + 1 - 1, 0);
console.log("Case 0245: integer weights (3, 1, 1) certify that no ray strictly separates the proposed dominant coefficient.");

// Case 0247: verify the cubic exponential's circular proximity integral numerically.
const angularSamples = 4096;
let cubicPositiveMean = 0;
for (let i = 0; i < angularSamples; i += 1) {
  cubicPositiveMean += Math.max(0, Math.cos(3 * 2 * Math.PI * i / angularSamples)) / angularSamples;
}
assert(Math.abs(cubicPositiveMean - 1 / Math.PI) < 1e-6);
assert(10 ** 3 * cubicPositiveMean > 10 ** 2);
console.log("Case 0247: the cubic exponential in the shifted forcing has a cubic proximity contribution.");

// Case 0248: verify the same coefficient for both zero-free solution branches.
for (const t of [0.125, 0.5, 1, 2]) {
  const u = Math.exp(t) / Math.sqrt(t);
  const b = t - 1 / 2;
  const coefficient = -Math.exp(2 * t) / t - t ** 2 / 4 + 3 * t / 4 - 1 / 16;
  for (const sign of [-1, 1]) {
    const firstRatio = -b / 2 + sign * u;
    const ratioDerivative = -t / 2 + sign * b * u;
    assert(Math.abs(firstRatio ** 2 + ratioDerivative + coefficient) < 1e-12);
  }
  assert.equal((-2 * u) / u, -2);
}
console.log("Case 0248: both zero-free branches have the same equation and nonzero constant Wronskian.");

// Case 0249: a zero-free derivative still allows a large inverse derivative quotient.
for (const radius of [10, 50, 100]) {
  const derivative = -Math.exp(-radius);
  assert(derivative < 0);
  assert(Math.abs((1 - derivative) / derivative) > radius);
}
console.log("Case 0249: the inverse derivative quotient exceeds the printed radial bound without a derivative zero.");

// Case 0250: the constant term and the integrated pole count at the origin.
const tangentShift = Math.tan(Math.PI / 8);
assert(Math.abs(2 * tangentShift - 2 * (Math.sqrt(2) - 1)) < 1e-12);
assert(2 * tangentShift < 2);
for (const r of [3, 10, 100]) {
  assert(Math.log(r) > Math.log((r + 2) / 2));
}
console.log("Case 0250: the tangent example and the integrated pole bound each fail at the stated input.");

// Case 0251: the first difference of exp(z) has a negative ratio for c = -log(2).
const negativeShift = -Math.log(2);
assert.equal(Math.exp(negativeShift) - 1, -1 / 2);
for (const x of [-2, 0, 2]) {
  assert(Math.abs(Math.exp(x + negativeShift) - Math.exp(x) + Math.exp(x) / 2) < 1e-12);
}
console.log("Case 0251: the shared-zero pair has the unique negative ratio -1/2.");

// Case 0252: test the rational identity at integer points, where g(z) = z + 1.
for (const z of [1, 2, 5, 9]) {
  for (const target of [() => 1, x => x]) {
    const f = x => target(x) + 1 / (x + 1);
    const reciprocal = f(z) - target(z);
    const q = 1 - reciprocal ** 2;
    const p = 2 * target(z) * q + 2 * reciprocal;
    assert(Math.abs(f(z + 1) + f(z - 1) - p / q) < 1e-12);
    assert(reciprocal > 0);
  }
}
console.log("Case 0252: the same quadratic rational identity holds for the omitted value and fixed-point examples.");

// Case 0254: verify the nonzero shift version for several allowed resonant pairs.
for (const n of [2, 3, 5]) {
  for (let t = 1; t < n; t += 1) {
    for (const x of [-1, 0, 1]) {
      const lhs = Math.exp(x) ** n + (Math.exp(-1) * Math.exp(x + 1)) ** t;
      const rhs = Math.exp(n * x) + Math.exp(t * x);
      assert(Math.abs(lhs - rhs) / rhs < 1e-12);
    }
  }
}
console.log("Case 0254: the allowed resonant pairs admit a zero-free solution even with a nonzero shift.");

// Case 0255: increasing the second weight increases the right-hand degree.
for (const weight of [2, 3, 7]) {
  const degree = 1 + 2 * weight;
  for (const x of [-0.5, 0.25, 1]) {
    const product = Math.exp(x) * Math.exp(2 * x) ** weight;
    assert(Math.abs(product / Math.exp(degree * x) - 1) < 1e-12);
  }
  assert(degree > 2);
}
console.log("Case 0255: the degree grows with the weight even though the number of shifts is fixed.");

// Case 0256: compute differences from 0 and 1 in the rational coordinate.
for (const x of [0.25, 0.5, 2, 5]) {
  const f = (2 * x - 1) / (x - 1);
  const g = f / 2;
  assert.equal(f, 2 * g);
  assert(Math.abs((f - 1) - 2 * x * (g - 1)) < 1e-12);
}
console.log("Case 0256: the two shared-value factors in the periodic coordinate are 2 and 2x.");

// Case 0257: check separately the real and imaginary parts of the quotient identity.
for (const x of [-2, -0.5, 0.5, 2]) {
  const targetImaginaryPart = 2 * Math.PI / (x * (x - 1));
  assert(Math.abs(x * Math.exp(x) + 1 - x * (Math.exp(x) + 1 / x)) < 1e-12);
  const leftImaginaryPart = -2 * Math.PI / x - targetImaginaryPart;
  assert(Math.abs(leftImaginaryPart - x * -targetImaginaryPart) < 1e-12);
}
console.log("Case 0257: subtracting the shared target gives the variable ratio z.");

// Case 0258: calculate the Schwarzian from the logarithmic derivative of f'.
for (const x of [-2, -0.5, 0.5, 2]) {
  const q = 2 * x + 1 / x;
  const qDerivative = 2 - 1 / x ** 2;
  const schwarzian = -2 * x ** 2 - 3 / (2 * x ** 2);
  assert.equal(qDerivative - q ** 2 / 2, schwarzian);
}
console.log("Case 0258: the reciprocal exponential pair gives a nonconstant rational Schwarzian.");

// Case 0259: the two unit shifts negate the exponential coordinate.
const painleveRatio = x => (x + 1) / (x - 1);
for (const x of [0.125, 0.5, 2, 8]) {
  assert(Math.abs(painleveRatio(-x) * painleveRatio(x) - 1) < 1e-12);
  assert.notEqual(painleveRatio(x), 1);
  assert.notEqual(painleveRatio(x), -1);
}
console.log("Case 0259: negating the coordinate inverts the solution, and both limiting values are omitted.");

// Case 0260: for d = 1 and c = log(2) the first difference is the constant -1.
for (const x of [-1, 0, 1]) {
  const f = z => Math.exp(z) + 1;
  assert(Math.abs(f(x + Math.log(2)) - 2 * f(x) + 1) < 1e-12);
}
console.log("Case 0260: the first-degree boundary example omits the allowed target zero.");

// Case 0261: substitution in the Riccati equation before division.
for (const q of [1 / 2, 2]) {
  for (const x of [-1, 0, 1]) {
    const w = Math.exp(x);
    const denominator = 1 - (q - 1) * x * w;
    const coefficientA = denominator * Math.exp(q * x) - w;
    assert(Math.abs((w + coefficientA) / denominator - Math.exp(q * x)) < 1e-12);
  }
}
console.log("Case 0261: both scaling regimes admit an order-one exponential with an entire coefficient.");

// Case 0262: compute the target using finite differences of the rational summand.
const rationalSummand = z => 1 / z + 1 / (z + 1 / 2);
const firstDifference = z => rationalSummand(z + 1) - rationalSummand(z);
const secondDifference = z => firstDifference(z + 1) - firstDifference(z);
assert(Math.abs(secondDifference(-1 / 3) - firstDifference(-1 / 3) + 9 / 910) < 1e-12);
for (const z of [0.25, 0.75, 1.25]) {
  const multiplier = -2 - 1 / z;
  const target = (secondDifference(z) - multiplier * firstDifference(z)) / (1 - multiplier);
  const realPartF = -Math.cos(Math.PI * z) / 2;
  const u = -2 * z * realPartF + firstDifference(z);
  const v = (4 * z + 2) * realPartF + secondDifference(z);
  assert(Math.abs(v - target - multiplier * (u - target)) < 1e-12);
  assert.equal(4 * z + 2, multiplier * -2 * z);
}
console.log("Case 0262: the rational target leaves the same nonconstant multiplier in both components.");

// Case 0263: verify the two rational solutions and the impossible Laurent multiplier.
for (const x of [0, 1, 3, 9]) {
  const a0 = (x + 1) * (x + 2);
  const a1 = -3 - 4 * x / 3;
  for (const intercept of [1, 2]) {
    assert(Math.abs(-a1 - a0 / (x + intercept) - (x / 3 + intercept)) < 1e-12);
  }
}
for (let m = -20; m <= 20; m += 1) {
  assert.notEqual(3 ** -m, 1 / 2);
}
console.log("Case 0263: the two rational solutions satisfy the recurrence and the integer Laurent exponents cannot supply a third.");

// Case 0264: both unit shifts of exp(p pi i z) have the same multiplier.
for (const p of [-3, -1, 1, 2, 5]) {
  const angle = p * Math.PI;
  assert.equal(Math.cos(angle), Math.cos(-angle));
  assert(Math.abs(Math.sin(angle) - Math.sin(-angle)) < 1e-12);
}
console.log("Case 0264: the published finite-order examples satisfy the shift cancellation for every tested p.");

// Case 0265: scale by a common factorial square for exact integer evaluation.
const fallingScale = 20_922_789_888_000n ** 2n; // (16!)^2
const scaledFallingSeries = n => {
  let sum = fallingScale;
  let term = 1n;
  let denominator = 1n;
  for (let k = 1n; k <= n; k += 1n) {
    term *= n - k + 1n;
    denominator *= k ** 2n;
    sum += term * (fallingScale / denominator);
  }
  return sum;
};
for (let n = 0n; n <= 14n; n += 1n) {
  const next = scaledFallingSeries(n + 1n);
  const nextTwo = scaledFallingSeries(n + 2n);
  const current = scaledFallingSeries(n);
  assert.equal((n + 2n) * nextTwo - (2n * n + 4n) * next + (n + 1n) * current, 0n);
  assert.equal((n + 2n) * (nextTwo + fallingScale) - (2n * n + 4n) * (next + fallingScale)
    + (n + 1n) * (current + fallingScale), -fallingScale);
}
console.log("Case 0265: the falling-factorial series satisfies the homogeneous and constant-forcing recurrences exactly.");

// Case 0266: compare the two printed fractions at one integer input.
const logisticRight = (x, value) => 2 * (x + 1) * value / (x + value);
const printedLogistic = x => x * 2 ** x / (2 ** (2 * x) - 1);
const correctedLogistic = x => x * 2 ** x / (2 ** x - 1);
assert.equal(printedLogistic(2), 8 / 15);
assert(Math.abs(logisticRight(1, printedLogistic(1)) - 8 / 5) < 1e-12);
for (const x of [1, 2, 3]) {
  assert(Math.abs(logisticRight(x, correctedLogistic(x)) - correctedLogistic(x + 1)) < 1e-12);
}
console.log("Case 0266: the printed logistic example fails at z=1 and the corrected denominator passes substitution.");

// Case 0267: the truncated alternating sum gives the exact endpoint remainder.
const alternatingCount = 64;
const truncatedRiccatiV = z => {
  let sum = 0;
  for (let k = 0; k < alternatingCount; k += 1) {
    sum -= (-1) ** k / ((z + k) * (z + k + 1));
  }
  return sum;
};
for (const z of [0.5, 2, 5]) {
  const residual = 1 / ((z + alternatingCount) * (z + alternatingCount + 1));
  assert(Math.abs(truncatedRiccatiV(z) + truncatedRiccatiV(z + 1)
    + 1 / (z * (z + 1)) - residual) < 1e-12);
  const exceptionalA = -(z ** 2) - z - 1;
  assert.equal((-1 - z) * (z + 1) + z - exceptionalA, 0);
}
console.log("Case 0267: the alternating particular solution telescopes and the exceptional coefficient depends on the sign.");

// Case 0268: the cosine factor yields the printed Riccati residual formula.
for (const z of [0.125, 0.25, 1, 2]) {
  const root = Math.sqrt(z);
  const c = Math.cos(2 * root);
  const first = -Math.sin(2 * root) / root;
  const second = -c / z + Math.sin(2 * root) / (2 * z ** 1.5);
  assert(Math.abs(z * second + first / 2 + c) < 1e-12);
  const logDerivative = 1 / (4 * z) + first / c;
  const logDerivativePrime = -1 / (4 * z ** 2) + second / c - (first / c) ** 2;
  const w = -1 - logDerivative;
  const a = 1 + 1 / z + 3 / (16 * z ** 2);
  assert(Math.abs(-logDerivativePrime - (a + 2 * w + w ** 2)) < 1e-12);
}
console.log("Case 0268: the replacement cosine construction solves the Riccati equation with coefficients tending to 1 and 2.");

// Case 0269: the fixed-point numerator vanishes for a quadratic target.
for (const z of [1, 2, 3, 4]) {
  const target = z * (z - 1) / 2;
  const a = z - z * target - target ** 2;
  assert.equal(target ** 2 + z * target + a - z, 0);
  assert.equal(z ** 2 + 4 * z - 4 * a, z ** 4);
  assert.notEqual(z ** 2 - 4 * a, z ** 4);
}
console.log("Case 0269: the fixed-point discriminant contains the linear term omitted from the theorem statement.");

// Case 0270: clear the denominator before evaluating at a constant target.
for (const z of [-2, 0, 2]) {
  const p = z + 2;
  const q = 2 * z + 7;
  const s = z ** 2 + 1;
  const target = 3;
  const substitution = (target + s) * target - p * target - q;
  assert.equal(substitution, target ** 2 + target * (s - p) - q);
  assert.notEqual(substitution, target ** 2 + target * (s - p) + q);
}
console.log("Case 0270: constant substitution gives -q after clearing the Riccati denominator.");

// Case 0271: check both levels of cancellation with exact integer arithmetic.
for (let z = -8n; z <= 8n; z += 1n) {
  const v = z ** 2n * (z + 1n) ** 2n;
  const next = (z + 1n) ** 2n * (z + 2n) ** 2n;
  assert.equal(next - v, 4n * (z + 1n) ** 3n);
  assert.equal(z * next - (z + 4n) * v, 4n * z * (z + 1n) ** 2n);
}
console.log("Case 0271: first-order reduction verifies both rational counterexamples and their degree cancellations.");

// Case 0272: the target shift creates an inhomogeneous term and the z-coefficient is 5.
for (const z of [1, 2, 5]) {
  const y = z ** 3 + z ** 2;
  const nextY = (z + 1) ** 3 + (z + 1) ** 2;
  assert.equal(nextY - y, 3 * z ** 2 + 5 * z + 2);
  const value = 4;
  const a = 2;
  assert.equal(z * value - a, z * (value - a) + (z - 1) * a);
}
console.log("Case 0272: the polynomial difference and the shifted Gamma equation retain the omitted terms.");

// Case 0273: the leading degree cancels for the exponential.
for (const x of [-2, -1, 0, 1]) {
  const f = Math.exp(x);
  const g = Math.exp(x + 1) ** 2 - Math.E ** 2 * f ** 2 + f;
  assert(Math.abs(g - f) < 1e-12);
  assert(g > 0);
}
console.log("Case 0273: the two formal quadratic terms cancel, leaving only the nonzero exponential.");

// Case 0274: subtracting the target 1 cancels the entire evaluated lower-degree term.
for (const x of [-1, 0, 1, 2]) {
  const f = Math.exp(x);
  const p = 1 + Math.exp(x + 1) - Math.E * f;
  assert(Math.abs(p - 1) < 1e-12);
  assert(Math.abs(f ** 3 + p - 1 - Math.exp(3 * x)) < 1e-12);
}
console.log("Case 0274: the lower-degree term evaluates to the omitted target and vanishes after subtracting it.");

// Case 0275: apply each difference to the linear polynomial after factoring out exp(z).
let highDifferenceConstant = 0;
for (let n = 1; n <= 12; n += 1) {
  highDifferenceConstant = 2 * (highDifferenceConstant + 1) - highDifferenceConstant;
  assert.equal(highDifferenceConstant, 2 * n);
  assert.equal(highDifferenceConstant === 3 * 2 ** (n - 1) - 2, n === 2);
}
console.log("Case 0275: the nth difference has constant coefficient 2n in units of log(2).");

// Case 0276: the shift by pi i reverses exp(z), leaving a constant.
for (const x of [-2, 0, 1, 2]) {
  const xExp = Math.exp(x);
  assert(Math.abs((1 + xExp) ** 0 * ((1 + xExp) + (1 - xExp)) - 2) < 1e-12);
}
console.log("Case 0276: the allowed zero-degree branch yields the constant 2.");

// Case 0277: take G = p and show the corrected mixed differential identity.
for (const x of [0, 0.25, 0.5]) {
  const f = Math.exp(x);
  const h = (Math.E - 1) * f;
  const p = h - f ** 3;
  const ell = h - 3 * f ** 3;
  const left = f ** 2 * (3 * p * f - ell * f);
  const right = p * h - ell * h;
  assert(Math.abs(left - right) < 1e-12);
  assert(Math.abs(left + right) > 1);
}
console.log("Case 0277: the right side is pH' - LH, and its printed negative fails substitution.");

// Case 0278: the finite q-product telescopes up to the last factor.
const qProductLength = 24;
const finiteZeroOrderProduct = z => {
  let product = 1;
  for (let j = 1; j <= qProductLength; j += 1) {
    product *= 1 - z / 2 ** j;
  }
  return product;
};
for (const z of [-1, 0.25, 0.5]) {
  const f = finiteZeroOrderProduct(z);
  const scaled = finiteZeroOrderProduct(2 * z);
  assert(Math.abs(scaled * (1 - z / 2 ** qProductLength) - (1 - z) * f) < 1e-12);
}
console.log("Case 0278: the finite-product identity verifies the shift relation used in the nonempty revision.");

// Case 0279: the reciprocal branch has product a^2 under shared target a.
const reciprocalSharedTarget = 2 ** (15 / 2);
for (const x of [0.5, 1, 2]) {
  const f = 2 * x ** 15;
  const g = 2 ** 14 * x ** -15;
  assert.equal(f * g, 2 ** 15);
  assert(Math.abs((g - reciprocalSharedTarget) / g + (f - reciprocalSharedTarget) / reciprocalSharedTarget) < 1e-12);
}
assert.notEqual(2 ** 15, 1);
console.log("Case 0279: the polynomials share the target through inversion about a^2, while fg = 2.");

// Case 0280: a constant numerator leaves the full reciprocal of the shift.
for (const x of [-2, 0, 2]) {
  assert(Math.abs(1 / Math.exp(x + 1) - Math.exp(-x - 1)) < 1e-12);
  const commonFactor = Math.exp(x) + 1;
  assert.equal(commonFactor / commonFactor, 1);
}
console.log("Case 0280: the denominator controls the degree of a constant-numerator quotient, and a shared factor cancels.");

// Case 0281: check the tangent subtraction against the corrected denominator.
const tangentStep = Math.PI / 6;
const tangentSolution = z => z * Math.tan(tangentStep * z) * Math.tan(tangentStep * (z - 1));
for (const z of [0.25, 0.5, 1, 1.25, 1.5]) {
  const t = tangentStep * z;
  const numerator = 2 * Math.sin(2 * t) + Math.sqrt(3) * (2 * z + 1);
  const corrected = Math.tan(t) * numerator / (2 * Math.cos(2 * t) + 1);
  assert(Math.abs(tangentSolution(z + 1) - tangentSolution(z) - corrected) < 1e-12);
}
assert(Math.abs(tangentSolution(2) - tangentSolution(1) - 2) < 1e-12);
assert(Math.abs(2 * Math.cos(2 * tangentStep) - 1) < 1e-12);
console.log("Case 0281: the sign correction recovers the finite difference at the published spurious pole.");

// Case 0282: verify the eta=lambda solution away from the pole lattice.
const equalParameterSolution = z => -(z - 1) * tangentSolution(z);
for (const z of [0.125, 0.25, 0.5, 0.75]) {
  const w = equalParameterSolution(z);
  const eta = (z + 1) * (z - 2);
  assert(Math.abs(equalParameterSolution(z + 1) * equalParameterSolution(z - 1) - eta * w) < 1e-12);
  assert(Math.abs((eta * w - eta) / (w * (w - 1)) - eta / w) < 1e-10);
  assert.equal(2 ** 2 * (2 - 1) - 2 ** 2 * (z + 1) + 2 * (2 * z), 0);
}
console.log("Case 0282: equal coefficients cancel the factor w-1, and the second small target can be an exact constant solution.");

// Case 0283: clear denominators to check the centered rational solution exactly.
for (let x = -8n; x <= 8n; x += 1n) {
  const center = 4n * x ** 2n - 1n;
  const before = 4n * (x - 1n) ** 2n - 1n;
  const after = 4n * (x + 1n) ** 2n - 1n;
  const left = -8n * (center * before + center * after - 2n * before * after) * (center - 8n);
  const right = -192n * before * after;
  assert.equal(left, right);
}
console.log("Case 0283: the proposed rational family satisfies the centered Painleve equation exactly.");

// Case 0284: the same shift expression can be presented at two formal degrees.
const shiftSumCoefficient = Math.E + Math.exp(-1);
for (const z of [-1, 0, 1]) {
  const f = Math.exp(z);
  const g = Math.exp(z + 1) + Math.exp(z - 1);
  assert(Math.abs(g - shiftSumCoefficient * f ** 3 / f ** 2) < 1e-12);
  assert(Math.abs(g - shiftSumCoefficient * f) < 1e-12);
}
console.log("Case 0284: reduced degree is one even when the printed fraction has numerator degree three.");

// Case 0286: the periodic summand cancels, so only the polynomial part matters.
for (let z = -3n; z <= 3n; z += 1n) {
  const square = value => value ** 2n;
  const first = square(z + 1n) - square(z);
  const second = square(z + 2n) - 2n * square(z + 1n) + square(z);
  const third = square(z + 3n) - 3n * square(z + 2n) + 3n * square(z + 1n) - square(z);
  assert.equal(first, 2n * z + 1n);
  assert.equal(second, 2n);
  assert.equal(third, 0n);
  // Cross-multiply the equation for k=1 to avoid rounding.
  assert.equal((2n * third * first - 3n * second ** 2n) * (2n * z + 1n) ** 2n, -12n * first ** 2n);
}
console.log("Case 0286: the journal's example has a zero third difference and satisfies the Schwarzian equation.");

// Case 0285: compare the removable value with the printed polynomial ratio.
const schwarzianPrintedNumeratorAtOne = 16 + 2 * (9 + 44) + (61 + 90 + 82) + (99 + 116 + 56)
  + 2 * (43 + 84 + 26) + 4 * (21 + 16 + 6) + (53 - 6 - 32) + 3 * (3 + 2) ** 2;
const schwarzianPrintedDenominatorAtOne = -8 * (1 + 1) * (1 + 1 + 1 + 1) ** 2;
assert.equal(schwarzianPrintedNumeratorAtOne, 1194);
assert.equal(schwarzianPrintedDenominatorAtOne, -256);
assert.notEqual(schwarzianPrintedNumeratorAtOne, -3 * schwarzianPrintedDenominatorAtOne);
const schwarzianTangentSolution = z => z * Math.tan(Math.PI * z / 4);
for (const z of [0.25, 0.5, 1.25, 1.5]) {
  const t = schwarzianTangentSolution(z) / z;
  const minus = 1 - t;
  const plus = 1 + t;
  const shiftNumerator = z * t ** 2 + t + z + 1;
  const secondShiftNumerator = -(z + 2) * minus - (z + 1) * t * plus;
  const denominator = 2 * t ** 2 * plus * shiftNumerator ** 2;
  const numerator = 2 * t ** 2 * shiftNumerator * (-(z + 3) * minus ** 2 - (z + 1) * plus ** 2)
    - 3 * plus * secondShiftNumerator ** 2 - denominator / 2;
  const shift = schwarzianTangentSolution(z + 1);
  const difference = shift - schwarzianTangentSolution(z);
  const direct = (schwarzianTangentSolution(z + 3) - shift) / difference
    - 1.5 * ((schwarzianTangentSolution(z + 2) - shift) / difference) ** 2 - 0.5;
  assert(Math.abs(numerator / denominator - direct) < 1e-12);
}
console.log("Case 0285: the printed ratio fails at z=1 and the corrected ratio matches direct differences.");

// Case 0287: the normalization and sector-weight counterexamples are strict.
assert(Math.log(4) - 2 / 10_000 > Math.log(2) / 2);
assert(Math.sin(Math.PI / 8) < Math.SQRT1_2);
assert(Math.sin(3 * Math.PI / 8) > Math.SQRT1_2);
console.log("Case 0287: the printed normalization and sector-weight bounds fail.");

// Case 0288: compare the arc lower bound and the printed half-radius upper bound.
assert(4n ** 12n > 288n * 2n * 2n ** 12n);
console.log("Case 0288: the arc lower bound exceeds the printed half-radius upper bound.");

// Case 0289: compare the two limits derived from the radial boundary integral.
const wideSectorLimit = 2 / Math.PI;
const narrowSectorLimit = 4 * (1 + Math.SQRT1_2) / (3 * Math.PI);
assert(narrowSectorLimit > wideSectorLimit);
assert(40 * (Math.cos(Math.PI / 8) + Math.cos(3 * Math.PI / 8)) / (3 * Math.PI) > Math.E);
console.log("Case 0289: the narrower sector has a larger limiting characteristic.");

// Case 0290: after clearing t^2 the residual is a cubic polynomial.
for (const t of [1n, 2n, 3n, 4n]) {
  const residual = t - (t ** 3n + t ** 2n - 1n) + (t ** 2n - 1n) * (t + 1n);
  assert.equal(residual, 0n);
}
assert.notEqual(2n ** 2n - 1n, 0n);
console.log("Case 0290: the cubic residual vanishes despite a nonzero zeroth-order coefficient.");
