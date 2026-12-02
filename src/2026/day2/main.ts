import { getInput } from '../../getInput.ts';

export const year = '2026';
export const day = 'day2';
export const testsPart1 = [
  { input: ['obbvb'], result: 16 },
  { input: ['roygbv'], result: 11 },
  { input: ['vbgyor'], result: 30 },
  { input: ['vvvvvv'], result: 35 },
];

export const testsPart2 = [
  { input: ['rybryb'], result: 32 },
  { input: ['vrvbvg'], result: 33 },
  { input: ['groovyyoyo'], result: 55 },
  { input: ['roygbvroygbvroygbv'], result: 103 },
];

export const input = getInput(`src/${year}/${day}/input.txt`);

const waypointPattern = 'roygbv';

const getDistanceToWaypoint = (pos: number, wp: string) => {
  const nextPos = waypointPattern.indexOf(wp);
  if (nextPos > pos) {
    return nextPos - pos;
  }
  return waypointPattern.length - pos + nextPos;
};
export const part1 = (input: string[]): number => {
  let d = 0;
  let pos = 0;
  input[0].split('').forEach((wp) => {
    const nextPos = waypointPattern.indexOf(wp);
    d += getDistanceToWaypoint(pos, wp);
    pos = nextPos;
  });

  return d;
};

export const part2 = (input: string[]): number => {
  const wayPoints = input[0].split('').map((i) => i);
  const newWaypoints: string[] = [];
  let pos = 0;
  let d = 0;

  while (wayPoints.length > 0) {
    let maxD = 0;
    let nextWp: string | null = null;
    waypointPattern.split('').forEach((wp) => {
      if (wayPoints.includes(wp)) {
        const d = getDistanceToWaypoint(pos, wp);
        if (d > maxD) {
          nextWp = wp;
          maxD = d;
        }
      }
    });
    if (nextWp) {
      d += maxD;
      newWaypoints.push(nextWp);
      wayPoints.splice(wayPoints.indexOf(nextWp), 1);
      pos = waypointPattern.indexOf(nextWp);
    }
  }
  return d;
};
