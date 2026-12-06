import assert from "node:assert/strict";

const side = [0, 1];
const plusRight = (_first, second) => second;
const plusLeft = (first, _second) => first;
const times = Math.min;
const alpha = () => 0;
const beta = () => 0;
const zero = 0;

function checkSideSemiring(plus) {
  for (const i of side) {
    assert.equal(times(i, i), i);
    for (const j of side) {
      for (const k of side) {
        assert.equal(plus(plus(i, j), k), plus(i, plus(j, k)));
        assert.equal(times(times(i, j), k), times(i, times(j, k)));
        assert.equal(times(plus(i, j), k), plus(times(i, k), times(j, k)));
        assert.equal(times(i, plus(j, k)), plus(times(i, j), times(i, k)));
      }
    }
  }
}

function checkCompatibility(plus, corrected) {
  // The middle and right components each consist only of 0.
  const lambda = zero;
  const mu = zero;
  const nu = zero;
  const betaMultiplier = k => corrected ? nu : k;
  for (const j of side) {
    assert.ok(side.includes(alpha(lambda, j)));
    assert.equal(beta(lambda, j), zero);
    for (const k of side) {
      assert.equal(plus(alpha(lambda, j), alpha(plus(beta(lambda, j), mu), k)),
        alpha(lambda, plus(j, alpha(mu, k))));
      assert.equal(plus(beta(lambda, plus(j, alpha(mu, k))), beta(mu, k)),
        beta(plus(beta(lambda, j), mu), k));
      for (const i of side) {
        assert.equal(plus(times(i, k), times(alpha(lambda, j), k)),
          plus(times(i, k), alpha(times(lambda, nu), times(j, k))));
        assert.equal(plus(times(beta(lambda, j), betaMultiplier(k)), times(mu, nu)),
          plus(beta(times(lambda, nu), times(j, k)), times(mu, nu)));
        assert.equal(plus(times(k, i), times(k, alpha(lambda, j))),
          plus(times(k, i), alpha(times(nu, lambda), times(k, j))));
        assert.equal(plus(times(betaMultiplier(k), beta(lambda, j)), times(nu, mu)),
          plus(beta(times(nu, lambda), times(k, j)), times(nu, mu)));
      }
    }
  }
  assert.equal(alpha(zero, zero), zero);
  assert.equal(beta(zero, zero), zero);
}

function additionOnW(plus, i, j) {
  // Use the first coordinate to identify (i, 0, 0).
  return plus(i, alpha(zero, j));
}

function inverseInW(plus, i, j) {
  const add = (left, right) => additionOnW(plus, left, right);
  return add(add(i, j), i) === i && add(add(j, i), j) === j;
}

checkSideSemiring(plusRight);
checkCompatibility(plusRight, false);
assert.ok(side.every(i => side.every(j => additionOnW(plusRight, i, j) === 0)));
assert.ok(side.every(j => !inverseInW(plusRight, 1, j)));

checkSideSemiring(plusLeft);
checkCompatibility(plusLeft, true);
assert.ok(side.every(i => side.every(j => additionOnW(plusLeft, i, j) === i)));
assert.ok(side.every(i => inverseInW(plusLeft, i, 0)));

console.log("The published conditions hold on two elements, but (1, 0, 0) has no additive inverse.");
console.log("The corrected orientation gives left-zero addition, and (0, 0, 0) is a transversal.");
