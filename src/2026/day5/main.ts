import { getInput } from '../../getInput.ts';

export const year = '2026';
export const day = 'day5';
export const testsPart1 = [
  { input: ['[9] [*9] [/2] [1->9] [oct] [bksp]'], result: 4268 },
];

export const testsPart2 = [
  { input: ['[9] [*9] [/2] [1->9] [oct] [bksp]'], result: 35332647 },
];

export const input = getInput(`src/${year}/${day}/input.txt`);

const doInstruction = (
  cur: number,
  ins: string,
  limitTo4Digits = false,
): number => {
  let newNumber = cur;
  if (ins.includes('*')) {
    newNumber = cur * parseInt(ins.substring(1));
  } else if (ins.includes('/')) {
    newNumber = Math.floor(cur / parseInt(ins.substring(1)));
  } else if (ins.includes('->')) {
    const i = ins.indexOf('->');
    newNumber = parseInt(
      `${cur}`.replaceAll(ins.substring(0, i), ins.substring(i + 2)),
    );
  } else if (ins === 'oct') {
    newNumber = parseInt(cur.toString(8));
  } else if (ins === 'bksp') {
    if (`${cur}`.length === 1) {
      newNumber = 0;
    } else {
      newNumber = parseInt(`${cur}`.substring(0, `${cur}`.length - 1));
    }
  } else if (cur === 0) {
    newNumber = parseInt(ins);
  } else {
    newNumber = parseInt(`${cur}` + ins);
  }
  if (limitTo4Digits && `${newNumber}`.length > 4) {
    return cur;
  }
  return newNumber;
};

export const part1 = (input: string[]): number => {
  const outcomes = new Set<number>([0]);
  const buttons = input[0].replaceAll('[', '').replaceAll(']', '').split(' ');

  let newOutcomes = new Set<number>();
  for (var i = 1; i <= 3; i += 1) {
    for (const outcome of outcomes) {
      for (const button of buttons) {
        newOutcomes.add(doInstruction(outcome, button));
      }
    }

    for (var o of newOutcomes) {
      outcomes.add(o);
    }
  }
  return [...outcomes].reduce((acc, cur) => acc + cur);
};

export const part2 = (input: string[]): number => {
  const outcomes = new Set<number>([0]);
  const buttons = input[0].replaceAll('[', '').replaceAll(']', '').split(' ');

  let newOutcomes = new Set<number>();
  let numberOfOutcomes = 0;
  let newNumberOfOutcomes = 1;
  while (newNumberOfOutcomes > numberOfOutcomes) {
    newOutcomes = new Set<number>();
    numberOfOutcomes = outcomes.size;
    for (const outcome of outcomes) {
      for (const button of buttons) {
        newOutcomes.add(doInstruction(outcome, button, true));
      }
    }

    for (var o of newOutcomes) {
      outcomes.add(o);
    }
    newNumberOfOutcomes = outcomes.size;
  }
  return [...outcomes].reduce((acc, cur) => acc + cur);
};
