import { runGame } from "./calculations.js";

if (process.argv.includes("--help")) {
  console.log("Usage: node main.js [rounds] [numDice] [numSides]");
  console.log("       node main.js 1000 5 6");
  process.exit(0);
}

const rounds   = parseInt(process.argv[2]) || 1000;
const numDice  = parseInt(process.argv[3]) || 5;
const numSides = parseInt(process.argv[4]) || 6;

runGame(rounds, numDice, numSides);
