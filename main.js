import { runGame } from "./calculations.js";

const rounds = parseInt(process.argv[2]) || 1000;
const numDice = parseInt(process.argv[3]) || 5;
const numSides = parseInt(process.argv[4]) || 6;

runGame(rounds, numDice, numSides);
