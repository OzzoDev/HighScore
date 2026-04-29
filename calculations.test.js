import { calcHighScore, rollDice } from "./calculations.js";

// ── Lightweight test runner ──────────────────────────────────────────

let passed = 0;
let failed = 0;

function assertEqual(label, actual, expected) {
  if (actual === expected) {
    console.log(`  PASS  ${label}`);
    passed++;
  } else {
    console.log(`  FAIL  ${label}`);
    console.log(`        expected ${expected}, got ${actual}`);
    failed++;
  }
}

function assertThrows(label, fn) {
  try {
    fn();
    console.log(`  FAIL  ${label} (no error thrown)`);
    failed++;
  } catch {
    console.log(`  PASS  ${label}`);
    passed++;
  }
}

function group(name) {
  console.log(`\n${name}`);
}

// ── Tests ────────────────────────────────────────────────────────────

group("calcHighScore — basic examples");
assertEqual("[2,3,5,5,6] -> 10", calcHighScore([2, 3, 5, 5, 6]), 10);
assertEqual("[1,1,1,1,3] -> 4",  calcHighScore([1, 1, 1, 1, 3]), 4);
assertEqual("[1,3,1,3,1] -> 6",  calcHighScore([1, 3, 1, 3, 1]), 6);
assertEqual("[1,2,3,4,5] -> 5",  calcHighScore([1, 2, 3, 4, 5]), 5);
assertEqual("[6,6,5,6,6] -> 24", calcHighScore([6, 6, 5, 6, 6]), 24);

group("calcHighScore — edge cases");
assertEqual("empty array -> 0",       calcHighScore([]), 0);
assertEqual("single die [4] -> 4",    calcHighScore([4]), 4);
assertEqual("all same [3,3,3] -> 9",  calcHighScore([3, 3, 3]), 9);

group("calcHighScore — larger dice");
assertEqual("[20,20,20,1x7] -> 60",   calcHighScore([20, 20, 20, 1, 1, 1, 1, 1, 1, 1]), 60);
assertEqual("10x24 -> 240",           calcHighScore(new Array(10).fill(24)), 240);

group("calcHighScore — input validation");
assertThrows("non-array throws",       () => calcHighScore("hello"));
assertThrows("negative value throws",  () => calcHighScore([-1, 2]));
assertThrows("zero value throws",      () => calcHighScore([0, 3]));
assertThrows("non-integer throws",     () => calcHighScore([1.5, 2]));

group("rollDice — output shape");
const roll = rollDice(10, 24);
assertEqual("returns correct length",  roll.length, 10);
assertEqual("all values >= 1",         roll.every((v) => v >= 1), true);
assertEqual("all values <= 24",        roll.every((v) => v <= 24), true);

group("rollDice — input validation");
assertThrows("0 dice throws",          () => rollDice(0, 6));
assertThrows("0 sides throws",         () => rollDice(5, 0));

// ── Summary ──────────────────────────────────────────────────────────

const total = passed + failed;
console.log(`\n${total} tests: ${passed} passed, ${failed} failed\n`);
process.exit(failed > 0 ? 1 : 0);
