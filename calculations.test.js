import { calcHighScore, rollDice } from "./calculations.js";

let passed = 0;
let failed = 0;

function assert(label, actual, expected) {
  if (actual === expected) {
    console.log(`${label} - PASS`);
    passed++;
  } else {
    console.log(`${label} - FAIL: Expected ${expected} but got ${actual}`);
    failed++;
  }
}

function assertThrows(label, fn) {
  try {
    fn();
    console.log(`${label} - FAIL: Expected an error but no error was thrown`);
    failed++;
  } catch (e) {
    console.log(`${label} - PASS`);
    passed++;
  }
}

//Examples
console.log("\nProvided examples:");
assert("[2,3,5,5,6] → 10", calcHighScore([2, 3, 5, 5, 6]), 10);
assert("[1,1,1,1,3] → 4", calcHighScore([1, 1, 1, 1, 3]), 4);
assert("[1,3,1,3,1] → 6", calcHighScore([1, 3, 1, 3, 1]), 6);
assert("[1,2,3,4,5] → 5", calcHighScore([1, 2, 3, 4, 5]), 5);
assert("[6,6,5,6,6] → 24", calcHighScore([6, 6, 5, 6, 6]), 24);

//Larger dice / more sides
console.log("\nLarger dice:");
assert(
  "[20,20,20,1,1,1,1,1,1,1] → 60",
  calcHighScore([20, 20, 20, 1, 1, 1, 1, 1, 1, 1]),
  60,
);
assert(
  "[24,24,24,24,24,24,24,24,24,24] → 240",
  calcHighScore(new Array(10).fill(24)),
  240,
);

//Input validation
console.log("\nInput validation:");
assertThrows("Non-array input throws", () => calcHighScore("hello"));
assertThrows("Negative face value throws", () => calcHighScore([-1, 2]));
assertThrows("Zero face value throws", () => calcHighScore([0, 3]));
assertThrows("Non-integer face value throws", () => calcHighScore([1.5, 2]));

//rollDice sanity checks
console.log("\nrollDice:");
const roll = rollDice(10, 24);
assert("rollDice returns correct length", roll.length, 10);
assert(
  "All faces greater than or equal to 1",
  roll.every((f) => f >= 1),
  true,
);
assert(
  "All faces less than or equal to 24",
  roll.every((f) => f <= 24),
  true,
);
assertThrows("rollDice(0, 6) throws", () => rollDice(0, 6));
assertThrows("rollDice(5, 0) throws", () => rollDice(5, 0));

console.log(`\n${passed + failed} tests: ${passed} passed, ${failed} failed\n`);
process.exit(failed > 0 ? 1 : 0);