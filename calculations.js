export const calcHighScore = (numbers) => {
  if (!Array.isArray(numbers)) {
    throw new Error("Input must be an array");
  }

  if (numbers.length === 0) {
    return 0;
  }

  const freqMap = new Map();

  for (const num of numbers) {
    if (!Number.isInteger(num)) {
      throw new Error("All nums must be integers");
    }

    if (num < 1) {
      throw new Error("All nums must be greater than 0");
    }

    freqMap.set(num, (freqMap.get(num) || 0) + 1);
  }

  let max = 0;

  for (const [num, count] of freqMap) {
    const score = num * count;

    if (score > max) {
      max = score;
    }
  }

  return max;
};

export const rollDice = (numDice, numSides) => {
  if (numDice < 1 || numSides < 1) {
    throw new Error("numDice and numSides must be greater than 0");
  }

  const result = new Array(numDice);

  for (let i = 0; i < numDice; i++) {
    result[i] = Math.floor(Math.random() * numSides) + 1;
  }

  return result;
};

export const runGame = (rounds = 1000, numDice = 5, numSides = 6) => {
  const scores = [];
  const start = performance.now();

  for (let i = 1; i <= rounds; i++) {
    const numbers = rollDice(numDice, numSides);
    const score = calcHighScore(numbers);
    scores.push(score);

    console.log(`Round ${i}: ${score}`);
  }

  const time = (performance.now() - start).toFixed(2);

  console.log(
    `${rounds} rounds (${numDice}dice, ${numSides} sides) completed in ${time}ms`,
  );
};
