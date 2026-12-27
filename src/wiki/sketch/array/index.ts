// `kind: "array"`: an algorithm running on one row of numbers.
import { entryOf, heightFor, namesOf, num, T } from '../helpers.ts';
import type { SketchKind } from '../model.ts';
import { binarySearch } from './binarySearch.ts';
import { arrayBoard, type ArrayAlgorithm } from './board.ts';
import { insertionSort } from './insertionSort.ts';
import { twoPointers } from './twoPointers.ts';

/** Every array algorithm a page may name. A new one goes here; the check, the types and the tests follow from it. */
export const ARRAY_ALGORITHMS = { 'binary-search': binarySearch, 'insertion-sort': insertionSort, 'two-pointers': twoPointers } satisfies Record<string, ArrayAlgorithm>;

export type ArraySpec = { kind: 'array'; algorithm: keyof typeof ARRAY_ALGORITHMS; values: number[]; target?: number };

function check(spec: Record<string, unknown>, problems: string[]) {
  const known = entryOf<ArrayAlgorithm>(ARRAY_ALGORITHMS, spec.algorithm);
  if (!known) problems.push(`algorithm: ${namesOf(ARRAY_ALGORITHMS)}`);
  // An unknown name is checked as strictly as any, so the author sees every problem at once.
  const algorithm = known ?? { needsTarget: true, needsAscending: true };
  const list = Array.isArray(spec.values) ? spec.values : [];
  if (list.length < 2 || list.length > 10 || list.some((v) => !Number.isInteger(v) || !num(v, -999, 999))) problems.push('values: 정수(-999~999) 2~10개');
  if (algorithm.needsTarget && (!Number.isInteger(spec.target) || !num(spec.target, -1998, 1998))) problems.push('target: 정수');
  if (algorithm.needsAscending && list.some((v, i) => i > 0 && v < list[i - 1])) problems.push('values: 오름차순으로');
}

export const array: SketchKind<ArraySpec> = {
  check,
  build(spec, options) {
    const values = options.values && options.values.length >= 2 ? options.values : spec.values;
    const target = options.target ?? spec.target ?? 0; // checked: an algorithm that needs one always has it
    const { board, width, height } = arrayBoard(values, target, options);
    const { run, needsTarget, needsAscending }: ArrayAlgorithm = ARRAY_ALGORITHMS[spec.algorithm];
    const frames = run(board);
    const needs = needsAscending ? T(options.lang, '이 그림은 값이 작은 것부터 커지는 순서여야 해요.', 'This picture needs the values in ascending order.') : undefined;
    return { width, height: heightFor(frames, height), frames, controls: { values, target: needsTarget ? target : undefined, needs } };
  },
};
