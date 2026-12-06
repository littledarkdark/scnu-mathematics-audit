import assert from "node:assert/strict";

const values = [-1, 0, 1];
const maps = values.flatMap(first => values.map(second => [first, second]));
const code = ([first, second]) => 3 * (first + 1) + second + 1;
const zero = code([-1, -1]);
const identity = code([0, 1]);
const product = maps.map(left => maps.map(right =>
  code(left.map(value => value < 0 ? -1 : right[value]))));
const domain = maps.map(map => code(map.map((value, point) => value < 0 ? -1 : point)));

function components(vertices, edges) {
  const adjacency = new Map(vertices.map(vertex => [vertex, []]));
  for (const [from, to] of edges) {
    adjacency.get(from).push(to);
    adjacency.get(to).push(from);
  }
  const remaining = new Set(vertices);
  const partition = [];
  while (remaining.size) {
    const start = remaining.values().next().value;
    const component = [];
    const stack = [start];
    remaining.delete(start);
    while (stack.length) {
      const vertex = stack.pop();
      component.push(vertex);
      for (const neighbor of adjacency.get(vertex)) {
        if (remaining.delete(neighbor)) stack.push(neighbor);
      }
    }
    partition.push(component.sort((a, b) => a - b).join(","));
  }
  return partition.sort();
}

let closed = 0;
for (let mask = 1; mask < (1 << maps.length); mask += 2) {
  const elements = maps.map((_, i) => i).filter(i => mask & (1 << i));
  const members = new Set(elements);
  if (!elements.every(x => members.has(domain[x]) &&
      elements.every(y => members.has(product[x][y])))) continue;
  closed++;
  const nonzero = elements.filter(x => x !== zero);
  const overlap = [];
  const productEdges = [];
  for (const x of nonzero) {
    for (const y of nonzero) {
      const xy = product[x][y];
      if (xy === zero) continue;
      overlap.push([x, y]);
      productEdges.push([x, xy], [y, xy]);
    }
  }
  const withIdentity = [...new Set([...elements, identity])];
  const ideals = new Map(nonzero.map(x => [x, new Set(withIdentity.flatMap(a =>
    withIdentity.map(b => product[product[a][x]][b])).filter(value => value !== zero))]));
  const idealEdges = [];
  for (const x of nonzero) {
    for (const y of nonzero) {
      if ([...ideals.get(x)].some(value => ideals.get(y).has(value))) idealEdges.push([x, y]);
    }
  }
  assert.deepEqual(components(nonzero, overlap), components(nonzero, productEdges));
  assert.deepEqual(components(nonzero, overlap), components(nonzero, idealEdges));
}
assert.equal(closed, 34);

const idOnFirstPoint = code([0, -1]);
const counterexample = [idOnFirstPoint, identity];
assert.equal(components(counterexample, []).length, 2);
assert.equal(product[idOnFirstPoint][identity], idOnFirstPoint);
assert.equal(components(counterexample, [[idOnFirstPoint, identity]]).length, 1);

console.log("The two nonzero idempotents belong to one irreducible summand.");
console.log("The three component constructions agree in all 34 closed two-point models.");
