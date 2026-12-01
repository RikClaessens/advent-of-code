import { deepStrictEqual, equal, match, rejects, throws } from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { after, test } from 'node:test';
import { getInput, getInputAsString, makeDir, writeToFile } from '../src/getInput.ts';
import { fetchInput, initAoCDay } from '../src/scripts.ts';

const root = resolve(import.meta.dirname, '..');
const tsx = import.meta.resolve('tsx');
const temp = mkdtempSync(join(tmpdir(), 'aoc-node-test-'));
const originalCwd = process.cwd();
const originalSession = process.env.AOC_SESSION;
const originalFetch = globalThis.fetch;

after(() => {
  process.chdir(originalCwd);
  if (originalSession === undefined) delete process.env.AOC_SESSION;
  else process.env.AOC_SESSION = originalSession;
  globalThis.fetch = originalFetch;
  rmSync(temp, { recursive: true, force: true });
});

test('input helpers preserve text and report filesystem errors', () => {
  const dir = join(temp, 'files', 'nested');
  makeDir(dir);
  makeDir(dir);
  const file = join(dir, 'input.txt');
  writeToFile(file, 'first\nsecond\n');
  equal(getInputAsString(file), 'first\nsecond\n');
  deepStrictEqual(getInput(file), ['first', 'second', '']);
  throws(() => getInput(join(dir, 'missing')));
});

test('initialization preserves the day format in the generated template', () => {
  process.chdir(temp);
  mkdirSync('src/template/dayxx', { recursive: true });
  writeFileSync(
    'src/template/dayxx/main.ts',
    readFileSync(join(root, 'src/template/dayxx/main.ts')),
  );
  initAoCDay('2025/day1');
  match(readFileSync('src/2025/day1/main.ts', 'utf8'), /day = 'day1'/);
  initAoCDay('2024/day01');
  match(readFileSync('src/2024/day01/main.ts', 'utf8'), /day = 'day01'/);
  throws(() => initAoCDay('../day01'), /valid puzzle/);
});

test('fetching input preserves content and never writes an HTTP error', async () => {
  process.chdir(temp);
  process.env.AOC_SESSION = 'session=test';
  let url = '';
  let cookie = '';
  globalThis.fetch = async (input, init) => {
    url = String(input);
    cookie = new Headers(init?.headers).get('cookie') ?? '';
    return new Response('one\ntwo\n', { status: 200 });
  };
  await fetchInput('2024/day01');
  equal(url, 'https://adventofcode.com/2024/day/1/input');
  equal(cookie, 'session=test');
  equal(readFileSync('src/2024/day01/input.txt', 'utf8'), 'one\ntwo');

  globalThis.fetch = async () => new Response('unchanged', { status: 200 });
  await fetchInput('2024/day01');
  equal(readFileSync('src/2024/day01/input.txt', 'utf8'), 'unchanged');

  globalThis.fetch = async () => new Response('denied', { status: 403 });
  await rejects(fetchInput('2024/day01'), /HTTP 403/);
  equal(readFileSync('src/2024/day01/input.txt', 'utf8'), 'unchanged');
  delete process.env.AOC_SESSION;
  await rejects(fetchInput('2024/day01'), /AOC_SESSION/);
  await rejects(fetchInput('../day01'), /valid puzzle/);
});

test('fetching input creates missing year and day directories', async () => {
  process.chdir(temp);
  process.env.AOC_SESSION = 'session=test';
  globalThis.fetch = async () => new Response('puzzle input\n', { status: 200 });
  await fetchInput('2099/day1');
  equal(readFileSync('src/2099/day1/input.txt', 'utf8'), 'puzzle input');
});

const runNode = (args: string[]) =>
  spawnSync(process.execPath, [
    '--import', tsx,
    ...args,
  ], { cwd: temp, encoding: 'utf8' });

test('runner executes an unchanged puzzle and its examples', () => {
  const dir = join(temp, 'src/2025/day1');
  mkdirSync(dir, { recursive: true });
  const sample = 'L68\nL30\nR48\nL5\nR60\nL55\nL1\nL99\nR14\nL82';
  writeFileSync(join(dir, 'test.txt'), sample);
  writeFileSync(join(dir, 'input.txt'), sample);
  const result = runNode([join(root, 'src/test.ts'), '2025/day1']);
  equal(result.status, 0, result.stderr + result.stdout);
  match(result.stdout, /part 1: 3/);
  match(result.stdout, /part 2: 6/);
  match(result.stdout, /pass 2/);

  writeFileSync(join(dir, 'test.txt'), 'L1');
  const failing = runNode([join(root, 'src/test.ts'), '2025/day1']);
  equal(failing.status, 1, failing.stderr + failing.stdout);
  match(failing.stdout, /fail/);
});

test('puzzle imports, TypeScript enums, and the embedded test work in Node', () => {
  const dir = join(temp, 'src/2017/day21');
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'input.txt'), '');
  const code = `
    import { strictEqual } from 'node:assert';
    const puzzle = await import(${JSON.stringify(join(root, 'src/2016/day17/main.ts'))});
    strictEqual(puzzle.part1('ihgpwlah'), 'DDRRRD');
    const mining = await import(${JSON.stringify(join(root, 'src/2015/day4/main.ts'))});
    strictEqual(mining.part1('abcdef'), 609043);
    const keys = await import(${JSON.stringify(join(root, 'src/2016/day14/main.ts'))});
    strictEqual(keys.part1('abc'), 22728);
    await import(${JSON.stringify(join(root, 'src/2016/day5/main.ts'))});
    await import(${JSON.stringify(join(root, 'src/2017/day21/main.ts'))});
    await import(${JSON.stringify(join(root, 'src/2017/day19/main.ts'))});
  `;
  const mazeDir = join(temp, 'src/2017/day19');
  mkdirSync(mazeDir, { recursive: true });
  writeFileSync(join(mazeDir, 'test.txt'), '');
  writeFileSync(join(mazeDir, 'input.txt'), '');
  const hashDir = join(temp, 'src/2016/day17');
  mkdirSync(hashDir, { recursive: true });
  writeFileSync(join(hashDir, 'input.txt'), 'ihgpwlah');
  for (const day of ['2015/day4', '2016/day14', '2016/day5']) {
    const puzzleDir = join(temp, 'src', day);
    mkdirSync(puzzleDir, { recursive: true });
    writeFileSync(join(puzzleDir, 'input.txt'), 'abc');
    writeFileSync(join(puzzleDir, 'test.txt'), 'abc');
  }
  const result = runNode(['--input-type=module', '-e', code]);
  equal(result.status, 0, result.stderr + result.stdout);
  match(result.stdout, /Generating all rotations for each rule/);
  match(result.stdout, /pass 1/);
});

test('standalone 2024 day 17 script reads input beside the script', () => {
  const dir = join(temp, 'standalone');
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'package.json'), '{"type":"module"}');
  writeFileSync(join(dir, 'solve.ts'), readFileSync(join(root, 'src/2024/day17/solve.ts')));
  writeFileSync(join(dir, 'input.txt'), 'registers\n\nProgram: 5,0');
  const result = runNode([join(dir, 'solve.ts')]);
  equal(result.status, 0, result.stderr + result.stdout);
  match(result.stdout, /\[ 0 \]/);
});

test('watch mode reruns after a puzzle changes', async () => {
  const dir = join(temp, 'watch/src/2099/day1');
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(temp, 'watch/package.json'), '{"type":"module"}');
  const runner = join(temp, 'watch/src/test.ts');
  writeFileSync(runner, readFileSync(join(root, 'src/test.ts')));
  const puzzle = join(dir, 'main.ts');
  const source = (result: number) => `
    export const year = '2099', day = 'day1', input = [];
    export const testsPart1 = [], testsPart2 = [];
    export const part1 = () => ${result}, part2 = () => 0;
  `;
  writeFileSync(puzzle, source(1));
  const child = spawn(process.execPath, [
    '--import', tsx,
    '--watch', runner, '2099/day1',
  ], { cwd: join(temp, 'watch'), stdio: ['ignore', 'pipe', 'pipe'] });

  try {
    await new Promise<void>((resolve, reject) => {
      let output = '';
      let changed = false;
      const timeout = setTimeout(() => reject(new Error(`Watch timed out:\n${output}`)), 10_000);
      const onData = (chunk: Buffer) => {
        output += chunk.toString();
        if (!changed && output.includes('part 1: 1')) {
          changed = true;
          writeFileSync(puzzle, source(2));
        }
        if (output.includes('part 1: 2')) {
          clearTimeout(timeout);
          resolve();
        }
      };
      child.stdout.on('data', onData);
      child.stderr.on('data', onData);
      child.on('error', (error) => {
        clearTimeout(timeout);
        reject(error);
      });
      child.on('exit', (code) => {
        clearTimeout(timeout);
        reject(new Error(`Watch exited with ${code}:\n${output}`));
      });
    });
  } finally {
    child.kill();
    await new Promise<void>((resolve) => child.once('close', () => resolve()));
  }
});
