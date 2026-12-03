import { getInput } from '../../getInput.ts';

export const year = '2026';
export const day = 'day3';
export const testsPart1 = [
  { input: getInput(`src/${year}/${day}/test1.txt`), result: 1 },
  { input: getInput(`src/${year}/${day}/test2.txt`), result: 1 },
  { input: getInput(`src/${year}/${day}/test3.txt`), result: 1 },
  { input: getInput(`src/${year}/${day}/test4.txt`), result: 1 },
  { input: getInput(`src/${year}/${day}/test5.txt`), result: 2 },
  { input: getInput(`src/${year}/${day}/test6.txt`), result: 2 },
  { input: getInput(`src/${year}/${day}/test7.txt`), result: 2 },
  { input: getInput(`src/${year}/${day}/test8.txt`), result: 2 },
  { input: getInput(`src/${year}/${day}/test9.txt`), result: 5 },
  { input: getInput(`src/${year}/${day}/test10.txt`), result: 30 },
];

export const testsPart2 = [
  { input: getInput(`src/${year}/${day}/test11.txt`), result: 1 },
  { input: getInput(`src/${year}/${day}/test12.txt`), result: 1 },
  { input: getInput(`src/${year}/${day}/test13.txt`), result: 1 },
  { input: getInput(`src/${year}/${day}/test14.txt`), result: 1 },
  { input: getInput(`src/${year}/${day}/test15.txt`), result: 6 },
  { input: getInput(`src/${year}/${day}/test16.txt`), result: 6 },
  { input: getInput(`src/${year}/${day}/test17.txt`), result: 5 },
  { input: getInput(`src/${year}/${day}/test18.txt`), result: 196 },
];

export const input = getInput(`src/${year}/${day}/input.txt`);

const isTree = (input: string[], x: number, y: number) => {
  try {
    return input[x][y] === '#';
  } catch {
    return false;
  }
};

export const part1 = (input: string[]): number => {
  let totalSquares = 0;
  for (var i = 0; i < input[0].length - 1; i += 1) {
    for (var j = 0; j < input.length - 1; j += 1) {
      if (input[i][j] === '#') {
        const maxRange = Math.min(input[0].length - i, input.length - j);
        for (var r = 1; r < maxRange; r += 1) {
          if (
            input[i + r][j] === '#' &&
            input[i][j + r] === '#' &&
            input[i + r][j + r] === '#'
          ) {
            totalSquares += 1;
          }
        }
      }
    }
  }
  return totalSquares;
};

// 0,1 1,4 0,3 3,4
// 0,1 1 3
export const part2 = (input: string[]): number => {
  const squares = new Set<string>();

  const trees: Record<string, [number, number]> = {};
  for (var i = 0; i < input[0].length; i += 1) {
    for (var j = 0; j < input.length; j += 1) {
      if (input[i][j] === '#') {
        trees[`${i},${j}`] = [i, j];
      }
    }
  }

  // console.debug(trees);

  Object.keys(trees).forEach((tree) => {
    Object.keys(trees).forEach((tree2) => {
      if (tree !== tree2) {
        const dx = trees[tree2][0] - trees[tree][0];
        const dy = trees[tree2][1] - trees[tree][1];

        const tree3 = `${trees[tree][0] + dy},${trees[tree][1] - dx}`;
        const tree4 = `${trees[tree2][0] + dy},${trees[tree2][1] - dx}`;

        // console.debug(dx, dy, tree, tree2, tree3, tree4);
        if (trees[tree3] && trees[tree4]) {
          squares.add([tree, tree2, tree3, tree4].sort().join('-'));
        }
      }
    });
  });

  return squares.size;
};
