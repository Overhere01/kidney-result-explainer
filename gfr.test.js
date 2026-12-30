// Run with: node --test
// Expected values were worked out by hand from the published equation.
const test = require("node:test");
const assert = require("node:assert/strict");
const { egfr, likelyRange, stageOf } = require("./gfr.js");

test("equation above and below the creatinine threshold", () => {
  assert.equal(egfr({ sex: "male", age: 30, creatinine: 1 }), 104);
  assert.equal(egfr({ sex: "male", age: 0, creatinine: 0.9 }), 142);
  assert.equal(egfr({ sex: "female", age: 0, creatinine: 0.35 }), 170); // 142 x 1.012 x 2^0.241
});

test("likely range is the values within 30% of the estimate", () => {
  assert.deepEqual(likelyRange(47), [36, 67]);
});

test("stage boundaries", () => {
  const cases = { 90: "1", 89: "2", 60: "2", 59: "3a", 45: "3a", 44: "3b", 30: "3b", 29: "4", 15: "4", 14: "5", 0: "5" };
  for (const [value, want] of Object.entries(cases)) assert.equal(stageOf(Number(value)).short, want, value);
});

test("the page's three examples", () => {
  assert.equal(egfr({ sex: "male", age: 30, creatinine: 1.2 }), 83);
  assert.equal(egfr({ sex: "male", age: 75, creatinine: 1.2 }), 63);
  assert.equal(egfr({ sex: "female", age: 75, creatinine: 1.2 }), 47);
});
