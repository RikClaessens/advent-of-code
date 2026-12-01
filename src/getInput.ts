import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

export const getInput = (path: string) => {
  return readFileSync(path, 'utf8').split('\n');
};

export const getInputAsString = (path: string) =>
  readFileSync(path, 'utf8');

export const makeDir = (path: string) => {
  mkdirSync(path, { recursive: true });
};

export const writeToFile = (path: string, data: string) => {
  writeFileSync(path, data, 'utf8');
};
