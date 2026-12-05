"use strict";

/**
 * Task 1: Reverse a string without using Array.prototype.reverse().
 * Time Complexity: O(n) | Space Complexity: O(n)
 *
 * @param {string} str
 * @returns {string}
 */
function reverseString(str) {
  if (typeof str !== "string") {
    throw new TypeError("Input must be a string");
  }

  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}

/**
 * Task 2: Print a right-angled triangle of stars with n rows using nested loops.
 * Returns the generated pattern string for verification.
 * Time Complexity: O(n^2) | Space Complexity: O(n^2)
 *
 * @param {number} n
 * @returns {string}
 */
function printTriangle(n) {
  if (!Number.isInteger(n) || n <= 0) {
    return "";
  }

  const rows = [];
  for (let row = 1; row <= n; row++) {
    let line = "";
    for (let col = 1; col <= row; col++) {
      line += "*";
    }
    console.log(line);
    rows.push(line);
  }

  return rows.join("\n");
}

/**
 * Task 3: Remove duplicates from an array while preserving original order.
 * Does not use Set.
 * Time Complexity: O(n^2) | Space Complexity: O(n)
 *
 * @param {Array} arr
 * @returns {Array}
 */
function removeDuplicates(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError("Input must be an array");
  }

  const unique = [];
  for (let i = 0; i < arr.length; i++) {
    const item = arr[i];
    if (!unique.includes(item)) {
      unique.push(item);
    }
  }
  return unique;
}

/**
 * Task 4: Count the frequency of each character in a string.
 * Time Complexity: O(n) | Space Complexity: O(k) where k is unique characters
 *
 * @param {string} str
 * @returns {Record<string, number>}
 */
function countCharacters(str) {
  if (typeof str !== "string") {
    throw new TypeError("Input must be a string");
  }

  const counts = {};
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    counts[ch] = Object.hasOwn(counts, ch) ? counts[ch] + 1 : 1;
  }
  return counts;
}

/**
 * Task 5: Find the single missing integer from 1..n.
 * Uses the arithmetic series sum formula: n * (n + 1) / 2.
 * Time Complexity: O(n) | Space Complexity: O(1)
 *
 * @param {number} n
 * @param {number[]} nums
 * @returns {number}
 */
function findMissingNumber(n, nums) {
  if (!Number.isInteger(n) || n < 1) {
    throw new RangeError("n must be a positive integer");
  }
  if (!Array.isArray(nums)) {
    throw new TypeError("nums must be an array");
  }

  const expectedSum = (n * (n + 1)) / 2;
  let actualSum = 0;
  for (let i = 0; i < nums.length; i++) {
    actualSum += nums[i];
  }

  return expectedSum - actualSum;
}

/**
 * Task 6: Find the second-largest distinct number without using sort().
 * Returns null if fewer than two distinct numbers exist.
 * Time Complexity: O(n) | Space Complexity: O(1)
 *
 * @param {number[]} nums
 * @returns {number | null}
 */
function findSecondLargest(nums) {
  if (!Array.isArray(nums)) {
    throw new TypeError("Input must be an array");
  }

  let largest = null;
  let secondLargest = null;

  for (let i = 0; i < nums.length; i++) {
    const num = nums[i];
    if (typeof num !== "number" || Number.isNaN(num)) {
      continue;
    }

    if (largest === null || num > largest) {
      if (largest !== null) {
        secondLargest = largest;
      }
      largest = num;
    } else if (num < largest && (secondLargest === null || num > secondLargest)) {
      secondLargest = num;
    }
  }

  return secondLargest;
}

/**
 * Task 7: Group car model names by brand, preserving input order.
 * Time Complexity: O(n) | Space Complexity: O(n)
 *
 * @param {Array<{brand: string, model: string}>} cars
 * @returns {Record<string, string[]>}
 */
function groupCarsByBrand(cars) {
  if (!Array.isArray(cars)) {
    throw new TypeError("Input must be an array");
  }

  const grouped = {};
  for (let i = 0; i < cars.length; i++) {
    const car = cars[i];
    if (!car || typeof car.brand !== "string" || typeof car.model !== "string") {
      continue;
    }

    if (!Object.hasOwn(grouped, car.brand)) {
      grouped[car.brand] = [];
    }
    grouped[car.brand].push(car.model);
  }

  return grouped;
}

/**
 * Task 9: Flatten nested arrays of arbitrary depth without using Array.prototype.flat().
 * Preserves element order and handles empty nested arrays.
 * Time Complexity: O(n) total elements | Space Complexity: O(n + d) where d is max depth
 *
 * @param {Array} arr
 * @returns {Array}
 */
function flattenArray(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError("Input must be an array");
  }

  const result = [];

  function flattenHelper(items) {
    for (let i = 0; i < items.length; i++) {
      const current = items[i];
      if (Array.isArray(current)) {
        flattenHelper(current);
      } else {
        result.push(current);
      }
    }
  }

  flattenHelper(arr);
  return result;
}

/**
 * Task 11: Two Sum - Return zero-based indices of two distinct elements adding to target.
 * Uses a hash map for O(n) average time complexity.
 * Returns [] if no valid pair exists.
 * Time Complexity: O(n) | Space Complexity: O(n)
 *
 * @param {number[]} nums
 * @param {number} target
 * @returns {number[]}
 */
function twoSum(nums, target) {
  if (!Array.isArray(nums)) {
    throw new TypeError("nums must be an array");
  }

  const seenIndices = new Map();

  for (let i = 0; i < nums.length; i++) {
    const current = nums[i];
    const complement = target - current;

    if (seenIndices.has(complement)) {
      return [seenIndices.get(complement), i];
    }

    // Store the first index seen so duplicate values can still form pairs later.
    if (!seenIndices.has(current)) {
      seenIndices.set(current, i);
    }
  }

  return [];
}

if (require.main === module) {
  const taskRunners = {
    1: () => console.log("Task 1:", reverseString("Developer")),
    2: () => {
      console.log("Task 2:");
      printTriangle(3);
    },
    3: () => console.log("Task 3:", removeDuplicates([3, 1, 3, 2, 1])),
    4: () => console.log("Task 4:", countCharacters("hello")),
    5: () => console.log("Task 5:", findMissingNumber(6, [6, 2, 1, 5, 3])),
    6: () => console.log("Task 6:", findSecondLargest([10, 50, 30, 50, 40])),
    7: () =>
      console.log(
        "Task 7:",
        groupCarsByBrand([
          { brand: "Tata", model: "Punch" },
          { brand: "Maruti", model: "Swift" },
          { brand: "Tata", model: "Nexon" },
        ])
      ),
    8: () =>
      console.log(
        "Task 8 is a browser app. Open assignment/counter-app/index.html or run a local server and visit /counter-app/"
      ),
    9: () =>
      console.log("Task 9:", flattenArray([1, [2, [], [3, [4, 5]]], 6, [7, 8]])),
    10: () =>
      console.log(
        "Task 10 is a browser app. Open assignment/car-listing/index.html or run a local server and visit /car-listing/"
      ),
    11: () => console.log("Task 11:", twoSum([3, 3, 7], 6)),
  };

  const arg = process.argv[2];

  if (!arg || arg === "all") {
    for (const id of ["1", "2", "3", "4", "5", "6", "7", "9", "11"]) {
      taskRunners[id]();
    }
  } else if (Object.hasOwn(taskRunners, arg)) {
    taskRunners[arg]();
  } else {
    console.error(`Unknown task "${arg}". Pass a task number (1-11) or "all".`);
    process.exitCode = 1;
  }
}

module.exports = {
  reverseString,
  printTriangle,
  removeDuplicates,
  countCharacters,
  findMissingNumber,
  findSecondLargest,
  groupCarsByBrand,
  flattenArray,
  twoSum,
};
