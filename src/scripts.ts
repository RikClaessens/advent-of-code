import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import open from 'open';

const parseDay = (aocDay: string | undefined) => {
  const match = /^(\d{4})\/day(0?[1-9]|1\d|2[0-5])$/.exec(aocDay ?? '');
  if (!match) {
    throw new Error('Please provide a valid puzzle, e.g. 2025/day1');
  }
  return { year: match[1], day: Number(match[2]), dayText: match[2] };
};

export const fetchInput = async (aocDay = process.argv[2]) => {
  const { year, day } = parseDay(aocDay);
  const session = process.env.AOC_SESSION;
  if (!session) {
    throw new Error('Please set the AOC_SESSION environment variable');
  }

  const response = await fetch(
    `https://adventofcode.com/${year}/day/${day}/input`,
    { headers: { Cookie: session } },
  );
  if (!response.ok) {
    throw new Error(`Failed to fetch input: HTTP ${response.status} ${response.statusText}`);
  }

  const text = await response.text();
  const outputDir = `src/${aocDay}`;
  const outputFile = `${outputDir}/input.txt`;
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputFile, text.replace(/\r?\n$/, ''), 'utf8');
  console.log(`🎄 Input written to ${outputFile}`);
};

export const initAoCDay = (aocDay = process.argv[2]) => {
  const { year, dayText } = parseDay(aocDay);
  mkdirSync(`src/${aocDay}`, { recursive: true });

  const template = readFileSync('src/template/dayxx/main.ts', 'utf8')
    .replace('yyyy', year)
    .replace('dd', dayText);
  writeFileSync(`src/${aocDay}/main.ts`, template, 'utf8');
};

export const openBrowser = async (aocDay = process.argv[2]) => {
  const { year, day } = parseDay(aocDay);
  await open(`https://adventofcode.com/${year}/day/${day}`);
};
