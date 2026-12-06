import assert from "node:assert/strict";

const compose = (outer, inner) => inner.map(value => outer[value]);
const key = transform => transform.join(",");

function verify(sizes, expectedCount) {
  const representatives = [];
  const representativeOf = [];
  for (const size of sizes) {
    const representative = representativeOf.length;
    representatives.push(representative);
    representativeOf.push(...Array(size).fill(representative));
  }
  const identity = representativeOf.map((_, index) => index);
  const isRepresentative = point => representativeOf[point] === point;
  const preserves = transform => transform.every((image, point) =>
    representativeOf[image] === transform[representativeOf[point]]);

  const semigroup = [];
  for (let code = 0; code < identity.length ** identity.length; code++) {
    let remaining = code;
    const transform = identity.map(() => {
      const image = remaining % identity.length;
      remaining = Math.floor(remaining / identity.length);
      return image;
    });
    if (preserves(transform)) semigroup.push(transform);
  }
  assert.equal(semigroup.length, expectedCount);

  // Use the definition on p. 524, testing every possible pair of witnesses
  // through the intersection of their independently computed products.
  const lower = new Map();
  for (const upper of semigroup) {
    const leftProducts = new Set();
    const rightProducts = new Set();
    for (const witness of semigroup) {
      const left = compose(upper, witness);
      if (key(compose(left, witness)) === key(left)) leftProducts.add(key(left));
      rightProducts.add(key(compose(witness, upper)));
    }
    lower.set(key(upper), new Set([...leftProducts].filter(x => rightProducts.has(x))));
  }

  let verified = 0;
  for (const upper of semigroup) {
    const image = [...new Set(upper)];
    if (image.length < 2) {
      assert.deepEqual([...lower.get(key(upper))], [key(upper)]);
      continue;
    }
    const nonRepresentative = image.find(point => !isRepresentative(point));
    const b = nonRepresentative ?? image[1];
    const a = nonRepresentative === undefined ? image[0] : representativeOf[b];
    const candidate = upper.map(value => value === b ? a : value);
    assert(preserves(candidate));
    assert.notEqual(key(candidate), key(upper));
    assert(lower.get(key(upper)).has(key(candidate)));
    for (const middle of lower.get(key(upper))) {
      if (middle === key(candidate) || middle === key(upper)) continue;
      assert(!lower.get(middle).has(key(candidate)));
    }
    verified++;
  }

  assert.equal(verified, semigroup.length - representatives.length);
  console.log(sizes.join("+") + " classes: " + semigroup.length +
    " transformations, " + verified + " verified lower covers");
}

verify([3, 2], 65);
verify([3, 2, 1], 252);
