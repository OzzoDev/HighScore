# HighScore — Dice Scoring Game

A simple Node.js app that rolls dice and calculates the highest score each round.

## How scoring works

Each round, roll N dice. For every face value that appears, multiply it by how
many dice show that value. The **high score** is the largest product.

| Roll            | Products            | High Score |
|-----------------|---------------------|------------|
| [2, 3, 5, 5, 6] | 2×1, 3×1, 5×2, 6×1 | **10**     |
| [6, 6, 5, 6, 6] | 5×1, 6×4           | **24**     |
| [1, 1, 1, 1, 3] | 1×4, 3×1           | **4**      |

## Run the game

```sh
node main.js                  # defaults: 1000 rounds, 5 dice, 6 sides
node main.js 500 4 8          # 500 rounds, 4 dice, 8 sides
node main.js --help
```

## Run the tests

```sh
node calculations.test.js
```

## Project structure

| File                    | Purpose                                     |
|-------------------------|---------------------------------------------|
| `main.js`               | CLI entry point — parses args, starts game  |
| `calculations.js`       | Core logic: `calcHighScore`, `rollDice`, `runGame` |
| `calculations.test.js`  | Dependency-free test suite                  |
| `package.json`          | Project config (ES modules, npm scripts)    |
| `plan.md`               | Implementation plan for this rewrite        |
