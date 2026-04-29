/**
 * Count how many times each value appears in the array.
 * Returns a Map of { value -> count }.
 */
function buildFrequencyMap(numbers) {
  const freq = new Map();
  for (const n of numbers) {
    freq.set(n, (freq.get(n) || 0) + 1);
  }
  return freq;
}

/**
 * Calculate the high score for a set of dice.
 *
 * Rule: for each face value, multiply it by how many dice show that value.
 * The high score is the largest such product.
 *
 * Example: [2, 3, 5, 5, 6] -> 5*2 = 10
 */
export function calcHighScore(dice) {
  if (!Array.isArray(dice)) {
    throw new Error("Input must be an array");
  }
  if (dice.length === 0) {
    return 0;
  }

  for (const value of dice) {
    if (!Number.isInteger(value)) {
      throw new Error("All values must be integers");
    }
    if (value < 1) {
      throw new Error("All values must be at least 1");
    }
  }

  const freq = buildFrequencyMap(dice);

  let highScore = 0;
  for (const [value, count] of freq) {
    const score = value * count;
    if (score > highScore) {
      highScore = score;
    }
  }

  return highScore;
}

/**
 * Roll `numDice` dice, each with `numSides` sides (1 to numSides).
 * Returns an array of face values.
 */
export function rollDice(numDice, numSides) {
  if (numDice < 1 || numSides < 1) {
    throw new Error("Both numDice and numSides must be at least 1");
  }

  const results = [];
  for (let i = 0; i < numDice; i++) {
    results.push(Math.floor(Math.random() * numSides) + 1);
  }
  return results;
}

/**
 * Run the full game: roll dice for a number of rounds, print each round's
 * result, and display a summary with min/max/average scores.
 */
export function runGame(rounds = 1000, numDice = 5, numSides = 6) {
  console.log(`\nRolling ${numDice}d${numSides} for ${rounds} rounds...\n`);

  const scores = [];
  const start = performance.now();

  for (let round = 1; round <= rounds; round++) {
    const dice = rollDice(numDice, numSides);
    const score = calcHighScore(dice);
    scores.push(score);
    console.log(`  Round ${round}: rolled [${dice.join(", ")}] -> score ${score}`);
  }

  const elapsed = (performance.now() - start).toFixed(2);

  const min = Math.min(...scores);
  const max = Math.max(...scores);
  const avg = (scores.reduce((sum, s) => sum + s, 0) / scores.length).toFixed(1);

  console.log(`\n--- Summary ---`);
  console.log(`  Rounds:  ${rounds}`);
  console.log(`  Dice:    ${numDice}d${numSides}`);
  console.log(`  Min:     ${min}`);
  console.log(`  Max:     ${max}`);
  console.log(`  Average: ${avg}`);
  console.log(`  Time:    ${elapsed} ms\n`);
}
