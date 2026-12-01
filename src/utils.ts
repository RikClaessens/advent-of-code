import { createHash } from 'node:crypto';

export const md5Hex = (input: string): string =>
  createHash('md5').update(input).digest('hex');

export function memoize<Args extends unknown[], Result>(
  func: (...args: Args) => Result,
): (...args: Args) => Result {
  const stored = new Map<string, Result>();

  return (...args) => {
    const k = JSON.stringify(args);
    if (stored.has(k)) {
      return stored.get(k)!;
    }
    const result = func(...args);
    stored.set(k, result);
    return result;
  };
}

export const sum = (res: number, n: number): number => (res += n);
export const product = (res: number, n: number): number => (res *= n);
