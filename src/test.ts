import { inspect, isDeepStrictEqual } from 'node:util';

const aocDay = process.argv[2];
if (!aocDay || !/^\d{4}\/day(?:0?[1-9]|1\d|2[0-5])$/.test(aocDay)) {
  throw new Error('Please provide a valid puzzle, e.g. 2025/day1');
}

const {
  year,
  day,
  part1,
  part2,
  testsPart1,
  testsPart2,
  input,
  extraPropsPart1 = {},
  extraPropsPart2 = {},
} = await import(`./${aocDay}/main.ts`);

type TestPart = {
  input: string | string[];
  result: unknown;
  extraProps?: Record<string, unknown>;
};

console.log(`🎅 ${year} ${day}`);

const format = (value: unknown) =>
  inspect(value, {
    depth: null,
    breakLength: Infinity,
    compact: true,
    maxArrayLength: null,
    maxStringLength: null,
  }).replace(/\r/g, '\\r').replace(/\n/g, '\\n');

const formatError = (error: unknown) =>
  error instanceof Error
    ? `${error.name}: ${error.message}`.replace(/\r/g, '\\r').replace(/\n/g, '\\n')
    : format(error);

const runPart = (
  part: number,
  icon: string,
  solve: (input: TestPart['input'], extraProps: Record<string, unknown>) => unknown,
  extraProps: Record<string, unknown>,
) => {
  const start = performance.now();
  const debug = console.debug;
  console.debug = () => {};
  try {
    const result = solve(input, extraProps);
    console.log(`${icon} part ${part}: ${result} (⌛ ${Number(performance.now() - start).toFixed(6)} ms)`);
  } catch (error) {
    process.exitCode = 1;
    console.log(`${icon} ❌ part ${part}: ${formatError(error)}`);
  } finally {
    console.debug = debug;
  }
};

const runTests = (
  part: number,
  cases: TestPart[],
  solve: (input: TestPart['input'], extraProps: Record<string, unknown>) => unknown,
) => {
  cases.forEach(({ input, result, extraProps = {} }, index) => {
    let actual: unknown;
    try {
      actual = solve(input, extraProps);
    } catch (error) {
      process.exitCode = 1;
      console.log(`🎄 ❌ part ${part} test ${index + 1} | want: ${format(result)} | threw: ${formatError(error)}`);
      return;
    }

    const passed = isDeepStrictEqual(actual, result);
    if (!passed) process.exitCode = 1;
    const details = passed ? '' : ` | want: ${format(result)} | got: ${format(actual)}`;
    console.log(`🎄 ${passed ? '✅' : '❌'} part ${part} test ${index + 1}${details}`);
  });
};

runPart(1, '🎄', part1, extraPropsPart1);
runPart(2, '⛄️', part2, extraPropsPart2);

runTests(1, testsPart1 as TestPart[], part1);
runTests(2, testsPart2 as TestPart[], part2);
