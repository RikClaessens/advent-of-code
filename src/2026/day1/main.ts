import { getInput } from '../../getInput.ts';

export const year = '2026';
export const day = 'day1';
export const testsPart1 = [
  { input: getInput(`src/${year}/${day}/test.txt`), result: 186276 },
];

export const testsPart2 = [
  { input: getInput(`src/${year}/${day}/test.txt`), result: 193050 },
];

export const input = getInput(`src/${year}/${day}/input.txt`);

const getMostOrLeastThingamajigs = (input: string[], most = true): number => {
  const ids: Record<number, number> = {};
  input
    .map((i) => parseInt(i))
    .forEach((n) => {
      if (!ids[n]) {
        ids[n] = 0;
      }
      ids[n] += 1;
    });

  return Object.entries(ids)
    .sort((a, b) => (most ? b[1] - a[1] : a[1] - b[1]))
    .slice(0, 3)
    .map(([k, v]) => parseInt(k))
    .reduce((previous, current) => previous * current, 1);
};

export const part1 = (input: string[]): number =>
  getMostOrLeastThingamajigs(input);

export const part2 = (input: string[]): number =>
  getMostOrLeastThingamajigs(input, false);
