# Advent of Code

Use Node.js 26 and pnpm. With nvm, run `nvm install` and `nvm use` first, then:

```bash
pnpm install
pnpm run input 2024/day01
pnpm run aoc 2024/day01
```

Set `AOC_SESSION` in your environment or a local `.env` file, using the
complete cookie header (for example, `AOC_SESSION=session=...`). The input
command creates the puzzle directory if needed. To create a puzzle from the
template, fetch its input, and open the puzzle page, use `pnpm run init 2026/day01`.
The runner watches for changes; use `pnpm run aoc:once 2024/day01` to run once.
It runs both parts on the puzzle input first, then reports each example,
showing expected and actual values for failures.
`console.debug` output is hidden for puzzle input runs but shown for examples.
Failed examples or errors produce a nonzero exit status.
Run infrastructure tests with `pnpm test` and type-check them with
`pnpm run check`. npm packages use your pnpm/npm registry configuration,
including `~/.npmrc`.

Puzzle inputs and example files are Git-ignored. Restore or create the example
files referenced by the puzzle (such as `src/2025/day1/test.txt`), and fetch
your personal input with `pnpm run input 2025/day1` before running it. For the
2025 day 1 example, the sample input is also in `test/infrastructure.test.ts`.

To run a standalone puzzle script directly, use
`node --import tsx path/to/script.ts`.

## All AoC Stars

```
[2026]  2* / 24* (AoC++)
[2025] 24* / 24* (AoC++)
[2024] 50* / 50* (AoC++)
[2023] 50* / 50* (AoC++)
[2022] 34* / 50*
[2021] 36* / 50*
[2020] 26* / 50*
[2019]
[2018]
[2017] 50* / 50*
[2016] 50* / 50*
[2015] 50* / 50*

Total stars: 370*
```
