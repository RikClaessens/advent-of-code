import { getInput } from '../../getInput.ts';

export const year = '2026';
export const day = 'day4';
export const testsPart1 = [
  { input: ['rgbrgbrgbr'], result: 3 },
  { input: ['rgbrgbrgbr', '?rv'], result: 5 },
  { input: ['?rv'], result: 2 },
  { input: ['o??v???y'], result: 5 },
  { input: ['??bg?v??'], result: 4 },
  { input: ['??b?????'], result: 1 },
  { input: ['???'], result: 1 },
  {
    input: ['rgbrgbrgbr', '?rv', 'o??v???y', '??bg?v??', '??b?????', '???'],
    result: 16,
  },
];

export const testsPart2 = [
  {
    input: [
      'rro??',
      '?g',
      '?g???',
      '??r?????',
      '??g?',
      '??',
      'yy?v?o',
      '???v',
      'b?g??',
      '?y??v?or',
      '????r?o',
      '??',
      '?????',
      '?r??v?r',
    ],
    result: 16,
  },
];

export const input = getInput(`src/${year}/${day}/input.txt`);

const printBarcode = (instruction: string, length: number): string => {
  const left = length % instruction.length;
  const barcode = `${instruction.repeat(Math.floor(length / instruction.length))}${instruction.substring(0, left)}`;
  return barcode;
};

const barcodeMatches = (barcode: string, testBarcode: string) => {
  if (barcode.length !== testBarcode.length) {
    return false;
  }
  for (var i = 0; i < barcode.length; i += 1) {
    if (barcode[i] !== '?' && barcode[i] !== testBarcode[i]) {
      return false;
    }
  }
  return true;
};

const replaceQuestionMarks = (barcode: string, length: number): string => {
  const newBarcode: string[] = [];
  for (var i = 0; i < barcode.length; i += 1) {
    if (barcode[i] !== '?') {
      newBarcode.push(barcode[i]);
    } else {
      let replacementFound = false;
      let check = i % length;
      while (!replacementFound && check < barcode.length) {
        if (barcode[check] !== '?') {
          replacementFound = true;
          newBarcode.push(barcode[check]);
        }
        check += length;
      }
      if (!replacementFound) {
        newBarcode.push('x');
      }
    }
  }
  return newBarcode.join('');
};

const shortestInstructionToPrintBarcode = (barcode: string): number => {
  let instruction = '';
  for (var i = 1; i <= barcode.length; i += 1) {
    let replacedBarcode = '';
    replacedBarcode = replaceQuestionMarks(barcode, i);
    instruction = replacedBarcode.substring(0, i);

    if (barcodeMatches(barcode, printBarcode(instruction, barcode.length))) {
      break;
    }
  }
  return instruction.length;
};

export const part1 = (input: string[]): number => {
  const instructionCounts = input.map(shortestInstructionToPrintBarcode);
  return instructionCounts.reduce((acc, cur) => acc + cur, 0);
};

export const part2 = (input: string[]): number => {
  const barcode = input.join('');
  return shortestInstructionToPrintBarcode(barcode);
};
