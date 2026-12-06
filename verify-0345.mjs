import assert from "node:assert/strict";

// K and k stand for the two operators with a superscript circle in Table 1.
const generators = ["K", "k", "T", "t"];
const printed = new Map([
  ["K", ["K", "k", "KT", "Kt"]],
  ["k", ["K", "k", "kT", "kt"]],
  ["T", ["TK", "kT", "T", "t"]],
  ["t", ["tK", "tk", "T", "t"]],
  ["KT", ["TK", "kT", "KT", "Kt"]],
  ["Kt", ["KtK", "Ktk", "KT", "Kt"]],
  ["KtK", ["KtK", "Ktk", "KtKT", "KtK"]],
  ["Ktk", ["KtK", "Ktk", "kT", "kt"]],
  ["KtKT", ["TK", "kT", "KtKT", "KtK"]],
  ["tk", ["tK", "tk", "kT", "kt"]],
  ["tK", ["tK", "tk", "tKT", "tK"]],
  ["tKT", ["TK", "kT", "tKT", "tK"]],
  ["kt", ["K", "kt", "kT", "kt"]],
  ["ktK", ["ktK", "kt", "ktKT", "ktK"]],
  ["ktKT", ["TK", "kT", "ktKT", "ktK"]],
  ["kT", ["TK", "kT", "kT", "kt"]],
  ["TK", ["TK", "kT", "TK", "TKt"]],
  ["TKt", ["TKt", "TKtk", "TK", "TKt"]],
  ["TKtk", ["TKt", "TKtk", "kT", "kt"]],
]);
const elements = [...printed.keys()];

function multiply(table, left, right) {
  let result = left;
  for (const generator of right) result = table.get(result)[generators.indexOf(generator)];
  return result;
}

const rawProduct = (left, right) => multiply(printed, left, right);
assert.equal(rawProduct(rawProduct("k", "t"), "Kt"), "Kt");
assert.equal(rawProduct("k", rawProduct("t", "Kt")), "K");

const corrected = new Map(printed);
corrected.set("kt", ["ktK", ...printed.get("kt").slice(1)]);
const product = (left, right) => multiply(corrected, left, right);
for (const x of elements) {
  for (const y of elements) {
    for (const z of elements) {
      assert.equal(product(product(x, y), z), product(x, product(y, z)), [x, y, z].join(" "));
    }
  }
}

assert.deepEqual(elements.filter(x => product(x, x) !== x), ["KT", "Kt", "KtKT", "tk"]);
assert.deepEqual(elements.filter(x => !elements.some(y => product(product(x, y), x) === x)),
  ["KT", "Kt"]);

const canonical = values => [...new Set(values)].sort().join(",");
const withIdentity = ["", ...elements];
const rightIdeal = x => canonical(withIdentity.map(y => product(x, y)));
const leftIdeal = x => canonical(withIdentity.map(y => y ? product(y, x) : x));
const twoSidedIdeal = x => canonical(withIdentity.flatMap(
  y => withIdentity.map(z => product(y ? product(y, x) : x, z))));

const diagrams = [
  [["K", "k"]],
  [["t", "T"]],
  [["KT", "Kt"]],
  [["KtK", "KtKT", "Ktk"], ["tK", "tKT", "tk"]],
  [["TKt", "TK", "kT", "kt", "ktK", "ktKT", "TKtk"]],
];
const blocks = new Map();
for (const x of elements) {
  const key = twoSidedIdeal(x);
  if (!blocks.has(key)) blocks.set(key, []);
  blocks.get(key).push(x);
}
assert.deepEqual([...blocks.values()].map(canonical).sort(),
  diagrams.map(box => canonical(box.flat())).sort());
for (const box of diagrams) {
  for (const [row, items] of box.entries()) {
    for (const [column, x] of items.entries()) {
      for (const [otherRow, otherItems] of box.entries()) {
        for (const [otherColumn, y] of otherItems.entries()) {
          assert.equal(rightIdeal(x) === rightIdeal(y), row === otherRow);
          assert.equal(leftIdeal(x) === leftIdeal(y), column === otherColumn);
        }
      }
    }
  }
}

console.log("Corrected table: all 6,859 triples associate.");
console.log("Non-idempotents, irregular elements, and Diagram 2 agree with Proposition 3.10.");
