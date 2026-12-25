import { expect, test } from 'vitest';
import type { Frame, GridRow } from './core/types';
import moves from './matrix-inplace';
import diagonals from './matrix-inplace-diagonals';
import transpose from './matrix-inplace-transpose';

const grid = ({ view }: Frame) => (view.rows[0] as GridRow).cells.map((row) => row.map((cell) => Number(cell!.text)));

test('mỗi phép biến đổi đưa ô tới đúng tọa độ', () => {
  const start = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ];
  const after = (...ops: string[]) => grid(moves.frames(ops).at(-1)!);
  expect(after()).toEqual(start);
  expect(after('transpose')).toEqual([[1, 4, 7], [2, 5, 8], [3, 6, 9]]);
  expect(after('mirror')).toEqual([[3, 2, 1], [6, 5, 4], [9, 8, 7]]);
  expect(after('flip')).toEqual([[7, 8, 9], [4, 5, 6], [1, 2, 3]]);
  for (const op of ['transpose', 'mirror', 'flip']) expect(after(op, op)).toEqual(start);
});

test('chuyển vị từng cặp: khung cuối là ma trận lật qua đường chéo', () => {
  for (let n = 1; n <= 5; n++) {
    const frames = transpose.frames({ n: String(n) });
    const [before, after] = [grid(frames[0]!), grid(frames.at(-1)!)];
    expect(after).toEqual(before.map((row, r) => row.map((_, c) => before[c]![r])));
    expect(frames.filter(({ line }) => line === 'swap')).toHaveLength((n * (n - 1)) / 2);
  }
  expect(() => transpose.frames({ n: '6' })).toThrow('n');
  expect(() => transpose.frames({ n: '0' })).toThrow('n');
});

test('ô cùng đường chéo có cùng số', () => {
  const minus = grid(diagonals.show({ mode: 'minus' }));
  const plus = grid(diagonals.show({ mode: 'plus' }));
  const layer = grid(diagonals.show({ mode: 'layer' }));
  minus.forEach((row, r) => row.forEach((x, c) => expect(x).toBe(r - c)));
  plus.forEach((row, r) => row.forEach((x, c) => expect(x).toBe(r + c)));
  expect(layer).toEqual([
    [0, 0, 0, 0, 0],
    [0, 1, 1, 1, 0],
    [0, 1, 2, 1, 0],
    [0, 1, 1, 1, 0],
    [0, 0, 0, 0, 0],
  ]);
});
