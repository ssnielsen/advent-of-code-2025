import {A, D, flow, pipe} from '@mobily/ts-belt';
import {loadRawInput} from '../util';

const part1: (input: number[]) => number = flow(
    A.groupBy(x => x),
    D.toPairs,
    A.sortBy(([, values]) => values?.length),
    A.reverse,
    A.take(3),
    A.map(([key]) => Number(key)),
    A.reduce(1, (acc, curr) => acc * curr),
);

const part2: (input: number[]) => number = flow(
    A.groupBy(x => x),
    D.toPairs,
    A.sortBy(([, values]) => values?.length),
    A.take(3),
    A.map(([key]) => Number(key)),
    A.reduce(1, (acc, curr) => acc * curr),
);

export const run = () => {
    // const input = parseInput(testInput);
    const input = parseInput(loadRawInput('2026-01'));
    console.log(part1(input));
    console.log(part2(input));
};

const parseInput = (input: string) => input.trim().split('\n').map(Number);

const testInput = `
57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76
`;
