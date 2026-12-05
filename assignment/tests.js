"use strict";

const assert = require("node:assert/strict");
const {
  reverseString,
  printTriangle,
  removeDuplicates,
  countCharacters,
  findMissingNumber,
  findSecondLargest,
  groupCarsByBrand,
  flattenArray,
  twoSum,
} = require("./basic-tasks");

const results = [];

function runTest(name, fn) {
  try {
    fn();
    results.push({ name, passed: true });
    console.log(`PASS: ${name}`);
  } catch (error) {
    results.push({ name, passed: false, error });
    console.error(`FAIL: ${name}`);
    console.error(`  ${error.message}`);
  }
}

// Task 1: Reverse a string
runTest("Task 1 - reverseString example ('Developer' -> 'repoleveD')", () => {
  assert.equal(reverseString("Developer"), "repoleveD");
});

runTest("Task 1 - reverseString edge cases (empty, single char, spaces)", () => {
  assert.equal(reverseString(""), "");
  assert.equal(reverseString("a"), "a");
  assert.equal(reverseString("ab cd!"), "!dc ba");
});

// Task 2: Print a triangle
runTest("Task 2 - printTriangle example (n = 3) prints and returns rows", () => {
  const logged = [];
  const originalLog = console.log;
  console.log = (msg) => logged.push(msg);
  try {
    const output = printTriangle(3);
    assert.equal(output, "*\n**\n***");
    assert.deepEqual(logged, ["*", "**", "***"]);
  } finally {
    console.log = originalLog;
  }
});

runTest("Task 2 - printTriangle edge cases (n = 0, negative, n = 1)", () => {
  const logged = [];
  const originalLog = console.log;
  console.log = (msg) => logged.push(msg);
  try {
    assert.equal(printTriangle(0), "");
    assert.equal(printTriangle(-3), "");
    assert.equal(printTriangle(1), "*");
    assert.deepEqual(logged, ["*"]);
  } finally {
    console.log = originalLog;
  }
});

// Task 3: Remove duplicates
runTest("Task 3 - removeDuplicates example ([3, 1, 3, 2, 1] -> [3, 1, 2])", () => {
  assert.deepEqual(removeDuplicates([3, 1, 3, 2, 1]), [3, 1, 2]);
});

runTest("Task 3 - removeDuplicates edge cases (empty, negatives, all same)", () => {
  assert.deepEqual(removeDuplicates([]), []);
  assert.deepEqual(removeDuplicates([5, 5, 5]), [5]);
  assert.deepEqual(removeDuplicates([-2, 0, -2, 3, 0, -1]), [-2, 0, 3, -1]);
});

// Task 4: Count characters
runTest("Task 4 - countCharacters example ('hello')", () => {
  assert.deepEqual(countCharacters("hello"), { h: 1, e: 1, l: 2, o: 1 });
});

runTest("Task 4 - countCharacters edge cases (empty, case, prototype key)", () => {
  assert.deepEqual(countCharacters(""), {});
  assert.deepEqual(countCharacters("Aa a"), { A: 1, a: 2, " ": 1 });
  assert.deepEqual(countCharacters("toString"), {
    t: 2,
    o: 1,
    S: 1,
    r: 1,
    i: 1,
    n: 1,
    g: 1,
  });
});

// Task 5: Find the missing number
runTest("Task 5 - findMissingNumber example (n = 6, [6, 2, 1, 5, 3] -> 4)", () => {
  assert.equal(findMissingNumber(6, [6, 2, 1, 5, 3]), 4);
});

runTest("Task 5 - findMissingNumber edge cases (missing first, last, n = 1)", () => {
  assert.equal(findMissingNumber(3, [2, 3]), 1);
  assert.equal(findMissingNumber(3, [1, 2]), 3);
  assert.equal(findMissingNumber(1, []), 1);
});

// Task 6: Find the second-largest distinct number
runTest("Task 6 - findSecondLargest examples", () => {
  assert.equal(findSecondLargest([10, 50, 30, 50, 40]), 40);
  assert.equal(findSecondLargest([7, 7]), null);
});

runTest("Task 6 - findSecondLargest edge cases (empty, single, negatives)", () => {
  assert.equal(findSecondLargest([]), null);
  assert.equal(findSecondLargest([42]), null);
  assert.equal(findSecondLargest([-10, -5, -20]), -10);
  assert.equal(findSecondLargest([-3, -3, -3]), null);
  assert.equal(findSecondLargest([1, 2]), 1);
});

// Task 7: Group cars by brand
runTest("Task 7 - groupCarsByBrand example", () => {
  const input = [
    { brand: "Tata", model: "Punch" },
    { brand: "Maruti", model: "Swift" },
    { brand: "Tata", model: "Nexon" },
  ];
  assert.deepEqual(groupCarsByBrand(input), {
    Tata: ["Punch", "Nexon"],
    Maruti: ["Swift"],
  });
});

runTest("Task 7 - groupCarsByBrand edge cases (empty, multiple brands)", () => {
  assert.deepEqual(groupCarsByBrand([]), {});
  assert.deepEqual(
    groupCarsByBrand([
      { brand: "Hyundai", model: "Creta" },
      { brand: "Kia", model: "Seltos" },
      { brand: "Hyundai", model: "Venue" },
    ]),
    {
      Hyundai: ["Creta", "Venue"],
      Kia: ["Seltos"],
    }
  );
});

// Task 9: Flatten nested arrays
runTest("Task 9 - flattenArray example", () => {
  assert.deepEqual(
    flattenArray([1, [2, [], [3, [4, 5]]], 6, [7, 8]]),
    [1, 2, 3, 4, 5, 6, 7, 8]
  );
});

runTest("Task 9 - flattenArray edge cases (empty, nested empty, negatives)", () => {
  assert.deepEqual(flattenArray([]), []);
  assert.deepEqual(flattenArray([[], [[]], [[[]]]]), []);
  assert.deepEqual(flattenArray([-1, [0, [-2, [3]]]]), [-1, 0, -2, 3]);
});

// Task 11: Two Sum
runTest("Task 11 - twoSum example ([3, 3, 7], target = 6 -> [0, 1])", () => {
  assert.deepEqual(twoSum([3, 3, 7], 6), [0, 1]);
});

runTest("Task 11 - twoSum edge cases (no pair, empty, negatives, zeros, distinct index)", () => {
  assert.deepEqual(twoSum([1, 2, 3], 10), []);
  assert.deepEqual(twoSum([], 5), []);
  assert.deepEqual(twoSum([5], 5), []);
  assert.deepEqual(twoSum([-3, 4, 3, 90], 0), [0, 2]);
  assert.deepEqual(twoSum([0, 4, 3, 0], 0), [0, 3]);
  assert.deepEqual(twoSum([3, 2, 4], 6), [1, 2]);
});

const passedCount = results.filter((r) => r.passed).length;
const failedCount = results.length - passedCount;

console.log(`\nSummary: ${passedCount}/${results.length} tests passed.`);

if (failedCount > 0) {
  process.exitCode = 1;
}
