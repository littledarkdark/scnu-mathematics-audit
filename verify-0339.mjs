import assert from "node:assert/strict";

function rootedCode(tree, vertex, parent) {
  const subtrees = tree[vertex].filter(child => child !== parent)
    .map(child => rootedCode(tree, child, vertex));
  return "(" + subtrees.sort().join("") + ")";
}

function treeCode(tree) {
  return tree.map((_, vertex) => rootedCode(tree, vertex, -1)).sort()[0];
}

function allTrees(order) {
  let trees = new Map([["()", [[]]]]);
  while (trees.values().next().value.length < order) {
    const next = new Map();
    for (const tree of trees.values()) {
      for (let parent = 0; parent < tree.length; parent++) {
        const candidate = tree.map(neighbors => neighbors.slice());
        candidate[parent].push(tree.length);
        candidate.push([parent]);
        next.set(treeCode(candidate), candidate);
      }
    }
    trees = next;
  }
  return trees;
}

function romanBySubsets(tree) {
  const neighborMasks = tree.map(neighbors =>
    neighbors.reduce((mask, vertex) => mask | (1 << vertex), 0));
  let best = tree.length;
  for (let selected = 0; selected < (1 << tree.length); selected++) {
    let covered = selected;
    let count = 0;
    for (let vertex = 0; vertex < tree.length; vertex++) {
      if (selected & (1 << vertex)) {
        count++;
        covered |= neighborMasks[vertex];
      }
    }
    let uncovered = 0;
    for (let vertex = 0; vertex < tree.length; vertex++) {
      if (!(covered & (1 << vertex))) uncovered++;
    }
    best = Math.min(best, 2 * count + uncovered);
  }
  return best;
}

function romanByTreeDP(tree) {
  function visit(vertex, parent) {
    const children = tree[vertex].filter(child => child !== parent)
      .map(child => visit(child, vertex));
    return [false, true].map(parentHasTwo => [0, 1, 2].map(label => {
      let cost = label;
      let extraForChildTwo = Infinity;
      for (const child of children) {
        const costs = child[Number(label === 2)];
        const cheapest = Math.min(...costs);
        cost += cheapest;
        extraForChildTwo = Math.min(extraForChildTwo, costs[2] - cheapest);
      }
      if (label === 0 && !parentHasTwo) cost += extraForChildTwo;
      return cost;
    }));
  }
  return Math.min(...visit(0, -1)[0]);
}

function buildTree(branches) {
  const tree = [[]];
  for (const branch of branches) {
    // A branch lists parent positions, using 0 for the common root.
    const positions = [0];
    for (const localParent of branch) {
      const parent = positions[localParent];
      const child = tree.length;
      positions.push(child);
      tree[parent].push(child);
      tree.push([parent]);
    }
  }
  return tree;
}

const types = [[0], [0, 1], [0, 1, 1], [0, 1, 1, 2], [0, 1, 1, 2, 3]];
const longArm = [0, 1, 2];
const printedTree = buildTree([types[0], types[2], types[2], types[2]]);
const before = buildTree([types[0], longArm, longArm, longArm]);
const after = buildTree([types[0], types[2], longArm, longArm]);
assert.equal(romanBySubsets(printedTree), 7);
assert.equal(romanBySubsets(before), 8);
assert.equal(romanBySubsets(after), 7);

const all = allTrees(11);
assert.equal(all.size, 235);
let admissible = 0;
let maximum = -Infinity;
let extremal = [];
for (const [code, tree] of all) {
  const gamma = romanBySubsets(tree);
  assert.equal(gamma, romanByTreeDP(tree), code);
  if (gamma !== 8) continue;
  admissible++;
  const zagreb = tree.reduce((total, neighbors) => total + neighbors.length ** 2, 0);
  if (zagreb > maximum) {
    maximum = zagreb;
    extremal = [];
  }
  if (zagreb === maximum) extremal.push(code);
}

const tuples = [[2, 0, 1, 0, 1], [0, 2, 2, 0, 0], [1, 1, 1, 1, 0], [2, 0, 0, 2, 0]];
const expectedCodes = tuples.map(tuple => treeCode(buildTree(tuple.flatMap(
  (count, i) => Array.from({ length: count }, () => types[i])))));
assert.equal(admissible, 30);
assert.equal(maximum, 48);
assert.deepEqual(extremal.sort(), expectedCodes.sort());

console.log("Published equality candidate: Roman domination number 7.");
console.log("Path-to-H3 transformation: Roman domination number 8 -> 7.");
console.log("235 nonisomorphic trees; 30 with Roman domination number 8.");
console.log("Maximum Zagreb index: 48, attained by four branch tuples:", tuples);
